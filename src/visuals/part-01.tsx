// Part 1's drawings: the kitchen (web and code), the .env file, the request packet, the pending ticket, and the response stack.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const FS = 17;

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = FS, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

type Tone = 'plain' | 'lit' | 'wrong' | 'ghost';
const strokeOf = (tone: Tone) => (tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK);
const widthOf = (tone: Tone) => (tone === 'lit' || tone === 'wrong' ? 2.8 : 1.6);
const fillOf = (tone: Tone) => (tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : undefined);
const textOf = (tone: Tone) => (tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK);

/** A box with one label, or a label and a second line under it. */
function Box(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: ReactNode;
  sub?: ReactNode;
  tone?: Tone;
  mono?: boolean;
  subMono?: boolean;
  size?: number;
  subSize?: number;
  subFill?: string;
  dashed?: boolean;
}) {
  const { seed, x, y, w, h, label, sub, tone = 'plain', mono, subMono, size, subSize, subFill, dashed } = props;
  const cy = y + h / 2;
  const mainY = sub === undefined ? cy : cy - 13;
  const subY = cy + 15;
  return (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={strokeOf(tone)} strokeWidth={widthOf(tone)} fill={fillOf(tone)} dashed={dashed || tone === 'ghost'} />
      <T x={x + w / 2} y={mainY} mono={mono} size={size} fill={textOf(tone)} weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined}>
        {label}
      </T>
      {sub !== undefined ? (
        <T x={x + w / 2} y={subY} mono={subMono} size={subSize ?? size} fill={subFill ?? textOf(tone)}>
          {sub}
        </T>
      ) : null}
    </g>
  );
}

function Badge({ seed, x, y, n }: { seed: string; x: number; y: number; n: number }) {
  return (
    <g>
      <SketchEllipse seedKey={seed} cx={x} cy={y} w={28} h={28} stroke={roleColour('primary')} strokeWidth={2} fill={roleColour('primary')} fillStyle="solid" fillOpacity={1} />
      <T x={x} y={y} size={17} fill="#ffffff" weight={700}>
        {n}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Kitchen: our code orders from the kitchen (the LLM).

export type KitchenMode = 'web' | 'api' | 'code' | 'questions';

export function Kitchen({ mode, highlight }: { mode: KitchenMode; highlight?: 'request' | 'response' }) {
  const W = 480;
  const H = 310;
  if (mode === 'api') {
    return (
      <Svg w={W} h={H} label="หน้าเว็บและโค้ดของเราเรียก API ตัวเดียวกัน แล้วครัว (LLM) ตอบกลับ">
        <Box seed="k/web" x={10} y={54} w={126} h={54} label="หน้าเว็บ" />
        <Box seed="k/code" x={10} y={166} w={126} h={54} label="โค้ดของเรา" />
        <Box seed="k/api" x={178} y={104} w={86} h={64} label="API" mono />
        <Box seed="k/llm" x={318} y={104} w={152} h={64} label="ครัว (LLM)" />
        <SketchArrow seedKey="k/api1" x1={140} y1={81} x2={172} y2={120} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="k/api2" x1={140} y1={193} x2={172} y2={152} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="k/api3" x1={268} y1={136} x2={312} y2={136} stroke={INK} strokeWidth={1.8} />
      </Svg>
    );
  }

  const code = mode !== 'web';
  const go = highlight === 'request' ? roleColour('accent') : INK;
  const back = highlight === 'response' ? roleColour('accent') : INK;
  return (
    <Svg w={W} h={H} label={code ? 'โค้ดของเราส่ง request ไปที่ครัว (LLM) แล้วได้ response กลับมา' : 'คุณถามในหน้าเว็บ แล้ว LLM ตอบกลับมา'}>
      <Box seed="k/left" x={16} y={120} w={150} h={62} label={code ? 'โค้ดของเรา' : 'คุณ (หน้าเว็บ)'} />
      <Box seed="k/right" x={314} y={120} w={150} h={62} label={code ? 'ครัว (LLM)' : 'LLM'} />
      <SketchArrow seedKey="k/go" x1={170} y1={139} x2={310} y2={139} stroke={go} strokeWidth={go === INK ? 1.8 : 2.6} />
      <SketchArrow seedKey="k/back" x1={310} y1={163} x2={170} y2={163} stroke={back} strokeWidth={back === INK ? 1.8 : 2.6} />
      <T x={240} y={112} size={17} fill={go === INK ? INK : roleColour('accent')}>
        {code ? 'request (ใบสั่ง)' : 'คำถาม'}
      </T>
      <T x={240} y={192} size={17} fill={back === INK ? INK : roleColour('accent')}>
        {code ? 'response (จาน)' : 'คำตอบ'}
      </T>

      {mode === 'questions' ? (
        <>
          <Box seed="k/q-url" x={314} y={34} w={150} h={44} label="ที่อยู่ร้าน ?" tone="ghost" />
          <Box seed="k/q-key" x={16} y={34} w={150} h={44} label="บัตร ?" tone="ghost" />
          <Box seed="k/q-model" x={314} y={230} w={150} h={44} label="เชฟ ?" tone="ghost" />
          <SketchLine seedKey="k/l1" x1={389} y1={78} x2={389} y2={118} stroke={MUTED} dashed />
          <SketchLine seedKey="k/l2" x1={91} y1={78} x2={91} y2={118} stroke={MUTED} dashed />
          <SketchLine seedKey="k/l3" x1={389} y1={230} x2={389} y2={184} stroke={MUTED} dashed />
        </>
      ) : null}
    </Svg>
  );
}

/**
 * Kept for Part 75, which reuses Part 1's opening drawing on its waiting slide.
 * New slides use Kitchen directly.
 */
export function Restaurant({ step, highlight }: { step?: 'web' | 'scene' | 'full' | 'forget'; highlight?: 'url' | 'model' | 'messages' | 'card' | 'wait' | 'slip' }) {
  if (step === 'web') return <Kitchen mode="web" />;
  if (step === 'forget') return <Forget />;
  return <Kitchen mode="code" highlight={highlight === 'wait' ? 'response' : undefined} />;
}

// ---------------------------------------------------------------------------------------------
// EnvFile: the .env file and where its three lines go.

export type EnvKey = 'API_KEY' | 'BASE_URL' | 'LLM_MODEL';
const KEYS: { key: EnvKey; meaning: string }[] = [
  { key: 'API_KEY', meaning: 'บัตรสมาชิก' },
  { key: 'BASE_URL', meaning: 'ที่อยู่ร้าน' },
  { key: 'LLM_MODEL', meaning: 'ชื่อเชฟ' },
];

export function EnvFile({
  step,
  highlight,
  numbers = false,
  missing = false,
}: {
  step: 'file' | 'values' | 'read' | 'config' | 'git';
  highlight?: EnvKey;
  numbers?: boolean;
  missing?: boolean;
}) {
  const lineY = (index: number) => 76 + index * 58;
  return (
    <Svg w={480} h={330} label="ไฟล์ .env มีสามบรรทัด: API_KEY, BASE_URL, LLM_MODEL">
      <SketchRect seedKey="e/file" x={14} y={14} w={212} h={270} rounded stroke={INK} strokeWidth={1.8} />
      <T x={30} y={42} anchor="start" weight={700} mono>
        .env
      </T>
      {KEYS.map(({ key }, index) => {
        const isMissing = missing && key === 'API_KEY';
        const tone: Tone = isMissing ? 'wrong' : highlight === key ? 'lit' : 'plain';
        return (
          <Box key={key} seed={`e/line/${key}`} x={28} y={lineY(index)} w={184} h={46} label={isMissing ? 'API_KEY=' : `${key}=…`} mono size={17} tone={tone} dashed={isMissing} />
        );
      })}
      {numbers ? KEYS.map(({ key }, index) => <Badge key={key} seed={`e/n/${key}`} x={42} y={lineY(index) + 12} n={index + 1} />) : null}

      {step === 'values'
        ? KEYS.map(({ key, meaning }, index) => (
            <g key={key}>
              <SketchArrow seedKey={`e/to/${key}`} x1={214} y1={lineY(index) + 23} x2={298} y2={lineY(index) + 23} stroke={highlight === key ? roleColour('accent') : MUTED} strokeWidth={highlight === key ? 2.6 : 1.6} />
              <Box seed={`e/meaning/${key}`} x={302} y={lineY(index)} w={164} h={46} label={meaning} tone={highlight === key ? 'lit' : 'plain'} />
            </g>
          ))
        : null}

      {step === 'read' ? (
        <>
          <SketchArrow seedKey="e/read" x1={214} y1={lineY(0) + 23} x2={314} y2={113} stroke={roleColour('accent')} strokeWidth={2.6} />
          <Box seed="e/code" x={318} y={86} w={148} h={54} label="โค้ด" />
          <T x={392} y={174} mono fill={roleColour('accent')}>
            env.API_KEY
          </T>
          <T x={392} y={236} size={17} fill={MUTED}>
            ไม่ฝัง key ในโค้ด
          </T>
        </>
      ) : null}

      {step === 'config' ? (
        <>
          <SketchArrow seedKey="e/c0" x1={226} y1={57} x2={288} y2={57} stroke={INK} strokeWidth={1.8} />
          <Box seed="e/dotenv" x={292} y={32} w={176} h={50} label="dotenv โหลด" />
          <SketchArrow seedKey="e/c1" x1={380} y1={84} x2={380} y2={110} stroke={INK} strokeWidth={1.8} />
          <Box seed="e/check" x={292} y={112} w={176} h={50} label={missing ? 'ขาด API_KEY' : 'env.config ตรวจ'} tone={missing ? 'wrong' : 'plain'} />
          <SketchArrow seedKey="e/c2" x1={380} y1={164} x2={380} y2={190} stroke={missing ? MUTED : INK} strokeWidth={1.8} dashed={missing} />
          <Box seed="e/env" x={292} y={192} w={176} h={50} label={missing ? 'หยุด' : 'env'} mono={!missing} tone={missing ? 'wrong' : 'lit'} />
        </>
      ) : null}

      {step === 'git' ? (
        <>
          <SketchArrow seedKey="e/push" x1={226} y1={140} x2={270} y2={140} stroke={roleColour('danger')} strokeWidth={2.4} dashed />
          <SketchRect seedKey="e/wall" x={274} y={50} w={20} h={180} stroke={INK} fill={MUTED} fillStyle="hachure" />
          <T x={284} y={252} mono>
            .gitignore
          </T>
          <Box seed="e/github" x={348} y={96} w={118} h={64} label="GitHub" />
          <SketchLine seedKey="e/block" x1={296} y1={140} x2={344} y2={140} stroke={MUTED} dashed />
          <SketchLine seedKey="e/x1" x1={312} y1={132} x2={330} y2={150} stroke={roleColour('danger')} strokeWidth={2.6} />
          <SketchLine seedKey="e/x2" x1={330} y1={132} x2={312} y2={150} stroke={roleColour('danger')} strokeWidth={2.6} />
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// RequestSlip: the request as one packet, with its five pieces.

export type RequestPart = 'url' | 'model' | 'messages' | 'card' | 'wait';

export function RequestSlip({ highlight, wrong = false, numbers = false }: { highlight?: RequestPart; wrong?: boolean; numbers?: boolean }) {
  const tone = (part: RequestPart): Tone => (highlight === part ? (wrong ? 'wrong' : 'lit') : 'plain');
  return (
    <Svg w={480} h={368} label="ใบสั่ง (request): url, model, messages, Authorization และ await">
      <Box seed="q/url" x={20} y={12} w={440} h={60} label="url" sub="BASE_URL + /chat/completions" mono subMono tone={tone('url')} />

      <SketchRect seedKey="q/slip" x={20} y={88} w={306} h={204} rounded stroke={INK} strokeWidth={1.8} />
      <T x={173} y={106} size={17} fill={MUTED}>
        body (ใบสั่ง)
      </T>

      <Box
        seed="q/model"
        x={36}
        y={122}
        w={274}
        h={52}
        label="model"
        sub={wrong && highlight === 'model' ? 'ชื่อที่ร้านไม่มี' : 'env.LLM_MODEL'}
        mono
        subMono
        tone={tone('model')}
        subFill={wrong && highlight === 'model' ? roleColour('danger') : undefined}
      />

      <SketchRect seedKey="q/messages" x={36} y={186} w={274} h={90} rounded stroke={strokeOf(tone('messages'))} strokeWidth={widthOf(tone('messages'))} fill={fillOf(tone('messages'))} />
      <T x={173} y={202} size={17} mono fill={textOf(tone('messages'))} weight={highlight === 'messages' ? 600 : undefined}>
        messages [ ]
      </T>
      <Box seed="q/msg1" x={52} y={214} w={242} h={46} label="{ role, content }" mono />

      <Box
        seed="q/card"
        x={20}
        y={304}
        w={222}
        h={52}
        label="Authorization"
        sub={wrong && highlight === 'card' ? 'ไม่มี header นี้' : 'Bearer env.API_KEY'}
        mono
        subMono
        tone={tone('card')}
        subFill={wrong && highlight === 'card' ? roleColour('danger') : undefined}
      />
      <Box seed="q/wait" x={258} y={304} w={202} h={52} label="await → response" tone={tone('wait')} />

      {numbers ? (
        <>
          <Badge seed="q/n1" x={36} y={28} n={1} />
          <Badge seed="q/n2" x={50} y={134} n={2} />
          <Badge seed="q/n3" x={50} y={198} n={3} />
          <Badge seed="q/n4" x={36} y={318} n={4} />
          <Badge seed="q/n5" x={446} y={306} n={5} />
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Pending: axios.post returns a queue ticket (Promise); await turns it into the plate (response).

export function Pending({ wrong = false }: { wrong?: boolean }) {
  return (
    <Svg w={480} h={300} label="axios.post คืน Promise (บัตรคิว) ต้อง await จึงได้ response (จาน)">
      <Box seed="p/call" x={8} y={112} w={122} h={64} label="axios.post" mono />
      <Box seed="p/ticket" x={156} y={96} w={132} h={96} label="Promise" sub="<pending>" mono tone={wrong ? 'wrong' : 'plain'} />
      <Box seed="p/res" x={352} y={112} w={120} h={64} label="response" sub="จาน" tone={wrong ? 'ghost' : 'lit'} dashed={wrong} />
      <SketchArrow seedKey="p/a1" x1={130} y1={144} x2={154} y2={144} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p/a2" x1={288} y1={144} x2={350} y2={144} stroke={wrong ? MUTED : roleColour('success')} strokeWidth={wrong ? 1.4 : 2.6} dashed={wrong} />
      <T x={319} y={126} size={17} fill={wrong ? MUTED : roleColour('success')}>
        await
      </T>
      {wrong ? (
        <T x={412} y={214} size={17} fill={roleColour('danger')}>
          ยังไม่ได้จาน
        </T>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ResponseStack: the response is boxes inside boxes; the answer is the innermost one.

export type Layer = 'response' | 'data' | 'choices' | 'first' | 'message' | 'content';
const LAYERS: { id: Layer; label: string }[] = [
  { id: 'response', label: 'response' },
  { id: 'data', label: '.data' },
  { id: 'choices', label: '.choices [ ]' },
  { id: 'first', label: '[0]' },
  { id: 'message', label: '.message' },
  { id: 'content', label: '.content' },
];

export function ResponseStack({ highlight, numbers = false, wrong = false }: { highlight?: Layer; numbers?: boolean; wrong?: boolean }) {
  const W = 480;
  const H = 470;
  return (
    <Svg w={W} h={H} label="response ซ้อนกันหกชั้น: response, data, choices, [0], message, content">
      {LAYERS.map(({ id, label }, index) => {
        const x = 12 + index * 27;
        const y = 12 + index * 34;
        const w = W - 2 * x;
        const h = H - 2 * y;
        const skipped = wrong && id === 'first';
        const lit = highlight === id || (highlight === 'choices' && id === 'first');
        const tone: Tone = skipped ? 'wrong' : lit ? 'lit' : 'plain';
        const innermost = id === 'content';
        return (
          <g key={id}>
            <SketchRect
              seedKey={`u/${id}`}
              x={x}
              y={y}
              w={w}
              h={h}
              rounded
              stroke={strokeOf(tone)}
              strokeWidth={widthOf(tone)}
              dashed={skipped}
              fill={innermost && lit ? roleColour('accent') : undefined}
            />
            <T x={x + 10} y={y + 22} anchor="start" mono weight={lit || skipped ? 700 : undefined} fill={skipped ? roleColour('danger') : lit ? roleColour('accent') : INK}>
              {skipped ? '[0] ← ข้ามไป' : label}
            </T>
            {innermost ? (
              <T x={W / 2} y={y + 58} size={17}>
                ข้อความคำตอบ
              </T>
            ) : null}
          </g>
        );
      })}
      <T x={W - 18} y={30} anchor="end" size={17} fill={highlight === 'data' ? roleColour('accent') : MUTED} mono>
        status · headers
      </T>
      {numbers ? (
        <>
          <Badge seed="u/n1" x={423} y={64} n={1} />
          <Badge seed="u/n2" x={396} y={98} n={2} />
          <Badge seed="u/n3" x={315} y={200} n={3} />
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Forget: each order starts fresh; the kitchen keeps no memory of the last one.

export function Forget() {
  return (
    <Svg w={480} h={300} label="สองครั้งที่สั่งแยกกัน ครัว (LLM) ไม่จำครั้งก่อน">
      <Box seed="f/one" x={10} y={54} w={142} h={46} label="ครั้งที่ 1" />
      <Box seed="f/two" x={10} y={130} w={142} h={46} label="ครั้งที่ 2" />
      <SketchRect seedKey="f/llm" x={330} y={46} w={140} h={124} rounded stroke={INK} strokeWidth={1.6} />
      <T x={400} y={70}>ครัว (LLM)</T>
      <SketchRect seedKey="f/memory" x={344} y={96} w={112} h={36} rounded stroke={roleColour('danger')} strokeWidth={2} fill={roleColour('danger')} dashed />
      <T x={400} y={114} fill={roleColour('danger')}>
        ความจำว่าง
      </T>
      <SketchArrow seedKey="f/a1" x1={152} y1={77} x2={326} y2={77} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="f/a2" x1={152} y1={153} x2={326} y2={153} stroke={INK} strokeWidth={1.8} />
      <Box seed="f/res" x={330} y={216} w={140} h={54} label="response" sub="จาน" />
      <SketchArrow seedKey="f/a3" x1={400} y1={170} x2={400} y2={214} stroke={INK} strokeWidth={1.8} />
    </Svg>
  );
}
