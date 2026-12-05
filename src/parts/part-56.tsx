import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { FileDesk, JobCards, VecTable } from '../visuals/part-56';
import { listings, meta, outputs, topics } from './part-56.data';

const FILE = 'ไฟล์ใหม่: data/vectors.db';
const TABLE = 'ตาราง vec_chunks';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part56() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="56-001"
        section="Opening"
        title={<>sqlite-vec: ฐานข้อมูลเก็บ vector</>}
        body={<>จบ Part นี้ คุณมีตาราง <C>vec_chunks</C> ใน <C>data/vectors.db</C> สำหรับเก็บการ์ด chunk พร้อมข้อมูลกำกับ</>}
      />
      <Explain
        id="56-002"
        section="Opening"
        title={<>Part 50 เก็บ memory ลง SQLite ไปแล้ว</>}
        body={<><C>new Database</C> เปิดไฟล์ + <C>sqliteVec.load</C> เพิ่ม <C>vec0</C> ให้ store; วันนี้เอาแบบเดียวกันมาตั้งที่เก็บใหม่</>}
        visual={<JobCards step="memory" />}
      />
      <Explain
        id="56-003"
        section="Opening"
        title={<>Part นี้ตั้งกล่องใหม่ให้การ์ด chunk</>}
        body={<>การ์ด chunk จาก Part 55 มี <C>id/source/text</C>; Part นี้สร้าง <C>vec_chunks</C> ในไฟล์แยกเพื่อเก็บการ์ดพวกนี้</>}
        visual={<JobCards step="chunk" />}
      />

      {/* ---------------- Topic 1: file ---------------- */}
      <Topic id="56-004" section={FILE} topic="file" title={<>ไฟล์ใหม่: data/vectors.db</>} body={<>แยกจากสมุด dev.db ของ Prisma</>} visual={<FileDesk step="recall" />} />
      <Explain
        id="56-005"
        section={FILE}
        phase="know"
        title={<>เหมือน Part 50: เปิดไฟล์ + โหลด vec0</>}
        body={<><C>new Database</C> เปิดไฟล์; <C>sqliteVec.load(db)</C> เพิ่ม <C>vec0</C>; better-sqlite3 = กุญแจ; ลืม load = <C>no such module: vec0</C></>}
        visual={<FileDesk step="recall" />}
      />
      <Explain
        id="56-006"
        section={FILE}
        phase="parts"
        title={<>ต่อไป: 3 อย่างที่ยังใหม่</>}
        body={<>ไฟล์แยกจาก Prisma, โฟลเดอร์ data, และการเช็ก version</>}
        visual={<Flow steps={['1 แยกไฟล์', '2 โฟลเดอร์', '3 version']} />}
      />
      <Explain
        id="56-007"
        section={FILE}
        phase="parts"
        title={<>อย่างที่ 1: แยกไฟล์จาก Prisma</>}
        body={<>Prisma ดูแล <C>dev.db</C> (สมุดรายจ่าย); vector อยู่ <C>data/vectors.db</C>; Prisma schema แทนตาราง <C>vec0</C> ไม่ได้ จึงแยกไฟล์</>}
        visual={<FileDesk step="two" />}
      />
      <Explain
        id="56-008"
        section={FILE}
        phase="parts"
        title={<>อย่างที่ 2: โฟลเดอร์ data ต้องมีก่อน</>}
        body={<><C>new Database</C> สร้างไฟล์ให้ แต่ไม่สร้างโฟลเดอร์; <C>mkdirSync("data", {'{'} recursive: true {'}'})</C> ก่อนเปิด</>}
        visual={<FileDesk step="folder" />}
      />
      <Explain
        id="56-009"
        section={FILE}
        phase="parts"
        title={<>อย่างที่ 3: เช็กสอง version</>}
        body={<><C>sqlite_version()</C> คือ SQLite; <C>vec_version()</C> คือ sqlite-vec; ถ้า load ไม่สำเร็จ ตัวหลังจะไม่มี</>}
        visual={<FileDesk step="version" />}
      />
      <Example
        id="56-010"
        section={FILE}
        phase="example"
        title={<>เปิดจริง + เช็ก version</>}
        body={<>เปิด <C>data/vectors.db</C> โหลด sqlite-vec แล้วถาม version ทั้งสอง</>}
        snippet="open"
        lines={[[16, 19], [27, 28]]}
        notice={<>ผลรันจริงของบรรทัด version (…)</>}
      />
      <Explain
        id="56-011"
        section={FILE}
        phase="watchout"
        title={<>ต่อไป: 1 ข้อที่ทำให้เปิดไม่ติด</>}
        body={<>โฟลเดอร์ยังไม่มี</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="56-012"
        section={FILE}
        phase="watchout"
        title={<>โฟลเดอร์ data ไม่มี: เปิดไฟล์ไม่ได้</>}
        symptom={<>Cannot open database because the directory does not exist</>}
        cause={<><C>new Database</C> ไม่สร้างโฟลเดอร์ให้</>}
        fix={<><C>mkdirSync</C> ก่อน</>}
        blocks={[outputs.noDir]}
        visual={<FileDesk step="nodir" />}
      />

      {/* ---------------- Topic 2: table ---------------- */}
      <Topic id="56-013" section={TABLE} topic="table" title={<>ตาราง vec_chunks</>} body={<>หนึ่งแถว หนึ่งการ์ด chunk</>} visual={<VecTable step="row" />} />
      <Explain
        id="56-014"
        section={TABLE}
        phase="know"
        title={<>หนึ่งแถวเก็บอะไร</>}
        body={<>vector 1 ใบ + <C>source</C> จาก chunk + <C>category</C> ที่เราเติม + ข้อความแนบ; <C>rowid</C> คือเลขแถว</>}
        visual={<VecTable step="row" />}
      />
      <Code
        id="56-015"
        section={TABLE}
        phase="know"
        title={<>CREATE VIRTUAL TABLE</>}
        body={<>สร้างด้วยโมดูล <C>vec0</C> ไม่ใช่ <C>CREATE TABLE</C> ธรรมดา; <C>embedding float[1024]</C> คือ recall จาก Part 50</>}
        snippet="lesson"
        lines={[[34, 42]]}
        highlight={[[36, 36]]}
      />
      <Explain
        id="56-016"
        section={TABLE}
        phase="parts"
        title={<>ต่อไป: 3 อย่างของตารางนี้</>}
        body={<>ป้าย source/category, ข้อความแนบในแถวเดียว, และขนาดที่ต้องตรงโมเดล</>}
        visual={<Flow steps={['1 ป้าย', '2 ข้อความแนบ', '3 float[1024]']} />}
      />
      <Explain
        id="56-017"
        section={TABLE}
        phase="parts"
        title={<>อย่างที่ 1: source/category = metadata</>}
        body={<>ป้ายที่ใช้กรองใน <C>WHERE</C> ของการค้นหา vector ได้ (Part 58); รับ <C>TEXT/INTEGER/FLOAT/BOOLEAN</C></>}
        visual={<VecTable step="meta" />}
      />
      <Explain
        id="56-018"
        section={TABLE}
        phase="parts"
        title={<>อย่างที่ 2: +text = ข้อความแนบ</>}
        body={<>Part 50 แยกข้อความไว้ <C>memories</C> แล้ว JOIN rowid; ที่นี่ <C>+text</C> อยู่แถวเดียวกัน อ่านได้ ไม่ต้อง JOIN; ข้อความยาวจึงไม่กรอง</>}
        visual={<VecTable step="aux" />}
      />
      <Explain
        id="56-019"
        section={TABLE}
        phase="parts"
        title={<>อย่างที่ 3: float[1024] ต้องตรงโมเดล</>}
        body={<>Part 50/53 ใช้ 1024 ของ mistral-embed; ตารางประกาศ 1024 จึงรับ vector ขนาดอื่นไม่ได้</>}
        visual={<VecTable step="dim" />}
      />
      <Output
        id="56-020"
        section={TABLE}
        phase="example"
        title={<>ผลจริง: โครงตารางที่ได้</>}
        body={<>สร้าง <C>vec_chunks</C> แล้วดูโครงตารางด้วย <C>table_info</C>; <C>rowid</C> คือเลขแถวที่ใช้ JOIN/แก้/ลบ</>}
        snippet="create"
        notice={<>ผลรันจริง — ยุบแต่ละแถวและตัดรายละเอียด (…)</>}
      />
      <Explain
        id="56-021"
        section={TABLE}
        phase="watchout"
        title={<>ต่อไป: 2 ข้อที่ทำให้ตารางใช้ไม่ได้</>}
        body={<>ขนาดไม่ตรง กับรัน setup ซ้ำจนข้อมูลหาย</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="56-022"
        section={TABLE}
        phase="watchout"
        title={<>ขนาดไม่ตรง: ใส่/ค้นไม่ได้</>}
        symptom={<>Expected 1024 dimensions but received 8</>}
        cause={<>ตารางประกาศ 1024 แต่ vector มี 8</>}
        fix={<>ประกาศ <C>float[N]</C> ให้ตรงกับโมเดล</>}
        blocks={[outputs.wrongDim]}
        visual={<VecTable step="wrongdim" />}
      />
      <Error
        id="56-023"
        section={TABLE}
        phase="watchout"
        title={<>รันโค้ดสร้างตารางซ้ำ: DROP ล้างแถว</>}
        symptom={<>ทดลองใส่ 2 แถวแล้วรันซ้ำ: 2 → 0</>}
        cause={<><C>DROP TABLE IF EXISTS</C> อยู่ในโค้ดสร้างตาราง</>}
        fix={<>รัน CREATE ครั้งเดียว; หลังมีข้อมูลอย่ารันซ้ำ</>}
        blocks={[outputs.rerunDrop]}
        visual={<VecTable step="drop" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="56-024"
        section="Closing"
        title={<>Part 50 กับ Part นี้</>}
        left={<><B>Part 50</B>: แยก <C>memories</C> + <C>memory_vectors</C> JOIN rowid</>}
        right={<><B>Part นี้</B>: <C>vec0</C> ตารางเดียว <C>+text</C> อยู่ในแถว</>}
        takeaway={<>แยกตารางเมื่อ JOIN; ใช้ <C>+text</C> เมื่ออ่านพร้อมกัน</>}
      />
      <Summary
        id="56-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิด <C>data/vectors.db</C> + เช็ก version</>,
          <>แยกไฟล์จาก Prisma</>,
          <>สร้าง <C>vec_chunks</C> + metadata</>,
          <><C>+text</C> แนบข้อความ ไม่ต้อง JOIN</>,
          <>ต่อไป Part 57: insert + ค้นหา</>,
        ]}
      />
      <Sources
        id="56-026"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/asg017/sqlite-vec">sqlite-vec: README — vector search extension for SQLite (github.com/asg017/sqlite-vec)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/js.html">sqlite-vec docs: JavaScript — sqliteVec.load(db) กับ better-sqlite3 (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec docs: vec0 virtual tables — metadata, auxiliary +text (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.html">sqlite-vec docs: KNN queries — MATCH … k (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/api-reference.html">sqlite-vec docs: API reference — vec_version() (alexgarcia.xyz)</A>,
          <A href="https://www.sqlite.org/vtab.html">SQLite docs: The Virtual Table Mechanism — module ต้องลงทะเบียนกับ connection (sqlite.org)</A>,
          <A href="https://github.com/WiseLibs/better-sqlite3">better-sqlite3: README — synchronous SQLite for Node.js (github.com/WiseLibs/better-sqlite3)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/unsupported-database-features">Prisma docs: Unsupported database features — views/triggers ต้องแก้ migration เอง (prisma.io)</A>,
        ]}
      />
    </Deck>
  );
}
