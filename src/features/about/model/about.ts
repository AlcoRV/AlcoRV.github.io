export interface AboutItem {
  id: string;
  /** Эмодзи или "rune" — для фирменной SVG-руны. */
  icon: string;
  title: string;
  text: string;
}

export const ABOUT_ITEMS: readonly AboutItem[] = [
  {
    id: "cats",
    icon: "🐾",
    title: "Хозяин двух кошек",
    text: "Ответственный котобать. Дома они главные — и уже примеряют роль маскотов этой страницы.",
  },
  {
    id: "north",
    icon: "rune",
    title: "Скандинавия и викинги",
    text: "Нравятся викинги, Скандинавия и суровая северная эстетика.",
  },
  {
    id: "rock",
    icon: "🎸",
    title: "Рок и метал",
    text: "Фанат рока и металла — зовите на концерты (=",
  },
  {
    id: "board-games",
    icon: "🎲",
    title: "Настольные игры",
    text: "Играю в настольные игры: нравится и вдумчивая стратегия, и хорошая компания за столом.",
  },
  {
    id: "hard-tasks",
    icon: "🧩",
    title: "Сложные задачи",
    text: "Обожаю ломать голову над сложными задачами и разбираться во всяком — чем запутаннее, тем интереснее.",
  },
  {
    id: "arch",
    icon: "🐧",
    title: "Arch Linux",
    text: "Основная ОС — Arch Linux. Кстати, I use Arch, btw.",
  },
  {
    id: "homelab",
    icon: "🖥️",
    title: "Homelab",
    text: "Играюсь с домашним сервером: свой homelab с облаком, ботами и прочим домашним.",
  },
];
