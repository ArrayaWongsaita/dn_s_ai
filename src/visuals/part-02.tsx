// Part 2's own drawings: the messages list, one row per line (Slip), and the shared client, llmClient (ClientDesk).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const ACCENT = roleColour('accent');

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Badge({ seed, x, y, n }: { seed: string; x: number; y: number; n: number }) {
  return (
    <g>
      <SketchEllipse seedKey={seed} cx={x} cy={y} w={26} h={26} stroke={roleColour('primary')} strokeWidth={2} fill={roleColour('primary')} fillStyle="solid" fillOpacity={1} />
      <T x={x} y={y} size={16} fill="#ffffff" weight={700}>
        {n}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Slip: the messages array drawn as an order slip: one row per message, each with its role tag.

export type Role = 'system' | 'user' | 'assistant';
export type Row = { role: Role; text: string; missing?: boolean };
const ROLE_COLOUR: Record<Role, string> = { system: 'secondary', user: 'primary', assistant: 'success' };

/** Every row sits at the same place whatever the array holds, so a row never moves between slides. */
const FRAME_X = 38;
const FRAME_Y = 34;
const FRAME_W = 308;
const PITCH = 56;
const ROW_H = 48;
const TAG_X = 46;
const TAG_W = 100;
const TEXT_X = 152;
const TEXT_W = 186;
const BADGE_X = 20;
const KITCHEN = { x: 382, y: 90, w: 66, h: 60 };
const ARROW_Y = 120;

const rowTop = (index: number) => FRAME_Y + 8 + index * PITCH;

export function Slip({
  rows,
  highlight = [],
  numbers = [],
  kitchen = true,
  send = false,
  arrowBadge,
}: {
  rows: Row[];
  /** The rows the slide is about. */
  highlight?: number[];
  /** A number badge in the left margin, next to a row. */
  numbers?: { row: number; n: number }[];
  /** The arrow to the kitchen: the whole array is what gets sent. */
  kitchen?: boolean;
  /** Light the frame and the arrow: this request carries the whole slip. */
  send?: boolean;
  /** A number badge on the arrow. */
  arrowBadge?: number;
}) {
  const frameH = rows.length * PITCH + 8;
  const height = Math.max(FRAME_Y + frameH, kitchen ? KITCHEN.y + KITCHEN.h : 0) + 14;
  return (
    <Svg w={460} h={height} label={`messages ${rows.length} บรรทัด: ${rows.map((row) => row.role).join(' แล้ว ')}`}>
      <SketchRect seedKey="s/slip" x={FRAME_X} y={FRAME_Y} w={FRAME_W} h={frameH} rounded stroke={send ? ACCENT : INK} strokeWidth={send ? 2.6 : 1.8} />
      <T x={TAG_X} y={20} anchor="start" mono size={17} weight={700}>
        messages
      </T>
      {rows.map((row, index) => {
        const y = rowTop(index);
        const lit = highlight.includes(index);
        if (row.missing) {
          return (
            <g key={index}>
              <SketchRect seedKey={`s/missing/${index}`} x={TAG_X} y={y} w={FRAME_W - 16} h={ROW_H} rounded stroke={roleColour('danger')} strokeWidth={2.4} fill={roleColour('danger')} dashed />
              <T x={FRAME_X + FRAME_W / 2} y={y + ROW_H / 2} fill={roleColour('danger')} weight={600} size={17}>
                {row.text}
              </T>
            </g>
          );
        }
        const colour = roleColour(ROLE_COLOUR[row.role]);
        return (
          <g key={index}>
            <SketchRect seedKey={`s/tag/${index}`} x={TAG_X} y={y} w={TAG_W} h={ROW_H} rounded stroke={colour} strokeWidth={lit ? 2.8 : 2} fill={colour} />
            <T x={TAG_X + TAG_W / 2} y={y + ROW_H / 2} mono size={16} fill={colour} weight={700}>
              {row.role}
            </T>
            <SketchRect
              seedKey={`s/text/${index}`}
              x={TEXT_X}
              y={y}
              w={TEXT_W}
              h={ROW_H}
              rounded
              stroke={lit ? ACCENT : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? ACCENT : undefined}
            />
            <T x={TEXT_X + TEXT_W / 2} y={y + ROW_H / 2} size={17} weight={lit ? 600 : undefined}>
              {row.text}
            </T>
          </g>
        );
      })}
      {numbers.map(({ row, n }) => (
        <Badge key={n} seed={`s/n/${n}`} x={BADGE_X} y={rowTop(row) + ROW_H / 2} n={n} />
      ))}
      {kitchen ? (
        <>
          <SketchArrow seedKey="s/to-kitchen" x1={352} y1={ARROW_Y} x2={378} y2={ARROW_Y} stroke={send ? ACCENT : INK} strokeWidth={send ? 2.6 : 1.8} />
          <SketchRect seedKey="s/kitchen" x={KITCHEN.x} y={KITCHEN.y} w={KITCHEN.w} h={KITCHEN.h} rounded stroke={INK} strokeWidth={1.8} />
          <T x={KITCHEN.x + KITCHEN.w / 2} y={KITCHEN.y + KITCHEN.h / 2}>ครัว</T>
          {arrowBadge !== undefined ? <Badge seed="s/n/arrow" x={365} y={96} n={arrowBadge} /> : null}
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ClientDesk: our code hands the slip to llmClient, which holds the address, attaches the card on
// the way out and reads the error on the way back.

export type DeskPart = 'base' | 'request' | 'response' | 'chat' | 'path';

export function ClientDesk({ highlight, numbers = false }: { highlight?: DeskPart; numbers?: boolean }) {
  const lit = (part: DeskPart) => highlight === part;
  const lane = (part: DeskPart, y: number, label: string, sub: string, mono: boolean) => {
    const on = lit(part);
    return (
      <g>
        <SketchRect seedKey={`d/${part}`} x={138} y={y} w={164} h={50} rounded stroke={on ? ACCENT : INK} strokeWidth={on ? 2.8 : 1.6} fill={on ? ACCENT : undefined} />
        <T x={220} y={y + 12} mono={mono} size={mono ? 17 : 16} weight={on ? 600 : undefined}>
          {label}
        </T>
        <T x={220} y={y + 36} size={16}>
          {sub}
        </T>
      </g>
    );
  };
  const path = lit('path');
  const line = path ? ACCENT : INK;
  return (
    <Svg w={460} h={300} label="chat() ส่ง messages ให้ llmClient ซึ่งถือ baseURL แนบบัตรขาไป และอ่าน error ขากลับ แล้วส่งต่อให้ครัว">
      <SketchRect seedKey="d/chat" x={14} y={112} w={86} h={58} rounded stroke={lit('chat') ? ACCENT : INK} strokeWidth={lit('chat') ? 2.8 : 1.6} fill={lit('chat') ? ACCENT : undefined} />
      <T x={57} y={141} mono size={17} weight={lit('chat') ? 600 : undefined}>
        chat()
      </T>
      <SketchArrow seedKey="d/into" x1={102} y1={141} x2={124} y2={141} stroke={line} strokeWidth={path ? 2.6 : 1.8} />
      <SketchRect seedKey="d/client" x={126} y={26} w={188} h={248} rounded stroke={path ? ACCENT : INK} strokeWidth={path ? 2.8 : 2} />
      <T x={220} y={47} mono size={18} weight={700}>
        llmClient
      </T>
      {lane('base', 64, 'baseURL', 'ที่อยู่ร้าน', true)}
      {lane('request', 130, 'Authorization', 'ขาไป', true)}
      {lane('response', 196, 'error', 'ขากลับ', true)}
      <SketchArrow seedKey="d/out" x1={316} y1={155} x2={364} y2={155} stroke={line} strokeWidth={path ? 2.6 : 1.8} />
      <SketchArrow seedKey="d/back" x1={364} y1={221} x2={318} y2={221} stroke={path ? ACCENT : MUTED} strokeWidth={path ? 2.6 : 1.6} />
      <SketchRect seedKey="d/kitchen" x={368} y={148} w={80} h={80} rounded stroke={INK} strokeWidth={1.8} />
      <T x={408} y={188}>ครัว</T>
      {numbers ? (
        <>
          <Badge seed="d/n1" x={126} y={89} n={1} />
          <Badge seed="d/n2" x={126} y={155} n={2} />
          <Badge seed="d/n3" x={126} y={221} n={3} />
          <Badge seed="d/n4" x={57} y={100} n={4} />
        </>
      ) : null}
    </Svg>
  );
}
