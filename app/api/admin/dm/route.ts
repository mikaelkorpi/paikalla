import { NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { slack } from '@/lib/slack'
import { ADMIN_COOKIE, isAdminCookie } from '@/lib/admin'

type Row = { days: number[]; users: { slack_user_id: string | null; display_name: string } | null }

// Sends one Slack DM from the bot to everyone who logged at least one office day in the given week.
export async function POST(req: NextRequest) {
  if (!isAdminCookie(req.cookies.get(ADMIN_COOKIE)?.value)) {
    return Response.json({ ok: false, error: 'Not signed in' }, { status: 401 })
  }
  const body = await req.json().catch(() => ({}))
  const weekId = typeof body.weekId === 'string' ? body.weekId : null
  // Slack needs a bare & escaped, or a link label like "A & B" breaks the link
  const text = typeof body.text === 'string' ? body.text.trim().replace(/&(?!amp;|lt;|gt;)/g, '&amp;') : ''
  if (!weekId || !text) return Response.json({ ok: false, error: 'Week and message are required' }, { status: 400 })

  const { data } = await supabaseAdmin
    .from('attendance')
    .select('days, users(slack_user_id, display_name)')
    .eq('week_id', weekId)

  const sent: string[] = []
  const failed: string[] = []
  for (const a of (data ?? []) as unknown as Row[]) {
    if (!a.days?.length || !a.users?.slack_user_id) continue
    try {
      const dm = await slack.conversations.open({ users: a.users.slack_user_id })
      const channel = (dm.channel as { id?: string } | undefined)?.id
      if (!channel) throw new Error('no channel')
      await slack.chat.postMessage({ channel, text })
      sent.push(a.users.display_name)
    } catch {
      failed.push(a.users.display_name)
    }
  }
  return Response.json({ ok: failed.length === 0, sent, failed })
}
