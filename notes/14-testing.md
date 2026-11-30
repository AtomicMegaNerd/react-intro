# Testing With Vitest

[Course Notes](https://react-v9.holt.courses/lessons/testing/vitest)

## `vitest`

[Vitest](https://vitest.dev) is a popular test runner from the developers behind Vite. It is a drop in replacement for [Jest](https://jestjs.io) which previous versions of the course used.

## `@testing-lbrary/react`

[React Testing Library](https://testing-library.com/docs/react-testing-library) is the recommended way to test React applications.

## `happy-dom`

[happy-dom](https://github.com/capricorn86/happy-dom) provides a browser-like environment for `vitest` to use.

## Install

```bash
bun install -D vitest@latest @testing-library/react@latest happy-dom@latest
```

The configuration in the course notes is valid for the rest.
