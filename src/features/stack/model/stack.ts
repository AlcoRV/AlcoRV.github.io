import { RESUMES } from "../../resumes/model/resumes";

export interface StackGroup {
  title: string;
  items: readonly string[];
}

type GroupId = "backend" | "frontend" | "data" | "ml" | "infra" | "arch";

interface GroupConfig {
  id: GroupId;
  title: string;
  /** Инструменты из рабочих стеков, которых нет в списках навыков резюме. */
  extra?: readonly string[];
}

const GROUPS: readonly GroupConfig[] = [
  { id: "backend", title: "Backend", extra: [".NET 9/10", "gRPC"] },
  { id: "frontend", title: "Фронтенд" },
  { id: "data", title: "Данные и очереди" },
  { id: "ml", title: "Python и ML" },
  { id: "infra", title: "Инфраструктура", extra: ["Jenkins"] },
  { id: "arch", title: "Архитектура" },
];

const LABEL_TO_GROUP: Record<string, GroupId> = {
  Backend: "backend",
  Фронтенд: "frontend",
  "Данные и очереди": "data",
  "Данные и хранилища": "data",
  "Python и ML": "ml",
  Инфраструктура: "infra",
  Архитектура: "arch",
};

/** Синонимы из резюме, которые на сайте показываем одним названием. */
const SKILL_ALIASES: Record<string, string> = {
  ReactJS: "React",
  Kafka: "Apache Kafka",
  ".NET": ".NET Core",
};

/** Навыки, которые в резюме лежат в другой строке, а на сайте — в своей группе. */
const SKILL_MOVES: Record<string, GroupId> = {
  "Интеграция систем": "arch",
};

function collectSkills(): Map<GroupId, Set<string>> {
  const byGroup = new Map<GroupId, Set<string>>();

  for (const resume of RESUMES) {
    for (const line of resume.detail.skills) {
      const groupId = LABEL_TO_GROUP[line.label];
      if (!groupId) continue;

      for (const raw of line.items.split(",")) {
        const name = raw.trim();
        if (!name) continue;

        const normalized = SKILL_ALIASES[name] ?? name;
        const targetGroup = SKILL_MOVES[normalized] ?? groupId;
        const set = byGroup.get(targetGroup) ?? new Set<string>();
        set.add(normalized);
        byGroup.set(targetGroup, set);
      }
    }
  }

  return byGroup;
}

function buildStack(): readonly StackGroup[] {
  const byGroup = collectSkills();

  return GROUPS.map((group) => {
    const items = [...(byGroup.get(group.id) ?? [])];
    for (const extra of group.extra ?? []) {
      if (!items.includes(extra)) items.push(extra);
    }
    return { title: group.title, items };
  });
}

/** «Стек» на сайте = объединение навыков из всех резюме + инструменты из рабочих стеков. */
export const STACK: readonly StackGroup[] = buildStack();
