const CONDITIONS = {
  location: "Москва",
  employment: "Постоянная работа по ТК РФ",
  formats: ["офис", "гибрид", "удалённо"],
  availability: "Готов выйти сразу",
} as const;

const lowerFirst = (text: string) =>
  text.charAt(0).toLowerCase() + text.slice(1);
const upperFirst = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

function joinWithOr(items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} или ${items[items.length - 1]}`;
}

const formatsHuman = joinWithOr(CONDITIONS.formats);

export const SITE = {
  name: "Александр Коршунов",
  brand: "AlcoRV",
  telegramUrl: "https://t.me/mor1408",
  telegramHandle: "@mor1408",
  email: "zennerqwert@ya.ru",
  phoneDisplay: "+7 977 554-81-62",
  phoneRaw: "+79775548162",
  phoneHref: "tel:+79775548162",
  githubUrl: "https://github.com/AlcoRV",
  githubLabel: "github.com/AlcoRV",
  conditions: CONDITIONS,
  status: `Открыт к предложениям · ${lowerFirst(CONDITIONS.availability)}`,
  heroFacts: [
    CONDITIONS.location,
    CONDITIONS.employment,
    upperFirst(CONDITIONS.formats.join(" · ")),
  ],
  contactLead: `${CONDITIONS.location}. ${CONDITIONS.employment}, формат — ${formatsHuman}. ${CONDITIONS.availability}.`,
  modalSubtitle: `${CONDITIONS.location} · ${lowerFirst(CONDITIONS.employment)} · ${formatsHuman}`,
} as const;
