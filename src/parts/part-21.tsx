import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { CtorDoors, DeleteThread, PgScene, ResumeScene, TablesCard, TwoStores } from '../visuals/part-21';
import { listings, meta, outputs, topics } from './part-21.data';

const SAVER = 'PostgresSaver: ตู้เก็บความจำหลังร้าน';
const SETUP = 'setup + end: เตรียมตู้และปิดตู้';
const RESUME = 'resume: ปิดโปรเซสแล้วคุยต่อ';

export default function Part21() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="21-001"
        section="Opening"
        title={<>จำข้ามโปรเซสด้วย Postgres</>}
        body={<>จบ Part นี้ agent จะจำบทสนทนาได้หลังปิดโปรแกรม และคุณเปิดดู checkpoint ที่เก็บใน Postgres ได้</>}
      />
      <Explain
        id="21-002"
        section="Opening"
        title={<>Part 19: ความจำอยู่บนเคาน์เตอร์</>}
        body={<><C>MemorySaver</C> เก็บ checkpoint ไว้ใน RAM ของโปรเซส; ปิดโปรแกรมเมื่อไร ความจำก็หาย</>}
        visual={<TwoStores mode="ram" />}
      />
      <Explain
        id="21-003"
        section="Opening"
        title={<>Postgres อยู่คนละโปรเซสกับเรา</>}
        body={<>Postgres เป็นโปรแกรมฐานข้อมูลที่แยกออกไป เก็บข้อมูลลงดิสก์; ปิดโปรแกรมเรา ตู้ยังอยู่</>}
        visual={<TwoStores mode="pg" />}
      />

      {/* ---------------- Topic 1: PostgresSaver ---------------- */}
      <Topic
        id="21-004"
        section={SAVER}
        topic="saver"
        title={<>PostgresSaver: ตู้เก็บความจำหลังร้าน</>}
        body={<>checkpointer ตัวเดิม แต่เก็บลง Postgres</>}
        visual={<PgScene step="cabinet" />}
      />
      <Explain
        id="21-005"
        section={SAVER}
        phase="know"
        title={<>เปลี่ยนที่เก็บ ไม่ต้องแก้ agent</>}
        body={<><C>MemorySaver</C> เก็บใน RAM; <C>PostgresSaver</C> เก็บใน Postgres; ทั้งคู่เสียบช่อง <C>checkpointer</C> เดิม</>}
        visual={<PgScene step="cabinet" highlight="slot" />}
      />
      <Explain
        id="21-006"
        section={SAVER}
        phase="parts"
        title={<>ชิ้นที่ 1: connection string</>}
        body={<>บอกที่อยู่และสิทธิ์ของฐานข้อมูล; เก็บใน <C>.env</C> เป็น <C>LANGGRAPH_DATABASE_URL</C>; ห้าม hardcode</>}
        visual={<PgScene step="key" />}
      />
      <Explain
        id="21-007"
        section={SAVER}
        phase="parts"
        title={<>ชิ้นที่ 2: fromConnString</>}
        body={<>สร้าง <C>PostgresSaver</C> จาก connection string; ข้างในเปิด <B>pool</B> (ชุด connection) ไปที่ฐานข้อมูล</>}
        visual={<PgScene step="connect" />}
      />
      <Explain
        id="21-008"
        section={SAVER}
        phase="parts"
        title={<>ชิ้นที่ 3: ช่อง checkpointer</>}
        body={<>ใส่ <C>PostgresSaver</C> ในช่องเดิมที่เคยใส่ <C>MemorySaver</C>; agent ไม่รู้ว่าข้างหลังเป็น Postgres</>}
        visual={<PgScene step="slot" />}
      />
      <Code
        id="21-009"
        section={SAVER}
        phase="example"
        title={<>ประกอบสามชิ้นในโค้ดจริง</>}
        body={<>อ่านที่อยู่จาก <C>env</C>, สร้าง <C>PostgresSaver</C> แล้วใส่ในช่อง <C>checkpointer</C>; ยังต้อง <C>setup</C> ก่อนรัน</>}
        snippet="lesson23"
        lines={[[23, 25], [31, 36]]}
        highlight={[[25, 25]]}
      />
      <Error
        id="21-010"
        section={SAVER}
        phase="watchout"
        title={<>new PostgresSaver(url) ใช้ไม่ได้</>}
        symptom={<><C>TypeError: this.pool.connect is not a function</C></>}
        cause={<>constructor รับ pool ไม่ใช่ URL</>}
        fix={<>ใช้ <C>fromConnString(url)</C></>}
        visual={<CtorDoors />}
      />
      <Output
        id="21-011"
        section={SAVER}
        phase="watchout"
        title={<>ของจริง: new แล้วพังตอน setup</>}
        body={<>TypeScript เตือนก่อน; ถ้าฝืนรันจะพังแบบนี้</>}
        notice={<>ผลจริง probe E — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeE"
      />

      {/* ---------------- Topic 2: setup + end ---------------- */}
      <Topic
        id="21-012"
        section={SETUP}
        topic="setup"
        title={<>setup + end: เตรียมตู้และปิดตู้</>}
        body={<>สร้างตารางก่อนใช้ และปิด connection เมื่อจบ</>}
        visual={<PgScene step="setup" />}
      />
      <Explain
        id="21-013"
        section={SETUP}
        phase="know"
        title={<>ก่อนใช้ตู้ ต้องสร้างตารางก่อน</>}
        body={<><C>setup()</C> สร้างตารางที่ checkpointer ต้องใช้; เรียกก่อน <C>invoke</C>; เรียกซ้ำได้ไม่ error</>}
        visual={<PgScene step="setup" highlight="tables" />}
      />
      <Explain
        id="21-014"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 1: setup() สร้าง 4 ตาราง</>}
        body={<><C>checkpoints</C> คือตารางหลัก; อีกสามตัวเก็บส่วนขยายของ checkpoint</>}
        visual={<TablesCard />}
      />
      <Explain
        id="21-015"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 2: end() ปิด pool</>}
        body={<><C>fromConnString</C> เปิด pool ไว้; <C>end()</C> ปิดทั้งหมด; ลืมแล้วโปรเซสค้าง</>}
        visual={<PgScene step="end" />}
      />
      <Code
        id="21-016"
        section={SETUP}
        phase="example"
        title={<>setup → invoke → end</>}
        body={<>setup ก่อน invoke; ปิดท้ายด้วย <C>end()</C></>}
        snippet="lesson23"
        lines={[[29, 29], [38, 43], [49, 49]]}
      />
      <Output
        id="21-017"
        section={SETUP}
        phase="example"
        title={<>ผลจริง: บันทึกลง Postgres แล้ว</>}
        body={<>agent ตอบปกติ; เบื้องหลัง checkpointer เขียนลงตาราง <C>checkpoints</C>; thread คือ <C>pg-demo-1</C></>}
        snippet="lesson23"
      />
      <Error
        id="21-018"
        section={SETUP}
        phase="watchout"
        title={<>ลืม setup(): ยังไม่มีตาราง</>}
        symptom={<><C>error code 42P01</C>: relation &quot;checkpoints&quot; does not exist</>}
        cause={<>ยังไม่ได้สร้างตารางในฐานข้อมูล</>}
        fix={<><C>await checkpointer.setup()</C> ก่อน invoke</>}
        visual={<PgScene step="noSetup" />}
      />
      <Output
        id="21-019"
        section={SETUP}
        phase="watchout"
        title={<>ของจริง: error บอกว่าตารางหาย</>}
        body={<>ทดลองในพื้นที่แยกชื่อ <C>p21_no_setup</C> เพื่อไม่แตะข้อมูลจริง</>}
        notice={<>ผลจริง probe A (ตัด stack trace) — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeA"
      />
      <Error
        id="21-020"
        section={SETUP}
        phase="watchout"
        title={<>ลืม end(): โปรเซสไม่จบ</>}
        symptom={<>พิมพ์ผลครบแล้ว แต่โปรเซสยังค้าง</>}
        cause={<>pool ยังเปิด connection ค้างอยู่</>}
        fix={<><C>await checkpointer.end()</C> ตอนจบ</>}
        visual={<PgScene step="endWrong" />}
      />
      <Output
        id="21-021"
        section={SETUP}
        phase="watchout"
        title={<>ของจริง: รอ 8 วินาทีก็ยังไม่จบ</>}
        body={<>บรรทัด timeout มาจากตัวรัน ไม่ใช่โปรแกรม</>}
        notice={<>ผลจริง probe B — รันด้วย timeout 8 วินาที; โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 3: resume ---------------- */}
      <Topic
        id="21-022"
        section={RESUME}
        topic="resume"
        title={<>resume: ปิดโปรเซสแล้วคุยต่อ</>}
        body={<>PostgresSaver ใหม่ + thread_id เดิม = ประวัติเดิม</>}
        visual={<ResumeScene step="scene" />}
      />
      <Explain
        id="21-023"
        section={RESUME}
        phase="know"
        title={<>โปรเซสใหม่เปิดตู้ด้วยเลขโต๊ะเดิม</>}
        body={<>PostgresSaver ใหม่ต่อฐานข้อมูลเดิม; createAgent ใหม่; ส่ง thread_id เดิม; checkpointer โหลดประวัติให้</>}
        visual={<ResumeScene step="resume" />}
      />
      <Output
        id="21-024"
        section={RESUME}
        phase="know"
        title={<>ผลจริง: คนละโปรเซสก็ยังจำได้</>}
        body={<>โปรเซส save เขียนชื่อ; ปิดแล้วเปิดโปรเซส ask ใหม่; ถามชื่อได้</>}
        notice={<>ผลจริง probe G — สองโปรเซสแยกกัน (โค้ดทดลอง)</>}
        snippet="probeG"
      />
      <Explain
        id="21-025"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 1: PostgresSaver ตัวใหม่</>}
        body={<>หลัง <C>end()</C> ตัวเก่าใช้ไม่ได้; โปรเซสใหม่สร้าง <C>PostgresSaver</C> ใหม่จาก connection string เดิม</>}
        visual={<ResumeScene step="newsaver" />}
      />
      <Explain
        id="21-026"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 2: thread_id เดิม</>}
        body={<>Part 19: <C>thread_id</C> คือเลขโต๊ะ; ค่าเดิมโหลดบทสนทนาเดิม; ค่าต่างเริ่ม thread ใหม่</>}
        visual={<ResumeScene step="tag" />}
      />
      <Explain
        id="21-027"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 3: deleteThread</>}
        body={<>ลบ checkpoint ทั้งหมดของ thread; lesson 24 ใช้ล้างก่อนเริ่ม; ไม่ลบ = ประวัติเก่าต่อ</>}
        visual={<DeleteThread />}
      />
      <Code
        id="21-028"
        section={RESUME}
        phase="example"
        title={<>PostgresSaver ใหม่ต่อฐานข้อมูลเดิม</>}
        body={<>thread_id เดิม; <C>saver2</C> ต่อฐานข้อมูลเดิม; <C>agent2</C> ใช้ <C>saver2</C> แล้ว invoke ด้วย config เดิม</>}
        snippet="lesson24"
        lines={[[20, 21], [44, 50]]}
        highlight={[[44, 44]]}
      />
      <Output
        id="21-029"
        section={RESUME}
        phase="example"
        title={<>ผลจริง: รอบสองตอบชื่อได้</>}
        body={<>PostgresSaver ใหม่โหลดประวัติ; 2 รอบ = 6 checkpoints (รอบละ 3)</>}
        notice={<>ผลจริง lesson 24 — ตัดรอบ 1; นับแถวในฐานข้อมูล</>}
        snippet="lesson24"
      />
      <Error
        id="21-030"
        section={RESUME}
        phase="watchout"
        title={<>ใช้ PostgresSaver เดิมหลัง end()</>}
        symptom={<><C>Error: Cannot use a pool after calling end on the pool</C></>}
        cause={<><C>end()</C> ปิด pool ไปแล้ว</>}
        fix={<>สร้าง <C>PostgresSaver</C> ใหม่เหมือนโปรเซสใหม่</>}
        visual={<ResumeScene step="old" />}
      />
      <Output
        id="21-031"
        section={RESUME}
        phase="watchout"
        title={<>ของจริง: pool ปิดแล้วใช้ต่อไม่ได้</>}
        body={<>สร้างใหม่เท่านั้น; lesson 24 จึงมี <C>PostgresSaver</C> สองตัว</>}
        notice={<>ผลจริง probe C — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="21-032"
        section="Closing"
        title={<>MemorySaver หรือ PostgresSaver</>}
        left={<>RAM: หายเมื่อปิดโปรเซส เหมาะทดลอง</>}
        right={<>Postgres: อยู่ข้ามโปรเซส ใช้จริง</>}
        takeaway={<>ใน Part นี้ Postgres เก็บเฉพาะ checkpoint</>}
      />
      <Summary
        id="21-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ต่อ <C>PostgresSaver</C> เข้ากับ agent</>,
          <><C>setup</C> สร้างตาราง, <C>end</C> ปิด pool</>,
          <><C>PostgresSaver</C> ใหม่ + <C>thread_id</C> เดิม</>,
          <><C>deleteThread</C> ล้าง thread</>,
        ]}
      />
      <Sources
        id="21-034"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/add-memory">LangChain docs: Memory — Postgres checkpointer, setup, deleteThread (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangChain docs: Checkpointers — checkpoint ทุก super-step, thread_id (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangChain docs: Persistence — MemorySaver ใน RAM, PostgresSaver ใน production (docs.langchain.com)</A>,
          <A href="https://www.npmjs.com/package/@langchain/langgraph-checkpoint-postgres">npm: @langchain/langgraph-checkpoint-postgres — README, fromConnString, setup (npmjs.com)</A>,
          <A href="https://node-postgres.com/apis/pool">node-postgres docs: Pool — pool.end (node-postgres.com)</A>,
        ]}
      />
    </Deck>
  );
}
