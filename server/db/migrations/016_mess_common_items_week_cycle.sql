-- Daily extras can vary between the odd and even menus.
alter table mess_common_items
  add column week_cycle text not null default 'all'
    check (week_cycle in ('all', 'week13', 'week24')),
  drop constraint mess_common_items_pkey,
  add primary key (mess_id, week_cycle, meal);
