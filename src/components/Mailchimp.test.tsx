// @vitest-environment jsdom
import React from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Mailchimp from './Mailchimp'
const fetcher = vi.fn()
beforeEach(() => { fetcher.mockReset(); vi.stubGlobal('fetch', fetcher) })
afterEach(() => { cleanup(); vi.unstubAllGlobals() })
function fill() {
  render(<Mailchimp />)
  fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'tester@example.test' } })
  fireEvent.change(screen.getByLabelText('First Name'), { target: { value: 'Tess' } })
}
it('keeps the original labelled form and sends a pending consent request only', async () => {
  fetcher.mockResolvedValue({ status: 202 })
  fill()
  fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }))
  await screen.findByText(/check your inbox/)
  expect(fetcher).toHaveBeenCalledTimes(1)
  expect(fetcher.mock.calls[0][0]).toBe('https://massage-newsletter-ingress.vercel.app/api/newsletter-signup')
  expect(JSON.parse(fetcher.mock.calls[0][1].body)).toEqual({ email:'tester@example.test', firstName:'Tess', website:'' })
  expect(fetcher.mock.calls[0][1].credentials).toBe('omit')
})
it('retains entered values when unavailable and can retry', async () => {
  fetcher.mockResolvedValue({ status: 503 })
  fill()
  fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }))
  await screen.findByRole('alert')
  expect((screen.getByLabelText('Email Address') as HTMLInputElement).value).toBe('tester@example.test')
  fetcher.mockResolvedValue({ status: 202 })
  fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }))
  await screen.findByText(/check your inbox/)
})
