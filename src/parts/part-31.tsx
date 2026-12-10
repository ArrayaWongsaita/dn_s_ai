import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Pipeline, Sources, Summary, Topic } from '../components';
import { ApprovalDesk, GatePath } from '../visuals/part-31';
import { listings, meta, outputs, topics } from './part-31.data';

const GATE = 'ประตูที่ล็อกไว้ที่ delete_expense';
const PAUSE = 'หยุดก่อนลบ: อ่าน __interrupt__';
const RESUME = 'อนุมัติแล้วลบจริง: resume + เก็บกวาด';
const SETTINGS = [
  { label: 'interruptOn', note: 'delete_expense' },
  { label: 'allowedDecisions', note: 'approve | reject' },
];

export default function Part31() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="31-001"
        section="Opening"
        title={<>อนุมัติก่อนลบรายการ</>}
        body={<>จบ Part นี้ agent หยุดก่อนลบแถว รอ approve แล้วจึงลบจริง</>}
      />
      <Explain
        id="31-002"
        section="Opening"
        title={<>Part 30 ลบทันทีโดยไม่มีใครถาม</>}
        body={<>พิมพ์ "ลบรายการกาแฟทิ้ง" แล้วแถวหายจากสมุดเลย — ไม่มีอะไรให้อนุมัติ</>}
        visual={<GatePath step="direct" />}
      />

      {/* ---------------- Topic 1: the gate ---------------- */}
      <Topic
        id="31-003"
        section={GATE}
        topic="gate"
        title={<>ประตูที่ล็อกไว้ที่ delete_expense</>}
        body={<>วางประตู HITL ตรงใบเบิก delete_expense ใบเดียว</>}
        visual={<GatePath step="gate" />}
      />
      <Compare
        id="31-004"
        section={GATE}
        phase="know"
        title={<>ห้า tool มีตัวเดียวที่ลบแถว</>}
        left={<><B>add, list, update, summarize</B> — แถวยังอยู่</>}
        right={<><B>delete_expense</B> — แถวหาย</>}
        takeaway={<>ประตูล็อกเฉพาะใบนี้</>}
      />
      <Explain
        id="31-005"
        section={GATE}
        phase="know"
        title={<>ประตูจาก Part 26 ตั้งสองค่า</>}
        body={<><C>humanInTheLoopMiddleware</C>: <C>interruptOn</C> ชี้ tool ที่หยุดรอ; <C>allowedDecisions</C> บอกคำตอบที่อนุญาต — approve กับ reject</>}
        visual={<Pipeline stages={SETTINGS} />}
      />
      <Explain
        id="31-006"
        section={GATE}
        phase="parts"
        title={<>ทำไมเปิดแค่ approve กับ reject</>}
        body={<><C>edit</C> ให้ผู้ตรวจแก้ args — อาจแก้ id เป็นแถวอื่น; <C>respond</C> ใช้ตอบแทน tool ที่ถามผู้ใช้</>}
      />
      <Code
        id="31-007"
        section={GATE}
        phase="example"
        title={<>ประตูหนึ่งก้อนในโค้ด</>}
        body={<><C>interruptOn</C> มี key เป็นชื่อ tool; ที่นี่มีใบเดียวคือ <C>delete_expense</C></>}
        snippet="lesson"
        lines={[[29, 36]]}
        highlight={[[30, 31]]}
      />
      <Code
        id="31-008"
        section={GATE}
        phase="example"
        title={<>เสียบ middleware กับ checkpointer</>}
        body={<><C>middleware</C> เปิดประตู; <C>checkpointer</C> (ลิ้นชัก) เก็บ state ที่หยุดไว้</>}
        snippet="lesson"
        lines={[[38, 40], [43, 45]]}
        highlight={[[43, 44]]}
      />
      <Error
        id="31-009"
        section={GATE}
        phase="watchout"
        title={<>ลืมติดประตู: ลบทันที</>}
        symptom={<>ไม่มี <C>__interrupt__</C> และแถวหายจากสมุด</>}
        cause={<>agent ใช้ <C>expenseTools</C> ตรง ๆ แบบ Part 30</>}
        fix={<>ใส่ <C>middleware</C> ใน <C>createAgent</C></>}
      />
      <Output
        id="31-010"
        section={GATE}
        phase="watchout"
        title={<>ผลจริง: สั่งลบแล้วแถวหาย</>}
        body={<><C>__interrupt__</C> undefined; โมเดลตอบว่าลบแล้ว — ไม่มีอะไรให้อนุมัติ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัด</>}
        snippet="noGate"
      />

      {/* ---------------- Topic 2: the pause ---------------- */}
      <Topic
        id="31-011"
        section={PAUSE}
        topic="pause"
        title={<>หยุดก่อนลบ: อ่าน __interrupt__</>}
        body={<>แถวยังอยู่ระหว่างรอคำตอบ</>}
        visual={<ApprovalDesk step="paused" />}
      />
      <Code
        id="31-012"
        section={PAUSE}
        phase="know"
        title={<>invoke ครั้งแรกหยุดที่ประตู</>}
        body={<><C>config</C> ผูก <C>thread_id</C> (เลขโต๊ะ) ครั้งเดียว; ผลที่ได้เป็น state ที่หยุดรอ ไม่ใช่คำตอบ</>}
        snippet="lesson"
        lines={[[47, 47], [50, 55]]}
        highlight={[[50, 50]]}
      />
      <Output
        id="31-013"
        section={PAUSE}
        phase="know"
        title={<>ผลจริง: ตอนหยุดแถวยังอยู่</>}
        body={<><C>interrupt: true</C> และแถวยังอยู่ — หยุดไม่ใช่ลบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัด</>}
        snippet="pauseProof"
      />
      <Output
        id="31-014"
        section={PAUSE}
        phase="know"
        title={<>ใน __interrupt__ มีสองส่วน</>}
        body={<><C>actionRequests</C> = ใบเบิก (มี description); <C>reviewConfigs</C> = approve/reject ที่เปิดไว้</>}
        notice={<>ผลจริง lesson 35 · ตัด id และย่อบรรทัด</>}
        snippet="interrupt"
      />
      <Explain
        id="31-015"
        section={PAUSE}
        phase="parts"
        title={<>ไม่มี __interrupt__ = ไม่ต้อง resume</>}
        body={<>โมเดลอาจตอบเฉย ๆ ไม่เรียก delete; พิมพ์คำตอบแล้วจบ อย่า resume</>}
        visual={<ApprovalDesk step="guard" />}
      />
      <Code
        id="31-016"
        section={PAUSE}
        phase="parts"
        title={<>guard ในโค้ดจริง</>}
        body={<>ถ้าไม่มี <C>__interrupt__</C> ให้พิมพ์คำตอบโมเดลแล้วจบ; ไม่เรียก <C>resume</C></>}
        snippet="lesson"
        lines={[[57, 60]]}
        highlight={[[57, 57]]}
      />
      <Error
        id="31-017"
        section={PAUSE}
        phase="watchout"
        title={<>resume ตอนไม่มีใบ: เงียบ</>}
        symptom={<>ไม่มี error แต่ไม่มีอะไรเกิดขึ้น</>}
        cause={<>ไม่มีงานค้างให้ตอบ</>}
        fix={<>เช็ก <C>__interrupt__?.length</C> ก่อน resume</>}
      />
      <Output
        id="31-018"
        section={PAUSE}
        phase="watchout"
        title={<>ผลจริง: resume แล้วเงียบ</>}
        body={<><C>__interrupt__</C> undefined ทั้งสองรอบ; <C>messages</C> ยังมี 2 ใบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัด</>}
        snippet="noInterrupt"
      />

      {/* ---------------- Topic 3: resume + cleanup ---------------- */}
      <Topic
        id="31-019"
        section={RESUME}
        topic="resume"
        title={<>อนุมัติแล้วลบจริง: resume + เก็บกวาด</>}
        body={<>approve แล้วแถวหาย; reject แถวยังอยู่</>}
        visual={<ApprovalDesk step="approve" />}
      />
      <Explain
        id="31-020"
        section={RESUME}
        phase="know"
        title={<>resume คือคำตอบกลับ thread เดิม</>}
        body={<><C>Command</C> กลับไปที่ <C>thread_id</C> เดิม; approve แล้ว <C>delete_expense</C> จึงได้รัน</>}
      />
      <Code
        id="31-021"
        section={RESUME}
        phase="example"
        title={<>อนุมัติด้วย approve ใบเดียว</>}
        body={<>resume ด้วย <C>approve</C> ใบเดียวที่ <C>config</C> เดิม; tool จึงได้รัน</>}
        snippet="lesson"
        lines={[[64, 71]]}
        highlight={[[66, 66]]}
      />
      <Output
        id="31-022"
        section={RESUME}
        phase="example"
        title={<>ผลจริง: ลบแล้ว เหลือ []</>}
        body={<>AI รายงานแถวที่ลบ; <C>listExpenses</C> ไม่เหลือแถวทดสอบ</>}
        notice={<>ผลจริง lesson 35 · ตัดบางบรรทัด</>}
        snippet="lessonRun"
      />
      <Output
        id="31-023"
        section={RESUME}
        phase="example"
        title={<>reject: tool ไม่รัน แถวยังอยู่</>}
        body={<>คำปฏิเสธกลับไปให้โมเดลอ่าน; แถวยังอยู่ในสมุด</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัด</>}
        snippet="reject"
      />
      <Code
        id="31-024"
        section={RESUME}
        phase="example"
        title={<>เก็บกวาด: deleteMany ลบ 0 แถวได้</>}
        body={<>แถวอาจหายไปแล้วตอน approve; <C>deleteMany</C> คืน <C>{'{ count: 0 }'}</C> ไม่ error — <C>delete</C> กลับ throw</>}
        snippet="lesson"
        lines={[[73, 80]]}
        highlight={[[74, 74]]}
      />
      <Error
        id="31-025"
        section={RESUME}
        phase="watchout"
        title={<>เก็บกวาดด้วย delete: P2025</>}
        symptom={<><C>PrismaClientKnownRequestError</C> P2025</>}
        cause={<>แถวถูกลบตอน approve; <C>delete</C> ต้องเจอแถวจึงทำงาน</>}
        fix={<>ใช้ <C>deleteMany</C> หรือเช็กแถวก่อน</>}
      />
      <Output
        id="31-026"
        section={RESUME}
        phase="watchout"
        title={<>ผลจริง: P2025 หลังลบสำเร็จ</>}
        body={<>แถวหายไปแล้ว; <C>delete</C> พยายามลบซ้ำจึงไม่เจอแถว</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัด</>}
        snippet="p2025"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="31-027"
        section="Closing"
        title={<>ต่างกันตรงไหนเมื่อมีประตู</>}
        left={<><B>ไม่มี</B>: <C>delete_expense</C> ลบทันที</>}
        right={<><B>มี</B>: หยุดที่ <C>__interrupt__</C> จนได้ approve/reject</>}
        takeaway={<>งานที่ลบแถวควรมีประตู</>}
      />
      <Summary
        id="31-028"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ล็อกประตู <C>delete_expense</C> ตัวเดียว</>,
          <><C>__interrupt__</C> + guard</>,
          <><C>approve/reject</C> ที่ thread เดิม</>,
          <><C>deleteMany</C> ลบ 0 แถวได้</>,
          <>ต่อไป Part 32: CLI ถาม y/n</>,
        ]}
      />
      <Sources
        id="31-029"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain docs: Human-in-the-loop (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#human-in-the-loop">LangChain docs: Built-in middleware — Human-in-the-loop (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph docs: Interrupts (docs.langchain.com)</A>,
          <A href="https://www.prisma.io/docs/orm/reference/prisma-client-reference#delete">Prisma Client reference: delete, deleteMany (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/reference/error-reference#p2025">Prisma error reference: P2025 (prisma.io)</A>,
        ]}
      />
    </Deck>
  );
}
