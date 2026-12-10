import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { DistanceRuler, KnnDesk, VecTable } from '../visuals/part-57';
import { listings, meta, outputs, topics } from './part-57.data';

const INSERT = 'เขียนเอกสารลงตาราง';
const SEARCH = 'ค้น k ใบที่ใกล้สุด';
const DISTANCE = 'distance: ตัวเลขที่บอกว่าใกล้แค่ไหน';
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part57() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="57-001"
        section="Opening"
        title={<>sqlite-vec: เก็บเวกเตอร์ แล้วค้น k ใบที่ใกล้สุด</>}
        body={<>จบ Part นี้ คุณเขียนแถวลง <C>vec_chunks</C> ค้นด้วย <C>MATCH</C> + <C>k</C> และบอกได้ว่า <C>distance</C> แปลอะไร</>}
      />
      <Explain
        id="57-002"
        section="Opening"
        title={<>ตาราง vec_chunks ยังว่างอยู่</>}
        body={<>Part 56 สร้างตารางไว้แล้ว แต่ยังไม่มีแถวไหน — ค้นเท่าไรก็ไม่เจอ; Part นี้เขียนเอกสารลงไปก่อน</>}
        visual={<VecTable step="empty" />}
      />
      <Objectives
        id="57-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>เขียนเอกสารทั้งกองลงตาราง <C>vec_chunks</C></>,
          <>เขียน <C>MATCH</C> + <C>k</C> แล้วอ่าน <C>text</C> กับ <C>distance</C></>,
          <>บอกได้ว่า <C>distance</C> บอกอะไร และไม่บอกอะไร</>,
        ]}
      />

      {/* ---------------- Topic 1: insert ---------------- */}
      <Topic id="57-004" section={INSERT} topic="insert" title={<>เขียนเอกสารลงตาราง</>} body={<>ตารางว่างค้นไม่เจอ — หนึ่งเอกสารจะกลายเป็นหนึ่งแถว</>} visual={<VecTable step="empty" />} />
      <Code
        id="57-005"
        section={INSERT}
        phase="know"
        title={<>การ์ด 4 ใบที่จะเขียน</>}
        body={<>lesson ใช้ 4 ประโยคสั้น ๆ เป็นเอกสารตัวอย่าง — แต่ละใบจะกลายเป็นหนึ่งแถว</>}
        snippet="lesson"
        lines={[[15, 20]]}
      />
      <Explain
        id="57-006"
        section={INSERT}
        phase="know"
        title={<>หนึ่งแถวเก็บเวกเตอร์ ป้าย และข้อความ</>}
        body={<><C>embedding</C> = พิกัด 1024 ตัวที่ใช้ค้น; <C>source</C>/<C>category</C> = ป้ายที่ติดให้; <C>+text</C> = ข้อความเต็มที่อ่านกลับได้</>}
        visual={<VecTable step="one" />}
      />
      <Code
        id="57-007"
        section={INSERT}
        phase="know"
        title={<>การเขียนมีสี่จังหวะ</>}
        body={<>embed ทั้งกอง → <C>db.prepare</C> เตรียมคำสั่ง → <C>db.transaction</C> ห่อลูป → <C>insertAll()</C> ลงมือเขียน</>}
        snippet="lesson"
        lines={[[35, 35], [37, 37], [41, 41], [53, 54]]}
      />
      <Explain
        id="57-008"
        section={INSERT}
        phase="parts"
        title={<>จังหวะที่ 1: embed ทั้งกองครั้งเดียว</>}
        body={<><C>embed(docs)</C> ครั้งเดียวได้ 4 vector — 1 request แทน 4; <C>vectors[0]</C> คือของ <C>docs[0]</C> ลำดับจึงต้องตรงกัน</>}
        visual={<VecTable step="embed" />}
      />
      <Explain
        id="57-009"
        section={INSERT}
        phase="parts"
        title={<>จังหวะที่ 2: rowid คือเลขที่ของแถว</>}
        body={<>เราตั้งเองด้วย <C>BigInt(index + 1)</C> แล้ว <C>SELECT rowid</C> กลับมาได้ว่าแถวนี้คือใบที่เท่าไร</>}
        visual={<VecTable step="rowid" />}
      />
      <Explain
        id="57-010"
        section={INSERT}
        phase="parts"
        title={<>จังหวะที่ 3: ห่อเวกเตอร์เป็น Float32Array</>}
        body={<>vec0 รับเวกเตอร์เป็น float32; <C>number[]</C> จาก <C>embed()</C> ต้องห่อด้วย <C>new Float32Array(...)</C> และต้องมี 1024 ตัว</>}
        visual={<VecTable step="float" />}
      />
      <Explain
        id="57-011"
        section={INSERT}
        phase="parts"
        title={<>จังหวะที่ 4: เขียนทั้งกองใน transaction</>}
        body={<><C>db.transaction</C> ห่อลูปทั้งกอง — ถ้าพลาดกลางทาง จะไม่เหลือแถวครึ่งเดียว</>}
        visual={<VecTable step="filled" />}
      />
      <Example
        id="57-012"
        section={INSERT}
        phase="example"
        title={<>ผลจริง: เขียน 4 แถวแล้ว</>}
        body={<><C>inserted: 4</C> คือจำนวนแถวที่เขียน ไม่ใช่จำนวนที่ค้นเจอ</>}
        snippet="write"
        lines={[[41, 45], [53, 54]]}
      />
      <Error
        id="57-013"
        section={INSERT}
        phase="watchout"
        title={<>ส่ง number[] แทน Float32Array</>}
        symptom={<><C>RangeError</C> ตอน <C>insert.run</C></>}
        cause={<>better-sqlite3 กาง array เป็นพารามิเตอร์ทีละตัว</>}
        fix={<>ห่อด้วย <C>new Float32Array(vector)</C></>}
        visual={<VecTable step="wrong-type" />}
      />
      <Output
        id="57-014"
        section={INSERT}
        phase="watchout"
        title={<>ของจริง: Too many parameter values</>}
        body={<>ทั้งตอนเขียนและตอนค้นเจอ error นี้ เพราะส่ง <C>number[]</C> ลงที่เดิม</>}
        snippet="noFloat32"
        notice={EXPERIMENT}
      />
      <Error
        id="57-015"
        section={INSERT}
        phase="watchout"
        title={<>ใส่ rowid ด้วย Number</>}
        symptom={<>Only integers are allows for primary key values</>}
        cause={<>better-sqlite3 ส่ง Number ของ JS ลง SQLite เป็น real</>}
        fix={<>ใช้ <C>BigInt(index + 1)</C></>}
        visual={<VecTable step="wrong-rowid" />}
      />
      <Output
        id="57-016"
        section={INSERT}
        phase="watchout"
        title={<>ของจริง: Number กลายเป็น real</>}
        body={<>ข้อความ error พิมพ์ตาม vec0; <C>Number</C> → real, <C>BigInt</C> → integer — rowid รับเฉพาะ integer</>}
        snippet="rowidType"
        notice={EXPERIMENT}
      />

      {/* ---------------- Topic 2: search ---------------- */}
      <Topic id="57-017" section={SEARCH} topic="search" title={<>ค้น k ใบที่ใกล้สุด</>} body={<>มีแถวแล้ว — embed คำถาม แล้วขอ k ใบที่ใกล้สุด (k = จำนวนใบที่ขอ)</>} visual={<KnnDesk step="ask" />} />
      <Explain
        id="57-018"
        section={SEARCH}
        phase="know"
        title={<>ถามด้วยเวกเตอร์ของคำถาม</>}
        body={<>embed คำถามเป็นเวกเตอร์ 1024 ตัว แล้วให้ vec0 เทียบกับทุกแถว — ใบที่ใกล้ที่สุดขึ้นก่อน</>}
        visual={<KnnDesk step="compare" />}
      />
      <Explain
        id="57-019"
        section={SEARCH}
        phase="know"
        title={<>MATCH หาใบที่ใกล้ ไม่ใช่ใบที่เท่ากัน</>}
        body={<>เครื่องหมาย <C>=</C> ต้องเท่ากันทุกพิกัดซึ่งแทบไม่เกิด; <C>MATCH</C> คือการหาที่ใกล้สุดของ vec0</>}
        visual={<KnnDesk step="nearest" />}
      />
      <Code
        id="57-020"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 1: embed คำถามด้วยโมเดลเดิม</>}
        body={<>คำถามต้องเป็นเวกเตอร์ชุดเดียวกับตอนเก็บ ไม่งั้นอยู่คนละแผนที่ (Part 53)</>}
        snippet="lesson"
        lines={[[56, 57]]}
        highlight={[[57, 57]]}
      />
      <Code
        id="57-021"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 2: MATCH ? กับ k = 3</>}
        body={<><C>MATCH ?</C> หาแถวที่ใกล้สุด; <C>k = 3</C> บอกว่าจะเอากี่ใบ — k บังคับ เหมือน Part 50</>}
        snippet="lesson"
        lines={[[62, 66]]}
        highlight={[[64, 65]]}
      />
      <Explain
        id="57-022"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 3: อ่าน text กับ distance จากแถวเดียว</>}
        body={<><C>+text</C> อยู่แถวเดียวกับเวกเตอร์ อ่านได้เลย ไม่ต้อง JOIN; <C>distance</C> = ระยะที่ vec0 วัดให้, <C>ORDER BY</C> เรียงใกล้สุดก่อน</>}
        visual={<KnnDesk step="result" />}
      />
      <Example
        id="57-023"
        section={SEARCH}
        phase="example"
        title={<>ผลจริง: 3 ใบที่ใกล้ “ชอบอาหารอะไร”</>}
        body={<>พิซซ่า 0.5683 มาก่อน แล้วอิตาเลียน 0.6247 แล้วฝน 0.6833 — แมว 0.7331 ไม่ติด k</>}
        snippet="knn"
        lines={[[56, 57], [75, 77]]}
        notice={<>ตัดโค้ดคำค้นช่วงกลางออก (…)</>}
      />

      {/* ---------------- Topic 3: distance ---------------- */}
      <Topic id="57-024" section={DISTANCE} topic="distance" title={<>distance: ตัวเลขที่บอกว่าใกล้แค่ไหน</>} body={<>ผลค้นมีตัวเลขติดมา — มันบอกว่าใกล้แค่ไหน</>} visual={<DistanceRuler step="scale" />} />
      <Explain
        id="57-025"
        section={DISTANCE}
        phase="know"
        title={<>distance น้อย = ใกล้</>}
        body={<>0 = เวกเตอร์ทับกันพอดี; ตัวเลขยิ่งมากยิ่งไกล — ไม่มีหน่วย, ใช้เรียงลำดับ ไม่ได้บอกว่าใกล้พอหรือไม่</>}
        visual={<DistanceRuler step="trace" />}
      />
      <Explain
        id="57-026"
        section={DISTANCE}
        phase="parts"
        title={<>วิธีวัดระยะถูกตรึงตั้งแต่ CREATE</>}
        body={<>ตารางนี้ไม่ได้ตั้ง <C>distance_metric</C> จึงใช้ L2 (ระยะตรง); เปลี่ยนทีหลังไม่ได้ — ต้อง DROP แล้ว <C>CREATE</C> ใหม่</>}
        visual={<DistanceRuler step="metric" />}
      />
      <Explain
        id="57-027"
        section={DISTANCE}
        phase="parts"
        title={<>k ตัดรายการ ไม่ใช่กรอง</>}
        body={<><C>k = 3</C> เก็บสามใบแรกของรายการที่เรียงแล้ว — ใบที่ 4 (แมว 0.7331) ยังอยู่ในตาราง ไม่ได้ถูกตัดเพราะไกล</>}
        visual={<DistanceRuler step="cut" />}
      />
      <Output
        id="57-028"
        section={DISTANCE}
        phase="example"
        title={<>ผลจริง: distance ของตารางนี้คือ L2</>}
        body={<>0.5683 ตรงกับ L2 ใน Part 54 เป๊ะ ๆ; 1 − cos ของคู่นี้คือ 0.1615 ไม่ใช่ 0.4317</>}
        snippet="metric"
        notice={EXPERIMENT}
      />
      <Error
        id="57-029"
        section={DISTANCE}
        phase="watchout"
        title={<>เอา 1 − distance ของ Part 50 มาใช้</>}
        symptom={<>ได้ 0.4317 แล้วนึกว่าเป็น cosine</>}
        cause={<>ตารางนี้เป็น L2 ไม่ใช่ cosine</>}
        fix={<>ตั้ง <C>distance_metric=cosine</C> ตอน CREATE</>}
        visual={<DistanceRuler step="wrong-score" />}
      />
      <Error
        id="57-030"
        section={DISTANCE}
        phase="watchout"
        title={<>k = 3 ไม่ได้แปลว่ามี 3 เรื่องที่ใกล้</>}
        symptom={<>ได้ 3 แถว แม้ถามเรื่องรถจักรยาน</>}
        cause={<>vec0 คืน k ใบเสมอ ไม่มีคำว่าไม่เจอ</>}
        fix={<>ตัดด้วย <C>distance</C> เองถ้าต้องการเกณฑ์</>}
        visual={<DistanceRuler step="no-threshold" />}
      />
      <Output
        id="57-031"
        section={DISTANCE}
        phase="watchout"
        title={<>ของจริง: ถามเรื่องจักรยาน ก็ยังได้ 3 ใบ</>}
        body={<>ไม่มี error ไม่มีผลว่าง — ระยะ 0.6640 ถึง 0.7085</>}
        snippet="kRows"
        notice={<>{EXPERIMENT} · ตัดคอลัมน์ L2 ออก (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="57-032"
        section="Closing"
        title={<>สองตาราง กับตารางเดียว</>}
        left={<><B>Part 50</B>: ต้อง JOIN กลับไปเอา text</>}
        right={<><B>Part 57</B>: อ่าน <C>+text</C> จากแถวเดียว</>}
        takeaway={<>ข้อความที่ต้องแก้เอง → ตารางเดียว</>}
      />
      <Compare
        id="57-033"
        section="Closing"
        title={<>กล่องบัตร กับ vec0</>}
        left={<>กล่องบัตรดัชนี: พนักงานบอก “ไม่มี” ได้</>}
        right={<><C>vec_chunks</C>: คืน k ใบเสมอ, metric ตรึงตอน CREATE</>}
        takeaway={<>ตรงกันที่ “ขอ k ใบที่ใกล้สุด” — ที่เหลือเติมเอง</>}
      />
      <Summary
        id="57-034"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียนแถว: <C>BigInt</C> + <C>Float32Array</C> + transaction</>,
          <><C>MATCH</C> + <C>k</C> → text, distance; L2 ไม่ใช่ 1 − cos</>,
          <>Part 58: กรองด้วย source/category</>,
        ]}
      />
      <Sources
        id="57-035"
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
