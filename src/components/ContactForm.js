import React, { useState } from "react"

function ContactForm() {
  // const recaptchaRef = React.useRef()
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const requiredFieldText = "Sorry, but this field cannot be left empty."
  const invalidEmailText = "Hmm... that email address doesn't look right."
  const [formError, setFormError] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    // captchaRes: "",
  })
  const isFormValid = () => {
    let valid = true
    let errors = {}
    for (const key in formData) {
      const value = formData[key]
      if (!value) {
        valid = false
        errors[key] = requiredFieldText
      } else if (key === "email") {
        if (!emailRegex.test(formData["email"])) {
          valid = false
          errors[key] = invalidEmailText
        }
      }
    }
    if (valid) {
      return true
    } else {
      setFormError(errors)
      return false
    }
  }

  const handleChange = event => {
    const target = event.target
    const value = target.value
    const name = target.name
    console.log(formData)
    setFormData({ ...formData, [name]: value })
  }
  const handleBlur = event => {
    let errors = {}
    const target = event.target
    if (!target.value) {
      errors[target.name] = requiredFieldText
      target.classList.remove("success")
      target.classList.add("error")
    } else if (target.name === "email") {
      if (!emailRegex.test(target.value)) {
        errors[target.name] = invalidEmailText
        target.classList.remove("success")
        target.classList.add("error")
      } else {
        errors[target.name] = ""
        target.classList.remove("error")
        target.classList.add("success")
      }
    } else {
      errors[target.name] = ""
      target.classList.remove("error")
      target.classList.add("success")
    }
    setFormError({ ...formError, ...errors })
  }
  const handleSubmit = async () => {
    if (isFormValid()) {
      console.log("submitted")
    }
  }

  return (
    <form
      onSubmit={event => {
        event.preventDefault()
        handleSubmit()
      }}
    >
      <label htmlFor="name">Name</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        placeholder="Jessica Smith"
        // required={true}
        onChange={event => {
          handleChange(event)
        }}
        onBlur={event => {
          handleBlur(event)
        }}
      />
      {formError.name && <p className="error">{formError.name}</p>}
      <label htmlFor="email">Email Address</label>
      <input
        type="text"
        name="email"
        value={formData.email}
        placeholder="yourname@email.com"
        // required={true}
        onChange={event => {
          handleChange(event)
        }}
        onBlur={event => {
          handleBlur(event)
        }}
      />
      {formError.email && <p className="error">{formError.email}</p>}
      <label htmlFor="message">Message</label>
      <textarea
        name="message"
        // required={true}
        value={formData.message}
        placeholder="Hey! I would be interested in working with you."
        onChange={event => {
          handleChange(event)
        }}
        onBlur={event => {
          handleBlur(event)
        }}
      />
      {formError.message && <p className="error">{formError.message}</p>}
      <button type="submit">Submit</button>
    </form>
  )
}

export default ContactForm
