-- ============================================================
-- DEDUPE: removes rows inserted by running the seed twice.
-- Keeps the oldest copy of each unique entry.
-- Run once in Supabase SQL Editor.
-- ============================================================

-- Skills: one per (name, category)
delete from public.skills s
using public.skills keep
where s.name = keep.name
  and s.category = keep.category
  and s.ctid > keep.ctid;

-- Experience: one per (role, company, period)
delete from public.experience e
using public.experience keep
where e.role = keep.role
  and e.company = keep.company
  and e.period = keep.period
  and e.ctid > keep.ctid;

-- Education: one per (degree, school, period)
delete from public.education ed
using public.education keep
where ed.degree = keep.degree
  and ed.school = keep.school
  and ed.period = keep.period
  and ed.ctid > keep.ctid;

-- Fix sort orders so categories stay grouped nicely
update public.skills set sort_order = sub.new_order
from (
  select id, row_number() over (
    partition by category
    order by sort_order, created_at
  ) + case category
        when 'languages' then 0
        when 'frontend'  then 20
        when 'backend'   then 40
        else 60
      end as new_order
  from public.skills
) sub
where public.skills.id = sub.id;
