'use client'

import { AlertCircle, Check, ChevronDown } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

const projectTypes = ['Residential architecture', 'Interior design', 'Commercial space', 'Hospitality', '3D visualization', 'Not sure yet']

type Values = { name: string; email: string; projectType: string; location: string; message: string }
type Field = keyof Values
type Errors = Partial<Record<Field, string>>

const empty: Values = { name: '', email: '', projectType: '', location: '', message: '' }
const MIN_MESSAGE = 20

function validate(v: Values): Errors {
  const errors: Errors = {}
  if (!v.name.trim()) errors.name = 'Enter your name.'
  if (!v.email.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (!v.projectType) errors.projectType = 'Choose the type of project.'
  if (v.message.trim().length < MIN_MESSAGE) errors.message = `Tell us a little more: at least ${MIN_MESSAGE} characters.`
  return errors
}

const labels: Record<Field, string> = {
  name: 'Name',
  email: 'Email',
  projectType: 'Project type',
  location: 'Project location',
  message: 'About your project',
}

// Demonstration form: there is no backend, so success says nothing was sent.
// NEXT_PUBLIC_CONTACT_EMAIL, when set, adds an "open in your email app" fallback.
export function ContactForm() {
  const id = useId()
  const [values, setValues] = useState<Values>(empty)
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [done, setDone] = useState<Values | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLHeadingElement>(null)

  const errors = validate(values)
  // Errors appear for a field once it has been left, or for every field after a submit attempt.
  const visible = (f: Field) => (touched[f] || submitted ? errors[f] : undefined)
  const shownErrors = (Object.keys(labels) as Field[]).filter((f) => visible(f))

  const update = (f: Field, value: string) => setValues((v) => ({ ...v, [f]: value }))
  const blur = (f: Field) => setTouched((t) => ({ ...t, [f]: true }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setDone(values)
    requestAnimationFrame(() => doneRef.current?.focus())
  }

  const reset = () => {
    setValues(empty)
    setTouched({})
    setSubmitted(false)
    setDone(null)
  }

  if (done) {
    const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL
    const mailto = email
      ? `mailto:${email}?subject=${encodeURIComponent(`Project inquiry: ${done.projectType}`)}&body=${encodeURIComponent(
          `${done.message}\n\n${done.name}\n${done.email}${done.location ? `\n${done.location}` : ''}`,
        )}`
      : null
    return (
      <div role="status" className="border-t border-ink pt-8">
        <p className="flex items-center gap-2 text-meta tracking-[0.06em] text-ink-muted uppercase">
          <Check aria-hidden="true" strokeWidth={1.5} className="size-4" />
          Details checked
        </p>
        <h2 ref={doneRef} tabIndex={-1} className="mt-4 text-title outline-none">
          Thank you, {done.name.trim().split(' ')[0]}.
        </h2>
        <p className="mt-4 max-w-[52ch] text-body text-ink-muted">
          Your details are complete. This form is a demonstration and isn&apos;t connected to a server, so nothing has been sent and
          no one will reply.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          {mailto ? (
            <a
              href={mailto}
              className="inline-flex min-h-12 items-center bg-ink px-7 text-small font-medium text-ground transition-colors duration-300 hover:bg-ink-muted"
            >
              Open in your email app
            </a>
          ) : null}
          <button type="button" onClick={reset} className="inline-flex min-h-11 items-center text-small underline underline-offset-4">
            Start a new inquiry
          </button>
        </div>
      </div>
    )
  }

  const fieldClass = (f: Field) =>
    cn(
      'mt-2 block w-full bg-transparent px-4 text-body text-ink transition-[border-color,box-shadow] duration-300 placeholder:text-ink-muted',
      // Invalid fields get a heavier Charcoal border and an icon; the palette has no red, and colour alone would not do.
      visible(f) ? 'border-2 border-ink' : 'border border-ink-muted hover:border-ink',
    )

  const errorText = (f: Field) =>
    visible(f) ? (
      <p id={`${id}-${f}-error`} className="mt-2 flex items-start gap-2 text-small text-ink">
        <AlertCircle aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-4 shrink-0" />
        <span>
          <span className="sr-only">Error: </span>
          {errors[f]}
        </span>
      </p>
    ) : null

  const describedBy = (f: Field, hint?: string) => [hint, visible(f) ? `${id}-${f}-error` : null].filter(Boolean).join(' ') || undefined

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-title">
        Project inquiry
      </h2>
      <p className="mt-3 max-w-[56ch] text-small text-ink-muted">
        This is a demonstration form. It checks your details but doesn&apos;t send them anywhere. Fields marked{' '}
        <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {submitted && shownErrors.length > 0 ? (
        // Focus moves here on a failed submit, which is what announces it; no live role, so it isn't
        // re-announced while the visitor fixes fields.
        <div ref={summaryRef} tabIndex={-1} aria-labelledby={`${id}-summary-title`} className="mt-8 border-2 border-ink p-5 outline-none">
          <p id={`${id}-summary-title`} className="flex items-center gap-2 text-small font-medium">
            <AlertCircle aria-hidden="true" strokeWidth={1.5} className="size-4" />
            {shownErrors.length === 1 ? 'One field needs attention' : `${shownErrors.length} fields need attention`}
          </p>
          <ul className="mt-3 space-y-1 text-small">
            {shownErrors.map((f) => (
              <li key={f}>
                <a href={`#${id}-${f}`} className="inline-flex min-h-11 items-center underline underline-offset-4">
                  {labels[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-8 grid gap-x-[var(--gutter)] gap-y-7 md:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-small font-medium">
            {labels.name} <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            onBlur={() => blur('name')}
            aria-invalid={visible('name') ? true : undefined}
            aria-describedby={describedBy('name')}
            aria-required="true"
            className={cn(fieldClass('name'), 'min-h-12')}
          />
          {errorText('name')}
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="text-small font-medium">
            {labels.email} <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => blur('email')}
            aria-invalid={visible('email') ? true : undefined}
            aria-describedby={describedBy('email')}
            aria-required="true"
            className={cn(fieldClass('email'), 'min-h-12')}
          />
          {errorText('email')}
        </div>

        <div>
          <label htmlFor={`${id}-projectType`} className="text-small font-medium">
            {labels.projectType} <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id={`${id}-projectType`}
              name="projectType"
              value={values.projectType}
              onChange={(e) => update('projectType', e.target.value)}
              onBlur={() => blur('projectType')}
              aria-invalid={visible('projectType') ? true : undefined}
              aria-describedby={describedBy('projectType')}
              aria-required="true"
              className={cn(fieldClass('projectType'), 'min-h-12 appearance-none pr-10')}
            >
              <option value="">Choose one</option>
              {projectTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" strokeWidth={1.25} className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2" />
          </div>
          {errorText('projectType')}
        </div>

        <div>
          <label htmlFor={`${id}-location`} className="text-small font-medium">
            {labels.location} <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id={`${id}-location`}
            name="location"
            autoComplete="address-level2"
            placeholder="e.g. South Jakarta"
            value={values.location}
            onChange={(e) => update('location', e.target.value)}
            className={cn(fieldClass('location'), 'min-h-12')}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor={`${id}-message`} className="text-small font-medium">
            {labels.message} <span aria-hidden="true">*</span>
          </label>
          <p id={`${id}-message-hint`} className="mt-1 text-meta text-ink-muted">
            The site, the rooms you have in mind and when you hope to start.
          </p>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={6}
            value={values.message}
            onChange={(e) => update('message', e.target.value)}
            onBlur={() => blur('message')}
            aria-invalid={visible('message') ? true : undefined}
            aria-describedby={describedBy('message', `${id}-message-hint`)}
            aria-required="true"
            className={cn(fieldClass('message'), 'resize-y py-3')}
          />
          <div className="flex items-start justify-between gap-4">
            {errorText('message') ?? <span />}
            <p className="mt-2 shrink-0 text-meta text-ink-muted tabular-nums" aria-hidden="true">
              {values.message.trim().length} / {MIN_MESSAGE}+
            </p>
          </div>
        </div>
      </div>

      <Button type="submit" className="mt-10">
        Submit inquiry
      </Button>
    </form>
  )
}
