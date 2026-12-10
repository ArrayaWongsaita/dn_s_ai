// Part 56's drawings: the chunk cards with no home and then in a file, the two database files
// (Prisma's and the new one), the three calls that open the file, and the vec_chunks row.
// Labels are 16–17 px in a 460-wide viewBox: on a phone that is about 12.5 px, the smallest the check page allows.
import type { ReactNode } from 'react';
import { SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Svg({ label, height, children }: { label: string; height: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 460 ${height}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Opening: the cards in memory, then the same cards in one file       */
/* ------------------------------------------------------------------ */

export function CardsHome({ step }: { step: 'ram' | 'file' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const file = step === 'file';
  return (
    <Svg height={300} label={file ? 'การ์ด chunk สามใบอยู่ในตาราง vec_chunks ของไฟล์ data/vectors.db' : 'การ์ด chunk สามใบอยู่ใน RAM ปิดโปรแกรมแล้วหาย'}>
      <SketchRect seedKey={`ch/${step}/frame`} x={34} y={16} w={392} h={240} rounded stroke={file ? INK : MUTED} strokeWidth={file ? 2 : 1.5} dashed={!file} />
      <T x={230} y={42} size={17} mono={file} weight={600} fill={file ? INK : MUTED}>
        {file ? 'data/vectors.db' : 'RAM'}
      </T>
      {file ? (
        <T x={230} y={70} fill={MUTED}>
          vec_chunks
        </T>
      ) : null}

      {[96, 150, 204].map((y, i) => (
        <g key={y}>
          <SketchRect seedKey={`ch/${step}/card/${i}`} x={62} y={y} w={336} h={42} rounded stroke={file ? accent : INK} strokeWidth={1.4} fill={file ? accent : undefined} fillOpacity={file ? 0.08 : undefined} />
          <T x={230} y={y + 21}>การ์ด chunk {i + 1}</T>
        </g>
      ))}

      <T x={230} y={282} fill={file ? ok : danger} weight={600}>
        {file ? 'ปิดโปรแกรมแล้วยังอยู่' : 'ปิดโปรแกรมแล้วหาย'}
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: Prisma's file and the new vector file                      */
/* ------------------------------------------------------------------ */

export function TwoFiles({ blocked }: { blocked?: boolean }) {
  const danger = roleColour('danger');
  return (
    <Svg height={220} label={blocked ? 'ไฟล์ prisma/dev.db ของ Prisma กับไฟล์ data/vectors.db ที่เก็บตาราง vec0 — Prisma สร้าง vec0 ไม่ได้' : 'ไฟล์สองไฟล์: prisma/dev.db ของ Prisma และ data/vectors.db ที่เก็บตาราง vec0'}>
      <SketchRect seedKey="tf/left" x={20} y={20} w={180} h={100} rounded stroke={INK} strokeWidth={1.8} />
      <T x={110} y={50} mono weight={600}>
        prisma/dev.db
      </T>
      <T x={110} y={76} fill={MUTED}>
        ตารางรายจ่าย
      </T>

      <SketchRect seedKey="tf/right" x={260} y={20} w={180} h={100} rounded stroke={INK} strokeWidth={1.8} />
      <T x={350} y={50} mono weight={600}>
        data/vectors.db
      </T>
      <T x={350} y={76} fill={MUTED}>
        ตาราง vec_chunks
      </T>

      <SketchLine seedKey="tf/link" x1={350} y1={120} x2={350} y2={150} stroke={INK} strokeWidth={1.2} />
      <SketchRect seedKey="tf/vec0" x={300} y={150} w={100} h={34} rounded stroke={INK} strokeWidth={1.6} />
      <T x={350} y={167} mono weight={600}>
        vec0
      </T>

      {blocked ? (
        <g>
          <SketchLine seedKey="tf/no" x1={206} y1={106} x2={296} y2={158} stroke={danger} strokeWidth={2} dashed />
          <SketchLine seedKey="tf/x1" x1={241} y1={122} x2={259} y2={140} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="tf/x2" x1={259} y1={122} x2={241} y2={140} stroke={danger} strokeWidth={2.4} />
        </g>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: the three calls, each on the thing it makes                */
/* ------------------------------------------------------------------ */

export type OpenLit = 'folder' | 'file' | 'load';

export function OpenStack({ lit }: { lit: OpenLit }) {
  const accent = roleColour('accent');
  const folderLit = lit === 'folder';
  const fileLit = lit === 'file';
  const badgeLit = lit === 'load';
  const edge = (on: boolean) => (on ? accent : INK);
  return (
    <Svg height={300} label="โฟลเดอร์ data/ เก็บไฟล์ vectors.db และคอนเนกชันที่โหลด vec0 เข้าไปแล้ว">
      <SketchRect seedKey="os/folder" x={24} y={18} w={208} h={96} rounded stroke={edge(folderLit)} strokeWidth={folderLit ? 2.4 : 1.6} fill={folderLit ? accent : undefined} fillOpacity={folderLit ? 0.08 : undefined} />
      <T x={40} y={38} anchor="start" weight={600} fill={folderLit ? accent : INK}>
        โฟลเดอร์ data/
      </T>

      <SketchRect seedKey="os/file" x={48} y={54} w={160} h={44} rounded stroke={edge(fileLit)} strokeWidth={fileLit ? 2.4 : 1.6} fill={fileLit ? accent : undefined} fillOpacity={fileLit ? 0.1 : undefined} />
      <T x={128} y={76} mono weight={600}>
        vectors.db
      </T>

      <SketchLine seedKey="os/arrow" x1={128} y1={116} x2={128} y2={146} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="os/conn" x={24} y={148} w={208} h={96} rounded stroke={INK} strokeWidth={1.6} />
      <T x={128} y={170} weight={600}>
        คอนเนกชัน
      </T>
      <SketchRect seedKey="os/badge" x={60} y={190} w={136} h={34} rounded stroke={badgeLit ? accent : INK} strokeWidth={badgeLit ? 2.4 : 1.6} fill={badgeLit ? accent : undefined} fillOpacity={badgeLit ? 0.12 : undefined} />
      <T x={128} y={207} mono weight={600} fill={badgeLit ? accent : INK}>
        vec0
      </T>

      <g>
        <T x={250} y={38} anchor="start" mono fill={folderLit ? accent : INK} weight={folderLit ? 600 : undefined}>
          mkdirSync
        </T>
        <T x={250} y={76} anchor="start" mono fill={fileLit ? accent : INK} weight={fileLit ? 600 : undefined}>
          new Database
        </T>
        <T x={250} y={207} anchor="start" mono fill={badgeLit ? accent : INK} weight={badgeLit ? 600 : undefined}>
          sqliteVec.load(db)
        </T>
      </g>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: one vec_chunks row                                         */
/* ------------------------------------------------------------------ */

export type RowLit = 'card' | 'dim' | 'meta' | 'aux';

export function Row({ lit }: { lit?: RowLit }) {
  const accent = roleColour('accent');
  const muted = MUTED;
  const all = lit === 'card';
  const name = (on: boolean) => (on || all ? accent : INK);
  const weight = (on: boolean) => (on || all ? 700 : undefined);
  return (
    <Svg height={262} label="แถวหนึ่งของตาราง vec_chunks: rowid, embedding float[1024], source, category และ +text">
      <SketchRect seedKey="row/frame" x={14} y={14} w={432} h={236} rounded stroke={INK} strokeWidth={1.8} />
      <T x={32} y={38} anchor="start" size={17} weight={700}>
        vec_chunks
      </T>
      <T x={430} y={38} anchor="end" fill={muted}>
        ตาราง vec0
      </T>

      {all ? <SketchRect seedKey="row/card" x={22} y={52} w={416} h={188} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.1} /> : null}
      {lit === 'meta' ? <SketchRect seedKey="row/meta" x={22} y={132} w={416} h={64} rounded stroke={accent} strokeWidth={1.8} fill={accent} fillOpacity={0.12} /> : null}
      {lit === 'aux' ? <SketchRect seedKey="row/aux" x={22} y={200} w={416} h={36} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.12} /> : null}

      {[92, 128, 164, 200].map((y) => (
        <SketchLine key={y} seedKey={`row/rule/${y}`} x1={26} y1={y} x2={434} y2={y} stroke={MUTED} strokeWidth={0.8} />
      ))}

      <T x={32} y={74} anchor="start" mono fill={name(false)} weight={weight(false)}>
        rowid
      </T>
      <T x={170} y={74} anchor="start" mono>
        1
      </T>

      <T x={32} y={110} anchor="start" mono fill={name(lit === 'dim')} weight={weight(lit === 'dim')}>
        embedding
      </T>
      <SketchRect seedKey="row/dim" x={166} y={96} w={176} h={28} rounded stroke={lit === 'dim' || all ? accent : INK} strokeWidth={lit === 'dim' ? 2.4 : 1.4} fill={lit === 'dim' || all ? accent : undefined} fillOpacity={lit === 'dim' || all ? 0.12 : undefined} />
      <T x={254} y={110} mono>
        float[1024]
      </T>

      <T x={32} y={146} anchor="start" mono fill={name(lit === 'meta')} weight={weight(lit === 'meta')}>
        source
      </T>
      <T x={170} y={146} anchor="start" fill={muted}>
        handbook
      </T>

      <T x={32} y={182} anchor="start" mono fill={name(lit === 'meta')} weight={weight(lit === 'meta')}>
        category
      </T>
      <T x={170} y={182} anchor="start" fill={muted}>
        leave
      </T>

      <T x={32} y={218} anchor="start" mono fill={name(lit === 'aux')} weight={weight(lit === 'aux')}>
        +text
      </T>
      <T x={170} y={218} anchor="start">
        ลาพักร้อน 10 วัน
      </T>
    </Svg>
  );
}
