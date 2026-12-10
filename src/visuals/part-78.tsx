// Part 78's three drawings, one per topic.
// `OrderSheet`: the order folder of one thread — its channels, and the value each one holds once
// the schema has filled its default or `invoke` has written a value.
// `ToolLane`: the folder, the tool that opens it through `runtime.state`, and the kitchen, which
// only ever receives the string the tool returns.
// `ThreadDrawer`: the drawer that keeps the folder for a thread id between rounds, and what is
// left when there is no drawer.
// The values are the ones lesson 84 and this Part's probe programs really printed (2026-12-04,
// langchain 1.6.9, @langchain/langgraph 1.7.6): u-42 / pro / 1, `guest` / `free` / `0` as defaults,
// and `4 ใบ` is the four messages of the first round (question, tool call, tool answer, reply).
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
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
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

/* ------------------------------------------------------------------ OrderSheet */

export type SheetStep = 'messages' | 'added' | 'defaults' | 'sent';
export type SheetMark = 'messages' | 'userId' | 'plan' | 'count';

type Channel = { name: string; mark: SheetMark; cy: number };

/** The folder's channels, top to bottom, always in the same place. */
const CHANNELS: Channel[] = [
  { name: 'messages', mark: 'messages', cy: 100 },
  { name: 'userId', mark: 'userId', cy: 152 },
  { name: 'plan', mark: 'plan', cy: 204 },
  { name: 'conversationCount', mark: 'count', cy: 256 },
];

/** What each channel holds at a step. `null` = the channel is not declared yet, so it is not drawn. */
function sheetValue(mark: SheetMark, step: SheetStep): string | null {
  if (mark === 'messages') return '4 ใบ';
  if (step === 'messages') return null;
  if (step === 'added') return '—';
  if (step === 'defaults') return mark === 'userId' ? 'guest' : mark === 'plan' ? 'free' : '0';
  return mark === 'userId' ? 'u-42' : mark === 'plan' ? 'pro' : '1';
}

/**
 * The folder of one thread. `step` adds the channels the schema declares, then the values their
 * defaults fill, then the values `invoke` sent; `highlight` marks the channel under discussion.
 */
export function OrderSheet({ step, highlight }: { step: SheetStep; highlight?: SheetMark }) {
  const accent = roleColour('accent');
  // The folder grows as channels are declared; the channels themselves never move.
  const height = step === 'messages' ? 136 : 268;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="แฟ้มออเดอร์ของ thread หนึ่งใบ มีช่อง messages กับช่องที่ stateSchema เพิ่มให้ พร้อมค่าของแต่ละช่อง"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="os/folder" x={14} y={16} w={432} h={height} rounded stroke={INK} strokeWidth={1.4} />
      <T x={230} y={46}>
        แฟ้มออเดอร์
      </T>

      {CHANNELS.map((channel) => {
        const value = sheetValue(channel.mark, step);
        if (value === null) return null;
        const lit = highlight === channel.mark;
        const added = step === 'added' && channel.mark !== 'messages';
        const written = step === 'sent';
        const stroke = lit || added ? accent : INK;
        return (
          <g key={`ch-${channel.mark}`}>
            <SketchRect
              seedKey={`os/row/${channel.mark}`}
              x={32}
              y={channel.cy - 16}
              w={396}
              h={32}
              rounded
              stroke={stroke}
              strokeWidth={lit ? 2.4 : added ? 1.8 : 1.2}
              fill={lit || added ? accent : undefined}
              fillOpacity={lit ? 0.14 : added ? 0.08 : undefined}
            />
            <T x={44} y={channel.cy} anchor="start">
              {channel.name}
            </T>
            <T
              x={416}
              y={channel.cy}
              anchor="end"
              fill={lit || written ? accent : step === 'defaults' ? MUTED : INK}
              weight={lit || written ? 600 : undefined}
            >
              {value}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ ToolLane */

export type ReadStep = 'gap' | 'param' | 'read' | 'back';
export type ReadMark = 'param' | 'state' | 'string';

const READ_STEPS: ReadStep[] = ['gap', 'param', 'read', 'back'];

const LANE_ROWS = [
  { name: 'messages', cy: 100 },
  { name: 'userId', cy: 152 },
  { name: 'plan', cy: 204 },
  { name: 'conversationCount', cy: 256 },
];

/**
 * The three players of topic 2. `gap` is the folder and the kitchen with no tool; `param` adds the
 * tool and its runtime, `read` the arrow that reads the folder, `back` the string that reaches the
 * kitchen. `danger` is the run with no schema declared: the folder has no `userId`, so the tool
 * sends `{}`.
 */
export function ToolLane({ step, highlight, danger = false }: { step: ReadStep; highlight?: ReadMark; danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const at = (wanted: ReadStep) => READ_STEPS.indexOf(step) >= READ_STEPS.indexOf(wanted);
  const lit = (mark: ReadMark) => highlight === mark;
  const foldStroke = danger ? dangerColour : INK;

  const rows = danger ? LANE_ROWS.slice(0, 2) : LANE_ROWS;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="แฟ้มออเดอร์ที่ tool อ่านผ่าน runtime.state แล้วส่งข้อความกลับเข้าครัว"
      fontFamily="var(--rs-font)"
    >
      {/* The folder: the only thing the tool opens. */}
      <SketchRect
        seedKey="tl/folder"
        x={14}
        y={24}
        w={200}
        h={danger ? 160 : 246}
        rounded
        stroke={foldStroke}
        strokeWidth={danger ? 2.2 : 1.4}
      />
      <T x={114} y={48} fill={foldStroke}>
        แฟ้มออเดอร์
      </T>
      {rows.map((row) => {
        const read = lit('state') && !danger && row.name === 'userId';
        const missing = danger && row.name === 'userId';
        const stroke = missing ? dangerColour : read ? accent : INK;
        return (
          <g key={`tl-${row.name}`}>
            <SketchRect
              seedKey={`tl/row/${row.name}`}
              x={24}
              y={row.cy - 16}
              w={180}
              h={32}
              rounded
              stroke={stroke}
              strokeWidth={read || missing ? 2.4 : 1.2}
              fill={read ? accent : missing ? dangerColour : undefined}
              fillOpacity={read ? 0.14 : missing ? 0.1 : undefined}
            />
            <T x={34} y={row.cy} anchor="start" fill={missing ? dangerColour : read ? accent : INK} weight={read || missing ? 600 : undefined}>
              {row.name}
            </T>
            {missing ? (
              <T x={196} y={row.cy} anchor="end" fill={dangerColour} weight={600}>
                undefined
              </T>
            ) : null}
          </g>
        );
      })}

      {/* The kitchen: it never opens the folder. With no tool, the questions reach it directly. */}
      <SketchRect seedKey="tl/kitchen" x={282} y={220} w={164} h={88} rounded stroke={INK} strokeWidth={1.4} />
      <T x={364} y={252}>
        ครัว (LLM)
      </T>
      <T x={364} y={284} fill={danger ? dangerColour : lit('string') ? accent : MUTED} weight={danger || lit('string') ? 600 : undefined}>
        {danger ? '{}' : at('back') ? 'string' : 'messages'}
      </T>

      {/* No tool yet: the four messages the agent sends are all the kitchen gets. */}
      {step === 'gap' && !danger ? (
        <SketchArrow seedKey="tl/arrow-messages" x1={218} y1={100} x2={278} y2={244} stroke={MUTED} strokeWidth={1.6} />
      ) : null}

      {/* The tool: the second parameter is the runtime, which carries `state`. */}
      {at('param') || danger ? (
        <>
          <SketchRect
            seedKey="tl/tool"
            x={282}
            y={40}
            w={164}
            h={110}
            rounded
            stroke={lit('param') ? accent : INK}
            strokeWidth={lit('param') ? 2.4 : 1.4}
          />
          <T x={364} y={66}>
            tool
          </T>
          <T x={364} y={92} mono>
            read_user_state
          </T>
          <T x={364} y={118} fill={lit('param') ? accent : MUTED} weight={lit('param') ? 600 : undefined}>
            runtime
          </T>
        </>
      ) : null}

      {/* Folder → tool: `runtime.state`. */}
      {danger || at('read') ? (
        <>
          <SketchArrow
            seedKey="tl/arrow-state"
            x1={208}
            y1={100}
            x2={278}
            y2={100}
            stroke={danger ? dangerColour : lit('state') ? accent : INK}
            strokeWidth={danger || lit('state') ? 2.2 : 1.4}
          />
          <T x={243} y={76} fill={danger ? dangerColour : lit('state') ? accent : INK} weight={lit('state') ? 600 : undefined}>
            state
          </T>
        </>
      ) : null}

      {/* Tool → kitchen: one string. */}
      {danger || at('back') ? (
        <>
          <SketchArrow
            seedKey="tl/arrow-string"
            x1={364}
            y1={154}
            x2={364}
            y2={216}
            stroke={danger ? dangerColour : lit('string') ? accent : INK}
            strokeWidth={danger || lit('string') ? 2.2 : 1.4}
          />
          <T x={378} y={185} anchor="start" fill={danger ? dangerColour : lit('string') ? accent : INK} weight={lit('string') ? 600 : undefined}>
            string
          </T>
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ ThreadDrawer */

export type DrawerStep = 'save' | 'second' | 'open' | 'lost' | 'stuck';
export type DrawerMark = 'threadid';

const DRAWER_STEPS: DrawerStep[] = ['save', 'second', 'open', 'lost', 'stuck'];

const DRAWER_ROWS = [
  { name: 'userId', cy: 218, value: 'u-42' },
  { name: 'plan', cy: 250, value: 'pro' },
  { name: 'conversationCount', cy: 282, value: '1' },
];

/**
 * The drawer of thread ids. `step` writes the folder on round 1, keeps it for round 2, opens it
 * with `getState`; `lost` leaves the dashed place where the drawer would be; `stuck` shows the
 * count that never moves.
 */
export function ThreadDrawer({ step, highlight }: { step: DrawerStep; highlight?: DrawerMark }) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const at = (wanted: DrawerStep) => DRAWER_STEPS.indexOf(step) >= DRAWER_STEPS.indexOf(wanted);

  const lost = step === 'lost';
  const stuck = step === 'stuck';
  const opened = at('open') && !lost && !stuck;
  const threadLit = highlight === 'threadid';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="โค้ดเราเรียก agent สองรอบ ลิ้นชักเก็บแฟ้มออเดอร์ของ thread_id ไว้ให้รอบที่สอง และ getState เปิดดูได้"
      fontFamily="var(--rs-font)"
    >
      {/* Our code: the only thing that calls `invoke`. */}
      <SketchRect seedKey="td/code" x={14} y={14} w={176} h={52} rounded stroke={INK} strokeWidth={1.4} />
      <T x={102} y={40}>
        โค้ดเรา
      </T>

      {/* Round 1 writes the folder; round 2 sends only the message. */}
      <SketchArrow
        seedKey="td/round1"
        x1={56}
        y1={68}
        x2={56}
        y2={lost ? 154 : 104}
        stroke={lost ? dangerColour : accent}
        strokeWidth={lost ? 2.2 : 2}
      />
      <T x={68} y={86} anchor="start" fill={lost ? dangerColour : accent}>
        รอบ 1
      </T>
      {at('second') && !lost ? (
        <>
          <SketchArrow seedKey="td/round2" x1={126} y1={68} x2={126} y2={104} stroke={accent} strokeWidth={2} />
          <T x={138} y={86} anchor="start" fill={accent}>
            รอบ 2
          </T>
        </>
      ) : null}

      {lost ? (
        // No checkpointer: the place is there, the folder is not.
        <>
          <SketchRect seedKey="td/sheet" x={26} y={160} w={408} h={146} rounded stroke={dangerColour} strokeWidth={2} dashed />
          <T x={230} y={233} fill={dangerColour}>
            ไม่มีลิ้นชัก
          </T>
        </>
      ) : (
        <>
          {/* The drawer: one slot per thread id. */}
          <SketchRect seedKey="td/drawer" x={14} y={108} w={432} h={208} rounded stroke={INK} strokeWidth={1.4} />
          <T x={30} y={133} anchor="start">
            ลิ้นชัก
          </T>
          <SketchRect
            seedKey="td/thread"
            x={150}
            y={118}
            w={150}
            h={30}
            rounded
            stroke={threadLit ? accent : INK}
            strokeWidth={threadLit ? 2.4 : 1.2}
            fill={threadLit ? accent : undefined}
            fillOpacity={threadLit ? 0.14 : undefined}
          />
          <T x={225} y={133} fill={threadLit ? accent : INK} weight={threadLit ? 600 : undefined} mono>
            state-demo-1
          </T>
          {opened ? (
            <>
              <SketchRect seedKey="td/getstate" x={320} y={118} w={116} h={30} rounded stroke={INK} strokeWidth={1.2} />
              <T x={378} y={133} mono>
                getState
              </T>
            </>
          ) : null}

          <SketchRect seedKey="td/sheet" x={26} y={160} w={408} h={146} rounded stroke={INK} strokeWidth={1.2} />
          <T x={230} y={182} fill={MUTED}>
            แฟ้มออเดอร์
          </T>
          {DRAWER_ROWS.map((row) => {
            const counted = stuck && row.name === 'conversationCount';
            return (
              <g key={`td-${row.name}`}>
                <T x={40} y={row.cy} anchor="start">
                  {row.name}
                </T>
                <T x={420} y={row.cy} anchor="end" fill={counted ? dangerColour : accent} weight={600}>
                  {counted ? '1 → 1 → 1' : row.value}
                </T>
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
}
