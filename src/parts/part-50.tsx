import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Put, Search, Store, Tables } from '../visuals/part-50';
import { listings, meta, outputs, topics } from './part-50.data';

const TABLES = 'สองตารางคู่กัน';
const PUT = 'put: เขียนข้อความและเวกเตอร์พร้อมกัน';
const SEARCH = 'search: ค้นด้วยความหมายในชั้นของเรา';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part50() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="50-001"
        section="Opening"
        title={<>memory ที่อยู่ถาวร ค้นด้วยความหมาย</>}
        body={<>store ของ Part 49 อยู่ใน RAM ปิดโปรเซสแล้วหาย บทนี้ย้ายลงไฟล์ SQLite แล้วเพิ่มดัชนีให้ค้นด้วยความหมาย</>}
      />
      <Explain
        id="50-002"
        section="Opening"
        title={<>Part 49: ตู้กลางที่อยู่ใน RAM</>}
        body={<><C>InMemoryStore</C> ปิดโปรเซสแล้วหายทั้งตู้ · และ <C>{'search({ query })'}</C> ไม่มี index ให้ค้น คำถามจึงถูกเมิน</>}
        visual={<Store step="ram" />}
      />
      <Explain
        id="50-003"
        section="Opening"
        title={<>ของใหม่: ไฟล์เดียวที่อยู่ต่อ</>}
        body={<>SQLite เก็บฐานข้อมูลทั้งก้อนไว้ในไฟล์เดียว บทนี้ย้ายตู้ลงไฟล์ <C>data/memory.db</C> พร้อมดัชนีของทุกซอง</>}
        visual={<Store step="file" />}
      />

      {/* ---------------- Topic 1: the two tables ---------------- */}
      <Topic id="50-004" section={TABLES} topic="two-tables" title={<>สองตารางคู่กัน</>} body={<>memory หนึ่งอันเก็บเป็นสองแถวที่เลขตรงกัน</>} visual={<Tables />} />
      <Explain
        id="50-005"
        section={TABLES}
        phase="know"
        title={<>ทำไมต้องสองตาราง</>}
        body={<>SQLite เก็บข้อความได้ แต่ไม่รู้จักเวกเตอร์ (ชุดตัวเลขที่แทนความหมาย) · ส่วนขยาย <C>vec0</C> เพิ่มตารางที่หาเวกเตอร์ใกล้สุดให้ จึงต้องมีสองตาราง</>}
        visual={<Tables highlight="vector" />}
      />
      <Code
        id="50-006"
        section={TABLES}
        phase="know"
        title={<>สร้างไฟล์ แล้วโหลดส่วนขยาย</>}
        body={<><C>new Database</C> เปิดไฟล์ให้ (สร้างถ้าไม่มี) แล้ว <C>sqliteVec.load</C> ติดส่วนขยาย <C>vec0</C> เข้ากับคอนเนกชันนี้</>}
        snippet="lesson"
        lines={[[37, 41]]}
        highlight={[[38, 39]]}
      />
      <Code
        id="50-007"
        section={TABLES}
        phase="parts"
        title={<>ตาราง memories เก็บซองของจริง</>}
        body={<><C>id</C> วิ่งเอง · <C>namespace</C> กับ <C>key</C> ห้ามซ้ำคู่กัน (<C>UNIQUE</C>) · <C>value</C> เก็บ JSON เป็นข้อความ</>}
        snippet="lesson"
        lines={[[42, 48]]}
        highlight={[[47, 47]]}
      />
      <Code
        id="50-008"
        section={TABLES}
        phase="parts"
        title={<>ตาราง vec0 เก็บบัตรดัชนี</>}
        body={<>ตารางเสมือนที่ส่วนขยายดูแลแถวให้ · <C>float[1024]</C> = ความยาวเวกเตอร์ · <C>distance_metric=cosine</C> = วิธีวัดระยะ (Part 54)</>}
        snippet="lesson"
        lines={[[50, 53]]}
      />
      <Explain
        id="50-009"
        section={TABLES}
        phase="parts"
        title={<>สองแถวผูกด้วยเลขเดียวกัน</>}
        body={<><C>rowid</C> คือเลขแถวของตาราง — เราเขียน <C>memories.id</C> ลงไปเป็น rowid ของ <C>memory_vectors</C> สองตารางจึงเปิดถึงกันด้วยเลขนี้</>}
        visual={<Tables highlight="link" />}
      />
      <Output
        id="50-010"
        section={TABLES}
        phase="parts"
        title={<>ของจริง: จับคู่ได้ครบ 4/4</>}
        body={<>อ่านสองตารางเทียบกัน: <C>id</C> 1–4 ตรงกับ <C>rowid</C> 1–4 ทุกแถว</>}
        snippet="twoTables"
        notice={PROBE}
      />
      <Explain
        id="50-011"
        section={TABLES}
        phase="parts"
        title={<>namespace เป็นข้อความชุดเดียว</>}
        body={<><C>{'["sqlite-user-1","memories"]'}</C> ถูก <C>join(&quot;/&quot;)</C> เป็น <C>sqlite-user-1/memories</C> แล้วเขียนค่าชุดเดียวกันลงทั้งสองตาราง</>}
        visual={<Tables highlight="namespace" />}
      />
      <Output
        id="50-012"
        section={TABLES}
        phase="example"
        title={<>ของจริง: เก้าตารางในไฟล์เดียว</>}
        body={<><C>vec0</C> สร้างตารางเงาต่อท้ายชื่อ (<C>…_chunks</C>, <C>…_info</C>, <C>…_rowids</C>) ให้เอง และปิดโปรเซสแล้วแถวยังอยู่</>}
        snippet="fileTables"
        notice={PROBE}
      />
      <Error
        id="50-013"
        section={TABLES}
        phase="watchout"
        title={<>ลืม sqliteVec.load: ไม่มี vec0</>}
        symptom={<>สร้างตาราง <C>memory_vectors</C> ไม่ผ่าน</>}
        cause={<>ติดตั้งแล้วแต่ไม่ได้โหลดเข้าคอนเนกชันนี้</>}
        fix={<>เรียก <C>sqliteVec.load(db)</C> ก่อนสั่งสร้างตาราง</>}
        blocks={[outputs.noLoad]}
      />

      {/* ---------------- Topic 2: put ---------------- */}
      <Topic id="50-014" section={PUT} topic="put" title={<>put: เขียนข้อความและเวกเตอร์พร้อมกัน</>} body={<>สองการเขียนในจังหวะเดียว</>} visual={<Put />} />
      <Explain
        id="50-015"
        section={PUT}
        phase="know"
        title={<>put = embed ก่อน แล้วเขียนสองที่</>}
        body={<>หนึ่ง memory ต้องมีสองแถวคู่กัน: ข้อความลง <C>memories</C> เวกเตอร์ 1024 ตัวลง <C>memory_vectors</C> put จึง embed ก่อน</>}
        visual={<Put highlight="embed" />}
      />
      <Code
        id="50-016"
        section={PUT}
        phase="know"
        title={<>put ในโค้ดจริง</>}
        body={<><C>async</C> เพราะต้องรอ embed · ส่ง <C>JSON.stringify(value)</C> ไป embed · เปิด transaction ครอบการเขียนสองตาราง</>}
        snippet="lesson"
        lines={[[63, 67]]}
        highlight={[[67, 67]]}
      />
      <Explain
        id="50-017"
        section={PUT}
        phase="parts"
        title={<>embed ต้องอยู่นอก transaction</>}
        body={<>transaction ของ <C>better-sqlite3</C> ต้องซิงก์ — ใส่ <C>await</C> ข้างในจะได้ <C>Transaction function cannot return a promise</C></>}
        visual={<Put highlight="embed" warn="await" />}
      />
      <Code
        id="50-018"
        section={PUT}
        phase="parts"
        title={<>key เดิม = แก้ค่าเดิม ไม่เพิ่มแถว</>}
        body={<><C>ON CONFLICT (namespace, key) DO UPDATE</C> เขียนทับ <C>value</C> ด้วย <C>excluded.value</C> แล้ว <C>RETURNING id</C> คืนเลขแถวเดิม</>}
        snippet="lesson"
        lines={[[68, 74]]}
        highlight={[[71, 71]]}
      />
      <Code
        id="50-019"
        section={PUT}
        phase="parts"
        title={<>vec0 ไม่มี UPSERT</>}
        body={<>UPSERT คือแก้หรือเพิ่มในคำสั่งเดียว — <C>vec0</C> ทำไม่ได้ จึงลบด้วย rowid แล้ว <C>INSERT</C> ใหม่ (rowid เป็น <C>BigInt</C>, เวกเตอร์เป็น <C>Float32Array</C>)</>}
        snippet="lesson"
        lines={[[76, 81]]}
        highlight={[[77, 77]]}
      />
      <Explain
        id="50-020"
        section={PUT}
        phase="parts"
        title={<>transaction ห่อสองการเขียน</>}
        body={<>ถ้าขั้นใดล้ม ทั้งสองตารางย้อนกลับ — ซองกับบัตรจึงตรงกันเสมอ · <C>transaction()</C> คืนฟังก์ชัน ต้องเรียกด้วย <C>()</C></>}
        visual={<Put highlight="transaction" />}
      />
      <Example
        id="50-021"
        section={PUT}
        phase="example"
        title={<>put ซ้ำ key เดิม: เขียนทับค่าเดิม</>}
        body={<>pref-drink อ่านกลับมาเป็นชาเขียว — put ครั้งที่สองเขียนทับ ไม่ได้เพิ่มแถว</>}
        snippet="lessonUpdate"
        lines={[[152, 154], [160, 160]]}
        notice={<>ผลจริงของ lesson · ตัดบรรทัดค้นหาออก</>}
      />
      <Error
        id="50-022"
        section={PUT}
        phase="watchout"
        title={<>UPSERT บน vec0: ยังไม่รองรับ</>}
        symptom={<>สั่ง UPSERT แล้วไม่ผ่าน</>}
        cause={<>vec0 เป็นตารางเสมือนที่รับ <C>ON CONFLICT</C> ไม่ได้</>}
        fix={<>ลบด้วย rowid แล้ว <C>INSERT</C> ใหม่</>}
        blocks={[outputs.upsertError]}
      />
      <Error
        id="50-023"
        section={PUT}
        phase="watchout"
        title={<>ลืมเขียนบัตร: ซองอยู่ แต่ค้นไม่เจอ</>}
        symptom={<><C>memories</C> 1 แถว · <C>memory_vectors</C> 0 แถว · ผลค้น <C>[]</C></>}
        cause={<>put เขียนแค่ตาราง memories</>}
        fix={<>เขียนทั้งสองตารางใน transaction เดียวเสมอ</>}
        visual={<Put missing="vector" />}
      />

      {/* ---------------- Topic 3: search ---------------- */}
      <Topic id="50-024" section={SEARCH} topic="search" title={<>search: ค้นด้วยความหมายในชั้นของเรา</>} body={<>คำถามเป็นเวกเตอร์ แล้วขอใบที่ใกล้สุดมาสองสามใบ</>} visual={<Search step="knn" />} />
      <Explain
        id="50-025"
        section={SEARCH}
        phase="know"
        title={<>ถามด้วยความหมาย ไม่ใช่ด้วยป้ายซอง</>}
        body={<>คำถาม &quot;ชอบอาหารอะไร&quot; ไม่มีคำว่าพิซซ่าอยู่เลย — เราจึง embed คำถามเป็นเวกเตอร์แล้วเทียบความหมายด้วย <C>distance</C></>}
        visual={<Search step="join" highlight="join" />}
      />
      <Code
        id="50-026"
        section={SEARCH}
        phase="parts"
        title={<>embed คำถามด้วยโมเดลเดิม</>}
        body={<>เวกเตอร์ของคำถามต้องมาจากโมเดลเดียวกับตอนเก็บ ไม่งั้นอยู่คนละที่กัน แล้วเทียบกันไม่ได้</>}
        snippet="lesson"
        lines={[[85, 89]]}
        highlight={[[89, 89]]}
      />
      <Explain
        id="50-027"
        section={SEARCH}
        phase="parts"
        title={<>MATCH กับ k: ต้องบอกจำนวนที่ขอ</>}
        body={<><C>MATCH</C> หาเวกเตอร์ที่ใกล้สุด ส่วน <C>k</C> บอกว่าเอากี่ใบ · ไม่ใส่ <C>k</C> หรือ <C>LIMIT</C> จะได้ error <C>A LIMIT or &apos;k = ?&apos; constraint is required</C></>}
        visual={<Search step="join" highlight="k" />}
      />
      <Explain
        id="50-028"
        section={SEARCH}
        phase="parts"
        title={<>กรอง namespace ตอนหา</>}
        body={<>namespace เป็นคอลัมน์ของ <C>vec0</C> จึงกรองใน <C>WHERE</C> ได้เลย ผลคือเห็นเฉพาะบัตรในชั้นของคนนั้น</>}
        visual={<Search step="join" highlight="filter" />}
      />
      <Code
        id="50-029"
        section={SEARCH}
        phase="parts"
        title={<>JOIN กลับไปเอาซอง</>}
        body={<><C>m.id = v.rowid</C> คือการ JOIN สองตารางเข้าด้วยกัน แล้ว <C>ORDER BY v.distance</C> เรียงจากใกล้สุด</>}
        snippet="lesson"
        lines={[[93, 99]]}
        highlight={[[95, 95]]}
      />
      <Code
        id="50-030"
        section={SEARCH}
        phase="parts"
        title={<>score = 1 - distance</>}
        body={<>distance 0 = ความหมายเดียวกัน จึงได้ score 1 · ผลจริง 0.1591 → 0.8409 และ 0.1711 → 0.8289</>}
        snippet="lesson"
        lines={[[107, 112]]}
        highlight={[[111, 111]]}
      />
      <Code
        id="50-031"
        section={SEARCH}
        phase="example"
        title={<>เรียก search ด้วย limit 2</>}
        body={<>ส่งเวกเตอร์ของคำถามกับจำนวนที่ขอ — <C>limit: 2</C> คือขอแค่สองใบ</>}
        snippet="lesson"
        lines={[[141, 144]]}
      />
      <Output
        id="50-032"
        section={SEARCH}
        phase="example"
        title={<>ผลจริง: pref-food ขึ้นก่อน</>}
        body={<>score 0.8409 กับ 0.8289 ต่างกันแค่ 0.012 ทั้งคู่เข้ามาเพราะความหมายใกล้ ไม่ใช่เพราะคำตรงกัน</>}
        snippet="lessonSearch"
        notice={<>ผลจริงของ lesson · limit 2</>}
      />
      <Error
        id="50-033"
        section={SEARCH}
        phase="watchout"
        title={<>ลืมกรอง namespace: ได้ของคนอื่น</>}
        symptom={<>ของ user-2 distance 0.1461 มาก่อนของเรา 0.1591</>}
        cause={<>WHERE ขาด <C>v.namespace = ?</C></>}
        fix={<>ใส่ <C>v.namespace = ?</C> ใน WHERE ทุกครั้ง</>}
        visual={<Search step="join" leak />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="50-034"
        section="Closing"
        title={<>store ใน RAM กับบนดิสก์</>}
        left={<>InMemoryStore: ปิดโปรเซสแล้วหาย</>}
        right={<>SQLite + vec0: อยู่ต่อ และค้นด้วยเวกเตอร์ได้</>}
        takeaway={<>งานที่ต้องจำข้ามวัน เก็บลงดิสก์ตั้งแต่แรก</>}
      />
      <Compare
        id="50-035"
        section="Closing"
        title={<>memories กับ memory_vectors</>}
        left={<>memories: เก็บข้อความของจริง</>}
        right={<>memory_vectors: เก็บบัตรดัชนี</>}
        takeaway={<>ลืมข้างใดข้างหนึ่ง: ซองอยู่แต่หาไม่เจอ</>}
      />
      <Summary
        id="50-036"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สองตารางในไฟล์เดียว + <C>sqliteVec.load</C></>,
          <>put: embed นอก transaction</>,
          <>search: <C>MATCH</C> + <C>k</C> + namespace</>,
          <>score = 1 - distance</>,
          <>ต่อไป Part 51: multi-agent</>,
        ]}
      />
      <Sources
        id="50-037"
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
