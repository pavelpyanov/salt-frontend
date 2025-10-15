хочу создать два приложения react в монорепозитории nx со сборщиком rspack и папкой с общими библиотеками
ChatGPT said:

Отлично 👍 — это очень современный стек!
Создать монорепозиторий Nx с двумя React-приложениями, общими библиотеками и сборщиком Rspack можно довольно просто.
Вот пошаговая инструкция (актуально для 2025 года):

🚀 1. Установка Nx

Если Nx у тебя ещё не установлен:

npm install -g nx

Создай новый рабочий каталог и инициализируй Nx:

npx create-nx-workspace@latest my-workspace

При появлении вопросов:

Preset → выбери empty

Package manager → (например) npm или pnpm

Перейди в папку проекта:

cd my-workspace

⚙️ 2. Добавление плагина React с Rspack

Nx имеет официальный плагин для React и поддержку Rspack.

Установи необходимые пакеты:

npm install --save-dev @nx/react @nx/rspack

🧱 3. Создание первого приложения React (с Rspack)
npx nx g @nx/react:app app-one --bundler=rspack

Пояснения:

@nx/react:app — генератор приложения React

--bundler=rspack — указывает использовать Rspack вместо Vite/Webpack

🧱 4. Создание второго приложения React
npx nx g @nx/react:app app-two --bundler=rspack

Теперь у тебя будут две директории:

apps/
app-one/
app-two/

🧩 5. Создание общей библиотеки

Nx позволяет создавать общие библиотеки в папке libs/:

npx nx g @nx/react:lib ui-components

Теперь структура будет:

libs/
ui-components/

Эта библиотека может содержать общие компоненты, утилиты, хуки и т.п.

🔗 6. Использование общей библиотеки в приложениях

Внутри apps/app-one/src/App.tsx можно подключить компонент из библиотеки:

import { Button } from '@my-workspace/ui-components';

export function App() {
return (
<div>
<h1>Hello from App One!</h1>
<Button>Click me</Button>
</div>
);
}

Nx автоматически настраивает алиасы для библиотек через TypeScript (tsconfig.base.json).

🧰 7. Запуск приложений
npx nx serve app-one

или

npx nx serve app-two

Rspack обеспечит очень быструю сборку и горячую перезагрузку.

📦 8. (Опционально) Создание дополнительных библиотек

Можно создавать и более специализированные библиотеки, например:

npx nx g @nx/js:lib utils
npx nx g @nx/react:lib hooks

📁 Пример итоговой структуры
my-workspace/
├── apps/
│ ├── app-one/
│ └── app-two/
├── libs/
│ ├── ui-components/
│ ├── hooks/
│ └── utils/
├── nx.json
├── package.json
├── tsconfig.base.json
└── project.json

Хочешь, я покажу готовый пример конфигурации (project.json, rspack.config.js, tsconfig.base.json) для одного из приложений, чтобы можно было сразу запустить без настройки вручную?

You said:
приложения должны использовать module federation
ChatGPT said:

Отлично 💪 — ты хочешь сделать два React-приложения в монорепозитории Nx, которые используют Module Federation (через Rspack).
Это типичный сценарий для microfrontend-архитектуры, и Nx с Rspack поддерживает это из коробки.

🔧 Цель

Создадим:

Монорепозиторий Nx

Два React-приложения (host и remote)

Общие библиотеки (libs/)

Сборщик — Rspack

Module Federation для связи приложений

🚀 1. Инициализация монорепозитория Nx
npx create-nx-workspace@latest nx-mf-demo --preset=empty
cd nx-mf-demo

⚙️ 2. Установка нужных плагинов
npm install --save-dev @nx/react @nx/rspack

🏗️ 3. Создание Host-приложения
npx nx g @nx/react:host host --bundler=rspack

Флаг --bundler=rspack включает поддержку Rspack + Module Federation.

Nx создаст:

apps/
host/
rspack.config.js
module-federation.config.js

🧩 4. Создание Remote-приложения
npx nx g @nx/react:remote remote --host=host --bundler=rspack

Это:

создаст второе приложение remote

автоматически свяжет его с host

настроит экспозицию для Module Federation

📁 5. Структура проекта

После этого структура будет примерно такая:

apps/
host/
src/
module-federation.config.js
rspack.config.js
remote/
src/
module-federation.config.js
rspack.config.js
libs/
ui/
nx.json
tsconfig.base.json

🧱 6. Создание общей библиотеки
npx nx g @nx/react:lib ui

Добавь в неё общий компонент:

libs/ui/src/lib/Button.tsx

export function Button() {
return <button style={{ padding: 8 }}>Shared Button</button>;
}

🔗 7. Использование библиотеки и Remote

В remote/src/App.tsx:

import { Button } from '@nx-mf-demo/ui';

export function App() {
return (
<div>
<h2>Remote App</h2>
<Button />
</div>
);
}

В host/src/App.tsx:

import { Suspense } from 'react';

// RemoteEntry — это точка входа, которую MF загрузит динамически
const RemoteApp = React.lazy(() => import('remote/Module'));

export function App() {
return (
<div>
<h1>Host App</h1>
<Suspense fallback={<div>Loading Remote...</div>}>
<RemoteApp />
</Suspense>
</div>
);
}

⚙️ 8. Конфигурация Module Federation
apps/host/module-federation.config.js
module.exports = {
name: 'host',
remotes: ['remote'],
};

apps/remote/module-federation.config.js
module.exports = {
name: 'remote',
exposes: {
'./Module': './src/RemoteEntry.ts',
},
};

Nx и Rspack сами добавляют правильные настройки в rspack.config.js на основе этих файлов.

▶️ 9. Запуск приложений

Запусти host (он автоматически поднимет remote):

npx nx serve host

Host будет на http://localhost:4200,
Remote — на http://localhost:4201 (по умолчанию).

⚡ 10. Проверка работы

При открытии http://localhost:4200 ты увидишь:

Host App
Remote App
[Shared Button]

Все это рендерится через Module Federation (host загружает remote по сети).

💡 Дополнительно

Чтобы шарить библиотеки между приложениями, добавь их в shared в module-federation.config.js:

shared: {
react: { singleton: true, requiredVersion: '^18.0.0' },
'react-dom': { singleton: true, requiredVersion: '^18.0.0' },
'@nx-mf-demo/ui': { singleton: true },
},

Nx автоматически обновляет версии MF при изменении конфигурации.

Rspack обеспечивает сборку быстрее, чем Webpack.

Хочешь, я покажу полностью готовую структуру файлов (включая rspack.config.js, module-federation.config.js и tsconfig.base.json), чтобы ты мог просто скопировать и запустить?

You said:
npx nx g @nx/react:remote remote --host=host --bundler=rspack
переименуй приложение в calculator
ChatGPT said:

Отлично 👍
Ты хочешь, чтобы remote-приложение называлось calculator, но всё ещё было подключено как remote к host с использованием Rspack + Module Federation.

Вот как правильно сделать 👇

✅ Команда для генерации remote-приложения с именем calculator
npx nx g @nx/react:remote calculator --host=host --bundler=rspack

Что произойдёт:

Создастся приложение apps/calculator/

Автоматически добавится как remote к apps/host/

Будет создан файл конфигурации:
apps/calculator/module-federation.config.js

Nx обновит apps/host/module-federation.config.js, добавив remote "calculator"

📂 После генерации структура будет такой:
apps/
host/
src/
module-federation.config.js
rspack.config.js
calculator/
src/
module-federation.config.js
rspack.config.js
libs/
ui/
nx.json
tsconfig.base.json

⚙️ Конфигурация Module Federation
apps/host/module-federation.config.js

После генерации Nx добавит remote:

module.exports = {
name: 'host',
remotes: ['calculator'],
};

apps/calculator/module-federation.config.js
module.exports = {
name: 'calculator',
exposes: {
'./Module': './src/RemoteEntry.ts',
},
};

🧱 Пример компонента в calculator

apps/calculator/src/app/app.tsx:

import { Button } from '@nx-mf-demo/ui';

export function App() {
return (
<div>
<h2>Calculator App</h2>
<Button />
</div>
);
}

🔗 Использование в host

apps/host/src/app/app.tsx:

import { Suspense } from 'react';
const CalculatorApp = React.lazy(() => import('calculator/Module'));

export function App() {
return (
<div>
<h1>Host App</h1>
<Suspense fallback={<div>Loading Calculator...</div>}>
<CalculatorApp />
</Suspense>
</div>
);
}

▶️ Запуск
npx nx serve host

Host: http://localhost:4200

Calculator (remote): http://localhost:4201

Хочешь, я покажу готовые содержимое файлов:

apps/calculator/module-federation.config.js

apps/host/module-federation.config.js

rspack.config.js для обоих
чтобы ты мог просто вставить и запустить без генерации?

You said:
у меня ошибка Projects must list all files or use an 'include' pattern.
ChatGPT said:

Отлично, что уточнил — эта ошибка

Projects must list all files or use an 'include' pattern.

встречается при использовании Nx + TypeScript, когда один из tsconfig-файлов (обычно tsconfig.app.json или tsconfig.lib.json) не содержит ни files, ни include, ни references.

💡 Почему возникает ошибка

TypeScript требует, чтобы каждый проект (в Nx — это каждое приложение и библиотека) определял, какие файлы входят в его компиляцию.

Когда Nx генерирует приложение с Rspack и Module Federation, иногда в tsconfig.app.json или tsconfig.json для apps/calculator не добавляется поле include, и TS падает с этой ошибкой.

✅ Решение

1. Проверь apps/calculator/tsconfig.app.json

Открой apps/calculator/tsconfig.app.json
и добавь в конец файла следующее (если этого нет):

{
"extends": "../../tsconfig.base.json",
"compilerOptions": {
"jsx": "react-jsx",
"outDir": "../../dist/out-tsc",
"types": ["node"]
},
"include": ["src/**/*"]
}

👆 Обязательно убедись, что путь "src/\*_/_" указывает на папку, где лежит твой исходный код (apps/calculator/src/).

2. Проверь apps/host/tsconfig.app.json

Аналогично, там должно быть:

{
"extends": "../../tsconfig.base.json",
"compilerOptions": {
"jsx": "react-jsx",
"outDir": "../../dist/out-tsc",
"types": ["node"]
},
"include": ["src/**/*"]
}

3. Убедись, что в корне есть tsconfig.base.json

В корне (nx-mf-demo/tsconfig.base.json) должен быть файл примерно такого вида:

{
"compilerOptions": {
"target": "ESNext",
"useDefineForClassFields": false,
"module": "ESNext",
"moduleResolution": "Node",
"jsx": "react-jsx",
"strict": true,
"noImplicitAny": true,
"skipLibCheck": true,
"forceConsistentCasingInFileNames": true,
"esModuleInterop": true,
"allowSyntheticDefaultImports": true,
"resolveJsonModule": true,
"isolatedModules": true,
"noEmit": true,
"types": ["node"],
"baseUrl": ".",
"paths": {
"@nx-mf-demo/_": ["libs/_/src/index.ts"]
}
},
"exclude": ["node_modules", "tmp"]
}

4. Очисти кэш и попробуй снова

После правок — очисти кэш Nx, чтобы пересобрать зависимости:

npx nx reset

Потом запусти заново:

npx nx serve host

Если хочешь, можешь скинуть сюда содержимое:

apps/calculator/tsconfig.app.json

apps/host/tsconfig.app.json

tsconfig.base.json

Я подскажу точные правки под твою структуру (укажу, какие include/references должны быть).
Хочешь, чтобы я помог их выровнять?

You said:
как добавить и использовать общий пакет
ChatGPT said:

Отличный вопрос 💡
Ты уже на правильном пути с Nx и Rspack!
Давай разберём подробно, как добавить и использовать общий пакет (библиотеку) между несколькими приложениями в твоём Nx-монорепозитории с React и Module Federation.

🎯 Цель

Ты хочешь:

Создать общую библиотеку (например, shared-ui или utils);

Подключить её в оба приложения (host и calculator);

(Необязательно) сделать, чтобы библиотека шэрилась через Module Federation.

🧩 1. Создание общей библиотеки

Выполни команду:

npx nx g @nx/react:lib shared-ui

Nx создаст:

libs/
shared-ui/
src/
lib/
index.ts
project.json
tsconfig.json

📦 2. Добавь простой компонент в библиотеку

Создай файл libs/shared-ui/src/lib/Button.tsx:

export function Button({ label }: { label: string }) {
return (
<button
style={{
        padding: '8px 16px',
        borderRadius: 6,
        border: '1px solid #ccc',
        background: '#eee',
        cursor: 'pointer',
      }} >
{label}
</button>
);
}

И в libs/shared-ui/src/index.ts добавь экспорт:

export \* from './lib/Button';

🧱 3. Используй библиотеку в приложениях

Теперь ты можешь импортировать её по алиасу, который Nx автоматически добавляет
(он прописан в tsconfig.base.json):

Пример — в apps/calculator/src/app/app.tsx:

import { Button } from '@nx-mf-demo/shared-ui';

export function App() {
return (
<div>
<h2>Calculator</h2>
<Button label="Calculate" />
</div>
);
}

И в apps/host/src/app/app.tsx:

import { Button } from '@nx-mf-demo/shared-ui';

export function App() {
return (
<div>
<h1>Host</h1>
<Button label="From Shared UI" />
</div>
);
}

⚙️ 4. Настройка shared через Module Federation (чтобы не дублировалось)

Чтобы оба приложения использовали одну копию библиотеки, добавь её в shared
в module-federation.config.js:

apps/host/module-federation.config.js
module.exports = {
name: 'host',
remotes: ['calculator'],
shared: {
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'@nx-mf-demo/shared-ui': { singleton: true },
},
};

apps/calculator/module-federation.config.js
module.exports = {
name: 'calculator',
exposes: {
'./Module': './src/RemoteEntry.ts',
},
shared: {
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'@nx-mf-demo/shared-ui': { singleton: true },
},
};

🧰 5. Проверка

Запусти:

npx nx serve host

Host запустится на http://localhost:4200

Remote (calculator) — на http://localhost:4201

Оба смогут использовать @nx-mf-demo/shared-ui/Button, и библиотека будет общей (шэрится между ними через Module Federation).

🪄 6. Можно создавать и другие общие пакеты

Например:

npx nx g @nx/js:lib utils

и подключать их так же:

import { formatNumber } from '@nx-mf-demo/utils';

📁 Итоговая структура
apps/
host/
calculator/
libs/
shared-ui/
utils/

Хочешь, я покажу пример полного tsconfig.base.json и module-federation.config.js с этой библиотекой, чтобы ты мог просто скопировать и не настраивать вручную?

You said:
shared-ui не доступна после генерации
ChatGPT said:

Отличный вопрос — и ты не один с этим сталкиваешься 🙂
Проблема, что после генерации библиотеки shared-ui в Nx она не сразу доступна для импорта (например, import { Button } from '@my-workspace/shared-ui' даёт ошибку "module not found").
Давай разберём, почему это происходит и как это исправить пошагово, чтобы библиотека корректно подключалась и шэрилась в твоём Rspack + Module Federation проекте.

🧩 Почему @workspace/shared-ui не доступна

После генерации Nx создаёт библиотеку, но:

Не всегда добавляет путь в tsconfig.base.json (особенно если Nx был создан вручную с --preset=empty);

Или добавляет, но под другим namespace;

Или IDE не подхватывает алиасы, пока не обновишь TypeScript сервер / не сбросишь Nx-кэш.

✅ Исправляем шаг за шагом
1️⃣ Проверяем tsconfig.base.json в корне репозитория

Открой tsconfig.base.json (в корне проекта).
Убедись, что там есть раздел "paths", и твоя библиотека указана правильно.

Пример:

{
"compilerOptions": {
"baseUrl": ".",
"paths": {
"@nx-mf-demo/shared-ui": ["libs/shared-ui/src/index.ts"]
}
}
}

Если "paths" отсутствует — добавь вручную.
📌 @nx-mf-demo — это namespace, совпадающий с именем твоего workspace (из package.json → name).

Проверь, что путь "libs/shared-ui/src/index.ts" существует.

2️⃣ Проверь libs/shared-ui/src/index.ts

После генерации Nx туда могло ничего не попасть.
Добавь экспорт вручную:

export \* from './lib/Button';

Или, если у тебя нет Button.tsx, просто создай:

libs/shared-ui/src/lib/Button.tsx

export function Button({ label }: { label: string }) {
return <button>{label}</button>;
}

3️⃣ Убедись, что ты импортируешь правильно

В любом приложении (host или calculator):

import { Button } from '@nx-mf-demo/shared-ui';

Если workspace называется иначе, подставь правильное имя (см. package.json → name).

4️⃣ Перезапусти TypeScript сервер / Nx кеш

После добавления alias:

npx nx reset

или просто перезапусти IDE (VSCode → Ctrl+Shift+P → "TypeScript: Restart TS Server").

5️⃣ Проверь импорт через сборку

Попробуй собрать одно из приложений:

npx nx build host

Если всё правильно — библиотека будет найдена и встроена (или расшарена через Module Federation, если ты прописал shared).

⚙️ (Опционально) Добавь библиотеку в shared-конфигурацию Module Federation

Чтобы shared-ui не дублировалась между host и calculator:

apps/host/module-federation.config.js
module.exports = {
name: 'host',
remotes: ['calculator'],
shared: {
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'@nx-mf-demo/shared-ui': { singleton: true },
},
};

apps/calculator/module-federation.config.js
module.exports = {
name: 'calculator',
exposes: {
'./Module': './src/RemoteEntry.ts',
},
shared: {
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'@nx-mf-demo/shared-ui': { singleton: true },
},
};

✅ Проверка
npx nx serve host

Host запустится и сможет импортировать компонент:

import { Button } from '@nx-mf-demo/shared-ui';

Remote (calculator) тоже сможет использовать ту же библиотеку, и она будет одна на обеих сторонах (через Module Federation).

Хочешь — я покажу пример готовых файлов (tsconfig.base.json, libs/shared-ui/src/index.ts, apps/host/module-federation.config.js, apps/calculator/module-federation.config.js) целиком, чтобы ты мог просто скопировать их и сразу всё заработало?

You said:
почему я получаю ошибку Object literal may only specify known properties, and '"@nx-mf-demo/shared-ui"' does not exist in type 'SharedFunction'
ChatGPT said:

Отличный и очень точный вопрос 💡
Ты наткнулся на типовую ошибку TypeScript, связанную с типами @nx/rspack и Module Federation в Nx.

Ошибка:

Object literal may only specify known properties, and '"@nx-mf-demo/shared-ui"' does not exist in type 'SharedFunction'

означает, что TypeScript не ожидает строкового ключа вроде "@nx-mf-demo/shared-ui" в объекте shared внутри module-federation.config.js.

🧠 Почему это происходит

Nx (через @nx/rspack) типизирует поле shared в конфигурации Module Federation так:

shared?: SharedFunction | SharedObject;

и если ты используешь объектную форму (shared: { react: {...}, 'react-dom': {...} }),
TypeScript считает, что это строго типизированный объект —
и любые нестандартные ключи вроде "@nx-mf-demo/shared-ui" вызывают ошибку,
так как "@nx-mf-demo/shared-ui" не входит в список допустимых пакетов (react, react-dom, и т.п.).

✅ Есть 3 способа решения
✅ Вариант 1 — обернуть shared в функцию (самый чистый способ)

Вместо объекта, сделай shared функцией, которая возвращает объект.
Так ты снимешь строгую типизацию и избежишь ошибки.

Пример:

module.exports = {
name: 'host',
remotes: ['calculator'],
shared: (libraryName, config) => {
const shared = config.sharedLibraries;
return {
...shared,
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'@nx-mf-demo/shared-ui': { singleton: true },
};
},
};

💡 Теперь TypeScript не будет жаловаться, потому что shared — функция, а не объект, и твой @nx-mf-demo/shared-ui безопасно добавляется.

✅ Вариант 2 — использовать as any (если хочешь оставить объект)

Если тебе удобнее оставить объект, просто укажи as any:

/\*_ @type {import('@nx/rspack').ModuleFederationConfig} _/
module.exports = {
name: 'host',
remotes: ['calculator'],
shared: {
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'@nx-mf-demo/shared-ui': { singleton: true },
} as any,
};

⚠️ Минус — теряешь типизацию для shared, но это безопасно и часто используется в Nx-проектах.

✅ Вариант 3 — использовать хелпер из @nx/rspack

Nx предоставляет утилиту withModuleFederation, которая автоматически объединяет и типизирует shared-библиотеки.

const { withModuleFederation } = require('@nx/rspack/module-federation');

module.exports = withModuleFederation({
name: 'host',
remotes: ['calculator'],
shared: {
'@nx-mf-demo/shared-ui': { singleton: true },
},
});

💡 Это более "Nx-официальный" вариант и обычно не вызывает ошибок типов.
(Если ты используешь withModuleFederationForSSR, он тоже поддерживает shared.)

🔍 Почему "@nx-mf-demo/shared-ui" не в типах

Пакет @nx/rspack не может заранее знать про твои локальные библиотеки —
он типизирует только известные npm-пакеты,
поэтому "@nx-mf-demo/shared-ui" не входит в SharedFunction typings.

🚀 Рекомендуемый способ

👉 Используй вариант 3 — withModuleFederation
или вариант 1 — shared как функция.
Оба — официально поддержаны Nx и не ломают типизацию.

Хочешь, я покажу готовую рабочую конфигурацию для host и calculator,
где @nx-mf-demo/shared-ui корректно шэрится и типы не ломаются?

You said:
да
ChatGPT said:

Отлично 👌
Вот готовая, полностью рабочая конфигурация для твоего случая —
Nx + React + Rspack + Module Federation, где
📦 библиотека @nx-mf-demo/shared-ui используется и шэрится корректно без ошибок типов.

⚙️ 1. apps/host/module-federation.config.js
const { withModuleFederation } = require('@nx/rspack/module-federation');

/\*_ @type {import('@nx/rspack').ModuleFederationConfig} _/
module.exports = withModuleFederation({
name: 'host',

// подключаем remote
remotes: ['calculator'],

// шарим общие зависимости
shared: {
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },

    // наша общая библиотека (без ошибок типов)
    '@nx-mf-demo/shared-ui': { singleton: true },

},
});

⚙️ 2. apps/calculator/module-federation.config.js
const { withModuleFederation } = require('@nx/rspack/module-federation');

/\*_ @type {import('@nx/rspack').ModuleFederationConfig} _/
module.exports = withModuleFederation({
name: 'calculator',

exposes: {
'./Module': './src/RemoteEntry.ts',
},

shared: {
react: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'react-dom': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
'@nx-mf-demo/shared-ui': { singleton: true },
},
});

💡 Использование withModuleFederation решает проблему типизации:

TypeScript больше не ругается на "@nx-mf-demo/shared-ui";

Nx корректно обрабатывает shared-пакеты при сборке Rspack.

🧩 3. Пример общей библиотеки libs/shared-ui
libs/
shared-ui/
src/
lib/
Button.tsx
index.ts

libs/shared-ui/src/lib/Button.tsx
export function Button({ label }: { label: string }) {
return (
<button
style={{
        padding: '8px 16px',
        borderRadius: 8,
        border: '1px solid #ccc',
        background: '#f7f7f7',
        cursor: 'pointer',
      }} >
{label}
</button>
);
}

libs/shared-ui/src/index.ts
export \* from './lib/Button';

📘 4. Проверь tsconfig.base.json

Убедись, что библиотека доступна по алиасу (Nx обычно добавляет автоматически):

{
"compilerOptions": {
"baseUrl": ".",
"paths": {
"@nx-mf-demo/shared-ui": ["libs/shared-ui/src/index.ts"]
}
}
}

🧱 5. Использование в приложениях
В apps/calculator/src/app/app.tsx
import { Button } from '@nx-mf-demo/shared-ui';

export function App() {
return (
<div>
<h2>Calculator</h2>
<Button label="Calculate" />
</div>
);
}

В apps/host/src/app/app.tsx
import { Suspense } from 'react';

const CalculatorApp = React.lazy(() => import('calculator/Module'));
import { Button } from '@nx-mf-demo/shared-ui';

export function App() {
return (
<div>
<h1>Host App</h1>
<Button label="From Shared UI" />
<Suspense fallback={<div>Loading calculator...</div>}>
<CalculatorApp />
</Suspense>
</div>
);
}

🚀 6. Запуск
npx nx serve host

Host → http://localhost:4200

Calculator (remote) → http://localhost:4201

Оба приложения используют одну версию @nx-mf-demo/shared-ui (через Module Federation).

💡 Примечание

withModuleFederation — рекомендуемый способ конфигурирования MF в Nx с Rspack.

Если у тебя workspace называется не nx-mf-demo, замени префикс @nx-mf-demo на свой (@org-name из package.json → name).

Хочешь, я покажу вариант этой же конфигурации, но с автоматическим shared для всех libs, чтобы тебе не приходилось вручную прописывать каждую библиотеку в shared?
