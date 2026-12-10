// Part 18's drawings: the agent's exit (shut for invoke, open for the stream), one item of the
// stream cut into chunk and metadata, the belt that carries the model's words and the tool's
// JSON, the chunk that asks for a tool, and the ledger of the steps that finished (updates).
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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/**
 * `closed`: `invoke` — a hatch on the agent's wall, nothing comes out until the loop ends.
 * `open`: `agent.stream` — chunks leave the hatch one at a time and reach our loop.
 * `danger`: the Promise was never awaited, so what our loop holds is not a stream.
 */
export function Outlet({ step, highlight, danger = false }: { step: 'closed' | 'open'; highlight?: 'exit'; danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const open = step === 'open' && !danger;
  const exit = danger ? dangerC : open ? accent : INK;
  const method = danger || open ? 'for await' : 'invoke';
  return (
    <Svg
      label={
        open
          ? 'agent ทางซ้ายส่งก้อนออกมาทีละก้อนให้โค้ดของเราทางขวา'
          : 'agent ทางซ้ายปิดทางออกไว้ โค้ดของเราไม่ได้อะไรจนลูปจบ'
      }
    >
      {/* the agent and its two stations */}
      <SketchRect seedKey="ol/frame" x={12} y={18} w={196} h={294} rounded stroke={INK} strokeWidth={1.6} />
      <T x={30} y={46} anchor="start" size={18} weight={700}>
        agent
      </T>

      <SketchRect seedKey="ol/kitchen" x={28} y={66} w={164} h={72} rounded stroke={INK} strokeWidth={1.4} />
      <T x={110} y={90}>ครัว</T>
      <T x={110} y={118} mono size={16}>
        model_request
      </T>

      <SketchRect seedKey="ol/store" x={28} y={196} w={164} h={72} rounded stroke={INK} strokeWidth={1.4} />
      <T x={110} y={220} size={16}>
        ห้องเก็บของ
      </T>
      <T x={110} y={248} mono size={16}>
        tools
      </T>

      <SketchArrow seedKey="ol/ask" x1={80} y1={144} x2={80} y2={190} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="ol/back" x1={140} y1={190} x2={140} y2={144} stroke={INK} strokeWidth={1.6} />

      {/* the hatch on the wall */}
      <SketchRect
        seedKey="ol/hatch"
        x={202}
        y={124}
        w={12}
        h={52}
        rounded
        stroke={exit}
        strokeWidth={highlight === 'exit' ? 4 : 2.4}
        fill={open ? undefined : exit}
      />

      {open ? (
        <>
          <T x={278} y={200} size={16} fill={MUTED}>
            ทีละก้อน
          </T>
          {[0, 1, 2].map((i) => (
            <SketchRect key={i} seedKey={`ol/chunk/${i}`} x={222 + i * 36} y={126} w={30} h={48} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
          ))}
        </>
      ) : danger ? (
        <>
          <SketchRect seedKey="ol/promise" x={222} y={118} w={104} h={64} rounded stroke={dangerC} strokeWidth={2.2} />
          <T x={274} y={150} mono size={16} fill={dangerC} weight={700}>
            Promise
          </T>
          <T x={274} y={204} size={16} fill={dangerC}>
            ยังไม่ใช่สาย
          </T>
        </>
      ) : (
        <T x={282} y={150} size={17} fill={MUTED}>
          รอจบทั้งลูป
        </T>
      )}

      {/* our code, holding the loop */}
      <SketchRect seedKey="ol/code" x={334} y={112} w={114} h={76} rounded stroke={INK} strokeWidth={1.4} />
      <T x={391} y={136} size={16}>
        โค้ดเรา
      </T>
      <T x={391} y={166} mono size={16}>
        {method}
      </T>
    </Svg>
  );
}

/** One item of the stream: the chunk and its text on the left, the metadata that says where it came from on the right. */
export function Pair({ step }: { step: 'pair' | 'node' }) {
  const secondary = roleColour('secondary');
  const accent = roleColour('accent');
  const nodeOn = step === 'node';
  return (
    <Svg label="หนึ่งก้อนมีสองส่วน: chunk กับข้อความของมัน และ metadata ที่บอกว่ามาจากขั้นไหน">
      <SketchRect seedKey="pr/box" x={12} y={60} w={436} h={220} rounded stroke={INK} strokeWidth={1.6} />
      <SketchLine seedKey="pr/divider" x1={230} y1={74} x2={230} y2={266} stroke={MUTED} strokeWidth={1.2} />

      <T x={121} y={94} size={18} weight={700} fill={secondary}>
        chunk
      </T>
      <T x={121} y={130} mono size={16}>
        AIMessageChunk
      </T>
      <T x={121} y={180} mono size={16}>
        text
      </T>
      <T x={121} y={212} size={16} fill={MUTED}>
        {'"เรื่องตลก…"'}
      </T>

      <T x={339} y={94} size={18} weight={700} fill={secondary}>
        metadata
      </T>
      <T x={339} y={130} mono size={16}>
        langgraph_node
      </T>
      <T x={339} y={180} mono size={16} fill={nodeOn ? accent : MUTED} weight={nodeOn ? 700 : undefined}>
        model_request
      </T>
      <T x={339} y={212} mono size={16} fill={nodeOn ? accent : MUTED} weight={nodeOn ? 700 : undefined}>
        tools
      </T>
    </Svg>
  );
}

/**
 * The one line of `messages`: three items with their node as a tag. `plain` hides the tags (what a
 * reader sees without reading `metadata`); `danger` marks the tool's JSON that came out with the words.
 */
export function Belt({ highlight, plain = false, danger = false }: { highlight?: 'text' | 'node'; plain?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const secondary = roleColour('secondary');
  const cards = [
    { tag: 'model_request', mark: '"…"', note: 'คำของโมเดล' },
    { tag: 'tools', mark: '{…}', note: 'ผลของ tool' },
    { tag: 'model_request', mark: '"144"', note: 'คำของโมเดล' },
  ];
  return (
    <Svg label="สาย messages มีสามก้อน: คำของโมเดล ผลของ tool แล้วคำของโมเดลอีกก้อน">
      <T x={230} y={22} size={17} weight={700}>
        สาย messages
      </T>
      <SketchLine seedKey="bl/belt" x1={20} y1={228} x2={440} y2={228} stroke={MUTED} strokeWidth={2.5} />
      {cards.map((card, i) => {
        const x = 14 + i * 146;
        const bad = danger && i === 1;
        const tagFill = plain ? MUTED : bad ? dangerC : highlight === 'node' ? accent : secondary;
        const markFill = bad ? dangerC : highlight === 'text' ? accent : INK;
        return (
          <g key={i}>
            <T x={x + 70} y={62} mono size={16} fill={tagFill} weight={700}>
              {plain ? '?' : card.tag}
            </T>
            <SketchRect seedKey={`bl/card/${i}`} x={x} y={88} w={140} h={90} rounded stroke={bad ? dangerC : INK} strokeWidth={bad ? 2.4 : 1.6} />
            <T x={x + 70} y={133} mono size={16} fill={markFill}>
              {card.mark}
            </T>
            {plain ? null : (
              <T x={x + 70} y={202} size={16} fill={MUTED}>
                {card.note}
              </T>
            )}
          </g>
        );
      })}
    </Svg>
  );
}

/** The chunk that asks for a tool: no text, the tool's name, and its args arriving a piece at a time (or not yet, in `danger`). */
export function ReqChunk({ danger = false }: { danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const secondary = roleColour('secondary');
  return (
    <Svg label="ก้อนที่ขอ tool ไม่มีข้อความ มีชื่อ tool และ args ที่มาทีละท่อน">
      <T x={230} y={26} size={17} weight={700} fill={danger ? dangerC : INK}>
        ก้อนขอ tool
      </T>
      <SketchRect seedKey="rq/card" x={48} y={48} w={364} h={258} rounded stroke={danger ? dangerC : INK} strokeWidth={danger ? 2.4 : 1.6} />
      <T x={230} y={84} mono size={17}>
        text: ""
      </T>
      <T x={230} y={114} size={16} fill={MUTED}>
        ไม่มีข้อความ
      </T>
      <SketchLine seedKey="rq/divider" x1={64} y1={138} x2={396} y2={138} stroke={MUTED} strokeWidth={1.2} />
      <T x={230} y={162} mono size={16} fill={secondary} weight={700}>
        tool_call_chunks
      </T>
      <T x={230} y={194} mono size={16}>
        name: &quot;calculate&quot;
      </T>
      {danger ? (
        <>
          <SketchRect seedKey="rq/empty" x={154} y={212} w={152} h={44} rounded stroke={dangerC} strokeWidth={2} />
          <T x={230} y={234} mono size={16} fill={dangerC} weight={700}>
            args: {'{}'}
          </T>
          <T x={230} y={282} size={16} fill={dangerC}>
            ก้อนแรกยังไม่มี args
          </T>
        </>
      ) : (
        <>
          <SketchRect seedKey="rq/slice1" x={86} y={212} w={140} h={44} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
          <T x={156} y={234} mono size={16} fill={accent} weight={700}>
            {'{"expression"'}
          </T>
          <SketchRect seedKey="rq/slice2" x={234} y={212} w={140} h={44} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
          <T x={304} y={234} mono size={16} fill={accent} weight={700}>
            {':"12 * 12"}'}
          </T>
          <T x={230} y={282} size={16} fill={MUTED}>
            args มาทีละท่อน
          </T>
        </>
      )}
    </Svg>
  );
}

/** `updates`: one row per step that finished, its name and the messages it added. */
export function StepLedger({ highlight, danger = false }: { highlight?: 'key' | 'state'; danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const secondary = roleColour('secondary');
  const rows = [
    { node: 'model_request', message: 'AIMessage (ขอ tool)' },
    { node: 'tools', message: 'ToolMessage (ผล tool)' },
    { node: 'model_request', message: 'AIMessage (2 + 2 = 4)' },
  ];
  const keyOn = highlight === 'key';
  const stateOn = highlight === 'state';
  return (
    <Svg label="updates ให้หนึ่งก้อนต่อหนึ่งขั้น แต่ละก้อนมีชื่อขั้นและข้อความที่เพิ่มเข้ามา">
      <SketchRect seedKey="lg/frame" x={32} y={16} w={396} h={298} rounded stroke={INK} strokeWidth={1.6} />
      <T x={54} y={44} anchor="start" size={17} weight={700}>
        updates
      </T>
      {rows.map((row, i) => {
        const y = 62 + i * 76;
        return (
          <g key={i}>
            <SketchRect seedKey={`lg/row/${i}`} x={48} y={y} w={364} h={64} rounded stroke={keyOn || stateOn ? accent : MUTED} strokeWidth={keyOn || stateOn ? 2.2 : 1.2} />
            <T x={68} y={y + 32} anchor="start" mono size={16} fill={secondary} weight={700}>
              {i + 1}
            </T>
            <T x={92} y={y + 24} anchor="start" mono size={16} fill={keyOn ? accent : INK} weight={keyOn ? 700 : undefined}>
              {row.node}
            </T>
            <T x={92} y={y + 50} anchor="start" size={16} fill={stateOn ? accent : MUTED} weight={stateOn ? 700 : undefined}>
              {row.message}
            </T>
          </g>
        );
      })}
      <T x={230} y={294} mono size={16} fill={danger ? dangerC : MUTED} weight={danger ? 700 : undefined}>
        {danger ? 'chunk.text = undefined' : 'Object.keys(update)'}
      </T>
    </Svg>
  );
}
