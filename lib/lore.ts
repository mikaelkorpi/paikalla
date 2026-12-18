export type Chapter = { level: number; title: string; text: string }

export const WORLD_INTRO =
  'Somewhere in Helsinki there is a realm called Ilmiö. The old stories say three founders carried the first desk through its door in the winter of 2021, and that the realm has been finding people for other realms ever since. Every traveller who steps through walks the same road, one chapter at a time. Each day at the office is a step. Each closed week is a page.'

export const CHAPTERS: Chapter[] = [
  { level: 1, title: 'The door at the edge of the map', text: 'A door at the edge of the map opens on its own. Past it, a faint glow that the locals call WiFi and a hum that turns out to be someone on a call. You step through to see what the fuss is about.' },
  { level: 2, title: 'The Machine', text: 'The road ends at the Machine, an old device that has fuelled Ilmiö since the beginning. It hisses at newcomers. By the third visit it stops, and someone shows you where the good beans are kept.' },
  { level: 3, title: 'A chair of your own', text: 'Every seat belongs to someone, or to no one yet. You learn which chairs wobble, where the chargers hide and which window gets the afternoon sun. A traveller with a desk is harder to lose.' },
  { level: 4, title: 'The corridors make sense', text: 'The shortcuts are mapped now. You know which room is quiet enough for a candidate call and which one echoes. Others begin to expect your shadow in the doorway.' },
  { level: 5, title: 'The kitchen table', text: 'Stories are traded over lunch: the role that closed in a week, the one that took a season. You find that the real work of the realm happens in these rooms between the meetings.' },
  { level: 6, title: 'Part of the beat', text: 'The place has a rhythm, Friday soundtrack included, and you are now part of it. When you are away, people notice the quiet.' },
  { level: 7, title: 'Holding the fort', text: 'Others plan their weeks around the days you are here. Your name sits in schedules you have never seen, and clients ask for you by it.' },
  { level: 8, title: 'The one who points the way', text: 'New travellers arrive lost. You are the one who points to the Machine, the good desk and the shortcut, and who remembers which client likes their CVs short.' },
  { level: 9, title: 'A full year on the map', text: 'The old hands have a name for you and the newcomers have heard the stories. The map of Ilmiö has your footprints on it.' },
  { level: 10, title: 'Told through you', text: 'The realm no longer needs to be explored by you. When people describe Ilmiö, they are describing you.' },
  { level: 11, title: 'The second winter', text: 'The first dark season was an adventure. The second is a habit. You know which lamp to switch on first and which window lets in the last of the light.' },
  { level: 12, title: 'The quiet room', text: 'Candidate calls have a home, and it is the small room at the end of the corridor. A headset waits there for you, still warm from the last good conversation.' },
  { level: 13, title: 'Codes and keys', text: 'Someone hands you a slip of paper with three codes on it. Door, alarm, and a third one that nobody will explain. You never ask.' },
  { level: 14, title: 'The jukebox listens', text: 'You have started to have opinions about the Friday soundtrack. The jukebox seems to have noticed and plays one of yours now and then.' },
  { level: 15, title: 'A faint glow', text: 'You refill the Machine, water the Monstera and push in chairs that are not yours. A soft light follows you around, and no one mentions it.' },
  { level: 16, title: 'The golden line', text: 'Your phone has started to ring with good news. Clients call back. Candidates say yes. Some of it may be luck, but nobody believes that any more.' },
  { level: 17, title: 'Seeing ahead', text: 'You read a CV and see the person behind it, and sometimes the person they are about to become. The realm gives you a visor for the visions.' },
  { level: 18, title: 'Sworn to the desk', text: 'Every realm needs defenders. You guard the quiet hours, the good desk and the last bun in the kitchen with equal care.' },
  { level: 19, title: 'Faster than the lift', text: 'Meetings on two floors, a call in between and lunch somewhere in the middle. You arrive everywhere on time, slightly out of breath.' },
  { level: 20, title: 'The staff of the realm', text: 'Twenty levels in, the old stories start mentioning you by name. The realm hands you a staff, mostly so that you have something to point with.' },
  { level: 21, title: 'Every pocket a story', text: 'Your bag holds a charger for every device ever sold, three pens from three clients and a business card from someone who turned out to matter.' },
  { level: 22, title: 'Leaves of laurel', text: 'You did not ask for a wreath. The team made one anyway, out of leaves from the Monstera, and it suits you.' },
  { level: 23, title: 'Before the way things are', text: 'You remember the first desk, the first client and the first Friday soundtrack. When the realm forgets why something is done a certain way, it asks you.' },
  { level: 24, title: 'Wings', text: 'Nobody has seen you take the stairs in months. You are simply there when you are needed.' },
  { level: 25, title: 'Twenty-five', text: 'A quarter of a hundred levels. The realm quietly orders a small brass plaque with your name on it and puts it somewhere you will find by accident.' },
  { level: 26, title: 'The golden gaze', text: 'You look at a team and see what it will look like in a year. The rest of the realm has learned to wait for your nod.' },
  { level: 27, title: 'Holding up the ceiling', text: 'There are people who work in the office and people the office rests on. You moved from one to the other without anyone noticing when.' },
  { level: 28, title: 'The golden key', text: 'There is one golden key to the realm, and it is in your hand. You do not remember being given it, and nobody remembers giving it to you.' },
  { level: 29, title: 'Myth in residence', text: 'Newcomers hear about you before they meet you, and the stories are only a little exaggerated.' },
  { level: 30, title: 'Aurora', text: 'In the darkest weeks of the year the sky above the realm turns green and violet, and people say it is you. There is no chapter after this one. Yet.' },
]

export const TRAVELLERS =
  'Nobody is born into Ilmiö as a monster any more. Every traveller walks in looking like themselves, and the realm remembers their face. What changes is what they carry. Each level opens a new piece of the wardrobe: a mug from the Machine, a party hat, headphones for the quiet hours, later a top hat, a crown and a cape, and far down the road wings, a golden key and a cape made of the northern lights. Unlocked things stay unlocked for good, and every traveller chooses what to wear in My wardrobe.'

export const THE_OFFICE =
  'The office itself is alive. It started with the Machine, a kitchen table, eight desks, a glass call room and a rug, and it grows as the travellers do. Every point of XP anyone earns goes into a shared pool, and when the pool is deep enough the office furnishes itself with something new. On any given day the room shows who is actually in. Those working elsewhere wait just outside the door.'

export const FURNITURE_LORE: Record<string, string> = {
  machine: 'Was here before anyone. Still hisses at newcomers.',
  desks: 'Eight of them in two rows. One wobbles, and everyone knows which.',
  kitchen: 'Where lunch is eaten, gossip is traded and the dishwasher is argued about.',
  meeting: 'A glass room for candidate calls. Quiet enough, mostly.',
  rug: 'Marks the cosy corner of the realm.',
  plant: 'Nobody waters it on purpose, yet it keeps growing.',
  lamps: 'Warm light for the months when the sun gives up at three.',
  sofa: 'Where the best candidate stories get told.',
  coffeetable: 'Holds the cups, the cards and occasionally a laptop someone forgot.',
  whiteboard: 'Covered in pipelines, arrows and one drawing nobody owns up to.',
  shelf: 'Full of books that nobody has quite finished.',
  fridge: 'Contains three oat milks, a cake of unknown origin and someone\'s lunch.',
  jukebox: 'Plays the Friday soundtrack, whether asked or not.',
  fireplace: 'Not strictly allowed. Very strictly cosy.',
  arcade: 'The high score belongs to someone who refuses to say who.',
  beanbags: 'Easy to sink into, impossible to leave gracefully.',
  aquarium: 'Two fish. Both of them are called Talent.',
  pingpong: 'Settles disputes faster than any meeting.',
  neon: 'The sign on the wall finally starts to glow.',
  art: 'Pictures by the team, framed whether they like it or not.',
  ballpit: 'Nobody asked for it. Everybody uses it.',
  jungle: 'The Monstera had children. Then the children had children.',
  throne: 'Reserved for whoever kept the office alive.',
  sauna: 'Of course there is a sauna. This is Finland.',
  discoball: 'Lowers itself on Fridays at three. Nobody installed a motor.',
  armchair: 'A deep chair by the shelf for reading, or for pretending to.',
  aurora: 'The windows stop showing Helsinki and start showing the northern lights.',
  goldmachine: 'The Machine, at long last, is made of gold. It still hisses.',
}

export const HAUNTING =
  'Once a year, in the last week of October, the realm is not itself. Five ghosts move into Ilmiö: one in the Machine, one under the good desk, one in the quiet call room, two in the kitchen. They feed on empty chairs. Every day a traveller spends at the office banishes a little of them, and when the whole team has logged enough days the office is clear again. The travellers who stood their ground for two days or more are remembered as Ghost hunters.'

export const LONG_NIGHT =
  'In December the sun barely visits Helsinki, and the realm grows quiet. For three weeks before the midwinter feast the travellers keep the Long Night at bay by lighting candles: five each week, one for every two days someone spends at the office. When all five burn, everyone who came in at least twice that week receives a gift from the realm. First an elf hat, then a gingerbread friend, and for the feast itself a pair of reindeer antlers. Gifts from the Long Night can only be earned that week, and they stay in the wardrobe for good.'

export const BADGES_LORE =
  'Badges are the marks a traveller collects along the way. Every event week the team wins leaves one behind. The office plants keep their own record in Kastelija, and every 50 stars earned there by watering them adds a plant badge, all the way to 500.'

export function chapterFor(level: number): Chapter {
  return CHAPTERS.find(c => c.level === level) ?? CHAPTERS[0]
}

export const EVENT_NAMES: Record<string, string> = {
  days: 'Days on the map',
  bonus_3plus: 'Steady steps',
  bonus_full_week: 'A full week in the realm',
  office_warrior: 'Lone guardian',
  streak: 'Unbroken chain',
  event_ghost_hunter: 'Ghost hunter',
  event_advent_1: 'First light',
  event_advent_2: 'Frost keeper',
  event_advent_3: 'Midwinter guest',
}

export function eventName(type: string): string {
  return EVENT_NAMES[type] ?? type
}
