import { render, cleanup } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Pizza from "../Pizza"
import defaultImg from "../assets/default.webp"

// This clears the state of `screen` for each test case
afterEach(cleanup)

test("alt text renders on Pizza image", async () => {
  const name = "My Favourite Pizza"
  const screen = render(<Pizza name={name} description="super cool pizza" image={defaultImg} />)

  // Screen comes from React Testing Library
  // This object has a ton of methods
  // getByRole is a user focused way of getting elements vs. using a CSS selector approach
  const img = screen.getByRole("img")

  // Because I used a local file we need to use getAttribute here otherwise it tries to match
  // with a URL
  expect(img.getAttribute("src")).toBe(defaultImg)
  expect(img.alt).toBe(name)
})

test("to have default image if none is provided", async () => {
  const screen = render(<Pizza name={"Cool Pizza"} description="super cool pizza" />)

  const img = screen.getByRole("img")
  expect(img.src).not.toBe("")
})
