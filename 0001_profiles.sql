-- Etapa 1/2: perfis ligados ao Supabase Auth, com RLS.
create type user_role as enum ('admin','colaborador');
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role user_role not null default 'colaborador',
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create or replace function public.is_admin() returns boolean language sql security definer stable
  set search_path = public as $$ select exists(select 1 from profiles where id = auth.uid() and role='admin' and active) $$;
create policy "ler perfis (logado)" on public.profiles for select to authenticated using (true);
create policy "admin gerencia perfis" on public.profiles for all to authenticated using (public.is_admin()) with check (public.is_admin());
-- Cria perfil automaticamente ao criar usuário (sempre como colaborador; promova o primeiro admin manualmente).
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into profiles(id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email)); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
