'use client'

import { useState } from 'react'

const card = { backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }
const input = { backgroundColor: 'var(--bg-card2)', borderColor: 'var(--border)', color: 'var(--text)' }

// A one-off DM from the Paikalla bot to everyone who came in during the given week.
export function AdminDm({ weekId, weekLabel, names, defaultText }: { weekId: string; weekLabel: string; names: string[]; defaultText: string }) {
  const [text, setText] = useState(defaultText)
  const [armed, setArmed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  async function send() {
    if (!armed) { setArmed(true); return }
    setBusy(true)
    setMsg(null)
    const res = await fetch('/api/admin/dm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weekId, text }),
    })
    const data = await res.json().catch(() => ({}))
    setBusy(false)
    setArmed(false)
    if (data.sent) {
      setMsg(`Sent to ${data.sent.join(', ') || 'nobody'}${data.failed?.length ? `. Failed: ${data.failed.join(', ')}` : ''}`)
    } else {
      setMsg(data.error ?? 'Failed')
    }
  }

  return (
    <div className="rounded-2xl border p-4 space-y-3" style={card}>
      <h2 className="text-sm font-bold" style={{ color: 'var(--text)' }}>Message this week&apos;s travellers</h2>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        A DM from the Paikalla bot to everyone who came in during {weekLabel}: {names.length ? names.join(', ') : 'nobody'}.
      </p>
      <textarea
        value={text}
        onChange={e => { setText(e.target.value); setArmed(false) }}
        rows={7}
        className="w-full rounded-lg border px-3 py-2 text-sm"
        style={input}
      />
      <div className="flex items-center gap-3 flex-wrap">
        <button
          onClick={send}
          disabled={busy || !names.length || !text.trim()}
          className="rounded-lg bg-blue-600 text-white text-sm font-semibold px-4 py-2 disabled:opacity-50"
        >
          {busy ? 'Sending…' : armed ? `Yes, send to ${names.length}` : 'Send DM'}
        </button>
        {armed && !busy && <button onClick={() => setArmed(false)} className="text-xs" style={{ color: 'var(--text-muted)' }}>Cancel</button>}
        {msg && <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{msg}</span>}
      </div>
    </div>
  )
}
