// Part 19's drawings: two invokes that keep nothing (ForgetRounds), the agent's drawer that a
// checkpointer saves into and loads from (MemoryDesk), the two ways a MemorySaver loses its slips
// (SaverLost), and nothing else: the config shape is the shared Nested figure.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w = 480, h = 330, label, children }: { w?: number; h?: number; label: string; children: ReactNode }) {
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
  // A 480-wide drawing shrinks to about 350 px on a phone: 16 × 1.16 reads at about 13.5 px there.
  // Nothing below 15 stays above the 12 px the check page allows.
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size * 1.16}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

/** One slip of a conversation in a drawer: the role, or the words it carried. */
function Slip({ x, y, w, label, ai = false, danger = false }: { x: number; y: number; w: number; label: string; ai?: boolean; danger?: boolean }) {
  const primary = roleColour('primary');
  const success = roleColour('success');
  const red = roleColour('danger');
  return (
    <g>
      <SketchRect
        seedKey={`p19/slip/${x}/${y}`}
        x={x}
        y={y}
        w={w}
        h={24}
        rounded
        stroke={danger ? red : MUTED}
        strokeWidth={danger ? 1.8 : 1}
        fill={danger ? red : ai ? success : primary}
        fillOpacity={0.1}
      />
      <T x={x + 12} y={y + 12} size={15} anchor="start" mono fill={danger ? red : MUTED}>
        {label}
      </T>
    </g>
  );
}

/**
 * The opening's two rounds, drawn one above the other: round 1 leaves its state in the bin, round 2
 * starts from an empty state. The vertical order is the order of the calls.
 */
export function ForgetRounds() {
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const success = roleColour('success');

  return (
    <Svg label="สองรอบแยกกัน รอบแรกทิ้ง state รอบสองจึงเริ่มจากศูนย์">
      {/* round 1 */}
      <SketchRect seedKey="fr/band1" x={12} y={24} w={436} h={126} rounded stroke={INK} strokeWidth={1.4} />
      <T x={28} y={46} anchor="start" size={18} weight={700}>รอบ 1</T>
      <SketchRect seedKey="fr/agent1" x={28} y={64} w={92} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={74} y={93} size={18} weight={700}>agent</T>
      <SketchRect seedKey="fr/s1a" x={132} y={64} w={154} h={24} rounded stroke={MUTED} strokeWidth={1} fill={primary} fillOpacity={0.1} />
      <T x={144} y={76} size={15} anchor="start">ฉันชื่อนนท์</T>
      <SketchRect seedKey="fr/s1b" x={132} y={96} w={154} h={24} rounded stroke={MUTED} strokeWidth={1} fill={success} fillOpacity={0.1} />
      <T x={144} y={108} size={15} anchor="start">ยินดีที่ได้รู้จัก</T>
      <SketchArrow seedKey="fr/to-bin" x1={288} y1={76} x2={304} y2={76} stroke={danger} strokeWidth={1.6} dashed />
      <SketchRect seedKey="fr/bin" x={304} y={58} w={124} h={78} rounded stroke={danger} strokeWidth={2} />
      <SketchLine seedKey="fr/bin-lid" x1={298} y1={58} x2={434} y2={58} stroke={danger} strokeWidth={2} />
      <T x={366} y={97} size={17} fill={danger} weight={600}>ทิ้ง state</T>

      {/* the call that starts the second round */}
      <SketchArrow seedKey="fr/next" x1={230} y1={150} x2={230} y2={180} stroke={MUTED} strokeWidth={1.6} />
      <T x={246} y={165} anchor="start" size={15} fill={MUTED}>invoke ใหม่</T>

      {/* round 2 */}
      <SketchRect seedKey="fr/band2" x={12} y={184} w={436} h={126} rounded stroke={INK} strokeWidth={1.4} />
      <T x={28} y={206} anchor="start" size={18} weight={700}>รอบ 2</T>
      <SketchRect seedKey="fr/agent2" x={28} y={224} w={92} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={74} y={253} size={18} weight={700}>agent</T>
      <SketchRect seedKey="fr/s2a" x={132} y={224} w={154} h={24} rounded stroke={MUTED} strokeWidth={1} fill={primary} fillOpacity={0.1} />
      <T x={144} y={236} size={15} anchor="start">ฉันชื่ออะไร</T>
      <SketchRect seedKey="fr/s2b" x={132} y={256} w={154} h={24} rounded stroke={MUTED} strokeWidth={1} fill={success} fillOpacity={0.1} />
      <T x={144} y={268} size={15} anchor="start">ไม่ทราบ</T>
      <T x={366} y={248} size={17} fill={danger} weight={600}>เริ่มจากศูนย์</T>
    </Svg>
  );
}

export type MemoryStep = 'drawer' | 'save' | 'slot' | 'saver' | 'tag' | 'notag';

/**
 * The agent and its drawer, the same two boxes on every slide so the picture grows instead of jumping:
 * `drawer` is the plain store, `save` lights the save/load arrows, `slot` adds the `checkpointer` badge,
 * `saver` names the drawer `MemorySaver` on the process's RAM, `tag` hangs the `thread_id` label on it,
 * and `notag` shows the drawer with no tag when the config was forgotten. `highlight` lights the one
 * element a slide is about; the divider shows the same element unlit.
 */
export function MemoryDesk({ step, highlight }: { step: MemoryStep; highlight?: 'checkpointer' | 'tag' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const save = step === 'save';
  const slot = step === 'slot' || step === 'saver' || step === 'tag' || step === 'notag';
  const saver = step === 'saver';
  const tag = step === 'tag';
  const bad = step === 'notag';
  const badgeOn = highlight === 'checkpointer';
  const tagOn = highlight === 'tag';
  const arrow = save ? accent : INK;
  const arrowLabel = save ? accent : MUTED;

  return (
    <Svg label="agent ทางซ้ายและลิ้นชักเก็บ state ทางขวา มี thread_id เป็นป้ายบอกว่าลิ้นชักเป็นของบทสนทนาไหน">
      {/* the agent */}
      <SketchRect seedKey="md/agent" x={10} y={86} w={132} h={92} rounded stroke={INK} strokeWidth={1.8} />
      <T x={76} y={112} size={18} weight={700}>agent</T>
      <T x={76} y={140} size={15} mono fill={MUTED}>createAgent</T>

      {/* the connection: state goes in, state comes back */}
      <SketchArrow seedKey="md/save" x1={142} y1={124} x2={292} y2={124} stroke={arrow} strokeWidth={save ? 2.6 : 1.8} />
      <T x={217} y={106} size={15} fill={arrowLabel} weight={save ? 700 : undefined}>เก็บ state</T>
      <SketchArrow seedKey="md/load" x1={292} y1={166} x2={142} y2={166} stroke={save ? accent : MUTED} strokeWidth={save ? 2.4 : 1.6} dashed />
      <T x={217} y={184} size={15} fill={arrowLabel} weight={save ? 700 : undefined}>โหลดกลับ</T>

      {/* the drawer, in the same place on every step */}
      <SketchRect
        seedKey="md/drawer"
        x={292}
        y={72}
        w={176}
        h={216}
        rounded
        stroke={bad ? danger : saver ? accent : INK}
        strokeWidth={bad || saver ? 2.8 : 1.8}
        fill={saver ? accent : undefined}
        fillOpacity={saver ? 0.06 : undefined}
      />
      <T x={380} y={92} size={16} weight={700} mono={saver} fill={bad ? danger : saver ? accent : INK}>
        {saver ? 'MemorySaver' : 'ลิ้นชัก'}
      </T>
      <T x={380} y={124} size={15} fill={bad ? danger : saver ? accent : MUTED}>
        {saver ? 'RAM · ในโปรเซส' : 'ที่เก็บ state'}
      </T>
      {[0, 1, 2, 3].map((index) => {
        const y = 146 + index * 32;
        return <Slip key={index} x={304} y={y} w={152} label={index % 2 === 0 ? 'human' : 'ai'} ai={index % 2 === 1} />;
      })}

      {/* the checkpointer slot on createAgent, added on the parts slides */}
      {slot ? (
        <>
          <SketchLine seedKey="md/badge-line" x1={76} y1={178} x2={76} y2={190} stroke={badgeOn ? accent : MUTED} strokeWidth={1.4} />
          <SketchRect
            seedKey="md/badge"
            x={7}
            y={190}
            w={138}
            h={30}
            rounded
            stroke={badgeOn ? accent : INK}
            strokeWidth={badgeOn ? 2.6 : 1.4}
            fill={badgeOn ? accent : undefined}
            fillOpacity={badgeOn ? 0.1 : undefined}
          />
          <T x={76} y={205} size={15} mono weight={700} fill={badgeOn ? accent : INK}>checkpointer</T>
        </>
      ) : null}

      {/* the thread_id tag, added on the second topic */}
      {tag ? (
        <>
          <SketchRect
            seedKey="md/tag"
            x={300}
            y={6}
            w={160}
            h={56}
            rounded
            stroke={tagOn ? accent : INK}
            strokeWidth={tagOn ? 2.4 : 1.4}
            fill={tagOn ? accent : undefined}
            fillOpacity={tagOn ? 0.1 : undefined}
          />
          <T x={380} y={22} size={15} mono weight={700} fill={tagOn ? accent : INK}>thread_id</T>
          <T x={380} y={46} size={15} mono fill={INK}>memory-demo-1</T>
          <SketchLine seedKey="md/tag-line" x1={380} y1={62} x2={380} y2={72} stroke={tagOn ? accent : INK} strokeWidth={tagOn ? 2 : 1.4} />
        </>
      ) : null}
      {bad ? (
        <>
          <SketchRect seedKey="md/no-tag" x={300} y={6} w={160} h={56} rounded stroke={danger} strokeWidth={2} dashed />
          <T x={380} y={34} size={22} fill={danger} weight={700}>?</T>
          <SketchLine seedKey="md/no-tag-line" x1={380} y1={62} x2={380} y2={72} stroke={danger} strokeWidth={1.6} dashed />
        </>
      ) : null}

      <T x={380} y={306} size={15} fill={bad ? danger : saver ? danger : MUTED} weight={bad || saver ? 600 : undefined}>
        {bad ? 'ไม่มี thread_id' : saver ? 'RAM · ปิดแล้วหาย' : 'เก็บ/โหลดทุกขั้น'}
      </T>
    </Svg>
  );
}

/**
 * The two ways the slips vanish: `new` creates another `MemorySaver` for the second round, and
 * `restart` leaves the RAM behind when the process closes. Each state is drawn on its own, so the
 * picture names the cause instead of repeating the good scene.
 */
export function SaverLost({ mode }: { mode: 'new' | 'restart' }) {
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const success = roleColour('success');

  if (mode === 'new') {
    return (
      <Svg label="สองรอบสร้าง MemorySaver คนละก้อน รอบแรกมี 2 ใบ รอบที่สองว่าง">
        {[0, 1].map((round) => {
          const x = round === 0 ? 12 : 252;
          const full = round === 0;
          return (
            <g key={round}>
              <SketchRect seedKey={`sl/new/frame/${round}`} x={x} y={40} w={216} h={246} rounded stroke={INK} strokeWidth={1.4} dashed />
              <T x={x + 16} y={62} anchor="start" size={18} weight={700} fill={full ? INK : danger}>รอบ {round + 1}</T>
              <SketchRect seedKey={`sl/new/agent/${round}`} x={x + 14} y={76} w={86} h={50} rounded stroke={INK} strokeWidth={1.4} />
              <T x={x + 57} y={101} size={16} weight={700}>agent</T>
              <SketchRect
                seedKey={`sl/new/saver/${round}`}
                x={x + 14}
                y={138}
                w={188}
                h={112}
                rounded
                stroke={full ? INK : danger}
                strokeWidth={full ? 1.6 : 2}
                dashed={!full}
              />
              <T x={x + 108} y={158} size={15} mono weight={700} fill={full ? INK : danger}>MemorySaver</T>
              {full ? (
                <>
                  <SketchRect seedKey="sl/new/slip1" x={x + 28} y={172} w={160} h={22} rounded stroke={MUTED} strokeWidth={1} fill={primary} fillOpacity={0.1} />
                  <T x={x + 38} y={183} size={15} anchor="start" mono fill={MUTED}>human</T>
                  <SketchRect seedKey="sl/new/slip2" x={x + 28} y={200} w={160} h={22} rounded stroke={MUTED} strokeWidth={1} fill={success} fillOpacity={0.1} />
                  <T x={x + 38} y={211} size={15} anchor="start" mono fill={MUTED}>ai</T>
                </>
              ) : (
                <T x={x + 108} y={196} size={16} fill={danger}>ว่าง</T>
              )}
              <T x={x + 108} y={270} size={16} fill={full ? success : danger} weight={600}>{full ? '2 ใบ' : '0 ใบ'}</T>
            </g>
          );
        })}
        <T x={240} y={158} size={26} fill={danger} weight={700}>≠</T>
      </Svg>
    );
  }

  return (
    <Svg label="โปรเซส 1 เก็บ MemorySaver ไว้ใน RAM พอปิดโปรเซส โปรเซส 2 จึงเปิดลิ้นชักว่าง">
      {[0, 1].map((process) => {
        const x = process === 0 ? 14 : 264;
        const full = process === 0;
        return (
          <g key={process}>
            <SketchRect seedKey={`sl/re/frame/${process}`} x={x} y={44} w={202} h={240} rounded stroke={full ? INK : danger} strokeWidth={full ? 1.4 : 1.8} />
            <T x={x + 16} y={68} anchor="start" size={17} weight={700} fill={full ? INK : danger}>โปรเซส {process + 1}</T>
            <SketchRect
              seedKey={`sl/re/drawer/${process}`}
              x={x + 22}
              y={88}
              w={158}
              h={132}
              rounded
              stroke={full ? INK : danger}
              strokeWidth={full ? 1.6 : 2}
              dashed={!full}
            />
            <T x={x + 101} y={108} size={15} mono weight={700} fill={full ? INK : danger}>MemorySaver</T>
            {full ? (
              <>
                <SketchRect seedKey="sl/re/s1" x={x + 36} y={122} w={130} h={22} rounded stroke={MUTED} strokeWidth={1} fill={primary} fillOpacity={0.1} />
                <T x={x + 46} y={133} size={15} anchor="start" mono fill={MUTED}>human</T>
                <SketchRect seedKey="sl/re/s2" x={x + 36} y={150} w={130} h={22} rounded stroke={MUTED} strokeWidth={1} fill={success} fillOpacity={0.1} />
                <T x={x + 46} y={161} size={15} anchor="start" mono fill={MUTED}>ai</T>
                <SketchRect seedKey="sl/re/s3" x={x + 36} y={178} w={130} h={22} rounded stroke={MUTED} strokeWidth={1} fill={primary} fillOpacity={0.1} />
                <T x={x + 46} y={189} size={15} anchor="start" mono fill={MUTED}>human</T>
              </>
            ) : (
              <T x={x + 101} y={154} size={16} fill={danger}>ว่าง</T>
            )}
            <T x={x + 101} y={244} size={15} fill={full ? MUTED : danger} weight={full ? undefined : 600}>{full ? 'RAM' : 'RAM ใหม่'}</T>
          </g>
        );
      })}
      <SketchLine seedKey="sl/re/close" x1={240} y1={60} x2={240} y2={268} stroke={danger} strokeWidth={2} dashed />
      <T x={240} y={306} size={16} fill={danger} weight={600}>ปิดโปรเซส</T>
    </Svg>
  );
}
