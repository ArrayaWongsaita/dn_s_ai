// Part 18's drawings: one restaurant pass where the agent's stream arrives.
// The same picture grows: closed hatch (invoke), open belt of chunks (stream),
// the [chunk, metadata] pair, the mixed belt of messages, one tool-call chunk,
// the updates clipboard, and where the restaurant comparison stops fitting.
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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  // A 480-wide viewBox shrinks to about 360 px on a phone, so 16 units reads at 12 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type StreamStep = 'invoke' | 'stream' | 'open' | 'mixed' | 'toolcall' | 'updates' | 'limit';
export type StreamMark = 'invoke' | 'call' | 'pair' | 'node' | 'text' | 'key' | 'state' | 'compare';

type ChunkProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  tag: string;
  line: string;
  line2?: string;
  tone?: string;
  tagTone?: string;
  lineTone?: string;
  fill?: string;
  tagFill?: string;
};

function ChunkCard({ x, y, w, h, tag, line, line2, tone = INK, tagTone = MUTED, lineTone = INK, fill, tagFill }: ChunkProps) {
  return (
    <g>
      <SketchRect seedKey={`as/card/${x}/${y}`} x={x} y={y} w={w} h={h} rounded stroke={tone} strokeWidth={2} fill={fill} />
      <SketchRect seedKey={`as/tag/${x}/${y}`} x={x + 8} y={y + 8} w={w - 16} h={26} rounded stroke="none" fill={tagFill ?? '#00000000'} />
      <T x={x + w / 2} y={y + 22} size={14} mono weight={700} fill={tagTone}>
        {tag}
      </T>
      <T x={x + w / 2} y={y + 50} size={16} fill={lineTone}>
        {line}
      </T>
      {line2 ? (
        <T x={x + w / 2} y={y + 76} size={16} fill={lineTone === INK ? MUTED : lineTone}>
          {line2}
        </T>
      ) : null}
    </g>
  );
}

export function AgentStream({
  step,
  highlight,
  danger = false,
}: {
  step: StreamStep;
  highlight?: StreamMark;
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const success = roleColour('success');
  const secondary = roleColour('secondary');
  const muted = MUTED;

  if (step === 'open') {
    const callOn = highlight === 'call' || highlight === 'compare';
    const pairOn = highlight === 'pair';
    const nodeOn = highlight === 'node';
    const gate = danger ? dangerC : callOn ? accent : INK;
    const card = danger ? dangerC : pairOn ? accent : INK;
    return (
      <Svg w={480} h={300} label="await เปิดสาย แล้วแต่ละก้อนมาเป็นคู่ chunk กับ metadata ที่บอกชื่อ node">
        <SketchRect seedKey="as/open/code" x={12} y={112} w={96} h={76} rounded stroke={INK} strokeWidth={1.6} />
        <T x={60} y={136} size={17} weight={600}>โค้ดเรา</T>
        <T x={60} y={162} mono size={15}>for await</T>

        <SketchRect seedKey="as/open/gate" x={126} y={100} w={18} h={100} rounded stroke={gate} strokeWidth={3} fill={callOn ? accent : undefined} />
        <T x={135} y={78} size={16} fill={gate} weight={700}>await</T>
        <SketchArrow seedKey="as/open/a1" x1={110} y1={150} x2={124} y2={150} stroke={gate} strokeWidth={2} />
        <SketchArrow seedKey="as/open/a2" x1={146} y1={150} x2={166} y2={150} stroke={card} strokeWidth={2} />

        <SketchRect seedKey="as/open/card" x={172} y={54} w={292} h={216} rounded stroke={card} strokeWidth={2.4} fill={pairOn ? accent : undefined} />
        <T x={318} y={80} size={17} weight={700}>[chunk, metadata]</T>
        <SketchLine seedKey="as/open/line" x1={172} y1={104} x2={464} y2={104} stroke={MUTED} strokeWidth={1.2} />
        <SketchLine seedKey="as/open/div" x1={318} y1={104} x2={318} y2={232} stroke={MUTED} strokeWidth={1.2} />

        <T x={245} y={128} size={16} fill={secondary} weight={700}>chunk</T>
        <T x={245} y={154} mono size={14}>AIMessageChunk</T>
        <T x={245} y={184} mono size={15} fill={muted}>text</T>

        <T x={391} y={128} size={16} fill={secondary} weight={700}>metadata</T>
        <T x={391} y={154} mono size={14}>langgraph_node</T>
        <T x={391} y={184} mono size={15} fill={nodeOn ? accent : muted} weight={nodeOn ? 700 : undefined}>model_request</T>
        <T x={391} y={208} mono size={15} fill={nodeOn ? accent : muted} weight={nodeOn ? 700 : undefined}>tools</T>
        <T x={318} y={246} size={15} fill={muted}>ป้ายบอกว่าก้อนมาจากไหน</T>
      </Svg>
    );
  }

  if (step === 'mixed' || step === 'limit') {
    if (step === 'limit') {
      return (
        <Svg w={480} h={300} label="ในสตรีมทุกก้อนหน้าตาเหมือนกัน ต้องอ่าน metadata จึงรู้ว่ามาจากไหน">
          <SketchRect seedKey="as/lim/frame" x={12} y={24} w={456} h={252} rounded stroke={INK} strokeWidth={1.8} />
          <T x={240} y={46} size={17} weight={700}>ในสตรีม</T>
          <ChunkCard x={24} y={64} w={144} h={92} tag="?" line="ข้อความ" tone={MUTED} tagTone={MUTED} lineTone={muted} />
          <ChunkCard x={172} y={64} w={144} h={92} tag="?" line="{…}" tone={MUTED} tagTone={MUTED} lineTone={muted} />
          <ChunkCard x={320} y={64} w={144} h={92} tag="?" line="ข้อความ" tone={MUTED} tagTone={MUTED} lineTone={muted} />
          <SketchLine seedKey="as/lim/belt" x1={28} y1={178} x2={452} y2={178} stroke={MUTED} strokeWidth={2} />
          <SketchRect seedKey="as/lim/tag" x={150} y={198} w={180} h={34} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <T x={240} y={215} mono size={15} weight={700}>metadata</T>
          <SketchArrow seedKey="as/lim/a" x1={240} y1={186} x2={240} y2={196} stroke={accent} strokeWidth={2} />
          <T x={240} y={258} size={16}>ป้ายเดียวที่บอกว่ามาจากไหน</T>
        </Svg>
      );
    }

    const textOn = highlight === 'text';
    const nodeOn = highlight === 'node';
    return (
      <Svg w={480} h={300} label="สาย messages มีสามก้อน: คำของโมเดล ผลของ tool และคำของโมเดลอีกก้อน">
        <SketchRect seedKey="as/mix/frame" x={12} y={30} w={456} h={242} rounded stroke={INK} strokeWidth={1.6} />
        <T x={240} y={52} size={17} weight={700}>สาย messages</T>
        <ChunkCard
          x={24}
          y={72}
          w={144}
          h={96}
          tag="model_request"
          line="ข้อความ"
          line2="เรื่องตลก…"
          tone={nodeOn ? accent : INK}
          tagTone={nodeOn ? accent : secondary}
          lineTone={textOn ? accent : INK}
        />
        <ChunkCard
          x={172}
          y={72}
          w={144}
          h={96}
          tag="tools"
          line="{…}"
          line2="ผลของ tool"
          tone={danger ? dangerC : nodeOn ? accent : INK}
          tagTone={danger ? dangerC : nodeOn ? accent : secondary}
          lineTone={danger ? dangerC : INK}
        />
        <ChunkCard
          x={320}
          y={72}
          w={144}
          h={96}
          tag="model_request"
          line="ข้อความ"
          line2="12 × 12 = 144"
          tone={nodeOn ? accent : INK}
          tagTone={nodeOn ? accent : secondary}
          lineTone={textOn ? accent : INK}
        />
        <SketchLine seedKey="as/mix/belt" x1={28} y1={190} x2={452} y2={190} stroke={MUTED} strokeWidth={2} />
        <T x={240} y={222} size={16} fill={muted}>ป้ายชื่อ = metadata.langgraph_node</T>
        <T x={240} y={250} size={16} fill={danger ? dangerC : muted}>{danger ? 'ก้อน tools มี text — ถ้าไม่กรองก็ปน' : ''}</T>
      </Svg>
    );
  }

  if (step === 'toolcall') {
    const tone = danger ? dangerC : INK;
    return (
      <Svg w={480} h={300} label="ก้อนที่ขอ tool ไม่มี text แต่มีชื่อ calculate และ args ที่มาทีละท่อน">
        <T x={240} y={24} size={17} weight={700} fill={danger ? dangerC : INK}>ก้อนขอ tool</T>
        <SketchRect seedKey="as/tool/frame" x={64} y={40} w={352} h={240} rounded stroke={tone} strokeWidth={2.4} />
        <T x={240} y={74} mono size={17} weight={700} fill={danger ? dangerC : INK}>text: ""</T>
        <T x={240} y={102} size={16} fill={muted}>ก้อนนี้ไม่มีข้อความ</T>
        <SketchRect seedKey="as/tool/name" x={140} y={122} w={200} h={44} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
        <T x={240} y={144} size={17} weight={700}>calculate</T>
        <T x={240} y={190} size={16} fill={muted}>args มาทีละท่อน</T>
        <T x={240} y={222} mono size={16} fill={danger ? dangerC : INK}>{'{"a": 12, "b": 12, …}'}</T>
        <T x={240} y={250} size={16} fill={danger ? dangerC : muted}>{danger ? 'args ยังไม่ครบทั้งก้อน' : 'รวมท่อนเอง หรืออ่านจาก updates'}</T>
      </Svg>
    );
  }

  if (step === 'updates') {
    const keyOn = highlight === 'key';
    const stateOn = highlight === 'state';
    const rows = [
      { n: '1', node: 'model_request', message: 'AIMessage (ขอ tool)' },
      { n: '2', node: 'tools', message: 'ToolMessage (ผล tool)' },
      { n: '3', node: 'model_request', message: 'AIMessage (คำตอบ)' },
    ];
    return (
      <Svg w={480} h={300} label="updates ให้หนึ่งก้อนต่อหนึ่งขั้น แต่ละก้อนมีชื่อ node และข้อความที่เพิ่ม">
        <SketchRect seedKey="as/upd/frame" x={48} y={18} w={384} h={272} rounded stroke={danger ? dangerC : INK} strokeWidth={danger ? 2.6 : 1.8} />
        <T x={68} y={44} anchor="start" size={17} weight={700}>updates</T>
        {rows.map((row, index) => {
          const y = 66 + index * 58;
          return (
            <g key={row.n}>
              <SketchRect seedKey={`as/upd/row/${index}`} x={66} y={y} w={348} h={46} rounded stroke={keyOn || stateOn ? accent : MUTED} strokeWidth={keyOn || stateOn ? 2 : 1.2} />
              <T x={82} y={y + 23} anchor="start" mono size={15} fill={secondary} weight={700}>{row.n}</T>
              <T x={104} y={y + 15} anchor="start" mono size={15} weight={700} fill={keyOn ? accent : INK}>{row.node}</T>
              <T x={104} y={y + 34} anchor="start" size={14} fill={stateOn ? accent : muted}>{row.message}</T>
              <T x={398} y={y + 23} anchor="end" size={18} fill={success} weight={700}>✓</T>
            </g>
          );
        })}
        <T x={240} y={248} mono size={14} fill={muted}>Object.keys(update)</T>
        {danger ? <T x={240} y={272} mono size={14} fill={dangerC} weight={700}>chunk.text = undefined</T> : null}
      </Svg>
    );
  }

  // invoke / stream: the pass from the agent frame to our code.
  const open = step === 'stream';
  const frame = open ? accent : INK;
  return (
    <Svg w={480} h={300} label="agent ทำงานในกรอบของมัน แล้วส่งก้อนออกมาที่โค้ดของเรา">
      <SketchRect seedKey="as/floor/code" x={16} y={110} w={100} h={80} rounded stroke={INK} strokeWidth={1.6} />
      <T x={66} y={136} size={17} weight={600}>โค้ดเรา</T>
      <T x={66} y={166} mono size={15}>for await</T>

      <SketchRect seedKey="as/floor/frame" x={176} y={32} w={288} h={200} rounded stroke={frame} strokeWidth={open ? 2.8 : 1.6} dashed={!open} />
      <T x={320} y={54} size={17} weight={700} fill={open ? accent : INK}>agent</T>

      <SketchRect seedKey="as/floor/kitchen" x={196} y={68} w={116} h={56} rounded stroke={INK} strokeWidth={1.4} />
      <T x={254} y={88} size={16} weight={600}>ครัว</T>
      <T x={254} y={110} mono size={14} fill={muted}>model</T>

      <SketchRect seedKey="as/floor/tools" x={332} y={68} w={116} h={56} rounded stroke={INK} strokeWidth={1.4} />
      <T x={390} y={88} size={16} weight={600}>ห้องเก็บของ</T>
      <T x={390} y={110} mono size={14} fill={muted}>tools</T>

      <SketchArrow seedKey="as/floor/a1" x1={312} y1={86} x2={328} y2={86} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="as/floor/a2" x1={328} y1={106} x2={312} y2={106} stroke={INK} strokeWidth={1.6} dashed />

      {open ? (
        <>
          <SketchArrow seedKey="as/floor/out" x1={176} y1={150} x2={120} y2={150} stroke={accent} strokeWidth={2.6} />
          {[0, 1, 2].map((i) => (
            <SketchRect key={i} seedKey={`as/floor/chunk/${i}`} x={186 + i * 34} y={132} w={26} h={36} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
          ))}
          <T x={232} y={198} size={16} fill={accent} weight={600}>ทีละก้อน</T>
        </>
      ) : (
        <>
          <SketchLine seedKey="as/floor/wait" x1={176} y1={150} x2={136} y2={150} stroke={muted} strokeWidth={1.6} dashed />
          <SketchRect seedKey="as/floor/hatch" x={128} y={128} w={12} h={44} rounded stroke={muted} strokeWidth={1.8} fill={muted} />
          <T x={70} y={226} size={16} fill={muted}>รอจบทั้งลูป</T>
        </>
      )}
    </Svg>
  );
}
