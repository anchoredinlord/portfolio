-- ============================================================
-- Add EduMate AI project + update E-Commerce demo URL
-- Run in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- EduMate AI
insert into public.projects (
  title, description, long_description,
  github_url, demo_url,
  category, tags, features, challenges,
  visible, featured, sort_order
) values (
  'EduMate AI',
  'A Telegram-based AI tutor for Ethiopian Grade 11 and 12 students. Choose a subject, practise real entrance exam questions, get instant feedback, and ask an AI tutor to explain anything.',
  'EduMate AI is a Telegram bot that transforms how Ethiopian students prepare for the national university entrance exam. Students select a subject directly in Telegram, work through authentic past-exam questions, receive immediate feedback on every answer, and can ask an AI-powered tutor to break down any concept they find difficult. The goal is to make quality exam preparation accessible to every student in Ethiopia, regardless of location or resources.',
  'https://github.com/anchoredinlord/edumate-ai',
  'https://t.me/EduMateAI_bot',
  'AI',
  array['Python', 'Telegram Bot API', 'AI Integration', 'Ollama', 'FastAPI', 'PostgreSQL'],
  array[
    'Subject selection menu inside Telegram',
    'Authentic Ethiopian university entrance exam questions',
    'Immediate answer feedback with explanations',
    'AI tutor powered by local models via Ollama',
    'Tracks student progress per subject'
  ],
  array[
    'Curating and structuring a database of authentic past entrance exam questions',
    'Integrating a local AI model for real-time explanations inside Telegram',
    'Designing a smooth conversational UX within Telegram Bot API constraints'
  ],
  true, true, 0
);

-- ============================================================
-- After you deploy your E-Commerce platform, run this line
-- (replace the URL with your real Vercel/Netlify URL):
-- ============================================================
update public.projects
set demo_url = 'https://gabaa.vercel.app'
where title = 'E-Commerce Platform';
