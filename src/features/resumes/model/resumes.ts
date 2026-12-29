import { SITE } from "../../../shared/config/site";

export type ResumeAccent = "backend" | "fullstack" | "ai";

export interface ResumeSkillLine {
  label: string;
  items: string;
}

export interface ResumeJob {
  role: string;
  company: string;
  dates: string;
  duration: string;
  context?: string;
  bullets: readonly string[];
  note?: string;
  stack: string;
}

export interface ResumeDetail {
  profileLead: string;
  profileText: string;
  skills: readonly ResumeSkillLine[];
  jobs: readonly ResumeJob[];
  education: string;
  languages: string;
}

export interface ResumeItem {
  id: ResumeAccent;
  num: string;
  heroLabel: string;
  title: string;
  tech: string;
  fullTitle: string;
  description: string;
  chips: readonly string[];
  pdf: string;
  hhUrl: string;
  detail: ResumeDetail;
}

export const RESUME_ACCENTS: Record<
  ResumeAccent,
  { card: string; soft: string }
> = {
  backend: { card: "#8fc0ff", soft: "rgba(143, 192, 255, .16)" },
  fullstack: { card: "#86e3cf", soft: "rgba(134, 227, 207, .15)" },
  ai: { card: "#d2b3ff", soft: "rgba(210, 179, 255, .15)" },
};

/* ── Роли и общие формулировки ────────────────────────────────────────── */

const EXPERIENCE_YEARS = "6 лет коммерческой разработки";

interface RoleIdentity {
  id: ResumeAccent;
  heroLabel: string;
  title: string;
  tech: string;
}

export const ROLES: Record<ResumeAccent, RoleIdentity> = {
  backend: {
    id: "backend",
    heroLabel: "Backend",
    title: "Backend-разработчик",
    tech: "C#/.NET",
  },
  fullstack: {
    id: "fullstack",
    heroLabel: "Fullstack",
    title: "Fullstack-разработчик",
    tech: "C#/.NET · React",
  },
  ai: {
    id: "ai",
    heroLabel: "AI/LLM-инженер",
    title: "AI/LLM-инженер",
    tech: "Python · C#",
  },
};

function humanTech(tech: string): string {
  return tech.replaceAll(" · ", ", ");
}

function buildFullTitle(role: RoleIdentity, withParens = false): string {
  return withParens
    ? `${role.title} (${humanTech(role.tech)})`
    : `${role.title} ${role.tech}`;
}

export const AI_PROFILE = {
  doing:
    "Что делаю: интеграция LLM и компьютерного зрения в сервисы, RAG-поиск (эмбеддинги, векторный индекс), отказоустойчивые асинхронные конвейеры.",
  agents:
    "AI-агенты (Claude Code, OpenCode) - часть ежедневного процесса разработки.",
} as const;

/* ── Скайтек Медиа: у каждого резюме своя версия ─────────────────────── */

export const JOB_SKAYTEK_BACKEND: ResumeJob = {
  role: "C#/.NET-разработчик",
  company: "Скайтек Медиа",
  dates: "март 2025 — октябрь 2026",
  duration: "1 год 8 мес.",
  context:
    "Разрабатывал веб-сервисы для медиааналитики и рекламного планирования. Отвечал за .NET-бэкенд нескольких продуктов: по части проектов напрямую обсуждал требования с заказчиком, проектировал сервисы и интеграции, планировал доработки и поддерживал решения после запуска. Работал в команде из трёх разработчиков и тимлида, участвовал в ревью кода.",
  bullets: [
    "Спроектировал и разработал сервис поиска рекламных интеграций лекарственных препаратов в видео целиком: бэкенд на ASP.NET Core, интерфейс, хранение видео в MinIO, Python-воркеры. Разбор 50-минутного выпуска занимает 5-15 минут, аналитик проверяет только найденные фрагменты вместо просмотра целиком.",
    "Собрал анализ видео на Python: обучил YOLO (отсекает около 90% нерелевантных кадров), подключил VLM для распознавания препарата и сверку названия со справочником Росздравнадзора.",
    "Сделал очередь фоновых заданий на Redis с сохранением этапов: после сбоя воркера обработка продолжается с места остановки, готовые шаги не повторяются.",
    "С нуля разработал «Медиа-микс калькулятор» на C# и React: расчёт рейтингов и ранжирование каналов под выбранную аудиторию.",
    "Доработал оптимизатор рекламных охватов на Django и React: исправил ошибки в расчётах, наладил сбор статистики Wordstat и отчётность.",
    "Настроил сбор логов и мониторинг в Grafana и Loki, разбирал по ним инциденты.",
  ],
  note: "Сервисы внедрены и используются.",
  stack:
    "C#, .NET 9/10, ASP.NET Core, EF Core, PostgreSQL, Redis, MinIO, Docker, Grafana, Loki, React, TypeScript, Python, Django, OpenCV, YOLO, LLM/VLM.",
};

export const JOB_SKAYTEK_FULLSTACK: ResumeJob = {
  role: "C#/.NET-разработчик",
  company: "Скайтек Медиа",
  dates: "март 2025 — октябрь 2026",
  duration: "1 год 8 мес.",
  context:
    "Разрабатывал веб-сервисы для медиааналитики и рекламного планирования. Отвечал за .NET-бэкенд и интерфейсы нескольких продуктов: обсуждал требования с заказчиком, проектировал сервисы и интеграции, поддерживал решения после запуска. Работал в команде из трёх разработчиков и тимлида, участвовал в ревью кода.",
  bullets: [
    "С нуля разработал «Медиа-микс калькулятор» на C# и React: расчёт рейтингов, обработка данных медиапотребления и ранжирование каналов под выбранную аудиторию.",
    "Доработал MVP оптимизатора рекламных охватов на Django и React: переписал часть реализации, исправил ошибки в расчётах, наладил сбор статистики Wordstat и формирование отчётности.",
    "Спроектировал и разработал сервис поиска рекламных интеграций лекарственных препаратов в видео целиком: бэкенд на ASP.NET Core, интерфейс, хранение видео в MinIO, Python-воркеры. Разбор 50-минутного выпуска занимает 5-15 минут, аналитик проверяет только найденные фрагменты вместо просмотра целиком.",
    "Собрал анализ видео на Python: обучил YOLO (отсекает около 90% нерелевантных кадров), подключил VLM для распознавания препарата и сверку названия со справочником Росздравнадзора.",
    "Сделал очередь фоновых заданий на Redis с сохранением этапов: после сбоя воркера обработка продолжается с места остановки, готовые шаги не повторяются.",
    "Настроил сбор логов и мониторинг в Grafana и Loki, разбирал по ним инциденты.",
  ],
  note: "Сервисы внедрены и используются.",
  stack:
    "C#, .NET 9/10, ASP.NET Core, EF Core, PostgreSQL, Redis, MinIO, Docker, Grafana, Loki, React, TypeScript, Python, Django, OpenCV, YOLO, LLM/VLM.",
};

const JOB_SKAYTEK_AI: ResumeJob = {
  role: "C#/.NET-разработчик",
  company: "Скайтек Медиа",
  dates: "март 2025 — октябрь 2026",
  duration: "1 год 8 мес.",
  context:
    "Разрабатывал веб-сервисы для медиааналитики и рекламного планирования. Отвечал за .NET-бэкенд и ML-часть нескольких продуктов: обсуждал требования с заказчиком, проектировал сервисы и интеграции, поддерживал решения после запуска. Работал в команде из трёх разработчиков и тимлида, участвовал в ревью кода.",
  bullets: [
    "Написал Python-модули анализа видео: собрал и аугментировал датасеты, обучил YOLO (отсекает около 90% нерелевантных кадров), настроил и интегрировал LLM/VLM для распознавания препарата в кадре и сверки названия со справочником Росздравнадзора.",
    "Спроектировал и разработал сервис поиска рекламных интеграций лекарственных препаратов в видео целиком: бэкенд на ASP.NET Core, Python-воркеры анализа, хранение в MinIO. Разбор 50-минутного выпуска занимает 5-15 минут, аналитик проверяет только найденные фрагменты вместо просмотра целиком.",
    "Реализовал очередь фоновых заданий на Redis с персистентностью и возобновлением после сбоя воркера: конвейер сохраняет результаты каждого этапа и при повторном запуске пропускает уже готовые шаги.",
    "Доработал MVP оптимизатора рекламных охватов на Django и React: частично переписал реализацию, исправил ошибки в расчётах, развивал сервис сбора статистики Wordstat и отчётность.",
    "Настроил сбор логов и мониторинг в Grafana и Loki, использовал их для диагностики и разбора инцидентов.",
  ],
  note: "Сервисы внедрены и используются.",
  stack:
    "Python, OpenCV, YOLO, LLM/VLM, C#, .NET 9/10, ASP.NET Core, EF Core, PostgreSQL, Redis, MinIO, Docker, Grafana, Loki, React, TypeScript, Django.",
};

/* ── АСЭ: общая для Backend и AI, своя для Fullstack ──────────────────── */

export const JOB_ASE_BACKEND: ResumeJob = {
  role: "Инженер-программист (C#/.NET)",
  company: "Инжиниринговая компания «АСЭ»",
  dates: "сентябрь 2024 — февраль 2025",
  duration: "6 месяцев",
  context: "СЭД: разрабатывал бэкенд, вёл разработку на проекте.",
  bullets: [
    "Собрал базовый бэкенд СЭД и настроил его под задачи проекта.",
    "Сделал очередь согласования документов на RabbitMQ с интерфейсом на React: создание, изменение и удаление заданий автоматизированы.",
    "Вёл разработку на проекте: разбивал задачи бэкенда и ставил их младшему разработчику.",
    "Участвовал в проектировании системы: предлагал решения по выбору технологий и устройству отдельных узлов (например, пагинации).",
    "Интегрировал сервисы СЭД с внешними системами через Kafka и REST API.",
    "Настроил JWT-авторизацию, упаковал сервисы в Docker, настроил CI/CD в GitLab и Jenkins.",
  ],
  stack:
    "C#, ASP.NET, PostgreSQL, Kafka, RabbitMQ, Redis, Docker, React, TypeScript, GitLab CI, Jenkins.",
};

export const JOB_ASE_FULLSTACK: ResumeJob = {
  ...JOB_ASE_BACKEND,
  context: "СЭД: разрабатывал бэкенд и интерфейс, вёл разработку на проекте.",
  bullets: [
    "Сделал очередь согласования документов на RabbitMQ с интерфейсом на React: создание, изменение и удаление заданий автоматизированы.",
    "Собрал базовый бэкенд СЭД на ASP.NET и настроил его под задачи проекта.",
    "Вёл разработку на проекте: разбивал задачи и ставил их младшему разработчику.",
    "Участвовал в проектировании системы: предлагал решения по выбору технологий и устройству отдельных узлов (например, пагинации).",
    "Интегрировал сервисы СЭД с внешними системами через Kafka и REST API.",
    "Реализовал JWT-авторизацию, упаковал сервисы в Docker, настроил CI/CD в GitLab и Jenkins.",
  ],
};

/* ── ЛаБС: общая для Backend и AI, своя для Fullstack ─────────────────── */

const JOB_LABS_BACKEND: ResumeJob = {
  role: "Инженер-программист (C#/.NET)",
  company: "ООО «ЛаБС»",
  dates: "сентябрь 2023 — октябрь 2024",
  duration: "1 год 2 мес.",
  context:
    "Разработка и автоматизация корпоративных CRM и BPM-систем: веб-сервисы на ASP.NET Web API, интеграции через Kafka и RabbitMQ, Telegram-боты, отчётность.",
  bullets: [
    "Автоматизировал согласование отпусков, приём на работу и увольнение: строил маршруты движения и передачи документов, настроил отчёты на SQL.",
    "Сделал Telegram-ботов для CRM по управлению тендерами застройщиков: покупка и продажа тендеров, поиск строительных бригад с телефона, те же процессы видны в CRM. Один бот - с Web App на React.",
    "Автоматизировал отчётность на MS SQL и оптимизировал тяжёлые отчёты со множеством расчётных полей: собираются за секунды вместо минут.",
    "В ServiceDesk-системе для страхования настроил gRPC-интеграцию и автоматическое обогащение документов данными выбранной компании.",
    "Делал встраиваемые в бизнес-процессы интерфейсы: одностраничные приложения на Vue, React и Angular, встроенный Telegram-клиент на React.",
  ],
  note: "С сентября 2024 года - на полставке, параллельно с ИК «АСЭ».",
  stack:
    "C#, ASP.NET Web API, MS SQL Server, PostgreSQL, Kafka, RabbitMQ, React, Angular, Vue.",
};

const JOB_LABS_FULLSTACK: ResumeJob = {
  ...JOB_LABS_BACKEND,
  context:
    "Разработка и автоматизация корпоративных CRM и BPM-систем: веб-сервисы на ASP.NET Web API, интерфейсы на React, Vue и Angular, Telegram-боты, интеграции через Kafka и RabbitMQ, отчётность.",
  bullets: [
    "Сделал Telegram-ботов для CRM по управлению тендерами застройщиков: покупка и продажа тендеров, поиск строительных бригад с телефона, те же процессы видны в CRM. Один бот - с Web App на React.",
    "Делал встраиваемые в бизнес-процессы интерфейсы: одностраничные приложения на Vue, React и Angular, встроенный Telegram-клиент на React.",
    "Автоматизировал согласование отпусков, приём на работу и увольнение: строил маршруты движения и передачи документов, настроил отчёты на SQL.",
    "Автоматизировал отчётность на MS SQL и оптимизировал тяжёлые отчёты со множеством расчётных полей: собираются за секунды вместо минут.",
    "В ServiceDesk-системе для страхования настроил gRPC-интеграцию и автоматическое обогащение документов данными выбранной компании.",
  ],
};

/* ── Общие места для всех трёх резюме ─────────────────────────────────── */

const JOB_INFOTECH: ResumeJob = {
  role: "Fullstack-разработчик",
  company: "ООО «Информационные технологии»",
  dates: "ноябрь 2022 — август 2023",
  duration: "10 месяцев",
  bullets: [
    "Разрабатывал серверную и клиентскую часть на ASP.NET Web API и React.",
    "Разрабатывал и поддерживал сервисы интеграции (PostgreSQL, MongoDB, Redis).",
    "Оптимизировал производительность и надёжность сервисов, исправлял баги, занимался администрированием.",
  ],
  stack: "C#, ASP.NET Web API, React, PostgreSQL, MongoDB, Redis.",
};

const JOB_NOBILIS: ResumeJob = {
  role: "Fullstack-разработчик (C#/JS)",
  company: "ООО «Нобилис Тим»",
  dates: "июль 2020 — ноябрь 2022",
  duration: "2 года 5 мес.",
  context: "Начинал с позиции младшего разработчика.",
  bullets: [
    "Разрабатывал модули и веб-сервисы на ASP.NET для BPM/CRM-систем на платформе Terrasoft Creatio, автоматизировал бизнес-процессы клиентов.",
    "Делал валидацию данных на фронтенде и бэкенде, дорабатывал интерфейс на ExtJS, исправлял баги.",
  ],
  stack:
    "C#, ASP.NET Web API, Terrasoft Creatio, ExtJS, MS SQL Server, PostgreSQL.",
};

const EDUCATION =
  "МГТУ «Станкин», Москва — Информационные системы, бакалавр, 2023";
const LANGUAGES = "русский — родной, английский — B2";

/* ── Резюме ───────────────────────────────────────────────────────────── */

export const RESUMES: readonly ResumeItem[] = [
  {
    ...ROLES.backend,
    num: "01",
    fullTitle: buildFullTitle(ROLES.backend),
    description:
      "Сервисы на .NET: от проектирования API и очередей до продакшена. PostgreSQL, Redis, Kafka, Docker, Grafana и мониторинг.",
    chips: ["C#", "ASP.NET Core", "PostgreSQL", "Redis", "Kafka"],
    pdf: "/resume/Alexander_Korshunov_Backend_CSharp_NET.pdf",
    hhUrl: "https://hh.ru/resume/5f33e477ff0e2048140039ed1f337737755872",
    detail: {
      profileLead: `${buildFullTitle(ROLES.backend)}, ${EXPERIENCE_YEARS}.`,
      profileText: `Веду сервис от проектирования до продакшена: API, фоновые обработчики и очереди, интеграции, мониторинг. Беру задачи на стыке бэкенда и ML: в проде сервис, где .NET-бэкенд управляет Python-воркерами с YOLO и LLM/VLM. Пишу тесты на xUnit. ${SITE.conditions.availability}.`,
      skills: [
        {
          label: "Backend",
          items:
            "C#, .NET Core, ASP.NET Core, Entity Framework Core, REST API, xUnit, Telegram Bot API",
        },
        {
          label: "Данные и очереди",
          items:
            "PostgreSQL, MS SQL Server, MongoDB, Redis, Apache Kafka, RabbitMQ",
        },
        {
          label: "Инфраструктура",
          items: "Docker, Linux, Git, CI/CD, GitLab CI, Grafana, Loki",
        },
        { label: "Python и ML", items: "Python, OpenCV, Computer Vision, LLM" },
        { label: "Фронтенд", items: "JavaScript, TypeScript, ReactJS" },
        {
          label: "Архитектура",
          items: "ООП, SOLID, микросервисная архитектура",
        },
      ],
      jobs: [
        JOB_SKAYTEK_BACKEND,
        JOB_ASE_BACKEND,
        JOB_LABS_BACKEND,
        JOB_INFOTECH,
        JOB_NOBILIS,
      ],
      education: EDUCATION,
      languages: LANGUAGES,
    },
  },
  {
    ...ROLES.fullstack,
    num: "02",
    fullTitle: buildFullTitle(ROLES.fullstack, true),
    description:
      "Фича целиком: проектирую API и схему БД, пишу бизнес-логику и интерфейс на React и TypeScript. Есть опыт с Angular и Vue.",
    chips: ["C#", "React", "TypeScript", "PostgreSQL", "Angular"],
    pdf: "/resume/Alexander_Korshunov_Fullstack_CSharp_React.pdf",
    hhUrl: "https://hh.ru/resume/c9dddbb6ff0c1f16eb0039ed1f365465435837",
    detail: {
      profileLead: `${buildFullTitle(ROLES.fullstack, true)}, ${EXPERIENCE_YEARS}.`,
      profileText: `Веду фичу целиком: проектирую API и схему БД, пишу бизнес-логику и интерфейс на React и TypeScript. Бэкенд: .NET 9/10, ASP.NET Core, EF Core, PostgreSQL, Redis, Kafka, Docker. Фронтенд: React, TypeScript, есть опыт с Angular и Vue. Пишу тесты на xUnit, сервисы запускаю в Docker, участвую в code review. ${SITE.conditions.availability}.`,
      skills: [
        {
          label: "Backend",
          items:
            "C#, .NET Core, ASP.NET Core, Entity Framework Core, REST API, xUnit, Telegram Bot API",
        },
        {
          label: "Фронтенд",
          items: "JavaScript, TypeScript, ReactJS, Angular, Vue.js",
        },
        {
          label: "Данные и очереди",
          items:
            "PostgreSQL, MS SQL Server, MongoDB, Redis, Apache Kafka, RabbitMQ",
        },
        {
          label: "Инфраструктура",
          items: "Docker, Linux, Git, CI/CD, Grafana, Loki",
        },
        { label: "Python и ML", items: "Python, OpenCV, LLM" },
        {
          label: "Архитектура",
          items: "ООП, SOLID, микросервисная архитектура",
        },
      ],
      jobs: [
        JOB_SKAYTEK_FULLSTACK,
        JOB_ASE_FULLSTACK,
        JOB_LABS_FULLSTACK,
        JOB_INFOTECH,
        JOB_NOBILIS,
      ],
      education: EDUCATION,
      languages: LANGUAGES,
    },
  },
  {
    ...ROLES.ai,
    num: "03",
    fullTitle: buildFullTitle(ROLES.ai, true),
    description:
      "Python-воркеры и компьютерное зрение в продакшене: YOLO, OpenCV, LLM/VLM, RAG-поиск на эмбеддингах, FastAPI.",
    chips: ["Python", "FastAPI", "YOLO", "OpenCV", "LLM/VLM", "RAG"],
    pdf: "/resume/Alexander_Korshunov_AI_LLM_Engineer.pdf",
    hhUrl: "https://hh.ru/resume/f3c30b2bff118d88ca0039ed1f4b466d336277",
    detail: {
      profileLead: `${ROLES.ai.title}, ${EXPERIENCE_YEARS} (${humanTech(ROLES.ai.tech)}).`,
      profileText: `В проде - сервис видеоаналитики: .NET-бэкенд управляет Python-воркерами с YOLO и LLM/VLM. ${AI_PROFILE.doing} ${AI_PROFILE.agents} ${SITE.conditions.availability}.`,
      skills: [
        {
          label: "Python и ML",
          items: "Python, FastAPI, LLM, RAG, VLM, YOLO, OpenCV, AI-агенты",
        },
        {
          label: "Backend",
          items: "C#, .NET, ASP.NET Core, REST API, Интеграция систем",
        },
        {
          label: "Данные и хранилища",
          items:
            "PostgreSQL, MS SQL Server, SQL, Redis, Kafka, RabbitMQ, MinIO",
        },
        { label: "Инфраструктура", items: "Docker, Git" },
        { label: "Фронтенд", items: "TypeScript, React" },
      ],
      jobs: [
        JOB_SKAYTEK_AI,
        JOB_ASE_BACKEND,
        JOB_LABS_BACKEND,
        JOB_INFOTECH,
        JOB_NOBILIS,
      ],
      education: EDUCATION,
      languages: LANGUAGES,
    },
  },
];
