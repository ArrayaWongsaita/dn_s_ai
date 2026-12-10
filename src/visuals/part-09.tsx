// Part 9's drawings.
// Panel: the model object that carries temperature and maxTokens; invoke only carries the prompt.
// Choice: the next-word candidates and how far temperature opens them up.
// Scale: the 0–2 range of temperature, with the default 1 and our 0.
// Budget: the maxTokens strip, the input outside it, and the reasoning that eats it.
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

/**
 * The model object: ChatOpenAI holds the settings; the prompt slip goes in through invoke.
 * `highlight` lights the setting the slide is talking about.
 */
export function Panel({
  temperature = '0',
  maxTokens = 'ไม่ตั้ง',
  highlight,
}: {
  temperature?: string;
  maxTokens?: string;
  highlight?: 'temperature' | 'maxTokens' | 'both' | 'prompt';
}) {
  const accent = roleColour('accent');
  const litTemp = highlight === 'temperature' || highlight === 'both';
  const litMax = highlight === 'maxTokens' || highlight === 'both';
  const litPrompt = highlight === 'prompt';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label={`model ChatOpenAI เก็บ temperature ${temperature} และ maxTokens ${maxTokens}; invoke ส่ง prompt เข้าไป`}
      fontFamily="var(--rs-font)"
    >
      {/* the call's input: only the question */}
      <SketchRect
        seedKey="p/slip"
        x={10}
        y={112}
        w={98}
        h={64}
        rounded
        stroke={litPrompt ? accent : INK}
        strokeWidth={litPrompt ? 2.6 : 1.8}
      />
      <T x={59} y={134} mono size={16}>
        prompt
      </T>
      <T x={59} y={160} size={16} fill={MUTED}>
        ข้อความถาม
      </T>
      <SketchArrow seedKey="p/in" x1={112} y1={144} x2={164} y2={144} stroke={litPrompt ? accent : INK} strokeWidth={1.8} />

      {/* the model and the two settings it carries */}
      <SketchRect seedKey="p/model" x={170} y={24} w={278} h={250} rounded stroke={INK} strokeWidth={1.8} />
      <T x={309} y={52} mono size={18} weight={600}>
        model
      </T>
      <T x={309} y={81} mono size={16} fill={MUTED}>
        ChatOpenAI
      </T>

      <T x={188} y={136} anchor="start" mono size={17}>
        temperature
      </T>
      <SketchRect
        seedKey="p/temp"
        x={322}
        y={118}
        w={106}
        h={36}
        rounded
        stroke={litTemp ? accent : MUTED}
        strokeWidth={litTemp ? 2.6 : 1.6}
        fill={litTemp ? accent : undefined}
      />
      <T x={375} y={136} mono size={18} weight={litTemp ? 700 : undefined}>
        {temperature}
      </T>

      <T x={188} y={196} anchor="start" mono size={17}>
        maxTokens
      </T>
      <SketchRect
        seedKey="p/max"
        x={322}
        y={178}
        w={106}
        h={36}
        rounded
        stroke={litMax ? accent : MUTED}
        strokeWidth={litMax ? 2.6 : 1.6}
        fill={litMax ? accent : undefined}
      />
      <T x={375} y={196} mono size={17} weight={litMax ? 700 : undefined}>
        {maxTokens}
      </T>
    </svg>
  );
}

export type ChoiceMode = 'sharp' | 'flat';

/** Three next-word candidates: a sharp pile at temperature 0, a flat one at 1.5. */
export function Choice({ mode }: { mode: ChoiceMode }) {
  const accent = roleColour('accent');
  const sharp = mode === 'sharp';
  const words = ['ดอย', 'หมอก', 'กาแฟ'];
  const chances = sharp ? [188, 34, 12] : [124, 96, 70];
  const label = sharp ? 'temperature 0' : 'temperature 1.5';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label={`${label}: คำถัดไปที่เป็นไปได้ ดอย หมอก กาแฟ`}
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="c/badge" x={12} y={10} w={196} h={36} rounded stroke={accent} strokeWidth={2} fill={accent} />
      <T x={110} y={28} mono size={17} weight={700}>
        {label}
      </T>

      <T x={12} y={74} anchor="start" size={16} fill={MUTED}>
        คำถัดไป
      </T>
      <T x={214} y={74} anchor="start" size={16} fill={MUTED}>
        โอกาส
      </T>

      {words.map((word, index) => {
        const y = 88 + index * 58;
        const top = index === 0;
        const open = !sharp;
        return (
          <g key={word}>
            <SketchRect
              seedKey={`c/w/${index}`}
              x={12}
              y={y}
              w={178}
              h={44}
              rounded
              stroke={top ? accent : INK}
              strokeWidth={top ? 2.4 : 1.6}
              fill={top ? accent : undefined}
            />
            <T x={101} y={y + 22} size={18} weight={top ? 600 : undefined}>
              {word}
            </T>
            <SketchRect
              seedKey={`c/bar/${index}`}
              x={214}
              y={y + 10}
              w={chances[index]}
              h={24}
              stroke={top || open ? accent : MUTED}
              strokeWidth={1.4}
              fill={accent}
              fillOpacity={top || open ? 0.35 : 0.14}
            />
          </g>
        );
      })}

      <T x={214} y={282} anchor="start" size={16} fill={MUTED}>
        แท่งยาว = โอกาสมาก
      </T>
    </svg>
  );
}

/** The 0–2 range; the default 1 is always shown, and `point` puts a marker at the value in the slide. */
export function Scale({ point = 0 }: { point?: 0 | 1 | 1.5 | 3 }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const out = point === 3;
  const x0 = 40;
  const x2 = out ? 380 : 420;
  const x1 = (x0 + x2) / 2;
  const at = (value: number) => x0 + (value / 2) * (x2 - x0);
  const px = out ? 430 : at(point);
  const y = 126;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 240"
      role="img"
      aria-label={`temperature 0 ถึง 2, ค่าเริ่มต้น 1${out ? ', 3 อยู่นอกช่วง' : ''}`}
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={28} anchor="start" mono size={17}>
        temperature
      </T>

      {/* the range the docs give */}
      <SketchLine seedKey="s/br" x1={x0} y1={70} x2={x2} y2={70} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="s/br0" x1={x0} y1={62} x2={x0} y2={78} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="s/br2" x1={x2} y1={62} x2={x2} y2={78} stroke={MUTED} strokeWidth={1.4} />
      <T x={(x0 + x2) / 2} y={52} size={16} fill={MUTED}>
        ช่วงที่เอกสารกำหนด
      </T>

      {/* the axis and its three values */}
      <SketchLine seedKey="s/axis" x1={x0} y1={y} x2={out ? 444 : x2} y2={y} stroke={out ? danger : INK} strokeWidth={2} dashed={out} />
      {[0, 1, 2].map((value) => (
        <g key={value}>
          <SketchLine seedKey={`s/t/${value}`} x1={at(value)} y1={y - 10} x2={at(value)} y2={y + 10} stroke={out && value === 2 ? danger : INK} strokeWidth={1.8} />
          <T x={at(value)} y={y + 34} size={18}>
            {value}
          </T>
        </g>
      ))}

      <T x={x1} y={y - 34} size={16} fill={MUTED}>
        ค่าเริ่มต้น 1
      </T>
      <T x={x0} y={y + 64} anchor="start" size={16} fill={accent} weight={600}>
        config ของเรา 0
      </T>

      <SketchEllipse seedKey="s/dot" cx={px} cy={y} w={18} h={18} stroke={out ? danger : accent} strokeWidth={2.4} fill={out ? danger : accent} />
      {point === 1.5 ? (
        <T x={px} y={y + 34} size={18} fill={accent} weight={700}>
          1.5
        </T>
      ) : null}
      {out ? (
        <>
          <T x={430} y={y + 34} size={18} fill={danger} weight={700}>
            3
          </T>
          <T x={448} y={y - 34} anchor="end" size={16} fill={danger} weight={600}>
            นอกช่วง
          </T>
        </>
      ) : null}
    </svg>
  );
}

export type BudgetStep = 'cap' | 'input' | 'split' | 'full' | 'cut' | 'off';

const STRIP_X = 12;
const STRIP_Y = 48;
const STRIP_W = 436;
const STRIP_H = 50;

/**
 * The maxTokens strip: `reasoning` and `text` are the real tokens of the run; `cap` is the ceiling.
 * `finish` adds the finish_reason box; `showInput` adds the question outside the strip.
 */
export function Budget({
  step,
  cap,
  reasoning = 0,
  text = 0,
  showInput = false,
  finish,
  highlight,
  input = 42,
  header = true,
  label,
  note,
}: {
  step: BudgetStep;
  cap: number;
  reasoning?: number;
  text?: number;
  showInput?: boolean;
  finish?: 'stop' | 'length';
  highlight?: 'reasoning' | 'gap';
  input?: number;
  header?: boolean;
  label?: string;
  note?: string;
}) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const used = reasoning + text;
  const reasoningW = (STRIP_W * Math.min(reasoning, cap)) / cap;
  const textW = (STRIP_W * Math.min(text, cap)) / cap;
  const reasoningEnd = STRIP_X + reasoningW;
  const textEnd = reasoningEnd + textW;
  const off = step === 'off';
  const showLegend = (step === 'full' || step === 'cut') && used > 0;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label={`แท่งเพดาน ${cap} token ใช้คิด ${reasoning} และข้อความ ${text}`}
      fontFamily="var(--rs-font)"
    >
      {header ? (
        <T x={STRIP_X} y={24} anchor="start" size={18} weight={600} fill={off ? danger : INK}>
          {off ? 'ไม่มีเพดาน' : `เพดาน ${cap} token`}
        </T>
      ) : null}

      {/* the strip */}
      <SketchRect
        seedKey="b/track"
        x={STRIP_X}
        y={STRIP_Y}
        w={STRIP_W}
        h={STRIP_H}
        rounded
        stroke={off ? danger : INK}
        strokeWidth={off ? 2.6 : 1.8}
        dashed={off}
      />
      {reasoning > 0 ? (
        <SketchRect
          seedKey="b/reason"
          x={STRIP_X + 3}
          y={STRIP_Y + 3}
          w={Math.max(4, reasoningW - 6)}
          h={STRIP_H - 6}
          stroke={secondary}
          strokeWidth={highlight === 'reasoning' ? 2.6 : 1.2}
          fill={secondary}
          fillOpacity={0.45}
        />
      ) : null}
      {text > 0 ? (
        <SketchRect
          seedKey="b/text"
          x={reasoningEnd}
          y={STRIP_Y + 3}
          w={Math.max(4, textW - 3)}
          h={STRIP_H - 6}
          stroke={accent}
          strokeWidth={1.2}
          fill={accent}
          fillOpacity={0.45}
        />
      ) : null}

      {/* what the strip is, in this slide's words */}
      {(() => {
        const textOnStrip =
          label ??
          (step === 'cap'
            ? 'ที่ว่างให้คำตอบ'
            : step === 'input'
              ? `output ${cap}`
              : step === 'split'
                ? `คิด ${reasoning} · เหลือ ${text}`
                : null);
        return textOnStrip ? (
          <T x={STRIP_X + STRIP_W / 2} y={STRIP_Y + STRIP_H / 2} size={18} weight={step === 'split' ? 600 : undefined}>
            {textOnStrip}
          </T>
        ) : null;
      })()}
      {step === 'full' && used < cap && highlight !== 'gap' ? (
        <T x={textEnd + 14} y={STRIP_Y + STRIP_H / 2} anchor="start" size={16} fill={MUTED}>
          {`ใช้ ${used}`}
        </T>
      ) : null}
      {note ? (
        <T x={STRIP_X + STRIP_W / 2} y={STRIP_Y + STRIP_H + 28} size={16} fill={MUTED}>
          {note}
        </T>
      ) : null}

      {/* no cap: the answer runs on */}
      {off ? <SketchArrow seedKey="b/more" x1={STRIP_X + 4} y1={STRIP_Y + STRIP_H / 2} x2={456} y2={STRIP_Y + STRIP_H / 2} stroke={danger} strokeWidth={2.4} /> : null}

      {/* the room left when the cap is generous */}
      {highlight === 'gap' && used < cap ? (
        <T x={(textEnd + STRIP_X + STRIP_W) / 2} y={STRIP_Y + STRIP_H / 2} size={17} fill={accent} weight={600}>
          {`เหลือ ${cap - used} = ที่เผื่อ`}
        </T>
      ) : null}

      {/* the cut at the ceiling */}
      {step === 'cut' ? (
        <>
          <SketchLine seedKey="b/cut" x1={444} y1={STRIP_Y - 8} x2={444} y2={STRIP_Y + STRIP_H + 8} stroke={danger} strokeWidth={2.4} dashed />
          <T x={426} y={STRIP_Y + STRIP_H / 2} size={20} fill={danger}>
            ✂
          </T>
        </>
      ) : null}

      {/* the numbers of this run */}
      {showLegend ? (
        <>
          <SketchRect seedKey="b/sw1" x={STRIP_X} y={116} w={16} h={16} stroke={MUTED} strokeWidth={1.2} fill={secondary} fillOpacity={0.45} />
          <T x={STRIP_X + 26} y={124} anchor="start" size={16} fill={highlight === 'reasoning' ? secondary : INK} weight={highlight === 'reasoning' ? 600 : undefined}>
            {`คิดในใจ ${reasoning}`}
          </T>
          <SketchRect seedKey="b/sw2" x={240} y={116} w={16} h={16} stroke={MUTED} strokeWidth={1.2} fill={accent} fillOpacity={0.45} />
          <T x={266} y={124} anchor="start" size={16}>
            {`ข้อความ ${text}`}
          </T>
        </>
      ) : null}

      {/* the question is not part of the budget */}
      {showInput ? (
        <>
          <SketchRect seedKey="b/input" x={STRIP_X} y={146} w={210} h={64} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <T x={STRIP_X + 16} y={168} anchor="start" mono size={17}>
            {`input ${input}`}
          </T>
          <T x={STRIP_X + 16} y={194} anchor="start" size={16} fill={MUTED}>
            ไม่นับในเพดาน
          </T>
        </>
      ) : null}

      {/* why it stopped */}
      {finish ? (
        <>
          <SketchRect seedKey="b/fin" x={250} y={146} w={198} h={70} rounded stroke={MUTED} strokeWidth={1.6} />
          <T x={262} y={172} anchor="start" mono size={16} fill={finish === 'stop' ? success : MUTED} weight={finish === 'stop' ? 700 : undefined}>
            stop
          </T>
          <T x={334} y={172} anchor="start" size={16} fill={finish === 'stop' ? INK : MUTED}>
            จบเอง
          </T>
          <T x={262} y={202} anchor="start" mono size={16} fill={finish === 'length' ? danger : MUTED} weight={finish === 'length' ? 700 : undefined}>
            length
          </T>
          <T x={334} y={202} anchor="start" size={16} fill={finish === 'length' ? INK : MUTED}>
            ชนเพดาน
          </T>
        </>
      ) : null}
    </svg>
  );
}
