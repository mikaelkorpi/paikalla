export const LEVELS = [
  { level: 1,  minXp: 0,    title: 'Office Curious',     emoji: '🔍', lore: 'Something drew you here. Maybe the WiFi. Maybe curiosity. Either way — welcome.' },
  { level: 2,  minXp: 150,  title: 'Coffee Pilgrim',      emoji: '☕', lore: 'You have made the journey. The coffee machine knows your face now.' },
  { level: 3,  minXp: 350,  title: 'Desk Finder',         emoji: '🗺️', lore: 'You know where to sit. You know where the chargers are. This is progress.' },
  { level: 4,  minXp: 600,  title: 'Regular Scout',       emoji: '🧭', lore: 'People have started to expect you. That is a good thing.' },
  { level: 5,  minXp: 900,  title: 'Culture Seeker',      emoji: '🌱', lore: 'You show up not just for the work, but for the energy. The team feels it.' },
  { level: 6,  minXp: 1250, title: 'Office Enthusiast',   emoji: '⚡', lore: 'Your presence has become part of the rhythm. The place is better when you are here.' },
  { level: 7,  minXp: 1650, title: 'Presence Pro',        emoji: '🎯', lore: 'Reliable. Consistent. People plan their days knowing you will be around.' },
  { level: 8,  minXp: 2100, title: 'Team Anchor',         emoji: '⚓', lore: 'You are the steady one. New people find their footing because of you.' },
  { level: 9,  minXp: 2600, title: 'Office Champion',     emoji: '🏆', lore: 'A year of showing up. Of coffees, of hallway chats, of being genuinely present.' },
  { level: 10, minXp: 3200, title: 'Living Legend',       emoji: '✨', lore: 'The office did not make you. You made the office. And the road keeps going.' },
  { level: 11, minXp: 3900,  title: 'Second Winter',       emoji: '❄️', lore: 'You have seen the office through a dark season and back. The radiators know you.' },
  { level: 12, minXp: 4650,  title: 'Call Room Regular',   emoji: '📞', lore: 'The quiet room has a dent in the chair that fits only you.' },
  { level: 13, minXp: 5450,  title: 'Keeper of Keys',      emoji: '🔑', lore: 'You know the door code, the alarm code and the code for the good coffee.' },
  { level: 14, minXp: 6300,  title: 'Friday DJ',           emoji: '🎸', lore: 'The soundtrack no longer just happens to you. You argue about it.' },
  { level: 15, minXp: 7200,  title: 'Office Saint',        emoji: '😇', lore: 'You refill the Machine without being asked. Some say they have seen a glow.' },
  { level: 16, minXp: 8150,  title: 'Dealmaker',           emoji: '📱', lore: 'Your phone rings and something good usually follows.' },
  { level: 17, minXp: 9150,  title: 'Seer of Pipelines',   emoji: '🥽', lore: 'You can tell which candidate will say yes before they know it themselves.' },
  { level: 18, minXp: 10200, title: 'Desk Knight',         emoji: '🛡️', lore: 'You defend the good desk, the quiet hour and the last cinnamon bun.' },
  { level: 19, minXp: 11300, title: 'High Flyer',          emoji: '🚀', lore: 'Fast between meetings, faster between floors.' },
  { level: 20, minXp: 12450, title: 'Archmage of Ilmiö',   emoji: '🪄', lore: 'Twenty levels in. The realm bends a little when you walk through it.' },
  { level: 21, minXp: 13650, title: 'Weathered Traveller', emoji: '🧳', lore: 'Your backpack has stories in every pocket.' },
  { level: 22, minXp: 14900, title: 'Laurel Bearer',       emoji: '🌿', lore: 'The old hands nod when you pass. The new ones ask who you are.' },
  { level: 23, minXp: 16200, title: 'Lore Keeper',         emoji: '📜', lore: 'You remember how things were done before the way they are done now.' },
  { level: 24, minXp: 17550, title: 'Winged One',          emoji: '🪽', lore: 'People say you are never late. Nobody has seen how you arrive.' },
  { level: 25, minXp: 18950, title: 'Silver Anniversary',  emoji: '🥈', lore: 'Twenty-five levels. Somewhere a plaque is being engraved.' },
  { level: 26, minXp: 20400, title: 'Golden Gaze',         emoji: '🕶️', lore: 'You see the realm as it will be, and you are usually right.' },
  { level: 27, minXp: 21900, title: 'Pillar of the Realm', emoji: '🏛️', lore: 'If you were removed, the ceiling would have opinions.' },
  { level: 28, minXp: 23450, title: 'Holder of the Key',   emoji: '🗝️', lore: 'There is one golden key to the office. Nobody remembers giving it to you.' },
  { level: 29, minXp: 25050, title: 'Myth in Residence',   emoji: '🌌', lore: 'Newcomers are told about you before they meet you.' },
  { level: 30, minXp: 26700, title: 'Aurora of Ilmiö',     emoji: '🌠', lore: 'You light up the long winter of the realm. There is no level beyond this one. Yet.' },
]

export function getLevel(xp: number) {
  return [...LEVELS].reverse().find(l => xp >= l.minXp) ?? LEVELS[0]
}

export function getNextLevel(xp: number) {
  const current = getLevel(xp)
  return LEVELS.find(l => l.level === current.level + 1) ?? null
}

export function levelColor(level: number): string {
  if (level <= 2) return '#94A3B8'
  if (level <= 4) return '#60A5FA'
  if (level <= 6) return '#34D399'
  if (level <= 8) return '#F97316'
  if (level === 9) return '#A78BFA'
  if (level === 10) return '#EAB308'
  if (level <= 15) return '#2DD4BF'
  if (level <= 20) return '#F472B6'
  if (level <= 25) return '#F87171'
  if (level <= 29) return '#38BDF8'
  return '#F5F5F5'
}
