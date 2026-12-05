// Part 8's own drawings: the LangChain waiter (config), the message handoff (Pass) and the AIMessage tray.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Badge({ seed, x, y, n }: { seed: string; x: number; y: number; n: number }) {
  return (
    <g>
      <SketchEllipse seedKey={seed} cx={x} cy={y} w={26} h={26} stroke={roleColour('primary')} strokeWidth={2} fill={roleColour('primary')} fillStyle="solid" fillOpacity={1} />
      <T x={x} y={y} size={18} fill="#ffffff" weight={700}>
        {n}
      </T>
    </g>
  );
}

function Box({ seed, x, y, w, h, label, tone = 'plain', mono = false, dashed = false, size = 17 }: { seed: string; x: number; y: number; w: number; h: number; label: ReactNode; tone?: 'plain' | 'lit' | 'wrong' | 'ghost'; mono?: boolean; dashed?: boolean; size?: number }) {
  const stroke = tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK;
  return (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={tone === 'lit' || tone === 'wrong' ? 2.8 : 1.6} fill={tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : undefined} dashed={dashed || tone === 'ghost'} />
      {typeof label === 'string' ? (
        <T x={x + w / 2} y={y + h / 2} mono={mono} size={size} fill={tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK} weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined}>
          {label}
        </T>
      ) : (
        label
      )}
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Waiter: the LangChain layer between our code and the kitchen. It grows: layer → config → both/limit.

export type WaiterStep = 'layer' | 'model' | 'both' | 'limit';
export type WaiterMark = 'waiter' | 'model' | 'key' | 'url' | 'temp';

const CONFIG_ROWS: { id: WaiterMark; label: string; y: number }[] = [
  { id: 'model', label: 'model', y: 38 },
  { id: 'key', label: 'apiKey', y: 60 },
  { id: 'url', label: 'baseURL', y: 82 },
  { id: 'temp', label: 'temperature', y: 104 },
];

export function Waiter({ step, highlight }: { step: WaiterStep; highlight?: WaiterMark }) {
  if (step === 'both') {
    const row = (y: number, withWaiter: boolean) => (
      <g>
        <Box seed={`w/b/code/${y}`} x={8} y={y} w={96} h={52} label="โค้ดเรา" size={18} />
        {withWaiter ? <Box seed="w/b/waiter" x={178} y={y - 14} w={116} h={80} label={<><T x={236} y={y + 4} size={18} weight={600}>LangChain</T><T x={236} y={y + 28} size={17} fill={MUTED}>พนักงาน</T></>} /> : null}
        <Box seed={`w/b/kitchen/${y}`} x={376} y={y} w={96} h={52} label="ครัว" size={18} />
        <SketchArrow seedKey={`w/b/a1/${y}`} x1={106} y1={y + 26} x2={withWaiter ? 174 : 372} y2={y + 26} stroke={INK} strokeWidth={1.8} dashed={!withWaiter} />
        {withWaiter ? <SketchArrow seedKey={`w/b/a2/${y}`} x1={296} y1={y + 26} x2={372} y2={y + 26} stroke={INK} strokeWidth={1.8} /> : null}
      </g>
    );
    return (
      <Svg w={480} h={330} label="ทางเดิม axios ตรงไปครัว กับทางใหม่ผ่านพนักงาน LangChain">
        {row(42, false)}
        <T x={240} y={20} size={18} fill={MUTED}>llmClient: JSON ดิบ</T>
        {row(222, true)}
        <T x={240} y={308} size={18} fill={MUTED}>LangChain: AIMessage</T>
      </Svg>
    );
  }

  const config = step === 'model';
  const limit = step === 'limit';
  return (
    <Svg w={480} h={330} label={config ? 'พนักงาน LangChain กับสมุดโน้ต config สี่บรรทัด' : 'พนักงาน LangChain รับใบสั่งจากโค้ดเราไปครัว'}>
      {/* config card */}
      {config ? (
        <>
          <SketchRect seedKey="w/card" x={110} y={4} w={260} h={112} rounded stroke={INK} strokeWidth={1.8} />
          <T x={124} y={18} anchor="start" size={18} fill={MUTED} mono>config</T>
          {CONFIG_ROWS.map((row) => {
            const lit = highlight === row.id;
            return (
              <g key={row.id}>
                {lit ? <SketchRect seedKey={`w/row/${row.id}`} x={118} y={row.y - 10} w={244} h={20} rounded stroke={roleColour('accent')} strokeWidth={2.4} fill={roleColour('accent')} /> : null}
                <T x={126} y={row.y} anchor="start" size={18} mono weight={lit ? 600 : undefined} fill={lit ? INK : INK}>
                  {row.label}
                </T>
              </g>
            );
          })}
        </>
      ) : null}

      {/* our code, waiter, kitchen */}
      <Box seed="w/code" x={8} y={128} w={96} h={64} label="โค้ดเรา" />
      <Box seed="w/waiter" x={176} y={122} w={116} h={84} label={<><T x={234} y={154} size={18} weight={highlight === 'waiter' ? 700 : 600}>LangChain</T><T x={234} y={180} size={17} fill={MUTED}>พนักงาน</T></>} tone={highlight === 'waiter' ? 'lit' : 'plain'} />
      <Box seed="w/kitchen" x={372} y={128} w={100} h={64} label="ครัว (LLM)" size={18} />

      {/* the order goes right, the answer comes back */}
      <SketchArrow seedKey="w/out" x1={106} y1={150} x2={172} y2={150} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="w/back" x1={172} y1={184} x2={106} y2={184} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="w/out2" x1={294} y1={150} x2={368} y2={150} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="w/back2" x1={368} y1={184} x2={294} y2={184} stroke={MUTED} strokeWidth={1.6} />
      {!config ? (
        <>
          <T x={139} y={104} size={18} fill={MUTED}>messages</T>
          <T x={139} y={224} size={18} fill={MUTED}>AIMessage</T>
        </>
      ) : null}

      {limit ? (
        <>
          <SketchEllipse seedKey="w/bubble" cx={240} cy={54} w={210} h={64} stroke={roleColour('danger')} strokeWidth={2} />
          <T x={240} y={54} size={18} fill={roleColour('danger')} weight={600}>จำบทสนทนาไม่ได้</T>
          <SketchLine seedKey="w/bubble-tail" x1={240} y1={86} x2={240} y2={120} stroke={roleColour('danger')} dashed />
          <T x={240} y={252} size={18} fill={MUTED}>ไม่ใช่คนทำอาหาร</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Pass: the messages stack and the invoke call. States add one piece: slip → array → call → await → wrong.

export type PassStep = 'call' | 'human' | 'stack' | 'invoke' | 'await' | 'body' | 'promise';

function Slip({ x, y, w, h, label, tone = 'plain', mono = true }: { x: number; y: number; w: number; h: number; label: ReactNode; tone?: 'plain' | 'lit' | 'ghost' | 'wrong'; mono?: boolean }) {
  const stroke = tone === 'lit' ? roleColour('accent') : tone === 'ghost' ? MUTED : tone === 'wrong' ? roleColour('danger') : INK;
  return (
    <g>
      <SketchRect seedKey={`p/slip/${x}/${y}/${label}`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={tone === 'lit' || tone === 'wrong' ? 2.6 : 1.6} fill={tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : undefined} dashed={tone === 'ghost'} />
      <T x={x + w / 2} y={y + h / 2} mono={mono} size={18} weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined} fill={tone === 'ghost' ? MUTED : INK}>
        {label}
      </T>
    </g>
  );
}

export function Pass({ step }: { step: PassStep }) {
  const wrong = step === 'body' || step === 'promise';
  return (
    <Svg w={480} h={330} label="โค้ดเราส่ง messages ให้พนักงาน LangChain แล้วรอ AIMessage กลับมา">
      {/* the base scene */}
      <Box seed="p/code" x={8} y={124} w={96} h={64} label="โค้ดเรา" />
      <Box seed="p/waiter" x={176} y={112} w={116} h={88} label={<><T x={234} y={146} size={18} weight={600}>LangChain</T><T x={234} y={172} size={17} fill={MUTED}>พนักงาน</T></>} />
      <Box seed="p/kitchen" x={372} y={124} w={100} h={64} label="ครัว (LLM)" size={18} />
      <SketchArrow seedKey="p/out" x1={106} y1={152} x2={172} y2={152} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p/out2" x1={294} y1={152} x2={368} y2={152} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p/back" x1={368} y1={184} x2={294} y2={184} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="p/back2" x1={172} y1={184} x2={106} y2={184} stroke={MUTED} strokeWidth={1.6} />
      <T x={139} y={110} size={18} fill={MUTED}>messages</T>

      {/* the slip(s) above */}
      {step === 'call' || step === 'human' ? (
        <Slip x={124} y={26} w={224} h={34} label={step === 'human' ? 'human · สวัสดี' : 'HumanMessage'} tone={step === 'human' ? 'lit' : 'plain'} />
      ) : null}
      {step === 'stack' ? (
        <>
          <Slip x={124} y={14} w={210} h={26} label="1  human" tone="lit" />
          <Slip x={124} y={44} w={210} h={26} label="2  …" tone="ghost" />
          <Slip x={124} y={74} w={210} h={26} label="3  …" tone="ghost" />
        </>
      ) : null}
      {step === 'invoke' ? (
        <>
          <Slip x={124} y={36} w={224} h={34} label="HumanMessage" tone="lit" />
          <SketchArrow seedKey="p/invoke" x1={348} y1={53} x2={294} y2={106} stroke={roleColour('accent')} strokeWidth={2.2} />
          <T x={366} y={78} size={18} fill={MUTED} mono>invoke</T>
        </>
      ) : null}
      {step === 'await' ? (
        <>
          <Slip x={124} y={26} w={224} h={34} label="HumanMessage" />
          <SketchEllipse seedKey="p/clock" cx={62} cy={260} w={54} h={54} stroke={roleColour('accent')} strokeWidth={2.2} />
          <SketchLine seedKey="p/hand1" x1={62} y1={260} x2={62} y2={244} stroke={roleColour('accent')} strokeWidth={2} />
          <SketchLine seedKey="p/hand2" x1={62} y1={260} x2={74} y2={268} stroke={roleColour('accent')} strokeWidth={2} />
          <T x={62} y={298} size={18} fill={roleColour('accent')} weight={600}>await</T>
          <T x={380} y={226} size={18} fill={MUTED}>ยังไม่มา</T>
        </>
      ) : null}
      {step === 'body' ? (
        <>
          <Box seed="p/body" x={112} y={18} w={252} h={76} label={<><T x={238} y={44} size={18} mono>{'{ model, messages }'}</T><T x={238} y={70} size={18} fill={roleColour('danger')} weight={600}>ไม่ใช่ messages array</T></>} tone="wrong" />
          <SketchLine seedKey="p/x1" x1={224} y1={112} x2={252} y2={140} stroke={roleColour('danger')} strokeWidth={3} />
          <SketchLine seedKey="p/x2" x1={252} y1={112} x2={224} y2={140} stroke={roleColour('danger')} strokeWidth={3} />
        </>
      ) : null}

      {/* the reply tray */}
      {step === 'promise' ? (
        <Box seed="p/promise" x={268} y={244} w={192} h={50} label={<><T x={364} y={260} size={18} mono>Promise</T><T x={364} y={282} size={18} mono>{'{ <pending> }'}</T></>} tone="wrong" />
      ) : step === 'body' ? (
        <Box seed="p/body-tray" x={282} y={244} w={170} h={46} label="ไม่ถึง AIMessage" tone="wrong" size={18} />
      ) : (
        <Box seed="p/tray" x={300} y={244} w={152} h={46} label="AIMessage" size={18} />
      )}
      <SketchLine seedKey="p/tray-line" x1={426} y1={188} x2={426} y2={244} stroke={MUTED} dashed={wrong} />
      <SketchArrow seedKey="p/tray-back" x1={298} y1={268} x2={108} y2={268} stroke={wrong ? roleColour('danger') : MUTED} strokeWidth={wrong ? 2.2 : 1.6} dashed={wrong} />

      {step === 'call' || step === 'human' ? (
        <SketchArrow seedKey="p/slip-to" x1={348} y1={44} x2={294} y2={108} stroke={roleColour('accent')} strokeWidth={2} />
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ReplyTray: the AIMessage as a tray with content, usage_metadata and tool_calls.

export type TrayStep = 'reply' | 'content' | 'usage' | 'tools' | 'axios' | 'usageKeys';

export function ReplyTray({ step }: { step: TrayStep }) {
  const lit = (id: 'content' | 'usage' | 'tools') => (step === id ? 'lit' as const : 'plain' as const);
  const danger = roleColour('danger');
  return (
    <Svg w={480} h={330} label="AIMessage เป็นถาดสามช่อง: content, usage_metadata, tool_calls">
      {step === 'axios' ? (
        <>
          <Box seed="r/axios" x={54} y={4} w={270} h={38} label="response.data.choices" tone="wrong" mono size={18} />
          <SketchLine seedKey="r/x1" x1={330} y1={12} x2={368} y2={50} stroke={danger} strokeWidth={3} />
          <SketchLine seedKey="r/x2" x1={368} y1={12} x2={330} y2={50} stroke={danger} strokeWidth={3} />
          <T x={404} y={30} size={18} fill={danger} weight={600}>ไม่มี</T>
        </>
      ) : null}
      {step === 'usageKeys' ? (
        <>
          <Box seed="r/oldkeys" x={248} y={4} w={220} h={44} label={<><T x={358} y={20} size={17} mono>prompt_tokens</T><T x={358} y={38} size={17} mono>completion_tokens</T></>} tone="wrong" />
        </>
      ) : null}

      <SketchRect seedKey="r/tray" x={30} y={64} w={420} h={240} rounded stroke={INK} strokeWidth={1.8} />
      <T x={44} y={84} anchor="start" size={18} mono weight={700}>AIMessage</T>

      <Box seed="r/content" x={50} y={104} w={180} h={86} label={<><T x={140} y={120} size={18} mono weight={600}>content</T><T x={140} y={158} size={18}>ข้อความตอบ</T></>} tone={lit('content')} />
      <Box seed="r/usage" x={250} y={104} w={180} h={86} label={<><T x={340} y={120} size={18} mono weight={600}>usage_metadata</T><T x={340} y={150} size={18}>input · output</T><T x={340} y={174} size={18}>total_tokens</T></>} tone={step === 'usageKeys' ? 'wrong' : lit('usage')} />
      <Box seed="r/tools" x={50} y={206} w={380} h={78} label={<><T x={240} y={222} size={18} mono weight={600}>tool_calls</T><T x={240} y={250} size={18}>[]</T><T x={240} y={272} size={18} fill={MUTED}>ยังไม่มี tool</T></>} tone={lit('tools')} />
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Stack: steps one under the other, each joined to the next by an arrow down.

export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
  const BOX = 46;
  const GAP = 22;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <Svg w={W} h={H} label={steps.join(' → ')}>
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        const on = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`st/${index}`} x={36} y={y} w={W - 72} h={BOX} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.8 : 1.6} fill={on ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} size={18} weight={on ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
