// Part 63's drawings: the request (systemMessage + tools) and the tool deck a role is allowed to see.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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

/** The request that reaches the kitchen: Part 62 changed the note; today changes the tool deck. */
export function RequestSlip() {
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox="0 0 460 240" role="img" aria-label="request มีช่อง systemMessage และ tools" fontFamily="var(--rs-font)">
      <SketchRect seedKey="rq/box" x={20} y={36} w={420} h={176} rounded stroke={INK} strokeWidth={2} />
      <T x={32} y={18} anchor="start" size={18} weight={700} mono>
        request
      </T>

      <SketchRect seedKey="rq/system" x={40} y={64} w={200} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={140} y={86} mono size={16} weight={600}>
        systemMessage
      </T>
      <T x={140} y={110} size={16} fill={MUTED}>
        โน้ตถึงครัว
      </T>

      <SketchRect seedKey="rq/tools" x={40} y={136} w={200} h={56} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
      <T x={140} y={158} mono size={16} weight={700}>
        tools
      </T>
      <T x={140} y={182} size={16} weight={600}>
        บัตร 3 ใบ
      </T>

      <SketchLine seedKey="rq/l1" x1={246} y1={92} x2={262} y2={92} stroke={MUTED} strokeWidth={1.4} />
      <T x={272} y={92} anchor="start" size={16} fill={MUTED}>
        Part 62 เปลี่ยนตรงนี้
      </T>
      <SketchLine seedKey="rq/l2" x1={246} y1={164} x2={262} y2={164} stroke={accent} strokeWidth={2} />
      <T x={272} y={164} anchor="start" size={16} fill={accent} weight={600}>
        Part 63 เปลี่ยนตรงนี้
      </T>
    </svg>
  );
}

export type ToolStep = 'all' | 'full' | 'menu' | 'role' | 'tools' | 'pass' | 'admin' | 'leak' | 'typo' | 'state' | 'locked';

type Card = { name: string; y: number; danger?: boolean; dashed?: boolean; sub?: string };

/** One deck of tool cards: context card → sieve by role → the deck the kitchen sees. */
export function ToolDeck({ step }: { step: ToolStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');

  const admin = step === 'admin';
  const leak = step === 'leak';
  const typo = step === 'typo';
  const state = step === 'state';
  const menu = step === 'menu';
  const full = step === 'full';
  const locked = step === 'locked';
  const pass = step === 'pass';
  const roleLit = step === 'role';
  const stackLit = step === 'tools';
  const sieveLit = menu;
  const deckLit = pass;

  const roleText = state ? 'role: undefined' : admin ? 'role: admin' : full ? 'viewer 2 · admin 3' : 'role: viewer';
  const roleFill = state ? danger : roleLit || full ? INK : secondary;
  const roleStroke = state ? danger : roleLit || full ? accent : INK;
  const roleWeight = state || roleLit || full ? 700 : 600;

  const deckCount = admin || leak || typo || full || step === 'all' ? 3 : 2;
  const cards: Card[] = [
    { name: 'get_weather', y: 112 },
    { name: 'calculate', y: 166 },
    ...(deckCount === 3
      ? [{ name: 'delete_all', y: 220, danger: leak || typo || admin || step === 'all', dashed: full, sub: full ? 'admin' : undefined }]
      : []),
  ];

  const sieveStroke = leak || typo ? danger : sieveLit ? accent : INK;
  const sieveLine2 = typo ? 'ชื่อ' : 'filter';

  return (
    <svg className="rs-figure" viewBox="0 0 460 350" role="img" aria-label="role คัดบัตร tool ก่อนถึงครัว" fontFamily="var(--rs-font)">
      {/* who is asking */}
      <SketchRect seedKey="td/context" x={12} y={10} w={186} h={56} rounded stroke={roleStroke} strokeWidth={roleStroke === INK ? 1.6 : 2.8} fill={roleStroke === INK ? undefined : roleStroke} />
      <T x={24} y={28} anchor="start" size={16} fill={MUTED} mono>
        context
      </T>
      <T x={24} y={52} anchor="start" size={17} fill={roleFill} weight={roleWeight} mono={!full}>
        {roleText}
      </T>

      {/* the kitchen */}
      <SketchRect seedKey="td/kitchen" x={322} y={10} w={126} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={385} y={28} size={16} weight={600}>
        ครัว
      </T>
      <T x={385} y={52} size={16} fill={MUTED}>
        โมเดล
      </T>

      {/* the stack of all tool cards */}
      <T x={90} y={84} size={16} fill={MUTED}>
        บัตรทั้งหมด
      </T>
      {['get_weather', 'calculate', 'delete_all'].map((name, index) => {
        const y = 96 + index * 60;
        const hot = (menu && name === 'delete_all') || (typo && name === 'delete_all');
        return (
          <g key={name}>
            <SketchRect seedKey={`td/card/${name}`} x={12} y={y} w={156} h={52} rounded stroke={hot ? danger : stackLit ? accent : INK} strokeWidth={hot || stackLit ? 2.8 : 1.8} fill={stackLit ? accent : undefined} />
            <T x={90} y={y + 26} size={16} mono weight={hot || stackLit ? 700 : undefined} fill={hot ? danger : INK}>
              {name}
            </T>
          </g>
        );
      })}

      {/* the sieve */}
      <T x={232} y={84} size={16} fill={MUTED}>
        ตะแกรง
      </T>
      <SketchRect seedKey="td/sieve" x={196} y={96} w={72} h={196} rounded dashed stroke={sieveStroke} strokeWidth={sieveStroke === INK ? 1.8 : 2.8} fill={sieveLit ? accent : undefined} />
      {leak ? (
        <T x={232} y={318} size={24} fill={danger} weight={700}>
          ✗
        </T>
      ) : null}
      <T x={232} y={150} size={16} mono weight={600}>
        role
      </T>
      <T x={232} y={178} size={16} mono={typo} weight={typo ? 700 : 600} fill={typo ? danger : INK}>
        {sieveLine2}
      </T>
      {[0, 1, 2].map((index) => (
        <SketchLine key={index} seedKey={`td/bar/${index}`} x1={210 + index * 22} y1={196} x2={210 + index * 22} y2={280} stroke={sieveStroke} strokeWidth={1.2} />
      ))}
      {typo ? (
        <T x={232} y={318} size={16} mono fill={danger} weight={700}>
          deleteAll
        </T>
      ) : null}

      {/* the deck that reaches the kitchen */}
      <T x={367} y={302} size={16} fill={MUTED}>
        กองบัตร
      </T>
      <SketchRect seedKey="td/deck" x={286} y={96} w={162} h={190} rounded stroke={deckLit ? accent : INK} strokeWidth={deckLit ? 2.8 : 1.8} />
      {cards.map((card) => {
        const hot = card.danger;
        return (
          <g key={card.name}>
            <SketchRect seedKey={`td/deck/${card.name}`} x={294} y={card.y} w={146} h={46} rounded dashed={card.dashed} stroke={hot ? danger : card.dashed ? MUTED : INK} strokeWidth={hot ? 2.8 : 1.8} />
            {card.sub ? (
              <>
                <T x={367} y={card.y + 16} size={16} mono fill={MUTED}>
                  {card.name}
                </T>
                <T x={367} y={card.y + 36} size={16} fill={MUTED}>
                  {card.sub}
                </T>
              </>
            ) : (
              <T x={367} y={card.y + 23} size={16} mono fill={hot ? danger : INK} weight={hot ? 700 : undefined}>
                {card.name}
              </T>
            )}
          </g>
        );
      })}

      {/* the normal path: sieve → deck → kitchen */}
      <SketchArrow seedKey="td/to-deck" x1={268} y1={182} x2={286} y2={182} stroke={sieveLit ? accent : MUTED} strokeWidth={sieveLit ? 2.8 : 1.6} />
      <SketchArrow seedKey="td/to-kitchen" x1={367} y1={96} x2={367} y2={66} stroke={pass ? accent : MUTED} strokeWidth={pass ? 3 : 1.6} />

      {menu ? (
        <>
          <SketchRect seedKey="td/dropped" x={182} y={300} w={96} h={38} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={230} y={319} size={16} mono fill={danger} weight={700}>
            delete_all
          </T>
        </>
      ) : null}

      {locked ? (
        <>
          <SketchRect seedKey="td/door" x={12} y={286} w={156} h={52} rounded stroke={danger} strokeWidth={2.4} />
          <T x={84} y={304} size={16} fill={danger} weight={600}>
            ฟังก์ชันยังอยู่
          </T>
          <T x={84} y={326} size={16} mono fill={danger}>
            delete_all
          </T>
          <SketchEllipse seedKey="td/knob" cx={154} cy={312} w={9} h={9} stroke={danger} strokeWidth={1.6} />
        </>
      ) : null}
    </svg>
  );
}

/** A small stack of steps, for the “next:” slides. */
export function StepStack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 22;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`ss/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={lit ? 700 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`ss/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
