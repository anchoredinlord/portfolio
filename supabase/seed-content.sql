-- ============================================================
-- SEED: skills, experience, education, profile
-- Run once in Supabase SQL Editor (after schema.sql)
-- ============================================================

-- ── SKILLS ──
insert into public.skills (name, category, level, sort_order) values
  ('Python',      'languages', 82, 1),
  ('Java',        'languages', 72, 2),
  ('JavaScript',  'languages', 90, 3),
  ('PHP',         'languages', 70, 4),
  ('React',       'frontend',  85, 5),
  ('Next.js',     'frontend',  82, 6),
  ('HTML / CSS',  'frontend',  90, 7),
  ('Tailwind CSS','frontend',  85, 8),
  ('Python',      'backend',   82, 9),
  ('FastAPI',     'backend',   75, 10),
  ('Java',        'backend',   72, 11),
  ('PHP',         'backend',   70, 12),
  ('REST APIs',   'backend',   85, 13),
  ('Git and GitHub', 'tools',  88, 14),
  ('Docker',      'tools',    72, 15),
  ('VS Code',     'tools',    92, 16),
  ('Kiro IDE',    'tools',    80, 17)
on conflict do nothing;

-- ── EXPERIENCE ──
insert into public.experience (role, company, period, type, description, achievements, technologies, sort_order) values
(
  'Software Engineering Student',
  'Haramaya University',
  '2024 – Present',
  'Education',
  'Pursuing a Bachelor of Science in Software Engineering, building a strong foundation in software architecture, algorithms, database systems, and full-stack development.',
  array[
    'Completed 5 software development projects alongside coursework',
    'Accumulated 200+ GitHub commits demonstrating consistent practice',
    'Developed full-stack, backend, and AI integration projects'
  ],
  array['Python','Java','JavaScript','React','Next.js','PostgreSQL'],
  1
),
(
  'Full-Stack Developer',
  'Personal Projects',
  '2024 – Present',
  'Projects',
  'Independently designed and developed full-stack web applications covering frontend interfaces, backend APIs, database systems, and AI integration.',
  array[
    'Built a Student Academic Record Management System with role-based access',
    'Built an Inventory Tracker using Python and FastAPI',
    'Developed a local AI chat application using Ollama and Python'
  ],
  array['React','Next.js','Python','FastAPI','PostgreSQL','Tailwind CSS'],
  2
),
(
  'AI Integration Developer',
  'Personal Projects',
  '2025 – Present',
  'Projects',
  'Explored AI integration by connecting locally hosted AI models to Python applications using Ollama, building practical AI-powered tools and REST APIs.',
  array[
    'Integrated local AI models into Python applications via Ollama',
    'Built REST API layers for AI-powered conversational tools',
    'Developed an understanding of AI model context management and API design'
  ],
  array['Python','Ollama','FastAPI','REST APIs','AI Integration'],
  3
)
on conflict do nothing;

-- ── EDUCATION ──
insert into public.education (degree, school, period, description, achievements, sort_order) values
(
  'Bachelor of Science in Software Engineering',
  'Haramaya University',
  '2024 – 2028',
  'Studying software engineering with a focus on full-stack development, database systems, backend architecture, and algorithms at Haramaya University, Ethiopia.',
  array['Software Engineering Student','Full-Stack Development','Database Systems','Backend Architecture'],
  1
)
on conflict do nothing;

-- ── PROFILE (single row) ──
insert into public.profile (id, name, title, bio, about, email, phone, location, github_url, linkedin_url, twitter_url, telegram_url, whatsapp_url, avatar_url, resume_url)
values (
  1,
  'Damoze Motuma',
  'Senior Software Engineer',
  'Passionate software engineer focused on full-stack development, backend systems, database design, and AI integration. I build maintainable, scalable software and love turning complex problems into clean solutions.',
  'I''m a passionate software engineer based in Ethiopia with strong interests in full-stack development, backend engineering, database systems, and AI integration. My journey into software started with curiosity about how systems are built from the ground up — and that curiosity continues to drive everything I do.

I am currently pursuing my Bachelor of Science in Software Engineering at Haramaya University (2024–2028). Alongside my studies, I have completed five software projects and accumulated more than 200 GitHub commits — building real-world applications that cover the full stack, from database design and REST APIs to modern React frontends.

I have a solid understanding of backend architecture, API development, database systems, and connecting AI models to Python applications using tools like Ollama. I value writing maintainable, well-structured code, working collaboratively, and continuously improving my craft as an engineer.',
  'damozemotumaguyasa@gmail.com',
  '094723693',
  'Ethiopia',
  'https://github.com/anchoredinlord',
  'https://linkedin.com/in/damozemotuma',
  'https://twitter.com/damozemotuma',
  'https://t.me/AnchoredinLORD',
  'https://wa.me/251947236930',
  '/images/avatar.png',
  '/documents/resume.pdf'
)
on conflict (id) do update set
  name = excluded.name,
  title = excluded.title,
  bio = excluded.bio,
  about = excluded.about;
