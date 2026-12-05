// Part 53's drawings: the flavour map (embedding = a point), the /embeddings counter
// (request in, one vector card per text out) and the vector shelf (embed once, reuse).
// Every label is at least 18 px: on a phone the figure is about 0.7 of its viewBox, so 18 → ~12.6 px.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 360" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: the flavour map                                            */
/* ------------------------------------------------------------------ */

const VALUES = ['-0.0145', '0.0169', '0.0555', '-0.0145', '0.0205', '0.0210', '0.0581', '0.0389'];

function ValueStrip({ step }: { step: 'point' | 'one' | 'coords' | 'near' }) {
  const accent = roleColour('accent');
  return (
    <>
      <T x={14} y={280} anchor="start" fill={MUTED}>
        vector 8 ตัวแรก
      </T>
      {VALUES.map((value, index) => {
        const x = 14 + (index % 4) * 114;
        const y = 292 + Math.floor(index / 4) * 30;
        const lit = step === 'coords' && index === 1;
        return (
          <g key={value + index}>
            <SketchRect seedKey={`mm/chip/${index}`} x={x} y={y} w={110} h={26} rounded stroke={lit ? accent : MUTED} strokeWidth={lit ? 2.4 : 1.2} fill={lit ? accent : undefined} fillOpacity={lit ? 0.1 : undefined} />
            <T x={x + 55} y={y + 13} mono fill={lit ? accent : INK} weight={lit ? 700 : undefined}>
              {value}
            </T>
          </g>
        );
      })}
    </>
  );
}

export type MenuStep = 'keyword' | 'map' | 'point' | 'one' | 'dims' | 'coords' | 'near' | 'wronglength';

export function MenuMap({ step }: { step: MenuStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const showMap = step !== 'keyword';
  const dimMap = step === 'dims' || step === 'wronglength';
  const showStrip = step === 'point' || step === 'one' || step === 'coords' || step === 'near';
  const showQuery = step === 'map' || step === 'near';

  const point = (x: number, y: number, label: string, lx: number, ly: number, lit = false, dim = false) => (
    <g opacity={dim ? 0.25 : 1}>
      <SketchEllipse seedKey={`mm/p/${label}`} cx={x} cy={y} w={14} h={14} stroke={lit ? accent : INK} strokeWidth={lit ? 3 : 1.8} fill={lit ? accent : undefined} fillOpacity={lit ? 0.9 : undefined} />
      {label ? (
        <T x={lx} y={ly} fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
          {label}
        </T>
      ) : null}
    </g>
  );

  return (
    <Svg label="แผนที่รสชาติ: ข้อความหนึ่งใบเป็นจุดหนึ่งจุด">
      {/* left panel: the menu, then one text, then the vector facts */}
      <SketchRect seedKey="mm/left" x={12} y={26} w={166} h={236} rounded stroke={INK} strokeWidth={1.8} />
      <T x={95} y={50} size={19} weight={700}>
        {step === 'keyword' || step === 'map' ? 'เมนูร้าน' : 'ข้อความ'}
      </T>

      {(step === 'keyword' || step === 'map') && (
        <>
          {[
            ['พิซซ่า', '120'],
            ['พาสต้า', '150'],
            ['ส้มตำ', '80'],
          ].map(([name, price], index) => (
            <g key={name}>
              <SketchRect seedKey={`mm/menu/${name}`} x={24} y={66 + index * 34} w={142} h={26} rounded stroke={MUTED} strokeWidth={1.1} />
              <T x={32} y={79 + index * 34} anchor="start">
                {name}
              </T>
              <T x={158} y={79 + index * 34} anchor="end" mono fill={MUTED}>
                {price}
              </T>
            </g>
          ))}
          <SketchRect seedKey="mm/search" x={24} y={178} w={142} h={36} rounded stroke={step === 'map' ? ok : danger} strokeWidth={2} />
          <T x={95} y={196} fill={step === 'map' ? ok : INK}>
            แป้ง+ชีส
          </T>
          <T x={95} y={234} fill={step === 'map' ? ok : danger} weight={700}>
            {step === 'map' ? 'เจอ 2 จาน' : 'ไม่พบ'}
          </T>
        </>
      )}

      {step === 'point' && (
        <>
          <SketchRect seedKey="mm/text1" x={24} y={82} w={142} h={72} rounded stroke={INK} strokeWidth={1.6} />
          <T x={95} y={106}>
            ฉันชอบ
          </T>
          <T x={95} y={132}>
            กินพิซซ่า
          </T>
          <T x={95} y={196} fill={accent} weight={600}>
            1 vector
          </T>
          <T x={95} y={226} fill={MUTED}>
            1 ข้อความ
          </T>
        </>
      )}

      {step === 'one' && (
        <>
          <SketchRect seedKey="mm/text2" x={24} y={70} w={142} h={96} rounded stroke={INK} strokeWidth={1.6} />
          <T x={95} y={94}>
            ฉันชอบกิน
          </T>
          <T x={95} y={118}>
            พิซซ่ายาว ๆ
          </T>
          <T x={95} y={142}>
            ทั้งประโยค
          </T>
          <SketchLine seedKey="mm/cut" x1={38} y1={196} x2={152} y2={196} stroke={danger} strokeWidth={2.2} />
          <T x={95} y={196} fill={danger} weight={600}>
            แยกคำ ✗
          </T>
          <T x={95} y={230} fill={accent} weight={600}>
            ยังได้ 1 vector
          </T>
        </>
      )}

      {step === 'dims' && (
        <>
          <SketchRect seedKey="mm/short" x={24} y={70} w={142} h={52} rounded stroke={INK} strokeWidth={1.5} />
          <T x={95} y={96}>
            15 ตัวอักษร
          </T>
          <SketchRect seedKey="mm/long" x={24} y={136} w={142} h={52} rounded stroke={INK} strokeWidth={1.5} />
          <T x={95} y={162}>
            105 ตัวอักษร
          </T>
          <T x={95} y={222} fill={accent} weight={600}>
            1024 เท่ากัน
          </T>
        </>
      )}

      {step === 'coords' && (
        <>
          <T x={95} y={86} fill={MUTED}>
            1 ตัวเลข
          </T>
          <T x={95} y={126} size={28} mono weight={700} fill={accent}>
            0.0169
          </T>
          <T x={95} y={166} size={22} fill={MUTED}>
            = ?
          </T>
          <SketchLine seedKey="mm/sweet" x1={58} y1={204} x2={132} y2={204} stroke={danger} strokeWidth={2.2} />
          <T x={95} y={204} fill={danger} weight={600}>
            หวาน
          </T>
          <T x={95} y={236} fill={MUTED}>
            อ่านเดี่ยวไม่ได้
          </T>
        </>
      )}

      {step === 'near' && (
        <>
          <SketchRect seedKey="mm/query" x={24} y={82} w={142} h={64} rounded stroke={INK} strokeWidth={1.5} />
          <T x={95} y={106}>
            ฉันชอบ
          </T>
          <T x={95} y={130}>
            กินพิซซ่า
          </T>
          <T x={95} y={190} fill={MUTED}>
            ความหมายใกล้
          </T>
          <T x={95} y={222} fill={accent} weight={600}>
            = จุดใกล้
          </T>
        </>
      )}

      {step === 'wronglength' && (
        <>
          <SketchRect seedKey="mm/wrongcard" x={24} y={70} w={142} h={92} rounded stroke={danger} strokeWidth={2.2} />
          <T x={95} y={94} fill={danger} weight={600}>
            ข้อความยาว
          </T>
          <T x={95} y={122} size={16} fill={MUTED}>
            105 ตัวอักษร
          </T>
          <T x={95} y={150} size={16} fill={MUTED}>
            vector ยาวไหม?
          </T>
          <T x={95} y={194} size={22} mono fill={danger} weight={700}>
            2048 ? ✗
          </T>
          <T x={95} y={232} fill={ok} weight={600}>
            จริง 1024
          </T>
        </>
      )}

      {/* right panel: the map */}
      <SketchRect seedKey="mm/map" x={192} y={26} w={276} h={236} rounded stroke={INK} strokeWidth={1.8} />
      <T x={330} y={48} size={19} weight={700}>
        แผนที่รสชาติ (2 มิติ)
      </T>
      <SketchLine seedKey="mm/axis-x" x1={206} y1={157} x2={454} y2={157} stroke={MUTED} strokeWidth={1} dashed />
      <SketchLine seedKey="mm/axis-y" x1={330} y1={68} x2={330} y2={250} stroke={MUTED} strokeWidth={1} dashed />

      {!showMap ? (
        <T x={330} y={190} fill={MUTED}>
          ยังไม่รู้ตำแหน่ง
        </T>
      ) : (
        <>
          {point(412, 108, 'ส้มตำ', 412, 86, false, dimMap)}
          {point(398, 224, 'ฝนตก', 398, 248, false, dimMap)}
          {point(290, 120, 'พิซซ่า', 290, 98, step === 'point' || step === 'one' || step === 'near', dimMap)}
          {point(322, 146, 'พาสต้า', 354, 140, step === 'near', dimMap)}
          {showQuery ? (
            <g>
              <SketchEllipse seedKey="mm/qring" cx={268} cy={138} w={30} h={30} stroke={accent} strokeWidth={1.8} dashed />
              {point(268, 138, '', 268, 138, true, false)}
              <T x={246} y={182} anchor="start" fill={accent}>
                ของกินแป้ง
              </T>
            </g>
          ) : null}
          {step === 'near' ? (
            <>
              <SketchLine seedKey="mm/near1" x1={298} y1={126} x2={314} y2={140} stroke={ok} strokeWidth={2.4} dashed />
              <T x={340} y={118} fill={ok} weight={600}>
                ใกล้
              </T>
              <SketchLine seedKey="mm/far1" x1={300} y1={132} x2={386} y2={212} stroke={danger} strokeWidth={2} dashed />
              <T x={360} y={208} fill={danger} weight={600}>
                ไกล
              </T>
            </>
          ) : null}
        </>
      )}

      {/* bottom: the vector, once there is one */}
      {showStrip ? <ValueStrip step={step} /> : null}
      {step === 'dims' ? (
        <>
          <T x={14} y={280} anchor="start" fill={MUTED}>
            vector ทั้งสองข้อความ
          </T>
          <SketchRect seedKey="mm/bar" x={14} y={292} w={452} h={48} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.08} />
          <T x={240} y={316} size={20} mono weight={700} fill={accent}>
            1024 ตัว
          </T>
        </>
      ) : null}
      {step === 'wronglength' ? (
        <>
          <T x={14} y={280} anchor="start" fill={MUTED}>
            vector ของข้อความยาว
          </T>
          <SketchRect seedKey="mm/bar-ok" x={14} y={292} w={250} h={48} rounded stroke={ok} strokeWidth={2} />
          <T x={139} y={316} size={20} mono weight={700} fill={ok}>
            1024 ✓
          </T>
          <T x={365} y={316} size={20} mono weight={700} fill={danger}>
            2048 ✗
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: the /embeddings counter                                    */
/* ------------------------------------------------------------------ */

export type DeskStep = 'call' | 'trace' | 'model' | 'batch' | 'response' | 'wrongpath' | 'missing';

function VectorCard({ x, y, n, lit = false }: { x: number; y: number; n: string; lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey={`ed/card/${n}`} x={x} y={y} w={132} h={32} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.3} fill={lit ? accent : undefined} fillOpacity={lit ? 0.1 : undefined} />
      <T x={x + 12} y={y + 16} anchor="start" mono>
        [{n}]
      </T>
      <T x={x + 120} y={y + 16} anchor="end" mono fill={lit ? accent : MUTED}>
        1024
      </T>
    </g>
  );
}

export function EmbedDesk({ step }: { step: DeskStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const dimBase = step === 'response' || step === 'wrongpath' || step === 'missing';

  return (
    <Svg label="ส่งข้อความไปที่ /embeddings แล้วได้คำตอบเป็นการ์ด vector หนึ่งใบต่อข้อความ">
      {/* left: our code */}
      <g opacity={dimBase ? 0.3 : 1}>
        <SketchRect seedKey="ed/code" x={8} y={40} w={106} h={108} rounded stroke={INK} strokeWidth={1.6} />
        <T x={61} y={64} weight={700}>
          โค้ดเรา
        </T>
        <T x={61} y={96} mono fill={step === 'trace' ? accent : INK} weight={step === 'trace' ? 600 : undefined}>
          embed()
        </T>
        <T x={61} y={128} mono fill={accent}>
          2 ข้อความ
        </T>
        <SketchArrow seedKey="ed/req" x1={116} y1={94} x2={128} y2={94} stroke={accent} strokeWidth={2.4} />
      </g>
      <SketchArrow seedKey="ed/res" x1={300} y1={94} x2={312} y2={94} stroke={MUTED} strokeWidth={1.8} />

      {/* middle: the counter */}
      <g opacity={step === 'response' || step === 'wrongpath' || step === 'missing' ? 0.3 : 1}>
        <SketchRect seedKey="ed/counter" x={132} y={40} w={168} h={168} rounded stroke={INK} strokeWidth={1.8} />
        <T x={216} y={64} weight={700}>
          /embeddings
        </T>
        <SketchRect seedKey="ed/model" x={140} y={82} w={152} h={30} rounded stroke={step === 'model' ? accent : MUTED} strokeWidth={step === 'model' ? 2.4 : 1.2} fill={step === 'model' ? accent : undefined} fillOpacity={step === 'model' ? 0.1 : undefined} />
        <T x={216} y={97} size={15} mono fill={step === 'model' ? accent : INK}>
          mistral-embed
        </T>
        <T x={216} y={126} fill={MUTED}>
          input
        </T>
        {(step === 'batch' ? ['[0] พิซซ่า', '[1] ฝนตก', '[2] แมว'] : ['[0] พิซซ่า', '[1] ฝนตก']).map((text, index) => (
          <T key={text} x={216} y={148 + index * 20} mono fill={step === 'trace' && index === 0 ? accent : INK} weight={step === 'trace' && index === 0 ? 600 : undefined}>
            {text}
          </T>
        ))}
        {step === 'model' ? (
          <T x={216} y={232} fill={danger} weight={600}>
            ไม่ใช่โมเดลแชต ✗
          </T>
        ) : null}
      </g>

      {/* right: the answer */}
      <SketchRect seedKey="ed/answer" x={314} y={40} w={154} h={210} rounded stroke={step === 'wrongpath' ? danger : INK} strokeWidth={step === 'wrongpath' ? 2.4 : 1.8} />
      <T x={391} y={64} weight={700} fill={step === 'wrongpath' ? danger : INK}>
        {step === 'wrongpath' ? 'คำตอบแชต' : 'คำตอบ'}
      </T>

      {step === 'response' ? (
        <>
          <SketchRect seedKey="ed/data" x={324} y={80} w={134} h={146} rounded stroke={INK} strokeWidth={1.4} />
          <T x={334} y={96} anchor="start" mono>
            data
          </T>
          <SketchRect seedKey="ed/item0" x={332} y={108} w={118} h={58} rounded stroke={INK} strokeWidth={1.2} />
          <T x={340} y={124} anchor="start" mono>
            [0]
          </T>
          <SketchRect seedKey="ed/emb0" x={334} y={136} w={116} h={24} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.12} />
          <T x={392} y={148} mono fill={accent} weight={700}>
            .embedding
          </T>
          <T x={340} y={178} anchor="start" mono fill={MUTED}>
            1024
          </T>
          <SketchRect seedKey="ed/item1" x={332} y={190} w={118} h={28} rounded stroke={INK} strokeWidth={1.2} />
          <T x={340} y={204} anchor="start" mono>
            [1]
          </T>
        </>
      ) : step === 'wrongpath' ? (
        <>
          <T x={391} y={96} mono fill={MUTED}>
            choices
          </T>
          <SketchLine seedKey="ed/wrongline" x1={342} y1={96} x2={440} y2={96} stroke={danger} strokeWidth={2.4} />
          <T x={391} y={136} fill={danger} weight={700}>
            ไม่มี
          </T>
          <T x={391} y={172} mono fill={accent}>
            .embedding
          </T>
          <SketchArrow seedKey="ed/okarrow" x1={391} y1={188} x2={391} y2={208} stroke={ok} strokeWidth={2.2} />
          <T x={391} y={228} fill={ok} weight={600}>
            ทางที่ถูก
          </T>
        </>
      ) : step === 'missing' ? (
        <>
          <T x={391} y={90} mono>
            data[0]
          </T>
          <SketchRect seedKey="ed/obj" x={324} y={102} w={134} h={50} rounded stroke={INK} strokeWidth={1.3} />
          <T x={391} y={120} mono>
            object
          </T>
          <T x={391} y={140} mono fill={accent}>
            .embedding
          </T>
          <T x={391} y={174} mono fill={danger}>
            length
          </T>
          <T x={391} y={198} mono fill={danger} weight={700}>
            undefined ✗
          </T>
          <SketchArrow seedKey="ed/down" x1={391} y1={210} x2={391} y2={226} stroke={ok} strokeWidth={2} />
          <T x={391} y={242} fill={ok} weight={600}>
            1024
          </T>
        </>
      ) : (
        <>
          <VectorCard x={324} y={80} n="0" lit={step === 'batch' || step === 'trace'} />
          <VectorCard x={324} y={122} n="1" lit={step === 'batch'} />
          {step === 'batch' ? <VectorCard x={324} y={164} n="2" lit /> : null}
          <T x={391} y={226} fill={MUTED}>
            {step === 'batch' ? 'ตามลำดับ' : 'ข้อความละใบ'}
          </T>
        </>
      )}

      {/* bottom: what the step is about */}
      {step === 'call' ? (
        <T x={240} y={270} fill={accent} weight={600}>
          ส่งข้อความ → ได้การ์ด
        </T>
      ) : null}
      {step === 'trace' ? (
        <T x={240} y={270} fill={accent} weight={600}>
          1 ข้อความ → 1 การ์ด
        </T>
      ) : null}
      {step === 'model' ? (
        <T x={240} y={270} fill={danger} weight={600}>
          model = โมเดล embedding
        </T>
      ) : null}
      {step === 'batch' ? (
        <T x={240} y={270} fill={accent} weight={600}>
          3 ข้อความ → 3 การ์ด
        </T>
      ) : null}
      {step === 'response' ? (
        <T x={240} y={270} fill={accent} weight={600}>
          ตัวเลขอยู่ใน .embedding
        </T>
      ) : null}
      {step === 'wrongpath' ? (
        <T x={240} y={270} fill={danger} weight={600}>
          choices ไม่มี
        </T>
      ) : null}
      {step === 'missing' ? (
        <T x={240} y={270} fill={danger} weight={600}>
          ลืม .embedding
        </T>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: the vector shelf                                           */
/* ------------------------------------------------------------------ */

function DocCard({ x, y, title, sub = '1024', lit = false, danger = false, dim = false }: { x: number; y: number; title: string; sub?: string; lit?: boolean; danger?: boolean; dim?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g opacity={dim ? 0.25 : 1}>
      <SketchRect seedKey={`vs/doc/${title}/${sub}`} x={x} y={y} w={122} h={46} rounded stroke={stroke} strokeWidth={lit || danger ? 2.2 : 1.3} fill={lit ? accent : danger ? red : undefined} fillOpacity={lit || danger ? 0.07 : undefined} />
      <T x={x + 10} y={y + 15} anchor="start" weight={lit || danger ? 600 : undefined}>
        {title}
      </T>
      <T x={x + 10} y={y + 34} anchor="start" mono fill={danger ? red : lit ? accent : MUTED}>
        {sub}
      </T>
    </g>
  );
}

export type ShelfStep = 'shelf' | 'cost' | 'store' | 'same' | 'when' | 'wrong' | 'chat';

export function VectorShelf({ step }: { step: ShelfStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const dimShelf = step === 'wrong' || step === 'chat';

  return (
    <Svg label="ชั้นเก็บการ์ด vector: embed เอกสารครั้งเดียวแล้วหยิบใช้ซ้ำ">
      {/* the shelf */}
      <g opacity={dimShelf ? 0.3 : 1}>
        <SketchRect seedKey="vs/shelf" x={14} y={100} w={300} h={196} rounded stroke={INK} strokeWidth={1.8} />
        <T x={164} y={116} size={19} weight={700}>
          ชั้นเก็บ vector
        </T>
        <SketchLine seedKey="vs/shelf1" x1={26} y1={188} x2={302} y2={188} stroke={MUTED} strokeWidth={1.2} />
        <SketchLine seedKey="vs/shelf2" x1={26} y1={248} x2={302} y2={248} stroke={MUTED} strokeWidth={1.2} />

        {step === 'same' ? (
          <>
            <DocCard x={34} y={140} title="พิซซ่า 1" lit />
            <DocCard x={180} y={140} title="พิซซ่า 2" lit />
            <T x={164} y={208} size={24} fill={accent} weight={700}>
              ≈
            </T>
            <T x={164} y={234} fill={accent} weight={600}>
              0.000012
            </T>
          </>
        ) : (
          <>
            <DocCard x={34} y={134} title="พิซซ่า" lit={step === 'store'} />
            <DocCard x={180} y={134} title="พาสต้า" dim={step === 'store'} />
            <DocCard x={34} y={196} title="ฝนตก" dim={step === 'store'} />
            <DocCard x={180} y={196} title="แมว" dim={step === 'store'} />
          </>
        )}
      </g>

      {/* the side panel: meter, embed, cycle or chat */}
      <SketchRect seedKey="vs/panel" x={330} y={100} w={136} h={196} rounded stroke={step === 'wrong' || step === 'chat' ? danger : INK} strokeWidth={step === 'wrong' || step === 'chat' ? 2.2 : 1.6} />

      {step === 'shelf' ? (
        <>
          <T x={398} y={132} weight={700}>
            embed
          </T>
          <T x={398} y={164} fill={accent} weight={600}>
            ครั้งเดียว
          </T>
          <T x={398} y={198} fill={MUTED}>
            เก็บการ์ด
          </T>
          <T x={398} y={226} fill={MUTED}>
            ไว้ใช้
          </T>
        </>
      ) : null}

      {step === 'cost' ? (
        <>
          <T x={398} y={126} weight={700}>
            token
          </T>
          <T x={398} y={150} fill={MUTED}>
            input
          </T>
          <SketchRect seedKey="vs/meter" x={344} y={168} w={108} h={20} rounded stroke={INK} strokeWidth={1.3} />
          <SketchRect seedKey="vs/meterfill" x={346} y={170} w={74} h={16} rounded stroke={accent} strokeWidth={0} fill={accent} fillOpacity={0.5} />
          <T x={398} y={208} fill={accent} weight={600}>
            จ่ายครั้งเดียว
          </T>
          <T x={398} y={236} fill={MUTED}>
            ใช้ซ้ำ
          </T>
        </>
      ) : null}

      {step === 'store' ? (
        <>
          <T x={398} y={128} weight={700}>
            ข้อความ
          </T>
          <T x={398} y={158} fill={accent} weight={600}>
            + vector
          </T>
          <T x={398} y={190} fill={MUTED}>
            คู่กัน
          </T>
          <T x={398} y={222} fill={danger}>
            เก็บเดี่ยว
          </T>
          <T x={398} y={248} fill={danger} weight={600}>
            ไม่พอ ✗
          </T>
        </>
      ) : null}

      {step === 'same' ? (
        <>
          <T x={398} y={128} weight={700}>
            embed ซ้ำ
          </T>
          <T x={398} y={160} fill={accent} weight={600}>
            ค่าใกล้เดิม
          </T>
          <T x={398} y={194} fill={MUTED}>
            ไม่เป๊ะ
          </T>
          <T x={398} y={222} fill={MUTED}>
            เก็บไว้ใช้
          </T>
          <T x={398} y={248} fill={MUTED}>
            เลย
          </T>
        </>
      ) : null}

      {step === 'when' ? (
        <>
          <T x={398} y={126} weight={700}>
            เมื่อไรใหม่
          </T>
          <T x={398} y={154} fill={accent} weight={600}>
            ใหม่/แก้
          </T>
          <T x={398} y={178} fill={accent}>
            embed ใหม่
          </T>
          <T x={398} y={208} fill={ok}>
            เดิม
          </T>
          <T x={398} y={232} fill={ok}>
            ใช้ซ้ำ
          </T>
          <T x={398} y={260} fill={MUTED}>
            คำถามใหม่
          </T>
        </>
      ) : null}

      {step === 'wrong' ? (
        <>
          <T x={398} y={126} fill={danger} weight={700}>
            ค้นทุกครั้ง
          </T>
          <SketchEllipse seedKey="vs/cycle" cx={398} cy={166} w={64} h={44} stroke={danger} strokeWidth={2} dashed />
          <SketchArrow seedKey="vs/cyc1" x1={370} y1={180} x2={366} y2={170} stroke={danger} strokeWidth={1.8} />
          <SketchArrow seedKey="vs/cyc2" x1={426} y1={152} x2={430} y2={162} stroke={danger} strokeWidth={1.8} />
          <T x={398} y={210} fill={danger}>
            embed ใหม่
          </T>
          <T x={398} y={232} fill={danger}>
            ทั้งกอง
          </T>
          <T x={398} y={258} fill={danger} weight={600}>
            จ่ายซ้ำ
          </T>
        </>
      ) : null}

      {step === 'chat' ? (
        <>
          <T x={398} y={124} fill={danger} weight={700}>
            ส่งเข้าแชต
          </T>
          <SketchRect seedKey="vs/chat" x={342} y={140} w={112} h={60} rounded stroke={danger} strokeWidth={1.8} />
          <T x={398} y={164} mono>
            vector
          </T>
          <T x={398} y={186} mono fill={MUTED}>
            [ … ]
          </T>
          <T x={398} y={222} fill={danger} weight={700}>
            400 ✗
          </T>
          <T x={398} y={248} fill={MUTED}>
            content ต้อง
          </T>
          <T x={398} y={270} fill={MUTED}>
            เป็นข้อความ
          </T>
        </>
      ) : null}
    </Svg>
  );
}
