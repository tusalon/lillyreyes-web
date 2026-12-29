-- Agenda de formaciones de lillyreyes.com.
-- Proyecto de Supabase: Book With Roma (uhfpwamazcqdjerwhhkf), el mismo de pago-lilly y aviso-pago.
-- Crea UNA tabla y UNA función nuevas y no toca ninguna otra. Se puede ejecutar más de una vez sin romper nada.
--
-- Guarda datos de alumnas: desde fuera no se puede leer ni escribir. Solo las funciones del servidor.

create table if not exists public.web_reservas (
  id       uuid primary key default gen_random_uuid(),
  tipo     text not null check (tipo in ('web', 'manual', 'cerrado')),   -- pagada en la web · anotada por Lilly · día cerrado
  fecha    date not null,
  semana   date generated always as (fecha - (extract(isodow from fecha)::int - 1)) stored,  -- el lunes de esa semana
  estado   text not null default 'apartada' check (estado in ('apartada', 'confirmada', 'liberada')),
  curso    text,
  nombre   text,
  correo   text,
  telefono text,
  nota     text,
  sesion   text,          -- id de la sesión de pago de Stripe
  expira   timestamptz,   -- hasta cuándo se aparta mientras la alumna paga
  conexion text,          -- huella de la conexión (no la IP), para que nadie aparte todo el calendario
  creada   timestamptz not null default now()
);

-- Una alumna por semana (lunes o martes), venga de la web o la anote Lilly.
create unique index if not exists web_reservas_una_por_semana
  on public.web_reservas (semana) where tipo <> 'cerrado' and estado <> 'liberada';
create unique index if not exists web_reservas_un_cierre_por_dia
  on public.web_reservas (fecha) where tipo = 'cerrado' and estado <> 'liberada';
create index if not exists web_reservas_fecha on public.web_reservas (fecha);

alter table public.web_reservas enable row level security;
revoke all on public.web_reservas from anon, authenticated;
-- Sin políticas: ningún visitante puede leer ni escribir.

-- Apartar una fecha, todo de una vez: el candado evita que dos alumnas pasen a la vez
-- por el límite de la semana o por el de 4 al mes.
create or replace function public.lilly_apartar(
  p_tipo text, p_fecha date, p_curso text, p_nombre text, p_telefono text, p_nota text, p_expira timestamptz, p_tope_mes int, p_conexion text
) returns jsonb language plpgsql set search_path = public as $$
declare nueva uuid;
begin
  perform pg_advisory_xact_lock(hashtext('lilly-agenda'));
  if p_tipo <> 'cerrado' and exists (select 1 from web_reservas where tipo = 'cerrado' and estado <> 'liberada' and fecha = p_fecha) then
    return jsonb_build_object('error', 'ocupado');
  end if;
  -- El tope de 4 al mes es para la web. Si Lilly anota una quinta a mano, es decisión suya.
  if p_tipo = 'web' and (select count(*) from web_reservas where tipo <> 'cerrado' and estado <> 'liberada'
       and date_trunc('month', fecha::timestamp) = date_trunc('month', p_fecha::timestamp)) >= p_tope_mes then
    return jsonb_build_object('error', 'mes_lleno');
  end if;
  -- Como mucho 2 fechas apartadas sin pagar desde la misma conexión.
  if p_tipo = 'web' and (select count(*) from web_reservas where estado = 'apartada' and conexion = p_conexion) >= 2 then
    return jsonb_build_object('error', 'demasiadas');
  end if;
  insert into web_reservas (tipo, fecha, estado, curso, nombre, telefono, nota, expira, conexion)
  values (p_tipo, p_fecha, case when p_tipo = 'web' then 'apartada' else 'confirmada' end, p_curso, p_nombre, p_telefono, p_nota, p_expira, p_conexion)
  returning id into nueva;
  return jsonb_build_object('id', nueva);
exception when unique_violation then
  return jsonb_build_object('error', 'ocupado');
end $$;

revoke all on function public.lilly_apartar(text, date, text, text, text, text, timestamptz, int, text) from public, anon, authenticated;
grant execute on function public.lilly_apartar(text, date, text, text, text, text, timestamptz, int, text) to service_role;
