// Part 84's drawings: the same waiter (agent) with a company bag (the harness kit),
// and the two defaults createDeepAgent fills in for us.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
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

export type HarnessStep = 'plain' | 'bag' | 'run';
export type HarnessMark = 'three' | 'kit' | 'loop' | 'all' | 'read' | 'write' | 'help' | 'notes';

const ROWS: { id: HarnessMark; label: string; right: string; y: number }[] = [
  { id: 'read', label: 'กระดานจด', right: 'อ่าน · เขียน', y: 176 },
  { id: 'help', label: 'ผู้ช่วย', right: 'task', y: 228 },
  { id: 'notes', label: 'โน้ตสรุป', right: 'สรุป', y: 280 },
];

function TwoLanes({ danger = false, trace = false }: { danger?: boolean; trace?: boolean }) {
  const dangerColour = roleColour('danger');
  const accent = roleColour('accent');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 344"
      role="img"
      aria-label="ครัว llm ตัวเดิม สองพนักงาน: createAgent 2 ใบ กับ createDeepAgent 6 ใบ"
      fontFamily="var(--rs-font)"
    >
      {/* one kitchen for both lanes */}
      <SketchRect
        seedKey="h/run/kitchen"
        x={165}
        y={8}
        w={150}
        h={66}
        rounded
        stroke={danger ? dangerColour : accent}
        strokeWidth={danger ? 2.8 : 2.2}
      />
      <T x={240} y={32} weight={600}>
        ครัว llm
      </T>
      <T x={240} y={58} size={17} fill={danger ? dangerColour : MUTED}>
        ตัวเดิม
      </T>

      {/* the shared line down to both waiters */}
      <SketchLine seedKey="h/run/bus" x1={70} y1={96} x2={410} y2={96} stroke={INK} strokeWidth={1.6} />
      <SketchLine seedKey="h/run/up" x1={240} y1={96} x2={240} y2={74} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="h/run/a1" x1={105} y1={96} x2={105} y2={122} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="h/run/a2" x1={375} y1={96} x2={375} y2={122} stroke={INK} strokeWidth={1.6} />

      {/* left lane: plain agent */}
      <SketchRect seedKey="h/run/plain" x={30} y={124} w={150} h={54} rounded stroke={INK} strokeWidth={1.8} />
      <T x={105} y={151} size={17} mono>
        createAgent
      </T>
      <SketchRect seedKey="h/run/card" x={55} y={196} w={100} h={38} rounded stroke={INK} strokeWidth={1.6} />
      <T x={105} y={215} size={17} mono>
        calculate
      </T>
      <T x={105} y={268} size={17} fill={trace ? dangerColour : MUTED}>
        ไม่มีมือไฟล์
      </T>
      <T x={105} y={300} size={17} mono weight={600}>
        messages: 2
      </T>

      {/* right lane: deep agent with the bag */}
      <SketchRect seedKey="h/run/deep" x={300} y={124} w={150} h={54} rounded stroke={INK} strokeWidth={1.8} />
      <T x={375} y={141} size={17} mono>
        create
      </T>
      <T x={375} y={168} size={17} mono>
        DeepAgent
      </T>
      <SketchRect seedKey="h/run/bag" x={310} y={192} w={130} h={72} rounded stroke={trace ? accent : INK} strokeWidth={trace ? 2.6 : 1.7} />
      <T x={375} y={212} size={17} weight={600}>
        กระเป๋า
      </T>
      <T x={375} y={240} size={17} mono={trace} fill={trace ? accent : INK}>
        {trace ? '/notes.md' : '3 ช่อง'}
      </T>
      <T x={375} y={300} size={17} mono weight={600}>
        messages: 6
      </T>

      {danger ? (
        <>
          <T x={375} y={330} size={17} fill={dangerColour} weight={600}>
            โมเดลใหม่ ?
          </T>
        </>
      ) : null}
    </svg>
  );
}

export function Harness({
  step,
  highlight,
  danger = false,
  trace = false,
}: {
  step: HarnessStep;
  highlight?: HarnessMark;
  /** The wrong state: tools: [] while the bag is still full, or "a new model". */
  danger?: boolean;
  /** The run slide that shows the file the deep agent wrote. */
  trace?: boolean;
}) {
  if (step === 'run') return <TwoLanes danger={danger} trace={trace} />;

  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const bag = step === 'bag';
  const litBag = highlight === 'kit';
  const litThree = highlight === 'three';
  const litLoop = highlight === 'loop';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label={
        bag
          ? 'พนักงาน agent สะพายกระเป๋า: กระดานจด ผู้ช่วย โน้ตสรุป'
          : 'พนักงาน agent ที่เราส่งบัตร calculate ให้ใบเดียว'
      }
      fontFamily="var(--rs-font)"
    >
      {/* the three fields we pass */}
      <SketchRect
        seedKey="h/left"
        x={2}
        y={54}
        w={150}
        h={168}
        rounded
        stroke={litThree ? accent : danger ? dangerColour : INK}
        strokeWidth={litThree || danger ? 2.8 : 1.6}
        fill={litThree ? accent : undefined}
      />
      <T x={77} y={76} size={17} weight={600} mono={danger}>
        {danger ? 'tools: []' : 'สร้าง agent'}
      </T>
      {danger ? (
        <T x={77} y={130} size={17} fill={dangerColour}>
          ไม่มีบัตร
        </T>
      ) : (
        <>
          <T x={77} y={110} size={17}>
            model
          </T>
          <T x={77} y={140} size={17}>
            tools
          </T>
          <T x={77} y={170} size={17}>
            systemPrompt
          </T>
          <T x={77} y={200} size={17} fill={MUTED}>
            3 ช่องเดิม
          </T>
        </>
      )}

      <SketchArrow seedKey="h/a1" x1={154} y1={86} x2={178} y2={86} stroke={INK} strokeWidth={1.6} />

      {/* the waiter */}
      <SketchRect seedKey="h/agent" x={180} y={54} w={140} h={64} rounded stroke={INK} strokeWidth={1.9} />
      <T x={250} y={86} weight={600}>
        พนักงาน agent
      </T>
      <SketchArrow seedKey="h/a2" x1={322} y1={86} x2={360} y2={86} stroke={INK} strokeWidth={1.6} />

      {/* the kitchen */}
      <SketchRect seedKey="h/kitchen" x={362} y={54} w={110} h={64} rounded stroke={INK} strokeWidth={1.9} />
      <T x={417} y={86} weight={600}>
        ครัว llm
      </T>

      {bag ? (
        <>
          <SketchLine seedKey="h/s1" x1={205} y1={118} x2={200} y2={140} stroke={INK} strokeWidth={1.4} />
          <SketchLine seedKey="h/s2" x1={295} y1={118} x2={300} y2={140} stroke={INK} strokeWidth={1.4} />
          <SketchRect
            seedKey="h/bag"
            x={158}
            y={140}
            w={190}
            h={180}
            rounded
            stroke={danger ? dangerColour : litBag ? accent : INK}
            strokeWidth={danger || litBag ? 3 : 1.8}
            fill={litBag ? accent : undefined}
          />
          <T x={253} y={162} size={17} weight={600} fill={danger ? dangerColour : INK}>
            กระเป๋า
          </T>
          {ROWS.map((row) => {
            const lit = highlight === 'all' || highlight === row.id || (highlight === 'write' && row.id === 'read');
            const stroke = danger ? dangerColour : lit ? accent : INK;
            return (
              <g key={row.id}>
                <SketchRect
                  seedKey={`h/row/${row.id}`}
                  x={168}
                  y={row.y}
                  w={170}
                  h={44}
                  rounded
                  stroke={stroke}
                  strokeWidth={lit || danger ? 2.6 : 1.4}
                  fill={lit ? accent : danger ? dangerColour : undefined}
                />
                <T x={180} y={row.y + 22} size={row.id === 'read' ? 15 : 17} anchor="start" weight={lit ? 600 : undefined}>
                  {row.label}
                </T>
                {row.id === 'read' ? (
                  <>
                    <SketchRect
                      seedKey="h/row/read-read"
                      x={268}
                      y={row.y + 12}
                      w={32}
                      h={22}
                      rounded
                      stroke={highlight === 'read' ? accent : 'none'}
                      strokeWidth={highlight === 'read' ? 1.6 : 0}
                      fill={highlight === 'read' ? accent : undefined}
                    />
                    <T x={284} y={row.y + 22} size={13} fill={highlight === 'read' || highlight === 'all' ? INK : MUTED} weight={highlight === 'read' ? 600 : undefined}>
                      อ่าน
                    </T>
                    <SketchRect
                      seedKey="h/row/read-write"
                      x={302}
                      y={row.y + 12}
                      w={34}
                      h={22}
                      rounded
                      stroke={highlight === 'write' ? accent : 'none'}
                      strokeWidth={highlight === 'write' ? 1.6 : 0}
                      fill={highlight === 'write' ? accent : undefined}
                    />
                    <T x={319} y={row.y + 22} size={13} fill={highlight === 'write' || highlight === 'all' ? INK : MUTED} weight={highlight === 'write' ? 600 : undefined}>
                      เขียน
                    </T>
                  </>
                ) : (
                  <T x={326} y={row.y + 22} size={17} anchor="end" fill={lit ? INK : MUTED}>
                    {row.right}
                  </T>
                )}
              </g>
            );
          })}
        </>
      ) : (
        <>
          <SketchLine seedKey="h/card-line" x1={250} y1={118} x2={250} y2={168} stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchRect
            seedKey="h/card"
            x={180}
            y={170}
            w={140}
            h={56}
            rounded
            stroke={highlight === 'three' ? accent : INK}
            strokeWidth={highlight === 'three' ? 2.6 : 1.6}
          />
          <T x={250} y={198} size={17} mono>
            calculate
          </T>
          <T x={250} y={252} size={17} fill={MUTED}>
            บัตรที่เราส่งเอง
          </T>
        </>
      )}

      {litLoop ? (
        <>
          <SketchPath
            seedKey="h/loop"
            d="M 250 48 Q 333 8 417 48"
            stroke={accent}
            strokeWidth={2.6}
            dashed
          />
          <T x={333} y={18} size={17} fill={accent} weight={600}>
            ลูปเดิม
          </T>
        </>
      ) : null}
    </svg>
  );
}

export function Defaults({
  highlight,
  danger = false,
}: {
  highlight?: 'model' | 'planning' | 'dials';
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const cards = [
    { id: 'model' as const, y: 22, head: 'model', value: 'Anthropic', note: 'ถ้าไม่ส่งมา harness เลือกให้' },
    { id: 'planning' as const, y: 178, head: 'planning', value: 'write_todos: ไม่มี', note: 'ต้องเพิ่ม todoListMiddleware เอง' },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 320"
      role="img"
      aria-label="ค่าเริ่มต้นสองข้อ: model เป็น Anthropic และ planning ยังไม่มี write_todos"
      fontFamily="var(--rs-font)"
    >
      {cards.map((card) => {
        const lit = highlight === 'dials' || highlight === card.id;
        const bad = danger && card.id === 'planning';
        const stroke = bad ? dangerColour : lit ? accent : INK;
        return (
          <g key={card.id}>
            <SketchRect
              seedKey={`d/${card.id}`}
              x={20}
              y={card.y}
              w={420}
              h={120}
              rounded
              stroke={stroke}
              strokeWidth={lit || bad ? 2.8 : 1.7}
              fill={lit ? accent : bad ? dangerColour : undefined}
            />
            <T x={44} y={card.y + 30} size={17} anchor="start" mono fill={bad ? dangerColour : INK}>
              {card.head}
            </T>
            <T x={44} y={card.y + 66} size={20} anchor="start" weight={600}>
              {card.value}
            </T>
            <T x={44} y={card.y + 98} size={17} anchor="start" fill={bad ? dangerColour : MUTED}>
              {card.note}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/** Steps stacked top to bottom: four boxes in a row get too small on a phone. */
export function Stack({ steps }: { steps: string[] }) {
  const W = 340;
  const BOX = 46;
  const GAP = 20;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        return (
          <g key={index}>
            <SketchRect seedKey={`p84/st/${index}`} x={30} y={y} w={W - 60} h={BOX} rounded stroke={INK} strokeWidth={1.7} />
            <T x={W / 2} y={y + BOX / 2} size={18}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`p84/st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.6} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
