// Part 42's drawing: a graph used as one station of a bigger graph — the same look as Part 34's GraphMap.
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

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

export type SubgraphStep = 'plain' | 'shared' | 'private' | 'modes';
export type SubgraphMark =
  | 'box'
  | 'inner'
  | 'key'
  | 'maps'
  | 'call'
  | 'noDrawer'
  | 'tempDrawer'
  | 'drawer'
  | 'wrongDirect'
  | 'noMap'
  | 'choice'
  | 'rootError';

type Props = { step: SubgraphStep; highlight?: SubgraphMark };

export function SubgraphMap({ step, highlight }: Props) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const muted = MUTED;

  if (step === 'plain') {
    return (
      <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="กราฟหนึ่งใบ START ผ่านสถานี sub ไป END พร้อมแฟ้มออเดอร์ state" fontFamily="var(--rs-font)">
        <SketchRect seedKey="sg/plain/start" x={14} y={64} w={46} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={37} y={48} size={17} weight={600}>START</T>
        <SketchRect seedKey="sg/plain/end" x={420} y={64} w={46} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={443} y={48} size={17} weight={600}>END</T>
        <SketchArrow seedKey="sg/plain/e1" x1={62} y1={92} x2={172} y2={92} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="sg/plain/e2" x1={308} y1={92} x2={416} y2={92} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="sg/plain/station" x={176} y={52} w={128} h={80} rounded stroke={INK} strokeWidth={1.8} />
        <T x={240} y={80} size={18} weight={700}>sub</T>
        <T x={240} y={106} size={17} fill={MUTED}>สถานี</T>
        <SketchRect seedKey="sg/plain/tab" x={56} y={184} w={96} h={18} rounded stroke={INK} strokeWidth={1.6} />
        <SketchRect seedKey="sg/plain/folder" x={56} y={194} w={368} h={94} rounded stroke={INK} strokeWidth={1.8} />
        <T x={70} y={212} anchor="start" size={17} weight={700}>แฟ้มออเดอร์ (state)</T>
        <T x={70} y={244} anchor="start" size={17} mono>foo: "hello"</T>
        <T x={70} y={272} anchor="start" size={17} mono fill={MUTED}>ผล: hello → sub</T>
      </svg>
    );
  }

  if (step === 'shared') {
    const boxLit = highlight === 'box';
    const innerLit = highlight === 'inner';
    const keyLit = highlight === 'key';
    return (
      <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="กราฟลูก START ผ่าน sub ไป END ถูกใช้เป็นสถานี child ของกราฟแม่ พร้อมแฟ้มออเดอร์ foo ใบเดียว" fontFamily="var(--rs-font)">
        <SketchRect seedKey="sg/sh/start" x={6} y={64} w={44} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={28} y={48} size={17} weight={600}>START</T>
        <SketchRect seedKey="sg/sh/end" x={428} y={64} w={44} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={450} y={48} size={17} weight={600}>END</T>
        <SketchRect seedKey="sg/sh/station" x={58} y={52} w={80} h={80} rounded stroke={INK} strokeWidth={1.8} />
        <T x={98} y={80} size={18} weight={700}>start</T>
        <T x={98} y={106} size={17} fill={MUTED}>สถานี</T>
        <SketchArrow seedKey="sg/sh/e1" x1={50} y1={92} x2={58} y2={92} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="sg/sh/e2" x1={138} y1={92} x2={152} y2={92} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="sg/sh/e3" x1={388} y1={92} x2={428} y2={92} stroke={INK} strokeWidth={1.8} />

        <SketchRect
          seedKey="sg/sh/child"
          x={152}
          y={26}
          w={236}
          h={136}
          rounded
          stroke={boxLit || highlight === 'choice' ? accent : INK}
          strokeWidth={boxLit || highlight === 'choice' ? 2.8 : 1.8}
          fill={boxLit ? accent : undefined}
        />
        <T x={270} y={44} size={17} weight={700} fill={boxLit ? INK : MUTED}>กราฟลูก (subgraph)</T>

        <SketchRect seedKey="sg/sh/istart" x={156} y={82} w={64} h={42} rounded stroke={innerLit ? accent : INK} strokeWidth={innerLit ? 2.4 : 1.5} />
        <T x={188} y={103} size={14} weight={600} fill={innerLit ? accent : INK}>START</T>
        <SketchRect seedKey="sg/sh/istation" x={224} y={74} w={88} h={58} rounded stroke={innerLit ? accent : INK} strokeWidth={innerLit ? 2.4 : 1.6} fill={innerLit ? accent : undefined} />
        <T x={268} y={94} size={18} weight={700}>sub</T>
        <T x={268} y={118} size={17} fill={MUTED}>สถานี</T>
        <SketchRect seedKey="sg/sh/iend" x={316} y={82} w={64} h={42} rounded stroke={innerLit ? accent : INK} strokeWidth={innerLit ? 2.4 : 1.5} />
        <T x={348} y={103} size={17} weight={600} fill={innerLit ? accent : INK}>END</T>
        <SketchArrow seedKey="sg/sh/ie1" x1={220} y1={103} x2={224} y2={103} stroke={INK} strokeWidth={1.5} />
        <SketchArrow seedKey="sg/sh/ie2" x1={312} y1={103} x2={316} y2={103} stroke={INK} strokeWidth={1.5} />

        {highlight === 'key' ? (
          <>
            <SketchRect seedKey="sg/sh/priv" x={262} y={130} w={56} h={24} rounded stroke={MUTED} strokeWidth={1.4} dashed />
            <T x={290} y={142} size={17} mono fill={MUTED}>bar</T>
          </>
        ) : null}

        <SketchRect seedKey="sg/sh/tab" x={56} y={198} w={96} h={18} rounded stroke={keyLit ? accent : INK} strokeWidth={keyLit ? 2.4 : 1.6} />
        <SketchRect seedKey="sg/sh/folder" x={56} y={208} w={368} h={100} rounded stroke={keyLit ? accent : INK} strokeWidth={keyLit ? 2.6 : 1.8} fill={keyLit ? accent : undefined} />
        <T x={70} y={226} anchor="start" size={17} weight={700}>แฟ้มออเดอร์ (state)</T>
        <T x={70} y={258} anchor="start" size={17} mono>foo: "hello → start → sub"</T>
        <T x={70} y={284} anchor="start" size={17} mono fill={MUTED}>ช่องเดียวกันทั้งสองกราฟ</T>
      </svg>
    );
  }

  if (step === 'private') {
    const mapsLit = highlight === 'maps' || highlight === 'choice';
    const callLit = highlight === 'call';
    const wrong = highlight === 'wrongDirect';
    const noMap = highlight === 'noMap';
    const gate = !wrong;
    return (
      <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="กราฟแม่เรียกกราฟลูกในโหนด callSub และแมป state เข้า-ออกเอง" fontFamily="var(--rs-font)">
        <SketchRect seedKey="sg/pr/start" x={6} y={66} w={44} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={28} y={50} size={17} weight={600}>START</T>
        <SketchRect seedKey="sg/pr/end" x={430} y={66} w={44} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={452} y={50} size={17} weight={600}>END</T>
        <SketchArrow seedKey="sg/pr/e1" x1={50} y1={94} x2={112} y2={94} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="sg/pr/e2" x1={362} y1={94} x2={430} y2={94} stroke={INK} strokeWidth={1.8} />

        <SketchRect
          seedKey="sg/pr/callbox"
          x={112}
          y={40}
          w={250}
          h={130}
          rounded
          stroke={wrong ? danger : callLit ? accent : INK}
          strokeWidth={wrong || callLit ? 2.8 : 1.8}
        />
        <T x={237} y={26} size={17} weight={700} fill={wrong ? danger : INK}>callSub (โหนดของแม่)</T>
        <T x={237} y={62} size={17} fill={MUTED}>เรียกกราฟลูกข้างใน</T>

        <SketchRect seedKey="sg/pr/istart" x={122} y={88} w={64} h={40} rounded stroke={INK} strokeWidth={1.5} />
        <T x={154} y={108} size={14} weight={600}>START</T>
        <SketchRect seedKey="sg/pr/istation" x={190} y={80} w={88} h={56} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.4 : 1.6} />
        <T x={234} y={100} size={18} weight={700} fill={wrong ? danger : INK}>upper</T>
        <T x={234} y={122} size={17} fill={MUTED}>กราฟลูก</T>
        <SketchRect seedKey="sg/pr/iend" x={282} y={88} w={64} h={40} rounded stroke={INK} strokeWidth={1.5} />
        <T x={314} y={108} size={17} weight={600}>END</T>
        <SketchArrow seedKey="sg/pr/ie1" x1={186} y1={108} x2={190} y2={108} stroke={INK} strokeWidth={1.5} />
        <SketchArrow seedKey="sg/pr/ie2" x1={278} y1={108} x2={282} y2={108} stroke={INK} strokeWidth={1.5} />

        {wrong ? (
          <T x={230} y={146} size={17} mono fill={danger}>bar: undefined</T>
        ) : (
          <T x={230} y={146} size={17} mono fill={MUTED}>bar: "hello…"</T>
        )}

        <SketchRect seedKey="sg/pr/parent" x={8} y={208} w={190} h={96} rounded stroke={INK} strokeWidth={1.8} />
        <T x={22} y={226} anchor="start" size={17} weight={700}>แฟ้มแม่</T>
        <T x={22} y={252} anchor="start" size={17} mono>foo: "hello…"</T>
        <T x={22} y={278} anchor="start" size={17} mono fill={noMap ? danger : INK}>result: {noMap ? '""' : '"HELLO…"'}</T>

        <SketchRect seedKey="sg/pr/child" x={282} y={208} w={190} h={96} rounded stroke={INK} strokeWidth={1.8} />
        <T x={296} y={226} anchor="start" size={17} weight={700}>แฟ้มลูก</T>
        <T x={296} y={252} anchor="start" size={17} mono>bar: "hello…"</T>
        <T x={296} y={278} anchor="start" size={17} mono fill={MUTED}>schema คนละชุด</T>

        {gate ? (
          <>
            <SketchRect seedKey="sg/pr/gate" x={206} y={218} w={68} h={76} rounded stroke={mapsLit ? accent : INK} strokeWidth={mapsLit ? 2.8 : 1.7} fill={mapsLit ? accent : undefined} />
            <T x={240} y={256} size={17} weight={700}>แมป</T>
            <SketchArrow seedKey="sg/pr/in1" x1={198} y1={238} x2={206} y2={238} stroke={mapsLit ? accent : INK} strokeWidth={mapsLit ? 2.4 : 1.5} />
            <SketchArrow seedKey="sg/pr/in2" x1={274} y1={238} x2={282} y2={238} stroke={mapsLit ? accent : INK} strokeWidth={mapsLit ? 2.4 : 1.5} />
            <SketchArrow seedKey="sg/pr/out1" x1={282} y1={278} x2={274} y2={278} stroke={noMap ? danger : mapsLit ? accent : INK} strokeWidth={noMap || mapsLit ? 2.4 : 1.5} dashed={noMap} />
            <SketchArrow seedKey="sg/pr/out2" x1={206} y1={278} x2={198} y2={278} stroke={noMap ? danger : mapsLit ? accent : INK} strokeWidth={noMap || mapsLit ? 2.4 : 1.5} dashed={noMap} />
            {noMap ? <T x={240} y={194} size={17} fill={danger}>ไม่คืนค่า</T> : null}
          </>
        ) : (
          <>
            <SketchArrow seedKey="sg/pr/wrong" x1={198} y1={236} x2={230} y2={170} stroke={danger} strokeWidth={2.6} dashed />
            <T x={150} y={192} size={17} fill={danger}>ส่งเข้าไม่ครบ</T>
          </>
        )}
      </svg>
    );
  }

  // modes: the counter subgraph, its private count, the parent folder and the three storage cards.
  const cards = [
    { key: 'false' as const, title: 'false', note: 'ไม่มีลิ้นชัก', mark: 'noDrawer' as const },
    { key: 'omit' as const, title: 'ไม่ระบุ', note: 'ชั่วคราว', mark: 'tempDrawer' as const },
    { key: 'true' as const, title: 'true', note: 'ยืมของแม่', mark: 'drawer' as const },
  ];
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="กราฟลูกนับ count ใช้เป็นสถานีของกราฟแม่ และลิ้นชักสามแบบ false ไม่ระบุ true" fontFamily="var(--rs-font)">
      <SketchRect seedKey="sg/md/start" x={6} y={54} w={44} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={28} y={38} size={17} weight={600}>START</T>
      <SketchRect seedKey="sg/md/end" x={430} y={54} w={44} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={452} y={38} size={17} weight={600}>END</T>
      <SketchArrow seedKey="sg/md/e1" x1={50} y1={82} x2={96} y2={82} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="sg/md/e2" x1={386} y1={82} x2={430} y2={82} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="sg/md/child" x={96} y={24} w={290} h={142} rounded stroke={highlight === 'drawer' ? accent : INK} strokeWidth={highlight === 'drawer' ? 2.6 : 1.8} />
      <T x={241} y={42} size={17} weight={700} fill={MUTED}>กราฟลูก (subgraph)</T>
      <SketchRect seedKey="sg/md/istart" x={104} y={80} w={64} h={38} rounded stroke={INK} strokeWidth={1.5} />
      <T x={136} y={99} size={14} weight={600}>START</T>
      <SketchRect seedKey="sg/md/istation" x={172} y={72} w={106} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <T x={225} y={92} size={18} weight={700}>increment</T>
      <T x={225} y={114} size={17} fill={MUTED}>สถานี</T>
      <SketchRect seedKey="sg/md/iend" x={282} y={80} w={64} h={38} rounded stroke={INK} strokeWidth={1.5} />
      <T x={314} y={99} size={17} weight={600}>END</T>
      <SketchArrow seedKey="sg/md/ie1" x1={168} y1={99} x2={172} y2={99} stroke={INK} strokeWidth={1.5} />
      <SketchArrow seedKey="sg/md/ie2" x1={278} y1={99} x2={282} y2={99} stroke={INK} strokeWidth={1.5} />
      <T x={241} y={146} size={16} mono fill={muted}>count: 1 (ช่องส่วนตัวของลูก)</T>

      <SketchRect seedKey="sg/md/tab" x={96} y={172} w={70} h={14} rounded stroke={INK} strokeWidth={1.4} />
      <SketchRect seedKey="sg/md/parent" x={96} y={184} w={290} h={56} rounded stroke={INK} strokeWidth={1.7} />
      <T x={110} y={201} anchor="start" size={17} weight={700}>แฟ้มแม่</T>
      <T x={210} y={201} anchor="start" size={17} mono>result: 1</T>
      <T x={110} y={221} anchor="start" size={16} mono fill={MUTED}>แม่เห็นแค่ result</T>

      {cards.map((card, index) => {
        const x = 12 + index * 160;
        const lit = highlight === card.mark;
        const bad = highlight === 'rootError' && card.key === 'true';
        const stroke = bad ? danger : lit ? accent : INK;
        return (
          <g key={card.key}>
            <SketchRect seedKey={`sg/md/card/${card.key}`} x={x} y={250} w={144} h={58} rounded stroke={stroke} strokeWidth={bad || lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={x + 72} y={268} size={17} weight={700} fill={bad ? danger : INK} mono={card.key !== 'omit'}>{card.title}</T>
            <T x={x + 72} y={291} size={17} fill={bad ? danger : MUTED}>{card.note}</T>
            {bad ? (
              <T x={x + 122} y={268} size={20} weight={700} fill={danger}>✗</T>
            ) : null}
          </g>
        );
      })}
      {highlight === 'rootError' ? (
        <T x={240} y={322} size={17} fill={danger}>แม่ไม่มี checkpointer</T>
      ) : null}
      {highlight === 'drawer' ? (
        <T x={240} y={322} size={17} fill={accent}>เก็บตามเลขโต๊ะ (thread_id)</T>
      ) : null}
    </svg>
  );
}
