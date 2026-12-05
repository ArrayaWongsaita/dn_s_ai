// Part 68's drawings: the pass between our code and the kitchen (PII), the four
// stamps of strategy, the detector's five chips, and the history the gate cannot see.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#6b6b6b';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

type Lane = 'input' | 'output' | 'tool';
export type PiiPassMark = 'gate' | 'input' | 'output' | 'tool' | 'paths' | 'fields';

/**
 * The pass: three lanes cross one checkpoint. Top = the slip going in, middle =
 * the answer coming back, bottom = a tool result. `leak` has no checkpoint;
 * `danger` shows the lane that still gets through.
 */
export function PiiPass({ step, highlight, danger }: { step: 'leak' | 'gate' | 'input' | 'output' | 'tool'; highlight?: PiiPassMark; danger?: Lane }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const ok = roleColour('success');
  const gate = step !== 'leak';
  const laneColour = (lane: Lane) => {
    if (danger === lane) return dangerC;
    if (danger === 'input' && lane === 'output') return ok;
    if (step === lane) return accent;
    if (step === 'leak') return dangerC;
    if (step === 'gate' && highlight === lane) return accent;
    if (highlight === lane) return accent;
    return INK;
  };
  const cardText = (lane: Lane, side: 'raw' | 'seen') => {
    if (step === 'leak') return 'somchai@…';
    if (danger === lane) return side === 'seen' ? 'somchai@…' : 'somchai@…';
    return side === 'seen' ? '[REDACTED]' : 'somchai@…';
  };
  const seenColour = (lane: Lane, side: 'raw' | 'seen') => {
    if (danger === lane && side === 'seen') return dangerC;
    if (danger === 'input' && lane === 'output' && side === 'seen') return ok;
    if (step === lane && side === 'seen') return accent;
    if (step === 'leak') return dangerC;
    return INK;
  };

  const dimLane = (lane: Lane) => {
    if (step === 'leak' || step === 'gate' || highlight === 'paths' || highlight === 'fields') return false;
    if (danger === 'input' || danger === 'output') return lane === 'tool';
    return step !== lane;
  };

  const card = (x: number, y: number, label: string, value: string, colour: string, muted = false, pii = false) => {
    const lit = highlight === 'fields' && pii ? accent : colour;
    return (
      <g>
        <SketchRect seedKey={`pp/${label}/${x}/${y}`} x={x} y={y} w={150} h={56} rounded stroke={muted ? MUTED : lit} strokeWidth={lit === INK ? 1.5 : 2.6} fill={lit === INK ? undefined : lit} fillOpacity={0.08} />
        <T x={x + 10} y={y + 16} anchor="start" size={16} fill={muted ? MUTED : INK}>
          {label}
        </T>
        <T x={x + 10} y={y + 42} anchor="start" size={16} mono fill={muted ? MUTED : lit}>
          {value}
        </T>
      </g>
    );
  };

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ใบสั่งสามทางผ่านด่าน: ขาเข้า ขาออก และผลจาก tool" fontFamily="var(--rs-font)">
      {/* the checkpoint */}
      {gate ? (
        <g>
          <SketchRect seedKey="pp/gate-sign" x={196} y={8} w={68} h={26} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.16} />
          <T x={230} y={21} size={16} fill={accent} weight={700}>
            ด่าน
          </T>
          <SketchLine seedKey="pp/gate-line" x1={230} y1={36} x2={230} y2={292} stroke={accent} strokeWidth={2.2} dashed />
          <SketchRect seedKey="pp/stamp" x={206} y={150} w={48} h={30} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.18} />
          <T x={230} y={165} size={16} fill={accent} weight={700}>
            {highlight === 'gate' ? '✓' : 'ทับ'}
          </T>
        </g>
      ) : (
        <g>
          <SketchRect seedKey="pp/no-gate" x={178} y={8} w={104} h={26} rounded stroke={dangerC} strokeWidth={2.2} fill={dangerC} fillOpacity={0.12} dashed />
          <T x={230} y={21} size={16} fill={dangerC} weight={700}>
            ไม่มีด่าน
          </T>
          <SketchLine seedKey="pp/no-line" x1={230} y1={36} x2={230} y2={292} stroke={dangerC} strokeWidth={2} dashed />
        </g>
      )}

      {/* top lane: the slip goes in */}
      <g opacity={dimLane('input') ? 0.35 : 1}>
        {card(18, 64, 'ใบสั่ง', cardText('input', 'raw'), laneColour('input'), false, true)}
        {card(292, 64, 'ครัวเห็น', cardText('input', 'seen'), seenColour('input', 'seen'), false)}
        <SketchArrow seedKey="pp/in" x1={168} y1={92} x2={292} y2={92} stroke={laneColour('input')} strokeWidth={step === 'input' || danger === 'input' ? 2.6 : 1.8} />
        {highlight === 'paths' ? (
          <g>
            <SketchEllipse seedKey="pp/num/1" cx={184} cy={52} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.18} />
            <T x={184} y={52} size={16} fill={accent} weight={700}>1</T>
          </g>
        ) : null}
      </g>

      {/* middle lane: the answer comes back */}
      <g opacity={dimLane('output') ? 0.35 : 1}>
        {card(292, 136, 'คำตอบ', cardText('output', 'raw'), danger === 'input' ? INK : laneColour('output'), false, true)}
        {card(18, 136, 'ถึงผู้ใช้', cardText('output', 'seen'), seenColour('output', 'seen'), false)}
        <SketchArrow seedKey="pp/out" x1={292} y1={164} x2={168} y2={164} stroke={laneColour('output')} strokeWidth={step === 'output' || danger === 'output' ? 2.6 : 1.8} />
        {highlight === 'paths' ? (
          <g>
            <SketchEllipse seedKey="pp/num/2" cx={184} cy={124} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.18} />
            <T x={184} y={124} size={16} fill={accent} weight={700}>2</T>
          </g>
        ) : null}
      </g>

      {/* bottom lane: a tool result */}
      <g opacity={dimLane('tool') ? 0.35 : 1}>
        {card(292, 208, 'ผลจาก tool', cardText('tool', 'raw'), laneColour('tool'), false, true)}
        {card(18, 208, 'เข้า state', cardText('tool', 'seen'), seenColour('tool', 'seen'), false)}
        <SketchArrow seedKey="pp/tool" x1={292} y1={236} x2={168} y2={236} stroke={laneColour('tool')} strokeWidth={step === 'tool' || danger === 'tool' ? 2.6 : 1.8} />
        {highlight === 'paths' ? (
          <g>
            <SketchEllipse seedKey="pp/num/3" cx={184} cy={196} w={24} h={24} stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.18} />
            <T x={184} y={196} size={16} fill={accent} weight={700}>3</T>
          </g>
        ) : null}
      </g>

      {highlight === 'fields' ? (
        <g>
          <SketchRect seedKey="pp/pii-tag" x={18} y={38} w={56} h={22} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.16} />
          <T x={46} y={49} size={16} fill={accent} weight={700}>PII</T>
        </g>
      ) : null}

      {step === 'leak' && !danger ? (
        <T x={230} y={306} size={16} fill={dangerC} weight={700}>ค่าจริงออกไปทั้งสามทาง</T>
      ) : null}
      {danger === 'input' ? (
        <T x={230} y={306} size={16} fill={dangerC} weight={700}>ขาเข้ายังไม่ถูกปิด</T>
      ) : null}
      {danger === 'output' ? (
        <T x={230} y={306} size={16} fill={dangerC} weight={700}>คำตอบยังไม่ถูกปิด</T>
      ) : null}
      {(step === 'gate' || step === 'input') && !danger ? (
        <T x={230} y={306} size={16} fill={highlight === 'gate' ? accent : ok} weight={700}>
          {highlight === 'gate' ? 'ตรวจก่อนสร้าง request' : 'ครัวเห็นแค่ค่าที่ถูกทับ'}
        </T>
      ) : null}
    </svg>
  );
}

/** The history stack: only the last HumanMessage reaches the gate; old slips and the system note do not. */
export function PiiLimit() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ด่านสแกนเฉพาะใบสุดท้าย ประวัติเก่าและ system prompt อยู่นอกด่าน" fontFamily="var(--rs-font)">
      <SketchRect seedKey="pl/sys" x={18} y={12} w={190} h={34} rounded stroke={danger} strokeWidth={2} fill={danger} fillOpacity={0.1} dashed />
      <T x={28} y={29} anchor="start" size={16} mono fill={danger}>system prompt</T>
      <T x={218} y={29} anchor="start" size={16} fill={danger}>ไม่ถูกสแกน</T>

      <SketchRect seedKey="pl/old-box" x={10} y={62} w={190} h={122} rounded stroke={danger} strokeWidth={2} fill={danger} fillOpacity={0.06} dashed />
      <T x={105} y={80} size={16} fill={danger} weight={700}>ประวัติเก่า</T>
      <SketchRect seedKey="pl/old1" x={24} y={92} w={162} h={38} rounded stroke={danger} strokeWidth={1.8} />
      <T x={34} y={111} anchor="start" size={16} mono fill={danger}>somsri@…</T>
      <SketchRect seedKey="pl/old2" x={24} y={138} w={162} h={38} rounded stroke={danger} strokeWidth={1.8} />
      <T x={34} y={157} anchor="start" size={16} mono fill={danger}>somchai@…</T>

      <SketchRect seedKey="pl/new" x={24} y={210} w={162} h={48} rounded stroke={accent} strokeWidth={2.4} fill={accent} fillOpacity={0.1} />
      <T x={34} y={226} anchor="start" size={16} fill={accent}>ใบล่าสุด</T>
      <T x={34} y={246} anchor="start" size={16} mono>somchai@…</T>

      <SketchRect seedKey="pl/gate-sign" x={238} y={188} w={64} h={26} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.16} />
      <T x={270} y={201} size={16} fill={accent} weight={700}>ด่าน</T>
      <SketchLine seedKey="pl/gate-line" x1={270} y1={214} x2={270} y2={292} stroke={accent} strokeWidth={2.2} dashed />
      <SketchArrow seedKey="pl/to-gate" x1={186} y1={234} x2={270} y2={234} stroke={accent} strokeWidth={2.4} />
      <SketchArrow seedKey="pl/from-gate" x1={270} y1={234} x2={330} y2={234} stroke={accent} strokeWidth={2.4} />

      <SketchRect seedKey="pl/kitchen" x={334} y={206} w={110} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={389} y={222} size={16}>ครัว</T>
      <T x={389} y={246} size={16} mono fill={accent}>[REDACTED]</T>

      <T x={230} y={310} size={16} fill={danger} weight={700}>เฉพาะใบสุดท้ายที่ผ่านด่าน</T>
    </svg>
  );
}

export type StampStep = 'redact' | 'mask' | 'hash' | 'block';

/** One email, four stamps: the result string under each strategy. */
export function StampDesk({ step, all = false }: { step: StampStep; all?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rows: { id: StampStep; label: string; value: string }[] = [
    { id: 'redact', label: 'redact', value: '[REDACTED_EMAIL]' },
    { id: 'mask', label: 'mask', value: 's***@example.com' },
    { id: 'hash', label: 'hash', value: '<email_hash:39bc8cc0>' },
    { id: 'block', label: 'block', value: '✗ PIIDetectionError' },
  ];
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="อีเมลเดียวกับตราประทับสี่แบบ redact mask hash block" fontFamily="var(--rs-font)">
      <SketchRect seedKey="sd/email" x={40} y={12} w={380} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={52} y={30} anchor="start" size={16} fill={MUTED}>อีเมล</T>
      <T x={230} y={50} size={18} mono>somchai@example.com</T>

      {rows.map((row, index) => {
        const y = 88 + index * 56;
        const lit = !all && step === row.id;
        const colour = all ? INK : row.id === 'block' && lit ? danger : lit ? accent : INK;
        return (
          <g key={row.id} opacity={all || lit ? 1 : 0.5}>
            <SketchRect seedKey={`sd/label/${row.id}`} x={40} y={y} w={90} h={42} rounded stroke={colour} strokeWidth={lit ? 2.4 : 1.4} fill={lit ? colour : undefined} fillOpacity={0.1} />
            <T x={85} y={y + 21} size={16} mono fill={colour} weight={lit ? 700 : undefined}>{row.label}</T>
            <SketchRect seedKey={`sd/value/${row.id}`} x={140} y={y} w={280} h={42} rounded stroke={colour} strokeWidth={lit ? 2.4 : 1.4} fill={lit ? colour : undefined} fillOpacity={0.08} />
            <T x={154} y={y + 21} anchor="start" size={16} mono fill={colour}>{row.value}</T>
          </g>
        );
      })}
    </svg>
  );
}

export type ScanStep = 'types' | 'custom';

/** The detector's box: five built-in chips, an optional custom chip, and a card that slips past. */
export function ScanDesk({ step, highlight, danger = false }: { step: ScanStep; highlight?: 'checks' | 'email'; danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const ok = roleColour('success');
  const chips = ['email', 'credit_card', 'ip', 'mac_address', 'url'];
  const custom = step === 'custom';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ด่านตรวจห้าชนิด email credit_card ip mac_address url และช่อง custom" fontFamily="var(--rs-font)">
      <SketchRect seedKey="sc/box" x={120} y={30} w={230} h={custom ? 270 : 250} rounded stroke={INK} strokeWidth={1.8} />
      <T x={235} y={18} size={16} weight={700}>ด่าน</T>

      {chips.map((chip, index) => {
        const lit = (highlight === 'checks' && (chip === 'credit_card' || chip === 'ip' || chip === 'url')) || (highlight === 'email' && chip === 'email');
        const colour = lit ? accent : INK;
        return (
          <g key={chip}>
            <SketchRect seedKey={`sc/chip/${chip}`} x={136} y={48 + index * 38} w={198} h={28} rounded stroke={colour} strokeWidth={lit ? 2.2 : 1.3} fill={lit ? accent : undefined} fillOpacity={0.1} />
            <T x={146} y={62 + index * 38} anchor="start" size={16} mono fill={colour}>{chip}</T>
          </g>
        );
      })}

      {custom ? (
        <g>
          <SketchRect seedKey="sc/phone" x={136} y={238} w={198} h={28} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.1} dashed />
          <T x={146} y={252} anchor="start" size={16} mono fill={accent}>phone</T>
          <T x={235} y={284} size={16} mono fill={accent}>0[0-9]{'{9}'}</T>
        </g>
      ) : null}

      <SketchRect seedKey="sc/in" x={4} y={130} w={104} h={54} rounded stroke={highlight === 'email' ? accent : INK} strokeWidth={highlight === 'email' ? 2.2 : 1.5} />
      <T x={14} y={148} anchor="start" size={16} fill={MUTED}>ข้อความ</T>
      <T x={14} y={170} anchor="start" size={16} mono fill={highlight === 'email' ? accent : INK}>{danger ? '1234…' : custom ? '08x-…' : 'somchai@…'}</T>
      <SketchArrow seedKey="sc/arrow-in" x1={108} y1={157} x2={120} y2={157} stroke={highlight === 'email' ? accent : INK} strokeWidth={highlight === 'email' ? 2.2 : 1.8} />

      <SketchRect seedKey="sc/out" x={358} y={130} w={94} h={54} rounded stroke={danger ? dangerC : ok} strokeWidth={2} />
      <T x={405} y={148} size={16} fill={danger ? dangerC : ok}>{danger ? 'ไม่ถูกจับ' : 'ผ่าน'}</T>
      <T x={405} y={170} size={16} mono fill={danger ? dangerC : ok}>{danger ? '1234…' : '✓'}</T>
      <SketchArrow seedKey="sc/arrow-out" x1={350} y1={157} x2={358} y2={157} stroke={danger ? dangerC : ok} strokeWidth={1.8} dashed={danger} />

      {danger ? (
        <g>
          <T x={235} y={310} size={16} fill={dangerC} weight={700}>16 หลักไม่เท่ากับบัตรจริง</T>
        </g>
      ) : null}
    </svg>
  );
}

/** Steps stacked top to bottom (long English names stay readable on a phone). */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 22;
  const H = 16 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 8 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`p68st/${index}`} x={20} y={y} w={W - 40} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={16} mono={step.includes('applyTo')} weight={lit ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`p68st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
