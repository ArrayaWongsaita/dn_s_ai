// Part 39's drawing: the order folder (state), the dispatch gate (conditional edge) that can hand out
// one Send slip per topic, the same worker station called once per slip, and the one results channel
// that every slip writes to. The step grows the picture (one station → three slips → three stations →
// merged results); the mark lights the thing the slide is about.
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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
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

export type SendDeskStep = 'rounds' | 'folder' | 'slips' | 'stations' | 'merge' | 'blank' | 'slot-danger';
export type SendDeskMark = 'folder' | 'gate' | 'ticket' | 'note' | 'slot' | 'list' | 'order' | 'both';

const FX = 30;
const FY = 12;
const FW = 400;
const FH = 58;

const GX = 120;
const GY = 86;
const GW = 220;
const GH = 58;

const SY = 172;
const SH = 62;
const STATIONS = [
  { cx: 83, topic: 'แมว' },
  { cx: 230, topic: 'สุนัข' },
  { cx: 377, topic: 'นก' },
];

const RY = 252;
const RH = 88;

const TOPICS = 'topics: ["แมว", "สุนัข", "นก"]';
const THREE = "'ประมวลผล แมว' … 'ประมวลผล นก'";

export function SendDesk({ step, highlight }: { step: SendDeskStep; highlight?: SendDeskMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');

  const oneStation = step === 'rounds' || step === 'folder';
  const threeStations = !oneStation;
  const loop = step === 'rounds';
  const waiting = step === 'slips' || step === 'stations';
  const blank = step === 'blank';
  const noReducer = step === 'slot-danger';

  const folderLit = highlight === 'folder';
  const gateLit = highlight === 'gate' || highlight === 'both';
  const ticketLit = highlight === 'ticket' || gateLit;
  const noteLit = highlight === 'note';
  const resultsLit = highlight === 'slot' || highlight === 'both';
  const listLit = highlight === 'list';
  const orderLit = highlight === 'order';

  const station = (cx: number, stateLine: string, lit: boolean, empty: boolean, mono = true, stateLit = false) => (
    <g key={cx}>
      <SketchRect
        seedKey={`sd/st/${cx}`}
        x={cx - 63}
        y={SY}
        w={126}
        h={SH}
        rounded
        stroke={empty ? danger : lit ? accent : INK}
        strokeWidth={empty ? 2.6 : lit ? 2.4 : 1.8}
        fill={lit ? accent : undefined}
      />
      <T x={cx} y={SY + 18} size={17} weight={700} fill={empty ? danger : INK}>
        worker
      </T>
      <T x={cx} y={SY + 46} size={16} mono={mono} fill={empty ? danger : lit || stateLit ? accent : MUTED}>
        {stateLine}
      </T>
    </g>
  );

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 352"
      role="img"
      aria-label="แฟ้มออเดอร์ที่ป้ายทางแยกแตกเป็น Send ใบละชิ้น ให้สถานี worker ทำงานทีละใบ แล้วรวมผลลงช่อง results"
      fontFamily="var(--rs-font)"
    >
      {/* the order folder */}
      <SketchRect
        seedKey="sd/folder"
        x={FX}
        y={FY}
        w={FW}
        h={FH}
        rounded
        stroke={folderLit ? accent : INK}
        strokeWidth={folderLit ? 2.8 : 1.8}
        fill={folderLit ? accent : undefined}
      />
      <T x={FX + 14} y={FY + 18} anchor="start" size={17} weight={700} fill={folderLit ? accent : INK}>
        แฟ้มออเดอร์
      </T>
      <T x={FX + 14} y={FY + 46} anchor="start" size={16} mono fill={folderLit ? accent : MUTED}>
        {TOPICS}
      </T>

      {/* the dispatch gate: the conditional edge */}
      <SketchRect
        seedKey="sd/gate"
        x={GX}
        y={GY}
        w={GW}
        h={GH}
        rounded
        stroke={gateLit ? accent : INK}
        strokeWidth={gateLit ? 2.6 : 1.8}
        fill={gateLit ? accent : undefined}
      />
      <T x={230} y={GY + 18} size={17} weight={700} fill={gateLit ? accent : INK}>
        ป้ายทางแยก
      </T>
      <T x={230} y={GY + 46} size={16} mono fill={ticketLit ? accent : MUTED}>
        {oneStation ? 'คืนชื่อสถานี' : 'Send ×3'}
      </T>
      <SketchArrow seedKey="sd/f-g" x1={230} y1={FY + FH} x2={230} y2={GY - 2} stroke={MUTED} strokeWidth={1.6} head={6} />

      {/* one station for the old way, or the same station once per slip */}
      {threeStations
        ? STATIONS.map((s) => (
            <g key={s.cx}>
              {station(s.cx, blank ? 'undefined' : `topic: ${s.topic}`, noteLit, blank, true, highlight === 'ticket' && s.cx === 230)}
              <SketchArrow
                seedKey={`sd/g-s/${s.cx}`}
                x1={230}
                y1={GY + GH}
                x2={s.cx}
                y2={SY - 2}
                stroke={gateLit || (highlight === 'ticket' && s.cx === 230) ? accent : MUTED}
                strokeWidth={gateLit || (highlight === 'ticket' && s.cx === 230) ? 2.2 : 1.5}
                head={7}
              />
              <SketchArrow
                seedKey={`sd/s-r/${s.cx}`}
                x1={s.cx}
                y1={SY + SH}
                x2={s.cx}
                y2={RY - 2}
                stroke={noReducer ? danger : resultsLit ? accent : MUTED}
                strokeWidth={noReducer ? 2.2 : resultsLit ? 2 : 1.5}
                head={6}
              />
            </g>
          ))
        : (
            <>
              {station(230, 'ทั้ง 3 ชิ้น', false, false, false)}
              <SketchArrow
                seedKey="sd/g-s/one"
                x1={230}
                y1={GY + GH}
                x2={230}
                y2={SY - 2}
                stroke={MUTED}
                strokeWidth={1.5}
                head={7}
              />
              <SketchArrow
                seedKey="sd/s-r/one"
                x1={230}
                y1={SY + SH}
                x2={230}
                y2={RY - 2}
                stroke={MUTED}
                strokeWidth={1.5}
                head={6}
              />
            </>
          )}

      {/* Part 38's loop: the gate points back at the same station */}
      {loop ? (
        <>
          <SketchArrow seedKey="sd/loop" x1={296} y1={200} x2={336} y2={148} stroke={MUTED} strokeWidth={1.6} head={7} />
          <T x={368} y={176} size={16} fill={MUTED}>
            วนกลับ
          </T>
        </>
      ) : null}

      {/* the one results channel */}
      <SketchRect
        seedKey="sd/results"
        x={FX}
        y={RY}
        w={FW}
        h={RH}
        rounded
        roughness={0.5}
        dashed={waiting}
        stroke={noReducer || blank ? danger : resultsLit || listLit || orderLit ? accent : INK}
        strokeWidth={noReducer ? 2.8 : blank ? 2.4 : resultsLit || listLit || orderLit ? 2.4 : 1.8}
        fill={resultsLit && !noReducer && !blank ? accent : undefined}
      />
      <T x={FX + 14} y={RY + 20} anchor="start" size={17} weight={700} fill={noReducer ? danger : resultsLit ? accent : INK}>
        ช่อง results
      </T>

      {waiting ? (
        <T x={FX + 14} y={RY + 48} anchor="start" size={16} fill={MUTED}>
          ยังไม่มีผล — รอทั้งสามใบ
        </T>
      ) : null}

      {step === 'folder' ? (
        <>
          <T x={FX + 14} y={RY + 48} anchor="start" size={16} fill={INK}>
            ผลของทั้ง 3 ชิ้น
          </T>
          <T x={FX + 14} y={RY + 76} anchor="start" size={16} fill={MUTED}>
            เขียนลงช่องครั้งเดียว
          </T>
        </>
      ) : null}

      {step === 'rounds' ? (
        <>
          <T x={FX + 14} y={RY + 48} anchor="start" size={16} mono fill={MUTED}>
            &apos;ประมวลผล นก&apos;
          </T>
          <T x={FX + 14} y={RY + 76} anchor="start" size={16} fill={MUTED}>
            รอบใหม่ทับรอบก่อน
          </T>
        </>
      ) : null}

      {step === 'merge' ? (
        <>
          <T x={FX + 14} y={RY + 48} anchor="start" size={16} mono fill={listLit ? success : INK}>
            {THREE}
          </T>
          <T x={FX + 14} y={RY + 76} anchor="start" size={16} fill={orderLit ? INK : listLit ? success : MUTED}>
            {orderLit ? 'ลำดับไม่คงที่' : listLit ? 'reducer ต่อทุกใบ' : 'รวมผลของทั้งสามใบ'}
          </T>
        </>
      ) : null}

      {blank ? (
        <>
          <T x={FX + 14} y={RY + 48} anchor="start" size={16} mono fill={danger}>
            &apos;ประมวลผล undefined&apos; × 3
          </T>
          <T x={FX + 14} y={RY + 76} anchor="start" size={16} fill={danger}>
            ทั้งสามใบยังทำงานต่อ
          </T>
        </>
      ) : null}

      {noReducer ? (
        <>
          <T x={FX + 14} y={RY + 48} anchor="start" size={16} weight={600} fill={danger}>
            ✗ รับได้ค่าเดียวต่อรอบ
          </T>
          <T x={FX + 14} y={RY + 76} anchor="start" size={16} fill={danger}>
            ทั้งรอบพัง
          </T>
        </>
      ) : null}
    </svg>
  );
}
