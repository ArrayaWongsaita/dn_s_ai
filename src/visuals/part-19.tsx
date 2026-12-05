// Part 19's drawing: the waiter's memory drawer. One scene grows from a bin (no memory)
// through the drawer (checkpointer), the counter (MemorySaver) and its table number (thread_id).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 17 × 1.16 reads at about 14.8 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

type Mark = 'copy' | 'checkpointer' | 'saver' | 'tag' | 'config';

function Agent({ x = 20, y = 64, w = 116, h = 102, tag }: { x?: number; y?: number; w?: number; h?: number; tag?: string }) {
  return (
    <g>
      <SketchRect seedKey="md/agent" x={x} y={y} w={w} h={h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={x + w / 2} y={y + 28} size={18} weight={700}>agent</T>
      <T x={x + w / 2} y={y + 56} size={16} fill={MUTED}>พนักงาน</T>
      {tag ? <T x={x + w / 2} y={y + 82} size={16} mono fill={MUTED}>{tag}</T> : null}
    </g>
  );
}

function Drawer({ x = 300, y = 64, w = 160, h = 190, title = 'ลิ้นชัก', rows = 4, empty = false, danger = false, lit = false, tag }: { x?: number; y?: number; w?: number; h?: number; title?: string; rows?: number; empty?: boolean; danger?: boolean; lit?: boolean; tag?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const primary = roleColour('primary');
  const success = roleColour('success');
  const colours = [primary, success, primary, success];
  return (
    <g>
      {tag ? (
        <>
          <SketchRect seedKey="md/tag" x={x + 6} y={y - 56} w={w - 12} h={48} rounded stroke={lit ? accent : danger ? red : INK} strokeWidth={lit || danger ? 2.4 : 1.4} fill={lit ? accent : danger ? red : undefined} />
          {tag.includes(': ') ? (
            <>
              <T x={x + w / 2} y={y - 43} size={14} mono weight={700}>{tag.split(': ')[0]}</T>
              <T x={x + w / 2} y={y - 23} size={15} mono>{tag.split(': ')[1]}</T>
            </>
          ) : (
            <T x={x + w / 2} y={y - 32} size={14} mono weight={700} fill={danger ? red : INK}>{tag}</T>
          )}
          <SketchLine seedKey="md/tag-line" x1={x + 28} y1={y - 8} x2={x + 28} y2={y} stroke={lit ? accent : danger ? red : MUTED} strokeWidth={1.4} />
        </>
      ) : null}
      <SketchRect seedKey="md/drawer" x={x} y={y} w={w} h={h} rounded stroke={danger ? red : lit ? accent : INK} strokeWidth={danger || lit ? 2.8 : 2} />
      <T x={x + w / 2} y={y + 22} size={17} weight={700} fill={danger ? red : lit ? accent : INK}>{title}</T>
      {empty ? (
        <T x={x + w / 2} y={y + h / 2 + 8} size={18} fill={danger ? red : MUTED}>ว่าง</T>
      ) : (
        Array.from({ length: rows }, (_, index) => {
          const rowY = y + 44 + index * 34;
          return (
            <g key={index}>
              <SketchRect seedKey={`md/slip/${index}`} x={x + 16} y={rowY} w={w - 32} h={26} rounded stroke={MUTED} strokeWidth={1.1} fill={colours[index % colours.length]} fillOpacity={0.1} />
              <T x={x + 26} y={rowY + 13} size={14} mono anchor="start" fill={MUTED}>{index % 2 === 0 ? 'human' : 'ai'}</T>
            </g>
          );
        })
      )}
    </g>
  );
}

function Slip({ x = 158, y = 78, w = 118, h = 48, text = 'ฉันชื่อนนท์', danger = false, muted = false }: { x?: number; y?: number; w?: number; h?: number; text?: string; danger?: boolean; muted?: boolean }) {
  const red = roleColour('danger');
  const primary = roleColour('primary');
  return (
    <g>
      <SketchRect seedKey="md/slip-main" x={x} y={y} w={w} h={h} rounded stroke={danger ? red : INK} strokeWidth={danger ? 2.4 : 1.6} fill={danger ? red : primary} />
      <T x={x + w / 2} y={y + h / 2} size={16} fill={danger ? red : INK}>{text}</T>
      {muted ? <T x={x + w / 2} y={y + h + 16} size={14} fill={MUTED}>ใบสั่ง</T> : null}
    </g>
  );
}

export function MemoryDesk({ step, highlight }: { step: 'forget' | 'drawer' | 'checkpointer' | 'saver' | 'newsaver' | 'restart' | 'key' | 'config' | 'wrongconfig' | 'cabinet'; highlight?: Mark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;

  if (step === 'forget') {
    return (
      <Svg w={480} h={330} label="agent รับใบสั่ง เสิร์ฟ แล้วทิ้งใบสั่งลงถัง; ครั้งใหม่จึงจำไม่ได้">
        <Agent />
        <T x={246} y={44} size={18} weight={700} fill={danger}>ไม่มีที่เก็บ</T>
        <Slip x={156} y={78} w={124} h={46} text="ฉันชื่ออะไร" />
        <SketchArrow seedKey="md/f1" x1={156} y1={101} x2={138} y2={101} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="md/f2" x1={216} y1={166} x2={216} y2={232} stroke={muted} strokeWidth={1.6} dashed />
        <SketchRect seedKey="md/bin" x={172} y={232} w={112} h={64} rounded stroke={danger} strokeWidth={2.2} />
        <SketchLine seedKey="md/bin-lid" x1={166} y1={232} x2={290} y2={232} stroke={danger} strokeWidth={2.2} />
        <SketchRect seedKey="md/bin-slip" x={202} y={240} w={52} h={24} rounded stroke={muted} strokeWidth={1.2} dashed />
        <T x={228} y={252} size={15} fill={muted}>นนท์</T>
        <T x={228} y={284} size={14} fill={danger} weight={600}>ถังทิ้งใบสั่ง</T>
        <T x={78} y={190} size={15} fill={danger} weight={600}>state ว่าง</T>
        <T x={330} y={86} size={30} fill={danger} weight={700}>?</T>
        <T x={330} y={122} size={15} fill={danger}>จำไม่ได้</T>
        <T x={360} y={228} size={16} fill={muted}>state ของงานเก่า</T>
        <T x={360} y={252} size={16} fill={muted}>ไม่ถูกเก็บไว้</T>
      </Svg>
    );
  }

  if (step === 'newsaver') {
    return (
      <Svg w={480} h={330} label="สองรอบสร้าง MemorySaver คนละก้อน ลิ้นชักที่สองจึงว่าง">
        <SketchRect seedKey="md/n1" x={14} y={42} w={210} h={252} rounded stroke={INK} strokeWidth={1.4} dashed />
        <SketchRect seedKey="md/n2" x={256} y={42} w={210} h={252} rounded stroke={danger} strokeWidth={2} dashed />
        <T x={119} y={26} size={18} weight={700}>รอบ 1</T>
        <T x={361} y={26} size={18} weight={700} fill={danger}>รอบ 2</T>
        <Agent x={28} y={92} w={86} h={84} />
        <Drawer x={128} y={86} w={92} h={168} title="ลิ้นชัก" rows={3} />
        <T x={169} y={274} size={16} fill={success} weight={600}>มี 2 ใบ</T>
        <Agent x={270} y={92} w={86} h={84} />
        <Drawer x={370} y={86} w={92} h={168} title="ลิ้นชัก" rows={0} empty danger />
        <T x={411} y={274} size={16} fill={danger} weight={600}>0 ใบ</T>
        <T x={240} y={168} size={20} fill={muted}>≠</T>
      </Svg>
    );
  }

  if (step === 'restart') {
    return (
      <Svg w={480} h={330} label="ปิดโปรเซสแล้วเปิดใหม่ MemorySaver ใหม่จึงจำอะไรไม่ได้">
        <SketchRect seedKey="md/r1" x={14} y={42} w={196} h={252} rounded stroke={INK} strokeWidth={1.4} />
        <SketchRect seedKey="md/r2" x={270} y={42} w={196} h={252} rounded stroke={danger} strokeWidth={2} dashed />
        <T x={112} y={26} size={18} weight={700}>โปรเซส 1</T>
        <T x={368} y={26} size={18} weight={700} fill={danger}>โปรเซส 2</T>
        <Agent x={28} y={98} w={78} h={78} />
        <Drawer x={120} y={92} w={88} h={158} title="ลิ้นชัก" rows={3} />
        <T x={158} y={270} size={15} fill={muted}>ปิดโปรแกรม</T>
        <Agent x={284} y={98} w={78} h={78} />
        <Drawer x={376} y={92} w={88} h={158} title="ลิ้นชัก" rows={0} empty danger />
        <T x={414} y={270} size={16} fill={danger} weight={600}>ว่าง</T>
        <SketchLine seedKey="md/close" x1={240} y1={58} x2={240} y2={292} stroke={danger} strokeWidth={2.2} dashed />
      </Svg>
    );
  }

  if (step === 'cabinet') {
    return (
      <Svg w={480} h={330} label="MemorySaver เก็บบนเคาน์เตอร์ RAM ส่วน Postgres เก็บในตู้ฐานข้อมูล">
        <SketchLine seedKey="md/counter" x1={20} y1={286} x2={214} y2={286} stroke={INK} strokeWidth={1.8} />
        <T x={117} y={30} size={18} weight={700}>MemorySaver</T>
        <SketchRect seedKey="md/ram-drawer" x={52} y={92} w={130} h={160} rounded stroke={INK} strokeWidth={2} />
        <T x={117} y={120} size={17} weight={700}>RAM</T>
        <T x={117} y={150} size={16} fill={muted}>บนเคาน์เตอร์</T>
        <T x={117} y={210} size={16} fill={danger}>ปิดร้าน = หาย</T>
        <SketchRect seedKey="md/cabinet" x={302} y={54} w={150} h={232} rounded stroke={INK} strokeWidth={2} />
        <T x={377} y={30} size={18} weight={700}>Postgres</T>
        <T x={377} y={80} size={17} weight={700}>ฐานข้อมูล</T>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <SketchRect seedKey={`md/cab/${i}`} x={318} y={104 + i * 58} w={118} h={44} rounded stroke={MUTED} strokeWidth={1.4} />
            <T x={377} y={126 + i * 58} size={15} fill={muted}>ชั้นที่ {i + 1}</T>
          </g>
        ))}
        <T x={377} y={310} size={16} fill={success} weight={600}>ปิดร้านแล้วยังอยู่</T>
      </Svg>
    );
  }

  // The common scene: an agent on the left, the memory drawer on the right.
  const withTag = step === 'key' || step === 'config' || step === 'wrongconfig';
  const tagText = step === 'wrongconfig' ? 'ไม่มีเลขโต๊ะ' : 'thread_id: memory-demo-1';
  const drawerLit = highlight === 'saver' || highlight === 'checkpointer';
  const tagLit = highlight === 'tag';

  return (
    <Svg w={480} h={330} label="agent และลิ้นชักเก็บ state ของบทสนทนา">
      <Agent />
      {step === 'config' ? (
        <>
          <SketchRect seedKey="md/config" x={148} y={70} w={128} h={72} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
          <T x={212} y={90} size={16} mono weight={700}>config</T>
          <T x={212} y={112} size={14} mono>configurable</T>
          <T x={212} y={132} size={14} mono>thread_id</T>
          <SketchArrow seedKey="md/cfg-arrow" x1={276} y1={106} x2={298} y2={106} stroke={accent} strokeWidth={2.2} />
        </>
      ) : (
        <Slip x={158} y={76} w={120} h={46} text="ฉันชื่อนนท์" />
      )}
      {step !== 'config' ? <SketchArrow seedKey="md/in" x1={158} y1={99} x2={138} y2={99} stroke={INK} strokeWidth={1.6} /> : null}

      <Drawer
        title={step === 'saver' ? 'MemorySaver' : 'ลิ้นชัก'}
        rows={4}
        empty={step === 'wrongconfig'}
        danger={step === 'wrongconfig'}
        lit={drawerLit}
        tag={withTag ? tagText : undefined}
      />
      {step === 'saver' ? (
        <>
          <SketchLine seedKey="md/saver-counter" x1={286} y1={292} x2={470} y2={292} stroke={INK} strokeWidth={1.8} />
          <T x={470} y={310} anchor="end" size={16} fill={danger} weight={600}>RAM · ปิดโปรแกรมแล้วหาย</T>
        </>
      ) : (
        <>
          {step !== 'config' ? (
            <>
              <SketchArrow seedKey="md/save" x1={138} y1={136} x2={296} y2={136} stroke={highlight === 'copy' || highlight === 'checkpointer' ? accent : INK} strokeWidth={2} />
              <T x={217} y={154} size={15} fill={highlight === 'copy' || highlight === 'checkpointer' ? accent : muted}>เก็บ state</T>
              <SketchArrow seedKey="md/load" x1={296} y1={178} x2={140} y2={178} stroke={highlight === 'copy' ? accent : muted} strokeWidth={1.6} dashed />
              <T x={217} y={196} size={15} fill={highlight === 'copy' ? accent : muted}>โหลดกลับ</T>
            </>
          ) : null}
        </>
      )}
      {step === 'checkpointer' ? (
        <>
          <SketchRect seedKey="md/cp-badge" x={20} y={176} w={116} h={32} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <T x={78} y={192} size={14} weight={700}>checkpointer</T>
        </>
      ) : null}
      {step === 'wrongconfig' ? (
        <>
          <T x={380} y={292} size={17} fill={danger} weight={700}>missing thread_id</T>
        </>
      ) : null}
      {step === 'key' ? (
        <T x={380} y={292} size={15} fill={success} weight={600}>ค่าเดิม = บทสนทนาเดิม</T>
      ) : null}
      {step === 'drawer' || step === 'checkpointer' ? (
        <T x={380} y={292} size={15} fill={muted}>เก็บทุกขั้น · โหลดตอนเริ่ม</T>
      ) : null}
    </Svg>
  );
}

export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <Svg w={W} h={H} label={steps.join(' → ')}>
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`md-st/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={lit ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`md-st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
