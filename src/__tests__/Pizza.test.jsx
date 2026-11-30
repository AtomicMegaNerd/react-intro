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
