export const locales = ["uz", "ru", "en"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  uz: "O'zbekcha",
  ru: "Русский",
  en: "English"
};

export const publicPaths = [
  "about",
  "services",
  "methodology",
  "industries",
  "security-awareness-training",
  "siem-services",
  "penetration-testing",
  "security-audit",
  "consulting",
  "portfolio",
  "case-studies",
  "blog",
  "faq",
  "trust-center",
  "responsible-disclosure",
  "privacy",
  "terms",
  "contact",
  "appointment",
  "downloads"
] as const;

export type PublicPath = (typeof publicPaths)[number];
type Localized = { uz: string; ru: string; en: string };
type Service = { slug: PublicPath; title: Localized; summary: Localized };
type Page = { title: Localized; lead: Localized; sections: { heading: Localized; text: Localized }[] };

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localized(value: Localized, locale: Locale) {
  return value[locale];
}

export const services: Service[] = [
  {
    slug: "security-audit",
    title: { uz: "Kiberxavfsizlik auditi", ru: "Аудит кибербезопасности", en: "Security Audit" },
    summary: {
      uz: "Nazoratlar, ma'lumotlar oqimi va muvofiqlik holatini dalillarga asoslanib baholang.",
      ru: "Оцените контроли, потоки данных и соответствие требованиям на основе доказательств.",
      en: "Assess controls, data flows, and compliance posture with evidence."
    }
  },
  {
    slug: "penetration-testing",
    title: { uz: "Penetratsion test", ru: "Тестирование на проникновение", en: "Penetration Testing" },
    summary: {
      uz: "Biznes uchun tushunarli tavsiyalar bilan real hujum yo'llarini aniqlang.",
      ru: "Выявляйте реальные пути атак с понятными для бизнеса рекомендациями.",
      en: "Find realistic attack paths with business-ready remediation."
    }
  },
  {
    slug: "siem-services",
    title: { uz: "SIEM xizmatlari", ru: "SIEM-услуги", en: "SIEM Services" },
    summary: {
      uz: "Jurnallarni aniq signal va tezkor javobga aylantiring.",
      ru: "Превратите журналы в точные сигналы и оперативное реагирование.",
      en: "Turn telemetry into focused detection and response."
    }
  },
  {
    slug: "security-awareness-training",
    title: { uz: "Xavfsizlik bo'yicha trening", ru: "Обучение безопасности", en: "Security Awareness Training" },
    summary: {
      uz: "Xodimlarni ijtimoiy muhandislikka qarshi ishonchli himoya qatlamiga aylantiring.",
      ru: "Превратите сотрудников в устойчивый слой защиты от социальной инженерии.",
      en: "Make employees a resilient layer against social engineering."
    }
  },
  {
    slug: "consulting",
    title: { uz: "Xavfsizlik konsaltingi", ru: "Консалтинг по безопасности", en: "Security Consulting" },
    summary: {
      uz: "Xavfsizlik dasturi, risk va boshqaruv qarorlarini biznes maqsadlari bilan bog'lang.",
      ru: "Свяжите программу безопасности, риски и решения по управлению с целями бизнеса.",
      en: "Align security programs, risk, and governance with business goals."
    }
  }
];

export function serviceHref(locale: Locale, slug: string) {
  return services.some((service) => service.slug === slug) ? `/${locale}/${slug}` : `/${locale}/services#${slug}`;
}

export const industries: Localized[] = [
  { uz: "Buxgalteriya firmalari", ru: "Бухгалтерские фирмы", en: "Accounting firms" },
  { uz: "Moliyaviy xizmatlar", ru: "Финансовые сервисы", en: "Financial services" },
  { uz: "Konsalting kompaniyalari", ru: "Консалтинговые компании", en: "Consulting companies" },
  { uz: "Maxfiy ma'lumotli SMBlar", ru: "МСП с конфиденциальными данными", en: "SMBs with confidential data" }
];

export const processSteps: Localized[] = [
  { uz: "Uchrashuv", ru: "Встреча", en: "Meeting" },
  { uz: "Hajmni belgilash", ru: "Определение объема", en: "Scope Definition" },
  { uz: "NDA", ru: "NDA", en: "NDA" },
  { uz: "Shartnoma", ru: "Договор", en: "Contract" },
  { uz: "Baholash", ru: "Оценка", en: "Assessment" },
  { uz: "Risk tahlili", ru: "Анализ рисков", en: "Risk Analysis" },
  { uz: "Hisobot", ru: "Отчет", en: "Report" },
  { uz: "Bartaraf etish", ru: "Устранение", en: "Remediation" },
  { uz: "Qayta test", ru: "Повторное тестирование", en: "Re-Test" },
  { uz: "Doimiy monitoring", ru: "Непрерывный мониторинг", en: "Continuous Monitoring" }
];

const pages: Record<PublicPath, Page> = {
  about: {
    title: { uz: "CERBERA haqida", ru: "О CERBERA", en: "About CERBERA" },
    lead: {
      uz: "CERBERA maxfiy moliyaviy va biznes ma'lumotlari bilan ishlaydigan tashkilotlar uchun aniq, mas'uliyatli kiberxavfsizlik hamkoridir.",
      ru: "CERBERA — ответственный партнер по кибербезопасности для организаций, работающих с конфиденциальными финансовыми и деловыми данными.",
      en: "CERBERA is an accountable cybersecurity partner for organizations entrusted with confidential financial and business data."
    },
    sections: [
      {
        heading: { uz: "Bizning yondashuv", ru: "Наш подход", en: "Our approach" },
        text: {
          uz: "Biz shovqin emas, qaror qabul qilishga yordam beradigan dalil, ustuvorlik va amaliy yo'l xaritasini taqdim etamiz.",
          ru: "Мы даем не шум, а доказательства, приоритеты и практическую дорожную карту для принятия решений.",
          en: "We deliver evidence, priorities, and an actionable roadmap instead of noise."
        }
      },
      {
        heading: { uz: "Ishonchli hamkorlik", ru: "Надежное партнерство", en: "Trusted collaboration" },
        text: {
          uz: "Har bir loyiha aniq doira, maxfiylik va vakolatlar bilan boshlanadi; topilmalar faqat ruxsat berilgan kontaktlar bilan bo'lishiladi.",
          ru: "Каждый проект начинается с четкого объема, конфиденциальности и полномочий; результаты доступны только согласованным контактам.",
          en: "Every engagement begins with clear scope, confidentiality, and authorization; findings are shared only with approved contacts."
        }
      }
    ]
  },
  services: {
    title: { uz: "Xavfsizlik xizmatlari", ru: "Услуги безопасности", en: "Security services" },
    lead: {
      uz: "Sizning risk profilingiz, tartibga soluvchi talablaringiz va operatsion imkoniyatlaringizga moslashtirilgan xizmatlar.",
      ru: "Услуги, адаптированные к вашему профилю риска, регуляторным требованиям и операционным возможностям.",
      en: "Services tailored to your risk profile, regulatory obligations, and operating capacity."
    },
    sections: [
      {
        heading: { uz: "Natijaga yo'naltirilgan", ru: "Ориентировано на результат", en: "Outcome focused" },
        text: {
          uz: "Audit, test, monitoring va maslahat yagona risk tilida bog'langan bo'lib, rahbariyat va texnik jamoa bir xil ustuvorliklarni ko'radi.",
          ru: "Аудит, тестирование, мониторинг и консалтинг объединены единым языком рисков, понятным руководству и техническим командам.",
          en: "Audit, testing, monitoring, and advisory work use one risk language for leaders and technical teams."
        }
      }
    ]
  },
  methodology: {
    title: { uz: "Metodologiya", ru: "Методология", en: "Methodology" },
    lead: {
      uz: "CERBERA ishi takrorlanadigan, tekshiriladigan va biznes kontekstiga mos metodologiyaga asoslanadi.",
      ru: "Работа CERBERA основана на повторяемой, проверяемой методологии, адаптированной к бизнес-контексту.",
      en: "CERBERA work follows a repeatable, verifiable methodology adapted to business context."
    },
    sections: [
      {
        heading: { uz: "Dalil va kontekst", ru: "Доказательства и контекст", en: "Evidence and context" },
        text: {
          uz: "Topilmalar tekshiriladigan dalil, ta'sir, ehtimollik, egalik va bartaraf etish yo'li bilan hujjatlashtiriladi.",
          ru: "Находки документируются с проверяемыми доказательствами, влиянием, вероятностью, владельцем и путем устранения.",
          en: "Findings are documented with verifiable evidence, impact, likelihood, ownership, and remediation paths."
        }
      },
      {
        heading: { uz: "Sifat nazorati", ru: "Контроль качества", en: "Quality control" },
        text: {
          uz: "Hisobotlar ichki ekspert ko'rikdan o'tadi; kritik holatlar kelishilgan aloqa yo'li orqali kechiktirmasdan yetkaziladi.",
          ru: "Отчеты проходят внутреннюю экспертную проверку; критические случаи оперативно передаются по согласованному каналу.",
          en: "Reports undergo internal peer review, and critical issues are escalated promptly through agreed channels."
        }
      }
    ]
  },
  industries: {
    title: { uz: "Soha tajribasi", ru: "Отраслевой опыт", en: "Industry expertise" },
    lead: {
      uz: "Biz maxfiylik, aniqlik va xizmat uzluksizligi biznesning asosiy majburiyati bo'lgan jamoalar bilan ishlaymiz.",
      ru: "Мы работаем с командами, для которых конфиденциальность, точность и непрерывность услуг являются ключевыми обязательствами.",
      en: "We work with teams for which confidentiality, accuracy, and service continuity are core obligations."
    },
    sections: [
      {
        heading: { uz: "Sektor xavfi", ru: "Секторальный риск", en: "Sector risk" },
        text: {
          uz: "Mijoz ma'lumotlari, to'lov jarayonlari, hisobot muddatlari va uchinchi tomon tizimlarini real operatsion cheklovlar bilan baholaymiz.",
          ru: "Мы оцениваем клиентские данные, платежные процессы, отчетные сроки и сторонние системы с учетом реальных операционных ограничений.",
          en: "We assess client data, payment workflows, reporting deadlines, and third-party systems against real operating constraints."
        }
      }
    ]
  },
  "security-awareness-training": {
    title: { uz: "Xavfsizlik bo'yicha trening", ru: "Обучение безопасности", en: "Security Awareness Training" },
    lead: {
      uz: "Xodimlar uchun qisqa, rolga mos, o'lchanadigan treninglar ijtimoiy muhandislik xavfini kamaytiradi.",
      ru: "Короткое, ролевое и измеримое обучение снижает риск социальной инженерии.",
      en: "Short, role-aware, measurable training reduces social-engineering risk."
    },
    sections: [
      {
        heading: { uz: "Amaliy xatti-harakat", ru: "Практические действия", en: "Practical behavior" },
        text: {
          uz: "Phishing, parol, qurilma, ma'lumot almashish va hodisa xabarini real ish vaziyatlarida mashq qilamiz.",
          ru: "Мы отрабатываем фишинг, пароли, устройства, обмен данными и сообщение об инцидентах на реальных рабочих сценариях.",
          en: "We practice phishing, passwords, devices, data sharing, and incident reporting in real work scenarios."
        }
      }
    ]
  },
  "siem-services": {
    title: { uz: "SIEM xizmatlari", ru: "SIEM-услуги", en: "SIEM Services" },
    lead: {
      uz: "Muhim aktivlar va jarayonlar uchun to'g'ri ma'lumot manbalari, aniqlash qoidalari va javob tartibini yarating.",
      ru: "Настройте правильные источники данных, правила обнаружения и порядок реагирования для критичных активов и процессов.",
      en: "Build the right telemetry, detections, and response practices around critical assets and processes."
    },
    sections: [
      {
        heading: { uz: "Aniq signal", ru: "Точный сигнал", en: "Useful signal" },
        text: {
          uz: "Biz use-case larni riskdan boshlaymiz, signal sifatini sozlaymiz va javobga mas'ul shaxslarni belgilaymiz.",
          ru: "Мы начинаем use-case'ы с риска, настраиваем качество сигналов и определяем ответственных за реагирование.",
          en: "We begin use cases with risk, tune signal quality, and assign response ownership."
        }
      }
    ]
  },
  "penetration-testing": {
    title: { uz: "Penetratsion test", ru: "Тестирование на проникновение", en: "Penetration Testing" },
    lead: {
      uz: "Ruxsat berilgan doirada tashqi, ichki, veb-ilova va API hujum yuzalarini xavfsiz sinovdan o'tkazamiz.",
      ru: "В согласованных границах безопасно тестируем внешние, внутренние, веб-приложения и API.",
      en: "Within authorized boundaries, we safely test external, internal, web application, and API attack surfaces."
    },
    sections: [
      {
        heading: { uz: "Xavfsiz faoliyat", ru: "Безопасное проведение работ", en: "Safe execution" },
        text: {
          uz: "Qoidalar, aloqa rejasi, stop-shartlar va dalillarni boshqarish sinovni biznes uchun nazorat qilinadigan qiladi.",
          ru: "Правила работ, план связи, стоп-условия и управление доказательствами делают тестирование контролируемым для бизнеса.",
          en: "Rules of engagement, a communications plan, stop conditions, and evidence handling keep testing controlled for the business."
        }
      }
    ]
  },
  "security-audit": {
    title: { uz: "Kiberxavfsizlik auditi", ru: "Аудит кибербезопасности", en: "Security Audit" },
    lead: {
      uz: "Nazorat muhiti, texnologiya, odamlar va jarayonlarni sizning biznes risklaringizga nisbatan ko'rib chiqing.",
      ru: "Проверьте среду контролей, технологии, людей и процессы относительно рисков вашего бизнеса.",
      en: "Review your control environment, technology, people, and processes against business risk."
    },
    sections: [
      {
        heading: { uz: "Ustuvor yo'l xaritasi", ru: "Приоритетная дорожная карта", en: "Prioritized roadmap" },
        text: {
          uz: "Natija boshqaruv uchun tushunarli risk ko'rinishi, tezkor yutuqlar va egasi belgilangan bosqichma-bosqich reja bo'ladi.",
          ru: "Результат — понятная руководству картина рисков, быстрые улучшения и поэтапный план с владельцами.",
          en: "The result is a leadership-ready risk view, quick wins, and a staged roadmap with owners."
        }
      }
    ]
  },
  consulting: {
    title: { uz: "Xavfsizlik konsaltingi", ru: "Консалтинг по безопасности", en: "Security Consulting" },
    lead: {
      uz: "Strategiya, siyosat, uchinchi tomon xavfi, hodisaga tayyorgarlik va boshqaruv uchun mustaqil ekspertiza.",
      ru: "Независимая экспертиза по стратегии, политикам, рискам третьих сторон, готовности к инцидентам и управлению.",
      en: "Independent expertise for strategy, policy, third-party risk, incident readiness, and governance."
    },
    sections: [
      {
        heading: { uz: "Amaliy boshqaruv", ru: "Практичное управление", en: "Practical governance" },
        text: {
          uz: "Biz siyosatlarni jamoa bajarishi mumkin bo'lgan nazoratlar, o'lchovlar va qaror ritmlariga aylantiramiz.",
          ru: "Мы превращаем политики в контроли, метрики и ритмы решений, которые команда может реально выполнять.",
          en: "We turn policy into controls, measures, and decision rhythms teams can actually operate."
        }
      }
    ]
  },
  portfolio: {
    title: { uz: "Portfolio", ru: "Портфолио", en: "Portfolio" },
    lead: {
      uz: "Mijoz maxfiyligini saqlagan holda, biz hal qiladigan muammolar va yetkazadigan natijalar namunasi.",
      ru: "Примеры решаемых задач и получаемых результатов без раскрытия конфиденциальности клиентов.",
      en: "Examples of the problems we solve and outcomes we deliver without exposing client confidentiality."
    },
    sections: [
      {
        heading: { uz: "Maxfiylik birinchi o'rinda", ru: "Конфиденциальность прежде всего", en: "Confidentiality first" },
        text: {
          uz: "Nomi oshkor qilingan holatlar faqat yozma ruxsat bilan nashr etiladi; boshqa holatlar anonimizatsiya qilinadi.",
          ru: "Именованные кейсы публикуются только с письменного разрешения; остальные примеры анонимизированы.",
          en: "Named work is published only with written permission; other examples are anonymized."
        }
      }
    ]
  },
  "case-studies": {
    title: { uz: "Keyslar", ru: "Кейсы", en: "Case Studies" },
    lead: {
      uz: "Har bir keys kontekst, nazoratli faoliyat va o'lchanadigan yaxshilanishga e'tibor beradi.",
      ru: "Каждый кейс фокусируется на контексте, контролируемой работе и измеримом улучшении.",
      en: "Each case focuses on context, controlled delivery, and measurable improvement."
    },
    sections: [
      {
        heading: { uz: "Moliya jarayonlari himoyasi", ru: "Защита финансовых процессов", en: "Protecting financial workflows" },
        text: {
          uz: "Anonim hisob-kitob tashkiloti uchun audit kritik kirish nazoratlarini, zaxiralash bo'shliqlarini va phishingga javob jarayonini ustuvorlashtirdi.",
          ru: "Для анонимизированной расчетной организации аудит выявил критичные контроли доступа, пробелы резервного копирования и процесс реагирования на фишинг.",
          en: "For an anonymized accounting organization, an audit prioritized critical access controls, backup gaps, and phishing response."
        }
      }
    ]
  },
  blog: {
    title: { uz: "Bilimlar markazi", ru: "Центр знаний", en: "Knowledge center" },
    lead: {
      uz: "Rahbariyat va amaliyotchilar uchun tahdidlar, muvofiqlik, operatsiyalar va xavfsizlik boshqaruvi bo'yicha qisqa tahlillar.",
      ru: "Краткие разборы угроз, соответствия, операций и управления безопасностью для руководителей и практиков.",
      en: "Focused analysis of threats, compliance, operations, and security leadership for decision makers and practitioners."
    },
    sections: [
      {
        heading: { uz: "Tahririy prinsip", ru: "Редакционный принцип", en: "Editorial principle" },
        text: {
          uz: "Biz tasdiqlanmagan da'volarni, ekspluatatsiya yo'riqnomalarini yoki mijozga oid maxfiy tafsilotlarni e'lon qilmaymiz.",
          ru: "Мы не публикуем непроверенные утверждения, инструкции по эксплуатации уязвимостей или конфиденциальные детали клиентов.",
          en: "We do not publish unverified claims, exploit instructions, or client-confidential details."
        }
      }
    ]
  },
  faq: {
    title: { uz: "Ko'p so'raladigan savollar", ru: "Частые вопросы", en: "Frequently asked questions" },
    lead: {
      uz: "Loyihani boshlash, maxfiylik, hisobotlar va keyingi qadamlar haqida muhim javoblar.",
      ru: "Основные ответы о старте проекта, конфиденциальности, отчетах и дальнейших шагах.",
      en: "Key answers about starting an engagement, confidentiality, reporting, and next steps."
    },
    sections: [
      {
        heading: { uz: "Sinov ishlab chiqarishga ta'sir qiladimi?", ru: "Повлияет ли тестирование на производство?", en: "Will testing affect production?" },
        text: {
          uz: "Faoliyat oldindan kelishilgan qoidalar va stop-shartlar asosida rejalashtiriladi. Ishlab chiqarish ta'siri xavfi baholanadi va kritik tizimlar uchun xavfsiz usullar tanlanadi.",
          ru: "Работы планируются по заранее согласованным правилам и стоп-условиям. Риск воздействия на производство оценивается, а для критичных систем выбираются безопасные методы.",
          en: "Work is planned under agreed rules and stop conditions. Production impact is assessed, and safer methods are chosen for critical systems."
        }
      },
      {
        heading: { uz: "Ma'lumotlar qanday himoyalanadi?", ru: "Как защищаются данные?", en: "How is data protected?" },
        text: {
          uz: "Faqat zarur ma'lumotlar yig'iladi, ruxsatli shaxslar bilan almashiladi va kelishilgan saqlash hamda yo'q qilish qoidalari qo'llanadi.",
          ru: "Собираются только необходимые данные, доступ получают согласованные лица, применяются согласованные правила хранения и уничтожения.",
          en: "Only necessary data is collected, approved people receive it, and agreed retention and destruction rules apply."
        }
      }
    ]
  },
  "trust-center": {
    title: { uz: "Ishonch markazi", ru: "Центр доверия", en: "Trust Center" },
    lead: {
      uz: "CERBERA xavfsizlik, maxfiylik va mas'uliyatli xizmat ko'rsatishga qanday yondashishini ko'ring.",
      ru: "Узнайте, как CERBERA подходит к безопасности, конфиденциальности и ответственному оказанию услуг.",
      en: "See how CERBERA approaches security, privacy, and responsible service delivery."
    },
    sections: [
      {
        heading: { uz: "Xizmat xavfsizligi", ru: "Безопасность сервиса", en: "Service security" },
        text: {
          uz: "Biz eng kam imtiyoz, rollarga asoslangan kirish, ko'p bosqichli himoya va o'zgarishlarni hisobga olish tamoyillarini qo'llaymiz.",
          ru: "Мы применяем принципы наименьших привилегий, ролевого доступа, многоуровневой защиты и учета изменений.",
          en: "We apply least privilege, role-based access, layered safeguards, and accountable change management."
        }
      },
      {
        heading: { uz: "Maxfiylik", ru: "Конфиденциальность", en: "Privacy" },
        text: {
          uz: "Biz aloqa ma'lumotlarini faqat so'rovga javob berish, shartnoma va qonuniy majburiyatlar uchun ishlatamiz.",
          ru: "Мы используем контактные данные только для ответа на запрос, договора и законных обязательств.",
          en: "We use contact data only to respond to requests, fulfill contracts, and meet lawful obligations."
        }
      }
    ]
  },
  "responsible-disclosure": {
    title: { uz: "Mas'uliyatli zaiflikni oshkor qilish", ru: "Ответственное раскрытие уязвимостей", en: "Responsible Disclosure" },
    lead: {
      uz: "CERBERA tizimlarida ehtimoliy xavfsizlik muammosini topdingizmi? Uni xavfsiz va mas'uliyatli tarzda xabar bering.",
      ru: "Нашли возможную проблему безопасности в системах CERBERA? Сообщите о ней безопасно и ответственно.",
      en: "Found a potential security issue in a CERBERA system? Report it safely and responsibly."
    },
    sections: [
      {
        heading: { uz: "Qanday xabar berish kerak", ru: "Как сообщить", en: "How to report" },
        text: {
          uz: "security@cerbera.uz manziliga zarar yetkazmaydigan takrorlash qadamlari, ta'sir va aloqa usulingizni yuboring. Kerak bo'lsa PGP kalitini so'rang.",
          ru: "Отправьте на security@cerbera.uz безопасные шаги воспроизведения, влияние и способ связи. При необходимости запросите PGP-ключ.",
          en: "Send safe reproduction steps, impact, and your contact method to security@cerbera.uz. Request a PGP key if needed."
        }
      },
      {
        heading: { uz: "Chegaralar", ru: "Границы", en: "Boundaries" },
        text: {
          uz: "Ma'lumotlarni buzish, xizmatni to'xtatish, ijtimoiy muhandislik va ruxsatsiz uchinchi tomon tizimlarini sinash taqiqlanadi.",
          ru: "Запрещены нарушение данных, отказ в обслуживании, социальная инженерия и тестирование неавторизованных сторонних систем.",
          en: "Data disruption, denial of service, social engineering, and testing unauthorized third-party systems are prohibited."
        }
      }
    ]
  },
  privacy: {
    title: { uz: "Maxfiylik siyosati", ru: "Политика конфиденциальности", en: "Privacy Policy" },
    lead: {
      uz: "Ushbu siyosat cerbera.uz orqali olingan shaxsiy ma'lumotlarga qanday munosabatda bo'lishimizni tushuntiradi.",
      ru: "Эта политика объясняет, как мы обращаемся с персональными данными, полученными через cerbera.uz.",
      en: "This policy explains how we handle personal data received through cerbera.uz."
    },
    sections: [
      {
        heading: { uz: "Ma'lumotlar va maqsad", ru: "Данные и цель", en: "Data and purpose" },
        text: {
          uz: "Biz siz ixtiyoriy yuborgan ism, ishchi aloqa, tashkilot va so'rov mazmunini murojaatga javob berish hamda biznes aloqasi uchun qayta ishlaymiz.",
          ru: "Мы обрабатываем имя, рабочие контакты, организацию и содержание запроса, которые вы добровольно предоставляете, чтобы ответить на обращение и вести деловую коммуникацию.",
          en: "We process the name, business contact details, organization, and request content you voluntarily provide to respond and conduct business communication."
        }
      },
      {
        heading: { uz: "Saqlash va huquqlar", ru: "Хранение и права", en: "Retention and rights" },
        text: {
          uz: "Ma'lumotlar faqat maqsad va qonuniy majburiyatlar uchun zarur muddat saqlanadi. Kirish, tuzatish yoki o'chirish so'rovini privacy@cerbera.uz manziliga yuboring.",
          ru: "Данные хранятся только столько, сколько необходимо для цели и законных обязательств. Запросы на доступ, исправление или удаление направляйте на privacy@cerbera.uz.",
          en: "Data is retained only as needed for the purpose and lawful obligations. Send access, correction, or deletion requests to privacy@cerbera.uz."
        }
      }
    ]
  },
  terms: {
    title: { uz: "Foydalanish shartlari", ru: "Условия использования", en: "Terms of Service" },
    lead: {
      uz: "Ushbu shartlar cerbera.uz saytidan foydalanishga taalluqli; xizmatlar alohida yozma shartnoma bilan tartibga solinadi.",
      ru: "Эти условия регулируют использование сайта cerbera.uz; услуги регулируются отдельным письменным договором.",
      en: "These terms govern use of cerbera.uz; services are governed by a separate written agreement."
    },
    sections: [
      {
        heading: { uz: "Ruxsat etilgan foydalanish", ru: "Допустимое использование", en: "Acceptable use" },
        text: {
          uz: "Saytdan qonuniy va xavfsiz foydalaning. Saytni buzishga urinish, kontentni noto'g'ri ko'rsatish yoki ruxsatsiz avtomatlashtirilgan yig'ish taqiqlanadi.",
          ru: "Используйте сайт законно и безопасно. Запрещены попытки нарушить работу сайта, исказить контент или несанкционированный автоматизированный сбор.",
          en: "Use the site lawfully and safely. Attempts to disrupt it, misrepresent content, or conduct unauthorized automated collection are prohibited."
        }
      },
      {
        heading: { uz: "Intellektual mulk", ru: "Интеллектуальная собственность", en: "Intellectual property" },
        text: {
          uz: "Sayt materiallari CERBERA yoki litsenziarlarning mulki bo'lib, yozma ruxsatsiz qayta nashr etilmaydi.",
          ru: "Материалы сайта принадлежат CERBERA или лицензиарам и не могут быть повторно опубликованы без письменного разрешения.",
          en: "Site materials belong to CERBERA or its licensors and may not be republished without written permission."
        }
      }
    ]
  },
  contact: {
    title: { uz: "Bog'lanish", ru: "Связаться с нами", en: "Contact" },
    lead: {
      uz: "Xavfsizlik ehtiyojingizni muhokama qilish uchun CERBERA jamoasiga murojaat qiling.",
      ru: "Свяжитесь с командой CERBERA, чтобы обсудить ваши потребности в безопасности.",
      en: "Contact the CERBERA team to discuss your security needs."
    },
    sections: [
      {
        heading: { uz: "Aloqa kanallari", ru: "Каналы связи", en: "Contact channels" },
        text: {
          uz: "Telefon: +998 71 000 00 00. Elektron pochta: hello@cerbera.uz. Ish vaqti: Dushanba-Juma, 09:00-18:00 (Toshkent). LinkedIn va Telegram sahifalarimizni tez orada tasdiqlangan havolalar bilan e'lon qilamiz.",
          ru: "Телефон: +998 71 000 00 00. Почта: hello@cerbera.uz. Часы работы: понедельник-пятница, 09:00-18:00 (Ташкент). Подтвержденные ссылки на LinkedIn и Telegram будут опубликованы отдельно.",
          en: "Phone: +998 71 000 00 00. Email: hello@cerbera.uz. Business hours: Monday-Friday, 09:00-18:00 (Tashkent). Verified LinkedIn and Telegram links will be published separately."
        }
      },
      {
        heading: { uz: "Uchrashuv", ru: "Встречи", en: "Meetings" },
        text: {
          uz: "Toshkentdagi uchrashuv joyi faqat rejalashtirilgan tashriflar uchun tasdiqlanadi. Xarita havolasi bron tasdiqlangandan so'ng ulashiladi.",
          ru: "Место встречи в Ташкенте подтверждается только для согласованных визитов. Ссылка на карту предоставляется после подтверждения записи.",
          en: "A Tashkent meeting location is confirmed only for scheduled visits. A map link is shared after appointment confirmation."
        }
      }
    ]
  },
  appointment: {
    title: { uz: "Konsultatsiyani bron qilish", ru: "Запланировать консультацию", en: "Book a consultation" },
    lead: {
      uz: "Boshlang'ich suhbatda sizning kontekstingiz, ustuvorligingiz va keyingi xavfsiz qadamlaringizni ko'rib chiqamiz.",
      ru: "На вводной встрече мы рассмотрим ваш контекст, приоритеты и безопасные следующие шаги.",
      en: "In an introductory conversation, we review your context, priorities, and safe next steps."
    },
    sections: [
      {
        heading: { uz: "Nimalarni kutish mumkin", ru: "Чего ожидать", en: "What to expect" },
        text: {
          uz: "Sizga tasdiqlash xati yuboriladi. Maxfiy yoki ishlab chiqarish tizimiga oid ma'lumotlarni dastlabki forma orqali yubormang.",
          ru: "Мы отправим подтверждение. Не передавайте конфиденциальные данные или детали производственных систем через первоначальную форму.",
          en: "We will send a confirmation. Do not submit confidential data or production-system details through the initial form."
        }
      }
    ]
  },
  downloads: {
    title: { uz: "Yuklab olish markazi", ru: "Центр загрузок", en: "Download Center" },
    lead: {
      uz: "Baholash va loyihani rejalashtirish uchun xavfsiz, anonimlashtirilgan ma'lumot materiallari.",
      ru: "Безопасные, обезличенные материалы для оценки и планирования проекта.",
      en: "Safe, anonymized reference materials for assessment and engagement planning."
    },
    sections: [
      {
        heading: { uz: "Xavfsiz materiallar", ru: "Безопасные материалы", en: "Safe materials" },
        text: {
          uz: "Bu hujjatlar ma'lumot uchun beriladi va huquqiy maslahat yoki xizmat shartnomasini almashtirmaydi.",
          ru: "Эти документы предоставляются для ознакомления и не заменяют юридическую консультацию или договор на услуги.",
          en: "These documents are informational and do not replace legal advice or a services agreement."
        }
      }
    ]
  }
};

export function getPage(path: PublicPath) {
  return pages[path];
}

export const copy = {
  uz: {
    nav: ["Bosh sahifa", "Xizmatlar", "Soha", "Metodologiya", "Bilimlar", "Ishonch markazi", "Bog'lanish"],
    cta: { consultation: "Konsultatsiyani bron qilish", proposal: "Taklif so'rash", learn: "Batafsil" },
    home: {
      eyebrow: "MOLIYAVIY MA'LUMOTLAR UCHUN KIBERXAVFSIZLIK",
      title: "Sizning ishonchingiz. Bizning mudofaamiz.",
      lead: "CERBERA buxgalteriya, moliyaviy, konsalting va maxfiy ma'lumotlar bilan ishlovchi bizneslarni amaliy kiberxavfsizlik bilan himoya qiladi.",
      why: "Nima uchun CERBERA",
      whyText: "Biz xavfsizlikni nazoratlar ro'yxati emas, balki biznes barqarorligini boshqarish deb bilamiz.",
      benefits: ["Biznes kontekstidagi risklar", "Tekshiriladigan dalillar", "Aniq egalik va muddatlar"],
      process: "Nazorat qilinadigan xavfsizlik jarayoni",
      insight: "So'nggi tahlillar",
      contact: "Suhbatni boshlang"
    }
  },
  ru: {
    nav: ["Главная", "Услуги", "Отрасли", "Методология", "Знания", "Центр доверия", "Контакты"],
    cta: { consultation: "Запланировать консультацию", proposal: "Запросить предложение", learn: "Подробнее" },
    home: {
      eyebrow: "КИБЕРБЕЗОПАСНОСТЬ ДЛЯ ФИНАНСОВЫХ ДАННЫХ",
      title: "Ваше доверие. Наша защита.",
      lead: "CERBERA защищает бухгалтерские, финансовые, консалтинговые организации и бизнесы с конфиденциальными данными практичной кибербезопасностью.",
      why: "Почему CERBERA",
      whyText: "Мы рассматриваем безопасность не как список контролей, а как управление устойчивостью бизнеса.",
      benefits: ["Риски в контексте бизнеса", "Проверяемые доказательства", "Четкие владельцы и сроки"],
      process: "Контролируемый процесс безопасности",
      insight: "Последние материалы",
      contact: "Начните разговор"
    }
  },
  en: {
    nav: ["Home", "Services", "Industries", "Methodology", "Insights", "Trust Center", "Contact"],
    cta: { consultation: "Book consultation", proposal: "Request proposal", learn: "Learn more" },
    home: {
      eyebrow: "CYBERSECURITY FOR FINANCIAL DATA",
      title: "Your trust. Our defense.",
      lead: "CERBERA protects accounting, financial, consulting, and confidential-data businesses with practical cybersecurity.",
      why: "Why CERBERA",
      whyText: "We treat security not as a control checklist, but as business resilience management.",
      benefits: ["Business-context risk", "Verifiable evidence", "Clear ownership and timing"],
      process: "A controlled security process",
      insight: "Latest insights",
      contact: "Start a conversation"
    }
  }
} as const;

export const ui = {
  uz: {
    menu: "Menyu",
    close: "Yopish",
    servicesTitle: "Risk atrofida qurilgan xavfsizlik xizmatlari",
    industriesTitle: "Maxfiy ish uchun yaratilgan",
    processLead: "Hujjatlashtirilgan hamkorlik birinchi suhbatdan qayta testgacha odamlaringiz, tizimlaringiz va muddatlaringizni himoya qiladi.",
    metricText: "Qarorlar va nazoratlar sizning amaliy ish sharoitingiz uchun ishlab chiqilgan.",
    optional: "Ixtiyoriy",
    portfolioCase: "MAXFIY KEYS",
    portfolioSummary: "Riskka asoslangan baholash, mas'ul bartaraf etish va mijoz ma'lumotlarini oshkor qilmasdan nazoratli tekshiruv.",
    caseTitle: "Keys / anonimlashtirilgan moliyaviy xizmatlar jamoasi",
    caseText: "Biz identifikatsiya, imtiyozli kirish va zaxira nazoratlarini xaritaladik; yuqori ta'sirli bo'shliqlarni ustuvorlashtirdik; va bartaraf etishni qayta test bilan tasdiqladik. Mijoz identifikatorlari va texnik tafsilotlar maxfiy qoladi.",
    nextStep: "CERBERA / KEYINGI QADAM",
    protectTitle: "Mijozlaringiz ishonadigan narsani himoya qiling.",
    protectLead: "Nimani himoya qilishingiz kerakligini ayting. Biz aniq, maxfiy keyingi qadam bilan javob beramiz.",
    download: "Yuklab olish",
    footerNavigate: "Navigatsiya",
    footerContact: "Aloqa",
    footerLegal: "Huquqiy ma'lumot",
    footerTagline: "Maxfiy ma'lumotlar bilan ishlaydigan tashkilotlar uchun kiberxavfsizlik.",
    businessHours: "Dushanba-Juma, 09:00-18:00",
    rights: "Barcha huquqlar himoyalangan."
  },
  ru: {
    menu: "Меню",
    close: "Закрыть",
    servicesTitle: "Услуги безопасности, построенные вокруг риска",
    industriesTitle: "Создано для конфиденциальной работы",
    processLead: "Документированное взаимодействие защищает людей, системы и сроки с первого разговора до повторного тестирования.",
    metricText: "Решения и контроли разработаны для вашей операционной реальности.",
    optional: "Необязательно",
    portfolioCase: "КОНФИДЕНЦИАЛЬНЫЙ КЕЙС",
    portfolioSummary: "Риск-ориентированная оценка, ответственное устранение и контролируемая проверка без раскрытия данных клиента.",
    caseTitle: "Кейс / анонимизированная команда финансовых услуг",
    caseText: "Мы сопоставили средства идентификации, привилегированный доступ и резервное копирование; приоритизировали критичные пробелы и подтвердили устранение повторным тестом. Идентификаторы клиента и технические детали остаются конфиденциальными.",
    nextStep: "CERBERA / СЛЕДУЮЩИЙ ШАГ",
    protectTitle: "Защитите то, чему доверяют ваши клиенты.",
    protectLead: "Расскажите, что нужно защитить. Мы ответим четким конфиденциальным следующим шагом.",
    download: "Скачать",
    footerNavigate: "Навигация",
    footerContact: "Контакты",
    footerLegal: "Юридическая информация",
    footerTagline: "Кибербезопасность для организаций, которым доверены конфиденциальные данные.",
    businessHours: "Понедельник-пятница, 09:00-18:00",
    rights: "Все права защищены."
  },
  en: {
    menu: "Menu",
    close: "Close",
    servicesTitle: "Security services built around risk",
    industriesTitle: "Built for confidential work",
    processLead: "A documented engagement protects your people, systems, and deadlines from the first conversation to the re-test.",
    metricText: "Decisions and controls designed for your operational reality.",
    optional: "Optional",
    portfolioCase: "CONFIDENTIAL CASE",
    portfolioSummary: "Risk-focused assessment, accountable remediation, and controlled validation without exposing client information.",
    caseTitle: "Case study / anonymized financial services team",
    caseText: "We mapped identity, privileged access, and backup controls; prioritized high-impact gaps; and validated remediation with a re-test. Client identifiers and technical details remain confidential.",
    nextStep: "CERBERA / NEXT STEP",
    protectTitle: "Protect what your clients trust.",
    protectLead: "Tell us what you need to protect. We will respond with a clear, confidential next step.",
    download: "Download",
    footerNavigate: "Navigate",
    footerContact: "Contact",
    footerLegal: "Legal",
    footerTagline: "Cybersecurity for organizations entrusted with confidential data.",
    businessHours: "Mon-Fri, 09:00-18:00",
    rights: "All rights reserved."
  }
} as const;

export const blogPosts = [
  {
    category: "Threat intelligence",
    title: {
      uz: "Moliya jamoalari uchun phishing signalini kuchaytirish",
      ru: "Как усилить сигнал фишинга для финансовых команд",
      en: "Strengthening phishing signal for finance teams"
    },
    excerpt: {
      uz: "Tekshiruv va eskalatsiya jarayonini xodim uchun sodda qiling.",
      ru: "Сделайте проверку и эскалацию простыми для сотрудника.",
      en: "Make verification and escalation simple for the employee."
    }
  },
  {
    category: "Compliance",
    title: {
      uz: "Kichik biznesda kirish nazoratlarini isbotlash",
      ru: "Как подтверждать контроль доступа в малом бизнесе",
      en: "Proving access controls in a small business"
    },
    excerpt: {
      uz: "Davriy ko'riklar auditga tayyorgarlik va riskni birgalikda yaxshilaydi.",
      ru: "Периодические обзоры одновременно улучшают готовность к аудиту и риск.",
      en: "Periodic reviews improve audit readiness and risk at the same time."
    }
  },
  {
    category: "Security operations",
    title: {
      uz: "SIEM use-case larini biznes riskidan boshlash",
      ru: "Начинайте SIEM use-case'ы с бизнес-риска",
      en: "Start SIEM use cases with business risk"
    },
    excerpt: {
      uz: "Ko'proq jurnal emas, mas'ul javob beriladigan yaxshi signal kerak.",
      ru: "Нужно не больше журналов, а лучший сигнал с назначенным реагированием.",
      en: "You need not more logs, but better signals with accountable response."
    }
  }
] as const;
