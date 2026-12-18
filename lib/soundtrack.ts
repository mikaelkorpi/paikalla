// Friday soundtrack. One track per week, the same for everyone.
// The order is a fixed shuffle of the whole list and each week takes the next one,
// so nothing repeats until every track has been played once (almost four years).
// Neighbouring weeks also never share a genre. Links open a YouTube search, which
// does not break when a video is taken down.

type Track = [artist: string, title: string, genre: string]

const TRACKS: Track[] = [
  // Finnish
  ['Eppu Normaali', 'Murheellisten laulujen maa', 'Finnish'],
  ['Kaija Koo', 'Tinakenkätyttö', 'Finnish'],
  ['Juice Leskinen', 'Viidestoista yö', 'Finnish'],
  ['Hassisen Kone', 'Rappiolla', 'Finnish'],
  ['Dingo', 'Autiotalo', 'Finnish'],
  ['Popeda', 'Matkalla Alabamaan', 'Finnish'],
  ['J. Karjalainen', 'Mennyt mies', 'Finnish'],
  ['Pelle Miljoona', 'Moottoritie on kuuma', 'Finnish'],
  ['Neljä Ruusua', 'Juppihippipunkkari', 'Finnish'],
  ['Pave Maijanen', 'Lähtisitkö', 'Finnish'],
  ['PMMP', 'Rusketusraidat', 'Finnish'],
  ['Haloo Helsinki!', 'Vapaus käteen jää', 'Finnish'],
  ['Chisu', 'Baden-Baden', 'Finnish'],
  ['Jenni Vartiainen', 'Ihmisten edessä', 'Finnish'],
  ['Antti Tuisku', 'Peto on irti', 'Finnish'],
  ['Robin', 'Frontside Ollie', 'Finnish'],
  ['Cheek', 'Liekeissä', 'Finnish'],
  ['JVG', 'Huominen on huomenna', 'Finnish'],
  ['Gasellit', 'Kahvii ja tupakkii', 'Finnish'],
  ['Erika Vikman', 'Ich komme', 'Finnish'],
  ['Käärijä', 'Cha Cha Cha', 'Finnish'],
  ['Behm', 'Hei rakas', 'Finnish'],
  ['Vesala', 'Älä droppaa mun tunnelmaa', 'Finnish'],
  ['Ellinoora', 'Leijonakuningas', 'Finnish'],
  ['Darude', 'Sandstorm', 'Finnish'],
  ['Bomfunk MC\'s', 'Freestyler', 'Finnish'],
  ['The Rasmus', 'In the Shadows', 'Finnish'],
  ['Lordi', 'Hard Rock Hallelujah', 'Finnish'],
  ['HIM', 'Join Me in Death', 'Finnish'],
  ['Alma', 'Chasing Highs', 'Finnish'],

  // Soul, funk and disco
  ['Earth, Wind & Fire', 'September', 'Soul & funk'],
  ['Stevie Wonder', 'Sir Duke', 'Soul & funk'],
  ['Aretha Franklin', 'Think', 'Soul & funk'],
  ['James Brown', 'I Got You (I Feel Good)', 'Soul & funk'],
  ['Marvin Gaye', 'Got to Give It Up', 'Soul & funk'],
  ['Al Green', 'Let\'s Stay Together', 'Soul & funk'],
  ['Bill Withers', 'Lovely Day', 'Soul & funk'],
  ['Kool & The Gang', 'Celebration', 'Soul & funk'],
  ['Chic', 'Le Freak', 'Disco'],
  ['Sister Sledge', 'He\'s the Greatest Dancer', 'Disco'],
  ['Donna Summer', 'Hot Stuff', 'Disco'],
  ['Gloria Gaynor', 'I Will Survive', 'Disco'],
  ['Bee Gees', 'Stayin\' Alive', 'Disco'],
  ['ABBA', 'Dancing Queen', 'Disco'],
  ['Boney M.', 'Rasputin', 'Disco'],
  ['Michael Jackson', 'Don\'t Stop \'Til You Get Enough', 'Disco'],
  ['Prince', 'Kiss', 'Soul & funk'],
  ['Chaka Khan', 'Ain\'t Nobody', 'Soul & funk'],
  ['Whitney Houston', 'I Wanna Dance with Somebody', 'Pop'],
  ['Amy Winehouse', 'Valerie', 'Soul & funk'],
  ['Vulfpeck', 'Dean Town', 'Soul & funk'],
  ['Anderson .Paak', 'Come Down', 'Soul & funk'],
  ['Bruno Mars', '24K Magic', 'Soul & funk'],
  ['Jungle', 'Back On 74', 'Soul & funk'],
  ['Parcels', 'Tieduprightnow', 'Disco'],
  ['Roisin Murphy', 'Murphy\'s Law', 'Disco'],
  ['Dua Lipa', 'Levitating', 'Disco'],
  ['Kylie Minogue', 'Padam Padam', 'Disco'],

  // Pop
  ['Robyn', 'Dancing On My Own', 'Pop'],
  ['Madonna', 'Into the Groove', 'Pop'],
  ['Cyndi Lauper', 'Girls Just Want to Have Fun', 'Pop'],
  ['A-ha', 'Take On Me', 'Pop'],
  ['Wham!', 'Wake Me Up Before You Go-Go', 'Pop'],
  ['Carly Rae Jepsen', 'Run Away With Me', 'Pop'],
  ['Lizzo', 'About Damn Time', 'Pop'],
  ['Harry Styles', 'As It Was', 'Pop'],
  ['Sabrina Carpenter', 'Espresso', 'Pop'],
  ['Charli xcx', '360', 'Pop'],
  ['Chappell Roan', 'HOT TO GO!', 'Pop'],
  ['The Weeknd', 'Blinding Lights', 'Pop'],
  ['Lorde', 'Green Light', 'Pop'],
  ['Tove Lo', 'Talking Body', 'Pop'],
  ['Pharrell Williams', 'Happy', 'Pop'],
  ['Mark Ronson & Bruno Mars', 'Uptown Funk', 'Pop'],

  // Rock and indie
  ['Queen', 'Don\'t Stop Me Now', 'Rock'],
  ['Fleetwood Mac', 'Everywhere', 'Rock'],
  ['David Bowie', 'Let\'s Dance', 'Rock'],
  ['Talking Heads', 'Once in a Lifetime', 'Rock'],
  ['The Clash', 'Rock the Casbah', 'Rock'],
  ['Blondie', 'Heart of Glass', 'Rock'],
  ['The Cure', 'Friday I\'m in Love', 'Rock'],
  ['Toto', 'Africa', 'Rock'],
  ['Journey', 'Don\'t Stop Believin\'', 'Rock'],
  ['AC/DC', 'Thunderstruck', 'Rock'],
  ['Foo Fighters', 'Learn to Fly', 'Rock'],
  ['Red Hot Chili Peppers', 'Can\'t Stop', 'Rock'],
  ['Blur', 'Song 2', 'Rock'],
  ['Oasis', 'Don\'t Look Back in Anger', 'Rock'],
  ['The Strokes', 'Last Nite', 'Indie'],
  ['Arctic Monkeys', 'I Bet You Look Good on the Dancefloor', 'Indie'],
  ['Franz Ferdinand', 'Take Me Out', 'Indie'],
  ['The Killers', 'Mr. Brightside', 'Indie'],
  ['Vampire Weekend', 'A-Punk', 'Indie'],
  ['Phoenix', '1901', 'Indie'],
  ['MGMT', 'Electric Feel', 'Indie'],
  ['Tame Impala', 'The Less I Know the Better', 'Indie'],
  ['Arcade Fire', 'Wake Up', 'Indie'],
  ['Florence + The Machine', 'Dog Days Are Over', 'Indie'],
  ['Two Door Cinema Club', 'What You Know', 'Indie'],
  ['Foster the People', 'Pumped Up Kicks', 'Indie'],
  ['Mac DeMarco', 'Chamber of Reflection', 'Indie'],
  ['Khruangbin', 'Time (You and I)', 'Indie'],
  ['Wet Leg', 'Chaise Longue', 'Indie'],
  ['Fontaines D.C.', 'Starburster', 'Indie'],

  // Hip hop and R&B
  ['Outkast', 'Hey Ya!', 'Hip hop'],
  ['A Tribe Called Quest', 'Can I Kick It?', 'Hip hop'],
  ['De La Soul', 'Me Myself and I', 'Hip hop'],
  ['Beastie Boys', 'Intergalactic', 'Hip hop'],
  ['Missy Elliott', 'Get Ur Freak On', 'Hip hop'],
  ['Kendrick Lamar', 'Alright', 'Hip hop'],
  ['Kanye West', 'Stronger', 'Hip hop'],
  ['Childish Gambino', 'Redbone', 'Hip hop'],
  ['Tyler, the Creator', 'EARFQUAKE', 'Hip hop'],
  ['Little Simz', 'Gorilla', 'Hip hop'],
  ['Doja Cat', 'Say So', 'Hip hop'],
  ['Lauryn Hill', 'Doo Wop (That Thing)', 'Hip hop'],
  ['Frank Ocean', 'Nights', 'R&B'],
  ['SZA', 'Good Days', 'R&B'],
  ['Erykah Badu', 'On & On', 'R&B'],
  ['D\'Angelo', 'Brown Sugar', 'R&B'],
  ['Kaytranada & H.E.R.', 'Intimidated', 'R&B'],

  // Electronic
  ['Daft Punk', 'One More Time', 'Electronic'],
  ['Daft Punk', 'Get Lucky', 'Electronic'],
  ['Justice', 'D.A.N.C.E.', 'Electronic'],
  ['The Chemical Brothers', 'Hey Boy Hey Girl', 'Electronic'],
  ['Fatboy Slim', 'Praise You', 'Electronic'],
  ['Underworld', 'Born Slippy', 'Electronic'],
  ['Basement Jaxx', 'Where\'s Your Head At', 'Electronic'],
  ['Modjo', 'Lady (Hear Me Tonight)', 'Electronic'],
  ['Stardust', 'Music Sounds Better with You', 'Electronic'],
  ['Robin S', 'Show Me Love', 'Electronic'],
  ['LCD Soundsystem', 'All My Friends', 'Electronic'],
  ['Hot Chip', 'Over and Over', 'Electronic'],
  ['Caribou', 'Can\'t Do Without You', 'Electronic'],
  ['Four Tet', 'Baby', 'Electronic'],
  ['Jamie xx', 'Gosh', 'Electronic'],
  ['Fred again..', 'Delilah (pull me out of this)', 'Electronic'],
  ['Disclosure', 'Latch', 'Electronic'],
  ['Peggy Gou', 'It Makes You Forget (Itgehane)', 'Electronic'],
  ['Bicep', 'Glue', 'Electronic'],
  ['Röyksopp', 'Eple', 'Electronic'],
  ['Moderat', 'Bad Kingdom', 'Electronic'],
  ['Kraftwerk', 'The Model', 'Electronic'],

  // Chill and trip hop
  ['Massive Attack', 'Teardrop', 'Chill'],
  ['Portishead', 'Glory Box', 'Chill'],
  ['Air', 'Sexy Boy', 'Chill'],
  ['Zero 7', 'In the Waiting Line', 'Chill'],
  ['Bonobo', 'Kerala', 'Chill'],
  ['Nujabes', 'Aruarian Dance', 'Chill'],
  ['Thievery Corporation', 'Lebanese Blonde', 'Chill'],
  ['Sade', 'Smooth Operator', 'Chill'],

  // Jazz
  ['Dave Brubeck Quartet', 'Take Five', 'Jazz'],
  ['Herbie Hancock', 'Cantaloupe Island', 'Jazz'],
  ['Miles Davis', 'So What', 'Jazz'],
  ['Nina Simone', 'Feeling Good', 'Jazz'],
  ['Louis Prima', 'Sing, Sing, Sing', 'Jazz'],
  ['Ella Fitzgerald', 'Mack the Knife', 'Jazz'],
  ['Kamasi Washington', 'Truth', 'Jazz'],
  ['GoGo Penguin', 'Hopopono', 'Jazz'],
  ['Snarky Puppy', 'Lingus', 'Jazz'],

  // World
  ['Fela Kuti', 'Water No Get Enemy', 'World'],
  ['Burna Boy', 'Last Last', 'World'],
  ['Tems', 'Free Mind', 'World'],
  ['Mulatu Astatke', 'Yègellé Tezeta', 'World'],
  ['Miriam Makeba', 'Pata Pata', 'World'],
  ['Amadou & Mariam', 'Sabali', 'World'],
  ['Tinariwen', 'Tenere Taqhim Tossam', 'World'],
  ['Altın Gün', 'Goca Dünya', 'World'],
  ['Buena Vista Social Club', 'Chan Chan', 'Latin'],
  ['Celia Cruz', 'La Vida Es Un Carnaval', 'Latin'],
  ['Héctor Lavoe', 'El Cantante', 'Latin'],
  ['Rosalía', 'MALAMENTE', 'Latin'],
  ['Bad Bunny', 'Tití Me Preguntó', 'Latin'],
  ['Bomba Estéreo', 'Fuego', 'Latin'],
  ['Shakira', 'Hips Don\'t Lie', 'Latin'],
  ['Jorge Ben Jor', 'Mas Que Nada', 'Brazil'],
  ['Astrud Gilberto', 'The Girl from Ipanema', 'Brazil'],
  ['Tim Maia', 'Ela Partiu', 'Brazil'],
  ['Marcos Valle', 'Estrelar', 'Brazil'],
  ['Mariya Takeuchi', 'Plastic Love', 'Japan & Korea'],
  ['Tatsuro Yamashita', 'Sparkle', 'Japan & Korea'],
  ['Anri', 'Last Summer Whisper', 'Japan & Korea'],
  ['Yellow Magic Orchestra', 'Rydeen', 'Japan & Korea'],
  ['BTS', 'Dynamite', 'Japan & Korea'],
  ['NewJeans', 'Super Shy', 'Japan & Korea'],
  ['Christine and the Queens', 'Tilted', 'World'],
  ['Stromae', 'Alors on danse', 'World'],
  ['Manu Chao', 'Me Gustas Tu', 'World'],

  // Reggae, folk and country
  ['Bob Marley & The Wailers', 'Could You Be Loved', 'Reggae'],
  ['Toots & The Maytals', 'Pressure Drop', 'Reggae'],
  ['Desmond Dekker', 'Israelites', 'Reggae'],
  ['Dolly Parton', '9 to 5', 'Folk & country'],
  ['Johnny Cash', 'Ring of Fire', 'Folk & country'],
  ['Shania Twain', 'Man! I Feel Like a Woman!', 'Folk & country'],
  ['Kacey Musgraves', 'High Horse', 'Folk & country'],
  ['The Lumineers', 'Ho Hey', 'Folk & country'],
  ['Mumford & Sons', 'I Will Wait', 'Folk & country'],
  ['Fleet Foxes', 'Mykonos', 'Folk & country'],
]

const EPOCH = Date.UTC(2026, 0, 5) // a Monday

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Fixed shuffle, then nudged so that no two weeks in a row share a genre.
const ORDER: Track[] = (() => {
  const list = [...TRACKS]
  const rnd = mulberry32(20211201)
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  for (let i = 1; i < list.length; i++) {
    if (list[i][2] !== list[i - 1][2]) continue
    const k = list.findIndex((t, n) => n > i && t[2] !== list[i - 1][2] && t[2] !== list[i + 1]?.[2])
    if (k > 0) [list[i], list[k]] = [list[k], list[i]]
  }
  return list
})()

export const TRACK_COUNT = ORDER.length

export function trackForWeek(weekStart: Date) {
  const n = Math.round((weekStart.getTime() - EPOCH) / (7 * 86400000))
  const [artist, title, genre] = ORDER[((n % ORDER.length) + ORDER.length) % ORDER.length]
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${artist} ${title}`)}`
  return { artist, title, genre, url }
}
