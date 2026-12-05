// Part 32's drawing: the Part 26 approval desk (counter, slip, inspector, drawer)
// moved next to a real CLI terminal that asks y/n in the middle of a turn.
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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : 'var(--rs-font)'}
    >
      {children}
    </text>
  );
}

export type ResumeStep =
  | 'scripted'
  | 'turn'
  | 'paused'
  | 'recall'
  | 'order'
  | 'approveReject'
  | 'approve'
  | 'reject'
  | 'loop'
  | 'loop2'
  | 'early'
  | 'truthy'
  | 'count'
  | 'singleif';

const TERMINAL = { x: 6, y: 6, w: 220, h: 318 };
const COUNTER = { x: 250, y: 6, w: 224, h: 132 };
const INSPECTOR = { x: 250, y: 148, w: 224, h: 62 };
const DRAWER = { x: 250, y: 218, w: 224, h: 106 };

function terminalLines(step: ResumeStep): { text: string; fill?: string; mono?: boolean }[] {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  switch (step) {
    case 'scripted':
      return [
        { text: 'Part 31:', mono: true },
        { text: 'decisions: [', mono: true },
        { text: '  { type: "approve" }', mono: true, fill: accent },
        { text: ']', mono: true },
        { text: '(เขียนตาย ไม่ถาม)', fill: MUTED },
      ];
    case 'turn':
      return [
        { text: 'คุณ: ลบ id 9' },
        { text: '__interrupt__', mono: true, fill: accent },
        { text: '(ยังไม่ตอบ)', fill: MUTED },
      ];
    case 'paused':
      return [
        { text: '__interrupt__', mono: true, fill: accent },
        { text: 'actionRequests: 1', mono: true },
        { text: '(ยังไม่มี AI:)', fill: MUTED },
      ];
    case 'recall':
      return [
        { text: '__interrupt__', mono: true, fill: accent },
        { text: 'actionRequests', mono: true },
        { text: 'reviewConfigs', mono: true },
        { text: 'Command({ resume })', mono: true },
      ];
    case 'order':
      return [
        { text: 'decisions:', mono: true },
        { text: '[ 1, 2 ]', mono: true, fill: accent },
        { text: '(ตามใบ 1, 2)', fill: MUTED },
      ];
    case 'approveReject':
      return [
        { text: 'approve ✓', mono: true, fill: roleColour('success') },
        { text: 'reject ✗', mono: true, fill: danger },
        { text: '+ message', fill: MUTED },
      ];
    case 'approve':
      return [
        { text: '{ type:', mono: true },
        { text: '  "approve" }', mono: true, fill: roleColour('success') },
        { text: 'รันตาม args เดิม', fill: MUTED },
      ];
    case 'reject':
      return [
        { text: '{ type:', mono: true },
        { text: '  "reject",', mono: true, fill: danger },
        { text: '  message: "…" }', mono: true },
      ];
    case 'loop':
      return [
        { text: 'while (', mono: true },
        { text: '  __interrupt__', mono: true, fill: accent },
        { text: ') resume', mono: true },
      ];
    case 'loop2':
      return [
        { text: 'while (…)', mono: true },
        { text: 'resume', mono: true },
        { text: 'ถามใบใหม่', fill: accent },
      ];
    case 'early':
      return [
        { text: 'AI: ', mono: true, fill: danger },
        { text: '🔐 ขออนุมัติ', mono: true },
        { text: 'y/n: _', mono: true },
      ];
    case 'truthy':
      return [
        { text: 'answer = "n"', mono: true },
        { text: 'answer ? approve', mono: true },
        { text: '→ อนุมัติ', mono: true, fill: danger },
      ];
    case 'count':
      return [
        { text: 'decisions: 1', mono: true },
        { text: 'actionRequests: 2', mono: true },
        { text: '→ Error', mono: true, fill: danger },
      ];
    case 'singleif':
      return [
        { text: 'if (__interrupt__)', mono: true },
        { text: 'resume ครั้งเดียว', mono: true },
        { text: 'AI: ', mono: true, fill: danger },
      ];
  }
}

function Slip({
  x,
  y,
  w,
  label,
  second,
  tone = 'ink',
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  second?: string;
  tone?: 'ink' | 'accent' | 'danger' | 'success' | 'muted';
  dashed?: boolean;
}) {
  const colour =
    tone === 'accent'
      ? roleColour('accent')
      : tone === 'danger'
        ? roleColour('danger')
        : tone === 'success'
          ? roleColour('success')
          : tone === 'muted'
            ? MUTED
            : INK;
  return (
    <g>
      <SketchRect
        seedKey={`rd/slip/${x}/${y}/${w}/${label}`}
        x={x}
        y={y}
        w={w}
        h={54}
        rounded
        stroke={colour}
        strokeWidth={tone === 'ink' ? 1.6 : 2.4}
        fill={tone === 'ink' ? undefined : colour}
        fillOpacity={tone === 'ink' ? undefined : 0.14}
        dashed={dashed}
      />
      <T x={x + w / 2} y={y + 17} size={17} weight={700} fill={tone === 'danger' ? colour : INK}>
        {label}
      </T>
      {second ? (
        <T x={x + w / 2} y={y + 38} size={17} mono fill={tone === 'muted' ? MUTED : INK}>
          {second}
        </T>
      ) : null}
    </g>
  );
}

export function ResumeDesk({ step, highlight }: { step: ResumeStep; highlight?: 'new' | 'pair' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;
  const lines = terminalLines(step);

  const counterTitle =
    step === 'order' || step === 'count'
      ? '2 ใบ'
      : step === 'loop2' || step === 'singleif'
        ? 'ใบที่ 2'
        : step === 'recall'
          ? '__interrupt__'
          : step === 'paused'
            ? '__interrupt__'
            : 'เคาน์เตอร์ HITL';
  const counterColour =
    step === 'early' || step === 'truthy' || step === 'count' || step === 'singleif'
      ? danger
      : step === 'approve' || step === 'loop2'
        ? accent
        : INK;

  const inspectorTitle =
    step === 'scripted'
      ? 'ไม่ได้ถาม'
      : step === 'approve'
        ? 'ประทับ ✓'
        : step === 'reject'
          ? 'ประทับ ✗'
          : step === 'truthy'
            ? 'n → ✓?'
            : step === 'count'
              ? 'ตอบไม่ครบ'
              : step === 'early' || step === 'singleif'
                ? 'ยังรอ'
                : 'ผู้ตรวจ';
  const inspectorColour =
    step === 'truthy' || step === 'count' || step === 'early' || step === 'singleif'
      ? danger
      : step === 'approve'
        ? success
        : step === 'reject'
          ? danger
          : INK;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label="เทอร์มินัล CLI ถาม y/n อยู่ข้างเคาน์เตอร์ HITL ที่มีใบเบิก ผู้ตรวจ และลิ้นชัก state"
      fontFamily="var(--rs-font)"
    >
      {/* ---------------- terminal: the CLI and the person answering ---------------- */}
      <SketchRect seedKey="rd/terminal" x={TERMINAL.x} y={TERMINAL.y} w={TERMINAL.w} h={TERMINAL.h} rounded stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="rd/terminal-bar" x={TERMINAL.x} y={TERMINAL.y} w={TERMINAL.w} h={28} rounded stroke={INK} strokeWidth={1.4} />
      <T x={TERMINAL.x + 16} y={TERMINAL.y + 15} size={17} weight={700} anchor="start">
        CLI
      </T>
      <T x={TERMINAL.x + TERMINAL.w - 14} y={TERMINAL.y + 15} size={17} fill={muted} anchor="end">
        ผู้ใช้ / ผู้ตรวจ
      </T>
      {lines.map((line, index) => (
        <T
          key={`${step}-${index}`}
          x={TERMINAL.x + 14}
          y={TERMINAL.y + 48 + index * 28}
          size={17}
          mono={line.mono}
          fill={line.fill ?? INK}
          anchor="start"
        >
          {line.text}
        </T>
      ))}
      {step === 'early' ? (
        <SketchRect seedKey="rd/early-mark" x={TERMINAL.x + 10} y={TERMINAL.y + 36} w={TERMINAL.w - 20} h={26} rounded stroke={danger} strokeWidth={2.2} fill={danger} fillOpacity={0.12} />
      ) : null}
      <line x1={TERMINAL.x + 14} x2={TERMINAL.x + TERMINAL.w - 14} y1={TERMINAL.y + 258} y2={TERMINAL.y + 258} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 4" />
      <T x={TERMINAL.x + 14} y={TERMINAL.y + 278} size={17} fill={MUTED} anchor="start">
        ผลจริง: AI หลังตอบครบ
      </T>

      {/* ---------------- counter + slip ---------------- */}
      <SketchRect
        seedKey={`rd/counter/${step}`}
        x={COUNTER.x}
        y={COUNTER.y}
        w={COUNTER.w}
        h={COUNTER.h}
        rounded
        stroke={counterColour}
        strokeWidth={counterColour === INK ? 1.8 : 2.6}
      />
      <T x={COUNTER.x + COUNTER.w / 2} y={COUNTER.y + 18} size={17} weight={700} fill={counterColour === INK ? INK : counterColour}>
        {counterTitle}
      </T>
      <T x={COUNTER.x + COUNTER.w / 2} y={COUNTER.y + 38} size={17} fill={muted}>
        {step === 'recall'
          ? 'actionRequests'
          : step === 'order' || step === 'count'
            ? '1 ใบ ต่อ 1 คำตอบ'
            : step === 'loop2' || step === 'singleif'
              ? 'ใบใหม่หลัง resume'
              : step === 'paused'
                ? 'ใบเบิกที่รอ'
                : 'ครัวเขียนใบเบิก'}
      </T>

      {step === 'order' || step === 'count' || step === 'loop2' || step === 'singleif' ? (
        <>
          <Slip
            x={COUNTER.x + 12}
            y={COUNTER.y + 54}
            w={97}
            label="1 delete"
            second="id 22"
            tone={highlight === 'new' ? 'muted' : highlight === 'pair' ? 'accent' : 'ink'}
            dashed={highlight === 'new'}
          />
          <Slip
            x={COUNTER.x + 115}
            y={COUNTER.y + 54}
            w={97}
            label="2 delete"
            second="id 21"
            tone={step === 'loop2' || step === 'singleif' ? 'accent' : 'ink'}
            dashed={step === 'singleif'}
          />
        </>
      ) : step === 'approveReject' ? (
        <>
          <Slip x={COUNTER.x + 12} y={COUNTER.y + 54} w={97} label="✓ อนุมัติ" second="id 22" tone="success" />
          <Slip x={COUNTER.x + 113} y={COUNTER.y + 54} w={97} label="✗ ปฏิเสธ" second="id 21" tone="danger" />
        </>
      ) : (
        <Slip
          x={COUNTER.x + 12}
          y={COUNTER.y + 54}
          w={COUNTER.w - 24}
          label={
            step === 'approve'
              ? '✓ อนุมัติ'
              : step === 'reject'
                ? '✗ ปฏิเสธ'
                : step === 'truthy'
                  ? 'ตอบ n'
                  : 'delete_expense'
          }
          second={step === 'reject' ? 'message: "…"' : 'args { id: 9 }'}
          tone={
            step === 'approve'
              ? 'success'
              : step === 'reject' || step === 'truthy' || step === 'early'
                ? 'danger'
                : step === 'paused' || step === 'recall' || step === 'loop'
                  ? 'accent'
                  : 'ink'
          }
        />
      )}

      {/* the mis-stamped slip: n but a green check */}
      {step === 'truthy' ? (
        <T x={COUNTER.x + COUNTER.w - 16} y={COUNTER.y + 78} size={17} fill={success} weight={700} anchor="end">
          ✓
        </T>
      ) : null}

      {/* answer chips: two for a pair, one filled + one missing for the count bug */}
      {step === 'order' || step === 'count' ? (
        <>
          <circle cx={COUNTER.x + 54} cy={COUNTER.y + 121} r={9} fill={highlight === 'pair' ? accent : INK} />
          <T x={COUNTER.x + 54} y={COUNTER.y + 121} size={17} fill="#fff" weight={700}>
            1
          </T>
          {step === 'count' ? (
            <>
              <circle cx={COUNTER.x + 170} cy={COUNTER.y + 121} r={9} fill="none" stroke={danger} strokeWidth={2} strokeDasharray="4 3" />
              <T x={COUNTER.x + 170} y={COUNTER.y + 121} size={17} fill={danger} weight={700}>
                ?
              </T>
            </>
          ) : (
            <>
              <circle cx={COUNTER.x + 170} cy={COUNTER.y + 121} r={9} fill={highlight === 'pair' ? accent : INK} />
              <T x={COUNTER.x + 170} y={COUNTER.y + 121} size={17} fill="#fff" weight={700}>
                2
              </T>
            </>
          )}
        </>
      ) : null}

      {/* ---------------- inspector ---------------- */}
      <SketchRect
        seedKey="rd/inspector"
        x={INSPECTOR.x}
        y={INSPECTOR.y}
        w={INSPECTOR.w}
        h={INSPECTOR.h}
        rounded
        stroke={inspectorColour}
        strokeWidth={inspectorColour === INK ? 1.5 : 2.4}
        fill={inspectorColour === INK ? undefined : inspectorColour}
        fillOpacity={inspectorColour === INK ? undefined : 0.12}
      />
      <T x={INSPECTOR.x + INSPECTOR.w / 2} y={INSPECTOR.y + 20} size={17} weight={700} fill={inspectorColour === INK ? INK : inspectorColour}>
        {inspectorTitle}
      </T>
      <T x={INSPECTOR.x + INSPECTOR.w / 2} y={INSPECTOR.y + 42} size={17} fill={muted}>
        {step === 'approveReject'
          ? 'approve / reject'
          : step === 'order'
            ? '1 → 2 ตามลำดับ'
            : step === 'count'
              ? 'ขาดใบที่ 2'
              : step === 'loop'
                ? 'ยังมีใบ → ถามอีก'
                : step === 'early' || step === 'singleif'
                  ? 'AI ยังว่าง'
                  : 'y / n'}
      </T>

      {/* ---------------- drawer ---------------- */}
      <SketchRect seedKey="rd/drawer" x={DRAWER.x} y={DRAWER.y} w={DRAWER.w} h={DRAWER.h} rounded dashed stroke={muted} strokeWidth={1.5} />
      <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 20} size={17} weight={700}>
        ลิ้นชัก
      </T>
      <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 42} size={17} mono fill={muted}>
        thread_id
      </T>
      <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 62} size={17} mono fill={muted}>
        expense-cli-hitl
      </T>
      <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 84} size={17} fill={step === 'scripted' ? muted : accent}>
        {step === 'recall' ? 'Command กลับโต๊ะเดิม' : 'state ที่หยุด + คำตอบ'}
      </T>

      {/* ---------------- arrows: question out, Command back ---------------- */}
      <SketchArrow seedKey="rd/a-question" x1={TERMINAL.x + TERMINAL.w + 2} y1={COUNTER.y + 56} x2={COUNTER.x - 2} y2={COUNTER.y + 56} stroke={accent} strokeWidth={2} />
      <SketchArrow seedKey="rd/a-command" x1={COUNTER.x - 2} y1={COUNTER.y + 112} x2={TERMINAL.x + TERMINAL.w + 2} y2={COUNTER.y + 112} stroke={success} strokeWidth={2} />

      {/* ---------------- pending / loop marks ---------------- */}

    </svg>
  );
}
