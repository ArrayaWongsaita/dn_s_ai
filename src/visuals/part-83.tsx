// Part 83's two drawings, continuing Part 56's shop.
// `IndexDesk`: the index box (`vec_chunks`) beside the new pile of cards, the four slots
// a diff finds, and the five numbers `indexChunks` returns.
// `CacheDesk`: a text, its registry number (`hashText`), the vector registry
// (`embedding-cache.json`) and the kitchen, asked only for what is missing.
// Every key and number here is one the lesson or this Part's scripts really printed
// (2026-12-04): each key is the first 8 hex characters of `hashText` of its card.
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

/* ------------------------------------------------------------------ IndexDesk */

export type IndexStep = 'old' | 'diff' | 'changed' | 'removed' | 'embed' | 'numbers';
export type IndexMark = 'groups';

/** The new pile: card 1 unchanged, card 2 rewritten, card 4 new. */
const PILE = [
  { id: '1', text: 'ลาพักร้อน', cy: 66, group: 'same' },
  { id: '2', text: 'ลาป่วย 30 วัน', cy: 120, group: 'changed' },
  { id: '4', text: 'ค่าเดินทาง', cy: 174, group: 'new' },
];

/** What the index box still holds: card 3 was taken out of the document. */
const BOX = [
  { id: '1', text: 'ลาพักร้อน', cy: 66, group: 'same' },
  { id: '2', text: 'ลาป่วย', cy: 120, group: 'changed' },
  { id: '3', text: 'WFH', cy: 228, group: 'gone' },
];

const SLOTS = [
  { cy: 66, label: '✓ เดิม', group: 'same' },
  { cy: 120, label: '≠ เปลี่ยน', group: 'changed' },
  { cy: 174, label: '+ ใหม่', group: 'new' },
  { cy: 228, label: '− หายไป', group: 'gone' },
];

/** The five values `4) delete chunk 3` printed, with the meaning of each field. */
const NUMBERS = [
  { field: 'written', value: '0', means: 'ไม่มีใบต้องเขียน' },
  { field: 'deleted', value: '1', means: 'ลบใบที่หายไป' },
  { field: 'unchanged', value: '3', means: 'ไม่ได้แตะ' },
  { field: 'embedded', value: '0', means: 'ไม่เรียกครัว' },
  { field: 'cacheSize', value: '5', means: 'คีย์ในทะเบียน' },
];

export function IndexDesk({
  step,
  highlight,
  danger = false,
}: {
  step: IndexStep;
  highlight?: IndexMark;
  /** A mistake: the thing in the danger colour. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const groups = highlight === 'groups';

  /* The old way (the bridge from Part 60): pile → kitchen → wipe the box and fill it again. */
  if (step === 'old') {
    return (
      <svg
        className="rs-figure"
        viewBox="0 0 460 330"
        role="img"
        aria-label="กองการ์ด 3 ใบ → ครัว embed ทุกใบ → ล้างกล่องบัตรแล้วใส่ทั้งกองใหม่"
        fontFamily="var(--rs-font)"
      >
        <T x={230} y={54} fill={MUTED}>
          ทุกครั้งที่ index
        </T>
        {[
          { x: 12, w: 138, title: 'กองการ์ด', sub: '3 ใบ' },
          { x: 174, w: 112, title: 'ครัว', sub: 'embed' },
          { x: 310, w: 138, title: 'กล่องบัตร', sub: 'ล้าง · ใส่ใหม่' },
        ].map((box) => (
          <g key={box.title}>
            <SketchRect seedKey={`id/old/${box.title}`} x={box.x} y={112} w={box.w} h={96} rounded stroke={INK} strokeWidth={1.6} />
            <T x={box.x + box.w / 2} y={144} weight={600}>
              {box.title}
            </T>
            <T x={box.x + box.w / 2} y={172} size={16} fill={MUTED}>
              {box.sub}
            </T>
          </g>
        ))}
        <SketchArrow seedKey="id/old/a1" x1={152} y1={160} x2={170} y2={160} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="id/old/a2" x1={288} y1={160} x2={306} y2={160} stroke={INK} strokeWidth={1.8} />
        <T x={230} y={256} fill={red} weight={600}>
          DELETE ทั้งตาราง + INSERT ทุกใบ
        </T>
      </svg>
    );
  }

  /* What `indexChunks` returns: the five fields, on the round that deleted card 3. */
  if (step === 'numbers') {
    return (
      <svg
        className="rs-figure"
        viewBox="0 0 460 330"
        role="img"
        aria-label="ค่าที่ indexChunks คืนมา 5 ช่อง written 0 deleted 1 unchanged 3 embedded 0 cacheSize 5"
        fontFamily="var(--rs-font)"
      >
        <T x={230} y={26} weight={600}>
          indexChunks คืน 5 ช่อง
        </T>
        <SketchRect seedKey="id/num/panel" x={12} y={46} w={436} h={268} rounded stroke={INK} strokeWidth={1.4} />
        {NUMBERS.map((row, index) => {
          const cy = 80 + index * 48;
          const on = row.field === 'written';
          return (
            <g key={row.field}>
              <T x={28} y={cy} anchor="start" mono weight={600} fill={on ? (danger ? red : accent) : INK}>
                {row.field}
              </T>
              <T x={150} y={cy} mono weight={700} fill={on ? (danger ? red : INK) : INK}>
                {row.value}
              </T>
              <T x={176} y={cy} anchor="start" fill={MUTED}>
                {row.means}
              </T>
            </g>
          );
        })}
      </svg>
    );
  }

  /* The diff: the new pile beside the box, with one slot per thing a comparison finds. */
  const changedStep = step === 'changed' || step === 'embed';
  const goneStep = step === 'removed';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="กองการ์ดใหม่ 3 ใบวางเทียบกล่องบัตรดัชนี: ใบ 1 เหมือนเดิม ใบ 2 ข้อความเปลี่ยน ใบ 4 ใหม่ และใบ 3 ไม่อยู่ในกองใหม่แล้ว"
      fontFamily="var(--rs-font)"
    >
      <T x={92} y={24} weight={600}>
        กองการ์ดใหม่
      </T>
      <T x={368} y={24} weight={600}>
        กล่องบัตรดัชนี
      </T>

      <SketchRect seedKey="id/left" x={12} y={44} w={160} h={214} rounded stroke={INK} strokeWidth={1.2} dashed />
      <SketchRect seedKey="id/right" x={288} y={44} w={160} h={214} rounded stroke={INK} strokeWidth={1.2} dashed />

      {PILE.map((card) => {
        const on = changedStep && card.group !== 'same';
        return (
          <g key={`pile-${card.id}`}>
            <SketchRect
              seedKey={`id/card/${card.id}`}
              x={24}
              y={card.cy - 22}
              w={136}
              h={44}
              rounded
              stroke={on ? accent : INK}
              strokeWidth={on ? 2.4 : 1.5}
              fill={on ? accent : undefined}
              fillOpacity={on ? 0.14 : undefined}
            />
            <T x={40} y={card.cy} mono weight={700} fill={on ? accent : INK}>
              {card.id}
            </T>
            <T x={104} y={card.cy} fill={on ? accent : INK}>
              {card.text}
            </T>
          </g>
        );
      })}

      {BOX.map((row) => {
        const on = changedStep && row.group === 'changed';
        const gone = goneStep && row.group === 'gone';
        const goneInk = danger ? red : accent;
        return (
          <g key={`box-${row.id}`}>
            <SketchRect
              seedKey={`id/row/${row.id}`}
              x={300}
              y={row.cy - 22}
              w={136}
              h={44}
              rounded
              stroke={gone ? goneInk : on ? accent : INK}
              strokeWidth={gone || on ? 2.4 : 1.5}
              fill={gone ? goneInk : on ? accent : undefined}
              fillOpacity={gone || on ? 0.14 : undefined}
            />
            <T x={316} y={row.cy} mono weight={700} fill={gone ? goneInk : on ? accent : INK}>
              {row.id}
            </T>
            <T x={380} y={row.cy} fill={gone ? goneInk : on ? accent : INK}>
              {row.text}
            </T>
          </g>
        );
      })}

      {/* the empty places: card 4 has no row yet, row 3 has no card any more */}
      <SketchRect seedKey="id/ghost/4" x={300} y={152} w={136} h={44} rounded stroke={MUTED} strokeWidth={1} dashed />
      <SketchRect seedKey="id/ghost/3" x={24} y={206} w={136} h={44} rounded stroke={MUTED} strokeWidth={1} dashed />

      {SLOTS.map((slot) => {
        if (step === 'embed') return null;
        const hot = slot.group === 'gone' ? goneStep : changedStep && slot.group !== 'same';
        const all = groups;
        return (
          <T
            key={`slot-${slot.cy}`}
            x={230}
            y={slot.cy}
            weight={hot || all ? 700 : 500}
            fill={
              slot.group === 'same' && all
                ? roleColour('success')
                : slot.group === 'gone' && all
                  ? red
                  : slot.group === 'gone' && goneStep
                    ? danger
                      ? red
                      : accent
                    : hot
                      ? accent
                      : MUTED
            }
          >
            {slot.label}
          </T>
        );
      })}

      {step === 'embed' ? (
        <>
          <SketchRect seedKey="id/kitchen" x={176} y={262} w={108} h={52} rounded stroke={INK} strokeWidth={1.5} />
          <T x={230} y={282} weight={600}>
            ครัว
          </T>
          <T x={230} y={304} size={16} fill={MUTED}>
            embed
          </T>
          <SketchArrow seedKey="id/embed-arrow-2" x1={166} y1={134} x2={204} y2={258} stroke={accent} strokeWidth={2.2} />
          <SketchArrow seedKey="id/embed-arrow-4" x1={166} y1={188} x2={226} y2={258} stroke={accent} strokeWidth={2.2} />
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ CacheDesk */

export type CacheStep = 'flow' | 'miss' | 'save' | 'key' | 'grow';
export type CacheMark = 'hit' | 'save' | 'key' | 'grow';

const TEXTS = [
  { id: '1', text: 'ลาพักร้อน', key: 'ced14598', cy: 64 },
  { id: '2', text: 'ลาป่วย 30', key: '5589108e', cy: 102 },
  { id: '3', text: 'WFH', key: '1247144d', cy: 140 },
  { id: '4', text: 'ค่าเดินทาง', key: '280dc704', cy: 178 },
];

export function CacheDesk({
  step,
  highlight,
  danger = false,
}: {
  step: CacheStep;
  highlight?: CacheMark;
  /** A mistake: the thing in the danger colour. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const ok = roleColour('success');
  const lit = (mark: CacheMark) => highlight === mark;
  const miss = step === 'miss';
  const save = step === 'save';
  const key = step === 'key';
  const grow = step === 'grow';
  const cards = grow ? TEXTS.slice(0, 3) : TEXTS;
  const kitchen = step === 'flow' || miss || save || key;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ข้อความ 4 ใบ และเลขทะเบียนของแต่ละใบ เทียบกับทะเบียน vector ที่เก็บ vector 1024 ตัวเลข"
      fontFamily="var(--rs-font)"
    >
      <T x={72} y={24} weight={600}>
        ข้อความ
      </T>
      <T x={230} y={24} weight={600}>
        เลขทะเบียน
      </T>
      <T x={388} y={24} weight={600}>
        ทะเบียน vector
      </T>

      <SketchRect seedKey="cd/texts" x={12} y={38} w={120} h={172} rounded stroke={INK} strokeWidth={1.2} />
      <SketchRect seedKey="cd/keys" x={156} y={38} w={148} h={172} rounded stroke={key && danger ? red : INK} strokeWidth={key && danger ? 2 : 1.2} />
      <SketchRect seedKey="cd/registry" x={328} y={38} w={120} h={172} rounded stroke={grow && danger ? red : INK} strokeWidth={grow && danger ? 2 : 1.2} />

      {cards.map((item) => (
        <g key={`t-${item.id}`}>
          <T x={24} y={item.cy} mono>
            {item.id}
          </T>
          <T x={46} y={item.cy} anchor="start">
            {item.text}
          </T>
        </g>
      ))}

      {TEXTS.map((item) => {
        const missing = miss && item.id === '4';
        const noModel = key && danger && item.id === '1';
        return (
          <T
            key={`k-${item.id}`}
            x={230}
            y={item.cy}
            mono
            weight={missing || noModel ? 700 : undefined}
            fill={missing || noModel ? red : INK}
          >
            {noModel ? '042b5a17' : item.key}
          </T>
        );
      })}

      {TEXTS.map((item) => {
        const missing = miss && item.id === '4';
        const wrote = (save || grow) && item.id === '4';
        const oldModel = key && danger && item.id === '1';
        if (missing) {
          return <SketchRect key={`r-${item.id}`} seedKey="cd/reg-miss" x={336} y={item.cy - 15} w={104} h={30} rounded stroke={red} strokeWidth={1.6} dashed />;
        }
        return (
          <g key={`r-${item.id}`}>
            <SketchRect
              seedKey={`cd/reg/${item.id}`}
              x={336}
              y={item.cy - 15}
              w={104}
              h={30}
              rounded
              stroke={oldModel ? red : wrote ? accent : INK}
              strokeWidth={oldModel || wrote ? 2.4 : 1.1}
              fill={oldModel ? red : wrote ? accent : undefined}
              fillOpacity={oldModel || wrote ? 0.14 : undefined}
            />
            <T x={388} y={item.cy} mono fill={oldModel ? red : INK}>
              {oldModel ? '768' : '1024'}
            </T>
          </g>
        );
      })}

      {step === 'flow' || miss ? (
        <>
          <SketchArrow seedKey="cd/a1" x1={134} y1={124} x2={154} y2={124} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="cd/a2" x1={306} y1={124} x2={326} y2={124} stroke={INK} strokeWidth={1.6} />
        </>
      ) : null}

      {miss ? (
        <>
          <T x={388} y={178} size={16} fill={red} weight={600}>
            ไม่มี
          </T>
          <T x={304} y={228} fill={MUTED} anchor="start">
            missing
          </T>
        </>
      ) : null}

      {key && danger ? (
        <T x={230} y={236} fill={red} weight={600}>
          ไม่มีชื่อโมเดล → 768
        </T>
      ) : null}

      {grow ? (
        <>
          <T x={388} y={236} fill={red} weight={600}>
            108,786 ไบต์
          </T>
          <T x={72} y={236} fill={MUTED}>
            การ์ดเหลือ 3
          </T>
        </>
      ) : null}

      {kitchen ? (
        <>
          <SketchRect seedKey="cd/kitchen" x={170} y={248} w={120} h={48} rounded stroke={INK} strokeWidth={1.5} />
          <T x={230} y={264} weight={600}>
            ครัว
          </T>
          <T x={230} y={284} size={16} fill={MUTED}>
            embed
          </T>
        </>
      ) : null}

      {miss ? <SketchArrow seedKey="cd/miss" x1={294} y1={186} x2={252} y2={246} stroke={accent} strokeWidth={2.2} /> : null}

      {save ? (
        <>
          <SketchArrow seedKey="cd/to-kitchen" x1={230} y1={212} x2={230} y2={246} stroke={accent} strokeWidth={2.2} dashed />
          <SketchArrow seedKey="cd/back" x1={292} y1={258} x2={356} y2={204} stroke={accent} strokeWidth={2.2} />
          <T x={334} y={262} fill={accent} anchor="start" weight={600}>
            จดกลับ
          </T>
          <T x={334} y={290} fill={accent} anchor="start" weight={600}>
            cacheSize 5
          </T>
        </>
      ) : null}

      {lit('hit') ? (
        <T x={230} y={236} fill={ok} weight={600}>
          เจอ = หยิบมาเลย
        </T>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ EmptyCall */

/** The mistake at the end of topic 1: nothing changed, but the kitchen is still asked. */
export function EmptyCall() {
  const red = roleColour('danger');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ลิสต์ว่าง 0 ข้อความถูกส่งเข้าครัว embed แล้วได้ 400 input is required"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="ec/list" x={16} y={104} w={132} h={104} rounded stroke={red} strokeWidth={2.4} dashed />
      <T x={82} y={72} weight={600} fill={red}>
        0 ข้อความ
      </T>
      <T x={82} y={140} mono fill={MUTED}>
        changed
      </T>
      <T x={82} y={172} mono fill={red} weight={700}>
        []
      </T>

      <SketchRect seedKey="ec/kitchen" x={192} y={104} w={112} h={104} rounded stroke={INK} strokeWidth={1.5} />
      <T x={248} y={140} weight={600}>
        ครัว
      </T>
      <T x={248} y={172} size={16} fill={MUTED}>
        embed
      </T>

      <SketchArrow seedKey="ec/ask" x1={152} y1={156} x2={188} y2={156} stroke={red} strokeWidth={2.2} />

      <SketchRect seedKey="ec/error" x={342} y={104} w={104} h={104} rounded stroke={red} strokeWidth={2.2} />
      <T x={394} y={136} weight={700} fill={red}>
        400
      </T>
      <T x={394} y={168} size={16} fill={red}>
        input is
      </T>
      <T x={394} y={190} size={16} fill={red}>
        required
      </T>

      <SketchArrow seedKey="ec/back" x1={308} y1={156} x2={338} y2={156} stroke={red} strokeWidth={2.2} dashed />
    </svg>
  );
}

/* ------------------------------------------------------------------ StepGrid */

/** Six steps in two columns: a row of six boxes is too small on a phone. */
export function StepGrid({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const accent = roleColour('accent');
  const W = 460;
  const BOX_W = 210;
  const BOX_H = 56;
  const GAP_X = 16;
  const GAP_Y = 22;
  const rows = Math.ceil(steps.length / 2);
  const H = 16 + rows * BOX_H + (rows - 1) * GAP_Y + 16;
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const column = index % 2;
        const row = Math.floor(index / 2);
        const x = 12 + column * (BOX_W + GAP_X);
        const y = 16 + row * (BOX_H + GAP_Y);
        const on = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`sg-83/${index}`} x={x} y={y} w={BOX_W} h={BOX_H} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.6 : 1.5} fill={on ? accent : undefined} />
            <T x={x + 22} y={y + BOX_H / 2} mono weight={700} fill={MUTED}>
              {index + 1}
            </T>
            <T x={x + 44} y={y + BOX_H / 2} anchor="start" weight={on ? 600 : undefined}>
              {step}
            </T>
          </g>
        );
      })}
    </svg>
  );
}
