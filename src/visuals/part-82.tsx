// Part 82's drawings.
// ToolRound: the kitchen writes a tool call, the tool throws, and the message the kitchen reads
// back (ToolMessage) is written either by LangChain or by our onError.
// ModelCall: a model call that fails before any answer exists.
// ModelLadder: the primary model fails, the same order walks down the fallback list, and an
// exhausted list throws.
import type { ReactNode } from 'react';
import { SketchArrow, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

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

// ---------------------------------------------------------------------------------------------
// ToolRound — one round trip, drawn as a loop: the kitchen sends the call, the tool throws, and
// the message that comes back is the one the kitchen reads.

export type ToolRoundStep = 'round' | 'gate' | 'request' | 'filter';
export type ToolRoundMark = 'slip' | 'gate' | 'request' | 'filter';

const CHEF = { x: 12, y: 16, w: 136, h: 78 };
const TOOL = { x: 300, y: 16, w: 148, h: 78 };
const GATE = { x: 300, y: 168, w: 148, h: 78 };
const MSG = { x: 48, y: 168, w: 184, h: 78 };
const SLIP_TAG = { x: 20, y: 258, w: 240, h: 32 };
const OPTION_TAG = { x: 300, y: 258, w: 148, h: 32 };

/**
 * `step` adds one element each: the gate (our onError) on the way back, the request it receives,
 * and the tools option that limits which cards it watches. `missing` is the mistake: onError
 * returned nothing, so no ToolMessage is written and the error leaves invoke.
 */
export function ToolRound({
  step,
  highlight,
  slip,
  missing = false,
}: {
  step: ToolRoundStep;
  highlight?: ToolRoundMark;
  /** What the ToolMessage carried, in a tag under it: the raw error, or the words we chose. */
  slip?: { text: string; tone?: 'danger' | 'accent' };
  missing?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const gate = step !== 'round';
  const option = step === 'request' ? 'request' : step === 'filter' ? 'tools' : null;
  const slipTone = slip?.tone === 'danger' ? danger : slip?.tone === 'accent' ? accent : INK;
  const gateLit = highlight === 'gate' && !missing;
  const slipLit = highlight === 'slip' && !missing;
  const optionLit = (highlight === 'request' && option === 'request') || (highlight === 'filter' && option === 'tools');

  return (
    <Svg
      w={460}
      h={302}
      label={
        missing
          ? 'ครัวเขียนใบเบิก tool โยน error ด่าน onError ไม่คืนค่าจึงไม่มี ToolMessage และ error ออกมาที่ invoke'
          : 'ครัวเขียนใบเบิก tool โยน error ด่าน onError เขียนข้อความบน ToolMessage แล้วครัวอ่านใบนั้น'
      }
    >
      {/* the kitchen writes the call */}
      <SketchRect seedKey="p82/tr/chef" x={CHEF.x} y={CHEF.y} w={CHEF.w} h={CHEF.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 28} size={18} weight={700}>
        ครัว
      </T>
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 54} mono fill={MUTED}>
        model
      </T>
      <SketchArrow seedKey="p82/tr/call" x1={CHEF.x + CHEF.w + 4} y1={56} x2={TOOL.x - 4} y2={56} stroke={INK} strokeWidth={1.6} />
      <T x={224} y={34} fill={MUTED}>
        เรียก tool
      </T>

      {/* the tool that throws */}
      <SketchRect seedKey="p82/tr/tool" x={TOOL.x} y={TOOL.y} w={TOOL.w} h={TOOL.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={TOOL.x + TOOL.w / 2} y={TOOL.y + 28} size={18} weight={700}>
        tool
      </T>
      <T x={TOOL.x + TOOL.w / 2} y={TOOL.y + 54} mono fill={MUTED}>
        broken_lookup
      </T>

      {/* the error walks back into the gate; without the gate it reaches the message directly */}
      {gate ? (
        <SketchArrow seedKey="p82/tr/error" x1={374} y1={TOOL.y + TOOL.h + 2} x2={374} y2={GATE.y - 3} stroke={INK} strokeWidth={1.6} />
      ) : (
        <>
          <SketchPath seedKey="p82/tr/error-path" d={`M374,${TOOL.y + TOOL.h + 2} V215 H282`} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="p82/tr/error" x1={284} y1={215} x2={MSG.x + MSG.w + 4} y2={215} stroke={INK} strokeWidth={1.6} />
        </>
      )}
      <T x={362} y={124} anchor="end" fill={MUTED}>
        โยน error
      </T>

      {/* what the gate does with it */}
      {gate ? (
        missing ? (
          <T x={266} y={215} size={22} weight={700} fill={danger}>
            ✗
          </T>
        ) : (
          <>
            <SketchArrow seedKey="p82/tr/write" x1={GATE.x - 4} y1={215} x2={MSG.x + MSG.w + 4} y2={215} stroke={INK} strokeWidth={1.6} />
            <T x={266} y={186} fill={MUTED}>
              เขียน
            </T>
          </>
        )
      ) : null}

      {/* the gate: our onError decides the words */}
      {gate ? (
        <>
          <SketchRect
            seedKey="p82/tr/gate"
            x={GATE.x}
            y={GATE.y}
            w={GATE.w}
            h={GATE.h}
            rounded
            dashed={missing}
            stroke={missing ? danger : gateLit ? accent : INK}
            strokeWidth={missing || gateLit ? 2.8 : 1.8}
            fill={gateLit ? accent : undefined}
          />
          <T x={GATE.x + GATE.w / 2} y={GATE.y + 28} size={18} weight={700} fill={missing ? danger : INK}>
            ด่าน
          </T>
          <T x={GATE.x + GATE.w / 2} y={GATE.y + 54} mono fill={missing ? danger : INK} weight={gateLit ? 700 : undefined}>
            onError
          </T>
        </>
      ) : null}

      {/* the message the kitchen reads */}
      <SketchRect
        seedKey="p82/tr/msg"
        x={MSG.x}
        y={MSG.y}
        w={MSG.w}
        h={MSG.h}
        rounded
        dashed={missing}
        stroke={missing ? MUTED : slipLit ? accent : INK}
        strokeWidth={missing ? 1.4 : slipLit ? 2.8 : 1.8}
        fill={slipLit ? accent : undefined}
      />
      <T x={MSG.x + MSG.w / 2} y={MSG.y + 28} mono weight={700} fill={missing ? MUTED : INK}>
        ToolMessage
      </T>
      <T x={MSG.x + MSG.w / 2} y={MSG.y + 54} mono fill={MUTED}>
        {missing ? '—' : 'status: error'}
      </T>
      {gate && !missing ? (
        <>
          <SketchArrow seedKey="p82/tr/read" x1={100} y1={MSG.y - 2} x2={100} y2={CHEF.y + CHEF.h + 4} stroke={INK} strokeWidth={1.6} />
          <T x={112} y={130} anchor="start" fill={MUTED}>
            ครัวอ่าน
          </T>
        </>
      ) : null}

      {/* the tags: what the slip carried, and the option the gate is given */}
      {slip && !missing ? (
        <>
          <SketchRect
            seedKey="p82/tr/slip-tag"
            x={SLIP_TAG.x}
            y={SLIP_TAG.y}
            w={SLIP_TAG.w}
            h={SLIP_TAG.h}
            rounded
            dashed
            stroke={slipTone}
            strokeWidth={2}
          />
          <T x={SLIP_TAG.x + SLIP_TAG.w / 2} y={SLIP_TAG.y + 16} mono fill={slipTone} weight={600}>
            {slip.text}
          </T>
        </>
      ) : null}
      {option !== null ? (
        <>
          <SketchRect
            seedKey="p82/tr/option-tag"
            x={OPTION_TAG.x}
            y={OPTION_TAG.y}
            w={OPTION_TAG.w}
            h={OPTION_TAG.h}
            rounded
            dashed
            stroke={optionLit ? accent : INK}
            strokeWidth={optionLit ? 2.6 : 1.6}
            fill={optionLit ? accent : undefined}
          />
          <T x={OPTION_TAG.x + OPTION_TAG.w / 2} y={OPTION_TAG.y + 16} mono weight={optionLit ? 700 : undefined}>
            {option}
          </T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ModelCall — the call leaves, the provider refuses it, and no answer ever comes back.

export function ModelCall() {
  const danger = roleColour('danger');
  return (
    <Svg w={460} h={332} label="ครัวส่ง messages ไปที่ผู้ให้บริการ ผู้ให้บริการตอบ 400 กลับมา invoke จึงโยน error และไม่มี AIMessage ให้อ่าน">
      {/* the kitchen's call */}
      <SketchRect seedKey="p82/mc/chef" x={110} y={12} w={240} h={80} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={42} size={18} weight={700}>
        ครัว
      </T>
      <T x={230} y={68} mono fill={MUTED}>
        model: brokenModel
      </T>
      <SketchArrow seedKey="p82/mc/call" x1={230} y1={94} x2={230} y2={124} stroke={INK} strokeWidth={1.6} />
      <T x={242} y={109} anchor="start" fill={MUTED}>
        messages
      </T>

      {/* the provider refuses */}
      <SketchRect seedKey="p82/mc/provider" x={110} y={128} w={240} h={80} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={158} size={18} weight={700}>
        ผู้ให้บริการ
      </T>
      <T x={230} y={184} mono fill={MUTED}>
        400
      </T>

      {/* nothing comes back: the error leaves invoke */}
      <SketchArrow seedKey="p82/mc/fail" x1={230} y1={210} x2={230} y2={242} stroke={danger} strokeWidth={1.8} dashed />
      <T x={242} y={226} anchor="start" size={18} weight={700} fill={danger}>
        ✗ ไม่รับ
      </T>
      <SketchRect seedKey="p82/mc/error" x={110} y={246} w={240} h={74} rounded dashed stroke={danger} strokeWidth={2} />
      <T x={230} y={276} size={18} weight={700} fill={danger}>
        invoke โยน error
      </T>
      <T x={230} y={302} mono fill={MUTED}>
        ไม่มี AIMessage
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ModelLadder — the primary model, then the fallback list in order.

export type LadderStep = 'ladder' | 'exhausted';
export type LadderMark = 'primary' | 'backup' | 'exit';

const PRIME = { x: 64, y: 24, w: 236, h: 74 };
const BACK1 = { x: 64, y: 120, w: 236, h: 74 };
const BACK2 = { x: 64, y: 216, w: 236, h: 74 };
const EXIT = { x: 64, y: 312, w: 236, h: 52 };

/**
 * `step` adds one element each: the backup list, then the exit when the list is exhausted.
 * `danger` is the watchout state: the backups are the ones that fail, so a list is no fix by
 * itself. `backupNote` replaces the model line of the backups, for the list of other models.
 */
export function ModelLadder({
  step,
  highlight,
  danger = false,
  backupNote,
}: {
  step: LadderStep;
  highlight?: LadderMark;
  danger?: boolean;
  backupNote?: string;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const ok = roleColour('success');
  const exhausted = step === 'exhausted';
  const backupDanger = danger && highlight === 'backup';
  const backupStroke = backupDanger ? dangerColour : highlight === 'backup' ? accent : INK;
  const backupWidth = backupDanger || highlight === 'backup' ? 2.8 : 1.8;
  const primeLit = highlight === 'primary';

  return (
    <Svg
      w={460}
      h={376}
      label={
        exhausted
          ? 'ครัวหลักและครัวสำรองตามรายชื่อล้วนไม่รับ หมดรายชื่อแล้วจึงโยน error'
          : 'ครัวหลักไม่รับ ใบสั่งเดิมเดินลงรายชื่อครัวสำรองตามลำดับ จนครัวหนึ่งตอบได้'
      }
    >
      {/* the primary model */}
      <SketchRect
        seedKey="p82/ml/prime"
        x={PRIME.x}
        y={PRIME.y}
        w={PRIME.w}
        h={PRIME.h}
        rounded
        stroke={primeLit ? accent : INK}
        strokeWidth={primeLit ? 2.8 : 1.8}
        fill={primeLit ? accent : undefined}
      />
      <T x={PRIME.x + PRIME.w / 2} y={PRIME.y + 26} size={18} weight={700}>
        ครัวหลัก
      </T>
      <T x={PRIME.x + PRIME.w / 2} y={PRIME.y + 52} mono fill={MUTED}>
        model: brokenModel
      </T>
      <T x={316} y={PRIME.y + 26} anchor="start" weight={600} fill={dangerColour}>
        ✗ 400
      </T>

      <SketchArrow seedKey="p82/ml/a1" x1={182} y1={PRIME.y + PRIME.h + 2} x2={182} y2={BACK1.y - 3} stroke={INK} strokeWidth={1.6} />
      <SketchRect
        seedKey="p82/ml/back1"
        x={BACK1.x}
        y={BACK1.y}
        w={BACK1.w}
        h={BACK1.h}
        rounded
        stroke={backupStroke}
        strokeWidth={backupWidth}
      />
      <T x={BACK1.x + BACK1.w / 2} y={BACK1.y + 26} size={18} weight={700} fill={backupDanger ? dangerColour : INK}>
        ครัวสำรอง 1
      </T>
      <T x={BACK1.x + BACK1.w / 2} y={BACK1.y + 52} mono fill={backupDanger ? dangerColour : MUTED}>
        {backupNote ?? 'llm'}
      </T>
      <T x={316} y={BACK1.y + 26} anchor="start" weight={600} fill={exhausted ? dangerColour : ok}>
        {exhausted ? '✗ 400' : '✓ ตอบแล้ว'}
      </T>

      <SketchArrow seedKey="p82/ml/a2" x1={182} y1={BACK1.y + BACK1.h + 2} x2={182} y2={BACK2.y - 3} stroke={INK} strokeWidth={1.6} />
      <SketchRect
        seedKey="p82/ml/back2"
        x={BACK2.x}
        y={BACK2.y}
        w={BACK2.w}
        h={BACK2.h}
        rounded
        stroke={backupStroke}
        strokeWidth={backupWidth}
      />
      <T x={BACK2.x + BACK2.w / 2} y={BACK2.y + 26} size={18} weight={700} fill={backupDanger ? dangerColour : INK}>
        ครัวสำรอง 2
      </T>
      <T x={BACK2.x + BACK2.w / 2} y={BACK2.y + 52} mono fill={backupDanger ? dangerColour : MUTED}>
        {backupNote ?? '…'}
      </T>
      {exhausted ? (
        <T x={316} y={BACK2.y + 26} anchor="start" weight={600} fill={dangerColour}>
          ✗ 400
        </T>
      ) : null}

      {exhausted ? (
        <>
          <SketchArrow seedKey="p82/ml/a3" x1={182} y1={BACK2.y + BACK2.h + 2} x2={182} y2={EXIT.y - 3} stroke={INK} strokeWidth={1.6} />
          <SketchRect
            seedKey="p82/ml/exit"
            x={EXIT.x}
            y={EXIT.y}
            w={EXIT.w}
            h={EXIT.h}
            rounded
            stroke={highlight === 'exit' ? accent : dangerColour}
            strokeWidth={highlight === 'exit' ? 2.8 : 1.8}
            fill={highlight === 'exit' ? accent : undefined}
          />
          <T x={EXIT.x + EXIT.w / 2} y={EXIT.y + 26} size={18} weight={700} fill={dangerColour}>
            โยน error ออกมา
          </T>
        </>
      ) : null}
    </Svg>
  );
}
