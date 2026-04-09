This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


src/
 ├── app/
 │   ├── layout.tsx          # основной layout (header, footer, глобальные стили)
 │   └── page.tsx            # главная страница (Dashboard)
 │
 ├── components/             # переиспользуемые UI-компоненты
 │   ├── test/               # тестовые элементы (кнопки, модалки, карточки)
 │   ├── ui/                 # базовые элементы (кнопки, модалки, карточки)
 │   └── shared/             # глобальные элементы, которые могут использоваться в разных фичах
 │
 ├── features/
 │   └── tasks/              # фича "Задачи"
 │       ├── components/     # компоненты специфичные для задач (TaskCard, TaskColumn, TaskBoard)
 │       ├── store/          # Zustand store
 │       │   └── taskStore.ts
 │       ├── hooks/          # хуки по работе с задачами
 │       │   └── useTasks.ts
 │       └── types/          # типы TS
 │           └── task.types.ts
 │
 ├── hooks/                  # глобальные хуки, не привязанные к одной фиче
 │   └── useLocalStorage.ts
 │
 ├── lib/                    # утилиты и вспомогательные функции
 │   └── utils.ts
 │
 ├── styles/                 # глобальные стили и переменные Tailwind / SCSS (если нужны)
 │   ├── globals.css         # глобальные стили + Tailwind base
 │   └── variables.scss      # переменные SCSS, если захочешь комбинировать
 │
 └── types/                  # глобальные типы, если нужны
     └── index.ts


 📌 Пояснения к структуре
1. app/
    - Тут Next.js App Router хранит layout и страницы
    - layout.tsx → глобальный header (название, кнопка +New Task, переключатель темы)
2. components/ui/
    - Кнопки, модалки, input, toast — переиспользуемые
    - Можно подключать shadcn/ui компоненты сюда
3. components/shared/
    - Глобальные элементы, которые не относятся только к задачам
    - Например, Header, Footer, ThemeSwitcher
4. features/tasks/
    - Вся логика задач в одном месте: типы, store, специфичные компоненты, хуки
5. hooks/
    - useLocalStorage, useDebounce, или любой хук не привязанный к одной фиче
6. lib/
    - Утилиты: форматирование даты, сортировка, генерация цвета по приоритету и т.д.
7. styles/
    - Tailwind + SCSS вместе можно, если захочешь кастомные слои
    - globals.css — базовые классы
    - variables.scss — твои кастомные цвета/отступы
8. types/
    - Глобальные типы, например User, Settings, если появятся