// Part 0's drawings: next-piece prediction, tokens, the generation loop, a tally of real runs, training and limits.
// Numbers in Predict and Loop bars are made up and say so; token splits and the tally come from real runs (parts/00-what-is-llm/research.md).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight}>
      {children}
    </text>
  );
}

function Box(props: { k: string; x: number; y: number; w: number; h: number; label?: ReactNode; on?: boolean; tone?: 'accent' | 'danger' | 'success'; dashed?: boolean; size?: number }) {
  const { k, x, y, w, h, label, on, tone = 'accent', dashed, size } = props;
  const colour = roleColour(tone);
  return (
    <g>
      <SketchRect seedKey={`p0/${k}`} x={x} y={y} w={w} h={h} rounded stroke={on ? colour : INK} strokeWidth={on ? 2.6 : 1.6} fill={on ? colour : undefined} dashed={dashed} />
      {label !== undefined ? (
        <T x={x + w / 2} y={y + h / 2} size={size}>
          {label}
        </T>
      ) : null}
    </g>
  );
}

function Arrow(props: { k: string; x1: number; y1: number; x2: number; y2: number; on?: boolean }) {
  const { k, on, ...at } = props;
  return <SketchArrow seedKey={`p0/${k}`} {...at} stroke={on ? roleColour('accent') : INK} strokeWidth={on ? 2.6 : 1.6} />;
}

function Figure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/** A made-up probability row: word, bar, percent. */
function Bar({ k, y, word, value, on }: { k: string; y: number; word: string; value: number; on?: boolean }) {
  return (
    <g>
      <T x={128} y={y} anchor="end">
        {word}
      </T>
      <Box k={k} x={142} y={y - 13} w={Math.max(8, value * 2.4)} h={26} on={on} />
      <T x={142 + Math.max(8, value * 2.4) + 12} y={y} anchor="start" size={16} fill={MUTED}>
        {value}%
      </T>
    </g>
  );
}

export function Predict({ step }: { step: 'whole' | 'guess' | 'large' }) {
  return (
    <Figure label="ข้อความเข้าโมเดล แล้วได้ส่วนถัดไป">
      <Box k="in" x={20} y={24} w={170} h={50} label="วันนี้อากาศ" />
      <Arrow k="in-m" x1={196} y1={49} x2={254} y2={49} />
      <Box k="model" x={260} y={24} w={180} h={50} label={step === 'large' ? 'LLM' : 'โมเดล'} on={step === 'large'} />
      <Arrow k="m-out" x1={350} y1={80} x2={350} y2={122} />
      {step === 'whole' ? <Box k="q" x={300} y={128} w={100} h={46} label="?" dashed size={24} /> : null}
      {step === 'guess' ? (
        <>
          <T x={230} y={144} weight={600}>
            ส่วนถัดไปน่าจะเป็น
          </T>
          <Bar k="b1" y={188} word="ดี" value={62} on />
          <Bar k="b2" y={226} word="ร้อน" value={30} />
          <Bar k="b3" y={264} word="โต๊ะ" value={1} />
          <T x={230} y={308} size={16} fill={MUTED}>
            ตัวเลขสมมติ
          </T>
        </>
      ) : null}
      {step === 'large' ? (
        <>
          <Box k="params" x={60} y={134} w={340} h={140} on />
          {Array.from({ length: 60 }, (_, i) => (
            <circle key={i} cx={82 + (i % 15) * 21} cy={156 + Math.floor(i / 15) * 22} r={4} fill={INK} />
          ))}
          <T x={230} y={252}>
            parameter หลายพันล้านตัว
          </T>
          <T x={230} y={308} size={16} fill={MUTED}>
            ฝึกจากข้อความมหาศาล
          </T>
        </>
      ) : null}
    </Figure>
  );
}

/** A row of token boxes with explicit widths, centred. */
function Strip({ k, y, tokens, widths, ids, on }: { k: string; y: number; tokens: string[]; widths: number[]; ids?: number[]; on?: boolean }) {
  const gap = 6;
  let x = (460 - widths.reduce((a, b) => a + b, 0) - gap * (widths.length - 1)) / 2;
  return (
    <g>
      {tokens.map((token, i) => {
        const at = x;
        x += widths[i] + gap;
        return (
          <g key={i}>
            <Box k={`${k}${i}`} x={at} y={y} w={widths[i]} h={46} label={token} on={on} />
            {ids ? (
              <>
                <Arrow k={`${k}a${i}`} x1={at + widths[i] / 2} y1={y + 52} x2={at + widths[i] / 2} y2={y + 92} />
                <T x={at + widths[i] / 2} y={y + 116} weight={700}>
                  {ids[i]}
                </T>
              </>
            ) : null}
          </g>
        );
      })}
    </g>
  );
}

const EN = ['I', 'love', 'learning', 'programming'];
const EN_W = [44, 68, 100, 140];
const TH = ['ฉ', 'ัน', 'ช', 'อบ', 'เรียน', 'เข', 'ียน', 'โปร', 'แกรม'];
const TH_W = [30, 34, 30, 36, 56, 34, 40, 46, 56];

export function Tokens({ mode }: { mode: 'blocks' | 'sub' | 'ids' | 'compare' }) {
  return (
    <Figure label="ข้อความถูกตัดเป็น token">
      {mode === 'blocks' ? (
        <>
          <Box k="sentence" x={80} y={50} w={300} h={50} label="ฉันชอบเรียนเขียนโปรแกรม" />
          <Arrow k="cut" x1={230} y1={108} x2={230} y2={180} on />
          <Strip k="th" y={190} tokens={TH} widths={TH_W} on />
        </>
      ) : null}
      {mode === 'sub' ? (
        <>
          <Box k="word" x={130} y={60} w={200} h={50} label="unbelievable" />
          <Arrow k="cut" x1={230} y1={118} x2={230} y2={188} on />
          <Strip k="sub" y={198} tokens={['un', 'bel', 'ievable']} widths={[80, 80, 130]} on />
          <T x={230} y={286}>
            1 คำ = 3 token
          </T>
        </>
      ) : null}
      {mode === 'ids' ? (
        <>
          <Strip k="en" y={80} tokens={EN} widths={EN_W} ids={[40, 3047, 7524, 23238]} />
          <T x={230} y={262}>
            โมเดลคำนวณกับตัวเลขแถวล่าง
          </T>
        </>
      ) : null}
      {mode === 'compare' ? (
        <>
          <T x={230} y={50} weight={600}>
            อังกฤษ: 27 ตัวอักษร = 4 token
          </T>
          <Strip k="en" y={76} tokens={EN} widths={EN_W} />
          <T x={230} y={198} weight={600}>
            ไทย: 23 ตัวอักษร = 9 token
          </T>
          <Strip k="th" y={224} tokens={TH} widths={TH_W} on />
        </>
      ) : null}
    </Figure>
  );
}

export function Loop({ step }: { step: 'all' | 'trace' | 'score' | 'append' | 'stop' | 'temp' }) {
  if (step === 'trace') {
    return (
      <Figure label="ข้อความยาวขึ้นรอบละหนึ่ง token">
        {['วันนี้อากาศ', 'วันนี้อากาศดี', 'วันนี้อากาศดีมาก', 'วันนี้อากาศดีมากครับ'].map((text, i) => (
          <g key={text}>
            <T x={20} y={52 + i * 76} anchor="start" size={16} fill={MUTED}>
              {i === 0 ? 'prompt' : `รอบ ${i}`}
            </T>
            <Box k={`t${i}`} x={110} y={28 + i * 76} w={190 + i * 40} h={48} label={text} on={i === 3} />
          </g>
        ))}
      </Figure>
    );
  }
  if (step === 'score') {
    return (
      <Figure label="ให้ความน่าจะเป็นกับ token ถัดไป">
        <Box k="text" x={130} y={24} w={200} h={50} label="วันนี้อากาศ" />
        <Arrow k="s" x1={230} y1={80} x2={230} y2={124} on />
        <Bar k="s1" y={152} word="ดี" value={62} on />
        <Bar k="s2" y={190} word="ร้อน" value={30} on />
        <Bar k="s3" y={228} word="แจ่มใส" value={7} on />
        <Bar k="s4" y={266} word="โต๊ะ" value={1} on />
        <T x={230} y={310} size={16} fill={MUTED}>
          ตัวเลขสมมติ
        </T>
      </Figure>
    );
  }
  if (step === 'temp') {
    return (
      <Figure label="temperature ต่ำและสูง">
        <T x={230} y={28} weight={600}>
          temperature ต่ำ
        </T>
        <Bar k="l1" y={66} word="ดี" value={96} on />
        <Bar k="l2" y={102} word="ร้อน" value={3} />
        <Bar k="l3" y={138} word="แจ่มใส" value={1} />
        <T x={230} y={182} weight={600}>
          temperature สูง
        </T>
        <Bar k="h1" y={220} word="ดี" value={45} on />
        <Bar k="h2" y={256} word="ร้อน" value={33} />
        <Bar k="h3" y={292} word="แจ่มใส" value={22} />
      </Figure>
    );
  }
  return (
    <Figure label="วงรอบการสร้างคำตอบ">
      <Box k="ctx" x={100} y={20} w={260} h={52} label={step === 'append' ? 'วันนี้อากาศ + ดี' : 'ข้อความที่มีตอนนี้'} on={step === 'append'} />
      <Arrow k="c1" x1={350} y1={78} x2={390} y2={138} />
      <Box k="score" x={300} y={146} w={140} h={52} label="ให้คะแนน" />
      <Arrow k="c2" x1={340} y1={204} x2={290} y2={248} />
      <Box k="pick" x={150} y={254} w={160} h={52} label="เลือก 1 token" on={step === 'append'} />
      <Arrow k="c3" x1={146} y1={262} x2={90} y2={204} on={step === 'append'} />
      <Box k="add" x={20} y={146} w={140} h={52} label="ต่อท้าย" on={step === 'append'} />
      <Arrow k="c4" x1={70} y1={138} x2={110} y2={78} on={step === 'append'} />
      {step === 'stop' ? <Box k="stop" x={178} y={146} w={104} h={52} label="จบ / ครบ" on tone="danger" /> : null}
      {step === 'stop' ? <Arrow k="c5" x1={228} y1={250} x2={220} y2={206} on /> : null}
    </Figure>
  );
}

/** The 20 real answers at each temperature. */
export function Tally() {
  const high: [string, number][] = [
    ['ส้มจี๊ด', 9],
    ['มีมี่', 2],
    ['อีก 9 ชื่อ ชื่อละ 1', 9],
  ];
  return (
    <Figure label="นับคำตอบชื่อแมว 20 ครั้ง">
      <T x={20} y={30} anchor="start" weight={600}>
        temperature 0
      </T>
      <T x={20} y={66} anchor="start">
        ส้มจี๊ด
      </T>
      <Box k="z" x={190} y={52} w={20 * 11} h={28} on />
      <T x={434} y={66} anchor="start">
        20
      </T>
      <T x={20} y={140} anchor="start" weight={600}>
        temperature 1.5
      </T>
      {high.map(([name, n], i) => (
        <g key={name}>
          <T x={20} y={180 + i * 44} anchor="start">
            {name}
          </T>
          <Box k={`h${i}`} x={190} y={166 + i * 44} w={n * 11} h={28} on />
          <T x={202 + n * 11} y={180 + i * 44} anchor="start">
            {n}
          </T>
        </g>
      ))}
    </Figure>
  );
}

export function Training({ step }: { step: 'all' | 'pretrain' | 'instruct' | 'use' }) {
  if (step === 'use') {
    return (
      <Figure label="เส้นเวลาและ training cutoff">
        <SketchLine seedKey="p0/time" x1={20} y1={160} x2={440} y2={160} stroke={INK} strokeWidth={1.8} />
        <SketchLine seedKey="p0/cut" x1={250} y1={90} x2={250} y2={230} stroke={roleColour('danger')} strokeWidth={2.8} />
        <T x={250} y={66} weight={600}>
          training cutoff
        </T>
        <Box k="known" x={34} y={102} w={190} h={44} label="อยู่ในข้อมูลฝึก" on tone="success" />
        <Box k="unknown" x={276} y={102} w={164} h={44} label="โมเดลไม่รู้" dashed />
        <Box k="prompt" x={276} y={210} w={164} h={44} label="ส่งใน prompt" on />
        <Arrow k="give" x1={358} y1={204} x2={358} y2={168} on />
        <T x={230} y={306} size={16} fill={MUTED}>
          เวลา →
        </T>
      </Figure>
    );
  }
  return (
    <Figure label="ขั้นตอนการฝึกโมเดล">
      <Box k="data" x={90} y={14} w={280} h={46} label="ข้อความจำนวนมหาศาล" on={step === 'pretrain'} />
      <Arrow k="a1" x1={230} y1={66} x2={230} y2={90} />
      <Box k="pre" x={130} y={96} w={200} h={46} label="pretraining" on={step === 'pretrain'} />
      <Arrow k="a2" x1={230} y1={148} x2={230} y2={172} />
      <Box k="tune" x={90} y={178} w={280} h={46} label="ฝึกให้ทำตามคำสั่ง" on={step === 'instruct'} />
      <Arrow k="a3" x1={230} y1={230} x2={230} y2={266} />
      {step === 'instruct' ? <Box k="human" x={354} y={96} w={92} h={46} label="จากคน" on /> : null}
      {step === 'instruct' ? <Arrow k="a4" x1={396} y1={148} x2={354} y2={174} on /> : null}
      <Box k="chat" x={130} y={272} w={200} h={46} label="โมเดลแชท" />
    </Figure>
  );
}

export function Limits({ step }: { step: 'all' | 'memory' | 'window' | 'halluc' | 'tools' }) {
  if (step === 'memory') {
    return (
      <Figure label="สองคำขอแยกกัน โมเดลจำไม่ได้">
        <T x={20} y={24} anchor="start" weight={600}>
          คำขอที่ 1
        </T>
        <Box k="q1" x={20} y={42} w={300} h={44} label="ฉันชื่อมะลิ จำไว้นะ" />
        <Box k="r1" x={100} y={94} w={340} h={44} label="ได้เลยค่ะ คุณมะลิ" />
        <SketchLine seedKey="p0/split" x1={20} y1={164} x2={440} y2={164} stroke={roleColour('danger')} strokeWidth={2.4} dashed />
        <T x={20} y={196} anchor="start" weight={600}>
          คำขอที่ 2
        </T>
        <Box k="q2" x={20} y={214} w={300} h={44} label="ฉันชื่ออะไร" />
        <Box k="r2" x={100} y={266} w={340} h={44} label="ฉันไม่ทราบชื่อของคุณครับ" on tone="danger" />
      </Figure>
    );
  }
  if (step === 'window') {
    return (
      <Figure label="ข้อความทั้งหมดรวมคำตอบอยู่ใน context window เดียว">
        <T x={190} y={26} weight={600}>
          context window
        </T>
        <Box k="win" x={20} y={46} w={340} h={250} on />
        <Box k="old" x={40} y={66} w={300} h={64} label="บทสนทนาเก่า" />
        <Box k="new" x={40} y={142} w={300} h={50} label="prompt ใหม่" />
        <Box k="ans" x={40} y={204} w={300} h={50} label="คำตอบ" dashed />
        <T x={404} y={160} size={16}>
          งบ token
        </T>
        <T x={404} y={188} size={16}>
          เดียวกัน
        </T>
      </Figure>
    );
  }
  if (step === 'halluc') {
    return (
      <Figure label="คำถามเดียวได้ประวัติสองแบบที่ขัดกัน">
        <Box k="q" x={50} y={16} w={360} h={46} label="ประวัติสะพานข้าวหลามทอง?" />
        <Arrow k="h1" x1={150} y1={68} x2={110} y2={104} />
        <Arrow k="h2" x1={310} y1={68} x2={350} y2={104} />
        <Box k="a1" x={14} y={112} w={206} h={168} on tone="danger" />
        <Box k="a2" x={240} y={112} w={206} h={168} on tone="danger" />
        {['ครั้งที่ 1', 'สะพานไม้โบราณ', 'อ.ท่าวังผา', 'ราวปี 2499'].map((line, i) => (
          <T key={line} x={117} y={138 + i * 38} weight={i === 0 ? 600 : undefined}>
            {line}
          </T>
        ))}
        {['ครั้งที่ 2', 'สร้างขึ้นใหม่', 'อ.เมืองน่าน', 'ไม่ใช่ของโบราณ'].map((line, i) => (
          <T key={line} x={343} y={138 + i * 38} weight={i === 0 ? 600 : undefined}>
            {line}
          </T>
        ))}
        <T x={230} y={310} size={16} fill={MUTED}>
          ชื่อสะพานนี้เราแต่งขึ้นเอง
        </T>
      </Figure>
    );
  }
  if (step === 'tools') {
    return (
      <Figure label="โมเดลสร้างข้อความ โค้ดของเราเป็นคนลงมือ">
        <Box k="llm" x={20} y={40} w={150} h={56} label="โมเดล" />
        <Arrow k="ask" x1={176} y1={54} x2={284} y2={54} on />
        <Arrow k="back" x1={284} y1={84} x2={176} y2={84} />
        <T x={230} y={34} size={16}>
          ขอ
        </T>
        <T x={230} y={108} size={16}>
          ผล
        </T>
        <Box k="code" x={290} y={40} w={150} h={56} label="โค้ดของเรา" on />
        <Arrow k="do1" x1={340} y1={102} x2={250} y2={204} on />
        <Arrow k="do2" x1={382} y1={102} x2={382} y2={204} on />
        <Box k="clock" x={170} y={212} w={120} h={52} label="นาฬิกา" />
        <Box k="mail" x={322} y={212} w={118} h={52} label="อีเมล" />
      </Figure>
    );
  }
  return (
    <Figure label="ข้อจำกัดสี่ข้อ">
      {['จำข้ามคำขอไม่ได้', 'context window จำกัด', 'ตอบผิดอย่างมั่นใจ', 'ลงมือทำเองไม่ได้'].map((label, i) => (
        <Box key={label} k={`all${i}`} x={90} y={20 + i * 76} w={280} h={54} label={label} />
      ))}
    </Figure>
  );
}
