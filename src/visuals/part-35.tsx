// Part 35's drawings.
// Recall: the Part 34 graph — one station returns one slot, but invoke hands back the whole folder.
// StateSheet: the order folder (state) with its two named slots, the two stations and, step by step,
// what a station returns and what LangGraph fills back. SlotSource: where the first value of count comes from.
// Labels are 16 units or more in a 460-wide viewBox: 12 px or more on a phone.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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

/** The Part 34 bridge: upper returns `{ output }`, yet invoke gives back input and output. */
export function Recall() {
  const accent = roleColour('accent');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="กราฟของ Part 34: สถานี upper คืนช่อง output แต่ผล invoke มี input กับ output ครบ"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="rc/folder" x={40} y={196} w={380} h={112} rounded stroke={INK} strokeWidth={1.8} />
      <T x={54} y={216} anchor="start" size={17} weight={700}>
        state
      </T>
      <T x={406} y={216} anchor="end" size={16} fill={MUTED}>
        แฟ้มออเดอร์
      </T>
      <SketchLine seedKey="rc/rule" x1={54} y1={232} x2={406} y2={232} stroke={MUTED} strokeWidth={1} />
      <T x={54} y={258} anchor="start" size={17} mono weight={600}>
        input
      </T>
      <T x={160} y={258} anchor="start" size={16} mono>
        hello langgraph
      </T>
      <T x={54} y={292} anchor="start" size={17} mono weight={600}>
        output
      </T>
      <T x={160} y={292} anchor="start" size={16} mono weight={600} fill={accent}>
        HELLO LANGGRAPH
      </T>

      <SketchRect seedKey="rc/station" x={160} y={26} w={140} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={50} size={18} weight={700}>
        upper
      </T>
      <T x={230} y={74} size={16} fill={MUTED}>
        node
      </T>

      <SketchRect seedKey="rc/slip" x={320} y={28} w={116} h={60} rounded stroke={accent} strokeWidth={2} />
      <T x={378} y={48} size={17} mono weight={600} fill={accent}>
        {'{ output }'}
      </T>
      <T x={378} y={72} size={16} fill={MUTED}>
        คืนช่องเดียว
      </T>
      <SketchArrow seedKey="rc/ret" x1={300} y1={58} x2={318} y2={58} stroke={accent} strokeWidth={2} />
      <SketchArrow seedKey="rc/rw" x1={230} y1={90} x2={230} y2={194} stroke={MUTED} strokeWidth={1.6} dashed />
      <T x={242} y={142} anchor="start" size={16} fill={MUTED}>
        อ่าน / เขียน
      </T>
    </svg>
  );
}

export type StateSheetStep = 'map' | 'slots' | 'return' | 'merge' | 'overwrite' | 'silent';

const FOLDER = { x: 34, y: 190, w: 392, h: 120 };
const ROW1 = 254;
const ROW2 = 292;

/**
 * The order folder with the two slots count and note. `map` is the divider's plain picture;
 * `slots` highlights the named slots; `return` shows each station handing back one slot;
 * `merge` fills only count; `overwrite` strikes the old count; `silent` shows the two updates
 * that never reach a slot, with no error.
 */
export function StateSheet({ step }: { step: StateSheetStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const bad = step === 'silent';
  const lit = step === 'slots';

  const station = (x: number, name: string, dim = false) => (
    <g>
      <SketchRect
        seedKey={`ss/st/${name}`}
        x={x}
        y={18}
        w={150}
        h={64}
        rounded
        stroke={dim ? MUTED : INK}
        strokeWidth={dim ? 1.4 : 1.8}
      />
      <T x={x + 75} y={42} size={18} weight={700} fill={dim ? MUTED : INK}>
        {name}
      </T>
      <T x={x + 75} y={68} size={16} fill={MUTED}>
        node
      </T>
    </g>
  );

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={
        bad
          ? 'ช่อง count ไม่เปลี่ยนเมื่อคืนชื่อผิดหรือแก้ state ตรง ๆ และไม่มี error'
          : 'แฟ้มออเดอร์ state ที่มีช่อง count กับ note และสถานี increment กับ addNote ที่คืนเฉพาะช่องของตัวเอง'
      }
      fontFamily="var(--rs-font)"
    >
      {station(34, 'increment', false)}
      {station(276, 'addNote', step === 'merge' || step === 'overwrite' || bad)}

      <SketchRect
        seedKey="ss/folder"
        x={FOLDER.x}
        y={FOLDER.y}
        w={FOLDER.w}
        h={FOLDER.h}
        rounded
        stroke={bad ? danger : lit ? accent : INK}
        strokeWidth={bad || lit ? 2.6 : 1.8}
        dashed={bad}
      />
      <T x={48} y={210} anchor="start" size={17} weight={700} fill={bad ? danger : INK}>
        state
      </T>
      <T x={412} y={210} anchor="end" size={16} fill={MUTED}>
        แฟ้มออเดอร์
      </T>
      <SketchLine seedKey="ss/rule" x1={48} y1={226} x2={412} y2={226} stroke={MUTED} strokeWidth={1} />

      {lit ? (
        <>
          <SketchRect seedKey="ss/band1" x={40} y={ROW1 - 16} w={380} h={32} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <SketchRect seedKey="ss/band2" x={40} y={ROW2 - 16} w={380} h={32} rounded stroke={accent} strokeWidth={2} fill={accent} />
        </>
      ) : null}

      {/* two stations reading the one folder */}
      {step === 'map' || step === 'slots' ? (
        <>
          <SketchArrow seedKey="ss/read1" x1={109} y1={82} x2={109} y2={188} stroke={MUTED} strokeWidth={1.6} dashed />
          <SketchArrow seedKey="ss/read2" x1={351} y1={82} x2={351} y2={188} stroke={MUTED} strokeWidth={1.6} dashed />
          {lit ? (
            <T x={230} y={150} size={16} fill={accent}>
              ช่องละค่าเดียว
            </T>
          ) : null}
        </>
      ) : null}

      {/* each station returns one slot */}
      {step === 'return' ? (
        <>
          <SketchArrow seedKey="ss/r1" x1={109} y1={82} x2={109} y2={98} stroke={MUTED} strokeWidth={1.6} />
          <SketchArrow seedKey="ss/r2" x1={351} y1={82} x2={351} y2={98} stroke={MUTED} strokeWidth={1.6} />
          <SketchRect seedKey="ss/slip1" x={34} y={100} w={150} h={60} rounded stroke={accent} strokeWidth={2} />
          <T x={109} y={120} size={17} mono weight={700} fill={accent}>
            {'{ count }'}
          </T>
          <T x={109} y={150} size={16} fill={MUTED}>
            คืนช่องเดียว
          </T>
          <SketchRect seedKey="ss/slip2" x={276} y={100} w={150} h={60} rounded stroke={accent} strokeWidth={2} />
          <T x={351} y={120} size={17} mono weight={700} fill={accent}>
            {'{ note }'}
          </T>
          <T x={351} y={150} size={16} fill={MUTED}>
            คืนช่องเดียว
          </T>
        </>
      ) : null}

      {/* the update fills only count; note keeps its old value */}
      {step === 'merge' ? (
        <>
          <SketchArrow seedKey="ss/m1" x1={109} y1={82} x2={109} y2={98} stroke={MUTED} strokeWidth={1.6} />
          <SketchRect seedKey="ss/mSlip" x={34} y={100} w={170} h={60} rounded stroke={accent} strokeWidth={2} />
          <T x={119} y={120} size={17} mono weight={700} fill={accent}>
            {'{ count: 1 }'}
          </T>
          <T x={119} y={150} size={16} fill={MUTED}>
            คืนช่องเดียว
          </T>
          <SketchArrow seedKey="ss/mFill" x1={119} y1={160} x2={119} y2={188} stroke={accent} strokeWidth={2.2} />
          <T x={129} y={172} anchor="start" size={16} fill={accent}>
            เติมช่อง count
          </T>
        </>
      ) : null}

      {/* the returned value replaces the old one; LangGraph never adds */}
      {step === 'overwrite' ? (
        <>
          <SketchArrow seedKey="ss/o1" x1={109} y1={82} x2={109} y2={98} stroke={MUTED} strokeWidth={1.6} />
          <SketchRect seedKey="ss/oSlip" x={34} y={100} w={170} h={60} rounded stroke={accent} strokeWidth={2} />
          <T x={119} y={120} size={17} mono weight={700} fill={accent}>
            {'{ count: 11 }'}
          </T>
          <T x={119} y={150} size={16} fill={MUTED}>
            คืนช่องเดียว
          </T>
          <SketchArrow seedKey="ss/oFill" x1={119} y1={160} x2={119} y2={188} stroke={accent} strokeWidth={2.2} />
          <T x={129} y={172} anchor="start" size={16} fill={accent}>
            ทับ ไม่บวก
          </T>
        </>
      ) : null}

      {/* neither bad update reaches the slot, and nothing throws */}
      {step === 'silent' ? (
        <>
          <SketchArrow seedKey="ss/x1" x1={109} y1={82} x2={109} y2={98} stroke={danger} strokeWidth={2} />
          <SketchRect seedKey="ss/xSlip" x={34} y={100} w={180} h={46} rounded stroke={danger} strokeWidth={2} />
          <T x={119} y={123} size={17} mono weight={700} fill={danger}>
            {'{ cuont: 11 }'}
          </T>
          <T x={228} y={123} size={19} weight={700} fill={danger}>
            ✗
          </T>
          <T x={250} y={102} anchor="start" size={16} fill={danger}>
            แก้ state ตรง ๆ
          </T>
          <T x={250} y={128} anchor="start" size={16} mono fill={danger}>
            state.count = 11
          </T>
          <T x={416} y={128} size={19} weight={700} fill={danger}>
            ✗
          </T>
          <T x={230} y={168} size={16} fill={danger}>
            ไม่มี error — ค่าไม่ถึงช่อง
          </T>
        </>
      ) : null}

      {/* the slots and their values */}
      <T x={50} y={ROW1} anchor="start" size={17} mono weight={700} fill={bad ? danger : lit ? accent : INK}>
        count
      </T>
      {step === 'merge' ? (
        <>
          <T x={142} y={ROW1} anchor="start" size={16} mono fill={MUTED}>
            0
          </T>
          <SketchLine seedKey="ss/mOld" x1={140} y1={ROW1} x2={154} y2={ROW1} stroke={MUTED} strokeWidth={1.6} />
          <T x={168} y={ROW1} anchor="start" size={17} fill={MUTED}>
            →
          </T>
          <T x={190} y={ROW1} anchor="start" size={17} mono weight={700} fill={accent}>
            1
          </T>
        </>
      ) : step === 'overwrite' ? (
        <>
          <T x={142} y={ROW1} anchor="start" size={16} mono fill={MUTED}>
            10
          </T>
          <SketchLine seedKey="ss/oOld" x1={140} y1={ROW1} x2={164} y2={ROW1} stroke={MUTED} strokeWidth={1.6} />
          <T x={180} y={ROW1} anchor="start" size={17} fill={MUTED}>
            →
          </T>
          <T x={202} y={ROW1} anchor="start" size={17} mono weight={700} fill={accent}>
            11
          </T>
        </>
      ) : (
        <T x={142} y={ROW1} anchor="start" size={16} mono fill={bad ? danger : MUTED}>
          {bad ? '10' : '0'}
        </T>
      )}

      <T x={50} y={ROW2} anchor="start" size={17} mono weight={700} fill={INK}>
        note
      </T>
      <T x={142} y={ROW2} anchor="start" size={16} mono fill={MUTED}>
        {bad ? "'นับได้ 10 ครั้ง'" : '""'}
      </T>
      {step === 'merge' ? (
        <T x={202} y={ROW2} anchor="start" size={16} fill={MUTED}>
          คงค่าเดิม
        </T>
      ) : null}
    </svg>
  );
}

export type SlotSourceStep = 'question' | 'both' | 'none';

/**
 * One slot of the state, count, and the two places its first value can come from:
 * the invoke call or `.default(0)` at the declaration. `both` lets invoke win; `none` is the
 * case with neither, where undefined + 1 becomes NaN.
 */
export function SlotSource({ step }: { step: SlotSourceStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const bad = step === 'none';
  const answered = step === 'both';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={
        bad
          ? 'ช่อง count ที่ไม่มีทั้งค่า invoke และ default จึงได้ undefined แล้ว undefined + 1 เป็น NaN'
          : 'ช่อง count รับค่าแรกจาก invoke หรือจาก .default(0)'
      }
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="sv/invoke" x={24} y={18} w={190} h={104} rounded stroke={bad ? danger : answered ? accent : INK} strokeWidth={answered ? 2.6 : 1.8} dashed={bad} />
      <T x={119} y={42} size={18} weight={700} fill={answered ? accent : bad ? danger : INK}>
        invoke
      </T>
      <T x={119} y={70} size={17} mono fill={answered ? accent : bad ? danger : INK}>
        {bad ? '{ note: "" }' : '{ count: 10 }'}
      </T>
      <T x={119} y={98} size={16} fill={MUTED}>
        {bad ? 'ไม่ได้ส่ง count' : 'ส่ง count มา'}
      </T>

      <SketchRect seedKey="sv/default" x={246} y={18} w={190} h={104} rounded stroke={bad ? danger : INK} strokeWidth={1.8} dashed={bad} />
      <T x={341} y={42} size={18} weight={700} fill={bad ? danger : INK}>
        .default(0)
      </T>
      <T x={341} y={70} size={20} mono fill={bad ? danger : INK}>
        {bad ? '—' : '0'}
      </T>
      <T x={341} y={98} size={16} fill={MUTED}>
        {bad ? 'ไม่ได้ประกาศ' : 'ใช้เมื่อไม่ส่ง count'}
      </T>

      {bad ? (
        <>
          <T x={230} y={160} size={16} fill={danger}>
            ไม่มีค่าเริ่มต้น
          </T>
        </>
      ) : (
        <>
          <SketchArrow
            seedKey="sv/a1"
            x1={119}
            y1={122}
            x2={160}
            y2={180}
            stroke={answered ? accent : MUTED}
            strokeWidth={answered ? 2.2 : 1.6}
            dashed={!answered}
          />
          <SketchArrow
            seedKey="sv/a2"
            x1={341}
            y1={122}
            x2={300}
            y2={180}
            stroke={MUTED}
            strokeWidth={1.6}
            dashed
          />
        </>
      )}

      <SketchRect
        seedKey="sv/slot"
        x={60}
        y={182}
        w={340}
        h={116}
        rounded
        stroke={bad ? danger : answered ? accent : INK}
        strokeWidth={bad || answered ? 2.6 : 1.8}
        dashed={bad}
      />
      <T x={76} y={206} anchor="start" size={18} mono weight={700} fill={bad ? danger : INK}>
        count
      </T>
      <T x={384} y={206} anchor="end" size={16} fill={MUTED}>
        number
      </T>
      <SketchLine seedKey="sv/rule" x1={76} y1={222} x2={384} y2={222} stroke={MUTED} strokeWidth={1} />
      <T x={76} y={250} anchor="start" size={22} mono weight={700} fill={bad ? danger : answered ? accent : MUTED}>
        {bad ? 'undefined' : answered ? '10' : '…'}
      </T>
      <T x={76} y={284} anchor="start" size={16} fill={bad ? danger : answered ? accent : MUTED}>
        {bad ? '+ 1 → NaN' : answered ? 'invoke มาก่อน .default()' : 'ค่าแรกมาจากไหน'}
      </T>
    </svg>
  );
}
