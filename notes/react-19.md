# React 19

[Course Notes](https://react-v9.holt.courses/lessons/whats-next/react-19)

## `use client` and `use server`

I am mostly ignoring this part as I never intend to use React on the server. I think doing so is silly for me when I know languages like Go that are an order of magnitude more efficient.

## Putting stuff in the head

Before React 19 `react-helmet` or a portal was needed.

```jsx
const MyPizza = () => (
  <div>
    <h1>I love pizza</h1>
    <title>🍕 Brian Loves Pizza 🍕</title>
  </div>
)
```

React will put the title in the head in this component for us automatically. Also works for `<link>` and `<meta>` tags.

## `preload` and `preconnect`

[Background Info](https://www.debugbear.com/blog/resource-hints-rel-preload-prefetch-preconnect)

- `preconnect` can do everything else but load, like establish a TLS socket connection to the resource whereas `preload` will load the resource.
- This leverages browser hints.
- Browsers can ignore these hints, like when the battery is low

```jsx
import { preload } from "react-dom"

const EnterConfirmation = () => {
  preload("https://example.com/text-editor.js", { as: "script" })
  return (
    <div>
      <a href="/text-editor">Click here to open the text editor</a>
    </div>
  )
}
```

## Custom Components

This lets library authors use web components with React. React 19 will work with this.

## Form Actions

[Course Notes](https://react-v9.holt.courses/lessons/whats-next/form-actions)

Updated the code. See notes for examples.

## `use` and `Suspense`

[Course Notes](https://react-v9.holt.courses/lessons/whats-next/use-and-suspense)

The idea behind `Suspense` is that a React component can start rendering and then suspend itself if all its data hasn't loaded yet.

The React developers don't want folks using `Suspense` directly, but they do encourage developers to use libraries that use it. TanStack Query is an example.

> [!IMPORTANT] There are differences between the experimental example in the course and the simplified example that we can do now. `App.jsx` no longer needs any changes. See [past.lazy.jsx](../src/routes/past.lazy.jsx) for the updated code with current APIs.

### Notes

- Suspense tells React where to pause rendering until everything is resolved.
- Fallback will tell React what to render while the real component is suspended.
- [use](https://react.dev/reference/react/use) has other uses (pun intended). See docs.

> [!IMPORTANT] Unlike other hooks `use` **can** be used in conditionals and loops.

## React Compiler

[Course Notes](https://react-v9.holt.courses/lessons/whats-next/react-compiler)

[useMemo](https://react.dev/reference/react/useMemo) and the use cache the result of calculation between re-renders.
[useCallback](https://react.dev/reference/react/useCallback) caches a function definition between re-renders.

### Installation

React Compiler does static analysis to enable these optimizations for you.

> [!NOTE]
> Add `"use no memo"` to the top of a file to disable memoization for the components in that file.

The instructions for installation are a bit different with my setup.

```fish
bun add -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler
```

Add the new imports to [vite.config.js](../vite.config.js):

```js
import babel from "@rolldown/plugin-babel"
import react, { reactCompilerPreset } from "@vitejs/plugin-react"

export default defineConfig({
  // ... other code

  // Replace plug-ins section with
  plugins: [tanstackRouter(), react(), babel({ presets: [reactCompilerPreset()] })],
})
```

### Checking The Codebase

We can run a health check to determine if the current code base is suitable for React Compiler:

```fish
fsh ❯ bunx react-compiler-healthcheck
Successfully compiled 10 out of 10 components.
StrictMode usage found.
Found no usage of incompatible libraries.
```

### Talk on React

[Lauren Tan React Talk](https://www.youtube.com/live/T8TZQ6k4SLE?t=12020s)
