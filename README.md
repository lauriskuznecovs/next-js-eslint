# Next.js ESLint boilerplate

Minimal Next.js setup with a modern linting and formatting toolchain.

## What's included

- **[ESLint 9](https://eslint.org/)** with flat config (`eslint.config.mjs`)
- **[eslint-config-next](https://nextjs.org/docs/app/api-reference/config/eslint)** (`core-web-vitals`): the official Next.js rules for React, React Hooks, imports, accessibility and Core Web Vitals
- **[eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y)** in `strict` mode for stricter accessibility checks
- **[eslint-plugin-sonarjs](https://github.com/SonarSource/SonarJS)**: bug detection and code smell rules from SonarQube / SonarCloud
- **[Prettier](https://prettier.io/)** for code formatting, with [eslint-config-prettier](https://github.com/prettier/eslint-config-prettier) turning off conflicting ESLint rules

## Requirements

Node.js 24 (see `.nvmrc`):

```
nvm use
```

## Setup

```
npm install
```

## Scripts

| Command                | Description                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the development server        |
| `npm run build`        | Create a production build           |
| `npm start`            | Start the production server         |
| `npm run lint`         | Lint the project                    |
| `npm run lint:fix`     | Lint and auto-fix what can be fixed |
| `npm run format`       | Format all files with Prettier      |
| `npm run format:check` | Check formatting without writing    |
