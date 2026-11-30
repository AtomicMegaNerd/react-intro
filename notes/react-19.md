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

The idea behind Suspense is that a React component can start rendering and then suspend itself if all its data hasn't loaded yet.

The React developers don't want folks using `Suspense` directly, but they do encourage developers to use libraries that use it. TanStack Query is an example.

> [!IMPORTANT] There are differences between the experimental example in the course and the simplified example that we can do now. `App.jsx` no longer needs any changes. See [past.lazy.jsx](../src/routes/past.lazy.jsx) for the updated code with current APIs.

### Notes

- Suspense tells React where to pause rendering until everything is resolved.
- Fallback will tell React what to render while the real component is suspended.
- [use](https://react.dev/reference/react/use) has other uses (pun intended). See docs.

> [!IMPORTANT] Unlike other hooks `use` **can** be used in conditionals and loops.
