import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { PgCabinet, PgStack } from '../visuals/part-21';
import { listings, meta, outputs, topics } from './part-21.data';

const SAVER = 'PostgresSaver: ตู้เก็บความจำหลังร้าน';
const SETUP = 'setup + end: เตรียมตู้และปิดตู้';
const RESUME = 'resume: ปิดโปรเซสแล้วคุยต่อ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part21() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="21-001"
        section="Opening"
        title={<>จำข้ามโปรเซสด้วย Postgres</>}
        body={<>จบ Part นี้ คุณย้ายความจำของ agent ไป Postgres และคุยต่อได้หลังปิดโปรแกรม</>}
      />
      <Explain
        id="21-002"
        section="Opening"
        title={<>ปิดร้านแล้ว ลิ้นชักบนเคาน์เตอร์ว่าง</>}
        body={<>Part 19: <C>MemorySaver</C> เก็บ checkpoint ไว้ใน RAM ของโปรเซส; ปิดโปรแกรม = ความจำหาย</>}
        visual={<PgCabinet step="ram" />}
      />
      <Explain
        id="21-003"
        section="Opening"
        title={<>ย้ายลิ้นชักไปตู้หลังร้าน</>}
        body={<>Postgres เป็นฐานข้อมูลคนละโปรเซส; เก็บ checkpoint ไว้ที่นั่น; ปิดร้านแล้วตู้ยังอยู่</>}
        visual={<PgCabinet step="cabinet" />}
      />

      {/* ---------------- Topic 1: PostgresSaver ---------------- */}
      <Topic
        id="21-004"
        section={SAVER}
        topic="saver"
        title={<>PostgresSaver: ตู้เก็บความจำ</>}
        body={<>checkpointer ที่เก็บใน Postgres แทน RAM</>}
        visual={<PgCabinet step="cabinet" />}
      />
      <Explain
        id="21-005"
        section={SAVER}
        phase="know"
        title={<>ความจำอยู่คนละโปรเซสกับเรา</>}
        body={<>MemorySaver อยู่ในโปรเซสเรา; PostgresSaver เก็บใน Postgres ซึ่งเป็นคนละโปรเซส; ปิดโปรแกรมเรา ตู้ยังอยู่</>}
        visual={<PgCabinet step="cabinet" highlight="db" />}
      />
      <Code
        id="21-006"
        section={SAVER}
        phase="know"
        title={<>เปลี่ยนแค่ที่เก็บ ไม่ต้องแก้ agent</>}
        body={<>สร้าง saver จากที่อยู่ฐานข้อมูล; ใส่ช่อง <C>checkpointer</C> เดิม; ยัง invoke ไม่ได้จนเตรียมตาราง</>}
        notice={<>เตรียมตารางอยู่ในหัวข้อถัดไป</>}
        snippet="lesson23"
        lines={[[23, 23], [25, 25], [31, 36]]}
      />
      <Explain
        id="21-007"
        section={SAVER}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ PostgresSaver</>}
        body={<>connection string, fromConnString และช่อง checkpointer</>}
        visual={<PgStack steps={['1 connection string', '2 fromConnString', '3 checkpointer']} />}
      />
      <Explain
        id="21-008"
        section={SAVER}
        phase="parts"
        title={<>ชิ้นที่ 1: connection string คือที่อยู่ตู้ + กุญแจ</>}
        body={<>บอกที่อยู่และสิทธิ์ของฐานข้อมูล; เก็บใน <C>.env</C> เป็น <C>LANGGRAPH_DATABASE_URL</C>; ห้ามพิมพ์หรือ hardcode</>}
        visual={<PgCabinet step="key" highlight="key" />}
      />
      <Explain
        id="21-009"
        section={SAVER}
        phase="parts"
        title={<>ชิ้นที่ 2: fromConnString เปิดประตูตู้</>}
        body={<>สร้าง PostgresSaver พร้อม pool (ชุด connection) ไปที่ฐานข้อมูล; ต่างจาก <C>new MemorySaver()</C> ที่ไม่ต้องใช้ที่อยู่</>}
        visual={<PgCabinet step="connect" highlight="pool" />}
      />
      <Explain
        id="21-010"
        section={SAVER}
        phase="parts"
        title={<>ชิ้นที่ 3: ช่อง checkpointer ยังอยู่ที่เดิม</>}
        body={<>ใส่ saver ในช่องเดิมที่เคยใส่ MemorySaver; agent ไม่รู้ว่าข้างหลังเป็น Postgres</>}
        visual={<PgCabinet step="connect" highlight="slot" />}
      />
      <Explain
        id="21-011"
        section={SAVER}
        phase="watchout"
        title={<>ต่อไป: ทางที่ saver ยังไม่ทำงาน</>}
        body={<>1 เรื่องที่มือใหม่มักทำ: อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="21-012"
        section={SAVER}
        phase="watchout"
        title={<>ใช้ new PostgresSaver(url) ไม่ได้</>}
        symptom={<><C>TypeError: this.pool.connect…</C></>}
        cause={<>constructor รับ <C>pg.Pool</C> ไม่ใช่ URL</>}
        fix={<>ใช้ <C>fromConnString(url)</C></>}
        visual={<PgCabinet step="key" wrong highlight="key" />}
      />
      <Output
        id="21-013"
        section={SAVER}
        phase="watchout"
        title={<>ของจริง: new แล้วพังตอน setup</>}
        body={<>TypeScript เตือนก่อน; ถ้าฝืนรันจะพังแบบนี้</>}
        notice={<>ผลจริง probe E — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeE"
      />

      {/* ---------------- Topic 2: setup + end ---------------- */}
      <Topic
        id="21-014"
        section={SETUP}
        topic="setup"
        title={<>setup + end: เตรียมตู้และปิดตู้</>}
        body={<>สร้างตารางก่อนใช้ และปิด connection เมื่อจบ</>}
        visual={<PgCabinet step="cabinet" />}
      />
      <Explain
        id="21-015"
        section={SETUP}
        phase="know"
        title={<>ก่อนใช้ตู้ ต้องสร้างลิ้นชักก่อน</>}
        body={<><C>setup()</C> สร้างตารางที่ checkpointer ต้องใช้; เรียกก่อน invoke; เรียกซ้ำได้ไม่ error</>}
        visual={<PgCabinet step="setup" />}
      />
      <Explain
        id="21-016"
        section={SETUP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ setup และ end</>}
        body={<>setup, 4 ตารางที่มันสร้าง และ end ตอนจบ</>}
        visual={<PgStack steps={['1 setup()', '2 4 ตาราง', '3 end()']} />}
      />
      <Explain
        id="21-017"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 1: setup() สร้าง 4 ตาราง</>}
        body={<>checkpoints คือตัวหลัก; checkpoint_blobs เก็บค่าขนาดใหญ่; checkpoint_writes เก็บงานค้าง; checkpoint_migrations เก็บเวอร์ชัน</>}
        visual={<PgCabinet step="tables" highlight="drawers" />}
      />
      <Explain
        id="21-018"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 2: end() ปิด pool</>}
        body={<>pool คือชุด connection ที่ fromConnString เปิดไว้; end() ปิดทั้งหมด; ตู้จริงไม่มี pool แต่ที่นี่ลืมไม่ได้</>}
        visual={<PgCabinet step="end" />}
      />
      <Explain
        id="21-019"
        section={SETUP}
        phase="example"
        title={<>ต่อไป: 2 สไลด์ — setup + invoke และผลรันจริง</>}
        body={<>lesson 23: เรียก setup, invoke แล้วดูว่า agent ตอบอะไร</>}
        visual={<PgStack steps={['fromConnString', 'setup()', 'createAgent', 'invoke', 'end()']} />}
      />
      <Code
        id="21-020"
        section={SETUP}
        phase="example"
        title={<>setup แล้ว invoke</>}
        body={<>setup มาก่อน invoke; config ยังเป็น thread_id เดิม</>}
        notice={<>แล้วปิดด้วย end() — อยู่ในสไลด์ก่อน</>}
        snippet="lesson23"
        lines={[[29, 29], [38, 38], [40, 42], [45, 47]]}
      />
      <Output
        id="21-021"
        section={SETUP}
        phase="example"
        title={<>ผลจริง: บันทึกลง Postgres แล้ว</>}
        body={<>agent ตอบปกติ; เบื้องหลัง checkpointer เขียนลงตู้; thread คือ <C>pg-demo-1</C></>}
        snippet="lesson23"
      />
      <Explain
        id="21-022"
        section={SETUP}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ setup/end พลาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="21-023"
        section={SETUP}
        phase="watchout"
        title={<>ลืม setup(): ยังไม่มีตาราง</>}
        symptom={<><C>error code 42P01</C>: relation &quot;checkpoints&quot; does not exist</>}
        cause={<>ยังไม่ได้สร้างตารางในฐานข้อมูลนี้</>}
        fix={<><C>await checkpointer.setup()</C> ก่อน invoke</>}
        visual={<PgCabinet step="setup" fails />}
      />
      <Output
        id="21-024"
        section={SETUP}
        phase="watchout"
        title={<>ของจริง: error บอกว่าตารางหาย</>}
        body={<>ทดลองในพื้นที่แยกชื่อ <C>p21_no_setup</C> เพื่อไม่แตะข้อมูลจริง</>}
        notice={<>ผลจริง probe A (ตัด stack trace) — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeA"
      />
      <Error
        id="21-025"
        section={SETUP}
        phase="watchout"
        title={<>ลืม end(): โปรเซสค้าง</>}
        symptom={<>พิมพ์ผลครบแล้ว แต่โปรเซสไม่จบ</>}
        cause={<>pool ยังเปิด connection ค้าง</>}
        fix={<><C>await checkpointer.end()</C> ตอนจบ</>}
        visual={<PgCabinet step="end" wrong />}
      />
      <Output
        id="21-026"
        section={SETUP}
        phase="watchout"
        title={<>ของจริง: รอ 8 วินาทีก็ยังไม่จบ</>}
        body={<>บรรทัด timeout มาจากตัวรัน ไม่ใช่โปรแกรม</>}
        notice={<>ผลจริง probe B — รันด้วย timeout 8 วินาที; โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 3: resume ---------------- */}
      <Topic
        id="21-027"
        section={RESUME}
        topic="resume"
        title={<>resume: ปิดโปรเซสแล้วคุยต่อ</>}
        body={<>saver ใหม่ + thread_id เดิม = ประวัติเดิม</>}
        visual={<PgCabinet step="restart" />}
      />
      <Explain
        id="21-028"
        section={RESUME}
        phase="know"
        title={<>โปรเซสใหม่เปิดตู้เดิมด้วยเลขโต๊ะเดิม</>}
        body={<>saver ใหม่ต่อฐานข้อมูลเดิม; createAgent ใหม่; ส่ง thread_id เดิม; checkpointer โหลดประวัติให้</>}
        visual={<PgCabinet step="restart" highlight="tag" />}
      />
      <Output
        id="21-029"
        section={RESUME}
        phase="know"
        title={<>ผลจริง: คนละโปรเซสก็ยังจำได้</>}
        body={<>โปรเซส save เขียนชื่อ; ปิดแล้วเปิดโปรเซส ask ใหม่; ถามชื่อได้</>}
        notice={<>ผลจริง probe G — สองโปรเซสแยกกัน; โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeG"
      />
      <Explain
        id="21-030"
        section={RESUME}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการคุยต่อ</>}
        body={<>saver ใหม่, thread_id เดิม และ deleteThread</>}
        visual={<PgStack steps={['1 saver ใหม่', '2 thread_id เดิม', '3 deleteThread']} />}
      />
      <Explain
        id="21-031"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 1: สร้าง saver ใหม่</>}
        body={<>หลัง end() ตัวเก่าใช้ไม่ได้; โปรเซสใหม่สร้าง PostgresSaver ใหม่จาก connection string เดิม</>}
        visual={<PgCabinet step="restart" highlight="newsaver" />}
      />
      <Explain
        id="21-032"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 2: thread_id เดิม (ทวน Part 19)</>}
        body={<>Part 19: thread_id คือเลขโต๊ะ; ค่าเดิม = โหลดบทสนทนาเดิม; ค่าต่าง = คนละ thread</>}
        visual={<PgCabinet step="restart" highlight="tag" />}
      />
      <Explain
        id="21-033"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 3: deleteThread ล้างโต๊ะนั้น</>}
        body={<>ลบ checkpoint ทั้งหมดของ thread; lesson 24 ใช้ล้างก่อนเริ่ม; ไม่ลบ = ประวัติเก่าต่อ</>}
        visual={<PgCabinet step="delete" />}
      />
      <Explain
        id="21-034"
        section={RESUME}
        phase="example"
        title={<>ต่อไป: 2 สไลด์ — saver ใหม่ และผลรันจริง</>}
        body={<>lesson 24: saver1 เขียนแล้วปิด; saver2 เปิดอ่าน thread เดิม</>}
        visual={<PgStack steps={['saver1', 'end()', 'saver2', 'invoke', 'DB check']} />}
      />
      <Code
        id="21-035"
        section={RESUME}
        phase="example"
        title={<>สร้าง saver ใหม่แทนตัวที่ปิดไป</>}
        body={<>saver2 ต่อ DB เดิม; agent2 ใช้ saver2; config ยังเป็น thread_id เดิม</>}
        notice={<>บรรทัด invoke + console.log อยู่ในสไลด์ถัดไป</>}
        snippet="lesson24"
        lines={[[44, 50]]}
      />
      <Output
        id="21-036"
        section={RESUME}
        phase="example"
        title={<>ผลจริง: รอบสองตอบชื่อได้</>}
        body={<>saver ใหม่โหลดประวัติ; 2 รอบ = 6 checkpoints (รอบละ 3)</>}
        notice={<>ผลจริง lesson 24 — ตัดรอบ 1; นับแถวในฐานข้อมูล</>}
        snippet="lesson24"
      />
      <Error
        id="21-037"
        section={RESUME}
        phase="watchout"
        title={<>ใช้ saver เดิมหลัง end()</>}
        symptom={<><C>Error: Cannot use a pool after calling end on the pool</C></>}
        cause={<><C>end()</C> ปิด pool ทั้งก้อนแล้ว</>}
        fix={<>สร้าง saver ใหม่เหมือนโปรเซสใหม่</>}
        visual={<PgCabinet step="restart" highlight="oldsaver" wrong />}
      />
      <Output
        id="21-038"
        section={RESUME}
        phase="watchout"
        title={<>ของจริง: pool ปิดแล้วใช้ต่อไม่ได้</>}
        body={<>สร้างใหม่เท่านั้น; lesson 24 จึงมี saver1 กับ saver2</>}
        notice={<>ผลจริง probe C — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="21-039"
        section="Closing"
        title={<>MemorySaver หรือ PostgresSaver</>}
        left={<>RAM: หายเมื่อปิดโปรเซส เหมาะทดลอง</>}
        right={<>Postgres: อยู่ข้ามโปรเซส ใช้จริง</>}
        takeaway={<>Postgres เก็บ checkpoint เท่านั้น</>}
        visual={<PgCabinet step="cabinet" />}
      />
      <Summary
        id="21-040"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ต่อ PostgresSaver</>,
          <><C>setup</C> สร้างตาราง, <C>end</C> ปิด pool</>,
          <>saver ใหม่ + <C>thread_id</C> เดิม</>,
          <><C>deleteThread</C></>,
          <>ตรวจฐานข้อมูล</>,
          <>ต่อไป Part 22: context</>,
        ]}
      />
      <Sources
        id="21-041"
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
