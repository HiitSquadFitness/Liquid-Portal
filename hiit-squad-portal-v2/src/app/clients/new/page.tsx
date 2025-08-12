'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Link from 'next/link'

export default function NewClientPage() {
  const [clientUuid, setClientUuid] = useState('')
  const [status, setStatus] = useState<string | null>(null)

  const addClient = async () => {
    setStatus(null)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setStatus('Not signed in.'); return }
    const { error } = await supabase.from('clients').insert({ user_id: clientUuid, trainer_id: user.id })
    if (error) setStatus(error.message)
    else setStatus('Client linked!')
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="h1">Add Client</h1>
        <Link href="/clients" className="btn">Back</Link>
      </div>
      <div className="card space-y-3 max-w-md">
        <label className="label">Client User UUID</label>
        <input className="input" placeholder="paste the client auth user UUID" value={clientUuid} onChange={e=>setClientUuid(e.target.value)} />
        <button className="btn" onClick={addClient}>Link Client</button>
        {status && <div className="text-sm opacity-80">{status}</div>}
      </div>
      <p className="text-xs text-neutral-500">Tip: Invite the client via Supabase Auth or have them sign in once to create their profile first.</p>
    </div>
  )
}
