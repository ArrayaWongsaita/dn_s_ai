// Part 70's drawings: a shelf of policy files read by the loader, and the cards
// (chunks) that come out of them with one running id.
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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 340" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

export type LoadStep = 'code' | 'folder' | 'list' | 'filter' | 'sort';
export type LoadMark = 'names' | 'readdir' | 'filter' | 'sort';

/** The topic's one picture: the old array in code, the shelf data/docs, and the names readdirSync returns. */
export function LoadDesk({
  step,
  highlight,
  danger,
}: {
  step: LoadStep;
  highlight?: LoadMark;
  danger?: 'noFilter' | 'realWorld';
}) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const ok = roleColour('success');
  const showNames = step === 'list' || step === 'filter' || step === 'sort';
  const showJunk = step === 'filter' && danger !== 'realWorld';
  const showNumbers = step === 'sort';
  const files = [
    { x: 244, label: 'จ่าย' },
    { x: 310, label: 'ลา' },
    { x: 376, label: 'WFH' },
  ];
  const names = ['expense-policy.md', 'leave-policy.md', 'wfh-policy.md'];
  const junk = ['.DS_Store', 'logo.png', 'archive/'];

  return (
    <Svg label="ชั้นแฟ้ม data/docs ถูกอ่านรายชื่อ แล้วคัดเฉพาะ .md/.txt และเรียงชื่อ">
      {/* the code window */}
      <SketchRect seedKey="ld/code" x={12} y={12} w={210} h={130} rounded stroke={danger === 'noFilter' ? dangerC : INK} strokeWidth={danger === 'noFilter' ? 2.6 : 1.8} />
      <T x={26} y={32} anchor="start" weight={700} size={17}>
        {step === 'code' ? 'โค้ดเดิม' : 'loader'}
      </T>
      {step === 'code' ? (
        <>
          <T x={26} y={54} anchor="start" mono size={17}>
            policyTexts = [
          </T>
          <T x={30} y={78} anchor="start" mono size={17}>
            &quot;ลาพักร้อน 10 วัน&quot;,
          </T>
          <T x={30} y={102} anchor="start" mono size={17}>
            &quot;ลาป่วย 15 วัน&quot;,
          </T>
          <T x={26} y={128} anchor="start" mono size={17}>
            ]
          </T>
        </>
      ) : (
        <>
          <T x={26} y={52} anchor="start" mono size={17}>
            readdirSync(
          </T>
          <T x={34} y={74} anchor="start" mono size={17}>
            &quot;data/docs&quot;
          </T>
          <T x={26} y={96} anchor="start" mono size={17}>
            )
          </T>
          <T x={26} y={126} anchor="start" mono size={17} fill={danger === 'noFilter' ? dangerC : accent} weight={600}>
            {danger === 'noFilter' ? 'ไม่มี filter' : 'filter → sort'}
          </T>
        </>
      )}

      {/* the shelf of files */}
      <g opacity={step === 'code' ? 0.4 : 1}>
        <SketchRect seedKey="ld/shelf" x={234} y={12} w={234} h={122} rounded stroke={INK} strokeWidth={1.8} />
        <T x={248} y={32} anchor="start" weight={700} size={17}>
          ชั้นแฟ้ม data/docs
        </T>
        {files.map((file, index) => (
          <g key={file.label}>
            <SketchRect
              seedKey={`ld/file/${index}`}
              x={file.x}
              y={48}
              w={56}
              h={66}
              rounded
              stroke={highlight === 'readdir' && index === 0 ? accent : INK}
              strokeWidth={highlight === 'readdir' && index === 0 ? 2.8 : 1.6}
            />
            <T x={file.x + 28} y={76} size={17} weight={600}>
              {file.label}
            </T>
            <T x={file.x + 28} y={98} size={17} fill={MUTED} mono>
              .md
            </T>
          </g>
        ))}
        {step === 'code' || step === 'folder' ? (
          <T x={240} y={152} anchor="start" size={17} fill={step === 'code' ? MUTED : accent}>
            {step === 'code' ? 'วันนี้ข้อความอยู่ในโค้ด' : 'เพิ่มนโยบาย = วางไฟล์'}
          </T>
        ) : null}
      </g>

      {/* the names readdirSync gives back */}
      {showNames ? (
        <g>
          <SketchRect
            seedKey="ld/names"
            x={12}
            y={176}
            w={456}
            h={112}
            rounded
            stroke={highlight === 'names' ? accent : INK}
            strokeWidth={highlight === 'names' ? 2.8 : 1.6}
            fill={highlight === 'names' ? accent : undefined}
          />
          <T x={24} y={194} anchor="start" size={17} weight={700}>
            รายชื่อจาก readdirSync
          </T>
          {names.map((name, index) => (
            <g key={name}>
              {showNumbers ? (
                <T x={24} y={216 + index * 24} size={17} weight={700} fill={highlight === 'sort' ? accent : INK}>
                  {index + 1}
                </T>
              ) : null}
              <T x={42} y={216 + index * 24} anchor="start" size={17}>
                {name}
              </T>
            </g>
          ))}
          {showJunk ? (
            <>
              <T x={268} y={194} anchor="start" size={17} weight={700} fill={dangerC}>
                {danger === 'noFilter' ? 'อ่านด้วย' : 'ถูกข้าม'}
              </T>
              {junk.map((name, index) => (
                <g key={name}>
                  <T x={268} y={216 + index * 24} anchor="start" size={17} fill={dangerC}>
                    {name}
                  </T>
                  {danger !== 'noFilter' ? (
                    <SketchLine
                      seedKey={`ld/x/${index}`}
                      x1={264}
                      y1={216 + index * 24}
                      x2={264 + Math.max(80, name.length * 9)}
                      y2={216 + index * 24}
                      stroke={dangerC}
                      strokeWidth={1.8}
                    />
                  ) : null}
                </g>
              ))}
            </>
          ) : danger === 'realWorld' ? (
            <>
              <T x={268} y={216} anchor="start" size={17} fill={ok}>
                คนเปิด PDF
              </T>
              <T x={268} y={240} anchor="start" size={17} fill={ok}>
                และกล่องซ้อนได้
              </T>
              <T x={268} y={264} anchor="start" size={17} fill={dangerC}>
                โค้ด: .md/.txt ชั้นเดียว
              </T>
            </>
          ) : (
            <T x={268} y={216} anchor="start" size={17} fill={MUTED}>
              {step === 'sort' ? 'เรียงแล้ว → id คงที่' : 'ยังไม่ได้เปิดไฟล์'}
            </T>
          )}
          {showJunk ? (
            <T x={24} y={318} anchor="start" size={17} fill={dangerC}>
              {danger === 'noFilter' ? 'ไม่ filter → archive/ → EISDIR' : 'filter ตัดสามอย่างนี้'}
            </T>
          ) : null}
        </g>
      ) : null}

      {/* no filter: the subfolder reaches readFileSync and throws */}
      {danger === 'noFilter' ? (
        <T x={316} y={162} size={17} fill={dangerC} weight={700}>
          EISDIR
        </T>
      ) : null}
    </Svg>
  );
}

export type ChunkStep = 'chunks' | 'flat' | 'ids';
export type ChunkMark = 'chunk' | 'read' | 'flat' | 'id' | 'index' | 'rowid';

/** The topic's one picture: files become cards, the cards become one stack, and the stack gets one running id. */
export function ChunkStack({
  step,
  highlight,
  danger,
}: {
  step: ChunkStep;
  highlight?: ChunkMark;
  danger?: 'nested' | 'duplicate';
}) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const muted = MUTED;
  const showIds = step === 'ids';
  const files = [
    { label: 'จ่าย', source: 'expense-policy.md' },
    { label: 'ลา', source: 'leave-policy.md' },
    { label: 'WFH', source: 'wfh-policy.md' },
  ];
  const cards = [
    { text: 'ค่าเดินทาง', source: 'expense-policy.md' },
    { text: 'ลาพักร้อน 10 วัน', source: 'leave-policy.md' },
    { text: 'ทำงานที่บ้าน 2 วัน', source: 'wfh-policy.md' },
  ];
  const nestedFiles = [
    { label: 'จ่าย', source: 'expense-policy.md', count: '1' },
    { label: 'ลา', source: 'leave-policy.md', count: '1' },
    { label: 'WFH', source: 'wfh-policy.md', count: '1' },
    { label: 'สวัสดิการ', source: 'benefit-policy.md', count: '3' },
  ];

  return (
    <Svg label="แฟ้มนโยบายถูกตัดเป็นการ์ด แต่ละใบมี source และได้ id วิ่ง 1..N">
      {/* the files */}
      {(danger === 'nested' ? nestedFiles : files).map((file, index) => {
        const y = danger === 'nested' ? 22 + index * 76 : 30 + index * 78;
        const h = danger === 'nested' ? 64 : 66;
        return (
          <g key={file.label}>
            <SketchRect
              seedKey={`cs/file/${index}`}
              x={12}
              y={y}
              w={112}
              h={h}
              rounded
              stroke={highlight === 'read' && index === 0 ? accent : INK}
              strokeWidth={highlight === 'read' && index === 0 ? 2.8 : 1.6}
            />
            <T x={68} y={y + 24} size={17} weight={600}>
              {file.label}
            </T>
            <T x={68} y={y + 46} size={17} fill={muted} mono>
              .md
            </T>
          </g>
        );
      })}

      {/* the cut, one file to one card */}
      {danger !== 'nested' && step !== 'flat' ? (
        <>
          <SketchArrow seedKey="cs/cut" x1={126} y1={130} x2={172} y2={130} stroke={accent} strokeWidth={2.2} />
          <T x={149} y={114} size={17} fill={accent} weight={600}>
            ตัด
          </T>
        </>
      ) : null}

      {danger === 'nested' ? (
        <g>
          {nestedFiles.map((file, index) => (
            <g key={index}>
              <SketchRect seedKey={`cs/nest/${index}`} x={176} y={20 + index * 74} w={294} h={60} rounded stroke={dangerC} strokeWidth={2} dashed />
              <T x={188} y={36 + index * 74} anchor="start" size={17} fill={dangerC} mono>
                [ array {index + 1} · {file.count} ใบ ]
              </T>
              <T x={188} y={58 + index * 74} anchor="start" size={17}>
                {file.source}
              </T>
            </g>
          ))}
          <T x={323} y={326} size={17} fill={dangerC} weight={600}>
            4 array · 6 chunks ซ่อนข้างใน
          </T>
        </g>
      ) : (
        <g>
          {cards.map((card, index) => {
            const y = 22 + index * 94;
            const bad = danger === 'duplicate';
            const raw = highlight === 'id';
            const id = bad || raw ? 1 : index + 1;
            const lit = highlight === 'chunk' && index === 0;
            const badge = bad ? dangerC : raw ? muted : highlight === 'index' || highlight === 'rowid' ? accent : INK;
            return (
              <g key={card.source}>
                {showIds || bad ? (
                  <>
                    <SketchRect
                      seedKey={`cs/id/${index}`}
                      x={180}
                      y={y + 20}
                      w={30}
                      h={30}
                      rounded
                      stroke={badge}
                      strokeWidth={bad || raw || lit ? 2.6 : 1.5}
                      fill={bad ? dangerC : lit ? accent : undefined}
                    />
                    <T x={195} y={y + 35} size={17} weight={700} fill={bad ? INK : raw ? muted : INK}>
                      {id}
                    </T>
                  </>
                ) : null}
                <SketchRect
                  seedKey={`cs/card/${index}`}
                  x={218}
                  y={y}
                  w={250}
                  h={74}
                  rounded
                  stroke={lit ? accent : INK}
                  strokeWidth={lit ? 2.8 : 1.6}
                />
                <T x={232} y={y + 24} anchor="start" size={17} weight={600}>
                  {card.text}
                </T>
                <T x={232} y={y + 54} anchor="start" size={17} fill={muted}>
                  source: {card.source}
                </T>
              </g>
            );
          })}
          {step === 'flat' ? (
            <>
              <SketchLine seedKey="cs/brace" x1={148} y1={40} x2={148} y2={240} stroke={highlight === 'flat' ? accent : INK} strokeWidth={2} />
              {[63, 141, 219].map((y) => (
                <SketchLine key={y} seedKey={`cs/join/${y}`} x1={124} y1={y} x2={148} y2={y} stroke={highlight === 'flat' ? accent : INK} strokeWidth={2} />
              ))}
              <SketchArrow seedKey="cs/flat-arrow" x1={148} y1={141} x2={212} y2={141} stroke={highlight === 'flat' ? accent : INK} strokeWidth={2.2} />
              <T x={180} y={120} size={17} fill={highlight === 'flat' ? accent : INK} weight={600}>
                flatMap
              </T>
            </>
          ) : null}
          <T x={350} y={326} size={17} fill={danger === 'duplicate' ? dangerC : highlight === 'id' ? muted : highlight === 'rowid' ? accent : showIds ? accent : muted} weight={showIds ? 600 : undefined}>
            {danger === 'duplicate' ? 'id 1 ซ้ำทุกใบ' : highlight === 'id' ? 'id จาก chunkText: 1, 1, 1' : highlight === 'rowid' ? 'id → rowid ใน vec0' : showIds ? 'id วิ่ง 1..N ทั้งกอง' : 'กองเดียว · การ์ด = chunk'}
          </T>
        </g>
      )}


    </Svg>
  );
}
