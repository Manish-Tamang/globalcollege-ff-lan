-- Run once in Supabase → SQL Editor (already included in schema.sql for
-- fresh projects). Adds admin_update_team(), used by the dashboard's
-- "Edit details" button to correct a submitted team in one transaction.

create or replace function public.admin_update_team(p_team_id uuid, p_team jsonb, p_players jsonb)
returns void
language plpgsql security invoker set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'not_admin' using errcode = '42501';
  end if;

  update public.teams set
    team_name = trim(p_team ->> 'team_name'),
    college = trim(p_team ->> 'college'),
    transaction_id = nullif(trim(p_team ->> 'transaction_id'), '')
  where id = p_team_id;

  if not found then
    raise exception 'team_not_found' using errcode = 'P0002';
  end if;

  update public.players as pl set
    real_name = trim(p.real_name),
    ign = trim(p.ign),
    ff_uid = trim(p.ff_uid),
    grade = p.grade,
    whatsapp = trim(p.whatsapp)
  from jsonb_to_recordset(p_players) as p(
    id uuid, real_name text, ign text, ff_uid text, grade text, whatsapp text
  )
  where pl.id = p.id and pl.team_id = p_team_id;
end $$;

revoke all on function public.admin_update_team(uuid, jsonb, jsonb) from public, anon;
grant execute on function public.admin_update_team(uuid, jsonb, jsonb) to authenticated;
