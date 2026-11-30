import { render } from "vitest-browser-react"
import { expect, test } from "vitest"
import Pizza from "../Pizza"
import defaultImage from "../assets/default.webp"

test("alt text renders on image", async () => {
  const name = "My Favorite Pizza"
  const screen = await render(
    <Pizza name={name} description="super cool pizza" image={defaultImage} />,
  )

  const img = screen.getByRole("img")

  await expect.element(img).toBeInTheDocument()
  await expect.element(img).toHaveAttribute("src", defaultImage)
  await expect.element(img).toHaveAttribute("alt", name)
})
