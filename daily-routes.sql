begin;
create table public.routes (
 id integer primary key check(id between 1 and 999999),
 outbound integer not null check(outbound>0),
 inbound integer not null check(inbound>0),
 manual integer check(manual>0),
 active boolean not null default true
);
alter table public.routes enable row level security;
revoke all on public.routes from public, anon, authenticated;
grant select,insert,update,delete on public.routes to authenticated;
create policy routes_admin on public.routes for all to authenticated
 using((auth.jwt() -> 'app_metadata' ->> 'role')='admin') with check((auth.jwt() -> 'app_metadata' ->> 'role')='admin');
insert into public.routes(id,outbound,inbound) values
(1,110,100),
(2,60,60),
(3,50,55),
(4,25,25),
(5,20,20),
(6,60,60),
(7,60,60),
(8,10,10),
(9,35,25),
(10,15,30),
(11,20,20),
(12,10,10),
(13,65,75),
(14,60,60),
(15,50,50),
(16,105,105);
commit;

