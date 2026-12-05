// Part 39's drawing: one order folder, a dispatch gate that hands out one slip per item,
// the same station called once per slip, and one results channel that has to merge them.
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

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

export type SendDeskStep = 'rounds' | 'folder' | 'dispatch' | 'station' | 'merge' | 'done';
export type SendDeskMark =
  | 'folder'
  | 'gate'
  | 'ticket'
  | 'note'
  | 'slot'
  | 'list'
  | 'order'
  | 'slot-danger'
  | 'both'
  | 'ticket-blank';

const FX = 40;
const FY = 10;
const FW = 380;
const FH = 56;

const GX = 112;
const GY = 84;
const GW = 236;
const GH = 52;

const SY = 158;
const SH = 62;
const STATIONS = [
  { x: 24, cx: 86, topic: 'แมว' },
  { x: 168, cx: 230, topic: 'สุนัข' },
  { x: 312, cx: 374, topic: 'นก' },
];

const RY = 240;
const RH = 92;

const TOPICS = 'topics: [แมว, สุนัข, นก]';
const THREE = "'ประมวลผล แมว' … 'ประมวลผล นก'";

export function SendDesk({ step, highlight }: { step: SendDeskStep; highlight?: SendDeskMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');

  const withGate = step === 'rounds' || step === 'dispatch' || step === 'station' || step === 'merge' || step === 'done';
  const threeSlips = step === 'dispatch' || step === 'station' || step === 'merge' || step === 'done';
  const slipsLit = highlight === 'ticket' || highlight === 'ticket-blank';
  const blank = highlight === 'ticket-blank';
  const folderLit = highlight === 'folder';
  const gateLit = highlight === 'gate' || highlight === 'both';
  const resultsLit = highlight === 'slot' || highlight === 'both';
  const listLit = highlight === 'list';
  const orderLit = highlight === 'order';
  const bad = highlight === 'slot-danger';

  const station = (cx: number, topic: string, lit: boolean, empty: boolean) => (
    <g key={cx}>
      <SketchRect
        seedKey={`sd/st/${cx}`}
        x={cx - 62}
        y={SY}
        w={124}
        h={SH}
        rounded
        stroke={empty ? danger : lit ? accent : INK}
        strokeWidth={empty ? 2.6 : lit ? 2.4 : 1.8}
      />
      <T x={cx} y={180} size={17} weight={700} fill={empty ? danger : INK}>
        worker
      </T>
      <T x={cx} y={206} size={16} mono fill={empty ? danger : lit ? accent : MUTED}>
        {topic}
      </T>
    </g>
  );

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 338"
      role="img"
      aria-label="แฟ้มออเดอร์ที่แจกใบงานให้สถานี worker ทีละชิ้น แล้วรวมผลลงช่อง results"
      fontFamily="var(--rs-font)"
    >
      {/* folder */}
      <SketchRect
        seedKey="sd/folder"
        x={FX}
        y={FY}
        w={FW}
        h={FH}
        rounded
        stroke={folderLit ? accent : INK}
        strokeWidth={folderLit ? 2.8 : 1.8}
      />
      <T x={FX + 14} y={28} anchor="start" size={17} weight={700} fill={folderLit ? accent : INK}>
        แฟ้มออเดอร์
      </T>
      <T x={FX + 14} y={53} anchor="start" size={16} mono fill={MUTED}>
        {TOPICS}
      </T>

      {/* dispatch gate: the conditional edge */}
      {withGate ? (
        <>
          <SketchRect
            seedKey="sd/gate"
            x={GX}
            y={GY}
            w={GW}
            h={GH}
            rounded
            stroke={gateLit ? accent : INK}
            strokeWidth={gateLit ? 2.6 : 1.8}
          />
          <T x={230} y={104} size={17} weight={700} fill={gateLit ? accent : INK}>
            ป้ายแจกงาน
          </T>
          <T x={230} y={128} size={16} mono fill={slipsLit || gateLit ? accent : MUTED}>
            {step === 'rounds' ? 'ทีละรอบ' : 'Send ×3'}
          </T>
          <SketchArrow seedKey="sd/f-to-g" x1={230} y1={FY + FH} x2={230} y2={GY - 2} stroke={MUTED} strokeWidth={1.6} head={6} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="sd/f-to-s" x1={230} y1={FY + FH} x2={230} y2={SY - 2} stroke={MUTED} strokeWidth={1.6} head={6} />
          <T x={242} y={116} anchor="start" size={16} fill={MUTED}>
            แฟ้มทั้งใบ
          </T>
        </>
      )}

      {/* the same station, once per slip */}
      {threeSlips ? (
        <>
          {STATIONS.map((s) => (
            <g key={s.cx}>
              {station(s.cx, blank ? 'undefined' : `topic: ${s.topic}`, highlight === 'note', blank)}
              <SketchArrow
                seedKey={`sd/g-to-${s.cx}`}
                x1={230}
                y1={GY + GH}
                x2={s.cx}
                y2={SY - 2}
                stroke={slipsLit || gateLit ? accent : MUTED}
                strokeWidth={slipsLit || gateLit ? 2.2 : 1.5}
                head={7}
              />
            </g>
          ))}
        </>
      ) : (
        station(230, step === 'folder' ? 'ทั้ง 3 ชิ้น' : 'ทั้งแฟ้ม', false, false)
      )}

      {/* the way back to the same station on the next round (Part 38) */}
      {step === 'rounds' ? (
        <>
          <SketchArrow seedKey="sd/loop" x1={296} y1={184} x2={346} y2={138} stroke={MUTED} strokeWidth={1.6} head={7} />
          <T x={402} y={162} size={16} fill={MUTED}>
            วนกลับ
          </T>
        </>
      ) : null}

      {/* one results channel */}
      <SketchRect
        seedKey="sd/results"
        x={FX}
        y={RY}
        w={FW}
        h={RH}
        rounded
        roughness={0.5}
        dashed={step === 'dispatch' || step === 'station'}
        stroke={bad ? danger : resultsLit || listLit || orderLit ? accent : INK}
        strokeWidth={bad ? 2.8 : resultsLit || listLit || orderLit ? 2.4 : 1.8}
      />
      <T x={FX + 14} y={262} anchor="start" size={16} weight={700} fill={bad ? danger : resultsLit ? accent : INK}>
        ช่อง results
      </T>

      {step === 'folder' || step === 'rounds' ? (
        <>
          <T x={FX + 14} y={284} anchor="start" size={16} mono fill={MUTED}>
            'ประมวลผล นก'
          </T>
          <T x={FX + 14} y={306} anchor="start" size={16} fill={MUTED}>
            ทุกรอบเขียนทับ
          </T>
        </>
      ) : null}

      {step === 'dispatch' || step === 'station' ? (
        <T x={FX + 14} y={288} anchor="start" size={16} fill={blank ? danger : MUTED}>
          {blank ? "'ประมวลผล undefined' × 3" : 'ยังไม่มีผล — รอทั้งสามใบ'}
        </T>
      ) : null}

      {step === 'merge' || step === 'done' ? (
        <>
          {[86, 230, 374].map((cx, index) => (
            <SketchArrow
              seedKey={`sd/s-to-r-${index}`}
              x1={cx}
              y1={SY + SH}
              x2={cx === 86 ? 200 : cx === 374 ? 260 : 230}
              y2={RY - 2}
              stroke={resultsLit ? accent : MUTED}
              strokeWidth={resultsLit ? 2 : 1.5}
              head={6}
            />
          ))}
          {bad ? null : (
            <T x={FX + 14} y={284} anchor="start" size={16} mono fill={listLit ? success : INK}>
              {THREE}
            </T>
          )}
          {bad ? null : (
            <T x={FX + 14} y={306} anchor="start" size={16} weight={orderLit ? 600 : undefined} fill={orderLit ? INK : listLit ? success : MUTED}>
              {orderLit ? 'ลำดับที่ได้ไม่คงที่' : 'รวมผลของทั้งสามใบ'}
            </T>
          )}
        </>
      ) : null}

      {bad ? (
        <>
          <T x={FX + 14} y={284} anchor="start" size={16} mono fill={MUTED}>
            'ประมวลผล แมว'
          </T>
          <T x={FX + 168} y={284} anchor="start" size={16} weight={600} fill={danger}>
            ✗ 2 ใบถูกปัดตก
          </T>
          <T x={FX + 14} y={306} anchor="start" size={16} fill={danger}>
            รับได้ค่าเดียวต่อรอบ
          </T>
        </>
      ) : null}


    </svg>
  );
}

/** Three or four steps stacked top to bottom: large enough to read on a phone. */
export function DeskFlow({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 340;
  const BOX = 44;
  const GAP = 22;
  const H = 16 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 8 + index * (BOX + GAP);
        const lit = index === (highlight ?? 0);
        return (
          <g key={index}>
            <SketchRect
              seedKey={`df/${index}`}
              x={26}
              y={y}
              w={W - 52}
              h={BOX}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
            />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={600} fill={lit ? accent : INK}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`df/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
