import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { CacheDesk, EmptyCall, IndexDesk } from '../visuals/part-83';
import { listings, meta, outputs, topics } from './part-83.data';

const DIFF = 'ทำเฉพาะที่เปลี่ยน';
const CACHE = 'cache ของ vector';
const EXPERIMENT = <>โค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part83() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="83-001"
        section="Opening"
        title={<>อัปเดต index แค่ที่เปลี่ยน</>}
        body={<>จบ Part นี้ คุณอัปเดต index ใหม่โดยไม่ต้อง embed ทั้งกอง และบอกได้ว่าอะไรถูกจ่ายซ้ำ</>}
      />
      <Explain
        id="83-002"
        section="Opening"
        title={<>Part 60: ล้างกล่องแล้วใส่ใหม่ทั้งกอง</>}
        body={<>index แบบเดิม: <C>embed</C> ทุกข้อความ แล้ว <C>replaceChunks</C> = DELETE ทั้งตาราง + INSERT ทุกใบ — เปลี่ยนใบเดียวก็จ่ายทั้งกอง</>}
        visual={<IndexDesk step="old" />}
      />
      <Output
        id="83-003"
        section="Opening"
        title={<>เปลี่ยนใบเดียว แต่จ่ายทั้งกอง</>}
        body={<>แก้ใบ 2 แล้ว rebuild: embed 3 ข้อความ เขียน 3 แถว — จ่ายตามจำนวนการ์ด ไม่ใช่ใบที่เปลี่ยน</>}
        snippet="cost"
        notice={<>{EXPERIMENT} · ตัด 2 บรรทัด</>}
      />

      {/* ---------------- Topic 1: ทำเฉพาะที่เปลี่ยน ---------------- */}
      <Topic
        id="83-004"
        section={DIFF}
        topic="diff"
        title={<>ทำเฉพาะที่เปลี่ยน</>}
        body={<>เทียบของเดิมกับกองใหม่ แล้วแตะเฉพาะที่ต่าง</>}
        visual={<IndexDesk step="compare" />}
      />
      <Explain
        id="83-005"
        section={DIFF}
        phase="know"
        title={<>เทียบทีละ rowid ได้สามกอง</>}
        body={<>เหมือนเดิม = ไม่แตะ · ใหม่หรือข้อความ/ป้ายเปลี่ยน = เขียนใหม่ · อยู่ในกล่องแต่ไม่อยู่ในกอง = ต้องลบ</>}
        visual={<IndexDesk step="groups" />}
      />
      <Code
        id="83-006"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 1: อ่านของเดิมขึ้นมา</>}
        body={<><C>SELECT</C> <C>rowid</C>, <C>text</C>, <C>source</C>, <C>category</C> จาก <C>vec_chunks</C> แล้วเก็บเป็น <C>Map</C> จาก rowid — ค่าที่ต้องเทียบอยู่ในมือแล้ว</>}
        snippet="lesson"
        lines={[[83, 85], [91, 92]]}
      />
      <Code
        id="83-007"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 2: หาใบที่ต้องเขียน</>}
        body={<><C>changed</C> = ใบใหม่หรือค่าที่เก็บไม่ตรง; อีกฝั่งคือ <C>removedIds</C> = rowid ที่ตารางมีแต่กองใหม่ไม่มี — ทั้งคู่จะถูกแตะใน transaction</>}
        snippet="lesson"
        lines={[[94, 103]]}
      />
      <Explain
        id="83-008"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 3: embed เฉพาะที่เปลี่ยน</>}
        body={<>ส่งข้อความของ <C>changed</C> เข้าครัวครั้งเดียว — ไม่มีใบเปลี่ยน = ไม่เรียก <C>embed</C> เลย ไม่ต้องส่งลิสต์ว่าง</>}
        visual={<IndexDesk step="embed" />}
      />
      <Code
        id="83-009"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 4: เขียนใน transaction</>}
        body={<>ใน <C>db.transaction</C>: ลบแถวเดิมของใบที่เปลี่ยนก่อน แล้ว INSERT ใหม่; ใบที่หายไปก็ลบในลูปเดียวกัน</>}
        snippet="lesson"
        lines={[[118, 119], [122, 124], [132, 132]]}
      />
      <Output
        id="83-010"
        section={DIFF}
        phase="parts"
        title={<>ของจริง: เขียนทับแถวเดิม</>}
        body={<>INSERT ซ้ำ = UNIQUE, UPSERT ไม่รองรับ; UPDATE แก้ได้เฉพาะแถวที่มี — ใบใหม่ได้ 0 แถวเงียบ ๆ</>}
        snippet="upsert"
        notice={<>{EXPERIMENT} · ตัด 2 บรรทัด</>}
      />
      <Example
        id="83-011"
        section={DIFF}
        phase="example"
        title={<>ผลจริง: แก้ใบเดียว เขียนใบเดียว</>}
        body={<>แก้ <C>text</C> ใบ 2 แล้วเรียก <C>indexChunks</C>: เขียน 1 ใบ ไม่ลบใบไหน และ 3 ใบเดิมไม่ถูกแตะ — <C>embedded</C>/<C>cacheSize</C> มาจากทะเบียนในหัวข้อถัดไป</>}
        snippet="update"
        lines={[[165, 167]]}
      />
      <Output
        id="83-012"
        section={DIFF}
        phase="example"
        title={<>ผลจริง: คำถามเดิมได้ข้อความใหม่</>}
        body={<>คำถามเดิม “ลาป่วยได้กี่วัน” ได้ข้อความใหม่ของใบ 2 เป็นใบแรก — เพราะทั้งแถวและ vector ถูกเขียนใหม่</>}
        snippet="search"
      />
      <Error
        id="83-013"
        section={DIFF}
        phase="watchout"
        title={<>ลืมหาใบที่หายไป</>}
        symptom={<>ใบที่เอาออกจากเอกสารแล้วยังตอบ</>}
        cause={<>ไม่มีโค้ดลบแถวที่ไม่อยู่ในกองใหม่</>}
        fix={<>หา <C>removedIds</C> แล้วลบก่อน insert</>}
        visual={<IndexDesk step="removed" danger />}
      />
      <Output
        id="83-014"
        section={DIFF}
        phase="watchout"
        title={<>ผลจริง: ใบที่ลบแล้วยังเป็นใบแรก</>}
        body={<>ทั้งที่ใบ 3 ไม่อยู่ในกองใหม่แล้ว — แถวเก่ายังอยู่ในตารางและยังตอบเป็นใบแรก 0.4151</>}
        snippet="orphans"
        notice={<>{EXPERIMENT} · ตัด 3 บรรทัด</>}
      />
      <Error
        id="83-015"
        section={DIFF}
        phase="watchout"
        title={<>ไม่มีอะไรเปลี่ยนแต่ยังเรียก embed([])</>}
        symptom={<>400: input is required for embeddings</>}
        cause={<>ส่งลิสต์ว่างเข้าครัว</>}
        fix={<>ถ้า <C>changed.length === 0</C> ก็ไม่เรียก <C>embed</C></>}
        visual={<EmptyCall />}
      />

      {/* ---------------- Topic 2: cache ของ vector ---------------- */}
      <Topic
        id="83-016"
        section={CACHE}
        topic="cache"
        title={<>cache ของ vector</>}
        body={<>จด vector ที่เคยได้ไว้ ใช้ซ้ำโดยไม่ต้องถามครัว</>}
        visual={<CacheDesk step="flow" />}
      />
      <Compare
        id="83-017"
        section={CACHE}
        phase="know"
        title={<>ข้อความเดิมไม่ต้องถามครัวซ้ำ</>}
        left={<><B>ครั้งแรก</B>: ข้อความใหม่ → embed</>}
        right={<><B>ครั้งต่อไป</B>: ทะเบียนมีแล้ว → ใช้ vector เดิม</>}
        takeaway={<>Part 53: embed ซ้ำได้ vector ใกล้เดิม — ใช้ของเดิมได้</>}
      />
      <Code
        id="83-018"
        section={CACHE}
        phase="know"
        title={<>เลขทะเบียน: ชื่อโมเดล + ข้อความ</>}
        body={<><C>hashText</C> ใช้ sha256 ตัด (ชื่อโมเดล + <C>{'\\0'}</C> + ข้อความ) เป็นเลข 64 ตัวของทั้งคู่; <C>{'\\0'}</C> คั่นไม่ให้ชื่อโมเดลกับข้อความต่อกัน</>}
        snippet="lesson"
        lines={[[28, 34]]}
      />
      <Code
        id="83-019"
        section={CACHE}
        phase="parts"
        title={<>ชิ้นที่ 1: ทะเบียนคือไฟล์ JSON</>}
        body={<>ทะเบียนคือ <C>data/embedding-cache.json</C> ไฟล์เดียว: <C>loadCache</C> คืน <C>{'{}'}</C> เมื่อยังไม่มีไฟล์; <C>saveCache</C> สร้างโฟลเดอร์ก่อนแล้วเขียนทับ</>}
        snippet="lesson"
        lines={[[36, 45]]}
      />
      <Explain
        id="83-020"
        section={CACHE}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบที่ไม่มีในทะเบียนคือใบที่ขาด</>}
        body={<>ไล่ <C>texts</C> ทีละใบ: เจอในทะเบียน = หยิบ vector เดิมมาเลย, ไม่เจอ = เข้า <C>missing</C> รอ embed</>}
        visual={<CacheDesk step="miss" />}
      />
      <Code
        id="83-021"
        section={CACHE}
        phase="parts"
        title={<>ชิ้นที่ 3: ถามครัวครั้งเดียวแล้วจดกลับ</>}
        body={<><C>embed(missing.map(...))</C> ครั้งเดียว; เขียน vector ลงทะเบียนทุกใบแล้ว <C>saveCache</C> ครั้งเดียว — ไม่มีใบขาด = ไม่เรียก embed</>}
        snippet="lesson"
        lines={[[62, 72]]}
      />
      <Output
        id="83-022"
        section={CACHE}
        phase="example"
        title={<>ผลจริง: 4 รอบของ embedded กับ cacheSize</>}
        body={<>รอบที่ 4 ไม่มีใบเปลี่ยน: <C>embedded</C> 0 · <C>cacheSize</C> 5 ทั้งที่การ์ดเหลือ 3 — ทะเบียนเก็บของเก่าไว้ ไม่มีใครลบ</>}
        snippet="rounds"
      />
      <Error
        id="83-023"
        section={CACHE}
        phase="watchout"
        title={<>เลขทะเบียนไม่มีชื่อโมเดล</>}
        symptom={<>Dimension mismatch for inserted vector: Expected 1024 dimensions but received 768.</>}
        cause={<>เลขทะเบียนมีแค่ข้อความ</>}
        fix={<>ใส่ชื่อโมเดลตอนทำเลขทะเบียน</>}
        visual={<CacheDesk step="key" danger />}
      />
      <Error
        id="83-024"
        section={CACHE}
        phase="watchout"
        title={<>ทะเบียนไม่มีใครลบหน้าเก่า</>}
        symptom={<><C>cacheSize</C> 5 ทั้งที่การ์ด 3 · ไฟล์ 108,786 ไบต์</>}
        cause={<>ไม่มีโค้ดลบ และเขียนทั้งไฟล์ทุกครั้ง</>}
        fix={<>กำหนดเองว่าจะลบเมื่อไร ตามเวลาหรือขนาด</>}
        visual={<CacheDesk step="grow" danger />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="83-025"
        section="Closing"
        title={<>แก้ใบเดียว ทางไหนจ่ายเท่าไร</>}
        left={<><B>rebuild ทั้งชุด</B>: embed 3 · เขียน 3</>}
        right={<><B>เทียบ + cache</B>: embed 1 · เขียน 1</>}
        takeaway={<>กลางทาง: เทียบแต่ embed ทั้งกอง = 3 · เขียน 1</>}
      />
      <Summary
        id="83-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อัปเดต index เฉพาะใบที่เปลี่ยน</>,
          <>อ่าน 5 ตัวเลขที่คืนมา</>,
          <>เก็บ vector ด้วยเลขทะเบียนที่มีชื่อโมเดล</>,
          <>ต่อไป Part 84: Deep Agent เบื้องต้น</>,
        ]}
      />
      <Sources
        id="83-027"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://nodejs.org/api/crypto.html">Node.js crypto — hash.update / hash.digest (nodejs.org)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec — CreateEmbeddingRequest: model, input (github.com/openai/openai-openapi)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec — vec0 virtual table: float[N], metadata, +text (alexgarcia.xyz)</A>,
          <A href="https://docs.mistral.ai/capabilities/embeddings/">Mistral — Embeddings: one model, one vector space (docs.mistral.ai)</A>,
        ]}
      />
    </Deck>
  );
}
