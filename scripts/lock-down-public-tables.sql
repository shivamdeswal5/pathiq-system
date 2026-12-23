-- Closes the Supabase Data API for all LabOS tables. LabOS never uses it: the apps talk only to the LabOS backend,
-- which connects as the table owner and is not affected. Changes no data. Safe to run again.
begin;

do $$
declare t record;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
  end loop;
end $$;

revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;

commit;

-- Both numbers must be 0.
select
  count(*) filter (where not c.relrowsecurity) as tables_without_protection,
  count(*) filter (where has_table_privilege('anon', c.oid, 'select, insert, update, delete')
                      or has_table_privilege('authenticated', c.oid, 'select, insert, update, delete')) as tables_still_open
from pg_class c
where c.relnamespace = 'public'::regnamespace and c.relkind = 'r';
