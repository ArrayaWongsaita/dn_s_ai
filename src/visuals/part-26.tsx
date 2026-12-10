// Part 26's drawings: the approval counter that stops a tool call until a person signs.
// One master scene (GateScene) grows element by element; the other three drawings show one idea each.
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

/** A label. 460 units shrink to about 360 px on a phone, so 16 units is 12.5 px: the floor. */
function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={Math.max(16, size)} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Svg({ label, height, children }: { label: string; height: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 460 ${height}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/** The scene's boxes keep their place in every step, so the picture never jumps. */
const AGENT = { x: 12, y: 30, w: 112, h: 72 };
const COUNTER = { x: 146, y: 20, w: 168, h: 138 };
const TOOL = { x: 338, y: 30, w: 110, h: 72 };
const FLAG = { x: 146, y: 166, w: 168, h: 30 };
const REVIEWER = { x: 146, y: 212, w: 168, h: 80 };
const DRAWER = { x: 12, y: 138, w: 132, h: 92 };

export type GateStep = 'path' | 'gate' | 'people' | 'rules' | 'paused' | 'resume' | 'noDrawer';
export type GateHighlight = 'tools' | 'decisions' | 'note' | 'slip' | 'flag' | 'drawer';

/** `path`: the agent runs the tool at once. `gate` adds the counter, `people` the reviewer and the drawer. */
export function GateScene({ step, highlight }: { step: GateStep; highlight?: GateHighlight }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const danger = roleColour('danger');
  const reused = step !== 'path';
  const full = reused && step !== 'gate'; // the drawer arrives with the topic's divider
  const rows = [
    { label: 'interruptOn', y: 94, mark: 'tools' as const },
    { label: 'allowedDecisions', y: 118, mark: 'decisions' as const },
    { label: 'description', y: 142, mark: 'note' as const },
  ];
  return (
    <Svg label="ครัวขอใช้ tool, เคาน์เตอร์ HITL ให้คนเซ็นก่อน agent รัน tool" height={step === 'path' ? 120 : 310}>
      <SketchRect seedKey="g/agent" {...AGENT} rounded stroke={INK} strokeWidth={1.7} />
      <T x={AGENT.x + AGENT.w / 2} y={58} mono weight={700}>agent</T>
      <T x={AGENT.x + AGENT.w / 2} y={84} fill={MUTED}>ขอ tool</T>

      <SketchRect seedKey="g/tool" {...TOOL} rounded stroke={step === 'path' ? ok : INK} strokeWidth={step === 'path' ? 2.4 : 1.7} fill={step === 'path' ? ok : undefined} />
      <T x={TOOL.x + TOOL.w / 2} y={58} mono>send_email</T>
      <T x={TOOL.x + TOOL.w / 2} y={84} fill={step === 'path' ? ok : MUTED} weight={step === 'path' ? 600 : undefined}>
        {step === 'path' ? 'รันจริง' : 'ยังไม่รัน'}
      </T>

      {reused ? (
        <>
          <SketchArrow seedKey="g/a-in" x1={124} y1={66} x2={146} y2={66} stroke={INK} strokeWidth={2} />
          <SketchArrow seedKey="g/a-wait" x1={314} y1={66} x2={338} y2={66} stroke={MUTED} strokeWidth={1.4} dashed />

          <SketchRect seedKey="g/counter" {...COUNTER} rounded stroke={accent} strokeWidth={2.2} fill={step === 'paused' ? accent : undefined} fillOpacity={0.1} />
          <T x={230} y={44} weight={700}>เคาน์เตอร์</T>
          <T x={230} y={66} size={15} mono fill={MUTED}>HITL</T>

          {step === 'rules' ? (
            <g>
              {rows.map((row) => {
                const on = highlight === row.mark;
                return (
                  <g key={row.label}>
                    {on ? <SketchRect seedKey={`g/row/${row.mark}`} x={152} y={row.y - 11} w={156} h={22} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.16} /> : null}
                    <T x={230} y={row.y} size={15} mono weight={on ? 700 : undefined}>
                      {row.label}
                    </T>
                  </g>
                );
              })}
            </g>
          ) : (
            <g>
              <SketchRect seedKey="g/slip" x={158} y={88} w={144} h={58} rounded stroke={highlight === 'slip' ? accent : INK} strokeWidth={highlight === 'slip' ? 2.6 : 1.6} fill={accent} fillOpacity={highlight === 'slip' ? 0.22 : 0.08} />
              <T x={230} y={105} weight={700}>ใบเบิก</T>
              <T x={230} y={131} fill={MUTED}>รอเซ็น</T>
            </g>
          )}

          {step === 'paused' || step === 'noDrawer' ? (
            <>
              <SketchRect seedKey="g/flag" {...FLAG} rounded stroke={highlight === 'flag' ? accent : INK} strokeWidth={highlight === 'flag' ? 2.6 : 1.5} fill={accent} fillOpacity={highlight === 'flag' ? 0.3 : 0.12} />
              <T x={230} y={181} size={15} mono weight={highlight === 'flag' ? 700 : undefined}>__interrupt__</T>
            </>
          ) : null}

          {step === 'resume' ? (
            <>
              <SketchArrow seedKey="g/a-command" x1={230} y1={208} x2={230} y2={158} stroke={ok} strokeWidth={2.4} />
              <T x={240} y={188} size={15} mono anchor="start" fill={ok}>Command</T>
            </>
          ) : null}

          <SketchRect seedKey="g/reviewer" {...REVIEWER} rounded stroke={accent} strokeWidth={2} />
          <T x={230} y={238} weight={700}>ผู้ตรวจ</T>
          <T x={230} y={268} fill={MUTED}>คนเซ็นใบเบิก</T>

          {full ? (
            <>
              {step === 'noDrawer' ? (
                <>
                  <SketchRect seedKey="g/no-drawer" {...DRAWER} rounded dashed stroke={danger} strokeWidth={2.2} />
                  <T x={78} y={166} fill={danger} weight={700}>ไม่มีลิ้นชัก</T>
                  <T x={78} y={196} fill={danger}>หยุดไม่ได้</T>
                </>
              ) : (
                <>
                  <SketchRect seedKey="g/drawer" {...DRAWER} rounded dashed stroke={highlight === 'drawer' ? accent : MUTED} strokeWidth={highlight === 'drawer' ? 2.6 : 1.3} fill={highlight === 'drawer' ? accent : undefined} fillOpacity={0.14} />
                  <T x={78} y={166} weight={700}>ลิ้นชัก</T>
                  <T x={78} y={196} size={15} mono fill={MUTED}>hitl-demo-1</T>
                </>
              )}
            </>
          ) : null}
        </>
      ) : (
        <>
          <SketchArrow seedKey="g/a-in" x1={124} y1={66} x2={180} y2={66} stroke={INK} strokeWidth={2} />
          <SketchRect seedKey="g/slip-past" x={180} y={42} w={110} h={48} rounded stroke={INK} strokeWidth={1.7} />
          <T x={235} y={66}>ใบเบิก</T>
          <SketchArrow seedKey="g/a-out" x1={290} y1={66} x2={338} y2={66} stroke={ok} strokeWidth={2.2} />
        </>
      )}
    </Svg>
  );
}

/** The slip opened up: the three fields the reviewer sees in one action request. */
export function SlipCard() {
  const accent = roleColour('accent');
  const rows = [
    { key: 'name', value: 'send_email', mono: true },
    { key: 'args', value: '{ to, subject }', mono: true },
    { key: 'description', value: 'ต้องอนุมัติก่อนส่งอีเมล', mono: false },
  ];
  return (
    <Svg label="หนึ่งใบเบิกมีสามช่อง: name, args, description" height={250}>
      <SketchRect seedKey="slip/card" x={20} y={20} w={420} h={210} rounded stroke={accent} strokeWidth={2.2} />
      <T x={230} y={48} weight={700}>ใบเบิก</T>
      {rows.map((row, index) => {
        const y = 92 + index * 50;
        return (
          <g key={row.key}>
            <T x={40} y={y} size={15} mono anchor="start" fill={MUTED}>{row.key}</T>
            <T x={170} y={y} size={row.mono ? 15 : 16} mono={row.mono} anchor="start">{row.value}</T>
          </g>
        );
      })}
    </Svg>
  );
}

/** Which tools need a signature: the ones that change something. */
export function ToolCards() {
  const ok = roleColour('success');
  const danger = roleColour('danger');
  const cards = [
    { key: 'read', x: 24, name: 'get_weather', what: 'อ่านอย่างเดียว', then: 'ผ่านเลย', colour: ok },
    { key: 'write', x: 248, name: 'send_email', what: 'เปลี่ยนของจริง', then: 'ขอเซ็น', colour: danger },
  ];
  return (
    <Svg label="tool อ่านข้อมูลผ่านเลย tool ที่เปลี่ยนของจริงต้องขอเซ็น" height={200}>
      {cards.map((card) => (
        <g key={card.key}>
          <SketchRect seedKey={`tools/${card.key}`} x={card.x} y={24} w={188} h={144} rounded stroke={card.colour} strokeWidth={2.2} />
          <T x={card.x + 94} y={56} size={16} mono>{card.name}</T>
          <T x={card.x + 94} y={96} fill={MUTED}>{card.what}</T>
          <T x={card.x + 94} y={138} weight={700} fill={card.colour}>{card.then}</T>
        </g>
      ))}
    </Svg>
  );
}

/** The decisions the reviewer may give: `on` lights the ones this tool allows. */
export function DecisionKeys({ on }: { on: string[] }) {
  const accent = roleColour('accent');
  const keys = [
    { label: 'approve', x: 70, y: 34 },
    { label: 'edit', x: 240, y: 34 },
    { label: 'reject', x: 70, y: 116 },
    { label: 'respond', x: 240, y: 116 },
  ];
  return (
    <Svg label="คำตอบที่คนตรวจให้ได้: approve, edit, reject, respond" height={210}>
      {keys.map((key) => {
        const lit = on.includes(key.label);
        return (
          <g key={key.label}>
            <SketchRect seedKey={`key/${key.label}`} x={key.x} y={key.y} w={150} h={52} rounded stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.6 : 1.4} fill={lit ? accent : undefined} fillOpacity={lit ? 0.2 : undefined} dashed={!lit} />
            <T x={key.x + 75} y={key.y + 26} size={16} mono weight={lit ? 700 : undefined} fill={lit ? INK : MUTED}>{key.label}</T>
          </g>
        );
      })}
    </Svg>
  );
}

/** The two answers that leave the tool unrun, side by side. */
export function TwoAnswers() {
  const ok = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Svg label="reject ไม่ให้ทำ กับ respond คนตอบแทน tool" height={250}>
      <SketchRect seedKey="two/reject" x={26} y={24} w={196} h={182} rounded stroke={danger} strokeWidth={2.4} />
      <T x={124} y={58} size={18} mono weight={700} fill={danger}>reject</T>
      <T x={124} y={102}>ไม่ให้ทำ</T>
      <T x={124} y={146} size={16} fill={danger}>บอกเหตุผลกลับ</T>

      <SketchRect seedKey="two/respond" x={238} y={24} w={196} h={182} rounded stroke={ok} strokeWidth={2.4} />
      <T x={336} y={58} size={18} mono weight={700} fill={ok}>respond</T>
      <T x={336} y={102}>คนตอบแทน tool</T>
      <T x={336} y={146} size={16} fill={ok}>เฉพาะ ask_user</T>

      <T x={230} y={228} size={16} fill={MUTED}>tool ไม่รันทั้งคู่</T>
    </Svg>
  );
}
