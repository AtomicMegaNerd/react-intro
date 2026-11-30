import { useFormStatus } from "react-dom"
import { createLazyFileRoute } from "@tanstack/react-router"
import { useMutation } from "@tanstack/react-query"
import postContact from "../api/postContact"

export const Route = createLazyFileRoute("/contact")({
  component: ContactRoute,
})

function ContactRoute() {
  // This is a useMutation result
  const mutation = useMutation({
    mutationFn: function(formData) {
      return postContact(formData.get("name"), formData.get("email"), formData.get("message"))
    },
  })

  return (
    <div className="contact">
      <h2>Contact</h2>
      {mutation.isSuccess ? (
        <h3>Submitted!</h3>
      ) : (
        <form action={mutation.mutate}>
          <ContactInput name="name" type="text" placeholder="Name" />
          <ContactInput name="email" type="email" placeholder="Email" />
          <textarea placeholder="Message" name="message"></textarea>
          <button>Submit</button>
        </form>
      )}
    </div>
  )
}

// Instructor is fine putting small client components in the same file. Others are vehemently opposed. This is a cleaner way to disable fields when the form is being processed.
function ContactInput(props) {
  // pending state will come from this new API
  const { pending } = useFormStatus()
  return (
    <input disabled={pending} name={props.name} type={props.type} placeholder={props.placeholder} />
  )
}
