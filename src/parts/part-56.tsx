import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { CardsHome, OpenStack, Row, TwoFiles } from '../visuals/part-56';
import { listings, meta, outputs, topics } from './part-56.data';

const FILE = 'ไฟล์ใหม่: data/vectors.db';
const TABLE = 'ตาราง vec_chunks';

export default function Part56() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="56-001"
        section="Opening"
        title={<>sqlite-vec: ฐานข้อมูลเก็บ vector</>}
        body={<>จบ Part นี้ คุณมี <C>data/vectors.db</C> กับตาราง <C>vec_chunks</C> พร้อมรับการ์ด chunk จาก Part 55</>}
      />
      <Explain
        id="56-002"
        section="Opening"
        title={<>การ์ด chunk อยู่แต่ใน array</>}
        body={<>Part 55 ตัดคู่มือเป็นการ์ด 5 ใบไว้ใน array — พอสคริปต์จบ การ์ดหายหมด เพราะยังไม่มีอะไรลงดิสก์</>}
        visual={<CardsHome step="ram" />}
      />
      <Explain
        id="56-003"
        section="Opening"
        title={<>ไฟล์ SQLite เก็บการ์ดไว้ได้</>}
        body={<>Part 50 เก็บ memory ลงไฟล์ SQLite ไปแล้ว การ์ด chunk ก็เก็บแบบเดียวกันได้: ไฟล์หนึ่งไฟล์กับตาราง <C>vec0</C></>}
        visual={<CardsHome step="file" />}
      />

      {/* ---------------- Topic 1: the new file ---------------- */}
      <Topic id="56-004" section={FILE} topic="file" title={<>ไฟล์ใหม่: data/vectors.db</>} body={<>แยกจากไฟล์ที่ Prisma ดูแล</>} visual={<TwoFiles />} />
      <Explain
        id="56-005"
        section={FILE}
        phase="know"
        title={<>ทำไมต้องแยกไฟล์จาก dev.db</>}
        body={<>Prisma ดูแล <C>prisma/dev.db</C> ของตารางรายจ่าย แต่สร้างตาราง <C>vec0</C> ให้ไม่ได้ เวกเตอร์จึงต้องมีไฟล์ของตัวเอง</>}
        visual={<TwoFiles blocked />}
      />
      <Code
        id="56-006"
        section={FILE}
        phase="know"
        title={<>เปิดไฟล์แล้วโหลดส่วนขยาย</>}
        body={<>สามขั้นก่อนสร้างตาราง: สร้างโฟลเดอร์ เปิดไฟล์ แล้วโหลดส่วนขยายเข้าไปในคอนเนกชันนั้น</>}
        snippet="open"
        lines={[[1, 3], [16, 19]]}
      />
      <Explain
        id="56-007"
        section={FILE}
        phase="parts"
        title={<>อย่างที่ 1: โฟลเดอร์ data ต้องมีก่อน</>}
        body={<><C>new Database</C> สร้างไฟล์ให้ แต่ไม่สร้างโฟลเดอร์ให้ — ถ้า <C>data/</C> ยังไม่มี ต้องเรียก <C>mkdirSync</C> ก่อน</>}
        visual={<OpenStack lit="folder" />}
      />
      <Explain
        id="56-008"
        section={FILE}
        phase="parts"
        title={<>อย่างที่ 2: new Database เปิดไฟล์</>}
        body={<><C>new Database("data/vectors.db")</C> เปิดไฟล์ขึ้นมา และสร้างให้ถ้ายังไม่มี — ไฟล์ใหม่จึงยังไม่มีตารางข้างใน</>}
        visual={<OpenStack lit="file" />}
      />
      <Explain
        id="56-009"
        section={FILE}
        phase="parts"
        title={<>อย่างที่ 3: load ส่วนขยายเข้าคอนเนกชัน</>}
        body={<><C>sqliteVec.load(db)</C> เพิ่ม <C>vec0</C> ให้คอนเนกชันนี้ — ลืมแล้วสั่งสร้างตารางจะได้ <C>no such module: vec0</C></>}
        visual={<OpenStack lit="load" />}
      />
      <Example
        id="56-010"
        section={FILE}
        phase="example"
        title={<>ของจริง: สอง version</>}
        body={<>ถามสองฟังก์ชัน: <C>sqlite_version()</C> ของ SQLite, <C>vec_version()</C> ของส่วนขยาย — ได้ทั้งคู่แปลว่าโหลดสำเร็จ</>}
        snippet="open"
        lines={[[21, 25], [27, 28]]}
      />
      <Error
        id="56-011"
        section={FILE}
        phase="watchout"
        title={<>ไม่มีโฟลเดอร์ data: เปิดไฟล์ไม่ติด</>}
        cause={<><C>new Database</C> ไม่สร้างโฟลเดอร์ให้</>}
        fix={<>เรียก <C>{'fs.mkdirSync("data", { recursive: true })'}</C> ก่อน</>}
        blocks={[outputs.noDir]}
      />

      {/* ---------------- Topic 2: the table ---------------- */}
      <Topic id="56-012" section={TABLE} topic="table" title={<>ตาราง vec_chunks</>} body={<>หนึ่งแถว หนึ่งการ์ด chunk</>} visual={<Row />} />
      <Explain
        id="56-013"
        section={TABLE}
        phase="know"
        title={<>หนึ่งแถวเก็บการ์ดหนึ่งใบ</>}
        body={<>แถวหนึ่งมีการ์ดหนึ่งใบ: <C>rowid</C> เป็นเลขแถว, <C>embedding</C> เก็บเวกเตอร์, ที่เหลือเป็นป้ายกับข้อความของการ์ดนั้น</>}
        visual={<Row lit="card" />}
      />
      <Code
        id="56-014"
        section={TABLE}
        phase="know"
        title={<>สร้างตารางด้วย vec0 ไม่ใช่ CREATE TABLE</>}
        body={<>ตารางแบบนี้ส่วนขยายเป็นคนดูแลแถวให้ จึงต้องประกาศ <C>USING vec0</C> แล้วตามด้วยรายชื่อคอลัมน์ของเรา</>}
        snippet="open"
        lines={[[34, 42]]}
        highlight={[[36, 36]]}
      />
      <Explain
        id="56-015"
        section={TABLE}
        phase="parts"
        title={<>อย่างที่ 1: embedding float[1024]</>}
        body={<>เวกเตอร์ของ <C>mistral-embed</C> มี 1024 ช่อง ตารางจึงประกาศ <C>float[1024]</C> ไว้ตายตัว — ขนาดอื่นใส่ลงไม่ได้</>}
        visual={<Row lit="dim" />}
      />
      <Explain
        id="56-016"
        section={TABLE}
        phase="parts"
        title={<>อย่างที่ 2: source/category เป็นป้าย</>}
        body={<>สองคอลัมน์นี้เก็บข้อความสั้น ๆ ที่เราติดให้การ์ด และ Part 58 จะใช้กรองตอนค้น</>}
        visual={<Row lit="meta" />}
      />
      <Explain
        id="56-017"
        section={TABLE}
        phase="parts"
        title={<>อย่างที่ 3: +text ข้อความแนบในแถวเดียว</>}
        body={<>Part 50 แยกข้อความไว้อีกตารางแล้ว <C>JOIN</C> กลับ — ที่นี่ <C>+text</C> อยู่ในแถวเดียว อ่านใน <C>SELECT</C> ได้ แต่กรองใน <C>WHERE</C> ไม่ได้</>}
        visual={<Row lit="aux" />}
      />
      <Output
        id="56-018"
        section={TABLE}
        phase="example"
        title={<>ของจริง: ห้าคอลัมน์ที่ได้</>}
        body={<><C>table_info</C> คืนห้าคอลัมน์ตามลำดับนี้ — คอลัมน์สุดท้ายชื่อ <C>text</C> ไม่มี <C>+</C> นำหน้า</>}
        snippet="create"
        notice={<>ผลรันจริง — ยุบรายละเอียดแต่ละแถว (…)</>}
      />
      <Error
        id="56-019"
        section={TABLE}
        phase="watchout"
        title={<>ขนาดไม่ตรง: ใส่เวกเตอร์ไม่ได้</>}
        cause={<>ตารางประกาศ <C>float[1024]</C> แต่เวกเตอร์ที่ส่งมามี 8 ช่อง</>}
        fix={<>ประกาศ <C>float[N]</C> ให้ตรงกับโมเดลที่ embed</>}
        blocks={[outputs.wrongDim]}
      />
      <Error
        id="56-020"
        section={TABLE}
        phase="watchout"
        title={<>รันไฟล์ setup ซ้ำ: แถวหายหมด</>}
        symptom={<>มี 2 แถว รันซ้ำแล้วเหลือ 0</>}
        cause={<>โค้ดสร้างตารางมี <C>DROP TABLE IF EXISTS</C> อยู่ด้วย</>}
        fix={<>รันครั้งเดียวตอนตั้ง; มีข้อมูลแล้วอย่ารันซ้ำ</>}
        blocks={[outputs.rerunDrop]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="56-021"
        section="Closing"
        title={<>Part 50 กับ Part นี้</>}
        left={<><B>Part 50</B>: ข้อความอยู่อีกตาราง ต้อง <C>JOIN</C></>}
        right={<><B>Part นี้</B>: <C>+text</C> อยู่ในแถวเดียว ไม่ต้อง <C>JOIN</C></>}
        takeaway={<>แยกเมื่อต้อง JOIN; รวมเมื่ออ่านพร้อมกัน</>}
      />
      <Summary
        id="56-022"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิดไฟล์ + โหลดส่วนขยาย + เช็ก version</>,
          <><C>mkdirSync</C> ก่อนเปิดไฟล์</>,
          <>สร้าง <C>vec_chunks</C> ด้วย <C>vec0</C></>,
          <><C>+text</C> อยู่ในแถวเดียว ไม่ต้อง <C>JOIN</C></>,
          <>ระวัง <C>DROP</C> ล้างแถว</>,
        ]}
      />
      <Sources
        id="56-023"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/asg017/sqlite-vec">sqlite-vec: README — vector search extension for SQLite (github.com/asg017/sqlite-vec)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/js.html">sqlite-vec docs: JavaScript — sqliteVec.load(db) กับ better-sqlite3 (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec docs: vec0 virtual tables — metadata, auxiliary +text (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/api-reference.html">sqlite-vec docs: API reference — vec_version() (alexgarcia.xyz)</A>,
          <A href="https://www.sqlite.org/vtab.html">SQLite docs: The Virtual Table Mechanism — module ต้องลงทะเบียนกับ connection (sqlite.org)</A>,
          <A href="https://github.com/WiseLibs/better-sqlite3">better-sqlite3: README — synchronous SQLite for Node.js (github.com/WiseLibs/better-sqlite3)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/unsupported-database-features">Prisma docs: Unsupported database features — views/triggers ต้องแก้ migration เอง (prisma.io)</A>,
        ]}
      />
    </Deck>
  );
}
