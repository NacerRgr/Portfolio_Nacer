import { useId, useState, type FormEvent } from 'react'
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi'
import './InquiryForm.css'

export const email = 'mnacer082@gmail.com'

const fields = [
  { name: 'name', label: 'Your name', placeholder: 'Full name', maxLength: 100, requiredText: 'Enter your name.' },
  { name: 'email', label: 'Email address', placeholder: 'you@company.com', maxLength: 254, requiredText: 'Enter your email address.' },
  { name: 'brief', label: 'Tell me about your project', placeholder: 'What would you like to build or improve?', maxLength: 1400, requiredText: 'Add a few words about your project.' },
] as const

type FieldName = typeof fields[number]['name']
type Values = Record<FieldName, string>

export function InquiryForm() {
  const id = useId()
  const [values, setValues] = useState<Values>({ name: '', email: '', brief: '' })
  const [feedback, setFeedback] = useState<Partial<Values>>({})
  const [draft, setDraft] = useState('')
  const [copyStatus, setCopyStatus] = useState('')

  function composeBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const errors: Partial<Values> = {}
    for (const field of fields) {
      const input = form.elements.namedItem(field.name) as HTMLInputElement | HTMLTextAreaElement
      errors[field.name] = validationMessage(field, input)
    }
    setFeedback(errors)
    const first = fields.find(field => errors[field.name])
    if (first) {
      const input = form.elements.namedItem(first.name) as HTMLElement
      input.focus()
      return
    }
    const body = [values.brief.trim(), '', values.name.trim(), values.email.trim()].join('\n')
    setDraft(body)
    window.location.href = 'mailto:' + email + '?subject=Project%20inquiry&body=' + encodeURIComponent(body)
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setCopyStatus('Draft copied.')
    } catch {
      setCopyStatus('Select and copy the text from the fields above.')
    }
  }

  return <form className="inquiry" onSubmit={composeBrief} aria-label="Project inquiry" noValidate>
    {fields.map(field => {
      const { name, label, placeholder, maxLength } = field
      const error = feedback[name]
      const fieldId = id + name
      const props = {
        id: fieldId, name, placeholder, maxLength, required: true, value: values[name],
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? fieldId + '-error' : undefined,
        onBlur: (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          setFeedback({ ...feedback, [name]: validationMessage(field, event.currentTarget) })
        },
        onChange: (event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const input = event.currentTarget
          setValues({ ...values, [name]: input.value })
          if (error !== undefined) setFeedback({ ...feedback, [name]: validationMessage(field, input) })
          setDraft('')
          setCopyStatus('')
        },
      }
      return <div key={name} className="inquiry-field">
        <label htmlFor={fieldId}>{label}
          {error === '' && <FiCheck aria-hidden="true" />}
        </label>
        {name === 'brief'
          ? <textarea {...props} rows={4} />
          : <input {...props} type={name === 'email' ? 'email' : 'text'} autoComplete={name} />}
        <div className="inquiry-hint">
          <span id={fieldId + '-error'} aria-live="polite">{error}</span>
          {name === 'brief' && <span>{values.brief.length} / {maxLength}</span>}
        </div>
      </div>
    })}
    <p>You’ll review and send the draft in your email app.</p>
    <button className="primary" type="submit">Continue to email <FiArrowUpRight aria-hidden="true" /></button>
    {draft && <div className="inquiry-fallback" role="status">
      Email app didn’t open? Send your draft to <strong>{email}</strong>.
      <button type="button" onClick={copyDraft}><FiCopy aria-hidden="true" />Copy draft</button>
      {copyStatus}
    </div>}
  </form>
}

function validationMessage(field: typeof fields[number], input: HTMLInputElement | HTMLTextAreaElement) {
  if (!input.value.trim()) return field.requiredText
  return input.validity.typeMismatch ? 'Use an address like you@company.com.' : ''
}
