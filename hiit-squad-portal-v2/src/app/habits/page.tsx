'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

type Habit = { id: string; title: string }
export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([])

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('habits').select('id,title').eq('user_id', user.id).order('created_at', { ascending: false })
      setHabits((data || []) as any)
    }
    load()
  }, [])

  return (
    <div className="space-y-4">
      <h1 className="h1">My Habits</h1>
      <div className="grid gap-3">
        {habits.map(h => (
          <div key={h.id} className="card">{h.title}</div>
        ))}
        {habits.length === 0 && <div className="text-sm text-neutral-400">No habits yet.</div>}
      </div>
    </div>
  )
}
