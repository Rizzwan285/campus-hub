/**
 * TanStack Query hooks that serve API data with the bundled static data as
 * both instant first paint and offline/error fallback. Components receive the
 * exact shapes they consumed before the backend existed.
 */
import { useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchJson, isApiConfigured } from '@/services/api';
import {
  commonItems as staticCommonItems,
  nilaCommonItems as staticNilaCommonItems,
  week1and3Menu as staticWeek1and3Menu,
  week2and4Menu as staticWeek2and4Menu,
  nilaMessMenu as staticNilaMessMenu,
  weekdayTimings as staticWeekdayTimings,
  weekendTimings as staticWeekendTimings,
  type WeekMenu,
  type MessTimings,
} from '@/data/messData';
import {
  workingDaysBus as staticWorkingDaysBus,
  fridayBus as staticFridayBus,
  saturdayHolidayBus as staticSaturdayHolidayBus,
  sundayBus as staticSundayBus,
  type BusSchedule,
} from '@/data/busData';
import { bundledSpecialServices, type SpecialService } from '@/data/specialServiceData';
import type { ContactCategory } from '@/data/contactsData';
import { fallbackContacts, parseContacts, saveContacts } from '@/lib/contacts';
import { bundledAcademicDays, setAcademicDays, type AcademicDaysData } from '@/utils/dateUtils';

const QUERY_OPTIONS = {
  staleTime: 5 * 60 * 1000,
  gcTime: 30 * 60 * 1000,
  retry: 1,
  refetchOnWindowFocus: false,
} as const;

// ---------------------------------------------------------------- mess

interface ApiMessResponse {
  messes: Record<
    string,
    {
      slug: string;
      name: string;
      caterer: string | null;
      hasWeekCycle: boolean;
      /** Inverts the client's derived odd/even cycle; set from the admin panel. */
      weekCycleFlipped?: boolean;
      /** Keyed by capitalized meal: Breakfast, Lunch, Snacks, Dinner. */
      commonItems: Record<string, string>;
      /** Keyed by week cycle: week13 / week24 / all. */
      menus: Record<string, WeekMenu>;
    }
  >;
  /** timings[weekday|weekend][breakfast|lunch|snacks|dinner] */
  timings: Record<string, Record<string, string>>;
}

export interface MessData {
  week1and3Menu: WeekMenu;
  week2and4Menu: WeekMenu;
  nilaMessMenu: WeekMenu;
  commonItems: typeof staticCommonItems;
  nilaCommonItems: typeof staticNilaCommonItems;
  weekdayTimings: MessTimings;
  weekendTimings: MessTimings;
  /** Inverts the odd/even cycle derived from the calendar. Kedaram only. */
  weekCycleFlipped: boolean;
}

const STATIC_MESS_DATA: MessData = {
  week1and3Menu: staticWeek1and3Menu,
  week2and4Menu: staticWeek2and4Menu,
  nilaMessMenu: staticNilaMessMenu,
  commonItems: staticCommonItems,
  nilaCommonItems: staticNilaCommonItems,
  weekdayTimings: staticWeekdayTimings,
  weekendTimings: staticWeekendTimings,
  weekCycleFlipped: false,
};

function toLowercaseMeals(source: Record<string, string> | undefined) {
  return source
    ? {
        breakfast: source.Breakfast,
        lunch: source.Lunch,
        snacks: source.Snacks,
        dinner: source.Dinner,
      }
    : undefined;
}

function toMessTimings(
  source: Record<string, string> | undefined,
  fallback: MessTimings,
): MessTimings {
  if (!source) return fallback;
  return {
    breakfast: source.breakfast || fallback.breakfast,
    lunch: source.lunch || fallback.lunch,
    snacks: source.snacks || fallback.snacks,
    dinner: source.dinner || fallback.dinner,
  };
}

/** Falls back field-by-field so a partial API response never blanks a card. */
function toMessData(api: ApiMessResponse): MessData {
  const kedaram = api.messes?.kedaram;
  const nila = api.messes?.nila;

  return {
    week1and3Menu: kedaram?.menus?.week13 ?? staticWeek1and3Menu,
    week2and4Menu: kedaram?.menus?.week24 ?? staticWeek2and4Menu,
    nilaMessMenu: nila?.menus?.all ?? staticNilaMessMenu,
    commonItems: (toLowercaseMeals(kedaram?.commonItems) as typeof staticCommonItems) ?? staticCommonItems,
    nilaCommonItems:
      (toLowercaseMeals(nila?.commonItems) as typeof staticNilaCommonItems) ?? staticNilaCommonItems,
    weekdayTimings: toMessTimings(api.timings?.weekday, staticWeekdayTimings),
    weekendTimings: toMessTimings(api.timings?.weekend, staticWeekendTimings),
    weekCycleFlipped: kedaram?.weekCycleFlipped ?? false,
  };
}

export function useMessData(): MessData {
  const { data } = useQuery({
    queryKey: ['mess'],
    queryFn: async () => toMessData(await fetchJson<ApiMessResponse>('/api/mess')),
    enabled: isApiConfigured(),
    placeholderData: STATIC_MESS_DATA,
    ...QUERY_OPTIONS,
  });

  return data ?? STATIC_MESS_DATA;
}

// ---------------------------------------------------------------- bus

type ApiBusResponse = Record<string, BusSchedule>;

export interface BusSchedules {
  workingDaysBus: BusSchedule;
  fridayBus: BusSchedule;
  saturdayHolidayBus: BusSchedule;
  sundayBus: BusSchedule;
}

const STATIC_BUS_SCHEDULES: BusSchedules = {
  workingDaysBus: staticWorkingDaysBus,
  fridayBus: staticFridayBus,
  saturdayHolidayBus: staticSaturdayHolidayBus,
  sundayBus: staticSundayBus,
};

export function useBusSchedules(): BusSchedules {
  const { data } = useQuery({
    queryKey: ['bus'],
    queryFn: async () => {
      const api = await fetchJson<ApiBusResponse>('/api/bus');
      return {
        workingDaysBus: api.weekday ?? staticWorkingDaysBus,
        fridayBus: api.friday ?? staticFridayBus,
        saturdayHolidayBus: api.saturday_holiday ?? staticSaturdayHolidayBus,
        sundayBus: api.sunday ?? staticSundayBus,
      } satisfies BusSchedules;
    },
    enabled: isApiConfigured(),
    placeholderData: STATIC_BUS_SCHEDULES,
    ...QUERY_OPTIONS,
  });

  return data ?? STATIC_BUS_SCHEDULES;
}

// ---------------------------------------------------------------- special services

/**
 * Temporary bus services (exam shuttles and the like).
 *
 * Deliberately *not* merged field by field like the hooks above. When the API
 * answers, its list is the whole truth — an empty array means the developer
 * removed the service, and falling back to the bundled copy would bring it
 * back. The bundled list is only for first paint and for an API that did not
 * answer; it cannot go stale for long because every entry expires by date.
 */
export function useSpecialServices(): SpecialService[] {
  const { data } = useQuery({
    queryKey: ['special-services'],
    queryFn: async () => {
      const api = await fetchJson<SpecialService[]>('/api/special-services', { fresh: true });
      if (!Array.isArray(api)) throw new Error('Unexpected /api/special-services payload');
      return api;
    },
    enabled: isApiConfigured(),
    placeholderData: bundledSpecialServices,
    ...QUERY_OPTIONS,
    // A service pulled or corrected mid-exams should reach an open tab.
    refetchOnWindowFocus: true,
  });

  return data ?? bundledSpecialServices;
}

// ---------------------------------------------------------------- contacts

/**
 * The Contacts directory on the Campus page.
 *
 * Like special services, an answer from the API — even an empty one — wins
 * outright. Each answer is also kept on the device, so without the API the
 * card shows the last list it sent, or the bundled one on a first visit.
 */
export function useContacts(): ContactCategory[] {
  const fallback = useMemo(fallbackContacts, []);
  const { data } = useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      const list = parseContacts(await fetchJson<unknown>('/api/contacts'));
      saveContacts(list);
      return list;
    },
    enabled: isApiConfigured(),
    placeholderData: fallback,
    ...QUERY_OPTIONS,
  });

  return data ?? fallback;
}

// ---------------------------------------------------------------- academic calendar

/**
 * Keeps the synchronous getDayType() helper fed with server-side holiday data.
 * Mount once near the app root.
 */
/**
 * The academic calendar for components that render it (holiday lists), rather
 * than for getDayType()'s module-level swap.
 *
 * Shares `useAcademicDaysSync`'s query key, so mounting this costs no extra
 * request. Falls back per field: an API that answers with an empty holiday list
 * must not blank a card that the bundled calendar can still fill.
 */
export function useAcademicDays(): AcademicDaysData {
  const { data } = useQuery({
    queryKey: ['academic-days'],
    queryFn: () => fetchJson<AcademicDaysData>('/api/academic-days', { fresh: true }),
    enabled: isApiConfigured(),
    placeholderData: bundledAcademicDays,
    ...QUERY_OPTIONS,
  });

  return {
    holidays: data?.holidays?.length ? data.holidays : bundledAcademicDays.holidays,
    specialDays: data?.specialDays?.length ? data.specialDays : bundledAcademicDays.specialDays,
  };
}

export function useAcademicDaysSync(): void {
  const { data } = useQuery({
    queryKey: ['academic-days'],
    queryFn: () => fetchJson<AcademicDaysData>('/api/academic-days', { fresh: true }),
    enabled: isApiConfigured(),
    ...QUERY_OPTIONS,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (data) setAcademicDays(data);
  }, [data]);
}
