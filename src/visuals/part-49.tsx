// Part 49's drawings: the drawer per thread (Opening), the store cabinet with its three-part
// address, the two operations on the cabinet, and the shape of one returned item.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ label, height = 330, children }: { label: string; height?: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 460 ${height}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  mono?: boolean;
}) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

/* ------------------------------------------------------------------ */
/* Opening: a drawer per table (thread) vs one shared store            */
/* ------------------------------------------------------------------ */

const DESK_W = 190;
const DESK_H = 160;

function Desk({ x, y, title, tag, cards, empty = false }: { x: number; y: number; title: string; tag: string; cards?: string[]; empty?: boolean }) {
  const drawerY = y + 46;
  return (
    <g>
      <SketchRect seedKey={`td/desk/${title}`} x={x} y={y} w={DESK_W} h={DESK_H} rounded stroke={INK} strokeWidth={2} />
      <T x={x + DESK_W / 2} y={y + 26} size={19} weight={700}>
        {title}
      </T>
      <SketchRect seedKey={`td/drawer/${title}`} x={x + 14} y={drawerY} w={DESK_W - 28} h={72} rounded stroke={INK} strokeWidth={1.8} />
      {empty ? (
        <T x={x + DESK_W / 2} y={drawerY + 36} size={18} fill={MUTED}>
          ว่าง
        </T>
      ) : (
        (cards ?? []).map((card, index) => (
          <T key={card} x={x + 26} y={drawerY + 22 + index * 28} size={16} anchor="start" mono fill={MUTED}>
            {card}
          </T>
        ))
      )}
      <T x={x + DESK_W / 2} y={y + DESK_H + 20} size={16} mono fill={MUTED}>
        {tag}
      </T>
    </g>
  );
}

export function ThreadDrawers({ step }: { step: 'separate' | 'shared' }) {
  const accent = roleColour('accent');
  if (step === 'separate') {
    return (
      <Svg label="สองโต๊ะมีลิ้นชักแยกกัน โต๊ะใหม่ลิ้นชักว่าง" height={240}>
        <Desk x={18} y={20} title="โต๊ะ 1" tag="table-1" cards={['human: พิซซ่า', 'ai: รับทราบ']} />
        <Desk x={252} y={20} title="โต๊ะ 2" tag="table-2" empty />
      </Svg>
    );
  }

  return (
    <Svg label="โต๊ะ 2 เปิดตู้ store อ่านซองที่โต๊ะ 1 เก็บไว้" height={310}>
      <SketchRect seedKey="td/mini-1" x={10} y={26} w={150} h={120} rounded stroke={INK} strokeWidth={1.8} />
      <T x={85} y={48} size={18} weight={700}>
        โต๊ะ 1
      </T>
      <SketchRect seedKey="td/mini-drawer-1" x={22} y={62} w={126} h={38} rounded stroke={INK} strokeWidth={1.5} />
      <T x={32} y={81} size={16} anchor="start" mono>
        pref-food
      </T>
      <T x={85} y={134} size={16} mono fill={MUTED}>
        table-1
      </T>

      <SketchRect seedKey="td/mini-2" x={10} y={164} w={150} h={120} rounded stroke={INK} strokeWidth={1.8} />
      <T x={85} y={186} size={18} weight={700}>
        โต๊ะ 2
      </T>
      <SketchRect seedKey="td/mini-drawer-2" x={22} y={200} w={126} h={38} rounded stroke={MUTED} strokeWidth={1.5} dashed />
      <T x={85} y={219} size={16} fill={MUTED}>
        ว่าง
      </T>
      <T x={85} y={272} size={16} mono fill={MUTED}>
        table-2
      </T>

      <SketchRect seedKey="td/cabinet" x={224} y={20} w={222} h={258} rounded stroke={INK} strokeWidth={2} />
      <T x={335} y={44} size={20} weight={700}>
        store
      </T>
      <SketchRect seedKey="td/folder-1" x={236} y={62} w={118} h={38} rounded stroke={roleColour('secondary')} strokeWidth={1.6} />
      <T x={295} y={81} size={17} mono>
        user-1
      </T>
      <SketchRect seedKey="td/folder-2" x={254} y={104} w={148} h={38} rounded stroke={roleColour('secondary')} strokeWidth={1.6} />
      <T x={328} y={123} size={17} mono>
        memories
      </T>
      <SketchLine seedKey="td/shelf" x1={232} y1={156} x2={442} y2={156} stroke={MUTED} strokeWidth={1.2} />
      <SketchRect seedKey="td/envelope" x={236} y={170} w={196} h={58} rounded stroke={accent} strokeWidth={2.6} fill={accent} fillOpacity={0.08} />
      <T x={252} y={190} size={17} anchor="start" mono weight={700}>
        pref-food
      </T>
      <T x={252} y={214} size={16} anchor="start" mono fill={MUTED}>
        {'{ food: "พิซซ่า" }'}
      </T>

      <SketchArrow seedKey="td/put-arrow" x1={164} y1={82} x2={220} y2={82} stroke={accent} strokeWidth={2.4} />
      <T x={192} y={64} size={16} fill={accent} weight={600}>
        put
      </T>
      <SketchArrow seedKey="td/search-arrow" x1={220} y1={220} x2={164} y2={220} stroke={accent} strokeWidth={2.4} />
      <T x={192} y={248} size={16} fill={accent} weight={600}>
        search
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: the address of one memory                                  */
/* ------------------------------------------------------------------ */

function Folder({ x, y, w, h, label, lit = false, danger = false }: { x: number; y: number; w: number; h: number; label: string; lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : roleColour('secondary');
  return (
    <g>
      <SketchRect seedKey={`ad/tab/${label}`} x={x} y={y} w={w * 0.45} h={11} rounded stroke={stroke} strokeWidth={lit || danger ? 2.4 : 1.6} fill={lit || danger ? stroke : undefined} fillOpacity={0.1} />
      <SketchRect seedKey={`ad/folder/${label}`} x={x} y={y + 7} w={w} h={h - 7} rounded stroke={stroke} strokeWidth={lit || danger ? 2.4 : 1.6} fill={lit || danger ? stroke : undefined} fillOpacity={0.1} />
      <T x={x + w / 2} y={y + h / 2 + 4} size={17} mono weight={lit || danger ? 700 : undefined} fill={danger ? red : INK}>
        {label}
      </T>
    </g>
  );
}

function Envelope({
  x,
  y,
  w,
  h,
  name,
  value,
  lit = false,
  nameLit = false,
  valueLit = false,
  danger = false,
  dim = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  value: string;
  lit?: boolean;
  nameLit?: boolean;
  valueLit?: boolean;
  danger?: boolean;
  dim?: boolean;
}) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g opacity={dim ? 0.38 : 1}>
      <SketchRect seedKey={`ad/env/${name}`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={lit || danger ? 2.6 : 1.7} fill={lit ? accent : danger ? red : undefined} fillOpacity={0.08} />
      <SketchLine seedKey={`ad/flap1/${name}`} x1={x + 10} y1={y + 14} x2={x + 22} y2={y + 24} stroke={MUTED} strokeWidth={1.2} />
      <SketchLine seedKey={`ad/flap2/${name}`} x1={x + 22} y1={y + 24} x2={x + 10} y2={y + 34} stroke={MUTED} strokeWidth={1.2} />
      {nameLit ? <SketchRect seedKey={`ad/name-bg/${name}`} x={x + 26} y={y + 8} w={Math.max(120, name.length * 11 + 24)} h={28} rounded stroke={accent} strokeWidth={1.2} fill={accent} fillOpacity={0.14} /> : null}
      <T x={x + 32} y={y + 20} size={17} anchor="start" mono weight={lit || nameLit || danger ? 700 : undefined} fill={danger ? red : nameLit ? accent : INK}>
        {name}
      </T>
      {valueLit ? <SketchRect seedKey={`ad/value-bg/${name}`} x={x + 28} y={y + h - 30} w={w - 40} h={22} rounded stroke={accent} strokeWidth={1.2} fill={accent} fillOpacity={0.16} /> : null}
      <T x={x + 30} y={y + h - 19} size={16} anchor="start" mono weight={valueLit ? 700 : undefined} fill={danger ? red : valueLit ? accent : MUTED}>
        {value}
      </T>
    </g>
  );
}

function AddressGroup({ y, h, label, lines, lit }: { y: number; h: number; label: string; lines: string[]; lit: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      {lit ? <SketchRect seedKey={`ad/group/${label}`} x={302} y={y} w={146} h={h} rounded stroke={accent} strokeWidth={1.6} fill={accent} fillOpacity={0.08} /> : null}
      <T x={308} y={y + 18} size={16} anchor="start" mono fill={lit ? accent : MUTED} weight={lit ? 700 : undefined}>
        {label}
      </T>
      {lines.map((line, index) => (
        <T key={line} x={308} y={y + 42 + index * 22} size={16} anchor="start" mono>
          {line}
        </T>
      ))}
    </g>
  );
}

export type AddressStep = 'tree' | 'path' | 'ns' | 'key' | 'value' | 'mixed';

function AddressCard({ step }: { step: AddressStep }) {
  const all = step === 'tree' || step === 'path';
  return (
    <g>
      <SketchRect seedKey="ad/card" x={296} y={54} w={154} h={240} rounded stroke={INK} strokeWidth={1.6} />
      <AddressGroup y={66} h={74} label="namespace" lines={['["user-1",', '"memories"]']} lit={all || step === 'ns'} />
      <AddressGroup y={150} h={54} label="key" lines={['pref-food']} lit={all || step === 'key'} />
      <AddressGroup y={214} h={76} label="value" lines={['{ food:', '"พิซซ่า" }']} lit={all || step === 'value'} />
    </g>
  );
}

function CabinetFrame({ children }: { children?: ReactNode }) {
  return (
    <>
      <SketchRect seedKey="ad/cabinet" x={10} y={14} w={278} h={300} rounded stroke={INK} strokeWidth={2} />
      <T x={149} y={40} size={20} weight={700}>
        store
      </T>
      {children}
    </>
  );
}

export function AddressCabinet({ step }: { step: AddressStep }) {
  if (step === 'mixed') {
    return (
      <Svg label="ทุกคนใช้ชั้น memories เดียวกัน ซองของสองคนปนกัน">
        <SketchRect seedKey="ad/mixed-cabinet" x={50} y={20} w={360} h={280} rounded stroke={INK} strokeWidth={2} />
        <T x={230} y={46} size={20} weight={700}>
          store
        </T>
        <Folder x={90} y={72} w={200} h={46} label="memories" danger />
        <SketchLine seedKey="ad/mixed-shelf" x1={64} y1={140} x2={396} y2={140} stroke={MUTED} strokeWidth={1.2} />
        <Envelope x={80} y={152} w={300} h={60} name="user-1" value={'{ food: "พิซซ่า" }'} danger />
        <Envelope x={80} y={224} w={300} h={60} name="user-2" value={'{ food: "ซูชิ" }'} danger />
      </Svg>
    );
  }

  const path = step === 'path';
  const ns = step === 'tree' || path || step === 'ns';
  const key = path || step === 'key';
  const value = path || step === 'value';
  const both = step === 'tree';

  return (
    <Svg label="ที่อยู่ของความจำหนึ่งใบ: namespace คือ path ของชั้น key คือป้ายซอง value คือของในซอง" height={330}>
      <CabinetFrame>
        <Folder x={38} y={58} w={130} h={38} label="user-1" lit={ns} />
        <Folder x={56} y={100} w={170} h={38} label="memories" lit={ns} />
        <SketchLine seedKey="ad/shelf" x1={24} y1={152} x2={274} y2={152} stroke={MUTED} strokeWidth={1.2} />
        <Envelope x={38} y={162} w={230} h={62} name="pref-food" value={'{ food: "พิซซ่า" }'} lit={both || path} nameLit={key} valueLit={value} />
        <Envelope x={38} y={232} w={230} h={62} name="pref-drink" value={'{ drink: "กาแฟ" }'} dim={step !== 'tree'} />
      </CabinetFrame>
      <AddressCard step={step} />
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: put into the cabinet, search the shelf                     */
/* ------------------------------------------------------------------ */

function NameEnvelope({ x, y, w, h, name, lit = false }: { x: number; y: number; w: number; h: number; name: string; lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey={`sa/env/${name}`} x={x} y={y} w={w} h={h} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.6} fill={lit ? accent : undefined} fillOpacity={0.08} />
      <T x={x + w / 2} y={y + h / 2 + 2} size={16} mono weight={lit ? 700 : undefined}>
        {name}
      </T>
    </g>
  );
}

export function StoreActions({ step }: { step: 'put' | 'search' | 'both' }) {
  const accent = roleColour('accent');
  const withPut = step === 'put' || step === 'both';
  const withSearch = step === 'search' || step === 'both';
  return (
    <Svg label="put วางซองลงตู้ store และ search คืนรายการซองออกมา" height={300}>
      <SketchRect seedKey="sa/cabinet" x={110} y={20} w={190} h={260} rounded stroke={INK} strokeWidth={2} />
      <T x={205} y={46} size={20} weight={700}>
        store
      </T>
      <SketchRect seedKey="sa/folder-1" x={128} y={64} w={90} h={34} rounded stroke={roleColour('secondary')} strokeWidth={1.6} />
      <T x={173} y={81} size={16} mono>
        user-1
      </T>
      <SketchRect seedKey="sa/folder-2" x={144} y={104} w={130} h={34} rounded stroke={roleColour('secondary')} strokeWidth={1.6} />
      <T x={209} y={121} size={16} mono>
        memories
      </T>
      <SketchLine seedKey="sa/shelf" x1={122} y1={152} x2={288} y2={152} stroke={MUTED} strokeWidth={1.2} />
      <NameEnvelope x={130} y={162} w={150} h={36} name="pref-food" lit={withPut || withSearch} />
      <NameEnvelope x={130} y={212} w={150} h={36} name="pref-drink" lit={withSearch} />

      {withPut ? (
        <g>
          <SketchRect seedKey="sa/put" x={4} y={158} w={70} h={44} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.08} />
          <T x={39} y={180} size={18} mono weight={700} fill={accent}>
            put
          </T>
          <SketchArrow seedKey="sa/put-arrow" x1={78} y1={180} x2={106} y2={180} stroke={accent} strokeWidth={2.4} />
        </g>
      ) : null}

      {withSearch ? (
        <g>
          <SketchArrow seedKey="sa/search-arrow" x1={304} y1={152} x2={334} y2={152} stroke={accent} strokeWidth={2.4} />
          <SketchRect seedKey="sa/items" x={338} y={92} w={112} h={112} rounded stroke={accent} strokeWidth={2.2} />
          <T x={394} y={112} size={17} mono weight={700} fill={accent}>
            items
          </T>
          <T x={394} y={148} size={16} mono>
            pref-food
          </T>
          <T x={394} y={180} size={16} mono>
            pref-drink
          </T>
        </g>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: the item a search returns                                  */
/* ------------------------------------------------------------------ */

const ROWS: { name: string; value: string }[] = [
  { name: 'value', value: '{ food: "พิซซ่า" }' },
  { name: 'key', value: 'pref-food' },
  { name: 'namespace', value: '["user-1", "memories"]' },
  { name: 'createdAt', value: 'Date' },
  { name: 'updatedAt', value: 'Date' },
  { name: 'score', value: 'undefined' },
];

export function ItemCard() {
  const accent = roleColour('accent');
  return (
    <Svg label="item มี value key namespace createdAt updatedAt และ score เป็น undefined" height={300}>
      <SketchRect seedKey="it/card" x={18} y={18} w={424} h={264} rounded stroke={INK} strokeWidth={2} />
      <T x={230} y={48} size={20} weight={700}>
        item
      </T>
      {ROWS.map((row, index) => {
        const y = 88 + index * 32;
        const score = row.name === 'score';
        return (
          <g key={row.name}>
            {score ? <SketchRect seedKey="it/score-bg" x={30} y={y - 16} w={400} h={32} rounded stroke={accent} strokeWidth={1.4} fill={accent} fillOpacity={0.1} /> : null}
            <T x={40} y={y} size={16} anchor="start" mono fill={score ? accent : MUTED} weight={score ? 700 : undefined}>
              {row.name}
            </T>
            <T x={150} y={y} size={16} anchor="start" mono fill={score ? accent : INK} weight={score ? 700 : undefined}>
              {row.value}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}
