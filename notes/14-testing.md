# Testing With Vitest

[Course Notes](https://react-v9.holt.courses/lessons/testing/vitest)

## `vitest`

[Vitest](https://vitest.dev) is a popular test runner from the developers behind Vite. It is a drop in replacement for [Jest](https://jestjs.io) which previous versions of the course used.

## `@testing-library/react`

[React Testing Library](https://testing-library.com/docs/react-testing-library) is the recommended way to test React applications.

## `happy-dom`

[happy-dom](https://github.com/capricorn86/happy-dom) provides a browser-like environment for `vitest` to use.

## Install

```bash
bun install -D vitest@latest @testing-library/react@latest happy-dom@latest
```

The configuration in the course notes is valid for the rest, except for bun I do:

```json
{
  // ...
  "scripts": {
    "test": "vitest run"
    // ...
  }
}
```

I can then use bun to run the tests:

```bash
bun run test
```

## `Pizza.test.jsx`

He named it `Pizza.test.js` but that breaks the parser as he is rendering a React component so I named the file `Pizza.test.jsx`.

## React Testing Library

The instructor mentioned that instead of using CSS selectors, React Testing Library is more user-centric. This is why the method he used is called `screen.getByRole()`.

See [screen](https://testing-library.com/docs/queries/about/#screen) docs for React Testing Library. Also see [About Queries](https://testing-library.com/docs/queries/about/) and [Priority](https://testing-library.com/docs/queries/about/#priority).

## Stateful

> [!WARNING]
> Screen is stateful! We need to use `afterEach(cleanup)` if we want fresh state for each test.

```jsx
import { render } from "@testing-library/react"
import { expect, test } from "vitest"
import Pizza from "../Pizza"

test("alt text renders on Pizza image", async () => {
  const name = "My Favourite Pizza"
  const src = "https://picsum.photos/200"
  const screen = render(<Pizza name={name} description="super cool pizza" image={src} />)

  // Screen comes from React Testing Library
  // This object has a ton of methods
  // getByRole is a user focused way of getting elements vs. using a CSS selector approach
  const img = screen.getByRole("img")

  expect(img.src).toBe(src)
  expect(img.alt).toBe(name)
})

test("to have default image if none is provided", async () => {
  const screen = render(<Pizza name={"Cool Pizza"} description="super cool pizza" />)
  // Here screen will have Pizza components from both tests!

  const img = screen.getByRole("img")
  expect(img.src).not.toBe("")
})
```

To fix this, add `afterEach` and `cleanup` at the top of each test file:

```jsx
// at top
import { render, cleanup } from "@testing-library/react" // add cleanup
import { afterEach, expect, test } from "vitest" // add afterEach

// This clears the state of `screen` for each test case
afterEach(cleanup)

// ... Rest of test code...
```

## Notes on Testing with React

This is what the instructor recommends when testing React applications.

- Focus on testing functionality and not implementation. Make the tests interact like a user not a developer. This is a principle not a rule.
- UI's always change. Make the tests flexible and don't spin wheels writing unneeded tests on components that will likely change.
- Whenever a bug is found, it is a good idea to write a test that triggers the bug.
- Focus on testing the most important parts of the app.
- Tests should have a shelf life. Delete tests that are no longer useful.
- Fix or delete flaky tests. Bad tests are worse than no tests.

## Mocking

[Course Notes](https://react-v9.holt.courses/lessons/testing/testing-user-interaction)

For this project we will use `vitest-fetch-mock`.

```bash
bun install -D vitest-fetch-mock@latest
```

Example code is annotated in [contact.lazy.test.jsx](../src/__tests__/contact.lazy.test.jsx).

## Testing Custom Hooks

[Course Notes](https://react-v9.holt.courses/lessons/testing/testing-custom-hooks)

Example code is annotated in [usePizzaOfTheDay.test.jsx](../src/__tests__/usePizzaOfTheDay.test.jsx)

## Snapshot Testing

[Course Notes](https://react-v9.holt.courses/lessons/testing/snapshot-testing)

This is a low effort, low confidence way of testing. He doesn't love these, but it is so easy to do that some people do use them. It renders the whole component, checks it as a snapshot, re-renders, and checks nothing changed

> [!IMPORTANT]
> Do not add `src/__tests__/__snapshots__` to `.gitignore` as we do check these in to ensure that the components do not change even after commits are made to the code.

If we need to update our snapshot:

```bash
bun run test -- -u
```

The instructor states snapshot testing can be useful to make sure the shape of the API responses match what we expect on the front-end.

## Test Coverageo

[Course Notes](https://react-v9.holt.courses/lessons/testing/coverage)

[Instanbul](https://istanbul.js.org/) was the way, but nowadays v8 is much faster/better.

```bash
bun i -D @vitest/coverage-v8@latest
```

Add the following to the test section in [vite.config.js](../vite.config.js):

```js
  test: {
    environment: "happy-dom",
    coverage: {
      reporter: ["text", "json", "html"],
    },
  },
```

Then add the following to scripts in [package.json](../package.json):

```json
"coverage": "vitest --coverage",
```

```bash
bun run coverage
```

## UI Testsing

[Course Notes](https://react-v9.holt.courses/lessons/testing/vitest-ui)

[Vitest UI](https://vitest.dev/guide/ui.html)

```fish
bun i -D @vitest/ui@latest
```

Then add this to scripts in [package.json](../package.json):

```json
"test:ui": "vitest --ui"
```

Run:

```bash
bun run test:ui
```

## Browser Testing

The new hotness is [Playright](https://playwright.dev/) which we can use to do browser based tests.

> [!NOTE]
> There is good docs on why browser testing is a good idea: [Tesing Library](https://testing-library.com/docs/guiding-principles)

```bash
bun i -D @vitest/browser-playwright@latest playwright@latest vitest-browser-react@latest
```

The setup has changed a LOT from the course. This is how we need to setup our vite.config.js file:

```js
import { defineConfig } from "vite"
import { playwright } from "@vitest/browser-playwright"
import react from "@vitejs/plugin-react"
import { tanstackRouter } from "@tanstack/router-plugin/vite"

export default defineConfig({
  server: {
    // This makes it really easy to bypass CORS issues
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
      "/public": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },

  test: {
    coverage: {
      reporter: ["text", "json", "html"],
    },
    projects: [
      {
        test: {
          name: "happy-dom",
          include: ["src/__tests__/**/*.node.test.jsx"],
          environment: "happy-dom",
        },
      },
      {
        test: {
          name: "browser",
          include: ["src/__tests__/**/*.browser.test.jsx"],
          browser: {
            enabled: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },

  plugins: [tanstackRouter(), react()],
})
```

Run this to install Chromium at work:

```fish
NODE_EXTRA_CA_CERTS=~/Certs/ctc-combined.pem bunx playwright install chromium
```

Then run:

```fish
bun run test
```

> [!IMPORTANT]
> We must use `chromium` if we are using the v8 library for code coverage.

### Where to put `await`

On the current version the example tests are out-of-date. We need to put `await` in front of the calls to `render`:

```jsx
// await goes here...
const screen = await render(<RouterProvider router={router}></RouterProvider>)

// Not here anymore
const itemsInCart = screen.getByTestId("cart-number")
```
