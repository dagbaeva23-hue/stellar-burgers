# Stellar Burgers

Single-page burger constructor built with React, TypeScript, React Router and Redux Toolkit.

## Local start

```bash
npm install
npm start
```

The Vite development server runs on `http://localhost:4000`. Set `BURGER_API_URL`
in `.env` only when a different API endpoint is required; the default is the course API.

## Передача проекта архивом

В архив необходимо включить исходный код, `package.json` и `package-lock.json`, но не
включать `node_modules`, `dist`, `.env`, `coverage`, `playwright-report`, `test-results`,
`cypress/screenshots` и `cypress/videos`. Эти файлы и папки уже исключены из Git через
`.gitignore`, однако при создании ZIP их нужно исключить отдельно.

В PowerShell, находясь в корне проекта, создайте архив командой:

```powershell
tar -a -c -f ..\stellar-burgers.zip --exclude=node_modules --exclude=dist --exclude=.env --exclude=coverage --exclude=playwright-report --exclude=test-results --exclude=cypress/screenshots --exclude=cypress/videos .
```

> Important: keep the hidden `.git` directory in this archive when transferring both
> branches and their commit history. It contains the local Git repository.

Получателю архива нужно распаковать его, установить Node.js 20 или новее и выполнить:

```bash
npm install
npm start
```

После запуска приложение доступно по адресу `http://localhost:4000`.

## Checks and tests

```bash
npm run check
npm run build
npm test
npm run cy:run
npm run cy:open
```

`npm test` runs Jest reducer tests. Cypress integration tests use fixture-based API
mocks, so they do not call the production API or require real credentials. Use
`npm run cy:open` to run the Cypress runner interactively.

## Test coverage

- Constructor: adding buns and fillings, duplicate filling identifiers, removing,
  moving and clearing items.
- Ingredients reducer: pending, successful and failed fetches.
- Root reducer: initial state of every connected slice.
- Cypress: constructor assembly, ingredient details modal, authenticated order
  creation and constructor reset.
