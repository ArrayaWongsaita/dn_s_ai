// Part 63's drawings: the deck of tool cards that reaches the kitchen, the gate that filters it by
// role, a card slipping past the gate, and the tool function that stays callable behind the gate.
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

export type FlowStep = 'all' | 'gate' | 'viewer' | 'admin' | 'forgot' | 'typo' | 'state';
export type FlowFocus = 'request' | 'gate' | 'kitchen' | 'context';

const TOOLS = [
  { name: 'get_weather', y: 36 },
  { name: 'calculate', y: 86 },
  { name: 'delete_all', y: 136 },
];

/** The request's tool deck, the gate that filters it and the deck that reaches the kitchen. */
export function ToolFlow({ step, focus }: { step: FlowStep; focus?: FlowFocus }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const gated = step !== 'all';
  const leak = step === 'forgot' || step === 'typo';
  const dropped = step === 'viewer' || step === 'state';
  const role = step === 'admin' || step === 'state' ? 'admin' : 'viewer';
  const lit = (name: FlowFocus) => focus === name;
  const stroke = (name: FlowFocus) => (lit(name) ? accent : INK);
  const width = (name: FlowFocus) => (lit(name) ? 2.8 : 1.8);
  const tint = (name: FlowFocus) => (lit(name) ? accent : undefined);

  const card = (name: string, y: number, x: number, w: number, state: 'normal' | 'danger' | 'dropped' = 'normal') => {
    const wrong = state === 'danger' || state === 'dropped';
    return (
      <g key={`${x}-${name}`}>
        <SketchRect
          seedKey={`tf/card/${x}/${name}`}
          x={x}
          y={y}
          w={w}
          h={42}
          rounded
          stroke={wrong ? danger : INK}
          strokeWidth={wrong ? 2.4 : 1.6}
          dashed={state === 'dropped'}
          fill={wrong ? danger : undefined}
          fillOpacity={wrong ? 0.1 : undefined}
        />
        <T x={x + w / 2} y={y + 21} mono fill={wrong ? danger : INK} weight={wrong ? 700 : undefined}>
          {name}
        </T>
        {state === 'dropped' ? (
          <T x={x + w - 12} y={y + 12} fill={danger} weight={700}>
            ✗
          </T>
        ) : null}
      </g>
    );
  };

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กองบัตร tool ด่าน middleware และครัวที่เห็นบัตรตามสิทธิ์" fontFamily="var(--rs-font)">
      {/* request: the deck of cards our code sends */}
      <SketchRect seedKey="tf/request" x={14} y={8} w={146} h={196} rounded stroke={stroke('request')} strokeWidth={width('request')} fill={tint('request')} />
      <T x={87} y={24} mono size={16} weight={lit('request') ? 700 : 600}>
        request.tools
      </T>
      {TOOLS.map((tool) => card(tool.name, tool.y, 22, 130))}

      {/* kitchen: the deck it can choose from */}
      <SketchRect seedKey="tf/kitchen" x={302} y={8} w={146} h={196} rounded stroke={stroke('kitchen')} strokeWidth={width('kitchen')} fill={tint('kitchen')} />
      <T x={375} y={24} size={16} weight={700}>
        ครัว (LLM)
      </T>
      {TOOLS.map((tool) => {
        const state = tool.name === 'delete_all' ? (leak ? 'danger' : dropped ? 'dropped' : 'normal') : 'normal';
        return card(tool.name, tool.y, 310, 130, state);
      })}
      {step === 'gate' ? (
        <T x={375} y={220} size={16} fill={MUTED}>
          ก่อนกรอง
        </T>
      ) : null}

      {/* the path from the request to the kitchen, with or without the gate */}
      {gated ? (
        <>
          <SketchRect seedKey="tf/gate" x={175} y={76} w={110} h={84} rounded stroke={stroke('gate')} strokeWidth={width('gate')} fill={tint('gate')} />
          <T x={230} y={102} size={18} weight={700}>
            ด่าน
          </T>
          <T x={230} y={132} mono size={16} fill={step === 'forgot' || step === 'typo' ? danger : lit('gate') ? accent : MUTED} weight={step === 'forgot' || step === 'typo' ? 700 : undefined}>
            {step === 'forgot' ? 'handler' : step === 'typo' ? 'item.name' : 'middleware'}
          </T>
          <SketchArrow seedKey="tf/in" x1={160} y1={118} x2={173} y2={118} stroke={lit('gate') ? accent : MUTED} strokeWidth={1.8} />
          <SketchArrow seedKey="tf/out" x1={287} y1={118} x2={300} y2={118} stroke={lit('gate') ? accent : MUTED} strokeWidth={1.8} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="tf/open" x1={160} y1={118} x2={300} y2={118} stroke={MUTED} strokeWidth={1.8} />
          <T x={375} y={226} size={16} fill={danger} weight={700}>
            ตอบ: ลบแล้ว
          </T>
        </>
      )}

      {/* the role card that comes with the call */}
      {gated && step !== 'state' ? (
        <>
          <SketchRect
            seedKey="tf/context"
            x={150}
            y={238}
            w={160}
            h={64}
            rounded
            stroke={stroke('context')}
            strokeWidth={width('context')}
            fill={tint('context')}
          />
          <T x={230} y={256} mono size={16} fill={MUTED}>
            context
          </T>
          <T x={230} y={284} mono size={16} weight={step === 'admin' ? 700 : undefined} fill={step === 'admin' ? accent : INK}>
            role: {role}
          </T>
          <SketchArrow seedKey="tf/context-in" x1={230} y1={238} x2={230} y2={162} stroke={lit('context') ? accent : MUTED} strokeWidth={lit('context') ? 2.4 : 1.6} />
        </>
      ) : null}

      {/* the wrong source: state instead of context */}
      {step === 'state' ? (
        <>
          <SketchRect seedKey="tf/ctx" x={120} y={238} w={150} h={64} rounded stroke={MUTED} strokeWidth={1.6} dashed />
          <T x={195} y={256} mono size={16} fill={MUTED}>
            context
          </T>
          <T x={195} y={284} mono size={16} fill={MUTED}>
            role: admin
          </T>
          <SketchRect seedKey="tf/state" x={280} y={238} w={150} h={64} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <T x={355} y={256} mono size={16} fill={danger}>
            state
          </T>
          <T x={355} y={284} mono size={16} fill={danger} weight={700}>
            role: undefined
          </T>
          <SketchArrow seedKey="tf/ctx-in" x1={250} y1={238} x2={222} y2={162} stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchArrow seedKey="tf/state-in" x1={310} y1={238} x2={262} y2={162} stroke={danger} strokeWidth={2.4} />
        </>
      ) : null}

      {/* what the gate did in the two leaking mistakes */}
      {step === 'forgot' ? (
        <T x={230} y={64} mono size={16} fill={danger}>
          allowed: 2
        </T>
      ) : null}
      {step === 'typo' ? (
        <T x={230} y={64} mono size={16} fill={danger}>
          &quot;deleteAll&quot;
        </T>
      ) : null}
    </svg>
  );
}

/** One card slips under the gate: the filter missed it and nothing threw. */
export function Leak() {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 460 280" role="img" aria-label="การ์ด delete_all ลอดใต้ด่านไปถึงกองบัตรของครัว" fontFamily="var(--rs-font)">
      <SketchRect seedKey="lk/request" x={14} y={24} w={136} h={196} rounded stroke={INK} strokeWidth={1.8} />
      <T x={82} y={40} mono size={16} weight={600}>
        request.tools
      </T>
      {['get_weather', 'calculate', 'delete_all'].map((name, index) => {
        const wrong = name === 'delete_all';
        return (
          <g key={name}>
            <SketchRect seedKey={`lk/card/${name}`} x={22} y={52 + index * 50} w={120} h={38} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.2 : 1.6} />
            <T x={82} y={71 + index * 50} mono fill={wrong ? danger : INK}>
              {name}
            </T>
          </g>
        );
      })}

      <SketchLine seedKey="lk/post-l" x1={165} y1={60} x2={165} y2={180} stroke={INK} strokeWidth={2} />
      <SketchLine seedKey="lk/post-r" x1={295} y1={60} x2={295} y2={180} stroke={INK} strokeWidth={2} />
      <SketchLine seedKey="lk/top" x1={165} y1={60} x2={295} y2={60} stroke={INK} strokeWidth={2} />
      <T x={230} y={84} size={18} weight={700}>
        ด่าน
      </T>
      <T x={230} y={110} mono size={16} fill={MUTED}>
        middleware
      </T>
      <SketchArrow seedKey="lk/in" x1={150} y1={120} x2={163} y2={120} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="lk/leak" x={172} y={150} w={116} h={34} rounded dashed stroke={danger} strokeWidth={2.2} />
      <T x={230} y={167} mono size={16} fill={danger} weight={700}>
        delete_all
      </T>
      <SketchArrow seedKey="lk/out" x1={288} y1={167} x2={312} y2={167} stroke={danger} strokeWidth={2.2} />

      <SketchRect seedKey="lk/kitchen" x={312} y={24} w={134} h={196} rounded stroke={INK} strokeWidth={1.8} />
      <T x={379} y={40} size={16} weight={700}>
        ครัว
      </T>
      {['get_weather', 'calculate', 'delete_all'].map((name, index) => {
        const wrong = name === 'delete_all';
        return (
          <g key={name}>
            <SketchRect
              seedKey={`lk/kcard/${name}`}
              x={320}
              y={52 + index * 50}
              w={118}
              h={38}
              rounded
              stroke={wrong ? danger : INK}
              strokeWidth={wrong ? 2.4 : 1.6}
              fill={wrong ? danger : undefined}
            />
            <T x={379} y={71 + index * 50} mono fill={wrong ? danger : INK} weight={wrong ? 700 : undefined}>
              {name}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/** The gate hides the card, but the function behind it is still wired to our own code. */
export function Door() {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="ครัวเห็นสองใบ ด่านกั้นการ์ดไว้ แต่โค้ดยังเรียกฟังก์ชัน delete_all ได้" fontFamily="var(--rs-font)">
      {/* the kitchen and what it can see */}
      <SketchRect seedKey="dr/kitchen" x={14} y={24} w={146} h={100} rounded stroke={INK} strokeWidth={1.8} />
      <T x={87} y={46} size={18} weight={700}>
        ครัว
      </T>
      <T x={87} y={76} mono size={16}>
        get_weather
      </T>
      <T x={87} y={102} mono size={16}>
        calculate
      </T>

      {/* the gate */}
      <SketchRect seedKey="dr/gate" x={180} y={24} w={70} h={100} rounded stroke={INK} strokeWidth={1.8} />
      <T x={215} y={58} size={18} weight={700}>
        ด่าน
      </T>
      <T x={215} y={86} mono size={16} fill={MUTED}>
        role
      </T>
      <SketchArrow seedKey="dr/k-g" x1={160} y1={74} x2={178} y2={74} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="dr/g-f" x1={250} y1={74} x2={298} y2={74} stroke={danger} strokeWidth={2} dashed />
      <T x={274} y={94} size={18} fill={danger} weight={700}>
        ✗
      </T>

      {/* the function that still exists */}
      <SketchRect seedKey="dr/fn" x={300} y={24} w={146} h={116} rounded stroke={INK} strokeWidth={1.8} />
      <T x={373} y={46} size={16} weight={700}>
        ฟังก์ชัน
      </T>
      <T x={373} y={78} mono size={16} fill={danger} weight={700}>
        delete_all
      </T>
      <T x={373} y={108} size={16} fill={MUTED}>
        ยังอยู่ในโค้ด
      </T>

      {/* our own code can still call it */}
      <SketchRect seedKey="dr/code" x={14} y={200} w={146} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={87} y={232} size={16} weight={700}>
        โค้ดเรา
      </T>
      <SketchArrow seedKey="dr/code-fn" x1={160} y1={232} x2={330} y2={142} stroke={danger} strokeWidth={2.2} />
      <T x={260} y={214} size={16} fill={danger} weight={600}>
        เรียกโดยตรง
      </T>
    </svg>
  );
}
