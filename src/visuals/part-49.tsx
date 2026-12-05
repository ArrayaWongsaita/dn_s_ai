// Part 49's drawings: the per-table checkpointer drawer (Opening) and the shared store cabinet
// (namespace = shelves, key = envelope label, value = what is inside the envelope.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 16 × 1.16 reads at about 13.9 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/* ------------------------------------------------------------------ */
/* Opening: a drawer per table vs one shared cabinet                   */
/* ------------------------------------------------------------------ */

function Desk({ x, y, w, h, title, tag, cards, empty = false, danger = false, showTag = true }: { x: number; y: number; w: number; h: number; title: string; tag: string; cards?: string[]; empty?: boolean; danger?: boolean; showTag?: boolean }) {
  const red = roleColour('danger');
  const compact = h < 150;
  const drawerY = y + 48;
  const drawerH = h - 84;
  return (
    <g>
      <SketchRect seedKey={`td/desk/${title}`} x={x} y={y} w={w} h={h} rounded stroke={danger ? red : INK} strokeWidth={2} />
      <T x={x + w / 2} y={y + 24} size={18} weight={700} fill={danger ? red : INK}>
        {title}
      </T>
      <SketchRect seedKey={`td/drawer/${title}`} x={x + 14} y={drawerY} w={w - 28} h={drawerH} rounded stroke={danger ? red : INK} strokeWidth={1.8} />
      {empty ? (
        <T x={x + w / 2} y={drawerY + drawerH / 2} size={17} fill={danger ? red : MUTED}>
          ว่าง
        </T>
      ) : compact ? (
        <T x={x + w / 2} y={drawerY + drawerH / 2} size={14} mono fill={MUTED}>
          {cards?.[0] ?? ''}
        </T>
      ) : (
        (cards ?? []).map((card, index) => {
          const rowY = drawerY + 14 + index * 28;
          return (
            <g key={card}>
              <SketchRect seedKey={`td/card/${title}/${index}`} x={x + 24} y={rowY} w={w - 48} h={24} rounded stroke={MUTED} strokeWidth={1} fill={roleColour('primary')} fillOpacity={0.09} />
              <T x={x + 34} y={rowY + 12} size={14} anchor="start" mono fill={MUTED}>
                {card}
              </T>
            </g>
          );
        })
      )}
      {showTag ? (
        <T x={x + w / 2} y={y + h + 20} size={15} mono fill={danger ? red : MUTED}>
          {tag}
        </T>
      ) : null}
    </g>
  );
}

export function TableDrawers({ step }: { step: 'separate' | 'shared' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  if (step === 'separate') {
    return (
      <Svg label="สองโต๊ะมีลิ้นชักแยกกัน โต๊ะใหม่ลิ้นชักว่าง">
        <Desk x={16} y={34} w={196} h={168} title="โต๊ะ 1" tag="thread_id: table-1" cards={['human: พิซซ่า', 'ai: รับทราบ']} />
        <Desk x={268} y={34} w={196} h={168} title="โต๊ะ 2" tag="thread_id: table-2" empty danger />
        <T x={240} y={286} size={16} fill={MUTED}>
          ลิ้นชักของใครของมัน
        </T>
      </Svg>
    );
  }

  return (
    <Svg label="โต๊ะ 2 เปิดตู้กลางอ่านซองที่โต๊ะ 1 เก็บไว้">
      <Desk x={8} y={24} w={154} h={126} title="โต๊ะ 1" tag="thread_id: table-1" cards={['pref-food']} showTag={false} />
      <Desk x={8} y={180} w={154} h={126} title="โต๊ะ 2" tag="thread_id: table-2" empty showTag={false} />

      <SketchRect seedKey="td/cabinet" x={202} y={24} w={266} h={294} rounded stroke={INK} strokeWidth={2} />
      <T x={335} y={48} size={18} weight={700}>
        ตู้กลาง
      </T>
      <SketchLine seedKey="td/shelf1" x1={214} y1={68} x2={456} y2={68} stroke={MUTED} strokeWidth={1.2} />
      <SketchRect seedKey="td/folder1" x={222} y={78} w={104} h={38} rounded stroke={roleColour('secondary')} strokeWidth={1.6} />
      <T x={274} y={97} size={16} mono>
        user-1
      </T>
      <SketchRect seedKey="td/folder2" x={240} y={126} w={122} h={38} rounded stroke={roleColour('secondary')} strokeWidth={1.6} />
      <T x={301} y={145} size={16} mono>
        memories
      </T>
      <SketchLine seedKey="td/shelf2" x1={214} y1={178} x2={456} y2={178} stroke={MUTED} strokeWidth={1.2} />
      <SketchRect seedKey="td/envelope" x={252} y={194} w={188} h={56} rounded stroke={accent} strokeWidth={2.6} fill={accent} fillOpacity={0.08} />
      <T x={270} y={212} size={16} anchor="start" mono weight={700}>
        pref-food
      </T>
      <T x={270} y={236} size={14} anchor="start" mono fill={MUTED}>
        {'{ food: "พิซซ่า" }'}
      </T>

      <SketchArrow seedKey="td/put" x1={164} y1={88} x2={198} y2={88} stroke={accent} strokeWidth={2.4} />
      <SketchArrow seedKey="td/search" x1={198} y1={242} x2={164} y2={242} stroke={accent} strokeWidth={2.4} />
      <T x={335} y={300} size={15} fill={MUTED}>
        ทุกโต๊ะเปิดได้
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The topic picture: the store cabinet                                */
/* ------------------------------------------------------------------ */

function Folder({ x, y, w, h, label, lit = false, danger = false }: { x: number; y: number; w: number; h: number; label: string; lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const secondary = roleColour('secondary');
  const stroke = danger ? red : lit ? accent : secondary;
  return (
    <g>
      <SketchRect seedKey={`sc/folder-tab/${label}`} x={x} y={y} w={w * 0.5} h={12} rounded stroke={stroke} strokeWidth={lit || danger ? 2.4 : 1.6} fill={lit ? accent : danger ? red : undefined} fillOpacity={lit || danger ? 0.1 : undefined} />
      <SketchRect seedKey={`sc/folder-body/${label}`} x={x} y={y + 8} w={w} h={h - 8} rounded stroke={stroke} strokeWidth={lit || danger ? 2.4 : 1.6} fill={lit ? accent : danger ? red : undefined} fillOpacity={lit || danger ? 0.08 : undefined} />
      <T x={x + w / 2} y={y + h / 2 + 3} size={16} mono weight={lit || danger ? 700 : undefined} fill={danger ? red : INK}>
        {label}
      </T>
    </g>
  );
}

function Envelope({ x, y, w, h, name, value, lit = false, valueLit = false, danger = false, dim = false }: { x: number; y: number; w: number; h: number; name: string; value: string; lit?: boolean; valueLit?: boolean; danger?: boolean; dim?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit || valueLit ? accent : INK;
  return (
    <g opacity={dim ? 0.4 : 1}>
      <SketchRect seedKey={`sc/env/${name}`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={lit || valueLit || danger ? 2.6 : 1.7} fill={lit || valueLit ? accent : danger ? red : undefined} fillOpacity={lit || valueLit || danger ? 0.07 : undefined} />
      <SketchLine seedKey={`sc/flap1/${name}`} x1={x + 10} y1={y + 12} x2={x + 22} y2={y + 23} stroke={MUTED} strokeWidth={1.2} />
      <SketchLine seedKey={`sc/flap2/${name}`} x1={x + 22} y1={y + 23} x2={x + 10} y2={y + 34} stroke={MUTED} strokeWidth={1.2} />
      <T x={x + 32} y={y + 18} size={16} anchor="start" mono weight={lit || danger ? 700 : undefined} fill={danger ? red : INK}>
        {name}
      </T>
      {valueLit ? <SketchRect seedKey={`sc/value-bg/${name}`} x={x + 26} y={y + h - 26} w={w - 34} h={20} rounded stroke={accent} strokeWidth={1.2} fill={accent} fillOpacity={0.16} /> : null}
      <T x={x + 28} y={y + h - 16} size={15} anchor="start" mono fill={danger ? red : MUTED}>
        {value}
      </T>
    </g>
  );
}

type PanelLine = { text: string; mono?: boolean; fill?: string; size?: number };

function Panel({ title, lines, danger = false, accent = false }: { title: string; lines: PanelLine[]; danger?: boolean; accent?: boolean }) {
  const red = roleColour('danger');
  const orange = roleColour('accent');
  const stroke = danger ? red : accent ? orange : INK;
  return (
    <g>
      <SketchRect seedKey={`sc/panel/${title}`} x={288} y={18} w={180} h={300} rounded stroke={stroke} strokeWidth={danger || accent ? 2.2 : 1.8} />
      <T x={378} y={44} size={17} weight={700} fill={stroke}>
        {title}
      </T>
      {lines.map((line, index) => (
        <T key={`${title}-${index}`} x={300} y={72 + index * 30} size={line.size ?? 16} anchor="start" mono={line.mono} fill={line.fill ?? INK}>
          {line.text}
        </T>
      ))}
    </g>
  );
}

function CabinetBase({ children }: { children?: ReactNode }) {
  return (
    <>
      <SketchRect seedKey="sc/outer" x={12} y={18} w={260} h={300} rounded stroke={INK} strokeWidth={2} />
      <T x={142} y={42} size={18} weight={700}>
        ตู้กลาง
      </T>
      <SketchLine seedKey="sc/shelf1" x1={24} y1={64} x2={260} y2={64} stroke={MUTED} strokeWidth={1.2} />
      {children}
    </>
  );
}

function Tree({ folder1 = {}, folder2 = {}, env1 = {}, env2 = {} }: { folder1?: { lit?: boolean; danger?: boolean }; folder2?: { lit?: boolean; danger?: boolean }; env1?: { lit?: boolean; valueLit?: boolean; danger?: boolean; dim?: boolean }; env2?: { lit?: boolean; valueLit?: boolean; danger?: boolean; dim?: boolean } }) {
  return (
    <>
      <Folder x={30} y={74} w={100} h={44} label="user-1" {...folder1} />
      <Folder x={48} y={128} w={120} h={44} label="memories" {...folder2} />
      <SketchLine seedKey="sc/shelf2" x1={24} y1={184} x2={260} y2={184} stroke={MUTED} strokeWidth={1.2} />
      <Envelope x={42} y={194} w={214} h={58} name="pref-food" value={'{ food: "พิซซ่า" }'} {...env1} />
      <Envelope x={42} y={258} w={214} h={58} name="pref-drink" value={'{ drink: "กาแฟ" }'} {...env2} />
    </>
  );
}

export type CabinetStep = 'tree' | 'path' | 'ns' | 'key' | 'value' | 'write' | 'trace' | 'put' | 'search' | 'item' | 'mixed' | 'query';

export function StoreCabinet({ step }: { step: CabinetStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  if (step === 'tree') {
    return (
      <Svg label="ตู้กลาง ชั้น user-1 ชั้น memories ซอง pref-food กับ pref-drink">
        <CabinetBase>
          <Tree env1={{ lit: true }} env2={{ lit: true }} />
        </CabinetBase>
        <Panel
          title="ที่อยู่"
          lines={[
            { text: '1 ชั้น user-1', mono: true },
            { text: '2 ชั้น memories', mono: true },
            { text: '3 ซอง', mono: true },
            { text: 'pref-food', mono: true },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'path') {
    return (
      <Svg label="ไล่ที่อยู่ของซอง pref-food ตั้งแต่ชั้น user-1 ถึง value">
        <CabinetBase>
          <Tree folder1={{ lit: true }} folder2={{ lit: true }} env1={{ lit: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="ที่อยู่ของซอง"
          accent
          lines={[
            { text: 'namespace' },
            { text: '["user-1",', mono: true, fill: roleColour('secondary') },
            { text: '"memories"]', mono: true, fill: roleColour('secondary') },
            { text: 'key' },
            { text: 'pref-food', mono: true, fill: accent },
            { text: 'value' },
            { text: '{ food:', mono: true },
            { text: "'พิซซ่า' }", mono: true },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'ns') {
    return (
      <Svg label="namespace คือ path ของชั้น user-1 แล้ว memories">
        <CabinetBase>
          <Tree folder1={{ lit: true }} folder2={{ lit: true }} env1={{ dim: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="namespace"
          accent
          lines={[
            { text: 'path ของชั้น' },
            { text: '["user-1",', mono: true },
            { text: '"memories"]', mono: true },
            { text: 'ยาวเท่าไรก็ได้', size: 15 },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'key') {
    return (
      <Svg label="key คือป้ายซอง pref-food">
        <CabinetBase>
          <Tree env1={{ lit: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="key"
          accent
          lines={[
            { text: 'ป้ายซอง' },
            { text: 'pref-food', mono: true },
            { text: 'ไม่ซ้ำในชั้นเดียว', size: 15 },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'value') {
    return (
      <Svg label="value คือของในซอง pref-food">
        <CabinetBase>
          <Tree env1={{ valueLit: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="value"
          accent
          lines={[
            { text: 'ของในซอง' },
            { text: '{ food:', mono: true },
            { text: "'พิซซ่า' }", mono: true },
            { text: 'JSON อะไรก็ได้', size: 15 },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'write') {
    return (
      <Svg label="put วางซองเข้าชั้นของตู้กลาง">
        <CabinetBase>
          <Tree env1={{ lit: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="put"
          accent
          lines={[
            { text: 'วางซอง' },
            { text: 'เข้าชั้น', size: 16 },
            { text: 'ไม่มีอะไรพิมพ์', size: 15 },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'trace') {
    return (
      <Svg label="ซองหนึ่งใบเข้า put แล้วออกมาเป็น item ทาง search">
        <CabinetBase>
          <Tree env1={{ lit: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="item"
          lines={[
            { text: '1 put' },
            { text: '2 search' },
            { text: '3 item', fill: accent },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'put') {
    return (
      <Svg label="put key เดิมทับซองเดิม">
        <CabinetBase>
          <Tree env1={{ lit: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="put"
          accent
          lines={[
            { text: 'key เดิม' },
            { text: '= ทับซองเดิม', size: 16 },
            { text: 'ไม่เพิ่มซอง', size: 15 },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'search') {
    return (
      <Svg label="search เปิดดูทั้งชั้น คืนรายการซอง">
        <CabinetBase>
          <Tree env1={{ lit: true }} env2={{ lit: true }} />
        </CabinetBase>
        <Panel
          title="search"
          accent
          lines={[
            { text: 'คืน array' },
            { text: '2 ซอง', size: 16 },
            { text: 'limit 10', mono: true },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'item') {
    return (
      <Svg label="item มี value key namespace createdAt updatedAt score">
        <CabinetBase>
          <Tree env1={{ lit: true }} env2={{ dim: true }} />
        </CabinetBase>
        <Panel
          title="item"
          lines={[
            { text: 'value' },
            { text: '{ food: … }', mono: true, size: 15 },
            { text: 'key' },
            { text: 'pref-food', mono: true },
            { text: 'namespace [2]', size: 15 },
            { text: 'createdAt …', size: 15 },
            { text: 'updatedAt …', size: 15 },
            { text: 'score undefined', size: 15 },
          ]}
        />
      </Svg>
    );
  }

  if (step === 'mixed') {
    return (
      <Svg label="ทุกคนใช้ชั้น memories เดียวกัน ซองของสองคนปนกัน">
        <CabinetBase>
          <Folder x={30} y={74} w={150} h={44} label="memories" danger />
          <SketchLine seedKey="sc/mixed-shelf" x1={24} y1={136} x2={260} y2={136} stroke={MUTED} strokeWidth={1.2} />
          <Envelope x={42} y={150} w={214} h={58} name="user-1" value={'{ food: "พิซซ่า" }'} danger />
          <Envelope x={42} y={220} w={214} h={58} name="user-2" value={'{ food: "ซูชิ" }'} danger />
        </CabinetBase>
        <Panel
          title="ผิด"
          danger
          lines={[
            { text: 'ทุกคน' },
            { text: 'ชั้นเดียว' },
            { text: 'ของปนกัน', fill: danger },
          ]}
        />
      </Svg>
    );
  }

  // step === 'query'
  return (
    <Svg label="query บน store ที่ไม่มี index ถูกเมิน คืนทุกซอง">
      <CabinetBase>
        <Tree env1={{ danger: true }} env2={{ danger: true }} />
      </CabinetBase>
      <SketchEllipse seedKey="sc/mag" cx={232} cy={92} w={26} h={26} stroke={danger} strokeWidth={2.4} />
      <SketchLine seedKey="sc/mag-handle" x1={242} y1={102} x2={252} y2={112} stroke={danger} strokeWidth={2.4} />
      <SketchLine seedKey="sc/mag-x1" x1={226} y1={86} x2={238} y2={98} stroke={danger} strokeWidth={2.2} />
      <SketchLine seedKey="sc/mag-x2" x1={238} y1={86} x2={226} y2={98} stroke={danger} strokeWidth={2.2} />
      <Panel
        title="ผิด"
        danger
        lines={[
          { text: 'query' },
          { text: 'ถูกเมิน', fill: danger },
          { text: 'ได้ทุกซอง', fill: danger },
        ]}
      />
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The parts intro: three pieces, stacked                              */
/* ------------------------------------------------------------------ */

export function PartsMap({ steps }: { steps: string[] }) {
  const accent = roleColour('accent');
  return (
    <Svg label={steps.join(' → ')}>
      {steps.map((step, index) => {
        const y = 24 + index * 100;
        return (
          <g key={step}>
            <SketchRect seedKey={`pm/box/${index}`} x={36} y={y} w={408} h={64} rounded stroke={index === 0 ? accent : INK} strokeWidth={index === 0 ? 2.4 : 1.7} fill={index === 0 ? accent : undefined} fillOpacity={index === 0 ? 0.07 : undefined} />
            <T x={240} y={y + 32} size={17} weight={index === 0 ? 700 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`pm/arrow/${index}`} x1={240} y1={y + 64} x2={240} y2={y + 98} stroke={MUTED} strokeWidth={1.5} head={7} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
