// Part 82's drawings: where the error slip is written (ToolCatch) and the line of backup kitchens (FallbackLadder).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

// ---------------------------------------------------------------------------------------------
// ToolCatch: the kitchen writes a requisition, the gate (toolErrorMiddleware) sits on the way to
// the storeroom, and the tool walks back with a slip (ToolMessage). The default slip carries the
// raw error; the gate lets us choose the words; without a return there is no slip at all.
// Steps: path (the round trip), default (raw error on the slip), catch (the gate decides the
// words), filter (the tools option watches one card).

export type ToolCatchStep = 'path' | 'default' | 'catch' | 'filter';
export type ToolCatchMark = 'onError' | 'slip' | 'filter' | 'toolMessage' | 'raw';

const CHEF = { x: 14, y: 16, w: 112, h: 70 };
const SLIP = { x: 164, y: 16, w: 96, h: 70 };
const GATE = { x: 296, y: 8, w: 150, h: 86 };
const ROOM = { x: 296, y: 196, w: 150, h: 70 };
const BACK = { x: 120, y: 196, w: 152, h: 70 };

export function ToolCatch({
  step,
  highlight,
  danger = false,
  missing = false,
  slipText = 'Error: upstream 503',
}: {
  step: ToolCatchStep;
  highlight?: ToolCatchMark;
  /** The watchout state: the gate (or the slip) in the danger colour. */
  danger?: boolean;
  /** onError returned nothing: no slip comes back and the error leaves invoke. */
  missing?: boolean;
  /** The text the raw slip carries, for the leak slide. */
  slipText?: string;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const gateBad = danger && (highlight === 'onError' || missing);
  const slipBad = danger && (highlight === 'raw' || missing);
  const gateStroke = gateBad ? dangerColour : highlight === 'onError' || highlight === 'filter' ? accent : INK;
  const slipStroke = highlight === 'slip' ? accent : INK;
  const backStroke = missing ? dangerColour : highlight === 'toolMessage' ? accent : slipBad ? dangerColour : INK;

  const note = (() => {
    if (missing) return null;
    if (step === 'default') return { text: slipText, fill: dangerColour };
    if (step === 'catch' && highlight === 'toolMessage') return { text: 'ข้อความที่เราคืน', fill: accent };
    return null;
  })();

  return (
    <Svg
      w={460}
      h={330}
      label={`ครัวเขียนใบเบิก ด่านเลือกข้อความบนใบส่งของ ${missing ? 'ไม่คืนค่าจึงไม่มีใบส่งของ' : step === 'filter' ? 'ด่านดูเฉพาะบัตรที่ระบุ' : step === 'default' ? 'ใบส่งของมี error ดิบ' : 'ใบส่งของกลับเข้าครัว'}`}
    >
      {/* the kitchen */}
      <SketchRect seedKey="tc/chef" x={CHEF.x} y={CHEF.y} w={CHEF.w} h={CHEF.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 26} size={18} weight={700}>
        ครัว
      </T>
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 52} fill={MUTED}>
        โมเดล
      </T>
      <SketchArrow seedKey="tc/chef-slip" x1={CHEF.x + CHEF.w + 2} y1={CHEF.y + 35} x2={SLIP.x - 3} y2={CHEF.y + 35} stroke={INK} strokeWidth={1.6} />

      {/* the requisition */}
      <SketchRect
        seedKey="tc/slip"
        x={SLIP.x}
        y={SLIP.y}
        w={SLIP.w}
        h={SLIP.h}
        rounded
        stroke={slipStroke}
        strokeWidth={highlight === 'slip' ? 2.8 : 1.6}
        fill={highlight === 'slip' ? accent : undefined}
      />
      <T x={SLIP.x + SLIP.w / 2} y={SLIP.y + 26} size={18} weight={700}>
        ใบเบิก
      </T>
      <T x={SLIP.x + SLIP.w / 2} y={SLIP.y + 52} mono fill={MUTED}>
        tool
      </T>
      <SketchArrow seedKey="tc/slip-gate" x1={SLIP.x + SLIP.w + 2} y1={CHEF.y + 35} x2={GATE.x - 3} y2={CHEF.y + 35} stroke={INK} strokeWidth={1.6} />

      {/* the gate */}
      <SketchRect
        seedKey="tc/gate"
        x={GATE.x}
        y={GATE.y}
        w={GATE.w}
        h={GATE.h}
        rounded
        stroke={gateStroke}
        strokeWidth={gateStroke === INK ? 1.8 : 2.8}
        fill={gateStroke === accent ? accent : undefined}
        dashed={missing}
      />
      <T x={GATE.x + GATE.w / 2} y={GATE.y + 30} size={18} weight={700} fill={gateBad ? dangerColour : INK}>
        ด่าน
      </T>
      <T x={GATE.x + GATE.w / 2} y={GATE.y + 58} mono size={16} fill={highlight === 'onError' ? accent : INK} weight={highlight === 'onError' ? 600 : undefined}>
        onError
      </T>

      {/* the tools option: a tag under the gate */}
      {step === 'filter' ? (
        <>
          <SketchLine seedKey="tc/tag-line" x1={GATE.x + GATE.w / 2} y1={GATE.y + GATE.h + 1} x2={388} y2={102} stroke={accent} strokeWidth={1.8} />
          <SketchRect seedKey="tc/tag" x={336} y={102} w={104} h={38} rounded dashed stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={388} y={121} mono fill={INK} weight={600}>
            tools
          </T>
        </>
      ) : null}

      {/* the storeroom: the tool runs here */}
      <SketchArrow seedKey="tc/gate-room" x1={320} y1={GATE.y + GATE.h + 1} x2={320} y2={ROOM.y - 3} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="tc/room" x={ROOM.x} y={ROOM.y} w={ROOM.w} h={ROOM.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={ROOM.x + ROOM.w / 2} y={ROOM.y + 26} size={18} weight={700}>
        ห้องเก็บของ
      </T>
      <T x={ROOM.x + ROOM.w / 2} y={ROOM.y + 52} mono fill={MUTED}>
        tool
      </T>

      {/* the slip that comes back */}
      <SketchArrow seedKey="tc/room-back" x1={ROOM.x - 3} y1={ROOM.y + 35} x2={BACK.x + BACK.w + 2} y2={ROOM.y + 35} stroke={INK} strokeWidth={1.6} />
      <SketchRect
        seedKey="tc/back"
        x={BACK.x}
        y={BACK.y}
        w={BACK.w}
        h={BACK.h}
        rounded
        stroke={backStroke}
        strokeWidth={backStroke === INK ? 1.8 : 2.8}
        fill={highlight === 'toolMessage' ? accent : undefined}
        dashed={missing}
      />
      <T x={BACK.x + BACK.w / 2} y={BACK.y + 26} size={18} weight={700} fill={missing ? MUTED : INK}>
        ใบส่งของ
      </T>
      <T x={BACK.x + BACK.w / 2} y={BACK.y + 52} mono fill={missing ? MUTED : INK}>
        {missing ? '—' : 'status: error'}
      </T>
      {note ? (
        <T x={BACK.x + BACK.w / 2} y={292} mono size={16} fill={note.fill} weight={600}>
          {note.text}
        </T>
      ) : null}

      {/* the walk back to the kitchen */}
      {missing ? null : (
        <>
          <SketchPath seedKey="tc/back-chef" d={`M${BACK.x},${BACK.y + 35} L66,${BACK.y + 35} L66,${CHEF.y + CHEF.h + 20}`} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="tc/back-chef-head" x1={66} y1={CHEF.y + CHEF.h + 26} x2={66} y2={CHEF.y + CHEF.h + 2} stroke={INK} strokeWidth={1.6} />
        </>
      )}
      {missing ? (
        <T x={196} y={292} size={16} fill={dangerColour} weight={600}>
          ไม่มีใบส่งของ — error ออกมาที่ invoke
        </T>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// FallbackLadder: the primary kitchen fails, the order slip walks down the list of backup
// kitchens in order, and when the list runs out the error is thrown.
// Steps: primary (only the first kitchen), ladder (the named backups), exhausted (all fail, exit).

export type LadderStep = 'primary' | 'ladder' | 'exhausted';
export type LadderMark = 'primary' | 'queue' | 'exit' | 'backup';

const PRIME = { x: 16, y: 16, w: 196, h: 66 };
const BACK1 = { x: 16, y: 120, w: 196, h: 60 };
const BACK2 = { x: 16, y: 214, w: 196, h: 60 };
const ORDER = { x: 262, y: 16, w: 184, h: 66 };
const EXIT = { x: 262, y: 214, w: 184, h: 60 };

export function FallbackLadder({
  step,
  highlight,
  danger = false,
}: {
  step: LadderStep;
  highlight?: LadderMark;
  /** The watchout state: the backup list in the danger colour. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const ok = roleColour('success');
  const ladder = step !== 'primary';
  const exhausted = step === 'exhausted';
  const backupDanger = danger && highlight === 'backup';
  const backupStroke = backupDanger ? dangerColour : highlight === 'queue' ? accent : INK;
  const backupWidth = highlight === 'queue' || backupDanger ? 2.8 : 1.8;

  return (
    <Svg
      w={460}
      h={330}
      label={`ครัวหลักเรียกไม่ได้ ใบสั่งเดินไปครัวสำรองตามรายชื่อ ${exhausted ? 'หมดรายชื่อแล้วโยน error' : ladder ? 'ครัวสำรองตัวแรกที่ตอบได้' : 'ไม่มีคำตอบ'}`}
    >
      {/* the primary kitchen */}
      <SketchRect
        seedKey="fl/prime"
        x={PRIME.x}
        y={PRIME.y}
        w={PRIME.w}
        h={PRIME.h}
        rounded
        stroke={highlight === 'primary' ? accent : INK}
        strokeWidth={highlight === 'primary' ? 2.8 : 1.8}
        fill={highlight === 'primary' ? accent : undefined}
      />
      <T x={PRIME.x + PRIME.w / 2} y={PRIME.y + 24} size={18} weight={700}>
        ครัวหลัก
      </T>
      <T x={PRIME.x + PRIME.w / 2} y={PRIME.y + 50} fill={MUTED}>
        model ใน createAgent
      </T>

      {/* the order slip */}
      <SketchArrow seedKey="fl/order-prime" x1={ORDER.x - 3} y1={ORDER.y + 33} x2={PRIME.x + PRIME.w + 2} y2={ORDER.y + 33} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="fl/order" x={ORDER.x} y={ORDER.y} w={ORDER.w} h={ORDER.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={ORDER.x + ORDER.w / 2} y={ORDER.y + 24} size={18} weight={700}>
        ใบสั่ง
      </T>
      <T x={ORDER.x + ORDER.w / 2} y={ORDER.y + 50} fill={MUTED}>
        ใบเดิม
      </T>

      {/* the named backups */}
      {ladder ? (
        <>
          <SketchArrow seedKey="fl/prime-back1" x1={100} y1={PRIME.y + PRIME.h + 2} x2={100} y2={BACK1.y - 3} stroke={INK} strokeWidth={1.6} />
          <SketchRect seedKey="fl/back1" x={BACK1.x} y={BACK1.y} w={BACK1.w} h={BACK1.h} rounded stroke={backupStroke} strokeWidth={backupWidth} />
          <T x={BACK1.x + BACK1.w / 2} y={BACK1.y + 22} size={18} weight={700} fill={backupDanger ? dangerColour : INK}>
            ครัวสำรอง 1
          </T>
          <T x={BACK1.x + BACK1.w / 2} y={BACK1.y + 46} fill={backupDanger ? dangerColour : MUTED}>
            {backupDanger ? 'คนละโมเดล' : 'llm'}
          </T>
          <SketchArrow seedKey="fl/back1-back2" x1={100} y1={BACK1.y + BACK1.h + 2} x2={100} y2={BACK2.y - 3} stroke={INK} strokeWidth={1.6} />
          <SketchRect seedKey="fl/back2" x={BACK2.x} y={BACK2.y} w={BACK2.w} h={BACK2.h} rounded stroke={backupStroke} strokeWidth={backupWidth} />
          <T x={BACK2.x + BACK2.w / 2} y={BACK2.y + 22} size={18} weight={700} fill={backupDanger ? dangerColour : INK}>
            ครัวสำรอง 2
          </T>
          <T x={BACK2.x + BACK2.w / 2} y={BACK2.y + 46} fill={backupDanger ? dangerColour : MUTED}>
            {backupDanger ? 'คนละโมเดล' : '…'}
          </T>
        </>
      ) : null}

      {/* the exit */}
      {exhausted ? (
        <>
          <SketchArrow seedKey="fl/back2-exit" x1={BACK2.x + BACK2.w + 2} y1={EXIT.y + 30} x2={EXIT.x - 3} y2={EXIT.y + 30} stroke={highlight === 'exit' ? accent : INK} strokeWidth={highlight === 'exit' ? 2.4 : 1.6} />
          <SketchRect
            seedKey="fl/exit"
            x={EXIT.x}
            y={EXIT.y}
            w={EXIT.w}
            h={EXIT.h}
            rounded
            stroke={highlight === 'exit' ? accent : dangerColour}
            strokeWidth={highlight === 'exit' ? 2.8 : 1.8}
            fill={highlight === 'exit' ? accent : undefined}
          />
          <T x={EXIT.x + EXIT.w / 2} y={EXIT.y + 22} size={18} weight={700} fill={dangerColour}>
            โยน error
          </T>
          <T x={EXIT.x + EXIT.w / 2} y={EXIT.y + 46} fill={MUTED}>
            ไม่มีครัวไหนรับ
          </T>
        </>
      ) : null}

      {/* the marks */}
      <T x={228} y={PRIME.y + 33} size={24} weight={700} fill={dangerColour}>
        ✗
      </T>
      {ladder ? (
        <T x={228} y={BACK1.y + 30} size={24} weight={700} fill={exhausted ? dangerColour : ok}>
          {exhausted ? '✗' : '✓'}
        </T>
      ) : null}
      {exhausted ? (
        <T x={228} y={BACK2.y + 30} size={24} weight={700} fill={dangerColour}>
          ✗
        </T>
      ) : null}
    </Svg>
  );
}

/** Steps stacked top to bottom: a row of four is too small on a phone. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`p82st/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`p82st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}
