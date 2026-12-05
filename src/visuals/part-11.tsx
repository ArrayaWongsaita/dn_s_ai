// Part 11's drawings: our four hand-written steps folded into one box, and the three ways the schema travels.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

const SCHEMA_FIELDS = ['name', 'age', 'grade', 'subjects'];
const STEPS = ['ขอ JSON', 'JSON.parse', 'ตรวจ zod'];

export type MachineStep = 'hand' | 'line' | 'raw';
export type MachineMark = 'schema' | 'note' | 'wrapper' | 'invoke' | 'result' | 'pipe' | 'two';

/**
 * The one picture of the Part: `hand` draws the three steps we wrote ourselves, `line` folds them into
 * `withStructuredOutput(schema)` and hands back the object, `raw` adds the second outlet (`includeRaw`).
 */
export function Machine({
  step,
  highlight,
  fails = false,
}: {
  step: MachineStep;
  highlight?: MachineMark;
  /** The mistake of this state: reading `.content` off the object, or a `parsed` that came back `null`. */
  fails?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const boxed = step !== 'hand';
  const lit = (mark: MachineMark) => highlight === mark;
  const stroke = (mark: MachineMark, base = INK) => (lit(mark) ? accent : base);
  const width = (mark: MachineMark, base = 1.8) => (lit(mark) ? 2.8 : base);
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="แบบถาดวิ่งเข้า withStructuredOutput แล้วออกมาเป็น object" fontFamily="var(--rs-font)">
      {/* the blueprint: the schema we still write ourselves */}
      <T x={56} y={86} size={17}>
        แบบถาด
      </T>
      <SketchRect seedKey="m/schema" x={8} y={100} w={104} h={132} rounded stroke={stroke('schema')} strokeWidth={width('schema')} fill={lit('schema') ? accent : undefined} />
      {SCHEMA_FIELDS.map((field, index) => (
        <T key={field} x={20} y={126 + index * 26} size={16} mono anchor="start">
          {field}
        </T>
      ))}
      {lit('note') ? (
        <>
          <SketchRect seedKey="m/note" x={8} y={240} w={112} h={38} rounded dashed stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={64} y={259} size={16} mono>
            description
          </T>
        </>
      ) : null}

      {/* the box that holds the steps (from step=line on) */}
      {boxed ? (
        <>
          <T x={223} y={42} size={16} mono fill={lit('wrapper') ? accent : INK} weight={lit('wrapper') ? 600 : undefined}>
            withStructuredOutput
          </T>
          <SketchRect seedKey="m/box" x={130} y={62} w={186} h={226} rounded stroke={stroke('wrapper')} strokeWidth={width('wrapper', 2.2)} fill={lit('wrapper') ? accent : undefined} />
        </>
      ) : null}

      {/* the three steps: separate boxes when we wrote them, folded into the box when LangChain does */}
      {STEPS.map((label, index) => {
        const y = 96 + index * 56;
        return (
          <g key={label}>
            <SketchRect seedKey={`m/step/${index}`} x={140} y={y} w={166} h={38} rounded stroke={INK} strokeWidth={1.6} />
            <T x={223} y={y + 19} mono={index === 1} size={17} fill={boxed ? MUTED : INK}>
              {label}
            </T>
            {!boxed && index < STEPS.length - 1 ? <SketchArrow seedKey={`m/down/${index}`} x1={223} y1={y + 41} x2={223} y2={y + 53} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}

      {/* from the blueprint into the work */}
      {boxed ? (
        <SketchArrow seedKey="m/in" x1={112} y1={166} x2={128} y2={166} stroke={lit('schema') ? accent : INK} strokeWidth={lit('schema') ? 2.4 : 1.8} />
      ) : (
        <SketchArrow seedKey="m/in-hand" x1={112} y1={115} x2={138} y2={115} stroke={INK} strokeWidth={1.8} />
      )}

      {/* out: the object (and, with includeRaw, the message beside it) */}
      {!boxed ? (
        <>
          <SketchLine seedKey="m/elbow-a" x1={306} y1={227} x2={320} y2={227} stroke={INK} strokeWidth={1.8} />
          <SketchLine seedKey="m/elbow-b" x1={320} y1={227} x2={320} y2={148} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="m/out-hand" x1={320} y1={148} x2={332} y2={148} stroke={INK} strokeWidth={1.8} />
        </>
      ) : (
        <SketchArrow seedKey="m/out" x1={316} y1={148} x2={332} y2={148} stroke={lit('invoke') || lit('result') || lit('two') ? accent : INK} strokeWidth={lit('invoke') || lit('result') || lit('two') ? 2.4 : 1.8} />
      )}
      {step === 'raw' ? (
        <SketchArrow seedKey="m/out-raw" x1={316} y1={256} x2={332} y2={256} stroke={lit('pipe') || lit('two') ? accent : INK} strokeWidth={lit('pipe') || lit('two') ? 2.4 : 1.8} />
      ) : null}

      {/* the tray: the object the code gets, or the empty one with includeRaw */}
      <T x={391} y={70} size={16} mono fill={fails && step === 'raw' ? danger : lit('result') || lit('two') ? accent : INK}>
        {step === 'raw' ? 'parsed' : 'object'}
      </T>
      <SketchRect
        seedKey="m/tray"
        x={334}
        y={86}
        w={112}
        h={122}
        rounded
        stroke={fails && step === 'raw' ? danger : stroke('result')}
        strokeWidth={fails && step === 'raw' ? 2.8 : width('result')}
        fill={lit('result') || lit('two') ? accent : undefined}
      />
      {fails && step === 'raw' ? (
        <T x={391} y={147} size={22} mono fill={danger} weight={700}>
          null
        </T>
      ) : (
        SCHEMA_FIELDS.map((field, index) => (
          <T key={field} x={346} y={109 + index * 26} size={16} mono anchor="start">
            {field}
          </T>
        ))
      )}

      {/* with includeRaw, the AIMessage comes out beside the object */}
      {step === 'raw' ? (
        <>
          <SketchRect
            seedKey="m/raw"
            x={334}
            y={224}
            w={112}
            h={64}
            rounded
            stroke={lit('pipe') || lit('two') ? accent : INK}
            strokeWidth={lit('pipe') || lit('two') ? 2.8 : 1.8}
            fill={lit('two') ? accent : undefined}
          />
          <T x={391} y={240} size={16} mono fill={lit('two') ? accent : INK}>
            raw
          </T>
          <T x={391} y={266} size={16} mono fill={lit('two') ? accent : INK}>
            AIMessage
          </T>
        </>
      ) : null}

      {/* reading .content off the object: a slot that is not there */}
      {fails && step !== 'raw' ? (
        <>
          <SketchRect seedKey="m/content" x={334} y={214} w={112} h={30} rounded dashed stroke={danger} strokeWidth={2.2} />
          <T x={391} y={227} size={16} mono fill={danger} weight={600}>
            .content ✗
          </T>
        </>
      ) : null}
    </svg>
  );
}

export type SwitchboardStep = 'map' | 'full';
export type SwitchboardMark = 'mould' | 'slip' | 'bare';

const ROWS: { method: string; sends: string; gets: string; gets2?: string; mark: SwitchboardMark }[] = [
  { method: 'json_schema', sends: 'schema + strict', gets: 'content', mark: 'mould' },
  { method: 'functionCalling', sends: 'tool + tool_choice', gets: 'tool_calls', mark: 'slip' },
  { method: 'jsonMode', sends: 'แค่บอก "ตอบ JSON"', gets: 'content', gets2: 'ช่องเอง', mark: 'bare' },
];

/** The three ways a schema reaches the provider: what we send on the left, what comes back on the right. */
export function Switchboard({
  step,
  highlight,
  fails = false,
}: {
  step: SwitchboardStep;
  highlight?: SwitchboardMark;
  /** The jsonMode row: no schema was sent, so the field names are the model's own. */
  fails?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const full = step === 'full';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="สามวิธีส่ง schema: json_schema, functionCalling, jsonMode" fontFamily="var(--rs-font)">
      {ROWS.map((row, index) => {
        const y = 18 + index * 106;
        const lit = highlight === row.mark;
        const bad = fails && row.mark === 'bare';
        const edge = bad ? danger : lit ? accent : INK;
        const edgeWidth = bad || lit ? 2.8 : 1.6;
        return (
          <g key={row.method}>
            <SketchRect seedKey={`s/left/${index}`} x={16} y={y} w={248} h={84} rounded stroke={edge} strokeWidth={edgeWidth} fill={lit ? accent : undefined} />
            <T x={140} y={y + 30} size={17} mono fill={bad ? danger : INK} weight={lit ? 600 : undefined}>
              {row.method}
            </T>
            {full ? (
              <T x={140} y={y + 60} size={16} fill={lit ? INK : MUTED}>
                {row.sends}
              </T>
            ) : null}
            <SketchArrow seedKey={`s/arrow/${index}`} x1={266} y1={y + 42} x2={298} y2={y + 42} stroke={bad ? danger : lit ? accent : INK} strokeWidth={bad || lit ? 2.4 : 1.8} />
            <SketchRect seedKey={`s/right/${index}`} x={302} y={y} w={142} h={84} rounded stroke={edge} strokeWidth={edgeWidth} fill={lit ? accent : undefined} />
            <T x={373} y={bad && row.gets2 ? y + 30 : y + 42} size={16} mono fill={bad ? danger : INK}>
              {row.gets}
            </T>
            {bad && row.gets2 ? (
              <T x={373} y={y + 60} size={16} fill={danger} weight={600}>
                {row.gets2} ✗
              </T>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
