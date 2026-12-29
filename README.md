# alcorv.github.io

Сайт-визитка и портфолио Александра Коршунова: [alkorv.github.io](https://alkorv.github.io/).

**Стек:** Vite 8 · React 19 · TypeScript 5.9 (strict) · Tailwind CSS 4 · ESLint 9 (flat) · Prettier 3 · pnpm.

## Команды

```bash
pnpm install        # зависимости
pnpm dev            # дев-сервер (http://localhost:5173)
pnpm build          # typecheck + production-сборка в dist/
pnpm preview        # локальный просмотр dist/
pnpm lint           # ESLint
pnpm typecheck      # tsc --noEmit
pnpm format         # Prettier по всему проекту
pnpm format:check   # проверка форматирования
```

Требуется Node 22+ и pnpm (`packageManager` закреплён в `package.json`).

## Структура

```
index.html                 точка входа Vite: мета-теги, OG, JSON-LD, #root
public/                    статика как есть: assets/, resume/, robots.txt, sitemap.xml
src/
  main.tsx, App.tsx
  styles/index.css         Tailwind (@theme, база, keyframes, reveal), других CSS нет
  features/
    hero/       ui/Nav.tsx, Hero.tsx          model/site.ts
    resumes/    ui/ResumesSection.tsx, ResumeCard.tsx   model/resumes.ts
    projects/   ui/ProjectsSection.tsx, ProjectCard.tsx model/projects.ts
    stack/      ui/StackSection.tsx           model/stack.ts
    about/      ui/AboutSection.tsx           model/about.ts
    contacts/   ui/ContactsSection.tsx        model/contacts.ts
  shared/
    config/site.ts         имя, Telegram, email, телефон, GitHub
    hooks/                 useReveal, useCopy, useMobileMenu
    lib/                   cx, clipboard
    ui/                    Button, Chip, Container, Icon, SectionHeading, SiteFooter, Toast
```

Каждая секция — отдельная фича: разметка в `ui/`, контент в `model/*.ts`. Общие кнопки, чипы и иконки — в `shared/ui`.

## Как обновлять контент

- **Резюме (PDF):** положить файл в `public/resume/`, добавить/поправить запись в `src/features/resumes/model/resumes.ts`.
- **Проекты:** `src/features/projects/model/projects.ts`.
- **Стек, «Не только код», контакты:** соответствующие `model/*.ts`.
- **Контакты и ссылки:** `src/shared/config/site.ts`.
- **Фото/обложка для шеринга:** `public/assets/og-cover.png` (1200×630), мета-теги в `index.html`.
- **Пейзаж на первом экране:** `public/assets/hero.svg` (SVG без внешних картинок).

Стили — утилитами Tailwind прямо в JSX; глобальный CSS только для темы, фона body и анимации появления.

## Деплой

Push в `main` → GitHub Actions (`.github/workflows/deploy.yml`): `pnpm install --frozen-lockfile` → `pnpm lint` → `pnpm build` → публикация `dist/` в GitHub Pages.

В настройках репозитория: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Заметки

- Все ссылки на PDF и картинки абсолютные (`/resume/...`, `/assets/...`) — сайт живёт в корне `alkorv.github.io`.
