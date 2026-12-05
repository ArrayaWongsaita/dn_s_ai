// Part 9's drawings.
// Heat: the order slip that carries `temperature`, the dial it turns and the words it picks from.
// Budget: the maxTokens strip, the input that does not count, and the reasoning that eats the strip.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type HeatStep = 'cold' | 'dial' | 'hot' | 'many' | 'out' | 'limit';
export type HeatMark = 'slip' | 'bars' | 'needle' | 'scale';

/** The three words the model may pick next: a sharp pile at 0 and a flat one at 1.5. */
const WORDS = ['ดอย', 'หมอก', 'กาแฟ'];
const BAR_X = [34, 116, 198];
const BAR_W = 60;
const BAR_BASE = 248;
const SHARP = [88, 16, 8];
const FLAT = [52, 40, 24];

export function Heat({ step, highlight }: { step: HeatStep; highlight?: HeatMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const value = step === 'hot' ? '1.5' : step === 'out' ? '3' : '0';
  const dial = step === 'dial' || step === 'hot' || step === 'many' || step === 'out';
  const heights = step === 'hot' || step === 'out' ? FLAT : SHARP;
  const out = step === 'out';
  const needle = out ? 1 : Math.min(1, Math.max(0, Number(value) / 2));
  const angle = Math.PI * needle;
  const nx = 382 - 48 * Math.cos(angle);
  const ny = 88 - 48 * Math.sin(angle);
  const plates = step === 'many' ? ['เชียงกลิ่น', 'ดอยใจ', 'หมอกคำ'] : step === 'hot' ? ['หมอกคำ', 'ดอยใจ'] : step === 'out' ? ['ดอยคอฟฟี่'] : step === 'dial' ? ['ดอยคั่ว'] : [];

  return (
    <svg className="rs-figure" viewBox="0 0 480 300" role="img" aria-label={`ใบสั่ง temperature ${value} กับหน้าปัดและแท่งคะแนนคำ`} fontFamily="var(--rs-font)">
      {/* the order slip: the line every request has carried since Part 2 */}
      <SketchRect
        seedKey="h/slip"
        x={14}
        y={12}
        w={252}
        h={100}
        rounded
        stroke={highlight === 'slip' ? accent : INK}
        strokeWidth={highlight === 'slip' ? 2.6 : 1.8}
      />
      <T x={30} y={38} anchor="start" weight={600}>
        ใบสั่ง
      </T>
      <T x={30} y={78} anchor="start" mono size={18}>
        temperature
      </T>
      <SketchRect
        seedKey="h/badge"
        x={158}
        y={60}
        w={92}
        h={36}
        rounded
        stroke={out ? danger : highlight === 'slip' ? accent : INK}
        strokeWidth={out || highlight === 'slip' ? 2.6 : 1.6}
        fill={out ? danger : highlight === 'slip' ? accent : undefined}
      />
      <T x={204} y={79} size={20} weight={700} mono fill={out ? danger : INK}>
        {value}
      </T>

      {/* the dial: 0 to 2, the range the docs give */}
      {dial ? (
        <>
          <SketchPath
            seedKey="h/arc"
            d="M334,88 A48,48 0 0 1 430,88"
            stroke={out ? danger : highlight === 'scale' ? accent : INK}
            strokeWidth={out || highlight === 'scale' ? 2.6 : 1.8}
          />
          <SketchLine seedKey="h/tick0" x1={334} y1={88} x2={334} y2={76} stroke={out ? danger : INK} strokeWidth={1.6} />
          <SketchLine seedKey="h/tick1" x1={382} y1={40} x2={382} y2={52} stroke={out ? danger : highlight === 'scale' ? accent : INK} strokeWidth={highlight === 'scale' ? 2.4 : 1.6} />
          <SketchLine seedKey="h/tick2" x1={430} y1={76} x2={430} y2={88} stroke={out ? danger : INK} strokeWidth={1.6} />
          <SketchLine
            seedKey="h/needle"
            x1={382}
            y1={96}
            x2={nx}
            y2={ny}
            stroke={out ? danger : highlight === 'needle' ? accent : INK}
            strokeWidth={highlight === 'needle' || out ? 3 : 2.2}
          />
          <T x={326} y={116} size={17} fill={MUTED}>
            0
          </T>
          <T x={382} y={26} size={17} fill={highlight === 'scale' ? accent : MUTED} weight={highlight === 'scale' ? 700 : undefined}>
            1
          </T>
          <T x={438} y={116} size={17} fill={MUTED}>
            2
          </T>
        </>
      ) : null}
      {out ? (
        <T x={382} y={134} size={17} fill={danger} weight={600}>
          นอกช่วง
        </T>
      ) : null}
      {step === 'limit' ? (
        <>
          <SketchEllipse seedKey="h/no" cx={382} cy={76} w={108} h={58} stroke={danger} strokeWidth={2.4} dashed />
          <T x={382} y={76} size={24} fill={danger} weight={700}>
            ✗
          </T>
          <T x={382} y={124} size={17} fill={danger} weight={600}>
            ไม่มีปุ่มจริง
          </T>
        </>
      ) : null}

      {/* the pile of words it picks from */}
      {dial
        ? WORDS.map((word, index) => {
            const lit = highlight === 'bars' && index === 0;
            const tint = (highlight === 'bars' || step === 'dial') && index === 0;
            const h = heights[index];
            return (
              <g key={word}>
                <SketchRect
                  seedKey={`h/bar/${word}`}
                  x={BAR_X[index]}
                  y={BAR_BASE - h}
                  w={BAR_W}
                  h={h}
                  stroke={lit ? accent : MUTED}
                  strokeWidth={lit ? 2.6 : 1.6}
                  fill={tint ? accent : undefined}
                  fillOpacity={tint ? 0.3 : 0.1}
                />
                <T x={BAR_X[index] + BAR_W / 2} y={272} size={17} fill={tint ? INK : MUTED}>
                  {word}
                </T>
              </g>
            );
          })
        : null}

      {/* what came out: plates on the counter */}
      {step === 'cold' && highlight !== 'slip' ? (
        <>
          <SketchArrow seedKey="h/toq" x1={274} y1={62} x2={302} y2={62} stroke={MUTED} strokeWidth={1.8} dashed />
          <SketchRect seedKey="h/q" x={306} y={38} w={158} h={48} rounded dashed stroke={MUTED} strokeWidth={1.6} />
          <T x={385} y={62} size={22} fill={MUTED}>
            ?
          </T>
        </>
      ) : null}
      {plates.map((name, index) => (
        <g key={name}>
          <SketchRect
            seedKey={`h/plate/${index}`}
            x={312}
            y={152 + index * 44}
            w={152}
            h={36}
            rounded
            stroke={step === 'many' ? danger : INK}
            strokeWidth={step === 'many' ? 2.4 : 1.6}
            fill={step === 'many' ? danger : undefined}
          />
          <T x={388} y={170 + index * 44} size={17} fill={step === 'many' ? danger : INK}>
            {name}
          </T>
        </g>
      ))}
      {step === 'limit' ? (
        <>
          <SketchRect seedKey="h/cut" x={312} y={152} w={152} h={36} rounded stroke={danger} strokeWidth={2} />
          <T x={352} y={170} size={17} fill={INK}>
            ดอยคั่ว
          </T>
          <SketchLine seedKey="h/cutline" x1={398} y1={148} x2={398} y2={192} stroke={danger} strokeWidth={2.2} dashed />
          <T x={430} y={170} size={18} fill={danger}>
            ✂
          </T>
        </>
      ) : null}
    </svg>
  );
}

export type BudgetStep = 'cap' | 'out' | 'split' | 'full' | 'cut' | 'tags' | 'off';
export type BudgetMark = 'tokens' | 'input' | 'out' | 'reasoning' | 'gap';

const TRACK_X = 24;
const TRACK_W = 432;
const TRACK_Y = 42;
const TRACK_H = 48;

/** Where one token count sits on the strip, from its left edge. */
const at = (used: number, cap: number) => TRACK_X + (TRACK_W * Math.min(used, cap)) / cap;

/**
 * The strip is this slide's maxTokens budget (100, 200 or 2000 tokens); `reasoning` and `text`
 * are the real tokens of the run: what the thinking used and what we saw.
 */
export function Budget({
  step,
  cap,
  reasoning = 0,
  text = 0,
  highlight,
}: {
  step: BudgetStep;
  cap: number;
  reasoning?: number;
  text?: number;
  highlight?: BudgetMark;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const success = roleColour('success');
  const used = reasoning + text;
  const reasonEnd = at(reasoning, cap);
  const textEnd = at(used, cap);
  const showLegend = step === 'split' || step === 'full' || step === 'cut' || step === 'tags';
  const showInput = step !== 'off' && step !== 'cap';
  const showPill = step === 'full' || step === 'cut' || step === 'tags';
  const scissors = step === 'cut';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 224"
      role="img"
      aria-label={`แท่งเพดาน ${cap} token ใช้คิด ${reasoning} และข้อความ ${text}`}
      fontFamily="var(--rs-font)"
    >
      <T x={TRACK_X} y={24} anchor="start" size={18} weight={600} fill={step === 'off' ? danger : INK}>
        {step === 'off' ? 'ไม่มีเพดาน' : `เพดาน ${cap} token`}
      </T>

      {/* the strip */}
      <SketchRect
        seedKey="b/track"
        x={TRACK_X}
        y={TRACK_Y}
        w={TRACK_W}
        h={TRACK_H}
        rounded
        stroke={step === 'off' ? danger : highlight === 'out' || highlight === 'tokens' ? accent : INK}
        strokeWidth={step === 'off' || highlight === 'out' || highlight === 'tokens' ? 2.6 : 1.8}
        dashed={step === 'off'}
      />
      {reasoning > 0 ? (
        <SketchRect
          seedKey="b/reason"
          x={TRACK_X + 3}
          y={TRACK_Y + 3}
          w={Math.max(4, reasonEnd - TRACK_X - 6)}
          h={TRACK_H - 6}
          stroke={secondary}
          strokeWidth={highlight === 'reasoning' ? 2.6 : 1.2}
          fill={secondary}
          fillOpacity={0.45}
        />
      ) : null}
      {text > 0 ? (
        <SketchRect
          seedKey="b/text"
          x={reasonEnd}
          y={TRACK_Y + 3}
          w={Math.max(4, textEnd - reasonEnd - 3)}
          h={TRACK_H - 6}
          stroke={accent}
          strokeWidth={1.2}
          fill={accent}
          fillOpacity={0.45}
        />
      ) : null}

      {/* what the strip is, in this slide's words */}
      {step === 'cap' || step === 'out' ? (
        <T x={TRACK_X + TRACK_W / 2} y={TRACK_Y + TRACK_H / 2} size={18} fill={INK} weight={highlight === 'tokens' ? 600 : undefined}>
          {highlight === 'tokens' ? '100 token ≈ 234 ตัวอักษรไทย' : step === 'out' ? 'output 100' : 'ที่ว่างสำหรับคำตอบ'}
        </T>
      ) : null}
      {step === 'split' ? <T x={TRACK_X + TRACK_W / 2} y={TRACK_Y + TRACK_H / 2} size={18} weight={600}>{`คิด ${reasoning} · เหลือ ${text}`}</T> : null}

      {/* the room left when the cap is generous */}
      {highlight === 'gap' && used < cap ? (
        <T x={(textEnd + TRACK_X + TRACK_W) / 2} y={TRACK_Y + TRACK_H / 2} size={18} fill={accent} weight={600}>
          {`เหลือ ${cap - used} = ที่เผื่อ`}
        </T>
      ) : null}

      {/* no cap: the answer runs on */}
      {step === 'off' ? (
        <>
          <SketchArrow seedKey="b/more" x1={TRACK_X + 4} y1={TRACK_Y + TRACK_H / 2} x2={460} y2={TRACK_Y + TRACK_H / 2} stroke={danger} strokeWidth={2.4} />
          <T x={TRACK_X} y={TRACK_Y + TRACK_H + 24} anchor="start" size={18} fill={danger} weight={600}>
            ข้อความไหลต่อไม่หยุด
          </T>
        </>
      ) : null}

      {scissors ? (
        <>
          <SketchLine seedKey="b/cut" x1={textEnd} y1={TRACK_Y - 6} x2={textEnd} y2={TRACK_Y + TRACK_H + 6} stroke={danger} strokeWidth={2.4} dashed />
          <T x={textEnd - 18} y={TRACK_Y + TRACK_H / 2} size={20} fill={danger}>
            ✂
          </T>
        </>
      ) : null}

      {/* the numbers of this run */}
      {showLegend ? (
        <>
          <SketchRect seedKey="b/sw1" x={TRACK_X} y={108} w={16} h={16} stroke={MUTED} strokeWidth={1.2} fill={secondary} fillOpacity={0.45} />
          <T x={TRACK_X + 26} y={116} anchor="start" size={17} fill={highlight === 'reasoning' ? secondary : INK} weight={highlight === 'reasoning' ? 600 : undefined}>
            {`คิดในใจ ${reasoning}`}
          </T>
          <SketchRect seedKey="b/sw2" x={TRACK_X + 190} y={108} w={16} h={16} stroke={MUTED} strokeWidth={1.2} fill={accent} fillOpacity={0.45} />
          <T x={TRACK_X + 216} y={116} anchor="start" size={17}>
            {`ข้อความ ${text}`}
          </T>
        </>
      ) : null}

      {/* the question is not part of the budget */}
      {showInput ? (
        <SketchRect
          seedKey="b/input"
          x={TRACK_X}
          y={146}
          w={236}
          h={62}
          rounded
          stroke={highlight === 'input' ? accent : MUTED}
          strokeWidth={highlight === 'input' ? 2.6 : 1.6}
          fill={highlight === 'input' ? accent : undefined}
        />
      ) : null}
      {showInput ? (
        <>
          <T x={TRACK_X + 18} y={167} anchor="start" size={17} mono>
            input 42
          </T>
          <T x={TRACK_X + 18} y={191} anchor="start" size={17} fill={MUTED}>
            ไม่นับในเพดาน
          </T>
        </>
      ) : null}

      {/* why it stopped */}
      {showPill ? (
        <>
          <SketchRect seedKey="b/pill" x={288} y={146} w={182} h={62} rounded stroke={MUTED} strokeWidth={1.6} />
          <T x={302} y={164} anchor="start" size={17} mono fill={step === 'full' ? success : MUTED} weight={step === 'full' ? 700 : undefined}>
            stop
          </T>
          <T x={368} y={164} anchor="start" size={17} fill={step === 'full' ? INK : MUTED} weight={step === 'full' ? 600 : undefined}>
            จบเอง
          </T>
          <T x={302} y={192} anchor="start" size={17} mono fill={step === 'full' ? MUTED : danger} weight={step === 'full' ? undefined : 700}>
            length
          </T>
          <T x={368} y={192} anchor="start" size={17} fill={step === 'full' ? MUTED : danger} weight={step === 'full' ? undefined : 600}>
            ชนเพดาน
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
export function Chain({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 22;
  const H = 16 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((label, index) => {
        const y = 8 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={label}>
            <SketchRect seedKey={`c/${index}`} x={30} y={y} w={W - 60} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={18} weight={lit ? 600 : undefined}>
              {label}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`c/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}
