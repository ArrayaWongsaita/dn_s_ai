// Part 80's drawings: our process and the neighbouring MCP server with the stdio pipe between them,
// the three fields of one tool card, and the four beats of one client session.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#6b6b6b';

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

/* ------------------------------------------------------------------ */
/* Our process, the neighbouring server, and the pipe between them      */
/* ------------------------------------------------------------------ */

export type ShopStep = 'deck' | 'server' | 'pipe' | 'copy';
export type ShopMark = 'client' | 'deck' | 'server' | 'list' | 'pipe';

/**
 * Two shops across one dashed wall. `deck` is our process alone, `server` adds the neighbouring
 * MCP server and the cards it declares, `pipe` draws the stdio pipe, `copy` drops the card we wrap
 * into our own deck. `highlight` lights the one element the slide is about.
 */
export function Shops({ step, highlight }: { step: ShopStep; highlight?: ShopMark }) {
  const accent = roleColour('accent');
  const server = step !== 'deck';
  const pipe = step === 'pipe' || step === 'copy';
  const copy = step === 'copy';
  const lit = (mark: ShopMark) => highlight === mark;
  const ink = (mark: ShopMark) => (lit(mark) ? accent : INK);
  const weight = (mark: ShopMark) => (lit(mark) ? 600 : undefined);
  const deckCards = [
    { key: 'calculate', label: 'calculate' },
    { key: 'get_weather', label: 'get_weather' },
  ];

  return (
    <Svg label="โปรเซสเรากับ MCP server ที่อยู่อีกโปรเซส คุยกันผ่านท่อ stdio">
      {/* our shop */}
      <SketchRect seedKey="shops/left" x={12} y={76} w={168} h={228} rounded stroke={INK} strokeWidth={1.8} />
      <T x={96} y={44} size={18} weight={600}>
        ร้านเรา
      </T>
      <T x={96} y={94} size={16} fill={MUTED}>
        โปรเซสเรา
      </T>
      <T x={96} y={122} size={17} mono>
        agent
      </T>
      <T x={96} y={150} size={17} mono fill={ink('client')} weight={weight('client')}>
        client
      </T>
      <T x={96} y={176} size={17} fill={ink('deck')} weight={weight('deck')}>
        กองบัตร
      </T>
      {deckCards.map((card, index) => (
        <g key={card.key}>
          <SketchRect seedKey={`shops/left/${card.key}`} x={30} y={198 + index * 34} w={132} h={30} rounded stroke={INK} strokeWidth={1.6} />
          <T x={96} y={213 + index * 34} size={16} mono>
            {card.label}
          </T>
        </g>
      ))}
      {copy ? (
        <g>
          <SketchRect seedKey="shops/left/mcp_add" x={30} y={266} w={132} h={30} rounded stroke={ink('deck')} strokeWidth={2.2} dashed />
          <T x={96} y={281} size={16} mono fill={accent} weight={600}>
            mcp_add
          </T>
        </g>
      ) : null}

      {server ? (
        <>
          <SketchRect
            seedKey="shops/right"
            x={292}
            y={76}
            w={156}
            h={228}
            rounded
            stroke={ink('server')}
            strokeWidth={lit('server') ? 2.8 : 1.8}
          />
          <T x={370} y={44} size={18} weight={600}>
            ร้านข้างเคียง
          </T>
          <T x={370} y={100} size={16} mono fill={MUTED}>
            MCP server
          </T>
          <T x={370} y={128} size={17} fill={ink('list')} weight={weight('list')}>
            รายการบัตร
          </T>
          {[
            { key: 'add', y: 148 },
            { key: 'multiply', y: 198 },
          ].map((card) => (
            <g key={card.key}>
              <SketchRect
                seedKey={`shops/right/${card.key}`}
                x={304}
                y={card.y}
                w={132}
                h={42}
                rounded
                stroke={ink('list')}
                strokeWidth={lit('list') ? 2.2 : 1.6}
                fill={lit('list') ? accent : undefined}
              />
              <T x={370} y={card.y + 21} size={16} mono>
                {card.key}
              </T>
            </g>
          ))}
        </>
      ) : (
        <>
          <SketchLine seedKey="shops/wall" x1={240} y1={64} x2={240} y2={300} stroke={MUTED} strokeWidth={2} dashed />
          <T x={240} y={44} size={16} fill={MUTED}>
            โปรเซสอื่น
          </T>
        </>
      )}

      {pipe ? (
        <>
          <SketchArrow seedKey="shops/in" x1={196} y1={166} x2={282} y2={166} stroke={ink('pipe')} strokeWidth={lit('pipe') ? 2.6 : 1.6} />
          <SketchArrow seedKey="shops/out" x1={282} y1={196} x2={196} y2={196} stroke={ink('pipe')} strokeWidth={lit('pipe') ? 2.6 : 1.6} />
          <T x={239} y={140} size={17} fill={ink('pipe')} weight={weight('pipe')}>
            stdio
          </T>
          <T x={239} y={228} size={16} fill={MUTED}>
            JSON-RPC
          </T>
        </>
      ) : null}

      {copy ? (
        <>
          <SketchArrow seedKey="shops/copy" x1={300} y1={256} x2={176} y2={283} stroke={accent} strokeWidth={2.4} dashed />
          <T x={242} y={308} size={16} fill={accent} weight={600}>
            คัดลอก
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* One tool card and its three fields                                   */
/* ------------------------------------------------------------------ */

export type CardField = 'name' | 'description' | 'inputSchema';

const CARDS: Record<'server' | 'ours', { title: string; values: Record<CardField, string> }> = {
  server: {
    title: 'บัตรของ server',
    values: { name: 'add', description: 'บวกเลขสองจำนวน', inputSchema: 'a: number, b: number' },
  },
  ours: {
    title: 'บัตรของเรา',
    values: { name: 'mcp_add', description: 'บวกเลขผ่าน server', inputSchema: 'a: number, b: number' },
  },
};

const FIELDS: CardField[] = ['name', 'description', 'inputSchema'];

/** One card as the client reads it: the three fields the protocol carries, one of them lit. */
export function Card({ whose, focus }: { whose: 'server' | 'ours'; focus?: CardField }) {
  const accent = roleColour('accent');
  const card = CARDS[whose];
  return (
    <Svg label={`บัตร ${card.values.name} มีสามช่อง: name, description, inputSchema`}>
      <T x={230} y={30} size={17} weight={600}>
        {card.title}
      </T>
      <SketchRect seedKey={`card/${whose}`} x={30} y={52} w={400} h={246} rounded stroke={INK} strokeWidth={1.8} />
      {FIELDS.map((field, index) => {
        const y = 112 + index * 64;
        const on = focus === field;
        return (
          <g key={field}>
            {on ? (
              <SketchRect seedKey={`card/${whose}/${field}`} x={44} y={y - 24} w={372} h={48} rounded stroke={accent} strokeWidth={2} fill={accent} />
            ) : null}
            <T x={58} y={y} size={16} anchor="start" mono fill={on ? accent : MUTED} weight={on ? 600 : undefined}>
              {field}
            </T>
            <T
              x={196}
              y={y}
              size={16}
              anchor="start"
              mono={field !== 'description'}
              weight={on ? 600 : undefined}
            >
              {card.values[field]}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The four beats of one client session                                 */
/* ------------------------------------------------------------------ */

const BEATS = ['1 connect', '2 listTools', '3 callTool', '4 close'];

/** The four beats, top to bottom. `on` lights one (or all), `off` dashes the beat that never ran. */
export function Beats({ on, off }: { on?: number | 'all'; off?: number }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Svg label="สี่จังหวะของ client: connect, listTools, callTool, close">
      {BEATS.map((beat, index) => {
        const lit = on === 'all' || on === index;
        const missed = off === index;
        const stroke = missed ? danger : lit ? accent : INK;
        const y = 42 + index * 66;
        return (
          <g key={beat}>
            <SketchRect
              seedKey={`beats/${index}`}
              x={70}
              y={y}
              w={250}
              h={48}
              rounded
              stroke={stroke}
              strokeWidth={lit || missed ? 2.8 : 1.8}
              fill={lit ? accent : undefined}
              dashed={missed}
            />
            <T x={195} y={y + 24} size={18} weight={lit ? 600 : undefined}>
              {beat}
            </T>
            {index < BEATS.length - 1 ? (
              <SketchArrow seedKey={`beats/a/${index}`} x1={195} y1={y + 50} x2={195} y2={y + 64} stroke={MUTED} strokeWidth={1.6} />
            ) : null}
          </g>
        );
      })}
      {off !== undefined ? (
        <T x={330} y={42 + off * 66 + 24} size={16} anchor="start" fill={danger} weight={600}>
          ไม่ได้เรียก
        </T>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The two channels the server writes to                                */
/* ------------------------------------------------------------------ */

/** The MCP server writes the protocol on stdout and its own log on stderr; only one of them is the pipe. */
export function ServerOut() {
  const danger = roleColour('danger');
  const ok = roleColour('success');
  return (
    <Svg label="MCP server เขียนสองทาง: stdout ส่ง JSON-RPC ไป client, stderr ส่ง log">
      <SketchRect seedKey="out/server" x={20} y={96} w={150} h={140} rounded stroke={INK} strokeWidth={1.8} />
      <T x={95} y={166} size={17} mono>
        MCP server
      </T>
      <SketchArrow seedKey="out/stdout" x1={174} y1={126} x2={300} y2={126} stroke={danger} strokeWidth={2.4} />
      <T x={237} y={100} size={17} fill={danger} weight={600}>
        stdout
      </T>
      <T x={237} y={152} size={16} fill={MUTED}>
        JSON-RPC
      </T>
      <SketchRect seedKey="out/client" x={304} y={100} w={136} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <T x={372} y={126} size={16} mono>
        client
      </T>
      <SketchArrow seedKey="out/stderr" x1={174} y1={210} x2={300} y2={210} stroke={ok} strokeWidth={2.4} />
      <T x={237} y={184} size={17} fill={ok} weight={600}>
        stderr
      </T>
      <T x={237} y={238} size={16} fill={MUTED}>
        log
      </T>
      <SketchRect seedKey="out/log" x={304} y={190} w={136} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={372} y={212} size={16} mono>
        terminal
      </T>
    </Svg>
  );
}
