'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<string | null>(null)

  const sendLink = async () => {
    setStatus(null)
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) setStatus(error.message)
    else setStatus('Magic link sent. Check your inbox ✉️')
  }

  return (
    <div className="max-w-md mx-auto mt-12 card">
      <h2 className="h2">Sign in</h2>
      <p className="text-sm text-neutral-400 mt-1">Enter your email to receive a magic link.</p>
      <div className="mt-4 space-y-3">
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <button className="btn w-full" onClick={sendLink}>Send magic link</button>
        {status && <div className="text-sm mt-2">{status}</div>}
      </div>
    </div>
  )
}
