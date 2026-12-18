import { AvatarPixels, AV_H, AV_W } from '@/lib/avatar'
import { lookFor } from '@/lib/looks'
import { outfitFor, unlockedFurniture, type Outfit } from '@/lib/wardrobe'
import { getLevel } from '@/lib/levels'

// Isometric office, NX x NY tiles. Back walls run along gy = 0 (right) and gx = 0 (left).
// Zones: kitchen (back corner), desks (right wall), glass call room (far right),
// lounge (left wall) and a play area at the front.
const NX = 13
const NY = 10
const TW = 32
const TH = 16
const WALL = 64
const OX = NY * (TW / 2) + 16
const OY = WALL + 16
const VB_W = (NX + NY) * (TW / 2) + 32
const VB_H = OY + (NX + NY) * (TH / 2) + 20
// People are drawn larger than the furniture scale so faces and items read clearly
const AV_SCALE = 1.5

type Pt = [number, number]
const iso = (gx: number, gy: number, z = 0): Pt => [OX + (gx - gy) * (TW / 2), OY + (gx + gy) * (TH / 2) - z]
const pts = (...p: Pt[]) => p.map(([x, y]) => `${x},${y}`).join(' ')

export type WorldUser = { id: string; display_name: string; total_xp: number; outfit?: Outfit | null }

type Item = { depth: number; node: React.ReactNode }
type Colors = [top: string, left: string, right: string]

const GLASS: Colors = ['rgba(190,230,245,0.35)', 'rgba(150,205,230,0.28)', 'rgba(170,215,235,0.32)']

class Scene {
  items: Item[] = []
  private n = 0

  // A solid block. Split into tiles so that people and other things sort correctly around it.
  box(gx: number, gy: number, w: number, d: number, h: number, [top, left, right]: Colors, z = 0, title?: string) {
    const xs = cuts(gx, w), ys = cuts(gy, d)
    for (let i = 0; i < xs.length - 1; i++) {
      for (let j = 0; j < ys.length - 1; j++) {
        const x0 = xs[i], x1 = xs[i + 1], y0 = ys[j], y1 = ys[j + 1]
        const a = iso(x0, y0, z + h), b = iso(x1, y0, z + h), c = iso(x1, y1, z + h), e = iso(x0, y1, z + h)
        const b0 = iso(x1, y0, z), c0 = iso(x1, y1, z), e0 = iso(x0, y1, z)
        this.items.push({
          depth: x1 + y1 + z / 1000,
          node: (
            <g key={`b${this.n++}`}>
              {title && <title>{title}</title>}
              <polygon points={pts(e, c, c0, e0)} fill={left} />
              <polygon points={pts(c, b, b0, c0)} fill={right} />
              <polygon points={pts(a, b, c, e)} fill={top} />
            </g>
          ),
        })
      }
    }
  }

  // Anything else, drawn at a given depth
  add(depth: number, node: React.ReactNode) {
    this.items.push({ depth, node: <g key={`n${this.n++}`}>{node}</g> })
  }
}

function cuts(start: number, len: number): number[] {
  const out = [start]
  let p = start
  while (start + len - p > 1.0001) { p = Math.floor(p + 1); out.push(p) }
  out.push(start + len)
  return out
}

const shade = (hex: string, amt: number) => {
  const n = parseInt(hex.slice(1), 16)
  const ch = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt)))
  return '#' + ((ch(n >> 16) << 16) | (ch((n >> 8) & 255) << 8) | ch(n & 255)).toString(16).padStart(6, '0')
}
const tone = (c: string): Colors => [c, shade(c, -45), shade(c, -25)]

// Flat shapes painted on the walls. R = right wall (gy = 0), L = left wall (gx = 0).
const onR = (a: number, b: number, lo: number, hi: number) => pts(iso(a, 0, lo), iso(b, 0, lo), iso(b, 0, hi), iso(a, 0, hi))
const onL = (a: number, b: number, lo: number, hi: number) => pts(iso(0, a, lo), iso(0, b, lo), iso(0, b, hi), iso(0, a, hi))

function Window({ side, a, b, lo, hi, aurora }: { side: 'L' | 'R'; a: number; b: number; lo: number; hi: number; aurora: boolean }) {
  const on = side === 'R' ? onR : onL
  const mid = (a + b) / 2
  const sky = aurora
    ? [['#0c1a33', lo + (hi - lo) * 0.66, hi], ['#2fc58a', lo + (hi - lo) * 0.45, lo + (hi - lo) * 0.66], ['#7a4fd0', lo + (hi - lo) * 0.25, lo + (hi - lo) * 0.45], ['#0c1a33', lo, lo + (hi - lo) * 0.25]] as const
    : [['#8fd0f0', lo, hi]] as const
  return (
    <g>
      <polygon points={on(a - 0.08, b + 0.08, lo - 3, hi + 3)} fill="#3b2a20" />
      {sky.map(([c, l, h], i) => <polygon key={i} points={on(a, b, l, h)} fill={c} />)}
      {!aurora && <polygon points={on(a + 0.15, a + 0.45, hi - 8, hi - 6)} fill="#f4efe0" />}
      <polygon points={on(mid - 0.04, mid + 0.04, lo, hi)} fill="#3b2a20" />
      <polygon points={on(a, b, lo - 3, lo - 1)} fill="#5c4128" />
    </g>
  )
}

function Walls({ have }: { have: Set<string> }) {
  const top = iso(0, 0), right = iso(NX, 0), left = iso(0, NY)
  const up = (p: Pt, h = WALL): Pt => [p[0], p[1] - h]
  const aurora = have.has('aurora')
  const neon = have.has('neon')
  const skewR = `matrix(1 0.5 0 1 0 0)`
  return (
    <g>
      <polygon points={pts(up(left), up(top), top, left)} fill="#d8c8a2" />
      <polygon points={pts(up(top), up(right), right, top)} fill="#c4b28a" />
      {/* Skirting and a kitchen splashback */}
      <polygon points={onL(0, NY, 0, 3)} fill="#a8956c" />
      <polygon points={onR(0, NX, 0, 3)} fill="#9a875f" />
      <polygon points={onR(0, 3.1, 14, 26)} fill="#e9e4d6" />
      <polygon points={onL(0, 1.2, 14, 26)} fill="#f1ecdf" />
      {/* Wall top */}
      <polygon points={pts(up(left), up(top), up(right), up(right, WALL + 4), up(top, WALL + 4), up(left, WALL + 4))} fill="#8f7d5a" />
      <polyline points={pts(left, top, right)} fill="none" stroke="#6b5a3e" strokeWidth={2} />

      {/* Windows: kitchen, desks, lounge */}
      <Window side="R" a={1.0} b={2.6} lo={32} hi={54} aurora={aurora} />
      <Window side="R" a={7.4} b={8.7} lo={26} hi={54} aurora={aurora} />
      <Window side="L" a={5.3} b={7.1} lo={26} hi={52} aurora={aurora} />

      {/* Kitchen shelf with cups */}
      <polygon points={onR(0.2, 0.9, 34, 36)} fill="#7d5a36" />
      {[0.3, 0.5, 0.7].map((g, i) => <polygon key={i} points={onR(g, g + 0.12, 36, 40)} fill={['#f4efe0', '#e74c3c', '#4fc3e8'][i]} />)}

      {/* Ilmiö sign above the desks */}
      <g transform={`translate(${iso(5.0, 0)[0]} ${iso(5.0, 0)[1] - 50}) ${skewR}`}>
        <rect x={0} y={0} width={52} height={15} fill={neon ? '#1d1a33' : '#3b2a20'} />
        <text x={26} y={11} textAnchor="middle" fontSize={10} fontFamily="var(--font-pixel), monospace" fill={neon ? '#ff5fd2' : '#f5c542'} style={neon ? { filter: 'drop-shadow(0 0 2px #ff5fd2)' } : undefined}>
          ILMIÖ
        </text>
      </g>
      {neon && <polygon points={onL(0.4, 3.6, 57, 58.5)} fill="#4fe3f0" style={{ filter: 'drop-shadow(0 0 2px #4fe3f0)' }} />}

      {/* Call room back wall */}
      {have.has('whiteboard') && (
        <g>
          <title>Whiteboard</title>
          <polygon points={onR(10.0, 12.2, 18, 42)} fill="#9aa4b0" />
          <polygon points={onR(10.06, 12.14, 19.5, 40.5)} fill="#f8f6f0" />
          <polygon points={onR(10.3, 11.0, 34, 35.5)} fill="#2e86c1" />
          <polygon points={onR(10.3, 11.6, 30, 31.5)} fill="#2e86c1" />
          <polygon points={onR(11.2, 11.9, 24, 33)} fill="none" stroke="#e74c3c" strokeWidth={1} />
          <polygon points={onR(10.3, 10.9, 25, 26.5)} fill="#27ae60" />
        </g>
      )}
      {have.has('art') && (
        <g>
          <title>Gallery wall</title>
          {[[12.4, 12.9, 30, 42, '#f5c542'], [9.6, 9.95, 34, 44, '#e74c3c']].map(([a, b, lo, hi, c], i) => (
            <g key={i}>
              <polygon points={onR(a as number, b as number, lo as number, hi as number)} fill="#2a1d16" />
              <polygon points={onR((a as number) + 0.06, (b as number) - 0.06, (lo as number) + 1.5, (hi as number) - 1.5)} fill={c as string} />
            </g>
          ))}
          {[[8.9, 9.6, 36, 48, '#4fc3e8'], [9.8, 10.2, 38, 46, '#5be37a']].map(([a, b, lo, hi, c], i) => (
            <g key={`l${i}`}>
              <polygon points={onL(a as number, b as number, lo as number, hi as number)} fill="#2a1d16" />
              <polygon points={onL((a as number) + 0.06, (b as number) - 0.06, (lo as number) + 1.5, (hi as number) - 1.5)} fill={c as string} />
            </g>
          ))}
        </g>
      )}

      {/* Sauna door between kitchen and lounge */}
      {have.has('sauna') && (
        <g>
          <title>Sauna</title>
          <polygon points={onL(2.3, 3.4, 0, 40)} fill="#6b4a2f" />
          <polygon points={onL(2.4, 3.3, 2, 38)} fill="#c98e62" />
          {[8, 15, 22, 29].map(z => <polygon key={z} points={onL(2.4, 3.3, z, z + 1)} fill="#a8743f" />)}
          <polygon points={onL(2.6, 3.1, 30, 35)} fill="#f5c542" />
          <polygon points={onL(2.45, 2.55, 18, 21)} fill="#3b2a20" />
          <polygon points={onL(2.2, 3.5, 42, 47)} fill="#3b2a20" />
        </g>
      )}
    </g>
  )
}

// Floor zones get their own surface: tiles in the kitchen, carpet in the call room, wood elsewhere.
function Floor({ have }: { have: Set<string> }) {
  const tiles: React.ReactNode[] = []
  for (let gy = 0; gy < NY; gy++) {
    for (let gx = 0; gx < NX; gx++) {
      const odd = (gx + gy) % 2 === 1
      let fill = odd ? '#8a6a4a' : '#957454'
      if (gx < 4 && gy < 4) fill = odd ? '#cfc6b0' : '#e2dac6'
      else if (gx >= 9 && gy < 4) fill = odd ? '#2d3a5c' : '#31406a'
      tiles.push(<polygon key={`${gx}-${gy}`} points={pts(iso(gx, gy), iso(gx + 1, gy), iso(gx + 1, gy + 1), iso(gx, gy + 1))} fill={fill} />)
    }
  }
  const edgeL = iso(0, NY), edgeB = iso(NX, NY), edgeR = iso(NX, 0)
  return (
    <g>
      <polygon points={pts(edgeL, edgeB, [edgeB[0], edgeB[1] + 8], [edgeL[0], edgeL[1] + 8])} fill="#5c4128" />
      <polygon points={pts(edgeB, edgeR, [edgeR[0], edgeR[1] + 8], [edgeB[0], edgeB[1] + 8])} fill="#4a3420" />
      {tiles}
      {have.has('rug') && (
        <g>
          <title>Rug</title>
          <polygon points={pts(iso(1.2, 4.8), iso(3.6, 4.8), iso(3.6, 8.6), iso(1.2, 8.6))} fill="#1d2a4d" />
          <polygon points={pts(iso(1.45, 5.05), iso(3.35, 5.05), iso(3.35, 8.35), iso(1.45, 8.35))} fill="none" stroke="#f5c542" strokeWidth={1} />
        </g>
      )}
      {/* A runner in the play area */}
      <polygon points={pts(iso(5.0, 5.4), iso(8.4, 5.4), iso(8.4, 7.8), iso(5.0, 7.8))} fill="#6e5238" />
    </g>
  )
}

function Plant({ s, gx, gy, big = false }: { s: Scene; gx: number; gy: number; big?: boolean }) {
  s.box(gx, gy, 0.4, 0.4, 7, tone('#a0522d'))
  s.box(gx - 0.12, gy - 0.12, 0.64, 0.64, big ? 12 : 9, ['#3fa34d', '#2b7a37', '#358f42'], 7)
  s.box(gx + 0.02, gy + 0.02, 0.36, 0.36, big ? 10 : 7, ['#5cc46a', '#3fa34d', '#4bb259'], big ? 19 : 16)
}

function furniture(have: Set<string>): Scene {
  const s = new Scene()
  const wood: Colors = ['#b98c5a', '#7d5a36', '#966c43']
  const dark: Colors = ['#3b4250', '#20242e', '#2d3442']

  // Kitchen: counter along the right wall, the Machine on it, a table with stools
  s.box(0.05, 0.08, 3.0, 0.7, 14, ['#e9e4d6', '#9e9681', '#bdb59e'])
  s.box(0.05, 0.08, 3.0, 0.7, 1.5, ['#5d6675', '#3b4250', '#4a5260'], 14)
  s.box(0.05, 0.8, 0.7, 0.6, 14, ['#e9e4d6', '#9e9681', '#bdb59e'])
  s.box(0.05, 0.8, 0.7, 0.6, 1.5, ['#5d6675', '#3b4250', '#4a5260'], 14)
  s.box(1.5, 0.25, 0.6, 0.4, 1, ['#9aa4b0', '#6b7480', '#7d8690'], 15.5)
  if (have.has('machine')) {
    const gold = have.has('goldmachine')
    s.box(0.2, 0.15, 0.55, 0.5, 18, gold ? tone('#f5c542') : ['#5d6675', '#3b4250', '#4a5260'], 15.5, gold ? 'The Golden Machine' : 'The Machine')
    s.box(0.35, 0.55, 0.25, 0.15, 3, ['#f4efe0', '#c9c2ad', '#ddd6c2'], 19)
    const [mx, my] = iso(0.65, 0.15, 30)
    s.add(0.9, <rect x={mx - 2} y={my} width={4} height={2} fill="#e74c3c" />)
  }
  if (have.has('fridge')) s.box(3.15, 0.08, 0.75, 0.72, 40, ['#f4f6f8', '#b9c1cb', '#d6dde6'], 0, 'Fridge')
  if (have.has('kitchen')) {
    s.box(1.55, 1.75, 1.3, 1.0, 12, wood, 0, 'Kitchen table')
    s.box(1.65, 1.85, 0.3, 0.3, 1, ['#f4efe0', '#c9c2ad', '#ddd6c2'], 12)
    for (const [x, y] of [[1.2, 2.0], [3.0, 2.0], [2.0, 3.0]] as Pt[]) s.box(x, y, 0.3, 0.3, 8, tone('#c0392b'))
  }

  // Desks: two rows of four, the first against the wall
  if (have.has('desks')) {
    const cols = [4.25, 5.4, 6.55, 7.7]
    for (const gx of cols) {
      s.box(gx, 0.1, 1.0, 0.75, 12, wood)
      s.box(gx + 0.3, 0.15, 0.4, 0.1, 9, ['#20242e', '#151820', '#2d3442'], 12)
      s.box(gx + 0.35, 1.25, 0.32, 0.32, 7, dark)
      s.box(gx, 3.55, 1.0, 0.75, 12, wood)
      s.box(gx + 0.3, 4.1, 0.4, 0.1, 9, ['#20242e', '#151820', '#2d3442'], 12)
      s.box(gx + 0.35, 2.92, 0.32, 0.32, 7, dark)
    }
  }

  // Glass call room in the far right corner
  if (have.has('meeting')) {
    s.box(9.3, 0, 0.08, 2.4, 46, GLASS)
    s.box(9.3, 3.4, 0.08, 0.8, 46, GLASS)
    s.box(9.3, 4.2, NX - 9.3, 0.08, 46, GLASS)
    s.box(9.3, 0, 0.08, 4.28, 2, tone('#9aa4b0'), 46)
    s.box(9.3, 4.2, NX - 9.3, 0.08, 2, tone('#9aa4b0'), 46)
    s.box(10.3, 1.2, 1.9, 1.1, 12, tone('#e9e2cf'), 0, 'Call room')
    s.box(10.5, 1.4, 0.3, 0.2, 1, ['#20242e', '#151820', '#2d3442'], 12)
    for (const [x, y] of [[10.6, 0.65], [11.6, 0.65], [12.45, 1.6]] as Pt[]) s.box(x, y, 0.32, 0.32, 7, tone('#2e86c1'))
  }

  if (have.has('plant')) Plant({ s, gx: 8.85, gy: 0.2, big: true })
  if (have.has('jungle')) {
    Plant({ s, gx: 0.15, gy: 3.85 })
    Plant({ s, gx: 12.4, gy: 4.6, big: true })
    Plant({ s, gx: 4.2, gy: 9.4 })
    Plant({ s, gx: 0.2, gy: 9.5, big: true })
  }

  // Lounge along the left wall
  if (have.has('sofa')) {
    s.box(0.08, 5.0, 0.28, 2.4, 18, tone('#c0392b'), 0, 'Sofa')
    s.box(0.36, 5.0, 0.6, 2.4, 7, tone('#d3463a'))
    s.box(0.36, 4.8, 0.6, 0.22, 11, tone('#a83224'))
    s.box(0.36, 7.4, 0.6, 0.22, 11, tone('#a83224'))
  }
  if (have.has('coffeetable')) {
    s.box(1.7, 5.7, 0.9, 1.1, 7, ['#3b2a20', '#22180f', '#2e2118'], 0, 'Coffee table')
    s.box(1.9, 5.9, 0.2, 0.2, 2, ['#f4efe0', '#c9c2ad', '#ddd6c2'], 7)
    s.box(2.2, 6.3, 0.25, 0.15, 1, tone('#e74c3c'), 7)
  }
  if (have.has('lamps')) {
    for (const [x, y] of [[0.25, 4.3], [0.25, 8.0], [12.6, 0.2]] as Pt[]) {
      s.box(x, y, 0.15, 0.15, 30, tone('#3b2a20'))
      s.box(x - 0.15, y - 0.15, 0.45, 0.45, 7, ['#f9e3a1', '#e0b95a', '#ecca72'], 30)
    }
  }
  if (have.has('fireplace')) {
    s.box(0.05, 8.2, 0.45, 1.1, 30, tone('#8f7d5a'), 0, 'Fireplace')
    const [fx, fy] = iso(0.5, 8.45, 5)
    s.add(0.5 + 9.3 + 0.01, (
      <g>
        <polygon points={pts(iso(0.5, 8.45, 2), iso(0.5, 9.05, 2), iso(0.5, 9.05, 16), iso(0.5, 8.45, 16))} fill="#1a1210" />
        <rect x={fx - 7} y={fy - 8} width={4} height={4} fill="#f39c12" />
        <rect x={fx - 5} y={fy - 11} width={3} height={4} fill="#f5c542" />
        <rect x={fx - 2} y={fy - 7} width={3} height={3} fill="#e74c3c" />
      </g>
    ))
  }
  if (have.has('shelf')) {
    s.box(0.05, 9.35, 0.4, 0.6, 38, ['#7d5a36', '#5c4128', '#6b4b2f'], 0, 'Bookshelf')
    s.box(0.45, 9.35, 0.02, 0.6, 30, ['#2a1d16', '#2a1d16', '#2a1d16'], 4)
    ;[8, 18, 28].forEach((z, i) => s.box(0.45, 9.42, 0.03, 0.46, 7, ['#c0392b', ['#2e86c1', '#27ae60', '#f5c542'][i], '#8e44ad'], z))
  }
  if (have.has('armchair')) {
    s.box(1.6, 8.8, 0.9, 0.25, 15, tone('#2e7d6b'), 0, 'Reading armchair')
    s.box(1.6, 9.05, 0.9, 0.7, 7, tone('#3fa08a'))
  }
  if (have.has('aquarium')) {
    s.box(3.9, 5.0, 0.6, 1.6, 10, tone('#3b2a20'))
    s.box(3.9, 5.0, 0.6, 1.6, 16, ['rgba(127,211,240,0.85)', 'rgba(79,176,214,0.9)', 'rgba(95,192,227,0.9)'], 10, 'Aquarium')
    const [ax, ay] = iso(4.5, 5.7, 17)
    const [bx, by] = iso(4.5, 6.2, 21)
    s.add(4.5 + 6.6 + 0.02, (
      <g>
        <rect x={ax - 1} y={ay} width={3} height={2} fill="#f39c12" />
        <rect x={bx} y={by} width={2} height={1} fill="#e74c3c" />
      </g>
    ))
  }

  // Play area at the front
  if (have.has('arcade')) {
    s.box(9.6, 4.4, 0.65, 0.55, 30, tone('#2c3e8f'), 0, 'Arcade cabinet')
    s.box(9.68, 4.95, 0.5, 0.02, 9, ['#5be37a', '#5be37a', '#5be37a'], 16)
    s.box(9.62, 4.95, 0.6, 0.15, 3, tone('#e74c3c'), 11)
  }
  if (have.has('jukebox')) {
    s.box(10.6, 4.4, 0.65, 0.5, 26, tone('#e67e22'), 0, 'Friday jukebox')
    s.box(10.7, 4.9, 0.45, 0.02, 10, ['#f5c542', '#f5c542', '#f5c542'], 10)
  }
  if (have.has('pingpong')) {
    s.box(5.5, 6.05, 0.08, 0.08, 9, dark)
    s.box(7.42, 6.05, 0.08, 0.08, 9, dark)
    s.box(5.5, 6.92, 0.08, 0.08, 9, dark)
    s.box(7.42, 6.92, 0.08, 0.08, 9, dark)
    s.box(5.5, 6.05, 2.0, 0.95, 1.5, ['#1f7a4d', '#145232', '#18633d'], 9, 'Ping pong table')
    s.add(6.5 + 7.0 + 0.01, <polygon points={pts(iso(5.5, 6.52, 10.6), iso(7.5, 6.52, 10.6))} fill="none" stroke="#f4efe0" strokeWidth={0.6} />)
    s.box(6.48, 6.0, 0.04, 1.05, 4, ['#f4efe0', '#d6dde6', '#e8e2d0'], 10.5)
  }
  if (have.has('beanbags')) {
    s.box(8.7, 8.5, 0.75, 0.75, 6, tone('#8e44ad'), 0, 'Beanbags')
    s.box(8.8, 8.6, 0.55, 0.55, 3, tone('#a35bc4'), 6)
    s.box(9.9, 8.9, 0.75, 0.75, 6, tone('#f5c542'))
    s.box(10.0, 9.0, 0.55, 0.55, 3, tone('#f7d26a'), 6)
  }
  if (have.has('ballpit')) {
    s.box(11.0, 6.3, 1.5, 1.5, 7, ['#3b8fd6', '#2a6aa3', '#3280bf'], 0, 'Ball pit')
    const balls: [number, number, string][] = [[11.3, 6.6, '#e74c3c'], [11.7, 6.7, '#f5c542'], [12.1, 6.9, '#5be37a'], [11.4, 7.2, '#f4efe0'], [11.9, 7.4, '#8e44ad'], [12.2, 7.3, '#e74c3c'], [11.6, 7.0, '#4fc3e8']]
    s.add(12.5 + 7.8 + 0.01, (
      <g>{balls.map(([x, y, c], i) => { const [px, py] = iso(x, y, 8); return <rect key={i} x={px - 1} y={py - 1} width={3} height={2} fill={c} /> })}</g>
    ))
  }
  if (have.has('throne')) {
    s.box(12.0, 8.8, 0.75, 0.75, 8, ['#9b1c2e', '#6e1320', '#851826'], 0, 'The Throne')
    s.box(12.0, 8.8, 0.75, 0.16, 24, ['#f5c542', '#c99a1f', '#dcae2f'], 8)
  }
  if (have.has('discoball')) {
    const [dx, dy] = iso(8.5, 6.5, 56)
    s.add(99, (
      <g>
        <title>Disco ball</title>
        <line x1={dx} y1={0} x2={dx} y2={dy - 7} stroke="#9aa4b0" strokeWidth={0.6} />
        <rect x={dx - 7} y={dy - 7} width={14} height={14} fill="#d6dde6" />
        <rect x={dx - 7} y={dy - 7} width={7} height={7} fill="#f4f6f8" />
        <rect x={dx} y={dy} width={7} height={7} fill="#9aa4b0" />
        <rect x={dx - 4} y={dy - 3} width={3} height={3} fill="#ff5fd2" />
        <rect x={dx + 2} y={dy + 2} width={3} height={3} fill="#4fe3f0" />
        <rect x={dx + 3} y={dy - 5} width={2} height={2} fill="#f5c542" />
      </g>
    ))
  }
  return s
}

// Where people end up. Each person lands in one zone per day, so the room changes from day to day.
const SPOTS: Record<string, Pt[]> = {
  desk: [[4.75, 1.42], [5.9, 1.42], [7.05, 1.42], [8.2, 1.42], [4.75, 3.08], [5.9, 3.08], [7.05, 3.08], [8.2, 3.08]],
  kitchen: [[1.35, 1.6], [3.15, 2.15], [2.2, 3.2]],
  lounge: [[0.68, 5.7], [0.68, 6.7], [2.1, 9.3], [3.0, 6.6]],
  meeting: [[10.75, 3.0], [11.75, 3.0], [12.6, 1.75]],
  play: [[5.1, 6.55], [7.9, 6.55], [10.0, 5.6], [9.1, 8.0]],
}
const ZONES = ['desk', 'desk', 'desk', 'desk', 'kitchen', 'kitchen', 'lounge', 'lounge', 'meeting', 'play']

function hash(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0
  return h
}

function place(users: WorldUser[], day: string): { u: WorldUser; at: Pt }[] {
  const taken = new Set<string>()
  const out: { u: WorldUser; at: Pt }[] = []
  const order = [...users].sort((a, b) => a.id.localeCompare(b.id))
  for (const u of order) {
    const h = hash(`${u.id}:${day}`)
    const first = ZONES[h % ZONES.length]
    const zones = [first, ...Object.keys(SPOTS).filter(z => z !== first)]
    let spot: Pt | null = null
    for (const z of zones) {
      const list = SPOTS[z]
      for (let k = 0; k < list.length; k++) {
        const p = list[(k + (h >>> 8)) % list.length]
        const key = `${p[0]},${p[1]}`
        if (!taken.has(key)) { spot = p; taken.add(key); break }
      }
      if (spot) break
    }
    if (spot) out.push({ u, at: spot })
  }
  return out
}

function person(u: WorldUser, [px, py]: Pt, i: number): Item {
  const level = getLevel(u.total_xp)
  const look = lookFor(u.display_name, u.id)
  const outfit = outfitFor(level.level, u.outfit)
  const [cx, cy] = iso(px, py)
  const S = AV_SCALE
  const y = Math.round(cy - AV_H * S + 3)
  const name = u.display_name.split(' ')[0]
  return {
    depth: px + py + 0.5,
    node: (
      <a key={u.id} href={`/player/${u.id}`} className="world-avatar" style={{ animationDelay: `${(i % 4) * 0.35}s` }}>
        <title>{`${u.display_name}, Lv${level.level} ${level.title}`}</title>
        <ellipse cx={cx} cy={cy + 1} rx={8} ry={3} fill="rgba(0,0,0,0.3)" />
        <g className="bob">
          <g transform={`translate(${Math.round(cx - (AV_W * S) / 2)} ${y}) scale(${S})`}>
            <AvatarPixels look={look} outfit={outfit} />
          </g>
        </g>
        <g className="nametag">
          <rect x={cx - name.length * 2.8 - 4} y={y - 12} width={name.length * 5.6 + 8} height={11} fill="#0e1424" stroke="#f4efe0" strokeWidth={0.8} />
          <text x={cx} y={y - 3.5} textAnchor="middle" fontSize={9} fontFamily="var(--font-body), monospace" fill="#f4efe0">{name}</text>
        </g>
      </a>
    ),
  }
}

export function OfficeWorld({
  inOffice,
  teamXp,
  sign,
  day,
}: {
  inOffice: WorldUser[]
  teamXp: number
  sign?: string | null
  day?: string
}) {
  const have = unlockedFurniture(teamXp)
  const scene = furniture(have)
  const today = day ?? new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Helsinki' })
  place(inOffice, today).forEach(({ u, at }, i) => scene.items.push(person(u, at, i)))
  scene.items.sort((a, b) => a.depth - b.depth)

  return (
    <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="world" role="img" aria-label="The Ilmiö office">
      <Walls have={have} />
      <Floor have={have} />
      {scene.items.map(it => it.node)}
      {sign && (
        <g>
          <rect x={VB_W / 2 - 80} y={OY + (NX + NY) * TH / 4 - 12} width={160} height={20} fill="#0e1424" stroke="#f5c542" strokeWidth={1.5} />
          <text x={VB_W / 2} y={OY + (NX + NY) * TH / 4 + 1} textAnchor="middle" fontSize={7} fontFamily="var(--font-pixel), monospace" fill="#f5c542">{sign}</text>
        </g>
      )}
    </svg>
  )
}
