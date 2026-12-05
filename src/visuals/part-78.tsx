// Part 78's three drawings.
// `StateSheet`: the order folder of one thread — the channels it has, and the values a
// schema's defaults or an `invoke` put in them. `ToolRead`: the folder, the tool that
// reads it through `runtime.state`, and the kitchen, which only ever sees a string.
// `ThreadDrawer`: the drawer that keeps the folder between rounds, the concept card that
// has to be handed over every round, and the compute of `getState`.
// Every value is one the lesson and this Part's own scripts really printed (2026-12-04,
// langchain 1.6.9, @langchain/langgraph 1.7.6).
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

/* ------------------------------------------------------------------ StateSheet */

export type SheetStep = 'file' | 'fields' | 'defaults' | 'sent';
export type SheetMark = 'messages' | 'userId' | 'plan' | 'count';

type Channel = { name: string; mark: SheetMark; cy: number };

/** The folder's channels: `messages` is there from the start, the three custom ones are added. */
const CHANNELS: Channel[] = [
  { name: 'messages', mark: 'messages', cy: 118 },
  { name: 'userId', mark: 'userId', cy: 160 },
  { name: 'plan', mark: 'plan', cy: 202 },
  { name: 'conversationCount', mark: 'count', cy: 244 },
];

const SHEET_STEPS: SheetStep[] = ['file', 'fields', 'defaults', 'sent'];

/** The value each channel shows, per step. `null` = the channel is not declared yet. */
function sheetValue(channel: Channel, step: SheetStep, danger: boolean): string | null {
  if (channel.mark === 'messages') return '4 ใบ';
  if (step === 'file') return null;
  if (channel.mark === 'userId') {
    if (danger && step !== 'fields') return 'undefined';
    if (step === 'fields') return '—';
    return step === 'sent' ? 'u-42' : 'guest';
  }
  if (channel.mark === 'plan') {
    if (step === 'fields') return '—';
    return step === 'sent' ? 'pro' : 'free';
  }
  if (step === 'fields') return '—';
  return step === 'sent' ? '1' : '0';
}

const SHEET_CAPTION: Record<SheetStep, string> = {
  file: 'ช่องเดียวที่มี',
  fields: 'เพิ่มอีก 3 ช่อง',
  defaults: 'ค่าเริ่มต้นใน schema',
  sent: 'ค่าที่ invoke ส่งมา',
};

export function StateSheet({
  step,
  highlight,
  danger = false,
}: {
  step: SheetStep;
  highlight?: SheetMark;
  /** The channel a mistake leaves without a value. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const at = (wanted: SheetStep) => SHEET_STEPS.indexOf(step) >= SHEET_STEPS.indexOf(wanted);
  const caption = danger
    ? 'ช่องที่ไม่มี .default() = undefined'
    : highlight === 'messages'
      ? 'ช่องที่ agent ต่อท้ายให้เอง'
      : SHEET_CAPTION[step];

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="แฟ้มออเดอร์ของ thread หนึ่งใบ มีช่อง messages กับช่องที่ stateSchema เพิ่มให้ พร้อมค่าของแต่ละช่อง"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="ss/drawer" x={14} y={10} w={432} h={38} rounded stroke={INK} strokeWidth={1.4} />
      <T x={230} y={29}>
        ลิ้นชัก · state-demo-1
      </T>

      <SketchRect seedKey="ss/sheet" x={14} y={60} w={432} h={222} rounded stroke={INK} strokeWidth={1.4} />
      <T x={230} y={82}>
        แฟ้มออเดอร์
      </T>

      {CHANNELS.map((channel) => {
        const declared = channel.mark === 'messages' || at('fields');
        if (!declared) return null;
        const value = sheetValue(channel, step, danger);
        const lit = highlight === channel.mark;
        const missing = danger && channel.mark === 'userId';
        const added = step === 'fields' && channel.mark !== 'messages' && !highlight;
        const stroke = missing ? dangerColour : lit || added ? accent : INK;
        return (
          <g key={`ch-${channel.mark}`}>
            <SketchRect
              seedKey={`ss/row/${channel.mark}`}
              x={26}
              y={channel.cy - 14}
              w={408}
              h={28}
              rounded
              stroke={stroke}
              strokeWidth={lit || missing ? 2.4 : added ? 1.8 : 1.2}
              fill={lit || added ? accent : undefined}
              fillOpacity={lit ? 0.14 : added ? 0.08 : undefined}
            />
            <T x={40} y={channel.cy} anchor="start">
              {channel.name}
            </T>
            {value === null ? null : (
              <T
                x={420}
                y={channel.cy}
                anchor="end"
                fill={missing ? dangerColour : step === 'defaults' && !lit ? MUTED : lit ? accent : INK}
                weight={missing || (lit && step === 'sent') ? 600 : undefined}
              >
                {value}
              </T>
            )}
          </g>
        );
      })}

      <T x={230} y={310} fill={MUTED}>
        {caption}
      </T>
    </svg>
  );
}

/* ------------------------------------------------------------------ ToolRead */

export type ReadStep = 'tool' | 'param' | 'read' | 'back';
export type ReadMark = 'param' | 'state' | 'string';

const READ_STEPS: ReadStep[] = ['tool', 'param', 'read', 'back'];

export function ToolRead({
  step,
  highlight,
  danger = false,
}: {
  step: ReadStep;
  highlight?: ReadMark;
  /** The tool that was declared no schema: the folder has one channel and the tool sends `{}`. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const at = (wanted: ReadStep) => READ_STEPS.indexOf(step) >= READ_STEPS.indexOf(wanted);
  const lit = (mark: ReadMark) => highlight === mark;

  const rows = danger
    ? [{ name: 'messages', value: '4 ใบ', cy: 110 }]
    : [
        { name: 'messages', value: '4 ใบ', cy: 110 },
        { name: 'userId', value: 'u-42', cy: 146 },
        { name: 'plan', value: 'pro', cy: 182 },
        { name: 'conversationCount', value: '1', cy: 218 },
      ];

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="แฟ้มออเดอร์ที่ tool อ่านผ่าน runtime.state แล้วส่งข้อความกลับเข้าครัว"
      fontFamily="var(--rs-font)"
    >
      {/* The folder and its channels. */}
      <SketchRect
        seedKey="tr/sheet"
        x={14}
        y={40}
        w={220}
        h={danger ? 104 : 212}
        rounded
        stroke={danger ? dangerColour : INK}
        strokeWidth={danger ? 2.2 : 1.4}
      />
      <T x={124} y={62} fill={danger ? dangerColour : INK}>
        แฟ้มออเดอร์
      </T>
      {rows.map((row) => {
        const stateLit = lit('state') && !danger && row.name === 'userId';
        const stroke = stateLit ? accent : danger ? dangerColour : INK;
        return (
          <g key={`r-${row.name}`}>
            <SketchRect
              seedKey={`tr/row/${row.name}`}
              x={24}
              y={row.cy - 13}
              w={200}
              h={26}
              rounded
              stroke={stroke}
              strokeWidth={stateLit ? 2.4 : 1.2}
              fill={stateLit ? accent : undefined}
              fillOpacity={stateLit ? 0.14 : undefined}
            />
            <T x={34} y={row.cy} anchor="start" fill={danger ? dangerColour : INK}>
              {row.name}
            </T>
            <T x={214} y={row.cy} anchor="end" fill={stateLit ? accent : INK} weight={stateLit ? 600 : undefined}>
              {row.value}
            </T>
          </g>
        );
      })}
      {danger ? <T x={124} y={166} fill={dangerColour}>{'userId = undefined'}</T> : null}

      {/* The tool: the only thing that opens the folder. */}
      <SketchRect
        seedKey="tr/tool"
        x={286}
        y={40}
        w={160}
        h={116}
        rounded
        stroke={lit('param') ? accent : INK}
        strokeWidth={lit('param') ? 2.4 : 1.4}
      />
      <T x={366} y={66}>tool</T>
      <T x={366} y={92} mono>
        read_user_state
      </T>
      <T x={366} y={126} fill={at('param') ? accent : MUTED} weight={lit('param') ? 600 : undefined}>
        runtime
      </T>

      {/* The kitchen: it never sees the folder, only the string the tool returns. */}
      {at('back') ? (
        <>
          <SketchRect seedKey="tr/kitchen" x={286} y={228} w={160} h={82} rounded stroke={INK} strokeWidth={1.4} />
          <T x={366} y={254}>ครัว LLM</T>
          <T x={366} y={284} fill={danger ? dangerColour : lit('string') ? accent : MUTED} weight={lit('string') ? 600 : undefined}>
            {danger ? '{}' : 'string'}
          </T>
        </>
      ) : null}

      {/* The folder → tool arrow: `runtime.state`. */}
      {at('read') ? (
        <>
          <SketchArrow
            seedKey="tr/arrow-state"
            x1={234}
            y1={110}
            x2={282}
            y2={110}
            stroke={danger ? dangerColour : lit('state') ? accent : INK}
            strokeWidth={lit('state') || danger ? 2.2 : 1.4}
          />
          <T x={260} y={92} fill={danger ? dangerColour : INK}>
            state
          </T>
        </>
      ) : null}

      {/* The tool → kitchen arrow: one string. */}
      {at('back') ? (
        <>
          <SketchArrow
            seedKey="tr/arrow-string"
            x1={366}
            y1={158}
            x2={366}
            y2={224}
            stroke={danger ? dangerColour : lit('string') ? accent : INK}
            strokeWidth={lit('string') || danger ? 2.2 : 1.4}
          />
          <T x={380} y={191} anchor="start" fill={danger ? dangerColour : lit('string') ? accent : INK} weight={lit('string') ? 600 : undefined}>
            JSON
          </T>
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ ThreadDrawer */

export type DrawerStep = 'drawer' | 'first' | 'second' | 'open' | 'count' | 'lost' | 'context';
export type DrawerMark = 'threadid';

const DRAWER_STEPS: DrawerStep[] = ['drawer', 'first', 'second', 'open', 'count', 'lost', 'context'];

const DRAWER_ROWS = [
  { name: 'userId', cy: 220, value: 'u-42', start: 'guest' },
  { name: 'plan', cy: 248, value: 'pro', start: 'free' },
  { name: 'conversationCount', cy: 276, value: '1', start: '0' },
];

export function ThreadDrawer({
  step,
  highlight,
}: {
  step: DrawerStep;
  /** The label the slide is about: the thread id on the drawer. */
  highlight?: DrawerMark;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const at = (wanted: DrawerStep) => DRAWER_STEPS.indexOf(step) >= DRAWER_STEPS.indexOf(wanted);

  const lost = step === 'lost';
  const counted = step === 'count';
  const written = at('first') && !lost;
  const threadLit = highlight === 'threadid';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="โค้ดเราเรียก agent สองรอบ ลิ้นชักของ thread เก็บแฟ้มออเดอร์ไว้ให้รอบที่สอง และการ์ด context ที่ต้องยื่นทุกครั้ง"
      fontFamily="var(--rs-font)"
    >
      {/* Our code: the thing that calls `invoke`. */}
      <SketchRect seedKey="td/code" x={14} y={16} w={236} h={58} rounded stroke={INK} strokeWidth={1.4} />
      <T x={132} y={45}>โค้ดเรา</T>

      {/* The concept card: handed over with every call, kept nowhere. */}
      {at('context') ? (
        <>
          <SketchRect seedKey="td/context" x={270} y={16} w={176} h={58} rounded stroke={INK} strokeWidth={1.4} dashed />
          <T x={358} y={36}>context</T>
          <T x={358} y={60} fill={MUTED}>
            ทุกครั้ง
          </T>
        </>
      ) : null}

      {/* Round 1 writes, round 2 only sends the message: both leave the same code box. */}
      <SketchArrow
        seedKey="td/round1"
        x1={84}
        y1={78}
        x2={84}
        y2={124}
        stroke={written ? accent : MUTED}
        strokeWidth={written ? 2.2 : 1.4}
      />
      <T x={96} y={101} anchor="start" fill={written ? accent : MUTED} size={16}>
        รอบ 1
      </T>
      {at('second') || lost ? (
        <>
          <SketchArrow
            seedKey="td/round2"
            x1={168}
            y1={78}
            x2={168}
            y2={124}
            stroke={lost ? dangerColour : accent}
            strokeWidth={2.2}
            dashed={lost}
          />
          <T x={180} y={101} anchor="start" fill={lost ? dangerColour : accent} size={16}>
            รอบ 2
          </T>
        </>
      ) : null}

      {/* The drawer: one slot per thread id. Missing entirely in the mistake. */}
      <SketchRect
        seedKey="td/drawer"
        x={14}
        y={128}
        w={432}
        h={176}
        rounded
        stroke={lost ? dangerColour : INK}
        strokeWidth={lost ? 2.2 : 1.4}
        dashed={lost}
      />
      <T x={40} y={150} anchor="start" fill={lost ? dangerColour : INK}>
        {lost ? 'ไม่มีลิ้นชัก' : 'ลิ้นชัก'}
      </T>
      {lost ? null : (
        <>
          <SketchRect
            seedKey="td/thread"
            x={168}
            y={132}
            w={132}
            h={30}
            rounded
            stroke={threadLit ? accent : INK}
            strokeWidth={threadLit ? 2.4 : 1.2}
            fill={threadLit ? accent : undefined}
            fillOpacity={threadLit ? 0.14 : undefined}
          />
          <T x={234} y={147} fill={threadLit ? accent : INK} weight={threadLit ? 600 : undefined} mono>
            state-demo-1
          </T>
          {at('open') ? (
            <>
              <SketchRect seedKey="td/getstate" x={310} y={132} w={100} h={30} rounded stroke={INK} strokeWidth={1.2} />
              <T x={360} y={147} mono>
                getState
              </T>
            </>
          ) : null}
        </>
      )}

      {/* The folder in the drawer's slot; with no drawer, the next round starts from the defaults. */}
      {lost ? (
        <>
          <T x={230} y={206} fill={dangerColour}>
            รอบสองเริ่มจากค่าเริ่มต้น
          </T>
          <T x={230} y={244} fill={dangerColour} weight={600} mono>
            guest · free · 0
          </T>
        </>
      ) : (
        <>
          <SketchRect seedKey="td/sheet" x={26} y={172} w={408} h={120} rounded stroke={INK} strokeWidth={1.2} />
          <T x={230} y={192} fill={MUTED}>
            แฟ้มออเดอร์
          </T>
          {DRAWER_ROWS.map((row) => {
            const value = written ? row.value : '—';
            const missed = counted && row.name === 'conversationCount';
            const fill = missed ? dangerColour : written ? accent : MUTED;
            return (
              <g key={`d-${row.name}`}>
                <T x={40} y={row.cy} anchor="start">
                  {row.name}
                </T>
                <T x={420} y={row.cy} anchor="end" fill={fill} weight={written || missed ? 600 : undefined}>
                  {missed ? '1 → 1 → 1' : value}
                </T>
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
}
