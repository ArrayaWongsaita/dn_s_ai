// Part 8's own drawings: our hand-written layer against LangChain's, the llm config card,
// the messages/invoke call and the AIMessage tray.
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
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

type Tone = 'plain' | 'lit' | 'wrong' | 'muted';

function Box(props: { seed: string; x: number; y: number; w: number; h: number; label?: string; children?: ReactNode; tone?: Tone; dashed?: boolean; mono?: boolean; size?: number }) {
  const { seed, x, y, w, h, label, children, tone = 'plain', dashed = false, mono = false, size = 18 } = props;
  const stroke = tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : tone === 'muted' ? MUTED : INK;
  return (
    <g>
      <SketchRect
        seedKey={seed}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={stroke}
        strokeWidth={tone === 'lit' || tone === 'wrong' ? 2.6 : 1.6}
        fill={tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : undefined}
        dashed={dashed || tone === 'muted'}
      />
      {children ??
        (label ? (
          <T x={x + w / 2} y={y + h / 2} mono={mono} size={size} weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined} fill={tone === 'wrong' ? roleColour('danger') : tone === 'muted' ? MUTED : INK}>
            {label}
          </T>
        ) : null)}
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Lanes: the same three boxes, twice. The top lane is what we wrote by hand in llmClient;
// the bottom lane is what this Part uses instead. 'ours' leaves the bottom lane as a dashed gap.

export function Lanes({ mode }: { mode: 'ours' | 'both' }) {
  const lane = (y: number, middle: string, ghost: boolean) => (
    <g>
      <Box seed={`l/${y}/left`} x={8} y={y} w={120} h={52} label="โค้ดเรา" tone={ghost ? 'muted' : 'plain'} />
      <Box seed={`l/${y}/mid`} x={172} y={y} w={128} h={52} label={middle} mono size={17} tone={ghost ? 'muted' : 'plain'} />
      <Box seed={`l/${y}/right`} x={344} y={y} w={108} h={52} label="ครัว" tone={ghost ? 'muted' : 'plain'} />
      {ghost ? null : (
        <>
          <SketchArrow seedKey={`l/${y}/out1`} x1={128} y1={y + 18} x2={168} y2={y + 18} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey={`l/${y}/out2`} x1={300} y1={y + 18} x2={340} y2={y + 18} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey={`l/${y}/back1`} x1={340} y1={y + 36} x2={304} y2={y + 36} stroke={MUTED} strokeWidth={1.6} />
          <SketchArrow seedKey={`l/${y}/back2`} x1={168} y1={y + 36} x2={132} y2={y + 36} stroke={MUTED} strokeWidth={1.6} />
        </>
      )}
    </g>
  );
  return (
    <Svg w={460} h={330} label="ทางเดิมกับทางใหม่: โค้ดเราส่งให้ llmClient หรือ llm แล้วได้ JSON ดิบหรือ AIMessage กลับมา">
      <T x={230} y={46} size={17} fill={MUTED}>
        Part 1–7 · chat()
      </T>
      {lane(62, 'llmClient', false)}
      <T x={16} y={138} size={16} fill={MUTED} anchor="start">
        ← JSON ดิบ
      </T>
      <T x={230} y={186} size={17} fill={MUTED}>
        Part 8 · llm.invoke()
      </T>
      {lane(202, 'llm', mode !== 'both')}
      <T x={16} y={278} size={16} fill={MUTED} anchor="start">
        ← AIMessage
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Config: the four values ChatOpenAI holds. One row lights up per slide of the parts phase.

export type ConfigField = 'model' | 'apiKey' | 'baseURL' | 'temperature';

const ROWS: { id: ConfigField; y: number; value: string; note: string }[] = [
  { id: 'model', y: 78, value: 'env.LLM_MODEL', note: 'เชฟ' },
  { id: 'apiKey', y: 122, value: 'env.API_KEY', note: 'บัตร' },
  { id: 'baseURL', y: 166, value: 'env.BASE_URL', note: 'ทางเข้า' },
  { id: 'temperature', y: 210, value: '0', note: 'คงที่' },
];

export function Config({ highlight }: { highlight?: ConfigField | 'all' }) {
  const whole = highlight === 'all';
  return (
    <Svg w={460} h={330} label="llm (ChatOpenAI) เก็บค่าสี่อย่าง แล้วส่งทุก request ให้ครัว">
      <SketchRect seedKey="c/card" x={16} y={14} w={428} h={220} rounded stroke={whole ? roleColour('accent') : INK} strokeWidth={whole ? 2.8 : 1.8} />
      <T x={34} y={38} size={19} weight={700} mono anchor="start">
        llm
      </T>
      <T x={76} y={38} size={16} fill={MUTED} mono anchor="start">
        ChatOpenAI
      </T>
      {ROWS.map((row) => {
        const lit = highlight === row.id;
        return (
          <g key={row.id}>
            {lit ? <SketchRect seedKey={`c/row/${row.id}`} x={24} y={row.y - 17} w={412} h={34} rounded stroke={roleColour('accent')} strokeWidth={2.4} fill={roleColour('accent')} /> : null}
            <T x={36} y={row.y} size={17} mono anchor="start" weight={lit ? 600 : undefined}>
              {row.id}
            </T>
            <T x={336} y={row.y} size={16} mono anchor="end" fill={MUTED}>
              {row.value}
            </T>
            <T x={428} y={row.y} size={16} anchor="end" fill={MUTED}>
              {row.note}
            </T>
          </g>
        );
      })}
      <SketchArrow seedKey="c/down" x1={230} y1={236} x2={230} y2={256} stroke={MUTED} strokeWidth={1.6} />
      <T x={240} y={246} size={16} fill={MUTED} anchor="start">
        ทุก request
      </T>
      <Box seed="c/kitchen" x={170} y={262} w={120} h={46} label="ครัว" />
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Call: one message goes right, one AIMessage comes back. Each step adds one thing: the message,
// the array around it, the invoke arrow, the wait, and the two ways it breaks.

export type CallStep = 'base' | 'whole' | 'message' | 'list' | 'invoke' | 'await' | 'body' | 'promise';

export function Call({ step }: { step: CallStep }) {
  const wrong = step === 'body' || step === 'promise';
  const pending = step === 'await' || step === 'promise';
  return (
    <Svg w={460} h={330} label="โค้ดเราเรียก llm.invoke ด้วย array ของ messages แล้วได้ AIMessage กลับมา">
      <Box seed="k/code" x={8} y={150} w={104} h={56} label="โค้ดเรา" size={17} />
      <Box seed="k/llm" x={176} y={140} w={110} h={76} label="llm" mono size={17} />
      <Box seed="k/kitchen" x={348} y={150} w={104} h={56} size={17}>
        <T x={400} y={170} size={18}>
          ครัว
        </T>
        <T x={400} y={192} size={16} fill={MUTED}>
          LLM
        </T>
      </Box>
      <SketchArrow seedKey="k/out1" x1={112} y1={170} x2={172} y2={170} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="k/out2" x1={286} y1={170} x2={344} y2={170} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="k/back1" x1={344} y1={196} x2={290} y2={196} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="k/back2" x1={172} y1={196} x2={116} y2={196} stroke={MUTED} strokeWidth={1.6} />

      {/* the message, above the call */}
      {step === 'body' ? (
        <>
          <Box seed="k/body" x={96} y={24} w={264} h={76} tone="wrong">
            <T x={228} y={50} size={17} mono weight={600} fill={roleColour('danger')}>
              {'{ model, messages }'}
            </T>
            <T x={228} y={78} size={16} fill={roleColour('danger')}>
              body ไม่ใช่ messages
            </T>
          </Box>
          <SketchLine seedKey="k/x1" x1={218} y1={108} x2={242} y2={132} stroke={roleColour('danger')} strokeWidth={3} />
          <SketchLine seedKey="k/x2" x1={242} y1={108} x2={218} y2={132} stroke={roleColour('danger')} strokeWidth={3} />
        </>
      ) : (
        <>
          {step === 'list' ? <SketchRect seedKey="k/array" x={98} y={26} w={260} h={68} rounded stroke={roleColour('accent')} strokeWidth={2.2} dashed /> : null}
          <Box seed="k/slip" x={120} y={38} w={216} h={44} label="HumanMessage" mono size={17} tone={step === 'message' ? 'lit' : 'plain'} />
          {step === 'message' ? (
            <T x={352} y={60} size={16} mono anchor="start" fill={MUTED}>
              role: user
            </T>
          ) : null}
          {step === 'list' ? (
            <>
              <T x={46} y={60} size={17}>
                array
              </T>
              <SketchArrow seedKey="k/array-in" x1={74} y1={60} x2={94} y2={60} stroke={INK} strokeWidth={1.8} />
            </>
          ) : null}
          {step === 'invoke' ? (
            <>
              <SketchArrow seedKey="k/invoke" x1={340} y1={76} x2={258} y2={134} stroke={roleColour('accent')} strokeWidth={2.4} />
              <T x={356} y={102} size={16} mono anchor="start" fill={roleColour('accent')} weight={600}>
                invoke
              </T>
            </>
          ) : null}
        </>
      )}

      {/* the reply: the kitchen answers down into the tray, the tray hands it back to our code */}
      <SketchLine seedKey="k/down" x1={400} y1={206} x2={400} y2={277} stroke={MUTED} strokeWidth={1.6} dashed={pending} />
      <SketchArrow seedKey="k/into-tray" x1={400} y1={277} x2={252} y2={277} stroke={MUTED} strokeWidth={1.6} dashed={pending} />
      <SketchArrow seedKey="k/up" x1={60} y1={250} x2={60} y2={212} stroke={wrong ? roleColour('danger') : MUTED} strokeWidth={wrong ? 2.2 : 1.6} dashed={wrong} />
      {step === 'await' ? (
        <T x={392} y={240} size={16} mono anchor="end" fill={MUTED}>
          Promise
        </T>
      ) : null}
      {step === 'promise' ? (
        <Box seed="k/promise" x={8} y={252} w={240} h={50} tone="wrong">
          <T x={128} y={268} size={16} mono fill={roleColour('danger')} weight={600}>
            Promise
          </T>
          <T x={128} y={290} size={16} mono fill={roleColour('danger')}>
            {'{ <pending> }'}
          </T>
        </Box>
      ) : step === 'body' ? (
        <Box seed="k/tray" x={8} y={252} w={240} h={50} label="ไม่ถึง AIMessage" tone="muted" size={17} />
      ) : step === 'await' ? (
        <Box seed="k/tray" x={8} y={252} w={240} h={50} label="ยังไม่เสร็จ" tone="muted" size={17} />
      ) : (
        <Box seed="k/tray" x={8} y={252} w={240} h={50} label="AIMessage" mono size={17} tone={step === 'whole' ? 'lit' : 'plain'} />
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Reply: the AIMessage as one object with three fields, and the two names a learner from the
// axios lessons looks for that are not in it.

export type ReplyField = 'content' | 'usage' | 'tools';

export function Reply({ highlight, wrong }: { highlight?: ReplyField | 'all'; wrong?: 'axios' | 'oldKeys' }) {
  const tone = (field: ReplyField): Tone => (highlight === field ? 'lit' : 'plain');
  const whole = highlight === 'all';
  return (
    <Svg w={460} h={330} label="AIMessage มีสามช่อง: content, usage_metadata และ tool_calls">
      <SketchRect seedKey="r/tray" x={16} y={14} w={428} h={252} rounded stroke={whole ? roleColour('accent') : INK} strokeWidth={whole ? 2.8 : 1.8} />
      <T x={36} y={44} size={19} mono weight={700} anchor="start" fill={whole ? roleColour('accent') : INK}>
        AIMessage
      </T>

      <Box seed="r/content" x={32} y={66} w={190} h={116} tone={tone('content')}>
        <T x={127} y={112} size={17} mono weight={600}>
          content
        </T>
        <T x={127} y={138} size={16}>
          ข้อความตอบ
        </T>
      </Box>
      <Box seed="r/usage" x={238} y={66} w={190} h={116} tone={tone('usage')}>
        <T x={333} y={86} size={16} mono weight={600}>
          usage_metadata
        </T>
        <T x={333} y={112} size={16} mono>
          input_tokens
        </T>
        <T x={333} y={138} size={16} mono>
          output_tokens
        </T>
        <T x={333} y={164} size={16} mono>
          total_tokens
        </T>
      </Box>
      <Box seed="r/tools" x={32} y={192} w={396} h={58} tone={tone('tools')}>
        <T x={230} y={213} size={17} mono weight={600}>
          tool_calls: []
        </T>
        <T x={230} y={239} size={16} fill={MUTED}>
          ยังไม่ประกาศ tool
        </T>
      </Box>

      {wrong === 'axios' ? (
        <>
          <Box seed="r/axios" x={36} y={278} w={280} h={40} tone="wrong" label="response.data.choices" mono size={16} />
          <T x={376} y={298} size={16} fill={roleColour('danger')} weight={600}>
            ไม่มีช่องนี้
          </T>
        </>
      ) : null}
      {wrong === 'oldKeys' ? (
        <>
          <SketchRect seedKey="r/old" x={28} y={278} w={404} h={40} rounded stroke={roleColour('danger')} strokeWidth={2.2} dashed />
          <T x={140} y={298} size={16} mono fill={roleColour('danger')}>
            prompt_tokens
          </T>
          <T x={316} y={298} size={16} mono fill={roleColour('danger')}>
            completion_tokens
          </T>
        </>
      ) : null}
    </Svg>
  );
}
