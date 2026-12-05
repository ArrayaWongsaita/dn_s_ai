import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { CacheDesk, EmptyCall, IndexDesk, StepGrid } from '../visuals/part-83';
import { listings, meta, outputs, topics } from './part-83.data';

const DIFF = 'ทำเฉพาะที่เปลี่ยน';
const CACHE = 'cache ของ vector';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const TRY = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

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
        title={<>ที่ผ่านมา: ล้างกล่องแล้วใส่ใหม่ทั้งกอง</>}
        body={<>Part 60: <C>embed</C> ทุกข้อความ แล้ว <C>replaceChunks</C> = DELETE ทั้งตาราง + INSERT ทุกใบ ทุกครั้งที่ index</>}
        visual={<IndexDesk step="old" />}
      />
      <Output
        id="83-003"
        section="Opening"
        title={<>แก้การ์ดใบเดียว แต่จ่ายทั้งกอง</>}
        body={<>การ์ดเปลี่ยน 1 ใบ แต่ rebuild ทั้งชุด embed 3 ข้อความและเขียน 3 แถว</>}
        snippet="cost"
        notice={<>{TRY}</>}
      />

      {/* ---------------- Topic 1: ทำเฉพาะที่เปลี่ยน ---------------- */}
      <Topic
        id="83-004"
        section={DIFF}
        topic="diff"
        title={<>ทำเฉพาะที่เปลี่ยน</>}
        body={<>เทียบของเดิมกับกองใหม่ แล้วแตะเฉพาะที่ต่าง</>}
        visual={<IndexDesk step="diff" />}
      />
      <Explain
        id="83-005"
        section={DIFF}
        phase="know"
        title={<>กองใหม่กับกล่องบัตร: สามกองที่ต้องแยก</>}
        body={<>เทียบทีละ <C>rowid</C>: เหมือนเดิม = ไม่แตะ · ข้อความเปลี่ยนหรือใบใหม่ = เขียนใหม่ · อยู่ในกล่องแต่ไม่อยู่ในกอง = หายไป</>}
        visual={<IndexDesk step="diff" highlight="groups" />}
      />
      <Example
        id="83-006"
        section={DIFF}
        phase="know"
        title={<>แก้ข้อความใบเดียว แล้วเรียก indexChunks</>}
        body={<>แก้ <C>text</C> ของใบ 2 แล้วเรียกฟังก์ชันเดิม ได้ <C>written: 1</C> กับ <C>unchanged: 3</C></>}
        snippet="update"
        lines={[[165, 167]]}
      />
      <Explain
        id="83-007"
        section={DIFF}
        phase="parts"
        title={<>ต่อไป: 6 ชิ้นของ indexChunks</>}
        body={<>อ่านของเดิม → ใบที่เปลี่ยน → ใบที่หายไป → embed เฉพาะที่เปลี่ยน → เขียนใน transaction → ตัวเลข 5 ช่อง</>}
        visual={<StepGrid steps={['อ่านของเดิม', 'ใบที่เปลี่ยน', 'ใบที่หายไป', 'embed เฉพาะ', 'เขียน transaction', 'ตัวเลข 5 ช่อง']} />}
      />
      <Code
        id="83-008"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 1: อ่านของเดิมก่อน</>}
        body={<>ดึง 4 ค่าเก็บเป็น <C>Map</C> จาก <C>rowid</C> — ของเดิมอยู่ในตารางแล้ว ไม่ต้องจำเอง</>}
        snippet="lesson"
        lines={[[83, 85], [91, 92]]}
      />
      <Explain
        id="83-009"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบใหม่หรือค่าเปลี่ยน</>}
        body={<>ไม่มีแถวเดิม = ใบใหม่; <C>text</C> <C>source</C> <C>category</C> ไม่ตรง = เปลี่ยน — ป้ายเปลี่ยนก็ต้องเขียนใหม่</>}
        visual={<IndexDesk step="changed" />}
      />
      <Explain
        id="83-010"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 3: ใบที่หายไปจากเอกสาร</>}
        body={<>หาว่า <C>rowid</C> ไหนอยู่ในตารางแต่ไม่อยู่ในกองใหม่ — ใบที่ไม่มีใครลบจะยังตอบอยู่</>}
        visual={<IndexDesk step="removed" />}
      />
      <Explain
        id="83-011"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 4: embed เฉพาะที่เปลี่ยน</>}
        body={<>ส่งเฉพาะการ์ดที่เปลี่ยนเข้าครัวครั้งเดียว — ไม่มีใบเปลี่ยน = ไม่เรียก embed เลย</>}
        visual={<IndexDesk step="embed" />}
      />
      <Code
        id="83-012"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 5: เขียนใน transaction — ลบก่อนแล้วใส่</>}
        body={<>vec0 เขียนทับด้วย <C>INSERT</C> ไม่ได้ จึงลบแถวเดิมก่อนแล้วใส่ใหม่ใน transaction เดียว</>}
        snippet="lesson"
        lines={[[118, 119], [122, 124], [132, 132]]}
      />
      <Output
        id="83-013"
        section={DIFF}
        phase="parts"
        title={<>ของจริง: เขียนทับแถวเดิมไม่ได้</>}
        body={<>INSERT ซ้ำ = UNIQUE · UPSERT = not implemented · UPDATE ที่ไม่มีแถว = 0</>}
        snippet="upsert"
        notice={<>{TRY} · ตัด 2 บรรทัด</>}
      />
      <Explain
        id="83-014"
        section={DIFF}
        phase="parts"
        title={<>ชิ้นที่ 6: อ่านตัวเลข 5 ช่องที่คืนมา</>}
        body={<><C>written</C> 0 แปลว่าไม่มีใบต้องเขียน ไม่ใช่กองว่าง · 3 ใบเดิมยังอยู่ · <C>cacheSize</C> 5 คีย์ในทะเบียน</>}
        visual={<IndexDesk step="numbers" />}
      />
      <Output
        id="83-015"
        section={DIFF}
        phase="example"
        title={<>ผลจริงหลังแก้: ค้นเจอข้อความใหม่</>}
        body={<>ใบ 2 ถูกเขียนใหม่ทั้งแถวและ vector คำถามเดิมจึงได้ข้อความใหม่เป็นใบแรก</>}
        snippet="search"
      />
      <Explain
        id="83-016"
        section={DIFF}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่ทำให้ index ผิด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="83-017"
        section={DIFF}
        phase="watchout"
        title={<>ลืมหาใบที่หายไป</>}
        symptom={<>ใบที่เอาออกจากเอกสารแล้วยังตอบ</>}
        cause={<>ไม่มีใครลบแถวในกล่อง</>}
        fix={<>หา <C>removedIds</C> แล้วลบก่อน insert</>}
        visual={<IndexDesk step="removed" danger />}
      />
      <Output
        id="83-018"
        section={DIFF}
        phase="watchout"
        title={<>ของจริง: ใบที่ลบแล้วยังเป็นใบแรก</>}
        body={<>ตารางยังมี 3 แถว และค้น <C>WFH ได้กี่วัน</C> ได้ใบที่ลบแล้ว 0.4151</>}
        snippet="orphans"
        notice={<>{TRY} · ตัด 3 บรรทัด</>}
      />
      <Error
        id="83-019"
        section={DIFF}
        phase="watchout"
        title={<>ไม่มีอะไรเปลี่ยนแต่ยังเรียก embed([])</>}
        symptom={<>400 input is required for embeddings</>}
        cause={<>ส่งลิสต์ว่างเข้าครัว</>}
        fix={<>ถ้า <C>changed.length === 0</C> ก็ไม่ต้องเรียก</>}
        visual={<EmptyCall />}
      />

      {/* ---------------- Topic 2: cache ของ vector ---------------- */}
      <Topic
        id="83-020"
        section={CACHE}
        topic="cache"
        title={<>cache ของ vector</>}
        body={<>ข้อความเดิมไม่ต้องถามครัวซ้ำ</>}
        visual={<CacheDesk step="flow" />}
      />
      <Explain
        id="83-021"
        section={CACHE}
        phase="know"
        title={<>ข้อความเดิม ครัวให้ vector ใกล้เดิม</>}
        body={<>Part 53: embed ซ้ำได้ค่าใกล้เดิม ไม่เป๊ะ — เก็บของเดิมไว้ใช้ได้ ไม่ต้องจ่ายอีกครั้ง</>}
        visual={<CacheDesk step="flow" highlight="hit" />}
      />
      <Code
        id="83-022"
        section={CACHE}
        phase="know"
        title={<>เลขทะเบียน: ชื่อโมเดล + ข้อความ</>}
        body={<>ตัด <C>ชื่อโมเดล + {'\\0'} + ข้อความ</C> เป็นเลขสั้น ๆ: คนละโมเดล = คนละ vector และ <C>{'\\0'}</C> กันสองคู่ให้เลขเดียวกัน</>}
        snippet="lesson"
        lines={[[28, 34]]}
      />
      <Explain
        id="83-023"
        section={CACHE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ embedWithCache</>}
        body={<>ไฟล์ที่จด → ใบที่ขาด → ถามครัวครั้งเดียวแล้วจดกลับ</>}
        visual={<Flow steps={['loadCache', 'missing', 'embed+save']} />}
      />
      <Code
        id="83-024"
        section={CACHE}
        phase="parts"
        title={<>ชิ้นที่ 1: ทะเบียนคือไฟล์ JSON ไฟล์เดียว</>}
        body={<><C>loadCache</C> คืน {'{}'} เมื่อยังไม่มีไฟล์; <C>saveCache</C> สร้างโฟลเดอร์ก่อนแล้วเขียนทั้งไฟล์ทับ</>}
        snippet="lesson"
        lines={[[36, 37], [42, 45]]}
      />
      <Explain
        id="83-025"
        section={CACHE}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบที่ไม่มีในทะเบียนเท่านั้นที่ขาด</>}
        body={<>ไล่ <C>texts</C> ทีละใบ: เจอในทะเบียน = หยิบ vector มาเลย, ไม่เจอ = เข้า <C>missing</C></>}
        visual={<CacheDesk step="miss" />}
      />
      <Explain
        id="83-026"
        section={CACHE}
        phase="parts"
        title={<>ชิ้นที่ 3: ถามครัวครั้งเดียวแล้วจดกลับ</>}
        body={<><C>embed</C> รับใบที่ขาดทั้งกองครั้งเดียว แล้วเขียนลงทะเบียนก่อน <C>saveCache</C> ครั้งเดียว</>}
        visual={<CacheDesk step="save" />}
      />
      <Output
        id="83-027"
        section={CACHE}
        phase="example"
        title={<>ผลจริง: embedded กับ cacheSize ตลอด 4 รอบ</>}
        body={<>รอบที่ไม่มีใบเปลี่ยน embed 0 ข้อความ · <C>cacheSize</C> ขึ้นเป็น 5 ทั้งที่การ์ดเหลือ 3</>}
        snippet="rounds"
      />
      <Explain
        id="83-028"
        section={CACHE}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่ทำให้ cache หลอกเรา</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="83-029"
        section={CACHE}
        phase="watchout"
        title={<>คีย์ไม่มีชื่อโมเดล</>}
        symptom={<>Dimension mismatch: Expected 1024 received 768</>}
        cause={<>หยิบ vector ของโมเดลเก่ามาใช้</>}
        fix={<>ใส่ชื่อโมเดลในคีย์</>}
        visual={<CacheDesk step="key" danger />}
      />
      <Error
        id="83-030"
        section={CACHE}
        phase="watchout"
        title={<>ทะเบียนไม่มีใครลบหน้าเก่า</>}
        symptom={<><C>cacheSize</C> 5 ทั้งที่การ์ด 3 · ไฟล์ 108,786 ไบต์</>}
        cause={<>ไม่มีโค้ดลบ และเขียนทั้งไฟล์ทุกครั้ง</>}
        fix={<>กำหนดเองว่าเมื่อไรจะลบ ตามเวลาหรือขนาด</>}
        visual={<CacheDesk step="grow" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="83-031"
        section="Closing"
        title={<>แก้การ์ดใบเดียว ทางไหนจ่ายเท่าไร</>}
        left={<><B>rebuild ทั้งชุด</B>: embed 3 · เขียน 3 แถว</>}
        right={<><B>diff + cache</B>: embed 1 · เขียน 1 แถว</>}
        takeaway={<>กลางทาง: diff แต่ embed ทั้งกอง = embed 3 · เขียน 1</>}
      />
      <Summary
        id="83-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อัปเดต index เฉพาะใบที่เปลี่ยน</>,
          <>อ่าน 5 ตัวเลขที่คืนมา</>,
          <>เก็บ vector ด้วยคีย์ที่มีชื่อโมเดล</>,
          <>ต่อไป Part 84: Deep Agent เบื้องต้น</>,
        ]}
      />
      <Sources
        id="83-033"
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
