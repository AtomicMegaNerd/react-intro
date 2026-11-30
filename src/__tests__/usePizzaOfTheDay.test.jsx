import { expect, test, vi } from "vitest"
import { renderHook, waitFor } from "@testing-library/react"
import createFetchMock from "vitest-fetch-mock"
import { usePizzaOfTheDay } from "../usePizzaOfTheDay"

const fetchMocker = createFetchMock(vi)
fetchMocker.enableMocks()

const testPizza = {
  id: "calabrese",
  name: "The Calabrese Pizza",
  category: "Supreme",
  description: "Salami, Pancetta, Tomatoes, Red Onions, Friggitello Peppers, Garlic",
  image: "/public/pizzas/calabrese.webp",
  sizes: { S: 12.25, M: 16.25, L: 20.25 },
}

test("gives null when first called", async () => {
  fetch.mockResponseOnce(JSON.stringify(testPizza))
  // renderHook creates a fake component underneath the hood that we use to test our custom hook
  const { result } = renderHook(() => usePizzaOfTheDay())
  expect(result.current).toBeNull()
})

test("to call the API and give back the pizza of the day", async () => {
  fetch.mockResponseOnce(JSON.stringify(testPizza))
  const { result } = renderHook(() => usePizzaOfTheDay(""))
  // waitFor means... run this program continually until it does not throw an error
  // the timeout and the max number of failures are configurable
  await waitFor(() => {
    // expect throws an error when the test condition is false
    expect(result.current).toEqual(testPizza)
  })

  // Now we can assert that the API endpoint was called
  expect(fetchMocker).toHaveBeenCalledWith("/api/pizza-of-the-day")
})
