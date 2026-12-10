// Part 83's two drawings, continuing Part 56's shop.
// `IndexDesk`: the index box (`vec_chunks`) beside the new pile of cards, the three groups
// a diff finds, the one trip to the kitchen, and the card that must be deleted.
// `CacheDesk`: a text, its registry number (`hashText`), the vector registry
// (`embedding-cache.json`) and the kitchen, asked only for what is missing.
// Every key and number here is one the lesson or this Part's scripts really printed
// (2026-12-04): each key is the first 8 hex characters of `hashText` of that card's full
// text (the card labels are shortened to fit the drawing).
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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ IndexDesk */

export type IndexStep = 'old' | 'compare' | 'groups' | 'embed' | 'removed';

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

/** The three groups a comparison finds: same, write (changed + new), gone. */
const GROUPS = [
  { cy: 66, label: '✓ เดิม', group: 'same' },
  { cy: 147, label: 'เขียนใหม่', group: 'write' },
  { cy: 228, label: '− หายไป', group: 'gone' },
];

export function IndexDesk({ step, danger = false }: { step: IndexStep; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const ok = roleColour('success');

  /* The old way (the bridge from Part 60): pile → kitchen → wipe the box and fill it again. */
  if (step === 'old') {
    return (
      <Svg label="ทุกครั้งที่ index: กองการ์ด 3 ใบ → ครัว embed ทุกใบ → ล้างกล่องบัตรแล้วใส่ทั้งกองใหม่">
        <T x={230} y={54} fill={MUTED}>
          ทุกครั้งที่ index
        </T>
        {[
          { x: 12, w: 138, title: 'กองการ์ด', sub: '3 ใบ' },
          { x: 174, w: 112, title: 'ครัว', sub: 'embed ทุกใบ' },
          { x: 310, w: 138, title: 'กล่องบัตร', sub: 'ล้าง · ใส่ใหม่' },
        ].map((box) => (
          <g key={box.title}>
            <SketchRect seedKey={`id/old/${box.title}`} x={box.x} y={112} w={box.w} h={96} rounded stroke={INK} strokeWidth={1.6} />
            <T x={box.x + box.w / 2} y={144} weight={600}>
              {box.title}
            </T>
            <T x={box.x + box.w / 2} y={172} fill={MUTED}>
              {box.sub}
            </T>
          </g>
        ))}
        <SketchArrow seedKey="id/old/a1" x1={152} y1={160} x2={170} y2={160} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="id/old/a2" x1={288} y1={160} x2={306} y2={160} stroke={INK} strokeWidth={1.8} />
        <T x={230} y={256} fill={red} weight={600}>
          DELETE ทั้งตาราง + INSERT ทุกใบ
        </T>
      </Svg>
    );
  }

  /* The diff: the new pile beside the box, with one label per group. */
  const groups = step === 'groups';
  const embed = step === 'embed';
  const removed = step === 'removed';
  return (
    <Svg label="กองการ์ดใหม่ 3 ใบวางเทียบกล่องบัตรดัชนี: ใบ 1 เหมือนเดิม ใบ 2 ข้อความเปลี่ยน ใบ 4 ใหม่ และใบ 3 ไม่อยู่ในกองใหม่แล้ว">
      <T x={92} y={24} weight={600}>
        กองการ์ดใหม่
      </T>
      <T x={368} y={24} weight={600}>
        กล่องบัตรดัชนี
      </T>

      <SketchRect seedKey="id/left" x={12} y={44} w={160} h={214} rounded stroke={INK} strokeWidth={1.2} dashed />
      <SketchRect seedKey="id/right" x={288} y={44} w={160} h={214} rounded stroke={INK} strokeWidth={1.2} dashed />

      {PILE.map((card) => {
        const on = (embed || groups) && card.group !== 'same';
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
        const on = (embed || groups) && row.group === 'changed';
        const gone = (removed || groups) && row.group === 'gone';
        const goneInk = red;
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

      {groups
        ? GROUPS.map((slot) => {
            const colour =
              slot.group === 'same' ? ok : slot.group === 'gone' ? red : accent;
            return (
              <T key={`slot-${slot.cy}`} x={230} y={slot.cy} weight={700} fill={colour}>
                {slot.label}
              </T>
            );
          })
        : null}

      {removed ? (
        <T x={230} y={228} weight={700} fill={danger ? red : accent}>
          − หายไป
        </T>
      ) : null}

      {embed ? (
        <>
          <SketchRect seedKey="id/kitchen" x={176} y={262} w={108} h={52} rounded stroke={INK} strokeWidth={1.5} />
          <T x={230} y={282} weight={600}>
            ครัว
          </T>
          <T x={230} y={304} fill={MUTED}>
            embed
          </T>
          <SketchArrow seedKey="id/embed-arrow-2" x1={166} y1={134} x2={204} y2={258} stroke={accent} strokeWidth={2.2} />
          <SketchArrow seedKey="id/embed-arrow-4" x1={166} y1={188} x2={226} y2={258} stroke={accent} strokeWidth={2.2} />
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ CacheDesk */

export type CacheStep = 'flow' | 'miss' | 'key' | 'grow';

const ROWS = [
  { id: '1', text: 'ลาพักร้อน', key: 'ced14598', cy: 64 },
  { id: '2', text: 'ลาป่วย', key: '5589108e', cy: 102 },
  { id: '3', text: 'WFH', key: '1247144d', cy: 140 },
  { id: '4', text: 'ค่าเดินทาง', key: '280dc704', cy: 178 },
];

/** The registry after the four rounds: five keys, three cards left. The fifth key belongs to the
 *  rewritten card 2; its hash was never printed, so the row is named, not given an invented number. */
const GROWN = [
  { key: 'ced14598', text: '1024' },
  { key: '5589108e', text: '1024' },
  { key: '1247144d', text: '1024' },
  { key: '280dc704', text: '1024' },
  { key: 'คีย์ใหม่', text: '1024' },
];

export function CacheDesk({ step, danger = false }: { step: CacheStep; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const key = step === 'key';
  const miss = step === 'miss';
  const kitchen = step === 'flow' || miss;

  if (step === 'grow') {
    return (
      <Svg label="การ์ดเหลือ 3 ใบ แต่ทะเบียน vector มี 5 คีย์: คีย์เก่าของใบ 2 และใบ 3 ยังอยู่ ไม่มีใครลบ">
        <T x={82} y={24} weight={600}>
          การ์ดที่เหลือ
        </T>
        <T x={349} y={24} weight={600}>
          ทะเบียน vector
        </T>

        <SketchRect seedKey="cd/grow/cards" x={12} y={50} w={140} h={150} rounded stroke={INK} strokeWidth={1.2} />
        {[ROWS[0]!, ROWS[1]!, ROWS[3]!].map((card, index) => {
          const cy = 80 + index * 40;
          const on = card.id === '2';
          return (
            <g key={`grow-card-${card.id}`}>
              <SketchRect
                seedKey={`cd/grow/card/${card.id}`}
                x={24}
                y={cy - 17}
                w={116}
                h={34}
                rounded
                stroke={on ? accent : INK}
                strokeWidth={on ? 2.2 : 1.4}
                fill={on ? accent : undefined}
                fillOpacity={on ? 0.14 : undefined}
              />
              <T x={36} y={cy} mono weight={700} fill={on ? accent : INK}>
                {card.id}
              </T>
              <T x={54} y={cy} anchor="start" fill={on ? accent : INK}>
                {card.text}
              </T>
            </g>
          );
        })}
        <T x={82} y={222} fill={MUTED}>
          3 ใบ
        </T>

        <SketchRect seedKey="cd/grow/registry" x={250} y={50} w={198} h={200} rounded stroke={red} strokeWidth={2} />
        {GROWN.map((row, index) => {
          const cy = 76 + index * 36;
          const fresh = index === GROWN.length - 1;
          return (
            <g key={`grown-${row.key}`}>
              <SketchRect
                seedKey={`cd/grow/row/${index}`}
                x={262}
                y={cy - 14}
                w={174}
                h={28}
                rounded
                stroke={fresh ? accent : INK}
                strokeWidth={fresh ? 2 : 1}
                fill={fresh ? accent : undefined}
                fillOpacity={fresh ? 0.14 : undefined}
              />
              <T x={272} y={cy} anchor="start" mono fill={fresh ? accent : INK}>
                {row.key}
              </T>
              <T x={420} y={cy} fill={MUTED}>
                {row.text}
              </T>
            </g>
          );
        })}
        <T x={349} y={272} fill={red} weight={600}>
          5 คีย์
        </T>
      </Svg>
    );
  }

  return (
    <Svg label="ข้อความ 4 ใบ และเลขทะเบียนของแต่ละใบ เทียบกับทะเบียน vector ที่เก็บ vector 1024 ตัวเลข">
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
      <SketchRect seedKey="cd/registry" x={328} y={38} w={120} h={172} rounded stroke={INK} strokeWidth={1.2} />

      {ROWS.map((row) => {
        const missing = miss && row.id === '4';
        const noModel = key && danger && row.id === '1';
        return (
          <g key={`t-${row.id}`}>
            <T x={24} y={row.cy} mono fill={missing || noModel ? red : INK}>
              {row.id}
            </T>
            <T x={46} y={row.cy} anchor="start" fill={missing ? red : INK}>
              {row.text}
            </T>
          </g>
        );
      })}

      {ROWS.map((row) => {
        const missing = miss && row.id === '4';
        const noModel = key && danger && row.id === '1';
        return (
          <T key={`k-${row.id}`} x={230} y={row.cy} mono weight={missing || noModel ? 700 : undefined} fill={missing || noModel ? red : INK}>
            {noModel ? '042b5a17' : row.key}
          </T>
        );
      })}

      {ROWS.map((row) => {
        const missing = miss && row.id === '4';
        const noModel = key && danger && row.id === '1';
        if (missing) {
          return <SketchRect key={`r-${row.id}`} seedKey="cd/reg-miss" x={336} y={row.cy - 15} w={104} h={30} rounded stroke={red} strokeWidth={1.6} dashed />;
        }
        return (
          <g key={`r-${row.id}`}>
            <SketchRect
              seedKey={`cd/reg/${row.id}`}
              x={336}
              y={row.cy - 15}
              w={104}
              h={30}
              rounded
              stroke={noModel ? red : INK}
              strokeWidth={noModel ? 2.4 : 1.1}
              fill={noModel ? red : undefined}
              fillOpacity={noModel ? 0.14 : undefined}
            />
            <T x={388} y={row.cy} mono fill={noModel ? red : INK}>
              {noModel ? '768' : '1024'}
            </T>
          </g>
        );
      })}

      {miss ? (
        <T x={388} y={178} fill={red} weight={600}>
          ไม่มี
        </T>
      ) : null}

      {key && danger ? (
        <T x={230} y={236} fill={red} weight={600}>
          ไม่มีชื่อโมเดล → 768
        </T>
      ) : null}

      {kitchen ? (
        <>
          <SketchRect seedKey="cd/kitchen" x={170} y={248} w={120} h={48} rounded stroke={INK} strokeWidth={1.5} />
          <T x={230} y={264} weight={600}>
            ครัว
          </T>
          <T x={230} y={284} fill={MUTED}>
            embed
          </T>
        </>
      ) : null}

      {step === 'flow' ? (
        <>
          <SketchArrow seedKey="cd/a1" x1={134} y1={124} x2={154} y2={124} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="cd/a2" x1={306} y1={124} x2={326} y2={124} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="cd/first" x1={230} y1={212} x2={230} y2={246} stroke={MUTED} strokeWidth={1.6} dashed />
          <T x={246} y={228} anchor="start" fill={MUTED}>
            ครั้งแรก
          </T>
          <SketchArrow seedKey="cd/back" x1={292} y1={270} x2={350} y2={212} stroke={MUTED} strokeWidth={1.6} />
          <T x={336} y={252} anchor="start" fill={MUTED}>
            จดกลับ
          </T>
        </>
      ) : null}

      {miss ? (
        <>
          <SketchArrow seedKey="cd/a1" x1={134} y1={124} x2={154} y2={124} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="cd/a2" x1={306} y1={124} x2={326} y2={124} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="cd/miss" x1={230} y1={212} x2={230} y2={246} stroke={accent} strokeWidth={2.2} />
          <T x={246} y={228} anchor="start" fill={accent} weight={600}>
            ไม่เจอ
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ EmptyCall */

/** The mistake at the end of topic 1: nothing changed, but the kitchen is still asked. */
export function EmptyCall() {
  const red = roleColour('danger');
  return (
    <Svg label="ลิสต์ว่าง 0 ข้อความถูกส่งเข้าครัว embed แล้วได้ 400: input is required">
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
      <T x={248} y={172} fill={MUTED}>
        embed
      </T>

      <SketchArrow seedKey="ec/ask" x1={152} y1={156} x2={188} y2={156} stroke={red} strokeWidth={2.2} />

      <SketchRect seedKey="ec/error" x={342} y={104} w={104} h={104} rounded stroke={red} strokeWidth={2.2} />
      <T x={394} y={136} weight={700} fill={red}>
        400
      </T>
      <T x={394} y={168} fill={red}>
        input is
      </T>
      <T x={394} y={190} fill={red}>
        required
      </T>

      <SketchArrow seedKey="ec/back" x1={308} y1={156} x2={338} y2={156} stroke={red} strokeWidth={2.2} dashed />
    </Svg>
  );
}
