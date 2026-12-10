// Part 11's drawings: the three hand-written steps folded into one call (Fold), and the three ways
// a schema travels to the model (Routes).
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

const FIELDS = ['name', 'age', 'grade', 'subjects'];
const STEPS = ['ขอ JSON', 'JSON.parse', 'ตรวจ safeParse'];
const STEP_Y = [86, 144, 202];

export type FoldStep = 'hand' | 'one' | 'raw';
export type FoldMark = 'schema' | 'wrapper' | 'result' | 'raw' | 'both';

/**
 * `hand` draws the three steps we wrote ourselves between the schema and the object; `one` puts the
 * same three steps inside one `withStructuredOutput(schema)` box; `raw` adds the second outlet,
 * `raw` (an AIMessage) beside `parsed` (the object).
 */
export function Fold({ step, highlight, fails = false }: { step: FoldStep; highlight?: FoldMark; fails?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const boxed = step !== 'hand';
  const both = highlight === 'both';
  const lit = (mark: FoldMark) => highlight === mark || (both && (mark === 'result' || mark === 'raw'));
  const edge = (mark: FoldMark, base = INK, baseWidth = 1.7) => (lit(mark) ? accent : base);
  const width = (mark: FoldMark, base = 1.7) => (lit(mark) ? 2.7 : base);

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="schema วิ่งเข้า withStructuredOutput แล้วออกมาเป็น object" fontFamily="var(--rs-font)">
      {/* the schema we still write ourselves */}
      <T x={62} y={70} mono weight={700}>
        schema
      </T>
      <SketchRect seedKey="f/schema" x={12} y={84} w={100} h={168} rounded stroke={edge('schema')} strokeWidth={width('schema')} fill={lit('schema') ? accent : undefined} />
      {FIELDS.map((field, index) => (
        <T key={field} x={24} y={116 + index * 28} mono anchor="start">
          {field}
        </T>
      ))}

      {/* the three steps: separate boxes when we wrote them, inside one box when LangChain does */}
      {boxed ? (
        <>
          <T x={230} y={52} mono fill={lit('wrapper') ? accent : INK} weight={lit('wrapper') ? 700 : undefined}>
            withStructuredOutput
          </T>
          <SketchRect seedKey="f/box" x={132} y={66} w={196} h={200} rounded stroke={edge('wrapper')} strokeWidth={width('wrapper', 2.1)} fill={lit('wrapper') ? accent : undefined} />
        </>
      ) : (
        <T x={230} y={52} fill={MUTED}>
          เขียนเองทุกขั้น
        </T>
      )}
      {STEPS.map((label, index) => {
        const y = STEP_Y[index];
        return (
          <g key={label}>
            <SketchRect seedKey={`f/step/${index}`} x={148} y={y} w={164} h={44} rounded stroke={boxed ? MUTED : INK} strokeWidth={boxed ? 1.2 : 1.7} />
            <T x={230} y={y + 22} mono={index === 1} fill={boxed ? MUTED : INK}>
              {label}
            </T>
            {!boxed && index < STEPS.length - 1 ? <SketchArrow seedKey={`f/down/${index}`} x1={230} y1={y + 46} x2={230} y2={y + 58} stroke={INK} strokeWidth={1.7} /> : null}
          </g>
        );
      })}
      <SketchArrow seedKey="f/in" x1={114} y1={168} x2={boxed ? 130 : 146} y2={168} stroke={edge('schema')} strokeWidth={lit('schema') ? 2.3 : 1.7} />

      {/* what comes out: the object, and with includeRaw the message beside it */}
      <SketchArrow seedKey="f/out" x1={boxed ? 330 : 314} y1={168} x2={342} y2={168} stroke={edge('result')} strokeWidth={lit('result') ? 2.3 : 1.7} />
      <T x={396} y={70} mono fill={fails && step === 'raw' ? danger : edge('result')} weight={lit('result') ? 700 : undefined}>
        {step === 'raw' ? 'parsed' : 'object'}
      </T>
      <SketchRect
        seedKey="f/object"
        x={344}
        y={84}
        w={104}
        h={168}
        rounded
        stroke={fails && step === 'raw' ? danger : edge('result')}
        strokeWidth={fails && step === 'raw' ? 2.7 : width('result')}
        fill={lit('result') ? accent : undefined}
      />
      {fails && step === 'raw' ? (
        <T x={396} y={168} mono size={22} fill={danger} weight={700}>
          null
        </T>
      ) : (
        FIELDS.map((field, index) => (
          <T key={field} x={356} y={116 + index * 28} mono anchor="start">
            {field}
          </T>
        ))
      )}

      {step === 'raw' ? (
        <>
          <SketchArrow seedKey="f/out-raw" x1={330} y1={291} x2={342} y2={291} stroke={edge('raw')} strokeWidth={lit('raw') ? 2.3 : 1.7} />
          <SketchRect seedKey="f/raw" x={344} y={264} w={104} h={54} rounded stroke={edge('raw')} strokeWidth={width('raw')} fill={lit('raw') ? accent : undefined} />
          <T x={396} y={278} mono fill={edge('raw')} weight={lit('raw') ? 700 : undefined}>
            raw
          </T>
          <T x={396} y={304} mono>
            AIMessage
          </T>
        </>
      ) : null}

      {/* reading .content off the object: a slot that is not there */}
      {fails && step !== 'raw' ? (
        <>
          <SketchRect seedKey="f/content" x={344} y={264} w={104} h={34} rounded dashed stroke={danger} strokeWidth={2.2} />
          <T x={396} y={281} mono fill={danger} weight={600}>
            .content ✗
          </T>
        </>
      ) : null}
    </svg>
  );
}

export type RoutesMark = 'mould' | 'slip' | 'bare';

const ROWS: { method: string; sends: string; gets: string; mark: RoutesMark }[] = [
  { method: 'json_schema', sends: 'schema + strict', gets: 'content', mark: 'mould' },
  { method: 'functionCalling', sends: 'tool + tool_choice', gets: 'tool_calls', mark: 'slip' },
  { method: 'jsonMode', sends: 'แค่บอก JSON', gets: 'content', mark: 'bare' },
];

/**
 * The three routes a schema can take: `names` lists them, `full` adds what each sends and what
 * comes back. `fails` turns the jsonMode row red with the field names the model chose itself.
 */
export function Routes({ step = 'full', highlight, fails = false }: { step?: 'names' | 'full'; highlight?: RoutesMark; fails?: boolean }) {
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
        const width = bad || lit ? 2.7 : 1.6;
        const two = bad || (lit && row.mark === 'bare');
        return (
          <g key={row.method}>
            <SketchRect seedKey={`r/left/${index}`} x={16} y={y} w={200} h={82} rounded stroke={edge} strokeWidth={width} fill={lit ? accent : undefined} />
            <T x={116} y={full ? y + 28 : y + 41} mono fill={bad ? danger : INK} weight={lit ? 700 : undefined}>
              {row.method}
            </T>
            {full ? (
              <T x={116} y={y + 56} fill={lit ? INK : MUTED}>
                {row.sends}
              </T>
            ) : null}
            {full ? (
              <>
                <SketchArrow seedKey={`r/arrow/${index}`} x1={220} y1={y + 41} x2={302} y2={y + 41} stroke={bad ? danger : lit ? accent : INK} strokeWidth={bad || lit ? 2.3 : 1.7} />
                <SketchRect seedKey={`r/right/${index}`} x={306} y={y} w={138} h={82} rounded stroke={edge} strokeWidth={width} fill={lit ? accent : undefined} />
                <T x={375} y={two ? y + 32 : y + 41} mono fill={bad ? danger : INK}>
                  {row.gets}
                </T>
                {two ? (
                  <T x={375} y={y + 58} mono fill={bad ? danger : MUTED} weight={bad ? 600 : undefined}>
                    {bad ? 'ช่องเอง ✗' : 'ชื่อช่องเอง'}
                  </T>
                ) : null}
              </>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
