import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { Bridge, Card7, ConflictCards, DriftTrap, FusedBoard, KeyDesk, RankTrap, SevenCards } from '../visuals/part-71';
import { listings, meta, outputs, topics } from './part-71.data';

const SEVEN = 'คลัง 7 ใบ กับสองการค้น';
const IDS = 'รวมสองกองด้วย id';
const READ = 'อ่านกองที่รวมแล้ว';
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part71() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="71-001"
        section="Opening"
        title={<>Hybrid search: รวมสองอันดับด้วย id</>}
        body={<>จบ Part นี้คุณรวมสองการค้นของคลัง 7 ใบเป็นกองเดียวด้วย id ได้ และบอกได้ว่ากองที่รวมแล้วยังไม่ใช่คำตอบ</>}
      />
      <Explain
        id="71-002"
        section="Opening"
        title={<>Part 61 รวมด้วยข้อความ; บทนี้รวมด้วย id</>}
        body={<>Part 61 รวม 5 ใบด้วยข้อความแล้วให้ครัวตอบ; คลังนี้มี 7 ใบ มีใบหนึ่งพูดสองเรื่อง และบทนี้หยุดที่อันดับ</>}
        visual={<Bridge step="now" />}
      />

      {/* ---------------- Topic 1: the 7-card box and the two lists ---------------- */}
      <Topic
        id="71-003"
        section={SEVEN}
        topic="seven"
        title={<>คลัง 7 ใบ กับสองการค้น</>}
        body={<>การ์ดชุดเดียวกัน สองวิธีเห็นไม่เท่ากัน</>}
        visual={<SevenCards step="box" />}
      />
      <Explain
        id="71-004"
        section={SEVEN}
        phase="know"
        title={<>การ์ดใบที่ 7 พูดสองเรื่อง</>}
        body={<>การ์ด 7 มีทั้งลาพักร้อน 15 วัน และ WFH 1 วัน; จึงมีคำที่ทั้งสองวิธีจับได้</>}
        visual={<Card7 />}
      />
      <Code
        id="71-005"
        section={SEVEN}
        phase="know"
        title={<>สร้างดัชนี 7 ใบ แล้วขอ 5 ใบ</>}
        body={<><C>buildDemoIndex</C> embed ทั้ง 7 ใบ; <C>searchDemo</C> embed คำถามแล้วขอ 5 ใบที่ใกล้สุด</>}
        snippet="lesson"
        lines={[[16, 19]]}
        highlight={[[18, 19]]}
      />
      <Explain
        id="71-006"
        section={SEVEN}
        phase="parts"
        title={<>กอง vector: 5 ใบที่ใกล้ที่สุด</>}
        body={<>ใบ 5, 7, 2, 1, 4 ตาม distance 0.5335 ถึง 0.6583 — น้อย = ใกล้</>}
        visual={<SevenCards step="vector" />}
      />
      <Explain
        id="71-007"
        section={SEVEN}
        phase="parts"
        title={<>กอง keyword: 5 ใบที่คะแนนสูงสุด</>}
        body={<>ใบ 5, 7, 2, 4, 6; คะแนน 0.45, 0.45, 0.27, 0.27, 0.27 — มาก = ตรง</>}
        visual={<SevenCards step="keyword" />}
      />
      <Code
        id="71-008"
        section={SEVEN}
        phase="parts"
        title={<>กอง keyword กรองคะแนน 0 ก่อน</>}
        body={<>การ์ดที่ไม่ตรงเลยได้ 0 คะแนน; <C>filter</C> จึงตัดออกก่อนจัดอันดับ — การ์ด 3 ไม่โผล่</>}
        snippet="lesson"
        lines={[[28, 30]]}
        highlight={[[28, 28]]}
      />
      <Explain
        id="71-009"
        section={SEVEN}
        phase="parts"
        title={<>สองกองไม่ใช่ชุดเดียวกัน</>}
        body={<>vector มีใบ 1 แต่ไม่มีใบ 6; keyword มีใบ 6 แต่ไม่มีใบ 1; ใบ 3 ไม่อยู่ทั้งสองกอง</>}
        visual={<SevenCards step="missing" />}
      />
      <Output
        id="71-010"
        section={SEVEN}
        phase="example"
        title={<>ผลจริง: สองอันดับของ WFH</>}
        body={<>ทั้งคู่วาง WFH ที่ 1 และการ์ดผสมที่ 2 — แต่ 5 ใบของสองกองไม่ใช่ชุดเดียวกัน</>}
        notice={<>ตัดอันดับ 3–5 ของแต่ละกอง (…)</>}
        snippet="lessonLists"
      />

      {/* ---------------- Topic 2: fusion by id ---------------- */}
      <Topic
        id="71-011"
        section={IDS}
        topic="ids"
        title={<>รวมสองกองด้วย id</>}
        body={<>การ์ดใบเดียวกันต้องมีเลขเดียวกันทั้งสองกอง</>}
        visual={<KeyDesk step="pair" />}
      />
      <Explain
        id="71-012"
        section={IDS}
        phase="know"
        title={<>การ์ดหนึ่งใบมีสองเลข</>}
        body={<>กอง vector เรียกเลขนี้ว่า <C>rowid</C>; กอง keyword เรียก <C>id</C> — ใบเดียวกันเพราะตอนเก็บเราเขียน id ลง rowid</>}
        visual={<KeyDesk step="labels" />}
      />
      <Code
        id="71-013"
        section={IDS}
        phase="know"
        title={<>ทำไม rowid = id</>}
        body={<>ตอน INSERT เราใส่ <C>BigInt(item.id)</C> ลง rowid (แบบ Part 57); rowid จึงเป็นเลขการ์ด</>}
        snippet="vectorStore"
        lines={[[52, 58]]}
        highlight={[[53, 53]]}
      />
      <Code
        id="71-014"
        section={IDS}
        phase="parts"
        title={<>ส่วนที่ 1: key ของแต่ละฝั่ง</>}
        body={<>ฝั่ง vector หยิบ <C>rowid</C>; ฝั่ง keyword หยิบ <C>id</C> — <C>rrf()</C> ใช้เลขนี้จับคู่ใบเดียวกัน</>}
        snippet="lesson"
        lines={[[43, 46]]}
        highlight={[[44, 45]]}
      />
      <Code
        id="71-015"
        section={IDS}
        phase="parts"
        title={<>ส่วนที่ 2: เปิดข้อความด้วย id</>}
        body={<>เอา id ไปหาในการ์ดด้วย <C>find</C> แล้วอ่าน <C>.text</C>; ถ้าไม่มีการ์ดเลขนั้นจะได้ <C>undefined</C></>}
        snippet="lesson"
        lines={[[49, 50]]}
        highlight={[[50, 50]]}
      />
      <Output
        id="71-016"
        section={IDS}
        phase="example"
        title={<>ผลจริง: กองรวม 3 ใบแรก</>}
        body={<>0.0328 [5] · 0.0323 [7] · 0.0317 [2] — แต้มเล็กใช้เรียงเท่านั้น; 5, 7, 2 มาจากสองกองทั้งคู่</>}
        notice={<>ตัดข้อความการ์ดที่เหลือ (…)</>}
        snippet="fused"
      />
      <Error
        id="71-017"
        section={IDS}
        phase="watchout"
        title={<>ใช้เลขอันดับเป็น id</>}
        symptom={<>3 ใบแรกกลายเป็นการ์ด 1, 2, 3</>}
        cause={<>1, 2, 3 คือช่องในลิสต์ ไม่ใช่ id ของการ์ด</>}
        fix={<>หยิบ <C>match.rowid</C> กับ <C>match.id</C> จากของจริง</>}
        visual={<RankTrap />}
      />
      <Output
        id="71-018"
        section={IDS}
        phase="watchout"
        title={<>ของจริง: อันดับ 1 กลายเป็นการ์ดผิด</>}
        body={<>0.0328 [1] ลาพักร้อน 10 วัน ขึ้นที่ 1 แทน WFH — ไม่มี error ให้เห็น</>}
        notice={<>{EXPERIMENT} · ตัดข้อความการ์ด (…)</>}
        snippet="wrongPosition"
      />
      <Error
        id="71-019"
        section={IDS}
        phase="watchout"
        title={<>คิดว่า rowid = id เสมอ</>}
        symptom={<>กองรวม 10 ใบ มี <C>undefined</C></>}
        cause={<>rowid เกิดตอน INSERT — คนละเลข = คนละใบ</>}
        fix={<>ผูก rowid กับ id ตอน insert</>}
        visual={<DriftTrap />}
      />
      <Output
        id="71-020"
        section={IDS}
        phase="watchout"
        title={<>ของจริง: 10 ใบ และ undefined</>}
        body={<>rowid 105 กับ id 5 ไม่ใช่ใบเดียวกัน; หัวกองเป็น 0.0164 [105] undefined</>}
        notice={<>{EXPERIMENT} · ตัดบางบรรทัด (…)</>}
        snippet="wrongRowid"
      />

      {/* ---------------- Topic 3: reading the fused board ---------------- */}
      <Topic
        id="71-021"
        section={READ}
        topic="read"
        title={<>อ่านกองที่รวมแล้ว</>}
        body={<>แต้มบอกอันดับ ไม่ได้บอกว่าการ์ดตอบคำถาม</>}
        visual={<FusedBoard step="table" />}
      />
      <Explain
        id="71-022"
        section={READ}
        phase="know"
        title={<>อ่านแต้ม: สองครั้ง ครั้งเดียว ศูนย์</>}
        body={<>5, 7, 2, 4 อยู่ทั้งสองกองได้สองครั้ง; 1 กับ 6 อยู่กองเดียวได้ครั้งเดียว; 3 ไม่อยู่ในกองไหนจึงได้ 0</>}
        visual={<FusedBoard step="scores" />}
      />
      <Explain
        id="71-023"
        section={READ}
        phase="know"
        title={<>สองใบแรกขัดกันเอง</>}
        body={<>ใบ 5 บอก WFH 2 วัน; ใบ 7 บอกลาพักร้อน 15 วัน และ WFH 1 วัน — RRF เห็นแค่อันดับ ไม่ได้อ่านการ์ด</>}
        visual={<ConflictCards />}
      />
      <Output
        id="71-024"
        section={READ}
        phase="example"
        title={<>ผลจริง: ตารางอันดับทั้ง 7 ใบ</>}
        body={<>การ์ด 5 กับ 7 อยู่อันดับ 1 กับ 2 ทั้งสองกอง; การ์ด 4 อยู่อันดับ 5 กับ 4</>}
        notice={<>{EXPERIMENT} · ตัดข้อความการ์ด (…)</>}
        snippet="cardTable"
      />
      <Error
        id="71-025"
        section={READ}
        phase="watchout"
        title={<>คิดว่า 3 ใบแรกคือคำตอบ</>}
        symptom={<>context สองใบแรกขัดกัน: 2 วัน กับ 1 วัน</>}
        cause={<>RRF เห็นแค่อันดับ ไม่ได้อ่านการ์ด</>}
        fix={<>อ่านการ์ดก่อน หรือให้ครัวจัดใหม่ (Part 72)</>}
        visual={<FusedBoard step="conflict" />}
      />
      <Output
        id="71-026"
        section={READ}
        phase="watchout"
        title={<>ของจริง: context ที่จะส่งครัว</>}
        body={<>[1] 2 วัน · [2] 15 วัน + WFH 1 · [3] ลาป่วย — สองใบแรกขัดกันเอง</>}
        notice={<>{EXPERIMENT} · ตัดข้อความการ์ด (…)</>}
        snippet="context"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="71-027"
        section="Closing"
        title={<>กองที่รวมแล้ว กับ คำตอบ</>}
        left={<><B>กองรวม</B>: 0.0328 [5] · 0.0323 [7]</>}
        right={<><B>คำตอบ</B>: อ่านใบ 5 กับ 7 แล้วเลือก 2 วัน</>}
        takeaway={<>อันดับ ≠ คำตอบ; Part 72 ให้ครัวอ่านการ์ด</>}
      />
      <Summary
        id="71-028"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>buildDemoIndex</C> + <C>searchDemo</C> บน 7 ใบ</>,
          <><C>rowid</C> = <C>id</C> ก่อนรวม</>,
          <>อ่านแต้มสองกอง/กองเดียว/หาย</>,
          <><C>RRF</C> ยังไม่ใช่คำตอบ</>,
          <>ต่อไป Part 72: จัดอันดับใหม่</>,
        ]}
      />
      <Sources
        id="71-029"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf">Cormack, Clarke, Buettcher. Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods (SIGIR 2009) (plg.uwaterloo.ca)</A>,
          <A href="https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion">Elasticsearch: Reciprocal rank fusion (rank_constant, rank_window_size) (elastic.co)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.md">sqlite-vec: KNN queries and vec0 virtual tables (rowid, k, distance) (alexgarcia.xyz)</A>,
          <A href="https://www.sqlite.org/rowidtable.html">SQLite: Rowid tables (rowid is not persistent unless INTEGER PRIMARY KEY) (sqlite.org)</A>,
        ]}
      />
    </Deck>
  );
}
