import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: 'Tech',
  goal: '',
}

export function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const updateField = ({ target }) => {
    setForm((current) => ({ ...current, [target.name]: target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
      <label className="text-xs font-bold text-[#77e6c5]">
        Full Name
        <input className="field" name="fullName" value={form.fullName} onChange={updateField} placeholder="Your name" required />
      </label>
      <label className="text-xs font-bold text-[#77e6c5]">
        Email Address
        <input className="field" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@company.com" required />
      </label>
      <label className="text-xs font-bold text-[#77e6c5]">
        WhatsApp / Phone
        <input className="field" name="phone" type="tel" value={form.phone} onChange={updateField} placeholder="+234 ..." required />
      </label>
      <label className="text-xs font-bold text-[#77e6c5]">
        Company Name
        <input className="field" name="company" value={form.company} onChange={updateField} placeholder="Your company" required />
      </label>
      <label className="text-xs font-bold text-[#77e6c5] sm:col-span-2">
        Service Interested In
        <select className="field" name="service" value={form.service} onChange={updateField}>
          <option>Tech</option>
          <option>Marketing</option>
          <option>Media</option>
          <option>AI</option>
          <option>Training</option>
          <option>Tech Consulting</option>
        </select>
      </label>
      <label className="text-xs font-bold text-[#77e6c5] sm:col-span-2">
        Your Goal
        <textarea
          className="field resize-none"
          name="goal"
          rows="3"
          value={form.goal}
          onChange={updateField}
          placeholder="What's your #1 digital challenge right now?"
          required
        />
      </label>
      <button className="sm:col-span-2 flex items-center justify-center rounded-xl bg-[#138468] px-5 py-4 font-bold" type="submit">
        Send & Book My Discovery Call <ArrowRight size={17} />
      </button>
      <p className="text-center text-xs text-[#559c80] sm:col-span-2" aria-live="polite">
        {submitted ? 'Thank you. Your request has been captured.' : 'Step 2: your proposal arrives within 48 hours of this call.'}
      </p>
    </form>
  )
}
