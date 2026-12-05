// Part 1's own drawings: the restaurant (a request and its response), the .env note, and the nested response.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const FS = 18;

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

/** A box with one centred label. */
function Box(props: { seed: string; x: number; y: number; w: number; h: number; label: ReactNode; tone?: Tone; mono?: boolean; dashed?: boolean; size?: number }) {
  const { seed, x, y, w, h, label, tone = 'plain', mono, dashed, size } = props;
  return (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={strokeOf(tone)} strokeWidth={widthOf(tone)} fill={fillOf(tone)} dashed={dashed || tone === 'ghost'} />
      <T x={x + w / 2} y={y + h / 2} mono={mono} size={size} fill={tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK} weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined}>
        {label}
      </T>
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
// Restaurant: our code orders from the kitchen (the LLM). It grows: web → scene → full.

export type RestaurantPart = 'url' | 'model' | 'messages' | 'card' | 'wait' | 'slip';

export function Restaurant({
  step,
  highlight,
  wrong = false,
  numbers = false,
}: {
  step: 'web' | 'scene' | 'full' | 'forget';
  highlight?: RestaurantPart;
  wrong?: boolean;
  numbers?: boolean;
}) {
  const tone = (part: RestaurantPart): Tone => (highlight === part ? (wrong ? 'wrong' : 'lit') : 'plain');
  const full = step === 'full';
  const web = step === 'web';
  const plate = !wrong ? 'จาน' : highlight === 'card' ? '401' : highlight === 'model' ? '400' : highlight === 'wait' ? 'Promise' : 'จาน';
  return (
    <Svg w={480} h={330} label="ร้านอาหาร: โค้ดของเราส่งใบสั่งไปที่ครัว (LLM) แล้วได้จานกลับมา">
      {/* the customer and the kitchen */}
      <Box seed="r/customer" x={14} y={122} w={138} h={66} label={web ? 'คุณ (หน้าเว็บ)' : 'โค้ดของเรา'} />
      <Box seed="r/kitchen" x={328} y={122} w={138} h={66} label={web ? 'AI' : 'ครัว (LLM)'} />

      {/* the order goes right, the plate comes back */}
      <SketchArrow seedKey="r/go" x1={156} y1={140} x2={324} y2={140} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="r/back" x1={324} y1={172} x2={156} y2={172} stroke={INK} strokeWidth={1.8} />

      {web ? (
        <>
          <T x={240} y={118}>คำถาม</T>
          <T x={240} y={196}>คำตอบ</T>
        </>
      ) : null}

      {step === 'scene' ? (
        <>
          <T x={240} y={118}>ใบสั่ง (request)</T>
          <T x={240} y={196}>จาน (response)</T>
          <Box seed="r/q-url" x={328} y={40} w={138} h={50} label="ที่อยู่ ?" tone="ghost" />
          <Box seed="r/q-card" x={176} y={40} w={128} h={50} label="บัตร ?" tone="ghost" />
          <Box seed="r/q-chef" x={328} y={232} w={138} h={50} label="เชฟ ?" tone="ghost" />
        </>
      ) : null}

      {full ? (
        <>
          {/* the address on the kitchen */}
          <Box seed="r/url" x={318} y={60} w={150} h={44} label="ที่อยู่ (URL)" size={17} tone={tone('url')} />
          <SketchLine seedKey="r/url-pin" x1={397} y1={104} x2={397} y2={122} stroke={INK} />
          {/* the order slip: model and messages */}
          <g>
            <SketchRect seedKey="r/slip" x={146} y={14} w={150} h={110} rounded stroke={strokeOf(tone('slip'))} strokeWidth={widthOf(tone('slip'))} fill={fillOf(tone('slip'))} />
            <T x={221} y={32} size={17} fill={MUTED}>
              ใบสั่ง (body)
            </T>
          </g>
          <Box seed="r/model" x={158} y={50} w={126} h={30} label={wrong && highlight === 'model' ? 'ชื่อผิด' : 'model'} mono size={17} tone={tone('model')} />
          <Box seed="r/messages" x={158} y={86} w={126} h={30} label="messages" mono size={17} tone={tone('messages')} />
          {/* the member card, under the order */}
          <Box seed="r/card" x={166} y={196} w={110} h={40} label={wrong && highlight === 'card' ? 'ไม่มีบัตร' : 'บัตร (key)'} size={17} tone={tone('card')} dashed={wrong && highlight === 'card'} />
          <SketchLine seedKey="r/card-pin" x1={221} y1={196} x2={221} y2={142} stroke={MUTED} dashed />
          {/* the plate on its way back, and our code waiting */}
          <SketchEllipse seedKey="r/plate" cx={397} cy={268} w={130} h={48} stroke={wrong ? roleColour('danger') : INK} strokeWidth={wrong ? 2.6 : 1.6} fill={wrong ? roleColour('danger') : undefined} />
          <T x={397} y={268} size={17} fill={wrong ? roleColour('danger') : INK} weight={wrong ? 600 : undefined} mono={wrong && highlight !== 'wait'}>
            {plate}
          </T>
          <SketchLine seedKey="r/plate-pin" x1={397} y1={244} x2={397} y2={188} stroke={MUTED} dashed />
          <Box seed="r/wait" x={22} y={244} w={122} h={44} label={wrong && highlight === 'wait' ? 'ไม่รอ' : 'รอ (await)'} size={17} tone={tone('wait')} />
          <SketchLine seedKey="r/wait-pin" x1={83} y1={244} x2={83} y2={188} stroke={MUTED} dashed />
          {numbers ? (
            <>
              <Badge seed="r/n1" x={318} y={60} n={1} />
              <Badge seed="r/n2" x={144} y={64} n={2} />
              <Badge seed="r/n3" x={144} y={100} n={3} />
              <Badge seed="r/n4" x={282} y={216} n={4} />
              <Badge seed="r/n5" x={150} y={266} n={5} />
            </>
          ) : null}
        </>
      ) : null}

      {step === 'forget' ? (
        <>
          <Box seed="r/order1" x={170} y={30} w={140} h={40} label="สั่งครั้งที่ 1" size={17} />
          <Box seed="r/order2" x={170} y={76} w={140} h={40} label="สั่งครั้งที่ 2" size={17} tone="lit" />
          <T x={240} y={196}>จาน</T>
          <Box seed="r/forget" x={290} y={232} w={178} h={50} label="จำครั้งก่อนไม่ได้" size={17} tone="wrong" />
          <SketchLine seedKey="r/forget-pin" x1={397} y1={232} x2={397} y2={190} stroke={roleColour('danger')} dashed />
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// EnvNote: the .env file and where its three lines go.

export type EnvKey = 'API_KEY' | 'BASE_URL' | 'LLM_MODEL';
const KEYS: { key: EnvKey; meaning: string }[] = [
  { key: 'API_KEY', meaning: 'บัตรสมาชิก' },
  { key: 'BASE_URL', meaning: 'ที่อยู่ร้าน' },
  { key: 'LLM_MODEL', meaning: 'เลือกเชฟ' },
];

export function EnvNote({
  step,
  highlight,
  numbers = false,
  missing = false,
}: {
  step: 'keys' | 'read' | 'config' | 'git';
  highlight?: EnvKey;
  numbers?: boolean;
  missing?: boolean;
}) {
  const lineY = (index: number) => 70 + index * 52;
  return (
    <Svg w={480} h={300} label="ไฟล์ .env มีสามบรรทัด: API_KEY, BASE_URL, LLM_MODEL">
      {/* the file */}
      <SketchRect seedKey="e/file" x={14} y={14} w={206} h={226} rounded stroke={INK} strokeWidth={1.8} />
      <T x={30} y={38} anchor="start" weight={700} mono>
        .env
      </T>
      {KEYS.map(({ key }, index) => {
        const isMissing = missing && key === 'API_KEY';
        const lit: Tone = isMissing ? 'wrong' : highlight === key ? 'lit' : 'plain';
        return (
          <Box key={key} seed={`e/line/${key}`} x={26} y={lineY(index)} w={182} h={40} label={isMissing ? 'API_KEY=' : `${key}=…`} mono size={17} tone={lit} dashed={isMissing} />
        );
      })}
      {numbers ? KEYS.map(({ key }, index) => <Badge key={key} seed={`e/n/${key}`} x={22} y={lineY(index) + 2} n={index + 1} />) : null}

      {step === 'keys'
        ? KEYS.map(({ key, meaning }, index) => (
            <g key={key}>
              <SketchArrow seedKey={`e/to/${key}`} x1={214} y1={lineY(index) + 20} x2={300} y2={lineY(index) + 20} stroke={highlight === key ? roleColour('accent') : MUTED} strokeWidth={highlight === key ? 2.4 : 1.6} />
              <Box seed={`e/meaning/${key}`} x={306} y={lineY(index)} w={160} h={40} label={meaning} size={17} tone={highlight === key ? 'lit' : 'plain'} />
            </g>
          ))
        : null}

      {step === 'read' ? (
        <>
          <SketchArrow seedKey="e/read" x1={214} y1={lineY(0) + 20} x2={318} y2={130} stroke={roleColour('accent')} strokeWidth={2.4} />
          <Box seed="e/code" x={322} y={100} w={144} h={60} label="โค้ด" />
          <T x={394} y={186} size={17} mono fill={roleColour('accent')}>
            env.API_KEY
          </T>
          <T x={394} y={260} size={17} fill={MUTED}>
            ไม่มี key ในโค้ด
          </T>
        </>
      ) : null}

      {step === 'config' ? (
        <>
          <SketchArrow seedKey="e/c0" x1={224} y1={60} x2={300} y2={50} stroke={INK} strokeWidth={1.8} />
          <Box seed="e/dotenv" x={304} y={24} w={162} h={50} label="dotenv โหลด" size={17} />
          <SketchArrow seedKey="e/c1" x1={385} y1={78} x2={385} y2={108} stroke={INK} strokeWidth={1.8} />
          <Box seed="e/zod" x={304} y={112} w={162} h={50} label={missing ? 'zod: ขาด API_KEY' : 'zod ตรวจครบ'} size={17} tone={missing ? 'wrong' : 'plain'} />
          <SketchArrow seedKey="e/c2" x1={385} y1={166} x2={385} y2={196} stroke={missing ? MUTED : INK} strokeWidth={1.8} dashed={missing} />
          <Box seed="e/env" x={304} y={200} w={162} h={50} label={missing ? 'หยุด' : 'env'} mono={!missing} tone={missing ? 'wrong' : 'lit'} />
        </>
      ) : null}

      {step === 'git' ? (
        <>
          <SketchArrow seedKey="e/push" x1={224} y1={128} x2={362} y2={128} stroke={roleColour('danger')} strokeWidth={2.4} dashed />
          <SketchRect seedKey="e/wall" x={276} y={60} w={22} h={150} stroke={INK} fill={MUTED} fillStyle="hachure" />
          <T x={287} y={232} size={17} mono>
            .gitignore
          </T>
          <Box seed="e/github" x={366} y={100} w={100} h={56} label="GitHub" />
          <SketchLine seedKey="e/x1" x1={372} y1={104} x2={460} y2={152} stroke={roleColour('danger')} strokeWidth={2.6} />
          <SketchLine seedKey="e/x2" x1={460} y1={104} x2={372} y2={152} stroke={roleColour('danger')} strokeWidth={2.6} />
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Unwrap: the response is boxes inside boxes; the answer is the innermost one.

export type Layer = 'response' | 'data' | 'choices' | 'first' | 'message' | 'content';
const LAYERS: { id: Layer; label: string }[] = [
  { id: 'response', label: 'response' },
  { id: 'data', label: '.data' },
  { id: 'choices', label: '.choices  [ ]' },
  { id: 'first', label: '[0]' },
  { id: 'message', label: '.message' },
  { id: 'content', label: '.content' },
];

export function Unwrap({ highlight, path = false, numbers = false, wrong = false }: { highlight?: Layer; path?: boolean; numbers?: boolean; wrong?: boolean }) {
  const W = 480;
  const H = 440;
  const inset = 26;
  const band = 34;
  return (
    <Svg w={W} h={H} label="response ซ้อนกันหกชั้น: response, data, choices, [0], message, content">
      {LAYERS.map(({ id, label }, index) => {
        const x = 14 + index * inset;
        const y = 14 + index * band;
        const w = W - 2 * x;
        const h = H - 2 * y;
        const skipped = wrong && id === 'first';
        const lit = path || highlight === id || (highlight === 'choices' && id === 'first' && !wrong);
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
              fill={innermost && (path || highlight === 'content') ? roleColour('accent') : undefined}
            />
            <T x={x + 12} y={y + 20} anchor="start" mono weight={lit || skipped ? 700 : undefined} fill={skipped ? roleColour('danger') : lit ? roleColour('accent') : INK}>
              {skipped ? '[0]  ← ข้ามไป' : label}
            </T>
            {innermost ? (
              <T x={W / 2} y={y + 50} size={17}>
                ข้อความคำตอบ
              </T>
            ) : null}
          </g>
        );
      })}
      <T x={W - 26} y={34} anchor="end" size={17} fill={highlight === 'data' ? roleColour('accent') : MUTED} mono>
        status · headers
      </T>
      {numbers ? (
        <>
          <Badge seed="u/n1" x={W - 54} y={68} n={1} />
          <Badge seed="u/n2" x={W - 106} y={136} n={2} />
          <Badge seed="u/n3" x={W - 158} y={204} n={3} />
        </>
      ) : null}
    </Svg>
  );
}
