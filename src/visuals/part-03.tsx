// Part 3's drawings: the answer as a plate of text, a JSON tray, the parse gate, JSON mode,
// the zod checker and the strict mould. Each drawing shows one claim of its slide.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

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

type Field = 'name' | 'age' | 'grade' | 'subjects';
const FIELDS: { id: Field; value: string; type: string }[] = [
  { id: 'name', value: 'สมชาย', type: 'string' },
  { id: 'age', value: '16', type: 'int' },
  { id: 'grade', value: '3.75', type: '0–4' },
  { id: 'subjects', value: '[คณิต, …]', type: 'string[]' },
];

const CW = 130;
const CH = 88;
const CELL_X = [26, 170];
const CELL_Y = [68, 168];
const cellBox = (index: number) => ({
  x: CELL_X[index % 2],
  y: CELL_Y[Math.floor(index / 2)],
});

/** The four compartments of the student tray: blank names, the values, or the types of the schema. */
function Cells({ mode, highlight }: { mode: 'blank' | 'values' | 'types'; highlight?: string }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  return (
    <>
      {FIELDS.map((field, index) => {
        const { x, y } = cellBox(index);
        const lit = highlight === field.id || (mode === 'types' && highlight === 'types');
        const stroke = lit ? accent : INK;
        return (
          <g key={field.id}>
            <SketchRect
              seedKey={`tray/cell/${field.id}`}
              x={x}
              y={y}
              w={CW}
              h={CH}
              rounded
              stroke={stroke}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            {mode === 'blank' ? (
              <T x={x + CW / 2} y={y + CH / 2} size={26} fill={MUTED} weight={600}>
                ?
              </T>
            ) : (
              <>
                <T x={x + CW / 2} y={y + 28} mono size={17} weight={700} fill={lit ? accent : INK}>
                  {field.id}
                </T>
                <T
                  x={x + CW / 2}
                  y={y + 64}
                  size={17}
                  mono={mode === 'types'}
                  fill={mode === 'types' ? (lit ? accent : secondary) : INK}
                >
                  {mode === 'types' ? field.type : field.value}
                </T>
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

/** The tray of JSON: blank (no fields named yet), json (values), schema (types), empty ({}). With `check`, the zod checker sits beside it. */
export function Tray({
  step,
  highlight,
  check,
}: {
  step: 'blank' | 'json' | 'schema' | 'empty';
  highlight?: Field | 'types' | 'frame' | 'checker';
  check?: 'pass' | 'fail';
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const secondary = roleColour('secondary');
  const frame = step === 'schema' ? secondary : INK;
  const title = step === 'schema' ? 'schema' : 'student';
  const label =
    step === 'blank'
      ? 'ถาด JSON ที่ยังไม่กำหนดชื่อช่อง'
      : step === 'schema'
        ? 'schema ของ student มีชนิดของแต่ละช่อง'
        : step === 'empty'
          ? 'ถาด student ว่างเปล่า'
          : 'ถาด JSON ของ student มีช่อง name age grade subjects';
  return (
    <svg className="rs-figure" viewBox="0 0 480 300" role="img" aria-label={label}>
      <SketchRect
        seedKey="tray/frame"
        x={14}
        y={52}
        w={300}
        h={226}
        rounded
        stroke={highlight === 'frame' ? accent : frame}
        strokeWidth={highlight === 'frame' ? 2.8 : 2}
      />
      <T x={26} y={30} anchor="start" mono weight={700} fill={highlight === 'frame' ? accent : frame}>
        {step === 'blank' ? 'JSON' : title}
      </T>
      {step === 'empty' ? (
        <T x={164} y={165} size={30} mono weight={700} fill={danger}>
          {'{ }'}
        </T>
      ) : (
        <Cells mode={step === 'blank' ? 'blank' : step === 'schema' ? 'types' : 'values'} highlight={highlight} />
      )}
      {step === 'json' && !check ? (
        <>
          <SketchArrow seedKey="tray/to-code" x1={318} y1={141} x2={330} y2={141} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="tray/code" x={334} y={112} w={132} h={62} rounded stroke={INK} strokeWidth={1.6} />
          <T x={400} y={132} mono size={17}>
            student.age
          </T>
          <T x={400} y={160} mono size={17} fill={accent}>
            → 16
          </T>
        </>
      ) : null}
      {check ? (
        <>
          <SketchArrow seedKey="tray/to-checker" x1={318} y1={141} x2={330} y2={141} stroke={INK} strokeWidth={1.8} />
          <SketchRect
            seedKey="tray/checker"
            x={334}
            y={96}
            w={134}
            h={90}
            rounded
            stroke={highlight === 'checker' ? accent : check === 'fail' ? danger : INK}
            strokeWidth={highlight === 'checker' || check === 'fail' ? 2.8 : 1.8}
            fill={highlight === 'checker' ? accent : undefined}
          />
          <T x={401} y={122} weight={600}>
            zod
          </T>
          <T x={401} y={162} size={26} weight={700} fill={check === 'fail' ? danger : ok}>
            {check === 'fail' ? '✗' : '✓'}
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** A text answer on a plate and the code that cannot find the age in it. */
export function Plate() {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 480 280" role="img" aria-label="คำตอบเป็นข้อความบนจาน โค้ดถาม student.age แล้วได้ undefined">
      <T x={125} y={54} size={17} fill={MUTED}>
        ข้อความ
      </T>
      <SketchEllipse seedKey="plate/plate" cx={125} cy={150} w={220} h={150} stroke={INK} strokeWidth={1.8} />
      <T x={125} y={124}>สมชาย อายุ 16 ปี</T>
      <T x={125} y={156}>เกรด 3.75 เรียนคณิต</T>
      <T x={125} y={188}>วิทยาศาสตร์ และ…</T>
      <SketchArrow seedKey="plate/to-code" x1={240} y1={140} x2={310} y2={140} stroke={MUTED} strokeWidth={1.6} dashed />
      <T x={393} y={84} size={17} fill={MUTED}>
        โค้ด
      </T>
      <SketchRect seedKey="plate/code" x={320} y={104} w={146} h={72} rounded stroke={INK} strokeWidth={1.6} />
      <T x={393} y={130} mono size={17}>
        student.age
      </T>
      <T x={393} y={158} mono size={17} fill={danger}>
        undefined
      </T>
    </svg>
  );
}

/** JSON text goes through JSON.parse and comes out as an object. */
export function ParseGate({ highlight }: { highlight?: 'gate' }) {
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox="0 0 480 220" role="img" aria-label="ข้อความ JSON ผ่าน JSON.parse แล้วกลายเป็น object">
      <T x={10} y={40} anchor="start" mono weight={700}>
        JSON
      </T>
      <SketchRect seedKey="parse/text" x={10} y={64} w={160} h={92} rounded stroke={INK} strokeWidth={1.8} />
      <T x={90} y={98} mono size={17}>
        {'{"age":16, …}'}
      </T>
      <T x={90} y={130} size={17} fill={MUTED}>
        string
      </T>
      <SketchArrow seedKey="parse/in" x1={172} y1={110} x2={184} y2={110} stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="parse/gate"
        x={186}
        y={84}
        w={116}
        h={52}
        rounded
        stroke={highlight === 'gate' ? accent : INK}
        strokeWidth={highlight === 'gate' ? 2.8 : 1.8}
        fill={highlight === 'gate' ? accent : undefined}
      />
      <T x={244} y={110} mono size={17} weight={600}>
        JSON.parse
      </T>
      <SketchArrow seedKey="parse/out" x1={304} y1={110} x2={318} y2={110} stroke={INK} strokeWidth={1.8} />
      <T x={320} y={40} anchor="start" mono weight={700}>
        object
      </T>
      <SketchRect seedKey="parse/object" x={320} y={64} w={150} h={92} rounded stroke={INK} strokeWidth={1.8} />
      <T x={395} y={110} mono size={17}>
        {'{ age: 16 }'}
      </T>
    </svg>
  );
}

/** The request with response_format json_object; the JSON parses, but the fields are still unknown. */
export function ModeGate({ highlight }: { highlight?: 'flag' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  return (
    <svg className="rs-figure" viewBox="0 0 480 270" role="img" aria-label="request มี response_format json_object ได้ JSON ที่ parse ได้ แต่ช่องยังไม่แน่นอน">
      <T x={14} y={46} anchor="start" mono weight={700}>
        request
      </T>
      <SketchRect
        seedKey="mode/request"
        x={14}
        y={64}
        w={180}
        h={120}
        rounded
        stroke={highlight === 'flag' ? accent : INK}
        strokeWidth={highlight === 'flag' ? 2.8 : 1.8}
        fill={highlight === 'flag' ? accent : undefined}
      />
      <T x={26} y={102} anchor="start" mono size={17}>
        response_format
      </T>
      <T x={26} y={140} anchor="start" mono size={17} weight={highlight === 'flag' ? 700 : undefined} fill={accent}>
        json_object
      </T>
      <SketchArrow seedKey="mode/to-json" x1={196} y1={124} x2={224} y2={124} stroke={INK} strokeWidth={1.8} />
      <T x={230} y={46} anchor="start" mono weight={700}>
        JSON
      </T>
      <SketchRect seedKey="mode/json" x={230} y={64} w={236} h={104} rounded stroke={INK} strokeWidth={1.8} />
      <T x={348} y={100} mono size={17}>
        {'{ "age": 16, … }'}
      </T>
      <T x={348} y={132} mono size={17}>
        {'  "name": "สมชาย" }'}
      </T>
      <T x={290} y={204} size={17} weight={600} fill={ok}>
        parse ✓
      </T>
      <T x={400} y={204} size={17} weight={600} fill={danger}>
        fields ?
      </T>
    </svg>
  );
}

/** The answer wrapped in markdown fences: the first backtick is what JSON.parse meets. */
export function FenceCard({ focus }: { focus?: boolean }) {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 480 280" role="img" aria-label="คำตอบถูกห่อด้วย markdown fences สาม backtick แล้ว JSON.parse พัง">
      <T x={40} y={30} anchor="start" mono weight={700}>
        content
      </T>
      <SketchRect seedKey="fence/card" x={40} y={48} w={400} h={190} rounded stroke={INK} strokeWidth={1.8} />
      <SketchEllipse seedKey="fence/circle" cx={100} cy={86} w={104} h={38} stroke={danger} strokeWidth={2.2} />
      <T x={100} y={86} mono size={17} weight={700} fill={danger}>
        ```json
      </T>
      <T x={220} y={86} anchor="start" size={17} fill={danger}>
        markdown
      </T>
      {focus ? (
        <>
          <SketchArrow seedKey="fence/focus" x1={200} y1={34} x2={150} y2={70} stroke={danger} strokeWidth={2} />
          <T x={222} y={24} anchor="start" size={17} fill={danger} weight={600}>
            ตัวแรก
          </T>
        </>
      ) : null}
      <T x={60} y={126} anchor="start" mono size={17}>
        {'{'}
      </T>
      <T x={60} y={158} anchor="start" mono size={17}>
        {'"studentId": "STD-2024-00123",'}
      </T>
      <T x={60} y={190} anchor="start" mono size={17}>
        …
      </T>
      <T x={60} y={218} anchor="start" mono size={17} weight={700} fill={danger}>
        ```
      </T>
    </svg>
  );
}

/** The fields the schema wants are one level too deep: they sit inside student. */
export function NestedTray() {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 480 300" role="img" aria-label="schema ต้องการชื่อช่องที่ชั้นบนสุด แต่โมเดลซ้อนทุกช่องไว้ใน student">
      <T x={26} y={30} anchor="start" mono weight={700}>
        schema
      </T>
      <SketchRect seedKey="nested/frame" x={14} y={52} w={380} h={226} rounded stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="nested/student" x={28} y={80} w={352} h={184} rounded stroke={danger} strokeWidth={2.2} dashed />
      <T x={40} y={100} anchor="start" mono weight={700} fill={danger}>
        student
      </T>
      <T x={368} y={100} anchor="end" size={17} fill={danger}>
        ชั้นเกิน
      </T>
      {FIELDS.map((field, index) => {
        const col = index % 2;
        const row = Math.floor(index / 2);
        const x = 44 + col * 166;
        const y = 114 + row * 78;
        return (
          <g key={field.id}>
            <SketchRect seedKey={`nested/cell/${field.id}`} x={x} y={y} w={150} h={64} rounded stroke={INK} strokeWidth={1.5} />
            <T x={x + 75} y={y + 20} mono size={17} weight={700}>
              {field.id}
            </T>
            <T x={x + 75} y={y + 48} size={17}>
              {field.value}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/** The strict mode: the same schema as a mould that travels with the request. */
export function Mould({ highlight }: { highlight?: 'slip' | 'required' | 'checker' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const style = highlight === 'checker' ? 'values' : 'types';
  return (
    <svg className="rs-figure" viewBox="0 0 480 310" role="img" aria-label="ส่ง schema ไปกับ request เป็นแม่พิมพ์ให้ strict บังคับรูป">
      <T x={26} y={40} anchor="start" mono weight={700} fill={accent}>
        schema
      </T>
      <T x={300} y={40} anchor="end" mono size={17} fill={accent}>
        strict
      </T>
      <SketchRect seedKey="mould/tray" x={14} y={64} w={300} h={210} rounded stroke={accent} strokeWidth={3} dashed />
      {FIELDS.map((field, index) => {
        const { x, y } = cellBox(index);
        return (
          <g key={field.id}>
            <SketchRect seedKey={`mould/cell/${field.id}`} x={x} y={y + 12} w={CW} h={CH - 4} rounded stroke={INK} strokeWidth={1.5} />
            <T x={x + CW / 2} y={y + 40} mono size={17} weight={700}>
              {field.id}
            </T>
            <T x={x + CW / 2} y={y + 76} size={17} mono={style === 'types'} fill={style === 'types' ? roleColour('secondary') : INK}>
              {style === 'types' ? field.type : field.value}
            </T>
            {highlight === 'required' ? (
              <T x={x + CW - 16} y={y + 28} size={18} weight={700} fill={ok}>
                ✓
              </T>
            ) : null}
          </g>
        );
      })}
      {highlight === 'checker' ? (
        <>
          <SketchArrow seedKey="mould/to-checker" x1={318} y1={155} x2={330} y2={155} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="mould/checker" x={334} y={110} w={132} h={90} rounded stroke={INK} strokeWidth={1.8} />
          <T x={400} y={136} weight={600}>
            zod
          </T>
          <T x={400} y={176} size={26} weight={700} fill={ok}>
            ✓
          </T>
        </>
      ) : (
        <>
          <T x={334} y={70} anchor="start" mono weight={700}>
            request
          </T>
          <SketchRect
            seedKey="mould/slip"
            x={334}
            y={90}
            w={136}
            h={104}
            rounded
            stroke={highlight === 'slip' ? accent : INK}
            strokeWidth={highlight === 'slip' ? 2.8 : 1.6}
            fill={highlight === 'slip' ? accent : undefined}
          />
          <T x={346} y={124} anchor="start" size={17} weight={highlight === 'slip' ? 700 : undefined} fill={accent}>
            + schema
          </T>
          <T x={346} y={158} anchor="start" mono size={17}>
            json_schema
          </T>
          <SketchArrow seedKey="mould/slip-to-tray" x1={330} y1={142} x2={318} y2={142} stroke={accent} strokeWidth={2.2} />
        </>
      )}
      {highlight === 'required' ? (
        <>
          <SketchRect seedKey="mould/extra" x={334} y={214} w={132} h={58} rounded stroke={danger} strokeWidth={2} dashed />
          <T x={400} y={243} size={17} weight={600} fill={danger}>
            ช่องเกิน ✗
          </T>
        </>
      ) : null}
    </svg>
  );
}
