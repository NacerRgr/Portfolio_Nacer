import type { FormEvent } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'

export const email = 'mnacer082@gmail.com'

function composeBrief(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const body = data.get('brief') + '\n\n' + data.get('name') + '\n' + data.get('email')
  window.location.href = 'mailto:' + email + '?subject=Project%20inquiry&body=' + encodeURIComponent(body)
}

export function InquiryForm() {
  return <form onSubmit={composeBrief} aria-label="Project inquiry">
    <label>Your name
      <input name="name" autoComplete="name" required maxLength={100} placeholder="Full name" />
    </label>
    <label>Email address
      <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com" />
    </label>
    <label>Tell me about your project
      <textarea name="brief" rows={4} required maxLength={1400} placeholder="What would you like to build or improve?" />
    </label>
    <p>You’ll review and send the draft in your email app.</p>
    <button className="primary">Continue to email <FiArrowUpRight aria-hidden="true" /></button>
  </form>
}
