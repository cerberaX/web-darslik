CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('owner', 'editor', 'analyst')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  failed_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash CHAR(64) NOT NULL UNIQUE,
  csrf_hash CHAR(64) NOT NULL,
  ip_hash CHAR(64),
  user_agent_hash CHAR(64),
  expires_at TIMESTAMPTZ NOT NULL,
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS sessions_active_idx ON sessions(token_hash, expires_at) WHERE revoked_at IS NULL;

CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{2,80}$'),
  title JSONB NOT NULL,
  summary JSONB NOT NULL,
  body JSONB NOT NULL,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{2,100}$'),
  title JSONB NOT NULL,
  excerpt JSONB NOT NULL,
  content JSONB NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Threat intelligence', 'Compliance', 'Security operations', 'Leadership')),
  published BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS portfolio_items (
  id UUID PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{2,100}$'),
  title JSONB NOT NULL,
  summary JSONB NOT NULL,
  industry TEXT NOT NULL,
  outcome JSONB NOT NULL,
  published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS locale_settings (
  locale TEXT PRIMARY KEY CHECK (locale IN ('uz', 'ru', 'en')),
  label TEXT NOT NULL,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('contact', 'appointment')),
  encrypted_payload TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in-progress', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS download_assets (
  id UUID PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]{2,80}$'),
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  file_path TEXT NOT NULL CHECK (file_path ~ '^/downloads/[a-z0-9-]+\.txt$'),
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY CHECK (key ~ '^[a-z0-9_.-]{2,100}$'),
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS seo_entries (
  id UUID PRIMARY KEY,
  path TEXT NOT NULL UNIQUE CHECK (path ~ '^/[a-z0-9/-]*$'),
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  noindex BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY,
  actor_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL CHECK (action ~ '^[a-z0-9_.-]{2,100}$'),
  resource_type TEXT,
  resource_id TEXT,
  ip_hash CHAR(64),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS audit_logs_created_idx ON audit_logs(created_at DESC);

INSERT INTO locale_settings (locale, label, enabled)
VALUES ('uz', 'O''zbekcha', TRUE), ('ru', 'Русский', TRUE), ('en', 'English', TRUE)
ON CONFLICT (locale) DO NOTHING;

INSERT INTO services (id, slug, title, summary, body, published, sort_order) VALUES
('10000000-0000-4000-8000-000000000001', 'security-audit',
 '{"uz":"Kiberxavfsizlik auditi","ru":"Аудит кибербезопасности","en":"Security Audit"}',
 '{"uz":"Nazoratlar, ma''lumotlar oqimi va muvofiqlik holatini dalillarga asoslanib baholang.","ru":"Оцените контроли, потоки данных и соответствие требованиям на основе доказательств.","en":"Assess controls, data flows, and compliance posture with evidence."}',
 '{"uz":"Nazorat muhiti, texnologiya, odamlar va jarayonlarni biznes riskiga nisbatan ko''rib chiqamiz.","ru":"Проверяем среду контролей, технологии, людей и процессы относительно бизнес-рисков.","en":"We review controls, technology, people, and processes against business risk."}', TRUE, 10),
('10000000-0000-4000-8000-000000000002', 'penetration-testing',
 '{"uz":"Penetratsion test","ru":"Тестирование на проникновение","en":"Penetration Testing"}',
 '{"uz":"Biznes uchun tushunarli tavsiyalar bilan real hujum yo''llarini aniqlang.","ru":"Выявляйте реальные пути атак с понятными для бизнеса рекомендациями.","en":"Find realistic attack paths with business-ready remediation."}',
 '{"uz":"Ruxsat berilgan doirada tashqi, ichki, veb-ilova va API yuzalarini xavfsiz sinovdan o''tkazamiz.","ru":"В согласованных границах безопасно тестируем внешние, внутренние, веб-приложения и API.","en":"We safely test external, internal, web application, and API surfaces within authorized boundaries."}', TRUE, 20),
('10000000-0000-4000-8000-000000000003', 'siem-services',
 '{"uz":"SIEM xizmatlari","ru":"SIEM-услуги","en":"SIEM Services"}',
 '{"uz":"Jurnallarni aniq signal va tezkor javobga aylantiring.","ru":"Превратите журналы в точные сигналы и оперативное реагирование.","en":"Turn telemetry into focused detection and response."}',
 '{"uz":"Muhim aktivlar uchun telemetriya, aniqlash qoidalari va javob tartibini yarating.","ru":"Настройте телеметрию, правила обнаружения и порядок реагирования для критичных активов.","en":"Build telemetry, detections, and response practices around critical assets."}', TRUE, 30),
('10000000-0000-4000-8000-000000000004', 'security-awareness-training',
 '{"uz":"Xavfsizlik bo''yicha trening","ru":"Обучение безопасности","en":"Security Awareness Training"}',
 '{"uz":"Xodimlarni ijtimoiy muhandislikka qarshi ishonchli himoya qatlamiga aylantiring.","ru":"Превратите сотрудников в устойчивый слой защиты от социальной инженерии.","en":"Make employees a resilient layer against social engineering."}',
 '{"uz":"Rolga mos mashqlar phishing, parol va hodisalarni xabar qilish ko''nikmalarini mustahkamlaydi.","ru":"Ролевые упражнения укрепляют навыки противодействия фишингу, работы с паролями и сообщения об инцидентах.","en":"Role-aware exercises strengthen phishing, password, and incident-reporting behavior."}', TRUE, 40),
('10000000-0000-4000-8000-000000000005', 'consulting',
 '{"uz":"Xavfsizlik konsaltingi","ru":"Консалтинг по безопасности","en":"Security Consulting"}',
 '{"uz":"Xavfsizlik dasturi, risk va boshqaruv qarorlarini biznes maqsadlari bilan bog''lang.","ru":"Свяжите программу безопасности, риски и решения по управлению с целями бизнеса.","en":"Align security programs, risk, and governance with business goals."}',
 '{"uz":"Strategiya, siyosat va uchinchi tomon riskini amaliy nazoratga aylantiramiz.","ru":"Превращаем стратегию, политики и риски третьих сторон в практические контроли.","en":"We turn strategy, policy, and third-party risk into practical controls."}', TRUE, 50)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO posts (id, slug, title, excerpt, content, category, published, published_at) VALUES
('20000000-0000-4000-8000-000000000001', 'phishing-signal-for-finance',
 '{"uz":"Moliya jamoalari uchun phishing signalini kuchaytirish","ru":"Как усилить сигнал фишинга для финансовых команд","en":"Strengthening phishing signal for finance teams"}',
 '{"uz":"Tekshiruv va eskalatsiya jarayonini xodim uchun sodda qiling.","ru":"Сделайте проверку и эскалацию простыми для сотрудника.","en":"Make verification and escalation simple for the employee."}',
 '{"uz":"Xavfsiz xabar berish yo''li va tezkor tekshiruv phishingga qarshi muhim nazoratlardir.","ru":"Безопасный канал сообщения и быстрая проверка — ключевые контроли против фишинга.","en":"A safe reporting path and rapid verification are key phishing controls."}', 'Threat intelligence', TRUE, NOW()),
('20000000-0000-4000-8000-000000000002', 'proving-access-controls',
 '{"uz":"Kichik biznesda kirish nazoratlarini isbotlash","ru":"Как подтверждать контроль доступа в малом бизнесе","en":"Proving access controls in a small business"}',
 '{"uz":"Davriy ko''riklar auditga tayyorgarlik va riskni birgalikda yaxshilaydi.","ru":"Периодические обзоры одновременно улучшают готовность к аудиту и риск.","en":"Periodic reviews improve audit readiness and risk at the same time."}',
 '{"uz":"Kirish huquqlarini muntazam tasdiqlash ortiqcha imtiyozni kamaytiradi.","ru":"Регулярное подтверждение прав доступа сокращает избыточные привилегии.","en":"Regular access attestation reduces excessive privilege."}', 'Compliance', TRUE, NOW()),
('20000000-0000-4000-8000-000000000003', 'siem-use-cases-business-risk',
 '{"uz":"SIEM use-case larini biznes riskidan boshlash","ru":"Начинайте SIEM use-case''ы с бизнес-риска","en":"Start SIEM use cases with business risk"}',
 '{"uz":"Ko''proq jurnal emas, mas''ul javob beriladigan yaxshi signal kerak.","ru":"Нужно не больше журналов, а лучший сигнал с назначенным реагированием.","en":"You need not more logs, but better signals with accountable response."}',
 '{"uz":"Har bir aniqlash qoidasi aniq risk, egasi va javob bilan bog''lanishi kerak.","ru":"Каждое правило обнаружения должно быть связано с конкретным риском, владельцем и реагированием.","en":"Each detection should map to a specific risk, owner, and response."}', 'Security operations', TRUE, NOW())
ON CONFLICT (slug) DO NOTHING;

INSERT INTO portfolio_items (id, slug, title, summary, industry, outcome, published) VALUES
('30000000-0000-4000-8000-000000000001', 'anonymized-finance-access-review',
 '{"uz":"To''lov ma''lumotlariga kirishni ko''rib chiqish","ru":"Проверка доступа к платежным данным","en":"Payment data access review"}',
 '{"uz":"Anonimlashtirilgan moliyaviy xizmat jamoasi uchun riskga asoslangan kirish va zaxira ko''rigi.","ru":"Риск-ориентированная проверка доступа и резервного копирования для анонимизированной финансовой команды.","en":"Risk-focused access and backup review for an anonymized financial-services team."}',
 'Financial services',
 '{"uz":"Egalari belgilangan ustuvor bartaraf etish rejasi va qayta test.","ru":"Приоритетный план устранения с владельцами и повторным тестированием.","en":"A prioritized remediation plan with owners and re-test."}', TRUE)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO download_assets (id, slug, title, description, file_path, enabled) VALUES
('40000000-0000-4000-8000-000000000001', 'sample-security-report', '{"uz":"Namunaviy xavfsizlik hisoboti","ru":"Пример отчета по безопасности","en":"Sample Security Report"}', '{"uz":"Xavfsiz, redaktlangan hisobot tuzilmasi.","ru":"Безопасная, отредактированная структура отчета.","en":"A safe, redacted report structure."}', '/downloads/sample-security-report.txt', TRUE),
('40000000-0000-4000-8000-000000000002', 'service-catalog', '{"uz":"Xizmatlar katalogi","ru":"Каталог услуг","en":"Service Catalog"}', '{"uz":"CERBERA xizmatlari haqida qisqacha ma''lumot.","ru":"Краткое описание услуг CERBERA.","en":"An overview of CERBERA services."}', '/downloads/service-catalog.txt', TRUE),
('40000000-0000-4000-8000-000000000003', 'nda-template', '{"uz":"NDA shabloni","ru":"Шаблон NDA","en":"NDA Template"}', '{"uz":"Maxfiylik bo''yicha o''quv namunasi.","ru":"Образовательный пример условий конфиденциальности.","en":"An educational confidentiality template."}', '/downloads/nda-template.txt', TRUE),
('40000000-0000-4000-8000-000000000004', 'contract-template', '{"uz":"Shartnoma shabloni","ru":"Шаблон договора","en":"Contract Template"}', '{"uz":"Hamkorlik shartlari bo''yicha o''quv namunasi.","ru":"Образовательный пример условий сотрудничества.","en":"An educational engagement-terms template."}', '/downloads/contract-template.txt', TRUE)
ON CONFLICT (slug) DO NOTHING;
