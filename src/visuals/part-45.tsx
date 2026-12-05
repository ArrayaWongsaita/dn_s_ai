// Part 45's drawing: the approval station paused with an answer form attached to the interrupt,
// and the return value checked by zod before the station continues.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 16 × 1.16 reads at about 13.9 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type InterruptStep = 'raw' | 'form' | 'check' | 'bad';
export type InterruptMark = 'wrong' | 'opt' | 'checker' | 'default';

export function InterruptForm({ step, highlight }: { step: InterruptStep; highlight?: InterruptMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const primary = roleColour('primary');

  const form = step === 'form' || step === 'check';
  const bad = step === 'bad';
  const wrong = highlight === 'wrong' || bad;
  const opt = highlight === 'opt';
  const checker = step === 'check' || step === 'bad';
  const gateColour = bad ? danger : highlight === 'checker' || (step === 'check' && !highlight) ? accent : INK;

  return (
    <Svg label="สถานี approval หยุดรอ ใบคำถามและใบตอบกลับถูกตรวจด้วย zod">
      {/* the station, still paused */}
      <SketchRect seedKey="if/station" x={16} y={20} w={136} h={124} rounded stroke={INK} strokeWidth={2} />
      <T x={84} y={48} size={18} weight={700}>approval</T>
      <T x={84} y={74} size={15} fill={MUTED}>สถานี</T>
      <SketchRect seedKey="if/pause1" x={70} y={94} w={5} h={16} stroke={INK} strokeWidth={1} fill={INK} fillStyle="solid" />
      <SketchRect seedKey="if/pause2" x={83} y={94} w={5} h={16} stroke={INK} strokeWidth={1} fill={INK} fillStyle="solid" />
      <T x={84} y={126} size={14} fill={MUTED}>หยุดรอ</T>

      {/* outbound question */}
      <SketchArrow seedKey="if/out" x1={152} y1={54} x2={248} y2={54} stroke={INK} strokeWidth={1.8} />
      <T x={200} y={38} size={14}>ใบคำถาม</T>

      {/* the caller's side: the interrupt card and the answer card */}
      <SketchRect seedKey="if/caller" x={248} y={16} w={216} h={156} rounded stroke={INK} strokeWidth={1.8} />
      <T x={264} y={34} size={16} weight={700} anchor="start">ผู้เรียก</T>
      <T x={264} y={56} size={14} mono fill={MUTED} anchor="start">__interrupt__</T>
      <T x={264} y={76} size={15} anchor="start">ถาม: อนุมัติหรือไม่?</T>

      {form ? (
        <>
          <SketchRect
            seedKey="if/form"
            x={258}
            y={94}
            w={196}
            h={72}
            rounded
            stroke={opt ? accent : INK}
            strokeWidth={opt ? 2.6 : 1.4}
            fill={opt ? accent : undefined}
            fillOpacity={opt ? 0.07 : undefined}
          />
          <T x={268} y={112} size={14} mono weight={700} anchor="start" fill={opt ? accent : INK}>responseSchema</T>
          <T x={268} y={132} size={14} mono anchor="start">approved</T>
          <T x={442} y={132} size={14} mono anchor="end">boolean</T>
          {highlight === 'default' ? (
            <SketchRect seedKey="if/noteRow" x={262} y={142} w={182} h={20} rounded stroke={accent} strokeWidth={1.4} fill={accent} fillOpacity={0.1} />
          ) : null}
          <T x={268} y={152} size={14} mono anchor="start" fill={highlight === 'default' ? accent : INK}>note</T>
          <T x={442} y={152} size={14} mono anchor="end" fill={highlight === 'default' ? accent : INK}>string = ""</T>
        </>
      ) : (
        <SketchRect
          seedKey="if/answer"
          x={258}
          y={94}
          w={196}
          h={72}
          rounded
          stroke={wrong ? danger : INK}
          strokeWidth={wrong ? 2.4 : 1.4}
          fill={wrong ? danger : undefined}
          fillOpacity={wrong ? 0.07 : undefined}
        />
      )}

      {step === 'raw' ? (
        <>
          <T x={268} y={118} size={14} anchor="start" fill={MUTED}>คำตอบ:</T>
          <T x={268} y={142} size={15} mono anchor="start" fill={highlight === 'wrong' ? danger : INK}>{highlight === 'wrong' ? '{ accepted: true }' : 'true'}</T>
        </>
      ) : bad ? (
        <>
          <T x={268} y={120} size={17} mono weight={700} anchor="start" fill={danger}>true</T>
          <T x={268} y={146} size={14} anchor="start" fill={danger}>ไม่ใช่ object</T>
        </>
      ) : null}

      {/* the return value, through zod when a response schema is attached */}
      {checker ? (
        <>
          <SketchArrow seedKey="if/back-in" x1={248} y1={140} x2={242} y2={140} stroke={bad ? danger : INK} strokeWidth={1.8} />
          <SketchRect seedKey="if/gate" x={176} y={112} w={64} h={56} rounded stroke={gateColour} strokeWidth={gateColour === INK ? 1.8 : 2.6} fill={gateColour} fillOpacity={bad || gateColour === accent ? 0.08 : undefined} />
          <T x={208} y={132} size={15} weight={700} mono fill={gateColour}>zod</T>
          <T x={208} y={154} size={14} fill={gateColour}>ตรวจ</T>
          {bad ? (
            <>
              <SketchLine seedKey="if/x1" x1={160} y1={132} x2={170} y2={148} stroke={danger} strokeWidth={2} />
              <SketchLine seedKey="if/x2" x1={170} y1={132} x2={160} y2={148} stroke={danger} strokeWidth={2} />
            </>
          ) : (
            <SketchArrow seedKey="if/back-out" x1={174} y1={140} x2={152} y2={140} stroke={INK} strokeWidth={1.8} />
          )}
        </>
      ) : (
        <SketchArrow seedKey="if/back" x1={248} y1={140} x2={152} y2={140} stroke={INK} strokeWidth={1.8} />
      )}
      <T x={200} y={100} size={14}>ใบตอบกลับ</T>

      {/* the drawer keeps the paused state */}
      <SketchRect seedKey="if/drawer" x={16} y={196} w={220} h={116} rounded stroke={INK} strokeWidth={1.8} />
      <T x={28} y={216} size={16} weight={700} anchor="start">ลิ้นชัก</T>
      <T x={224} y={216} size={14} fill={MUTED} anchor="end">state ที่หยุด</T>
      <SketchRect seedKey="if/state" x={28} y={238} w={196} h={62} rounded stroke={MUTED} strokeWidth={1.1} fill={primary} fillOpacity={0.08} />
      <T x={38} y={258} size={14} mono anchor="start">interrupt-schema-1</T>
      <T x={38} y={284} size={14} mono anchor="start">approved: false</T>

      {/* what the state becomes after a valid resume */}
      <SketchRect seedKey="if/result" x={244} y={196} w={220} h={116} rounded stroke={bad ? danger : step === 'check' ? success : INK} strokeWidth={bad || step === 'check' ? 2.2 : 1.8} />
      <T x={256} y={216} size={16} weight={700} anchor="start">หลัง resume</T>
      {step === 'raw' ? (
        <>
          <T x={256} y={252} size={15} fill={MUTED} anchor="start">ยังไม่ตรวจ</T>
          <T x={256} y={278} size={14} fill={MUTED} anchor="start">ค่า = ค่าที่ส่ง</T>
        </>
      ) : step === 'form' ? (
        <>
          <T x={256} y={252} size={15} fill={MUTED} anchor="start">ยังไม่ resume</T>
          <T x={256} y={278} size={14} fill={MUTED} anchor="start">รอคำตอบที่ตรง schema</T>
        </>
      ) : step === 'check' ? (
        <>
          <T x={256} y={250} size={15} mono anchor="start" fill={success}>approved: true</T>
          <T x={256} y={278} size={15} mono anchor="start" fill={highlight === 'default' ? accent : INK}>note: ''</T>
        </>
      ) : (
        <>
          <T x={256} y={250} size={16} weight={700} fill={danger} anchor="start">ZodError</T>
          <T x={256} y={274} size={14} fill={danger} anchor="start">expected object,</T>
          <T x={256} y={294} size={14} fill={danger} anchor="start">received boolean</T>
        </>
      )}
    </Svg>
  );
}

/** The four pieces of the response schema, as a vertical map for the parts intro. */
export function PartsMap({ steps }: { steps: string[] }) {
  const accent = roleColour('accent');
  return (
    <Svg label="สี่ชิ้นของ responseSchema: ตัวเลือก สำเนา ตรวจ และ default">
      {steps.map((step, index) => {
        const y = 18 + index * 68;
        return (
          <g key={step}>
            <SketchRect seedKey={`if/part/${index}`} x={36} y={y} w={408} h={48} rounded stroke={index === 0 ? accent : INK} strokeWidth={index === 0 ? 2.4 : 1.7} fill={index === 0 ? accent : undefined} fillOpacity={index === 0 ? 0.07 : undefined} />
            <T x={240} y={y + 24} size={16} weight={index === 0 ? 700 : undefined}>{step}</T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`if/part-arrow/${index}`} x1={240} y1={y + 48} x2={240} y2={y + 66} stroke={MUTED} strokeWidth={1.5} head={7} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
