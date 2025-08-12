'use client'
import Link from 'next/link'

export default function ProgramPage() {
  return (
    <div className="space-y-4">
      <h1 className="h1">My Program</h1>
      <p className="text-sm text-neutral-400">This is a placeholder page. Assign a program, then render workouts here.</p>
      <div className="card">
        <div className="h2">Today&apos;s Workout</div>
        <p className="text-sm opacity-80 mt-2">No workout assigned yet.</p>
        <Link href="/dashboard" className="btn mt-3">Back to Dashboard</Link>
      </div>
    </div>
  )
}
