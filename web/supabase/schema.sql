-- EngineerAI shared account profile schema.
-- Run once in Supabase Dashboard > SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  account_type text not null default 'student'
    check (account_type in ('student', 'business')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.handle_new_engineerai_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  selected_type text;
begin
  selected_type := case
    when new.raw_user_meta_data ->> 'account_type' in ('student', 'business')
      then new.raw_user_meta_data ->> 'account_type'
    else 'student'
  end;
  insert into public.profiles (id, email, full_name, account_type)
  values (new.id, new.email, nullif(new.raw_user_meta_data ->> 'full_name', ''), selected_type);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_engineerai on auth.users;
create trigger on_auth_user_created_engineerai
  after insert on auth.users
  for each row execute procedure public.handle_new_engineerai_user();

grant select on table public.profiles to authenticated;

drop policy if exists "Users can read their own EngineerAI profile" on public.profiles;
create policy "Users can read their own EngineerAI profile"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

-- No client insert/update/delete policies: users cannot change their role from the browser.
