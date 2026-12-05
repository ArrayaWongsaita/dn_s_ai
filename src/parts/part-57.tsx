import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Objectives, Output, Sources, Summary, Topic } from '../components';
import { DistanceRuler, KnnDesk, Stack, VecTable } from '../visuals/part-57';
import { listings, meta, outputs, topics } from './part-57.data';

const INSERT = 'เขียนเอกสารลงตาราง';
const SEARCH = 'ค้น k ใบที่ใกล้สุด';
const DISTANCE = 'distance: ตัวเลขที่บอกว่าใกล้แค่ไหน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part57() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="57-001"
        section="Opening"
        title={<>sqlite-vec: เก็บเวกเตอร์ แล้วค้น k ใบที่ใกล้สุด</>}
        body={<>จบ Part นี้ คุณเขียนแถวลงตาราง vec0 ได้ ค้นด้วยความหมายได้ k ใบ และบอกได้ว่า distance แปลอะไร</>}
      />
      <Explain
        id="57-002"
        section="Opening"
        title={<>Part 56 ทิ้งตาราง vec_chunks ว่างไว้</>}
        body={<>ตารางมี <C>embedding float[1024]</C>, <C>source</C>, <C>category</C> และ <C>+text</C> แล้ว แต่ยังไม่มีแถวไหน — Part นี้ใส่ของลงไป</>}
        visual={<VecTable step="empty" />}
      />
      <Objectives
        id="57-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[<>เขียนเอกสารทั้งกองลงตาราง vec0</>, <>เขียน <C>MATCH</C> + <C>k</C> แล้วอ่าน <C>text</C> กับ <C>distance</C></>, <>บอกได้ว่า distance บอกอะไร และไม่บอกอะไร</>]}
      />

      {/* ---------------- Topic 1: insert ---------------- */}
      <Topic id="57-004" section={INSERT} topic="insert" title={<>เขียนเอกสารลงตาราง</>} body={<>เอกสารหนึ่งใบ = หนึ่งแถวใน <C>vec_chunks</C></>} visual={<VecTable step="empty" />} />
      <Explain
        id="57-005"
        section={INSERT}
        phase="know"
        title={<>หนึ่งแถวเก็บสามอย่าง: เวกเตอร์ ป้าย ข้อความ</>}
        body={<><C>embedding</C> = พิกัด 1024 ตัวที่ใช้ค้น, <C>source</C>/<C>category</C> = ป้ายที่เราติดให้, <C>+text</C> = ข้อความเต็มที่พิมพ์กลับได้</>}
        visual={<VecTable step="one" />}
      />
      <Code
        id="57-006"
        section={INSERT}
        phase="know"
        title={<>โครงของการเขียน</>}
        body={<>embed กองก่อน → <C>db.prepare</C> เตรียมคำสั่ง → <C>db.transaction</C> ห่อลูป → <C>insertAll()</C> ลงมือเขียน</>}
        snippet="lesson"
        lines={[[35, 35], [37, 37], [41, 41], [53, 54]]}
      />
      <Explain
        id="57-007"
        section={INSERT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการเขียนหนึ่งแถว</>}
        body={<>embed ทั้งกอง, เลขแถว, การแปลงเวกเตอร์ และจังหวะเขียน</>}
        visual={<Stack steps={['1 embed กอง', '2 rowid', '3 Float32Array', '4 transaction']} />}
      />
      <Explain
        id="57-008"
        section={INSERT}
        phase="parts"
        title={<>ชิ้นที่ 1: embed ทั้งกองครั้งเดียว</>}
        body={<><C>embed(docs)</C> ครั้งเดียวได้ 4 vector (1 request แทน 4) — <C>vectors[0]</C> คือของ <C>docs[0]</C> ลำดับจึงต้องตรงกัน</>}
        visual={<VecTable step="embed" />}
      />
      <Explain
        id="57-009"
        section={INSERT}
        phase="parts"
        title={<>ชิ้นที่ 2: rowid คือเลขที่ของแถว</>}
        body={<>ตั้งเองด้วย <C>BigInt(index + 1)</C> แล้ว <C>SELECT rowid</C> กลับมาได้ว่าแถวนี้มาจากเอกสารใบไหน (แบบเดียวกับ Part 50)</>}
        visual={<VecTable step="rowid" />}
      />
      <Explain
        id="57-010"
        section={INSERT}
        phase="parts"
        title={<>ชิ้นที่ 3: new Float32Array(...)</>}
        body={<>vec0 ต้องการเวกเตอร์เป็น float32 — <C>number[]</C> ที่ embed() ให้ต้องห่อก่อน และจำนวนต้องตรง <C>float[1024]</C> (เหมือน Part 50)</>}
        visual={<VecTable step="float" />}
      />
      <Explain
        id="57-011"
        section={INSERT}
        phase="parts"
        title={<>ชิ้นที่ 4: เขียนทั้งกองในจังหวะเดียว</>}
        body={<><C>db.transaction</C> ห่อลูปเขียนทั้งกอง — ไม่ห่อก็ได้ แต่ถ้าพลาดกลางทางจะเหลือครึ่งเดียว (เหมือน Part 50)</>}
        visual={<VecTable step="filled" />}
      />
      <Example
        id="57-012"
        section={INSERT}
        phase="example"
        title={<>ผลจริง: เขียน 4 แถวแล้ว</>}
        body={<><C>inserted: 4</C> = จำนวนแถวที่เขียน ไม่ใช่จำนวนที่ค้นเจอ — DROP+CREATE ทุกครั้งจึงได้ 4 เสมอ</>}
        snippet="write"
        lines={[[43, 45], [53, 54]]}
        notice={<>ตัด args ที่เหลือกับบรรทัดปิดลูป (…)</>}
      />
      <Explain
        id="57-013"
        section={INSERT}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนเขียน</>}
        body={<>2 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="57-014"
        section={INSERT}
        phase="watchout"
        title={<>ส่ง number[] แทน Float32Array</>}
        symptom={<><C>RangeError</C> ตอน <C>insert.run</C></>}
        cause={<>better-sqlite3 กาง array เป็นพารามิเตอร์ทีละตัว</>}
        fix={<>ห่อด้วย <C>new Float32Array(vector)</C></>}
        visual={<VecTable step="wrong-type" />}
      />
      <Output
        id="57-015"
        section={INSERT}
        phase="watchout"
        title={<>ของจริง: Too many parameter values</>}
        body={<>ตอนเขียนและตอนค้นได้ error เดียวกัน เพราะส่ง array ลงที่เดิม</>}
        snippet="noFloat32"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="57-016"
        section={INSERT}
        phase="watchout"
        title={<>ใส่ rowid ด้วย Number</>}
        symptom={<>Only integers are allows for primary key values (พิมพ์ตาม vec0)</>}
        cause={<>better-sqlite3 ส่งเลข JS ลง SQLite เป็น real</>}
        fix={<>ใช้ <C>BigInt(index + 1)</C></>}
        visual={<VecTable step="wrong-rowid" />}
      />
      <Output
        id="57-017"
        section={INSERT}
        phase="watchout"
        title={<>ของจริง: Number เป็น real</>}
        body={<>better-sqlite3 ส่ง Number ลงไปเป็น real — rowid ของ vec0 รับเฉพาะ integer</>}
        snippet="rowidType"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: search ---------------- */}
      <Topic id="57-018" section={SEARCH} topic="search" title={<>ค้น k ใบที่ใกล้สุด</>} body={<>เอาการ์ดคำถามไปทาบในกล่อง แล้วหยิบ k ใบที่ใกล้สุด</>} visual={<KnnDesk step="ask" />} />
      <Explain
        id="57-019"
        section={SEARCH}
        phase="know"
        title={<>ถามด้วยเวกเตอร์ของคำถาม</>}
        body={<><C>embed</C> คำถามเป็นเวกเตอร์ 1024 ตัว แล้วให้ vec0 เทียบกับทุกแถว — ใกล้สุดขึ้นก่อน</>}
        visual={<KnnDesk step="trace" />}
      />
      <Code
        id="57-020"
        section={SEARCH}
        phase="know"
        title={<>คำค้นทั้งก้อน</>}
        body={<>คำถามถูก embed เป็นเวกเตอร์ตัวเดียว แล้วเข้า SELECT ที่มี <C>MATCH</C>, <C>k</C> และ <C>ORDER BY</C></>}
        snippet="lesson"
        lines={[[57, 57], [62, 66]]}
      />
      <Explain
        id="57-021"
        section={SEARCH}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของคำค้น</>}
        body={<>embed คำถาม, MATCH กับ k, และการอ่านผลออกมา</>}
        visual={<Stack steps={['1 embed คำถาม', '2 MATCH + k', '3 SELECT + ORDER BY']} />}
      />
      <Explain
        id="57-022"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 1: embed คำถามด้วยโมเดลเดิม</>}
        body={<>คำถามต้องเป็นเวกเตอร์ชุดเดียวกับตอนเก็บ ไม่งั้นอยู่คนละแผนที่ (เหมือน Part 53)</>}
        visual={<KnnDesk step="query" />}
      />
      <Explain
        id="57-023"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 2: MATCH ? กับ k = 3</>}
        body={<><C>MATCH</C> หาแถวที่ใกล้สุด (ไม่ใช่ <C>=</C>) <C>k</C> บอกว่าจะเอากี่ใบ — ใส่ <C>LIMIT</C> แทนได้บน SQLite 3.41+; ลืม k ไม่ได้</>}
        visual={<KnnDesk step="match" />}
      />
      <Explain
        id="57-024"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 3: อ่าน text กับ distance จากตารางเดียว</>}
        body={<><C>+text</C> อยู่ในแถวเดียวกับเวกเตอร์ อ่านได้เลย ไม่ต้อง JOIN อย่าง Part 50; <C>ORDER BY distance</C> เรียงใกล้สุดก่อน</>}
        visual={<KnnDesk step="result" />}
      />
      <Example
        id="57-025"
        section={SEARCH}
        phase="example"
        title={<>ผลจริง: 3 ใบที่ใกล้ “ชอบอาหารอะไร”</>}
        body={<>พิซซ่า 0.5683 มาก่อน แล้วอิตาเลียน 0.6247 แล้วฝน 0.6833 — แมวไม่ติด 3 อันดับ</>}
        snippet="knn"
        lines={[[56, 57], [77, 77]]}
        notice={<>ตัดผลของครึ่งเขียนกับบรรทัดกลางออก (…)</>}
      />

      {/* ---------------- Topic 3: distance ---------------- */}
      <Topic id="57-026" section={DISTANCE} topic="distance" title={<>distance: ตัวเลขที่บอกว่าใกล้แค่ไหน</>} body={<>เรียงจากน้อยไปมาก ไม่มีหน่วย</>} visual={<DistanceRuler step="scale" />} />
      <Explain
        id="57-027"
        section={DISTANCE}
        phase="know"
        title={<>distance คือระยะจากการ์ดคำถาม</>}
        body={<>0 = เวกเตอร์ทับกันพอดี ยิ่งมากยิ่งไกล มันใช้เรียงลำดับ ไม่ได้บอกว่าใกล้พอหรือไม่</>}
        visual={<DistanceRuler step="trace" />}
      />
      <Explain
        id="57-028"
        section={DISTANCE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของตัวเลขนี้</>}
        body={<>metric = วิธีวัดระยะที่เลือกตอนสร้างตาราง, ตัวเลขที่ได้, และการตัดด้วย <C>k</C></>}
        visual={<Stack steps={['1 metric ตอน CREATE', '2 ตัวเลข distance', '3 k ตัดรายการ']} />}
      />
      <Explain
        id="57-029"
        section={DISTANCE}
        phase="parts"
        title={<>ชิ้นที่ 1: metric ตรึงไว้ตั้งแต่สร้างตาราง</>}
        body={<>ค่าเริ่มคือ L2 (ระยะตรง) — เปลี่ยนทีหลังไม่ได้: DROP แล้ว <C>CREATE</C> ใหม่พร้อม <C>distance_metric=cosine</C></>}
        visual={<DistanceRuler step="metric" />}
      />
      <Explain
        id="57-030"
        section={DISTANCE}
        phase="parts"
        title={<>ชิ้นที่ 2: k ตัดรายการ ไม่ใช่กรอง</>}
        body={<>ไม่มีแถวไหนถูกตัดเพราะไกลเกิน — <C>k = 3</C> คือตัดที่ใบที่ 3 ของรายการที่เรียงแล้ว ใบที่ 4 ยังอยู่ (0.7331)</>}
        visual={<DistanceRuler step="cut" />}
      />
      <Output
        id="57-031"
        section={DISTANCE}
        phase="example"
        title={<>ผลจริง: distance ของตารางนี้คือ L2</>}
        body={<>0.5683 = L2 ที่คำนวณใน Part 54 เป๊ะ ๆ; ใส่ <C>distance_metric=cosine</C> ได้ 0.1615</>}
        snippet="metric"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="57-032"
        section={DISTANCE}
        phase="watchout"
        title={<>ต่อไป: 2 เรื่องที่ตัวเลขนี้หลอกเรา</>}
        body={<>2 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="57-033"
        section={DISTANCE}
        phase="watchout"
        title={<>เอา 1 − distance ของ Part 50 มาใช้</>}
        symptom={<>ได้ 0.4317 แล้วนึกว่าเป็น cosine</>}
        cause={<>ตารางนี้เป็น L2 ไม่ใช่ cosine</>}
        fix={<>ตั้ง <C>distance_metric=cosine</C> ตอน CREATE</>}
        visual={<DistanceRuler step="wrong-score" />}
      />
      <Error
        id="57-034"
        section={DISTANCE}
        phase="watchout"
        title={<>k = 3 ไม่ได้แปลว่ามี 3 เรื่องที่ใกล้</>}
        symptom={<>ได้ 3 แถว แม้ถามเรื่องรถจักรยาน</>}
        cause={<>vec0 คืน k ใบเสมอ ไม่มีคำว่าไม่เจอ</>}
        fix={<>ตัดด้วย <C>distance</C> เองถ้าต้องการเกณฑ์</>}
        visual={<DistanceRuler step="no-threshold" />}
      />
      <Output
        id="57-035"
        section={DISTANCE}
        phase="watchout"
        title={<>ของจริง: ถามเรื่องจักรยาน ก็ยังได้ 3 ใบ</>}
        body={<>ไม่มี error ไม่มีผลว่าง — ระยะ 0.6640 ถึง 0.7085</>}
        snippet="kRows"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดคอลัมน์ L2 ออก (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="57-036"
        section="Closing"
        title={<>สองตาราง กับตารางเดียว</>}
        left={<><B>Part 50</B>: ต้อง JOIN กลับไปเอา text</>}
        right={<><B>Part 57</B>: อ่าน <C>+text</C> จากแถวเดียว</>}
        takeaway={<>ข้อความที่ต้องแก้เอง → ตารางเดียว</>}
      />
      <Compare
        id="57-037"
        section="Closing"
        title={<>กล่องบัตรดัชนี กับ vec0</>}
        left={<><B>พนักงานร้าน</B>: บอก “ไม่มี” ได้</>}
        right={<><B>vec0</B>: คืน k ใบเสมอ, metric ตรึงตอน CREATE</>}
        takeaway={<>ตรงกันที่ “ขอ k ใบที่ใกล้สุด” — ที่เหลือเติมเอง</>}
      />
      <Summary
        id="57-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียนแถว: <C>BigInt</C> rowid, <C>Float32Array</C>, transaction</>,
          <><C>MATCH</C> + <C>k</C> → text กับ distance</>,
          <>L2 ไม่ใช่ 1 − cos</>,
          <>ต่อไป Part 58: กรองด้วย source/category</>,
        ]}
      />
      <Sources
        id="57-039"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec: vec0 virtual table (metadata, auxiliary columns, distance_metric) (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.html">sqlite-vec: KNN queries (MATCH, k) (alexgarcia.xyz)</A>,
          <A href="https://github.com/asg017/sqlite-vec/blob/main/site/using/js.md">sqlite-vec: Using from JavaScript (Float32Array) (github.com/asg017/sqlite-vec)</A>,
          <A href="https://www.sqlite.org/rowidtable.html">SQLite: Rowid tables (rowid is a 64-bit integer) (sqlite.org)</A>,
          <A href="https://github.com/WiseLibs/better-sqlite3/blob/master/docs/integer.md">better-sqlite3: Integers (BigInt binds as integer) (github.com/WiseLibs/better-sqlite3)</A>,
        ]}
      />
    </Deck>
  );
}
