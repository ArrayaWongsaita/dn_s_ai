// Part 31's drawing: the expense ledger (dev.db), the HITL counter, the slip (tool_calls), the reviewer and the drawer (checkpointer).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 16 is the smallest label that stays readable there.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={Math.max(17, size)} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 340" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

const X = { model: 4, modelW: 100, counter: 120, counterW: 180, ledger: 316, ledgerW: 156, agent: 120, agentW: 160 };
const ROWS = ['กาแฟ', 'ข้าวผัด', 'ค่าแท็กซี่', 'ทดสอบ 50'];

function Model({ danger = false, quiet = false }: { danger?: boolean; quiet?: boolean }) {
  const red = roleColour('danger');
  return (
    <g>
      <SketchRect seedKey="eg/model" x={X.model} y={38} w={X.modelW} h={60} rounded stroke={danger ? red : INK} strokeWidth={danger ? 2.4 : 1.7} />
      <T x={X.model + X.modelW / 2} y={60} weight={700}>ครัว</T>
      <T x={X.model + X.modelW / 2} y={86} size={16} fill={quiet ? MUTED : INK}>{quiet ? 'ตอบ' : 'โมเดล'}</T>
    </g>
  );
}

function Chips() {
  const ok = roleColour('success');
  const red = roleColour('danger');
  const names = ['add', 'list', 'update', 'delete', 'summarize'];
  const W = 90;
  const GAP = 1;
  const x0 = 13;
  return (
    <g>
      {names.map((name, index) => {
        const isDelete = name === 'delete';
        const x = x0 + index * (W + GAP);
        return (
          <g key={name}>
            <SketchRect seedKey={`eg/chip/${name}`} x={x} y={8} w={W} h={22} rounded stroke={isDelete ? red : ok} strokeWidth={isDelete ? 2.4 : 1.6} fill={isDelete ? red : undefined} fillOpacity={isDelete ? 0.14 : undefined} />
            <T x={x + W / 2} y={19} size={16} fill={isDelete ? red : ok} weight={isDelete ? 700 : undefined}>{name}</T>
          </g>
        );
      })}
    </g>
  );
}

function Counter({ step }: { step: 'direct' | 'gate' | 'tools' | 'counter' | 'rules' | 'paused' | 'noInterrupt' | 'resume' | 'cleanup' }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const ok = roleColour('success');
  const ghost = step === 'direct' || step === 'noInterrupt';
  const rules = step === 'rules';
  const paused = step === 'paused';
  const approved = step === 'resume';
  const stroke = step === 'direct' ? red : ghost ? MUTED : step === 'paused' ? accent : approved ? ok : INK;
  return (
    <g>
      <SketchRect
        seedKey="eg/counter"
        x={X.counter}
        y={38}
        w={X.counterW}
        h={130}
        rounded
        stroke={stroke}
        strokeWidth={ghost ? 1.6 : 2.2}
        dashed={ghost}
        fill={paused ? accent : approved ? ok : undefined}
        fillOpacity={paused || approved ? 0.08 : undefined}
      />
      <T x={X.counter + X.counterW / 2} y={56} weight={700} fill={step === 'direct' ? red : ghost ? MUTED : INK}>
        {step === 'direct' ? 'ไม่มีเคาน์เตอร์' : step === 'noInterrupt' ? 'เคาน์เตอร์ว่าง' : 'เคาน์เตอร์ HITL'}
      </T>
      {rules ? (
        <g>
          <T x={X.counter + X.counterW / 2} y={82} size={16} mono>interruptOn</T>
          <T x={X.counter + X.counterW / 2} y={108} size={16} mono fill={red} weight={700}>delete_expense</T>
          <T x={X.counter + X.counterW / 2} y={134} size={16} mono>allowedDecisions</T>
          <T x={X.counter + X.counterW / 2} y={158} size={16} mono fill={ok} weight={700}>approve|reject</T>
        </g>
      ) : null}
      {step === 'direct' ? (
        <g>
          <T x={X.counter + X.counterW / 2} y={102} size={16} fill={red}>ใบวิ่งผ่าน</T>
          <T x={X.counter + X.counterW / 2} y={132} size={16} fill={red}>ลบทันที</T>
        </g>
      ) : null}
      {step === 'noInterrupt' ? (
        <g>
          <T x={X.counter + X.counterW / 2} y={104} size={16} fill={MUTED}>ไม่มีใบ</T>
          <T x={X.counter + X.counterW / 2} y={132} size={16} fill={MUTED}>ไม่หยุด</T>
        </g>
      ) : null}
      {paused ? (
        <>
          <SketchRect seedKey="eg/flag" x={X.counter + 8} y={70} w={X.counterW - 16} h={22} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.16} />
          <T x={X.counter + X.counterW / 2} y={81} size={16} mono fill={accent} weight={700}>__interrupt__</T>
        </>
      ) : null}
      {paused || approved ? (
        <>
          <SketchRect seedKey="eg/slip" x={X.counter + 14} y={approved ? 94 : 102} w={X.counterW - 28} h={50} rounded stroke={approved ? ok : accent} strokeWidth={2.2} fill={approved ? ok : accent} fillOpacity={0.12} />
          <T x={X.counter + X.counterW / 2} y={approved ? 110 : 118} size={16} weight={700} fill={approved ? ok : INK}>{approved ? '✓ อนุมัติ' : 'ใบเบิก'}</T>
          <T x={X.counter + X.counterW / 2} y={approved ? 134 : 142} size={16} mono fill={approved ? ok : INK}>delete_expense</T>
        </>
      ) : null}
      {!rules && !ghost && !paused && !approved ? (
        <>
          <SketchRect seedKey="eg/slip" x={X.counter + 14} y={88} w={X.counterW - 28} h={50} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.12} />
          <T x={X.counter + X.counterW / 2} y={104} size={16} weight={700}>ใบเบิก</T>
          <T x={X.counter + X.counterW / 2} y={128} size={16} mono>delete_expense</T>
        </>
      ) : null}
    </g>
  );
}

function Ledger({ step, danger = false }: { step: 'direct' | 'gate' | 'tools' | 'counter' | 'rules' | 'paused' | 'noInterrupt' | 'resume' | 'cleanup'; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const ok = roleColour('success');
  const deleted = step === 'resume' || step === 'cleanup' || step === 'direct';
  const targetDanger = danger || step === 'direct';
  return (
    <g>
      <SketchRect seedKey="eg/ledger" x={X.ledger} y={38} w={X.ledgerW} h={172} rounded stroke={INK} strokeWidth={1.8} />
      <T x={X.ledger + X.ledgerW / 2} y={56} weight={700}>สมุด dev.db</T>
      <T x={X.ledger + X.ledgerW / 2} y={82} size={16} fill={MUTED}>ฝ่ายบัญชี/เสมียน</T>
      {ROWS.map((row, index) => {
        const y = 108 + index * 26;
        const last = index === ROWS.length - 1;
        if (last && deleted) {
          return (
            <g key={row}>
              <T x={394} y={y} size={16} fill={targetDanger ? red : MUTED}>{targetDanger ? 'แถวหาย' : 'ลบแล้ว'}</T>
            </g>
          );
        }
        const lit = last;
        return (
          <T key={row} x={324} y={y} size={16} anchor="start" fill={lit ? (targetDanger ? red : accent) : INK} weight={lit ? 700 : undefined}>{row}</T>
        );
      })}
    </g>
  );
}

function Agent({ active = false, danger = false }: { active?: boolean; danger?: boolean }) {
  const ok = roleColour('success');
  const red = roleColour('danger');
  const stroke = danger ? red : active ? ok : INK;
  return (
    <g>
      <SketchRect seedKey="eg/agent" x={X.agent} y={180} w={X.agentW} h={58} rounded stroke={stroke} strokeWidth={active || danger ? 2.4 : 1.6} fill={active ? ok : undefined} fillOpacity={active ? 0.1 : undefined} />
      <T x={X.agent + X.agentW / 2} y={200} mono weight={700} fill={danger ? red : INK}>agent</T>
      <T x={X.agent + X.agentW / 2} y={226} size={16} fill={active ? ok : danger ? red : MUTED}>{danger ? 'ไม่รัน' : active ? 'รัน delete' : 'รัน tool'}</T>
    </g>
  );
}

function Manager({ lit = false }: { lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey="eg/manager" x={4} y={254} w={126} h={80} rounded stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.2 : 1.4} dashed={!lit} fill={lit ? accent : undefined} fillOpacity={lit ? 0.08 : undefined} />
      <T x={67} y={265} weight={700} fill={lit ? accent : INK}>ผู้ตรวจ</T>
      <T x={67} y={291} size={16} fill={lit ? accent : MUTED}>approve</T>
      <T x={67} y={317} size={16} fill={lit ? accent : MUTED}>reject</T>
    </g>
  );
}

function Drawer({ lit = false }: { lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey="eg/drawer" x={142} y={254} w={152} h={80} rounded dashed stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.2 : 1.3} fill={lit ? accent : undefined} fillOpacity={lit ? 0.08 : undefined} />
      <T x={218} y={265} weight={700} fill={lit ? accent : INK}>ลิ้นชัก</T>
      <T x={218} y={291} size={16} mono fill={lit ? accent : MUTED}>checkpointer</T>
      <T x={218} y={317} size={16} fill={lit ? accent : MUTED}>เลขโต๊ะ</T>
    </g>
  );
}

function Result({ step, danger = false }: { step: 'direct' | 'gate' | 'tools' | 'counter' | 'rules' | 'paused' | 'noInterrupt' | 'resume' | 'cleanup'; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const ok = roleColour('success');
  const deleted = step === 'resume' || step === 'cleanup' || step === 'direct';
  const bad = danger || step === 'direct';
  const first = step === 'cleanup' ? (danger ? 'P2025' : 'deleteMany') : step === 'noInterrupt' ? 'ไม่มีใบ' : deleted ? 'แถวหาย' : step === 'paused' ? 'แถวยังอยู่' : 'แถวยังอยู่';
  const second = step === 'cleanup' ? (danger ? 'ไม่เจอแถว' : 'count: 0') : step === 'noInterrupt' ? 'ไม่หยุด' : step === 'direct' ? 'ไม่ถาม' : step === 'paused' ? 'รออนุมัติ' : deleted ? 'ลบแล้ว' : 'ยังไม่ลบ';
  const stroke = bad ? red : deleted ? ok : step === 'paused' ? accent : MUTED;
  return (
    <g>
      <SketchRect seedKey="eg/result" x={306} y={254} w={166} h={80} rounded stroke={stroke} strokeWidth={bad || deleted || step === 'paused' ? 2.2 : 1.4} fill={bad ? red : deleted ? ok : step === 'paused' ? accent : undefined} fillOpacity={bad || deleted || step === 'paused' ? 0.1 : undefined} />
      <T x={389} y={276} mono={step === 'cleanup'} weight={700} fill={stroke}>{first}</T>
      <T x={389} y={302} size={16} fill={stroke}>{second}</T>
    </g>
  );
}

export type GateStep = 'direct' | 'gate' | 'tools' | 'counter' | 'rules' | 'paused' | 'noInterrupt' | 'resume' | 'cleanup';

export function ExpenseGate({ step, danger = false }: { step: GateStep; danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const ok = roleColour('success');
  const active = step === 'direct' || step === 'resume';
  const showChips = step === 'tools' || step === 'rules';
  const showFlag = step === 'paused';
  const litManager = step === 'paused' || step === 'resume';
  const litDrawer = step === 'paused' || step === 'resume';
  const slipInCounter = step !== 'direct' && step !== 'noInterrupt';
  return (
    <Svg label="สมุดบัญชีร้าน เคาน์เตอร์ HITL ใบเบิก delete_expense ผู้ตรวจ และลิ้นชัก checkpointer">
      {showChips ? <Chips /> : null}
      <Model danger={false} quiet={step === 'noInterrupt'} />
      <Counter step={step} />
      <Ledger step={step} danger={danger} />
      <Agent active={active} />
      <Manager lit={litManager} />
      <Drawer lit={litDrawer} />
      <Result step={step} danger={danger} />

      {/* the route from the kitchen to the counter, then to the agent and the ledger */}
      {slipInCounter ? (
        <SketchArrow seedKey="eg/a-model" x1={98} y1={68} x2={118} y2={68} stroke={INK} strokeWidth={1.8} />
      ) : null}
      {slipInCounter ? (
        <SketchArrow seedKey="eg/a-counter-agent" x1={210} y1={168} x2={210} y2={178} stroke={active ? ok : MUTED} strokeWidth={active ? 2.2 : 1.4} dashed={!active} />
      ) : null}
      {step === 'direct' ? (
        <SketchArrow seedKey="eg/a-bypass" x1={54} y1={98} x2={54} y2={200} stroke={dangerColour} strokeWidth={2.4} />
      ) : null}
      {step === 'direct' ? (
        <SketchArrow seedKey="eg/a-bypass-2" x1={56} y1={200} x2={118} y2={200} stroke={dangerColour} strokeWidth={2.4} />
      ) : null}
      <SketchArrow seedKey="eg/a-agent-ledger" x1={280} y1={209} x2={314} y2={209} stroke={active ? ok : MUTED} strokeWidth={active ? 2.2 : 1.4} dashed={!active} />
      <SketchArrow seedKey="eg/a-ledger-result" x1={394} y1={210} x2={394} y2={252} stroke={step === 'direct' || step === 'resume' || step === 'cleanup' ? (danger ? dangerColour : ok) : MUTED} strokeWidth={2} dashed={!(step === 'direct' || step === 'resume' || step === 'cleanup')} />

      {showFlag ? <SketchLine seedKey="eg/line-drawer" x1={286} y1={168} x2={286} y2={252} stroke={accent} strokeWidth={1.6} dashed /> : null}
      {step === 'resume' ? (
        <>
          <SketchArrow seedKey="eg/a-command" x1={62} y1={252} x2={132} y2={170} stroke={accent} strokeWidth={2.2} dashed />
        </>
      ) : null}
    </Svg>
  );
}
