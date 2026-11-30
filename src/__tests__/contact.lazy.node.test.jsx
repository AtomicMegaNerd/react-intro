import { render } from "@testing-library/react"
// vi here has nothing to do with vi/vim :-P
import { expect, test, vi } from "vitest"
import createFetchMock from "vitest-fetch-mock"
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import { Route } from "../routes/contact.lazy"

const queryClient = new QueryClient()

// `vi` is the spy library for vitest, this monkey patches the built in fetch function
const fetchMocker = createFetchMock(vi)
fetchMocker.enableMocks()

test("can submit contact form", async () => {
  // The mock will _always_ respond with ok here... other tests this might be more complex
  fetchMocker.mockResponse(JSON.stringify({ status: "ok" }))

  // NOTE: We need to wrap the route in the query provider
  // `Route.options.component` gets our component from all the route machinery we don't care about
  // for this test
  const screen = render(
    <QueryClientProvider client={queryClient}>
      <Route.options.component />
    </QueryClientProvider>,
  )

  // Here we are getting the elements for the form and simulating filling the form with the data
  // below
  const nameInput = screen.getByPlaceholderText("Name")
  const emailInput = screen.getByPlaceholderText("Email")
  const msgTextArea = screen.getByPlaceholderText("Message")

  const testData = {
    name: "Brian",
    email: "test@example.com",
    message: "This is a test message",
  }
  nameInput.value = testData.name
  emailInput.value = testData.email
  msgTextArea.value = testData.message

  // Submit the form, it is cool we can click!
  const btn = screen.getByRole("button")
  btn.click()

  // This checks that we get the submitted response we expect, it will block and wait for this
  // header to show up after submission
  const h3 = await screen.findByRole("heading", { level: 3 })
  expect(h3.innerText).toContain("Submitted")

  // Here our fetchMocker will use the spy to register our POST, which we expect to have occurred
  const requests = fetchMocker.requests()
  expect(requests.length).toBe(1)
  expect(fetchMocker).toHaveBeenCalledWith("/api/contact", {
    body: JSON.stringify(testData),
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  })
})
