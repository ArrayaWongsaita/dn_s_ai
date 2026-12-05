// Part 2's own drawings: the order slip with one row per message (Slip) and the regular waiter, llmClient (ClientDesk).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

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
      <SketchEllipse seedKey={seed} cx={x} cy={y} w={28} h={28} stroke={roleColour('primary')} strokeWidth={2} fill={roleColour('primary')} fillStyle="solid" fillOpacity={1} />
      <T x={x} y={y} size={17} fill="#ffffff" weight={700}>
        {n}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Slip: the messages array drawn as an order slip, one row per message, each with its role tag.

export type Role = 'system' | 'user' | 'assistant';
export type Row = { role: Role; text: string; missing?: boolean };
const ROLE_COLOUR: Record<Role, string> = { system: 'secondary', user: 'primary', assistant: 'success' };

/** Row slots are fixed (4), so a row stays in the same place on every slide. */
const rowY = (index: number) => 52 + index * 58;

export function Slip({
  rows,
  highlight = [],
  numbers = [],
  kitchen = true,
  send = false,
  arrowBadge,
}: {
  rows: Row[];
  highlight?: number[];
  numbers?: { row: number; n: number }[];
  kitchen?: boolean;
  /** Light the arrow to the kitchen: the whole slip is sent. */
  send?: boolean;
  /** A number badge on the arrow to the kitchen. */
  arrowBadge?: number;
}) {
  return (
    <Svg w={480} h={300} label={`ใบสั่ง messages ${rows.length} บรรทัด: ${rows.map((row) => row.role).join(', ')}`}>
      <SketchRect seedKey="s/slip" x={14} y={14} w={336} h={272} rounded stroke={send ? roleColour('accent') : INK} strokeWidth={send ? 2.8 : 1.8} />
      <T x={30} y={32} anchor="start" mono weight={700}>
        messages
      </T>
      {rows.map((row, index) => {
        const y = rowY(index);
        const lit = highlight.includes(index);
        if (row.missing) {
          return (
            <g key={index}>
              <SketchRect seedKey={`s/missing/${index}`} x={26} y={y} w={312} h={46} rounded stroke={roleColour('danger')} strokeWidth={2.4} fill={roleColour('danger')} dashed />
              <T x={182} y={y + 23} fill={roleColour('danger')} weight={600} size={17}>
                {row.text}
              </T>
            </g>
          );
        }
        const colour = roleColour(ROLE_COLOUR[row.role]);
        return (
          <g key={index}>
            <SketchRect seedKey={`s/tag/${index}`} x={26} y={y} w={112} h={46} rounded stroke={colour} strokeWidth={lit ? 2.8 : 2} fill={colour} />
            <T x={82} y={y + 23} mono size={17} fill={colour} weight={700}>
              {row.role}
            </T>
            <SketchRect
              seedKey={`s/text/${index}`}
              x={144}
              y={y}
              w={194}
              h={46}
              rounded
              stroke={lit ? roleColour('accent') : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? roleColour('accent') : undefined}
            />
            <T x={241} y={y + 23} size={17} weight={lit ? 600 : undefined}>
              {row.text}
            </T>
          </g>
        );
      })}
      {numbers.map(({ row, n }) => (
        <Badge key={n} seed={`s/n/${n}`} x={22} y={rowY(row) + 4} n={n} />
      ))}
      {kitchen ? (
        <>
          <SketchArrow seedKey="s/to-kitchen" x1={354} y1={150} x2={384} y2={150} stroke={send ? roleColour('accent') : INK} strokeWidth={send ? 2.8 : 1.8} />
          <SketchRect seedKey="s/kitchen" x={388} y={116} w={80} h={68} rounded stroke={INK} strokeWidth={1.8} />
          <T x={428} y={150}>ครัว</T>
          {arrowBadge !== undefined ? <Badge seed="s/n/arrow" x={369} y={124} n={arrowBadge} /> : null}
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ClientDesk: our chat() hands the slip to llmClient, which adds the address and the card on the way out
// and reads errors on the way back.

export type DeskPart = 'base' | 'request' | 'response' | 'chat' | 'path';

export function ClientDesk({ highlight, numbers = false }: { highlight?: DeskPart; numbers?: boolean }) {
  const lit = (part: DeskPart) => highlight === part;
  const box = (seed: string, x: number, y: number, w: number, h: number, label: string, on: boolean, mono = false) => (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={on ? roleColour('accent') : INK} strokeWidth={on ? 2.8 : 1.6} fill={on ? roleColour('accent') : undefined} />
      <T x={x + w / 2} y={y + h / 2} size={17} mono={mono} weight={on ? 600 : undefined}>
        {label}
      </T>
    </g>
  );
  const path = lit('path');
  const arrowColour = path ? roleColour('accent') : INK;
  return (
    <Svg w={480} h={300} label="chat() ส่งใบสั่งให้ llmClient ซึ่งเติมที่อยู่และบัตร แล้วส่งต่อไปที่ครัว">
      {box('d/chat', 14, 116, 96, 66, 'chat()', lit('chat'), true)}
      {/* llmClient */}
      <SketchRect seedKey="d/client" x={148} y={24} w={190} h={250} rounded stroke={path ? roleColour('accent') : INK} strokeWidth={path ? 2.8 : 2} />
      <T x={243} y={50} mono weight={700}>
        llmClient
      </T>
      {box('d/base', 162, 76, 162, 46, 'baseURL', lit('base'), true)}
      {box('d/request', 162, 140, 162, 46, 'ขาไป: แนบบัตร', lit('request'))}
      {box('d/response', 162, 204, 162, 46, 'ขากลับ: ดู error', lit('response'))}
      {/* the kitchen */}
      <SketchRect seedKey="d/kitchen" x={384} y={116} w={84} h={66} rounded stroke={INK} strokeWidth={1.8} />
      <T x={426} y={149}>ครัว</T>
      {/* out and back */}
      <SketchArrow seedKey="d/out1" x1={112} y1={136} x2={144} y2={136} stroke={arrowColour} strokeWidth={path ? 2.6 : 1.8} />
      <SketchArrow seedKey="d/out2" x1={340} y1={136} x2={380} y2={136} stroke={arrowColour} strokeWidth={path ? 2.6 : 1.8} />
      <SketchArrow seedKey="d/back1" x1={380} y1={166} x2={340} y2={166} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="d/back2" x1={144} y1={166} x2={112} y2={166} stroke={MUTED} strokeWidth={1.6} />
      {numbers ? (
        <>
          <Badge seed="d/n1" x={162} y={76} n={1} />
          <Badge seed="d/n2" x={162} y={140} n={2} />
          <Badge seed="d/n3" x={162} y={204} n={3} />
          <Badge seed="d/n4" x={14} y={116} n={4} />
        </>
      ) : null}
    </Svg>
  );
}
