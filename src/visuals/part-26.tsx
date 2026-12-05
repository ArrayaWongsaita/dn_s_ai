// Part 26's drawing: the kitchen's requisition slip stops at the approval counter before the agent runs the tool.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; keep every label at 15 or more.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={Math.max(15, size) * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

const X = { agent: 8, agentW: 116, counter: 134, counterW: 170, slip: 308, slipW: 60, kitchen: 376, kitchenW: 92 };

function Kitchen({ lit = false, danger = false }: { lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g>
      <SketchRect seedKey="ap/kitchen" x={X.kitchen} y={52} w={X.kitchenW} h={122} rounded stroke={stroke} strokeWidth={lit || danger ? 2.6 : 1.7} fill={lit ? accent : danger ? red : undefined} />
      <T x={X.kitchen + X.kitchenW / 2} y={82} size={17} weight={700}>ครัว</T>
      <T x={X.kitchen + X.kitchenW / 2} y={112} size={15} fill={MUTED}>โมเดล</T>
    </g>
  );
}

function Agent({ lit = false, danger = false }: { lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g>
      <SketchRect seedKey="ap/agent" x={X.agent} y={52} w={X.agentW} h={70} rounded stroke={stroke} strokeWidth={lit || danger ? 2.6 : 1.7} fill={lit ? accent : undefined} />
      <T x={X.agent + X.agentW / 2} y={76} mono weight={700}>agent</T>
      <T x={X.agent + X.agentW / 2} y={100} size={15} fill={MUTED}>รัน tool</T>
    </g>
  );
}

function ToolBox({ state = 'idle' }: { state?: 'idle' | 'run' | 'blocked' }) {
  const ok = roleColour('success');
  const red = roleColour('danger');
  const stroke = state === 'blocked' ? red : state === 'run' ? ok : INK;
  return (
    <g>
      <SketchRect seedKey="ap/tool" x={X.agent} y={134} w={X.agentW} h={58} rounded stroke={stroke} strokeWidth={state === 'idle' ? 1.5 : 2.4} fill={state === 'run' ? ok : undefined} dashed={state === 'blocked'} />
      <T x={X.agent + X.agentW / 2} y={156} size={14} mono fill={state === 'blocked' ? red : INK}>send_email</T>
      <T x={X.agent + X.agentW / 2} y={178} size={14} weight={state === 'idle' ? undefined : 600} fill={state === 'blocked' ? red : state === 'run' ? ok : MUTED}>
        {state === 'blocked' ? 'tool ไม่รัน' : 'ผลจริง'}
      </T>
    </g>
  );
}

function Manager({ lit = false, danger = false }: { lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : MUTED;
  return (
    <g>
      <SketchRect seedKey="ap/manager" x={8} y={234} w={130} h={70} rounded stroke={stroke} strokeWidth={lit || danger ? 2.4 : 1.4} fill={lit ? accent : undefined} dashed={!lit && !danger} />
      <T x={73} y={258} size={15} weight={700} fill={danger ? red : INK}>ผู้ตรวจ</T>
      <T x={73} y={284} size={13} fill={danger ? red : MUTED}>ตอบได้ 4 แบบ</T>
    </g>
  );
}

function Slip({ x = X.slip, y = 92, w = X.slipW, label = 'ใบเบิก', second, tone = 'ink', corrected = false, strong = false }: { x?: number; y?: number; w?: number; label?: string; second?: string; tone?: 'ink' | 'accent' | 'danger' | 'success'; corrected?: boolean; strong?: boolean }) {
  const colour = tone === 'accent' ? roleColour('accent') : tone === 'danger' ? roleColour('danger') : tone === 'success' ? roleColour('success') : INK;
  return (
    <g>
      <SketchRect seedKey={`ap/slip/${x}/${y}/${w}`} x={x} y={y} w={w} h={52} rounded stroke={colour} strokeWidth={tone === 'ink' ? 1.6 : 2.4} fill={tone === 'ink' ? undefined : colour} fillOpacity={tone === 'ink' ? undefined : strong ? 0.34 : 0.16} />
      <T x={x + w / 2} y={y + 17} size={14} weight={700} fill={tone === 'danger' ? colour : INK}>{label}</T>
      {second ? <T x={x + w / 2} y={y + 38} size={13} mono fill={corrected ? roleColour('accent') : MUTED}>{second}</T> : null}
    </g>
  );
}

function Counter({ mode = 'idle', highlight, focus }: { mode?: 'idle' | 'config' | 'paused' | 'approve' | 'edit' | 'reject' | 'respond'; highlight?: 'tools' | 'decisions' | 'note'; focus?: 'slip' }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const red = roleColour('danger');
  const lit = highlight !== undefined || mode !== 'idle';
  const stroke = mode === 'reject' ? red : mode === 'respond' || mode === 'approve' || mode === 'edit' ? ok : lit ? accent : INK;
  const lines: { label: string; y: number; mark: 'tools' | 'decisions' | 'note' }[] = [
    { label: 'interruptOn', y: 118, mark: 'tools' },
    { label: 'allowedDecisions', y: 150, mark: 'decisions' },
    { label: 'description', y: 182, mark: 'note' },
  ];
  return (
    <g>
      <SketchRect seedKey="ap/counter" x={X.counter} y={52} w={X.counterW} h={150} rounded stroke={stroke} strokeWidth={mode === 'idle' && !highlight ? 1.7 : 2.2} dashed={mode === 'idle' && !highlight} />
      <T x={X.counter + X.counterW / 2} y={72} size={15} weight={700} fill={stroke === INK ? INK : stroke}>เคาน์เตอร์</T>
      <T x={X.counter + X.counterW / 2} y={94} size={14} mono fill={MUTED}>HITL</T>
      {mode === 'config' ? (
        <g>
          {lines.map((line) => {
            const on = highlight === line.mark;
            return (
              <g key={line.label}>
                {on ? <SketchRect seedKey={`ap/config/${line.mark}`} x={X.counter + 8} y={line.y - 14} w={X.counterW - 16} h={27} rounded stroke={accent} strokeWidth={2.2} fill={accent} /> : null}
                <T x={X.counter + X.counterW / 2} y={line.y} size={14} weight={on ? 700 : undefined}>{line.label}</T>
              </g>
            );
          })}
        </g>
      ) : null}
      {mode === 'paused' ? <Slip x={X.counter + 24} y={118} w={102} label="ใบเบิก" second="to: alice" tone="accent" strong={focus === 'slip'} /> : null}
      {mode === 'approve' ? <Slip x={X.counter + 24} y={118} w={102} label="✓ อนุมัติ" second="to: alice" tone="success" /> : null}
      {mode === 'edit' ? <Slip x={X.counter + 24} y={118} w={102} label="ใบเบิก (แก้)" second="to: bob" tone="accent" corrected /> : null}
      {mode === 'reject' ? <Slip x={X.counter + 24} y={118} w={102} label="✗ ไม่ส่ง" second="to: alice" tone="danger" /> : null}
      {mode === 'respond' ? <Slip x={X.counter + 24} y={118} w={102} label="ตอบแทน" second="สีฟ้า" tone="success" /> : null}
    </g>
  );
}

function DecisionCard() {
  const ok = roleColour('success');
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey="ap/decision-card" x={282} y={220} w={186} h={78} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.1} />
      <T x={375} y={234} size={14} weight={700}>คำตอบที่อนุญาต</T>
      <T x={292} y={258} size={13} fill={ok} anchor="start">approve / edit</T>
      <T x={292} y={282} size={13} fill={danger} anchor="start">reject</T>
    </g>
  );
}

function Drawer({ lit = false, danger = false, two = false, label = 'state ที่หยุด' }: { lit?: boolean; danger?: boolean; two?: boolean; label?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : MUTED;
  return (
    <g>
      <SketchRect seedKey="ap/drawer" x={282} y={220} w={186} h={78} rounded dashed stroke={stroke} strokeWidth={lit || danger ? 2.2 : 1.3} fill={lit ? accent : undefined} fillOpacity={lit ? 0.1 : undefined} />
      <T x={375} y={236} size={15} weight={700} fill={danger ? red : INK}>ลิ้นชัก</T>
      {two ? (
        <>
          <SketchRect seedKey="ap/slot-a" x={292} y={262} w={78} h={26} rounded stroke={accent} strokeWidth={2} />
          <T x={331} y={275} size={13} mono>table-a</T>
          <SketchRect seedKey="ap/slot-b" x={378} y={262} w={78} h={26} rounded stroke={red} strokeWidth={2.6} dashed />
          <T x={417} y={275} size={13} mono fill={red}>table-b</T>
                  </>
      ) : (
        <>
          <T x={375} y={262} size={11} mono>thread_id: table-a</T>
          <T x={375} y={286} size={13} fill={danger ? red : MUTED}>{label}</T>
        </>
      )}
    </g>
  );
}

export type DeskStep = 'run' | 'gate' | 'config' | 'paused' | 'resume' | 'approve' | 'edit' | 'reject' | 'respond' | 'rejectRespond' | 'wrongthread' | 'fakeSuccess' | 'limit';

export function ApprovalDesk({ step, highlight, noDrawer = false }: { step: DeskStep; highlight?: 'slip' | 'flag' | 'decisions' | 'drawer' | 'command' | 'note' | 'tools'; noDrawer?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const muted = MUTED;

  if (step === 'rejectRespond') {
    return (
      <Svg label="reject ไม่ให้ทำ กับ respond ตอบแทน tool">
        <Agent />
        <ToolBox state="blocked" />
        <SketchRect seedKey="ap/rr-l" x={160} y={52} w={140} h={128} rounded stroke={danger} strokeWidth={2.4} />
        <T x={230} y={78} size={17} weight={700} fill={danger}>reject</T>
        <T x={230} y={106} size={14} fill={danger}>✗ ไม่ให้ทำ</T>
        <T x={230} y={134} size={13} fill={muted}>บอกเหตุผลกลับ</T>
        <SketchRect seedKey="ap/rr-r" x={312} y={52} w={140} h={128} rounded stroke={ok} strokeWidth={2.4} />
        <T x={382} y={78} size={17} weight={700} fill={ok}>respond</T>
        <T x={382} y={106} size={14} fill={ok}>คนตอบแทน tool</T>
        <T x={382} y={134} size={13} fill={muted}>เฉพาะ ask_user</T>
        <T x={240} y={222} size={15} weight={600} fill={muted}>tool ไม่รันทั้งคู่</T>
      </Svg>
    );
  }

  const counterMode = step === 'config' ? 'config' : step === 'paused' || step === 'gate' || step === 'resume' || step === 'limit' || step === 'wrongthread' ? 'paused' : step === 'approve' ? 'approve' : step === 'edit' ? 'edit' : step === 'reject' ? 'reject' : step === 'respond' || step === 'fakeSuccess' ? 'respond' : 'idle';
  const counterHighlight = step === 'config' && (highlight === 'tools' || highlight === 'decisions' || highlight === 'note') ? highlight : undefined;
  const hasCounter = step !== 'run';
  const holdingSlip = hasCounter && step !== 'config';
  const running = step === 'run' || step === 'approve' || step === 'edit';
  const blocked = step === 'reject' || step === 'respond' || step === 'fakeSuccess';
  const managerOn = step !== 'run' && step !== 'config';

  return (
    <Svg label="ครัวเขียนใบเบิก เคาน์เตอร์ HITL ให้คนเซ็นก่อน agent รัน tool">
      <Kitchen />
      <Agent lit={running} danger={step === 'wrongthread'} />
      <ToolBox state={running ? 'run' : blocked ? 'blocked' : 'idle'} />
      {hasCounter ? <Counter mode={counterMode} highlight={counterHighlight} focus={highlight === 'slip' ? 'slip' : undefined} /> : null}

      {/* the kitchen's slip on the way in: only when there is no counter, or not yet held */}
      {step === 'run' ? <Slip /> : null}

      {/* arrows */}
      {step === 'run' ? (
        <>
          <SketchArrow seedKey="ap/a-kitchen" x1={376} y1={100} x2={370} y2={100} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="ap/a-run-slip" x1={308} y1={100} x2={124} y2={100} stroke={INK} strokeWidth={2.2} />
          <SketchArrow seedKey="ap/a-run-tool" x1={76} y1={124} x2={76} y2={132} stroke={ok} strokeWidth={2.4} />
        </>
      ) : null}
      {step === 'config' ? (
        <>
          <SketchArrow seedKey="ap/a-config-in" x1={376} y1={144} x2={306} y2={144} stroke={muted} strokeWidth={1.4} dashed />
          <T x={219} y={30} size={14} fill={muted}>ตั้งกฎที่เคาน์เตอร์</T>
        </>
      ) : null}
      {step === 'gate' ? (
        <>
          <SketchArrow seedKey="ap/a-gate-in" x1={376} y1={144} x2={306} y2={144} stroke={muted} strokeWidth={1.4} dashed />
          <SketchArrow seedKey="ap/a-gate-wait" x1={132} y1={94} x2={124} y2={94} stroke={muted} strokeWidth={1.4} dashed />
          <T x={219} y={30} size={14} fill={muted}>รอเซ็น</T>
        </>
      ) : null}
      {holdingSlip && step !== 'gate' && step !== 'respond' && step !== 'fakeSuccess' ? (
        <SketchArrow seedKey="ap/a-hold-in" x1={376} y1={144} x2={306} y2={144} stroke={muted} strokeWidth={1.4} dashed />
      ) : null}
      {step === 'paused' ? (
        <>
          <SketchArrow seedKey="ap/a-pause-wait" x1={132} y1={94} x2={124} y2={94} stroke={muted} strokeWidth={1.4} dashed />
          <SketchRect seedKey="ap/flag" x={134} y={16} w={170} h={26} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={219} y={29} size={12} mono weight={700}>__interrupt__</T>
          <SketchLine seedKey="ap/pause-to-drawer" x1={250} y1={202} x2={318} y2={220} stroke={accent} strokeWidth={1.6} dashed />
        </>
      ) : null}
      {step === 'resume' || step === 'limit' ? (
        <>
          <SketchArrow seedKey="ap/a-cmd" x1={138} y1={266} x2={170} y2={206} stroke={accent} strokeWidth={2.2} />
          <T x={144} y={232} size={12} mono anchor="start" fill={accent}>Command</T>
          <SketchArrow seedKey="ap/a-back" x1={132} y1={94} x2={124} y2={94} stroke={ok} strokeWidth={2.4} />
          <SketchArrow seedKey="ap/a-tool" x1={76} y1={124} x2={76} y2={132} stroke={ok} strokeWidth={2.4} />
          
        </>
      ) : null}
      {step === 'approve' || step === 'edit' ? (
        <>
          <SketchArrow seedKey="ap/a-go" x1={132} y1={94} x2={124} y2={94} stroke={ok} strokeWidth={2.4} />
          <SketchArrow seedKey="ap/a-tool-go" x1={76} y1={124} x2={76} y2={132} stroke={ok} strokeWidth={2.4} />
          <T x={219} y={30} size={14} fill={ok}>{step === 'edit' ? 'แก้แล้วรัน' : 'รันตามใบเดิม'}</T>
        </>
      ) : null}
      {step === 'reject' ? (
        <>
          <SketchArrow seedKey="ap/a-reject" x1={132} y1={94} x2={124} y2={94} stroke={danger} strokeWidth={2} dashed />
          <T x={219} y={30} size={14} fill={danger}>ไม่รัน + บอกเหตุผล</T>
        </>
      ) : null}
      {step === 'respond' || step === 'fakeSuccess' ? (
        <SketchArrow seedKey="ap/a-respond" x1={306} y1={150} x2={374} y2={150} stroke={ok} strokeWidth={2.2} />
      ) : null}
      {step === 'respond' ? <T x={340} y={134} size={13} fill={ok}>ตอบกลับ</T> : null}
      {step === 'fakeSuccess' ? (
        <>
          <SketchRect seedKey="ap/receipt" x={362} y={186} w={106} h={30} rounded stroke={ok} strokeWidth={2.2} fill={ok} />
          <T x={415} y={201} size={13} weight={700}>✓ ส่งแล้ว</T>
          <T x={219} y={30} size={13} fill={danger}>แต่ tool ไม่ได้รัน</T>
        </>
      ) : null}

      {step === 'wrongthread' ? (
        <T x={219} y={30} size={13} fill={danger}>Command ผิดโต๊ะ</T>
      ) : null}

      {managerOn ? <Manager lit={step !== 'gate' && step !== 'paused'} danger={step === 'wrongthread'} /> : null}

      {step === 'paused' && highlight === 'decisions' ? <DecisionCard /> : noDrawer ? (
        <g>
          <SketchRect seedKey="ap/no-drawer" x={282} y={220} w={186} h={78} rounded dashed stroke={danger} strokeWidth={2.2} />
          <T x={375} y={252} size={15} weight={700} fill={danger}>ไม่มีลิ้นชัก</T>
          <T x={375} y={278} size={13} fill={danger}>state หาย</T>
        </g>
      ) : step === 'run' || step === 'config' || step === 'gate' ? null : (
        <Drawer
          lit={highlight === 'drawer' || (step !== 'paused' && step !== 'wrongthread')}
          danger={step === 'wrongthread'}
          two={step === 'wrongthread'}
          label={step === 'limit' ? 'thread_id เดิม' : 'state ที่หยุด'}
        />
      )}
    </Svg>
  );
}

/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`st26/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`st26/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}
