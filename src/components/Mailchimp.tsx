'use client'
import React, { useRef, useState } from 'react'
import '../styles/Mailchimp.scss'

const signupUrl = 'https://massage-newsletter-ingress.vercel.app/api/newsletter-signup'
const successMessage = 'Thanks. If this address can subscribe, check your inbox for a confirmation link.'
const errorMessage = 'Sorry, we couldn’t submit your subscription. Please try again shortly.'

function Mailchimp() {
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [website, setWebsite] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [failed, setFailed] = useState(false)
  const pending = useRef(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    pending.current = true
    setLoading(true)
    setMessage('')
    setFailed(false)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 30000)
    try {
      const response = await fetch(signupUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        signal: controller.signal,
        body: JSON.stringify({ email, firstName, website }),
      })
      if (response.status !== 202) throw new Error('Signup unavailable')
      setMessage(successMessage)
      setEmail('')
      setFirstName('')
    } catch {
      setFailed(true)
      setMessage(errorMessage)
    } finally {
      clearTimeout(timeout)
      pending.current = false
      setLoading(false)
    }
  }

  return (
    <div>
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2 className="mailchimp-header p-heading">
          Subscribe for maintenance tips & available appointments.
        </h2>
        <div className="input-container">
          <label className="input">
            <input
              className="input__field"
              id="EMAIL"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder=" "
              autoComplete="email"
              required
              maxLength={254}
            />
            <span className="input__label">Email Address</span>
          </label>
        </div>
        <div className="input-container">
          <label className="input">
            <input
              className="input__field"
              id="FNAME"
              type="text"
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
              placeholder=" "
              autoComplete="given-name"
              maxLength={100}
            />
            <span className="input__label">First Name</span>
          </label>
        </div>
        <div hidden aria-hidden="true">
          <label>
            Leave this field empty
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </label>
        </div>
        <div className="button-group">
          <button className="submit-btn" type="submit" disabled={loading}>
            Subscribe
          </button>
        </div>
        {loading && <span role="status">submitting</span>}
        {message && <span role={failed ? 'alert' : 'status'}>{message}</span>}
      </form>
    </div>
  )
}

export default Mailchimp
