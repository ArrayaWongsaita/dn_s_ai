// Part 56's drawings: the two jobs of sqlite-vec (memory store in Part 50, document chunks here),
// the ledger-versus-card-box file split, and the vec_chunks row with its metadata and attached text.
// Labels are 17–20 px in a 480-wide viewBox: on a phone that is about 12.8–15 px.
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

function Card({ x, y, w, h, title, sub, lit, dim, danger }: { x: number; y: number; w: number; h: number; title: string; sub?: string; lit?: boolean; dim?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g opacity={dim ? 0.25 : 1}>
      <SketchRect seedKey={`p56/card/${title}/${sub ?? ''}`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={lit || danger ? 2.2 : 1.2} fill={lit ? accent : danger ? red : undefined} fillOpacity={lit || danger ? 0.08 : undefined} />
      <T x={x + 10} y={y + (sub ? 15 : h / 2)} anchor="start" size={17} weight={lit || danger ? 600 : undefined} fill={danger ? red : INK}>
        {title}
      </T>
      {sub ? (
        <T x={x + 10} y={y + 34} anchor="start" size={17} fill={MUTED}>
          {sub}
        </T>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Opening: Part 50's memory cards, then this Part's chunk cards        */
/* ------------------------------------------------------------------ */

export type JobStep = 'memory' | 'chunk';

export function JobCards({ step }: { step: JobStep }) {
  const accent = roleColour('accent');
  const muted = MUTED;
  const chunk = step === 'chunk';
  return (
    <Svg label="กล่องบัตรดัชนีสองใบ: ใบหนึ่งเก็บ memory ของ Part 50 อีกใบเก็บการ์ด chunk ของ Part นี้">
      <T x={117} y={38} size={19} weight={700} fill={chunk ? muted : accent}>
        Part 50
      </T>
      <T x={363} y={38} size={19} weight={700} fill={chunk ? accent : muted}>
        Part นี้
      </T>

      <SketchRect seedKey="jc/left" x={12} y={62} w={210} h={214} rounded stroke={chunk ? MUTED : INK} strokeWidth={chunk ? 1.2 : 1.8} />
      <T x={117} y={86} size={18} weight={700} fill={chunk ? MUTED : INK}>
        memory_vectors
      </T>
      <Card x={30} y={104} w={174} h={38} title="memory: ชอบพิซซ่า" lit={!chunk} dim={chunk} />
      <Card x={30} y={152} w={174} h={38} title="memory: ไม่กินเผ็ด" lit={!chunk} dim={chunk} />
      <Card x={30} y={200} w={174} h={38} title="memory: ชอบกาแฟ" lit={!chunk} dim={chunk} />
      <T x={117} y={256} size={17} fill={chunk ? MUTED : accent}>
        เก็บ memory ของ store
      </T>

      <SketchRect seedKey="jc/right" x={258} y={62} w={210} h={214} rounded stroke={chunk ? INK : MUTED} strokeWidth={chunk ? 1.8 : 1.2} dashed={!chunk} />
      <T x={363} y={86} size={18} weight={700} fill={chunk ? INK : MUTED}>
        {chunk ? 'vec_chunks' : 'ยังไม่มีตาราง'}
      </T>
      {chunk ? (
        <>
          <Card x={276} y={104} w={174} h={44} title="chunk 1" sub="handbook · leave" lit />
          <Card x={276} y={158} w={174} h={44} title="chunk 2" sub="handbook · leave" lit />
          <Card x={276} y={212} w={174} h={44} title="chunk 3" sub="handbook" lit />
        </>
      ) : (
        <T x={363} y={176} size={18} fill={MUTED}>
          รอตารางใหม่
        </T>
      )}

      {chunk ? <SketchArrow seedKey="jc/arrow" x1={228} y1={168} x2={250} y2={168} stroke={accent} strokeWidth={2.2} /> : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: the ledger dev.db and the card box vectors.db              */
/* ------------------------------------------------------------------ */

export type FileStep = 'recall' | 'two' | 'folder' | 'version' | 'nodir';

export function FileDesk({ step }: { step: FileStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const dimLedger = step !== 'two' && step !== 'folder';
  const showLedger = step === 'two' || step === 'folder' || step === 'version' || step === 'nodir';
  const showFolder = step === 'folder' || step === 'nodir';
  const showLoad = step === 'recall' || step === 'version';
  const showVersions = step === 'version';
  const broken = step === 'nodir';

  return (
    <Svg label="สมุด dev.db ของ Prisma กับกล่องบัตรดัชนี vectors.db และกุญแจ better-sqlite3">
      {/* the Prisma ledger */}
      {showLedger ? (
        <g opacity={dimLedger ? 0.45 : 1}>
          <SketchRect seedKey="fd/ledger" x={14} y={108} w={196} h={142} rounded stroke={INK} strokeWidth={1.8} />
          <T x={112} y={130} size={19} weight={700}>
            สมุด dev.db
          </T>
          <T x={112} y={152} size={17} fill={MUTED}>
            Prisma · รายจ่าย
          </T>
          <SketchLine seedKey="fd/rule1" x1={28} y1={172} x2={196} y2={172} stroke={MUTED} strokeWidth={1} />
          <SketchLine seedKey="fd/rule2" x1={28} y1={194} x2={196} y2={194} stroke={MUTED} strokeWidth={1} />
          <SketchLine seedKey="fd/rule3" x1={28} y1={216} x2={196} y2={216} stroke={MUTED} strokeWidth={1} />
          <T x={112} y={234} size={17} fill={MUTED}>
            ตารางรายจ่าย
          </T>
        </g>
      ) : null}

      {/* the folder around the vector file */}
      {showFolder ? (
        <>
          <SketchRect seedKey="fd/folder" x={232} y={76} w={240} h={196} rounded stroke={broken ? danger : accent} strokeWidth={broken ? 2.4 : 1.8} dashed={broken} fill={broken ? danger : accent} fillOpacity={0.06} />
          <T x={250} y={62} anchor="start" size={17} fill={broken ? danger : accent} weight={600}>
            {broken ? 'ไม่มีโฟลเดอร์ data ✗' : 'โฟลเดอร์ data/'}
          </T>
        </>
      ) : null}

      {/* the vector file: a card box */}
      <SketchRect seedKey="fd/box" x={246} y={94} w={214} h={170} rounded stroke={broken ? danger : INK} strokeWidth={broken ? 2.2 : 1.8} dashed={broken} />
      <T x={353} y={116} size={20} weight={700} fill={broken ? danger : INK}>
        vectors.db
      </T>
      <T x={353} y={140} size={17} fill={MUTED}>
        กล่องบัตรดัชนี
      </T>
      {broken ? (
        <>
          <SketchLine seedKey="fd/x1" x1={306} y1={170} x2={400} y2={230} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="fd/x2" x1={400} y1={170} x2={306} y2={230} stroke={danger} strokeWidth={2.4} />
          <T x={353} y={248} size={17} fill={danger} weight={600}>
            เปิดไม่ได้
          </T>
        </>
      ) : (
        <>
          <Card x={262} y={156} w={182} h={30} title="การ์ด 1 · embedding" />
          <Card x={262} y={194} w={182} h={30} title="การ์ด 2 · embedding" />
        </>
      )}

      {/* the key: better-sqlite3 opens the file */}
      {step !== 'nodir' ? (
        <g opacity={step === 'version' ? 0.4 : 1}>
          <SketchEllipse seedKey="fd/keyring" cx={252} cy={290} w={16} h={16} stroke={step === 'recall' ? accent : INK} strokeWidth={2} />
          <SketchLine seedKey="fd/keyline" x1={260} y1={290} x2={284} y2={290} stroke={step === 'recall' ? accent : INK} strokeWidth={2} />
          <T x={300} y={290} anchor="start" size={17} fill={step === 'recall' ? accent : INK} weight={step === 'recall' ? 600 : undefined}>
            กุญแจ better-sqlite3
          </T>
        </g>
      ) : null}

      {/* the extension loaded into this connection */}
      {showLoad ? (
        <>
          <SketchRect seedKey="fd/load" x={246} y={54} w={214} h={28} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.1} />
          <T x={353} y={68} size={17} mono fill={accent} weight={700}>
            sqliteVec.load(db)
          </T>
        </>
      ) : null}

      {/* versions */}
      {showVersions ? (
        <>
          <SketchRect seedKey="fd/v1" x={14} y={310} w={196} h={32} rounded stroke={ok} strokeWidth={2} fill={ok} fillOpacity={0.08} />
          <T x={112} y={326} size={17} mono fill={ok} weight={700}>
            SQLite 3.54.1
          </T>
          <SketchRect seedKey="fd/v2" x={246} y={310} w={214} h={32} rounded stroke={ok} strokeWidth={2} fill={ok} fillOpacity={0.08} />
          <T x={353} y={326} size={17} mono fill={ok} weight={700}>
            sqlite-vec v0.1.9
          </T>
        </>
      ) : null}

      {step === 'two' ? (
        <>
          <SketchLine seedKey="fd/split" x1={224} y1={116} x2={224} y2={250} stroke={danger} strokeWidth={2} dashed />
          <T x={240} y={318} anchor="start" size={17} fill={danger} weight={600}>
            คนละไฟล์
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: one vec_chunks row as a labelled card                      */
/* ------------------------------------------------------------------ */

export type TableStep = 'row' | 'meta' | 'aux' | 'dim' | 'wrongdim' | 'drop';

function FieldRow({ y, name, value, lit, danger, mono = true }: { y: number; name: string; value?: ReactNode; lit?: boolean; danger?: boolean; mono?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const colour = danger ? red : lit ? accent : INK;
  return (
    <g>
      <T x={44} y={y} anchor="start" size={17} mono={mono} fill={colour} weight={lit || danger ? 700 : undefined}>
        {name}
      </T>
      {value !== undefined ? (
        <T x={250} y={y} anchor="start" size={17} mono={mono} fill={colour} weight={lit || danger ? 700 : undefined}>
          {value}
        </T>
      ) : null}
    </g>
  );
}

export function VecTable({ step }: { step: TableStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const metaLit = step === 'meta';
  const auxLit = step === 'aux';
  const dimLit = step === 'dim' || step === 'wrongdim';
  const wrong = step === 'wrongdim';
  const dropped = step === 'drop';
  const rowLit = step === 'row';

  return (
    <Svg label="แถวหนึ่งของ vec_chunks: rowid, embedding float[1024], source, category และ +text">
      <SketchRect seedKey="vt/table" x={16} y={40} w={448} h={252} rounded stroke={INK} strokeWidth={1.8} />
      <T x={32} y={64} anchor="start" size={19} weight={700}>
        vec_chunks
      </T>
      <T x={448} y={64} anchor="end" size={17} fill={MUTED}>
        ตาราง vec0
      </T>

      {!dropped ? (
        <>
          <SketchRect seedKey="vt/row" x={28} y={84} w={424} h={164} rounded stroke={rowLit ? accent : MUTED} strokeWidth={rowLit ? 2 : 1.2} fill={rowLit ? accent : undefined} fillOpacity={rowLit ? 0.06 : undefined} />
          <SketchRect seedKey="vt/rid" x={36} y={92} w={92} h={26} rounded stroke={INK} strokeWidth={1.2} />
          <T x={82} y={105} size={17} mono weight={700}>
            rowid: 1
          </T>

          <T x={44} y={136} anchor="start" size={15} mono>
            embedding float[1024]
          </T>
          <SketchRect seedKey="vt/vec" x={300} y={122} w={140} h={28} rounded stroke={dimLit ? (wrong ? danger : accent) : INK} strokeWidth={dimLit ? 2.2 : 1.2} fill={dimLit ? (wrong ? danger : accent) : undefined} fillOpacity={dimLit ? 0.08 : undefined} />
          {[312, 328, 414, 430].map((x, i) => (
            <SketchLine key={i} seedKey={`vt/vline/${i}`} x1={x + 6} y1={127} x2={x - 4} y2={145} stroke={dimLit ? (wrong ? danger : accent) : MUTED} strokeWidth={0.8} />
          ))}
          <T x={370} y={136} size={17} mono fill={dimLit ? (wrong ? danger : accent) : INK} weight={700}>
            1024
          </T>

          <FieldRow y={172} name="source" value="handbook" lit={metaLit} />
          <FieldRow y={202} name="category" value="leave" lit={metaLit} />
          <FieldRow y={232} name="+text" value="ลาพักร้อน 10 วัน" lit={auxLit} />
        </>
      ) : (
        <>
          <T x={240} y={150} size={22} fill={danger} weight={700}>
            2 แถว → 0 แถว
          </T>
          <SketchArrow seedKey="vt/drop" x1={240} y1={176} x2={240} y2={216} stroke={danger} strokeWidth={2.6} />
          <T x={240} y={232} size={17} mono fill={danger} weight={700}>
            DROP TABLE
          </T>
        </>
      )}

      {step === 'row' ? (
        <T x={240} y={312} size={18} fill={accent} weight={600}>
          1 แถว = 1 การ์ด chunk
        </T>
      ) : null}
      {step === 'meta' ? (
        <T x={240} y={312} size={18} fill={accent} weight={700}>
          source / category → WHERE ✓ (Part 58)
        </T>
      ) : null}
      {step === 'aux' ? (
        <>
          <T x={240} y={306} size={18} fill={ok} weight={700}>
            +text → SELECT ✓
          </T>
          <T x={240} y={332} size={18} fill={danger} weight={700}>
            → WHERE ✗ · ไม่ต้อง JOIN
          </T>
        </>
      ) : null}
      {step === 'dim' ? (
        <T x={240} y={312} size={18} fill={accent} weight={700}>
          1024 ช่อง = mistral-embed
        </T>
      ) : null}
      {step === 'wrongdim' ? (
        <>
          <T x={240} y={312} size={18} fill={danger} weight={700}>
            ใส่ 8 ช่องไม่ได้ ✗
          </T>
          <T x={240} y={338} size={17} mono fill={danger}>
            Expected 1024 but received 8
          </T>
        </>
      ) : null}
    </Svg>
  );
}
