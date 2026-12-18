import { NextRequest } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { slack } from '@/lib/slack'
import { getCurrentWeekStart, getNextWeekStart } from '@/lib/week'
import { openPollForWeek } from '@/lib/openPoll'
import { buildPollBlocks } from '@/lib/poll'
import { awardXpForWeek } from '@/lib/xp'
import { trackForWeek } from '@/lib/soundtrack'

export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 })
  }

  const weekStart = getCurrentWeekStart()
  const weekStartStr = weekStart.toISOString().split('T')[0]

  const { data: week } = await supabaseAdmin
    .from('weeks')
    .select('id, slack_message_ts')
    .eq('week_start', weekStartStr)
    .eq('is_closed', false)
    .single()

  if (!week) {
    const next = await openPollForWeek(getNextWeekStart())
    return Response.json({ ok: true, skipped: true, next })
  }

  await supabaseAdmin.from('weeks').update({ is_closed: true }).eq('id', week.id)

  const warriorUserIds = await awardXpForWeek(week.id)

  if (week.slack_message_ts) {
    const { data: attendances } = await supabaseAdmin
      .from('attendance')
      .select('days, users(display_name)')
      .eq('week_id', week.id)

    const attendanceByDay: Record<number, string[]> = {}
    for (const a of (attendances ?? []) as any[]) {
      for (const d of a.days) {
        if (!attendanceByDay[d]) attendanceByDay[d] = []
        attendanceByDay[d].push(a.users.display_name)
      }
    }

    const blocks = buildPollBlocks(weekStart, attendanceByDay, true)
    await slack.chat.update({
      channel: process.env.SLACK_CHANNEL_ID!,
      ts: week.slack_message_ts,
      blocks: blocks as any,
      text: 'In the office this week (closed)',
    })
  }

  // Friday soundtrack DM: the week's track, the same for everyone who came in
  const track = trackForWeek(weekStart)

  // Send Friday soundtrack to all attendees this week
  const { data: allAttendances } = await supabaseAdmin
    .from('attendance')
    .select('user_id, users(slack_user_id)')
    .eq('week_id', week.id)

  for (const a of (allAttendances ?? []) as any[]) {
    if (!a.users?.slack_user_id) continue
    const dm = await slack.conversations.open({ users: a.users.slack_user_id })
    if ((dm.channel as any)?.id) {
      await slack.chat.postMessage({
        channel: (dm.channel as any).id,
        text: `🎵 *Friday Soundtrack* (${track.genre})\n<${track.url}|${`${track.artist} - ${track.title}`.replace(/&/g, '&amp;')}>\n\nHave a great weekend. See you next week.`,
      })
    }
  }

  for (const userId of warriorUserIds) {
    const { data: user } = await supabaseAdmin
      .from('users')
      .select('slack_user_id')
      .eq('id', userId)
      .single()

    if (user?.slack_user_id) {
      const dm = await slack.conversations.open({ users: user.slack_user_id })
      if ((dm.channel as any)?.id) {
        await slack.chat.postMessage({
          channel: (dm.channel as any).id,
          text: 'Teit sen taas. Olet tällä viikolla toimiston ainoa asukas ainakin yhtenä päivänä.\n+30 XP Office Warrior -bonuksesta. Nautitaan yksinäisyydestä.',
        })
      }
    }
  }

  let next
  try {
    next = await openPollForWeek(getNextWeekStart())
  } catch (e) {
    next = { ok: false, error: String(e) }
  }

  return Response.json({ ok: true, next })
}
