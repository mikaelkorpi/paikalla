import { cookies } from 'next/headers'
import { supabaseAdmin as supabase } from '@/lib/supabase'
import { ADMIN_COOKIE, isAdminCookie } from '@/lib/admin'
import { formatWeekLabel } from '@/lib/week'
import { AdminLogin, AdminPanel } from '@/components/AdminPanel'
import { AdminDm } from '@/components/AdminDm'

const DM_TEXT = `🎵 *Friday Soundtrack, take two*
Sorry about today's track. The jukebox was picking songs at random and kept landing on ones you had already heard. That is now fixed. From next week every Friday brings a track nobody has heard yet, picked from a much bigger list.

To make up for it, a proper one for the weekend:
<https://www.youtube.com/results?search_query=Calvin%20Harris%20Dua%20Lipa%20One%20Kiss|Calvin Harris & Dua Lipa - One Kiss>

Have a great weekend.`

export const dynamic = 'force-dynamic'

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ week?: string }> }) {
  const cookieStore = await cookies()
  const authed = isAdminCookie(cookieStore.get(ADMIN_COOKIE)?.value)

  if (!authed) {
    return (
      <main style={{ minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
        <div className="max-w-sm mx-auto px-4 py-16">
          <h1 className="text-2xl font-black tracking-tight mb-6" style={{ color: 'var(--text)' }}>Paikalla admin</h1>
          <AdminLogin />
        </div>
      </main>
    )
  }

  const { week: weekParam } = await searchParams

  const [{ data: weeks }, { data: users }] = await Promise.all([
    supabase.from('weeks').select('id, week_start, is_closed').order('week_start', { ascending: false }),
    supabase.from('users').select('id, display_name, total_xp, level').order('display_name'),
  ])

  const weekOptions = (weeks ?? []).map(w => ({
    id: w.id,
    label: formatWeekLabel(new Date(w.week_start)),
    isClosed: w.is_closed,
  }))

  const selected = weekOptions.find(w => w.id === weekParam) ?? weekOptions[0]

  const dmWeek = (weeks ?? []).find(w => w.is_closed) ?? null
  let dmNames: string[] = []
  if (dmWeek) {
    const { data } = await supabase.from('attendance').select('days, users(display_name)').eq('week_id', dmWeek.id)
    dmNames = ((data ?? []) as unknown as { days: number[]; users: { display_name: string } | null }[])
      .filter(a => a.days?.length && a.users)
      .map(a => a.users!.display_name)
  }

  let attendance: { user_id: string; days: number[] }[] = []
  if (selected) {
    const { data } = await supabase.from('attendance').select('user_id, days').eq('week_id', selected.id)
    attendance = data ?? []
  }

  return (
    <main style={{ minHeight: '100vh', backgroundColor: 'var(--bg)' }}>
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/dashboard" className="text-xs text-blue-500 hover:underline">← Dashboard</a>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: 'var(--text)' }}>Admin</h1>
          </div>
        </div>
        {dmWeek && (
          <AdminDm weekId={dmWeek.id} weekLabel={formatWeekLabel(new Date(dmWeek.week_start))} names={dmNames} defaultText={DM_TEXT} />
        )}
        <AdminPanel
          weeks={weekOptions}
          selectedWeekId={selected?.id ?? null}
          users={users ?? []}
          attendance={attendance}
        />
      </div>
    </main>
  )
}
