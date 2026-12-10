// Part 45's drawing: the approval station paused with an answer form attached to the interrupt,
// and the return value checked by zod before the station continues. One picture, five states.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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
  // 460 wide shrinks to about 360 px on a phone, so 16 reads at about 12.5 px.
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

export type InterruptStep = 'raw' | 'form' | 'check' | 'bad';
export type InterruptMark = 'wrong' | 'opt' | 'checker' | 'default';

const STATION = { x: 12, y: 16, w: 132, h: 128 };
const CARD = { x: 232, y: 12, w: 216, h: 176 };
const GATE = { x: 172, y: 92, w: 56, h: 56 };
const DRAWER = { x: 12, y: 200, w: 208, h: 132 };
const RESULT = { x: 232, y: 200, w: 216, h: 132 };

export function InterruptForm({ step, highlight }: { step: InterruptStep; highlight?: InterruptMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const primary = roleColour('primary');

  const wrong = step === 'raw' && highlight === 'wrong';
  const bad = step === 'bad';
  const form = step === 'form' || step === 'check';
  const check = step === 'check' || bad;
  const resumed = step === 'check' || wrong;
  const opt = highlight === 'opt' && form;
  const checker = highlight === 'checker' && step === 'check';
  const defaultNote = highlight === 'default' && step === 'check';
  const gateColour = bad ? danger : checker ? accent : INK;
  const resultStroke = bad || wrong ? danger : step === 'check' ? success : INK;
  const stationColour = bad ? danger : step === 'check' ? success : resumed ? INK : MUTED;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 344"
      role="img"
      aria-label="กราฟสถานี approval กับใบคำถาม __interrupt__ ที่มี responseSchema ให้ผู้เรียกตอบ และค่าที่ตอบกลับถูก zod ตรวจก่อนสถานีทำงานต่อ"
      fontFamily="var(--rs-font)"
    >
      {/* the station: paused, back at work, or still waiting after an error */}
      <SketchRect seedKey="if/station" {...STATION} rounded stroke={INK} strokeWidth={2} />
      <T x={78} y={42} size={18} weight={700}>approval</T>
      <T x={78} y={70} mono>interrupt()</T>
      {resumed ? null : (
        <>
          <SketchRect seedKey="if/pause1" x={69} y={86} w={5} h={16} stroke={INK} strokeWidth={1} fill={INK} fillStyle="solid" />
          <SketchRect seedKey="if/pause2" x={82} y={86} w={5} h={16} stroke={INK} strokeWidth={1} fill={INK} fillStyle="solid" />
        </>
      )}
      <T x={78} y={114} fill={stationColour}>{bad ? 'ยังค้าง' : resumed ? 'ทำงานต่อ' : 'หยุดรอ'}</T>

      {/* the question card goes out to the caller */}
      <SketchArrow seedKey="if/out" x1={144} y1={58} x2={232} y2={58} stroke={INK} strokeWidth={1.8} head={9} />
      <T x={188} y={42}>ใบคำถาม</T>

      <SketchRect seedKey="if/caller" {...CARD} rounded stroke={INK} strokeWidth={1.8} />
      <T x={246} y={36} size={18} weight={700} anchor="start">ผู้เรียก</T>
      <T x={246} y={60} mono fill={MUTED} anchor="start">__interrupt__</T>
      <T x={246} y={84} anchor="start">ถาม: อนุมัติหรือไม่?</T>

      {form ? (
        <>
          <T x={246} y={106} mono size={16} fill={opt ? accent : INK} anchor="start">responseSchema</T>
          <SketchRect
            seedKey="if/form"
            x={244}
            y={114}
            w={192}
            h={62}
            rounded
            stroke={opt ? accent : INK}
            strokeWidth={opt ? 2.4 : 1.4}
            fill={opt ? accent : undefined}
          />
          <T x={256} y={136} mono anchor="start" fill={opt ? accent : INK}>approved: boolean</T>
          {defaultNote ? (
            <SketchRect seedKey="if/noteRow" x={248} y={148} w={184} h={24} rounded stroke={accent} strokeWidth={1.2} fill={accent} />
          ) : null}
          <T x={256} y={162} mono anchor="start" fill={defaultNote ? accent : INK}>note: string = ""</T>
        </>
      ) : (
        <>
          <SketchRect
            seedKey="if/answer"
            x={244}
            y={100}
            w={192}
            h={76}
            rounded
            stroke={wrong || bad ? danger : INK}
            strokeWidth={wrong || bad ? 2.4 : 1.4}
            fill={wrong || bad ? danger : undefined}
          />
          {bad ? (
            <>
              <T x={256} y={138} mono size={18} weight={700} anchor="start" fill={danger}>true</T>
              <T x={256} y={164} anchor="start" fill={danger}>ไม่ใช่ object</T>
            </>
          ) : (
            <>
              <T x={256} y={124} fill={MUTED} anchor="start">คำตอบ</T>
              <T x={256} y={152} mono anchor="start" fill={wrong ? danger : INK}>{wrong ? '{ accepted: true }' : 'true'}</T>
            </>
          )}
        </>
      )}

      {/* the answer comes back through zod when a response schema is attached */}
      {check ? (
        <>
          <SketchArrow seedKey="if/back-in" x1={232} y1={120} x2={228} y2={120} stroke={bad ? danger : INK} strokeWidth={1.8} head={5} />
          <SketchRect
            seedKey="if/gate"
            {...GATE}
            rounded
            stroke={gateColour}
            strokeWidth={gateColour === INK ? 1.8 : 2.6}
            fill={gateColour === accent || bad ? gateColour : undefined}
          />
          <T x={200} y={108} size={16} weight={700} mono fill={gateColour}>zod</T>
          <T x={200} y={134} fill={gateColour}>ตรวจ</T>
          {bad ? (
            <>
              <SketchLine seedKey="if/x1" x1={156} y1={112} x2={168} y2={128} stroke={danger} strokeWidth={2.4} />
              <SketchLine seedKey="if/x2" x1={168} y1={112} x2={156} y2={128} stroke={danger} strokeWidth={2.4} />
            </>
          ) : (
            <SketchArrow seedKey="if/back-out" x1={172} y1={120} x2={148} y2={120} stroke={INK} strokeWidth={1.8} head={8} />
          )}
        </>
      ) : (
        <SketchArrow seedKey="if/back" x1={232} y1={120} x2={148} y2={120} stroke={INK} strokeWidth={1.8} head={9} />
      )}
      <T x={188} y={80}>ใบตอบกลับ</T>

      {/* the drawer keeps the paused state */}
      <SketchRect seedKey="if/drawer" {...DRAWER} rounded stroke={INK} strokeWidth={1.8} />
      <T x={24} y={224} size={16} weight={700} anchor="start">ลิ้นชัก · checkpointer</T>
      <SketchRect seedKey="if/state" x={22} y={238} w={188} h={80} rounded stroke={MUTED} strokeWidth={1.1} fill={primary} />
      <T x={34} y={262} mono anchor="start">interrupt-schema-1</T>
      <T x={34} y={292} mono anchor="start">approved: false</T>

      {/* what the graph has after the resume */}
      <SketchRect seedKey="if/result" {...RESULT} rounded stroke={resultStroke} strokeWidth={bad || wrong || step === 'check' ? 2.2 : 1.8} />
      <T x={246} y={224} size={16} weight={700} anchor="start" fill={bad || wrong ? danger : INK}>หลัง resume</T>
      {wrong ? (
        <>
          <T x={246} y={256} mono fill={danger} anchor="start">approved: false</T>
          <T x={246} y={286} mono fill={danger} anchor="start">note: ''</T>
        </>
      ) : step === 'raw' ? (
        <>
          <T x={246} y={256} fill={MUTED} anchor="start">ยังไม่ตรวจ</T>
          <T x={246} y={286} fill={MUTED} anchor="start">ค่า = ค่าที่ส่ง</T>
        </>
      ) : step === 'form' ? (
        <>
          <T x={246} y={256} fill={MUTED} anchor="start">ยังไม่ resume</T>
          <T x={246} y={286} fill={MUTED} anchor="start">รอคำตอบที่ตรง schema</T>
        </>
      ) : step === 'check' ? (
        <>
          {defaultNote ? (
            <SketchRect seedKey="if/noteResult" x={242} y={270} w={196} h={28} rounded stroke={accent} strokeWidth={1.2} fill={accent} />
          ) : null}
          <T x={246} y={256} mono fill={success} anchor="start">approved: true</T>
          <T x={246} y={286} mono fill={defaultNote ? accent : INK} anchor="start">note: ''</T>
        </>
      ) : (
        <>
          <T x={246} y={250} size={18} weight={700} fill={danger} anchor="start">ZodError</T>
          <T x={246} y={278} fill={danger} anchor="start">expected object,</T>
          <T x={246} y={304} fill={danger} anchor="start">received boolean</T>
        </>
      )}
    </svg>
  );
}
