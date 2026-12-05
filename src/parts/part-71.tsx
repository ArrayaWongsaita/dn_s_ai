import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Bridge, FusedBoard, KeyDesk, SevenCards } from '../visuals/part-71';
import { listings, meta, outputs, topics } from './part-71.data';

const SEVEN = 'คลัง 7 ใบ กับสองการค้น';
const IDS = 'รวมสองกองด้วย id';
const READ = 'อ่านกองที่รวมแล้ว';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const EXPERIMENT = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part71() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="71-001"
        section="Opening"
        title={<>Hybrid search: รวมสองอันดับด้วย id</>}
        body={<>จบ Part นี้คุณรวมสองการค้นบนคลัง 7 ใบด้วย id ได้ และบอกได้ว่ากองที่รวมแล้วยังไม่ใช่คำตอบ</>}
      />
      <Explain
        id="71-002"
        section="Opening"
        title={<>Part 61 จบที่คำตอบ บทนี้หยุดที่อันดับ</>}
        body={<>Part 61 ใช้ 5 ใบ รวมด้วยข้อความ แล้วให้โมเดลตอบ; คลังนี้มี 7 ใบ มีใบที่พูดสองเรื่อง และรวมด้วย id</>}
        visual={<Bridge step="now" />}
      />

      {/* ---------------- Topic 1: the 7-card box and the two lists ---------------- */}
      <Topic id="71-003" section={SEVEN} topic="seven" title={<>คลัง 7 ใบ กับสองการค้น</>} body={<>การ์ดชุดเดียวกัน สองวิธีเห็นไม่เท่ากัน</>} visual={<SevenCards step="box" />} />
      <Explain
        id="71-004"
        section={SEVEN}
        phase="know"
        title={<>การ์ดใบที่ 7 ผสมสองเรื่อง</>}
        body={<>มีทั้งลาพักร้อน 15 วัน และ WFH 1 วัน; มันแชร์คำกับทั้งสองคำถาม จึงโผล่ได้ทั้งสองกอง</>}
        visual={<SevenCards step="cards" />}
      />
      <Code
        id="71-005"
        section={SEVEN}
        phase="know"
        title={<>สร้างดัชนี 7 ใบแล้วค้น 5 ใบ</>}
        body={<><C>buildDemoIndex</C> embed ทั้ง 7 ใบ; <C>searchDemo</C> embed คำถามแล้วขอ 5 ใบที่ใกล้สุด</>}
        snippet="lesson"
        lines={[[16, 19]]}
        highlight={[[18, 19]]}
      />
      <Explain
        id="71-006"
        section={SEVEN}
        phase="parts"
        title={<>ต่อไป: 3 ส่วน (4 สไลด์)</>}
        body={<>เวกเตอร์ 5 ใบ, keyword 5 ใบ และการ์ดที่หายจากทั้งสอง</>}
        visual={<SevenCards step="parts" />}
      />
      <Explain
        id="71-007"
        section={SEVEN}
        phase="parts"
        title={<>ส่วนที่ 1: กอง vector 5 ใบ</>}
        body={<>rowid (เลขแถว) 5, 7, 2, 1, 4 ตาม distance 0.5335 ถึง 0.6583 — น้อย = ใกล้</>}
        visual={<SevenCards step="vector" />}
      />
      <Explain
        id="71-008"
        section={SEVEN}
        phase="parts"
        title={<>ส่วนที่ 2: กอง keyword 5 ใบ</>}
        body={<>id 5, 7, 2, 4, 6; คะแนน 0.45, 0.45, 0.27, 0.27, 0.27 — มาก = ตรง</>}
        visual={<SevenCards step="keyword" />}
      />
      <Explain
        id="71-009"
        section={SEVEN}
        phase="parts"
        title={<>ส่วนที่ 3: การ์ดที่ไม่มีใครหยิบ</>}
        body={<>การ์ด 3 ไม่ติด 5 ใบของทั้งสองกอง — <C>rrf()</C> เห็นเฉพาะใบที่ลิสต์ส่งมา จึงพามันกลับไม่ได้</>}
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
      <Output
        id="71-011"
        section={SEVEN}
        phase="example"
        title={<>ของจริง: การ์ด 3 ไม่มีแต้ม</>}
        body={<><C>-</C> = ไม่อยู่ในกอง; การ์ด 1 กับ 6 อยู่กองเดียวได้ 0.0156/0.0154; การ์ด 3 = 0.0000</>}
        notice={<>{EXPERIMENT} · ตัดบางแถว (…)</>}
        snippet="cardThree"
      />

      {/* ---------------- Topic 2: fusion by id ---------------- */}
      <Topic id="71-012" section={IDS} topic="ids" title={<>รวมสองกองด้วย id</>} body={<>การ์ดใบเดียวกันต้องมีเลขเดียวกันทั้งสองกอง</>} visual={<KeyDesk step="pair" />} />
      <Explain
        id="71-013"
        section={IDS}
        phase="know"
        title={<>การ์ดหนึ่งใบมีสองเลข</>}
        body={<>กอง vector เรียก <C>rowid 5</C>; กอง keyword เรียก <C>id 5</C> — ใบเดียวกันเพราะตอนเก็บเราเขียน id เป็น rowid</>}
        visual={<KeyDesk step="labels" />}
      />
      <Code
        id="71-014"
        section={IDS}
        phase="know"
        title={<>ทำไม rowid = id</>}
        body={<>ผูก rowid ตอน INSERT แบบ Part 57; ที่นี่ใส่ <C>BigInt(item.id)</C> ลงไป rowid จึงเป็นเลขการ์ด</>}
        snippet="vectorStore"
        lines={[[52, 57]]}
        highlight={[[53, 53]]}
      />
      <Explain
        id="71-015"
        section={IDS}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้น (3 สไลด์)</>}
        body={<>เลือกเลขให้ตรงกัน แล้วแปลง id กลับเป็นข้อความ</>}
        visual={<KeyDesk step="parts" />}
      />
      <Code
        id="71-016"
        section={IDS}
        phase="parts"
        title={<>ชิ้นที่ 1: key ของแต่ละฝั่ง</>}
        body={<>ฝั่ง vector หยิบ <C>rowid</C>, ฝั่ง keyword หยิบ <C>id</C>; <C>rrf</C> ใช้เลขนี้เป็น key</>}
        snippet="lesson"
        lines={[[43, 46]]}
        highlight={[[44, 45]]}
      />
      <Explain
        id="71-017"
        section={IDS}
        phase="parts"
        title={<>ชิ้นที่ 2: แปลง id กลับเป็นข้อความ</>}
        body={<>เอา id ไปหาในการ์ดด้วย <C>find</C> แล้วอ่าน <C>.text</C>; ถ้าไม่เจอจะได้ <C>undefined</C></>}
        visual={<KeyDesk step="lookup" />}
      />
      <Output
        id="71-018"
        section={IDS}
        phase="example"
        title={<>ผลจริง: กองรวม 3 ใบแรก</>}
        body={<>0.0328 [5] · 0.0323 [7] · 0.0317 [2] — แต้มเล็กใช้เรียงเท่านั้น; 5, 7, 2 มาจากสองกองทั้งคู่</>}
        notice={<>ตัดข้อความการ์ดที่เหลือ (…)</>}
        snippet="fused"
      />
      <Explain
        id="71-019"
        section={IDS}
        phase="watchout"
        title={<>ต่อไป: 2 เรื่อง (5 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้ · เรื่องที่ 1 ใช้ลำดับเป็น id, เรื่องที่ 2 rowid ไม่ตรงกับ id</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="71-020"
        section={IDS}
        phase="watchout"
        title={<>ใช้เลขอันดับเป็น id</>}
        symptom={<>3 ใบแรกกลายเป็นการ์ด 1, 2, 3</>}
        cause={<>1, 2, 3 คือช่องในลิสต์ ไม่ใช่ id ของการ์ด</>}
        fix={<>หยิบ <C>m.rowid</C> กับ <C>m.id</C> จากของจริง</>}
        visual={<KeyDesk step="position" />}
      />
      <Output
        id="71-021"
        section={IDS}
        phase="watchout"
        title={<>ของจริง: อันดับ 1 กลายเป็นการ์ดผิด</>}
        body={<>0.0328 [1] ลาพักร้อน 10 วัน ขึ้นที่ 1 แทน WFH — ไม่มี error ให้เห็น</>}
        notice={<>{EXPERIMENT} · ตัดข้อความการ์ด (…)</>}
        snippet="wrongPosition"
      />
      <Error
        id="71-022"
        section={IDS}
        phase="watchout"
        title={<>คิดว่า rowid = id เสมอ</>}
        symptom={<>กองรวม 10 ใบ มี <C>undefined</C></>}
        cause={<>rowid เกิดตอน INSERT — คนละเลข = คนละใบ</>}
        fix={<>ผูก rowid กับ id ตอน insert</>}
        visual={<KeyDesk step="drift" />}
      />
      <Output
        id="71-023"
        section={IDS}
        phase="watchout"
        title={<>ของจริง: 10 ใบ และ undefined</>}
        body={<>rowid 105 กับ id 5 ไม่ใช่ใบเดียวกัน; หัวกองเป็น 0.0164 [105] undefined</>}
        notice={<>{EXPERIMENT} · ตัดบางบรรทัด (…)</>}
        snippet="wrongRowid"
      />

      {/* ---------------- Topic 3: reading the fused board ---------------- */}
      <Topic id="71-024" section={READ} topic="read" title={<>อ่านกองที่รวมแล้ว</>} body={<>แต้มบอกอันดับ ไม่ได้บอกว่าการ์ดตอบคำถาม</>} visual={<FusedBoard step="table" />} />
      <Explain
        id="71-025"
        section={READ}
        phase="know"
        title={<>แต้มแบบ Part 61: สองกองได้สองครั้ง</>}
        body={<>5 = 0.0328 · 7 = 0.0323 · 2 = 0.0317; กองเดียว: 1 = 0.0156 · 6 = 0.0154; 3 = ไม่มีแต้ม</>}
        visual={<FusedBoard step="scores" />}
      />
      <Output
        id="71-026"
        section={READ}
        phase="example"
        title={<>ผลจริง: ตารางอันดับทั้ง 7 ใบ</>}
        body={<>การ์ด 5 กับ 7 อยู่อันดับ 1 กับ 2 ทั้งสองกอง; การ์ด 4 อยู่อันดับ 5 กับ 4</>}
        notice={<>{EXPERIMENT} · ตัดข้อความการ์ด (…)</>}
        snippet="cardTable"
      />
      <Explain
        id="71-027"
        section={READ}
        phase="watchout"
        title={<>ต่อไป: 1 เรื่อง (3 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้ · เรื่องนี้: คิดว่า 3 ใบแรกคือคำตอบ</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="71-028"
        section={READ}
        phase="watchout"
        title={<>อันดับ 2 พูดอีกเรื่อง</>}
        symptom={<>ใบ 7 = 1 วัน, ใบ 5 = 2 วัน</>}
        cause={<>RRF เห็นแค่อันดับ ไม่ได้อ่านการ์ด</>}
        fix={<>อ่านการ์ดก่อน หรือให้โมเดลจัดใหม่ (Part 72)</>}
        visual={<FusedBoard step="conflict" />}
      />
      <Output
        id="71-029"
        section={READ}
        phase="watchout"
        title={<>ของจริง: context ที่จะส่งครัว</>}
        body={<>[1] 2 วัน · [2] 1 วัน · [3] ลาป่วย — สองใบแรกขัดกันเอง</>}
        notice={<>{EXPERIMENT} · ตัดข้อความการ์ด (…)</>}
        snippet="context"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="71-030"
        section="Closing"
        title={<>กองที่รวมแล้ว กับ คำตอบ</>}
        left={<><B>กองรวม</B>: 0.0328 กับ 0.0323</>}
        right={<><B>คำตอบ</B>: อ่านใบ 5 กับ 7 แล้วเลือก 2 วัน</>}
        takeaway={<>อันดับ ≠ คำตอบ; Part 72 ให้โมเดลอ่านการ์ด</>}
      />
      <Summary
        id="71-031"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>buildDemoIndex</C> + <C>searchDemo</C> บน 7 ใบ</>,
          <>รวมด้วย <C>rowid</C>/<C>id</C> ที่ตรงกัน</>,
          <>อ่านแต้มสองกอง/กองเดียว/หาย</>,
          <>RRF ยังไม่ใช่คำตอบ</>,
          <>ต่อไป Part 72: reranking</>,
        ]}
      />
      <Sources
        id="71-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf">Cormack, Clarke, Buettcher. Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods (SIGIR 2009) (plg.uwaterloo.ca)</A>,
          <A href="https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion">Elasticsearch: Reciprocal rank fusion (rank_constant, rank_window_size) (elastic.co)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.html">sqlite-vec: KNN queries and vec0 virtual tables (rowid, k, distance) (alexgarcia.xyz)</A>,
          <A href="https://www.sqlite.org/rowidtable.html">SQLite: Rowid tables (rowid is not persistent unless INTEGER PRIMARY KEY) (sqlite.org)</A>,
        ]}
      />
    </Deck>
  );
}
