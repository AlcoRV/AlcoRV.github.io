import {
  AI_PROFILE,
  JOB_ASE_BACKEND,
  JOB_ASE_FULLSTACK,
  JOB_SKAYTEK_BACKEND,
  JOB_SKAYTEK_FULLSTACK,
} from "../../resumes/model/resumes";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  where: string;
  period: string;
  title: string;
  description: string;
  metrics?: readonly ProjectMetric[];
  chips: readonly string[];
}

function yearsRange(dates: string): string {
  const years = [...new Set(dates.match(/\d{4}/g) ?? [])];
  return years.length > 0 ? years.join(" — ") : dates;
}

function firstSentence(text: string): string {
  const end = text.indexOf(". ");
  return end === -1 ? text : text.slice(0, end + 1);
}

function upperFirst(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const aiDoing = upperFirst(AI_PROFILE.doing.replace(/^Что делаю:\s*/, ""));

/** Карточки проектов собираются из тех же буллетов опыта, что и модалки резюме. */
export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "video-analytics",
    where: JOB_SKAYTEK_BACKEND.company,
    period: yearsRange(JOB_SKAYTEK_BACKEND.dates),
    title: "Видеоаналитика рекламных интеграций",
    description: firstSentence(JOB_SKAYTEK_BACKEND.bullets[0]),
    metrics: [
      { value: "5–15 мин", label: "на разбор 50-минутного выпуска" },
      { value: "~90 %", label: "нерелевантных кадров отсекает YOLO" },
    ],
    chips: ["ASP.NET Core", "Python", "YOLO", "LLM/VLM", "Redis", "MinIO"],
  },
  {
    id: "media-mix",
    where: JOB_SKAYTEK_FULLSTACK.company,
    period: yearsRange(JOB_SKAYTEK_FULLSTACK.dates),
    title: "«Медиа-микс калькулятор»",
    description: JOB_SKAYTEK_FULLSTACK.bullets[0],
    metrics: [
      { value: "С нуля", label: "разработал сервис целиком" },
      { value: "C# + React", label: "бэкенд и интерфейс вместе" },
    ],
    chips: ["C#", "React", "TypeScript"],
  },
  {
    id: "sso-queue",
    where: JOB_ASE_FULLSTACK.company,
    period: yearsRange(JOB_ASE_FULLSTACK.dates),
    title: "Очередь согласования документов в СЭД",
    description: `${JOB_ASE_FULLSTACK.bullets[0]} ${JOB_ASE_BACKEND.bullets[5]}`,
    chips: ["ASP.NET", "RabbitMQ", "React", "Kafka", "Docker", "GitLab CI"],
  },
  {
    id: "rag-agents",
    where: "AI/LLM-практика",
    period: "Python",
    title: "RAG-поиск и AI-агенты",
    description: `${aiDoing} ${AI_PROFILE.agents}`,
    chips: ["LLM", "RAG", "VLM", "Python"],
  },
];
