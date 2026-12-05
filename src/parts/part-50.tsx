import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Cabinet, Put, Search, Stack, StoreBridge } from '../visuals/part-50';
import { listings, meta, outputs, topics } from './part-50.data';

const TABLES = 'สองตารางคู่กัน';
const PUT = 'put: เขียนข้อความและเวกเตอร์พร้อมกัน';
const SEARCH = 'search: ค้นด้วยความหมายในชั้นของเรา';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part50() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="50-001"
        section="Opening"
        title={<>memory ที่อยู่ถาวร ค้นด้วยความหมาย</>}
        body={<>จบ Part นี้ คุณสร้าง store บน SQLite ที่จำข้ามโปรเซส และค้นด้วยความหมายในชั้นของแต่ละคนได้</>}
      />
      <Explain
        id="50-002"
        section="Opening"
        title={<>Part 41: ลิ้นชักจำของแต่ละโต๊ะ</>}
        body={<><C>checkpointer</C> เก็บ state ของ thread ตามเลขโต๊ะ <C>MemorySaver</C> อยู่ใน RAM ปิดโปรเซสก็หาย และไม่มีที่เก็บของที่ทุกโต๊ะอ่านร่วมกัน</>}
        visual={<StoreBridge step="drawer" />}
      />
      <Explain
        id="50-003"
        section="Opening"
        title={<>Part 49: store คือตู้กลาง</>}
        body={<>แยกชั้นตาม namespace แต่ละชั้นมีซองที่ป้ายชื่อคือ <C>key</C> ข้างในคือ <C>value</C> ใน RAM — บทนี้ย้ายตู้นี้ลงดิสก์</>}
        visual={<StoreBridge step="store" />}
      />

      {/* ---------------- Topic 1: two tables ---------------- */}
      <Topic id="50-004" section={TABLES} topic="two-tables" title={<>สองตารางคู่กัน</>} body={<>memory หนึ่งอันเก็บเป็นสองแถวที่เลขตรงกัน</>} visual={<Cabinet />} />
      <Explain
        id="50-005"
        section={TABLES}
        phase="know"
        title={<>หนึ่ง memory = สองแถวที่เลขตรงกัน</>}
        body={<>ตาราง <C>memories</C> เก็บซองของจริง ตาราง <C>memory_vectors</C> เก็บบัตรดัชนีของมัน เลขแถวเดียวกันคือกุญแจที่เปิดหากัน</>}
        visual={<Cabinet highlight="link" />}
      />
      <Code
        id="50-006"
        section={TABLES}
        phase="know"
        title={<>สร้างที่เก็บ: ไฟล์เดียวและส่วนขยาย</>}
        body={<><C>new Database(&quot;data/memory.db&quot;)</C> สร้างไฟล์ <C>sqliteVec.load(db)</C> โหลดส่วนขยายให้สร้างตาราง vec0 ได้ (ลงลึกใน Part 56)</>}
        snippet="lesson"
        lines={[[37, 41]]}
      />
      <Explain
        id="50-007"
        section={TABLES}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของสองตาราง</>}
        body={<>ตาราง memories, ตาราง vec0, เลข rowid ที่ใช้ร่วมกัน และชื่อชั้นที่ต้องตรงกันทั้งสองตาราง</>}
        visual={<Stack steps={['memories · ตารางซอง', 'vec0 · ตารางบัตร', 'rowid · เลขเชื่อม', 'namespace · ชั้น']} />}
      />
      <Code
        id="50-008"
        section={TABLES}
        phase="parts"
        title={<>ชิ้นที่ 1: ตาราง memories</>}
        body={<><C>id</C> วิ่งเอง, namespace กับ key ไม่ซ้ำ (<C>UNIQUE</C>), <C>value</C> เก็บ JSON เป็นข้อความ</>}
        snippet="lesson"
        lines={[[42, 48]]}
        highlight={[[47, 47]]}
      />
      <Code
        id="50-009"
        section={TABLES}
        phase="parts"
        title={<>ชิ้นที่ 2: ตาราง vec0 เก็บเวกเตอร์</>}
        body={<><C>float[1024]</C> = ขนาดเวกเตอร์ของ <C>mistral-embed</C> — ชุดตัวเลขแทนความหมาย (Part 53); namespace ใช้กรองตอนค้น (cosine, Part 56)</>}
        snippet="lesson"
        lines={[[50, 53]]}
      />
      <Output
        id="50-010"
        section={TABLES}
        phase="parts"
        title={<>ชิ้นที่ 3: rowid เลขเดียวกันสองที่</>}
        body={<><C>memories.id</C> ตรงกับ <C>memory_vectors.rowid</C>: ผลจริง id 1–4 = rowid 1–4</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="twoTables"
      />
      <Code
        id="50-011"
        section={TABLES}
        phase="parts"
        title={<>ชิ้นที่ 4: namespace เป็นข้อความชุดเดียว</>}
        body={<>[&quot;sqlite-user-1&quot;, &quot;memories&quot;] → &quot;sqlite-user-1/memories&quot; และค่าเดียวกันนี้ถูกเขียนลงทั้งสองตาราง</>}
        snippet="lesson"
        lines={[[57, 60]]}
      />
      <Output
        id="50-012"
        section={TABLES}
        phase="example"
        title={<>ของจริง: สร้าง store แล้วมีสองตาราง</>}
        body={<>ไฟล์เดียวเก็บทั้งสองตาราง และ vec0 สร้างตารางเงา (ตารางข้างใน ไม่ต้องแตะ) ให้เอง</>}
        snippet="fileTables"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="50-013"
        section={TABLES}
        phase="watchout"
        title={<>ต่อไป: ลืมโหลดส่วนขยาย</>}
        body={<>1 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="50-014"
        section={TABLES}
        phase="watchout"
        title={<>ลืม sqliteVec.load: ไม่มี vec0</>}
        symptom={<>สร้างตาราง vec0 ไม่ได้: <C>no such module: vec0</C></>}
        cause={<>ติดตั้งแล้วแต่ไม่ได้โหลดเข้าคอนเนกชัน</>}
        fix={<>เรียก <C>load</C> ก่อนสร้างตาราง</>}
        visual={<Cabinet missing="load" />}
      />

      {/* ---------------- Topic 2: put ---------------- */}
      <Topic id="50-015" section={PUT} topic="put" title={<>put: เขียนข้อความและเวกเตอร์พร้อมกัน</>} body={<>สองการเขียนในจังหวะเดียว</>} visual={<Put />} />
      <Explain
        id="50-016"
        section={PUT}
        phase="know"
        title={<>put = ปั๊มลายนิ้วมือ แล้วเขียนสองที่</>}
        body={<><C>embed</C> ข้อความเป็นเวกเตอร์ 1024 ตัว (ลงลึกใน Part 53) แล้วเขียนลงสองตารางด้วยเลขเดียวกัน</>}
        visual={<Put highlight="embed" />}
      />
      <Code
        id="50-017"
        section={PUT}
        phase="know"
        title={<>put ในโค้ดจริง</>}
        body={<><C>async</C> เพราะต้องรอ <C>embed</C> จาก <C>embedding.service</C> ของ repo; ส่ง <C>JSON.stringify(value)</C> ไปปั๊ม แล้วเขียนสองที่ใน transaction</>}
        snippet="lesson"
        lines={[[63, 67]]}
      />
      <Explain
        id="50-018"
        section={PUT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ put</>}
        body={<>embed นอก transaction, upsert ตารางซอง, ลบแล้วใส่บัตรดัชนี, และ transaction ที่ห่อสองที่</>}
        visual={<Stack steps={['embed', 'เขียนทับซอง', 'delete + insert', 'transaction']} />}
      />
      <Explain
        id="50-019"
        section={PUT}
        phase="parts"
        title={<>ชิ้นที่ 1: embed ต้องอยู่นอก transaction</>}
        body={<>transaction ต้องซิงก์: <C>await</C> ข้างใน → <C>Transaction function cannot return a promise</C></>}
        visual={<Put highlight="embed" mark="async" />}
      />
      <Code
        id="50-020"
        section={PUT}
        phase="parts"
        title={<>ชิ้นที่ 2: key เดิม = แก้ค่าเดิม</>}
        body={<><C>ON CONFLICT (namespace, key) DO UPDATE</C> ทำให้ put ซ้ำไม่เพิ่มแถว (<C>excluded</C> = ค่าใหม่ที่ส่งมา) และ <C>RETURNING id</C> ให้เลขเดิม</>}
        snippet="lesson"
        lines={[[68, 74]]}
      />
      <Code
        id="50-021"
        section={PUT}
        phase="parts"
        title={<>ชิ้นที่ 3: vec0 ไม่มี UPSERT</>}
        body={<>vec0 แก้แถวเดิมไม่ได้ จึงลบด้วย rowid แล้วใส่ใหม่ (rowid เป็น <C>BigInt</C>, เวกเตอร์เป็น <C>Float32Array</C>) — ของจริงจึงอยู่ตารางธรรมดา</>}
        snippet="lesson"
        lines={[[76, 80]]}
        highlight={[[77, 77]]}
      />
      <Explain
        id="50-022"
        section={PUT}
        phase="parts"
        title={<>ชิ้นที่ 4: transaction ห่อสองที่</>}
        body={<>ถ้าขั้นใดล้ม ทั้งคู่ย้อนกลับ — เวกเตอร์มิติผิดก็ไม่ทิ้งแถวซองค้าง (transaction คืนฟังก์ชัน ต้องเรียกด้วย ())</>}
        visual={<Put highlight="transaction" />}
      />
      <Example
        id="50-023"
        section={PUT}
        phase="example"
        title={<>put ซ้ำด้วย key เดิม: ค่าเปลี่ยน แถวเท่าเดิม</>}
        body={<>ผลจริงของ lesson: pref-drink เปลี่ยนเป็นชาเขียว — ซองเดิมถูกเขียนทับ</>}
        snippet="lessonUpdate"
        lines={[[152, 154], [160, 160]]}
        notice={<>ผลจริงของ lesson (ตัดบรรทัดอื่นออก)</>}
      />
      <Explain
        id="50-024"
        section={PUT}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ put พลาด</>}
        body={<>vec0 ไม่รับ UPSERT และการลืมเขียนบัตรดัชนี อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="50-025"
        section={PUT}
        phase="watchout"
        title={<>UPSERT บน vec0: not implemented</>}
        symptom={<>error: UPSERT not implemented for virtual table</>}
        cause={<>vec0 ไม่รองรับ <C>ON CONFLICT</C></>}
        fix={<>ลบด้วย rowid แล้ว <C>INSERT</C></>}
        visual={<Put bad="upsert" />}
      />
      <Output
        id="50-026"
        section={PUT}
        phase="watchout"
        title={<>ผลจริง: UPSERT ไม่ผ่าน แล้วลบก่อนใส่</>}
        body={<>บรรทัดแรกคือ error ของ vec0 บรรทัดที่สองคือทางที่ lesson ใช้</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="upsertError"
      />
      <Error
        id="50-027"
        section={PUT}
        phase="watchout"
        title={<>ลืมเขียนบัตรดัชนี: ซองอยู่ แต่ค้นไม่เจอ</>}
        symptom={<><C>memories</C> 1 แถว · <C>memory_vectors</C> 0 แถว · ผลค้นหา []</>}
        cause={<>put เขียนแค่ตารางซอง</>}
        fix={<>เขียนสองที่ใน transaction เดียว</>}
        visual={<Put missing="vector" />}
      />
      <Output
        id="50-028"
        section={PUT}
        phase="watchout"
        title={<>ผลจริง: ค้นไม่เจอ แต่ไม่มี error</>}
        body={<>ซองอยู่ใน memories ครบ แต่ไม่มีบัตรให้ค้น — โค้ดนี้ไม่ได้ห่อ transaction</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="noVector"
      />

      {/* ---------------- Topic 3: search ---------------- */}
      <Topic id="50-029" section={SEARCH} topic="search" title={<>search: ค้นด้วยความหมายในชั้นของเรา</>} body={<>คำถามเป็นเวกเตอร์ แล้วขอ k ใบที่ใกล้สุด</>} visual={<Search step="join" />} />
      <Explain
        id="50-030"
        section={SEARCH}
        phase="know"
        title={<>ถามด้วยความหมาย ไม่ใช่ด้วยป้ายซอง</>}
        body={<><C>embed</C> คำถาม → ขอ k ใบที่ใกล้สุดจากกล่องบัตรดัชนี → เปิดซองจริงด้วย rowid</>}
        visual={<Search step="join" highlight="join" />}
      />
      <Output
        id="50-031"
        section={SEARCH}
        phase="know"
        title={<>ผลจริง: คำถามไม่ตรงตัวอักษรก็เจอ</>}
        body={<>คำถามไม่มีคำว่าพิซซ่า แต่ pref-food ขึ้นก่อนด้วย score 0.8409 (1 = ใกล้สุด)</>}
        notice={<>ผลจริงของ lesson · ค้นก่อนแก้ pref-drink</>}
        snippet="searchTop"
      />
      <Explain
        id="50-032"
        section={SEARCH}
        phase="parts"
        title={<>ต่อไป: 5 ชิ้นของ search</>}
        body={<>embed คำถาม, MATCH กับ k, กรอง namespace, JOIN กลับ, แล้วอ่าน score</>}
        visual={<Stack steps={['embed', 'MATCH + k', 'namespace', 'JOIN', 'score']} />}
      />
      <Code
        id="50-033"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 1: embed คำถามก่อน</>}
        body={<>คำถามต้องเป็นเวกเตอร์จากโมเดลเดียวกับตอนเก็บ ไม่งั้นอยู่คนละที่กัน</>}
        snippet="lesson"
        lines={[[85, 89]]}
        highlight={[[89, 89]]}
      />
      <Explain
        id="50-034"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 2: MATCH ? กับ k = ?</>}
        body={<>MATCH = หาเวกเตอร์ที่ใกล้สุด; k = จำนวนที่ขอ ต้องระบุ k หรือ LIMIT ไม่งั้น error <C>A LIMIT or &apos;k = ?&apos; constraint is required</C></>}
        visual={<Search step="knn" highlight="k" />}
      />
      <Explain
        id="50-035"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 3: กรอง namespace บนตารางเวกเตอร์</>}
        body={<>namespace เป็นคอลัมน์ของ vec0 จึงกรองตอนหาที่ใกล้สุดได้ ผลคือเห็นเฉพาะชั้นของคนนั้น</>}
        visual={<Search step="knn" highlight="filter" />}
      />
      <Code
        id="50-036"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 4: JOIN กลับไปเอาซอง</>}
        body={<><C>m.id = v.rowid</C> ต่อสองตารางเข้าด้วยกัน และ <C>ORDER BY v.distance</C> เรียงจากใกล้สุด</>}
        snippet="lesson"
        lines={[[93, 99]]}
      />
      <Explain
        id="50-037"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 5: score = 1 - distance</>}
        body={<><C>distance</C> 0 = ความหมายเดียวกัน → score 1; ผลจริง 0.1591 → 0.8409 และ 0.1711 → 0.8289</>}
        visual={<Search step="join" highlight="score" />}
      />
      <Example
        id="50-038"
        section={SEARCH}
        phase="example"
        title={<>เรียก search ด้วย limit 2 แล้วได้สองรายการนี้</>}
        body={<>pref-food ขึ้นก่อน pref-drink ทั้งที่ score ต่างกันแค่ 0.012</>}
        snippet="lessonSearch"
        lines={[[141, 144], [148, 148]]}
        notice={<>ผลจริงของ lesson · ค้นก่อนแก้ pref-drink</>}
      />
      <Error
        id="50-039"
        section={SEARCH}
        phase="watchout"
        title={<>ลืมกรอง namespace: ได้ memory ของคนอื่น</>}
        symptom={<>ของ user-2 distance 0.1461 มาก่อนของเรา (0.1591)</>}
        cause={<>เหมือน Part 49 แต่คราวนี้ต้องกรองเองใน SQL</>}
        fix={<>ใส่ <C>v.namespace = ?</C> ใน WHERE</>}
        visual={<Search step="knn" leak />}
      />
      <Output
        id="50-040"
        section={SEARCH}
        phase="watchout"
        title={<>ผลจริง: อันดับ 1 มาจากชั้นอื่น</>}
        body={<>k = 3 แต่ผลลัพธ์มีของ user-2 อยู่ข้างบน</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดผลของข้อ 2–3 ออก</>}
        snippet="leak"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="50-041"
        section="Closing"
        title={<>store ใน RAM กับ store บนดิสก์</>}
        left={<>InMemoryStore: ปิดโปรเซสหาย</>}
        right={<>SQLite: อยู่ถาวร ค้นด้วยเวกเตอร์ได้</>}
        takeaway={<>งานที่ต้องจำข้ามวัน เก็บลงดิสก์ตั้งแต่แรก</>}
      />
      <Compare
        id="50-042"
        section="Closing"
        title={<>ร้านจริง กับตู้กลางของเรา</>}
        left={<>ร้านจริง: คนเก็บบัตรดัชนีให้เอง</>}
        right={<>ที่นี่: เราเขียนซองและบัตรเองใน transaction</>}
        takeaway={<>ลืมเขียนบัตร: ซองอยู่แต่หาไม่เจอ</>}
      />
      <Summary
        id="50-043"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้างสองตาราง + <C>sqliteVec.load</C></>,
          <>put: <C>embed</C> → transaction</>,
          <>ค้นด้วย <C>MATCH + k</C> ในชั้นของเรา</>,
          <>อ่าน score = 1 - distance</>,
          <>ต่อไป Part 51: multi-agent</>,
        ]}
      />
      <Sources
        id="50-044"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.html">sqlite-vec — KNN queries (alexgarcia.xyz/sqlite-vec)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec — vec0 virtual tables, metadata columns (alexgarcia.xyz/sqlite-vec)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/js.html">sqlite-vec — Using in Node.js (sqliteVec.load, Float32Array) (alexgarcia.xyz/sqlite-vec)</A>,
          <A href="https://github.com/WiseLibs/better-sqlite3/blob/master/docs/api.md">better-sqlite3 — API: transaction (github.com/WiseLibs/better-sqlite3)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/stores">LangGraph — Stores: namespace, key, value (docs.langchain.com)</A>,
          <A href="https://docs.mistral.ai/capabilities/embeddings/">Mistral — Embeddings (docs.mistral.ai)</A>,
        ]}
      />
    </Deck>
  );
}
