/**
 * TanStack Query hooks that serve API data with the bundled static data as
 * both instant first paint and offline/error fallback.
 */
import { useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchJson, isApiConfigured } from '@/services/api';
import {
  commonItems as staticCommonItems,
  nilaCommonItems as staticNilaCommonItems,
  week1and3Menu as staticWeek1and3Menu,
  week2and4Menu as staticWeek2and4Menu,
  nilaWeek1and3Menu as staticNilaWeek1and3Menu,
  nilaWeek2and4Menu as staticNilaWeek2and4Menu,
  weekdayTimings as staticWeekdayTimings,
  weekendTimings as staticWeekendTimings,
  type WeekMenu,
  type MessTimings,
  type MessSlug,
  type MessWeekCycle,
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
      commonItemsByCycle?: Partial<Record<MessWeekCycle, Record<string, string>>>;
      /** Keyed by week cycle: week13 / week24 / all. */
      menus: Record<string, WeekMenu>;
    }
  >;
  /** timings[weekday|weekend][breakfast|lunch|snacks|dinner] */
  timings: Record<string, Record<string, string>>;
}

type CommonItems = typeof staticCommonItems;

interface MessCycleData {
  menus: Record<MessWeekCycle, WeekMenu>;
  commonItems: Record<MessWeekCycle, CommonItems>;
  weekCycleFlipped: boolean;
}

export interface MessData {
  messes: Record<MessSlug, MessCycleData>;
  weekdayTimings: MessTimings;
  weekendTimings: MessTimings;
}

const STATIC_MESS_DATA: MessData = {
  messes: {
    kedaram: {
      menus: { week13: staticWeek1and3Menu, week24: staticWeek2and4Menu },
      commonItems: { week13: staticCommonItems, week24: staticCommonItems },
      weekCycleFlipped: false,
    },
    nila: {
      menus: { week13: staticNilaWeek1and3Menu, week24: staticNilaWeek2and4Menu },
      commonItems: staticNilaCommonItems,
      weekCycleFlipped: false,
    },
  },
  weekdayTimings: staticWeekdayTimings,
  weekendTimings: staticWeekendTimings,
};

function toCommonItems(source: Record<string, string> | undefined, fallback: CommonItems): CommonItems {
  return {
    breakfast: source?.Breakfast ?? fallback.breakfast,
    lunch: source?.Lunch ?? fallback.lunch,
    snacks: source?.Snacks ?? fallback.snacks,
    dinner: source?.Dinner ?? fallback.dinner,
  };
}

function toWeekMenu(source: WeekMenu | undefined, fallback: WeekMenu): WeekMenu {
  if (!source) return fallback;
  return Object.fromEntries(Object.entries(fallback).map(([day, meals]) => [
    day, { ...meals, ...source[day] },
  ]));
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

function toMessCycleData(
  source: ApiMessResponse['messes'][string] | undefined,
  fallback: MessCycleData,
): MessCycleData {
  if (!source?.hasWeekCycle) return fallback;

  return {
    menus: {
      week13: toWeekMenu(source.menus?.week13, fallback.menus.week13),
      week24: toWeekMenu(source.menus?.week24, fallback.menus.week24),
    },
    commonItems: {
      week13: toCommonItems(
        source.commonItemsByCycle?.week13 ?? source.commonItems,
        fallback.commonItems.week13,
      ),
      week24: toCommonItems(
        source.commonItemsByCycle?.week24 ?? source.commonItems,
        fallback.commonItems.week24,
      ),
    },
    weekCycleFlipped: source.weekCycleFlipped ?? false,
  };
}

/** Falls back field-by-field so a partial API response never blanks a card. */
function toMessData(api: ApiMessResponse): MessData {
  return {
    messes: {
      kedaram: toMessCycleData(api.messes?.kedaram, STATIC_MESS_DATA.messes.kedaram),
      nila: toMessCycleData(api.messes?.nila, STATIC_MESS_DATA.messes.nila),
    },
    weekdayTimings: toMessTimings(api.timings?.weekday, staticWeekdayTimings),
    weekendTimings: toMessTimings(api.timings?.weekend, staticWeekendTimings),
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
