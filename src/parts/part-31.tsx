import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ExpenseGate } from '../visuals/part-31';
import { listings, meta, outputs, topics } from './part-31.data';

const GATE = 'ประตูที่ล็อกไว้ที่ delete_expense';
const PAUSE = 'หยุดก่อนลบ: อ่าน __interrupt__';
const RESUME = 'อนุมัติแล้วลบจริง: resume + เก็บกวาด';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part31() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="31-001"
        section="Opening"
        title={<>อนุมัติก่อนลบรายการ</>}
        body={<>จบ Part นี้ คุณทำให้ agent จดรายจ่ายหยุดก่อนลบ แถวยังอยู่ในสมุดจนได้อนุมัติ แล้วค่อยลบจริง</>}
      />
      <Explain
        id="31-002"
        section="Opening"
        title={<>Part 30: สั่งลบแล้วหายทันที</>}
        body={<>CLI จดรายจ่ายของ Part 30 ใช้ <C>delete_expense</C> ได้เลย ไม่มีการถาม — แถวในสมุดหายก่อนเราเห็น</>}
        visual={<ExpenseGate step="direct" />}
      />
      <Explain
        id="31-003"
        section="Opening"
        title={<>อยากได้เคาน์เตอร์ก่อนลบ</>}
        body={<>เอา HITL ของ Part 26 มาวางบนทางของ <C>delete_expense</C> ตัวเดียว: โมเดลขอลบ, แถวหยุดรอ, คนเซ็นแล้วจึงลบ</>}
        visual={<ExpenseGate step="gate" />}
      />

      {/* ---------------- Topic 1: the gate ---------------- */}
      <Topic id="31-004" section={GATE} topic="gate" title={<>ประตูของ delete_expense</>} visual={<ExpenseGate step="gate" />} />
      <Explain
        id="31-005"
        section={GATE}
        phase="know"
        title={<>ห้า tool แต่มีตัวเดียวที่ทำลายข้อมูล</>}
        body={<>add/list/update/summarize ไม่ทำลายแถว; <C>delete_expense</C> เท่านั้นที่ทำให้แถวหายจากสมุด — ประตูจึงล็อกเฉพาะตัวนี้</>}
        visual={<ExpenseGate step="tools" />}
      />
      <Explain
        id="31-006"
        section={GATE}
        phase="know"
        title={<>ประตูคือ middleware ตัวเดิมจาก Part 26</>}
        body={<>ด่านเดิมก่อนรัน tool; ต่างกันแค่ <C>interruptOn</C> ระบุ <C>delete_expense</C> — ลิ้นชัก (checkpointer) กับเลขโต๊ะ (thread_id) ต้องมี</>}
        visual={<ExpenseGate step="counter" />}
      />
      <Explain
        id="31-007"
        section={GATE}
        phase="parts"
        title={<>ต่างจาก Part 26 ตรงไหน</>}
        body={<>ล็อกเฉพาะใบ delete; อีก 4 tools ผ่าน — <C>allowedDecisions</C> มีแค่ approve/reject เพราะ edit จะลบผิดแถว และ respond ใช้กับ tool ถามผู้ใช้</>}
        visual={<ExpenseGate step="rules" />}
      />
      <Code
        id="31-008"
        section={GATE}
        phase="example"
        title={<>ตั้งประตูในโค้ดจริง</>}
        body={<>middleware หนึ่งก้อน + agent ที่มี checkpointer; สร้างแถวทดสอบไว้ก่อน</>}
        snippet="lesson"
        lines={[[29, 36], [38, 38], [43, 45]]}
        highlight={[[29, 30]]}
      />
      <Explain
        id="31-009"
        section={GATE}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนติดประตู</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="31-010"
        section={GATE}
        phase="watchout"
        title={<>ลืมติดประตู: ลบทันที</>}
        symptom={<>ไม่มี <C>__interrupt__</C> และแถวหายจากสมุด</>}
        cause={<>agent ใช้ <C>expenseTools</C> ตรง ๆ แบบ Part 30</>}
        fix={<>ใส่ middleware ใน <C>createAgent</C></>}
        visual={<ExpenseGate step="direct" danger />}
      />
      <Output
        id="31-011"
        section={GATE}
        phase="watchout"
        title={<>ผลจริง: สั่งลบแล้วแถวหาย</>}
        body={<><C>__interrupt__</C> เป็น undefined; โมเดลรายงานลบสำเร็จ — ไม่มีอะไรให้อนุมัติ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด</>}
        snippet="noGate"
      />

      {/* ---------------- Topic 2: the pause ---------------- */}
      <Topic id="31-012" section={PAUSE} topic="pause" title={<>หยุดก่อนลบ</>} visual={<ExpenseGate step="gate" />} />
      <Explain
        id="31-013"
        section={PAUSE}
        phase="know"
        title={<>invoke ครั้งแรกหยุดก่อน tool รัน</>}
        body={<>ผลที่ได้มี <C>__interrupt__</C> แทนคำตอบ; แถวยังอยู่ในสมุดจนกว่าเราจะสั่งต่อ</>}
        visual={<ExpenseGate step="paused" />}
      />
      <Output
        id="31-014"
        section={PAUSE}
        phase="know"
        title={<>ผลจริง: ตอนหยุดแถวยังอยู่</>}
        body={<>interrupt: true และ findUnique ยังเจอแถว — การหยุดไม่ใช่การลบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัด</>}
        snippet="pauseProof"
      />
      <Output
        id="31-015"
        section={PAUSE}
        phase="know"
        title={<>ทวน Part 26: __interrupt__ มีสองชิ้น</>}
        body={<><C>actionRequests</C> = ใบเบิก; <C>reviewConfigs</C> = คำตอบที่อนุญาต — นี่คือ <C>delete_expense</C></>}
        notice={<>ผลจริง lesson 35 · ตัด id และย่อบรรทัด (…)</>}
        snippet="interrupt"
      />
      <Explain
        id="31-016"
        section={PAUSE}
        phase="parts"
        title={<>ก่อน resume: เช็ก __interrupt__ ก่อน</>}
        body={<>ถ้าโมเดลไม่ได้เรียก delete (เช่นถามยอดรวม) จะไม่มี <C>__interrupt__</C>; พิมพ์คำตอบโมเดลแล้วจบ ไม่ต้อง resume</>}
        visual={<ExpenseGate step="noInterrupt" />}
      />
      <Code
        id="31-017"
        section={PAUSE}
        phase="example"
        title={<>guard ในโค้ดจริง</>}
        body={<>ถ้าไม่มี <C>__interrupt__</C> ให้พิมพ์คำตอบโมเดลแล้วจบ; ไม่เรียก resume</>}
        snippet="lesson"
        lines={[[57, 60]]}
        highlight={[[57, 57]]}
      />
      <Explain
        id="31-018"
        section={PAUSE}
        phase="watchout"
        title={<>ต่อไป: พลาดตอนอ่านผล</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="31-019"
        section={PAUSE}
        phase="watchout"
        title={<>resume ทั้งที่ไม่มี __interrupt__: เงียบ</>}
        symptom={<>ไม่มี error แต่ไม่มีอะไรเกิดขึ้น</>}
        cause={<>ไม่มีงานค้างให้ตอบ</>}
        fix={<>เช็ก <C>__interrupt__?.length</C> ก่อนทุกครั้ง</>}
        visual={<ExpenseGate step="noInterrupt" danger />}
      />
      <Output
        id="31-020"
        section={PAUSE}
        phase="watchout"
        title={<>ผลจริง: ข้อความเดิมกลับมา ไม่มีอะไรเปลี่ยน</>}
        body={<><C>__interrupt__</C> undefined ทั้งสองรอบ; messages ยังมี 2 ใบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด</>}
        snippet="noInterrupt"
      />

      {/* ---------------- Topic 3: resume + cleanup ---------------- */}
      <Topic id="31-021" section={RESUME} topic="resume" title={<>อนุมัติแล้วลบจริง</>} visual={<ExpenseGate step="paused" />} />
      <Explain
        id="31-022"
        section={RESUME}
        phase="know"
        title={<>resume = คำตอบกลับเลขโต๊ะเดิม</>}
        body={<>Part 26: <C>Command</C> กลับไปที่เลขโต๊ะเดิม — บทนี้ดูว่าสมุดเปลี่ยนอะไร</>}
        visual={<ExpenseGate step="resume" />}
      />
      <Output
        id="31-023"
        section={RESUME}
        phase="parts"
        title={<>reject: ไม่รัน แถวยังอยู่</>}
        body={<><C>allowedDecisions</C> เปิด reject; tool ไม่ทำงาน, คำปฏิเสธกลับเป็น feedback — แถวยังอยู่</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด</>}
        snippet="reject"
      />
      <Explain
        id="31-024"
        section={RESUME}
        phase="parts"
        title={<>เก็บกวาด: deleteMany ลบ 0 แถวได้</>}
        body={<>แถวอาจหายไปแล้วตอน approve; <C>deleteMany</C> คืน <C>{'{ count: 0 }'}</C> ไม่ error — ต่างจาก <C>delete</C> ที่ throw</>}
        visual={<ExpenseGate step="cleanup" />}
      />
      <Code
        id="31-025"
        section={RESUME}
        phase="parts"
        title={<>โค้ดเก็บกวาดจริง</>}
        body={<><C>deleteMany</C> ตาม id แล้ว list 5 แถวสุดท้าย</>}
        snippet="lesson"
        lines={[[73, 80]]}
        highlight={[[74, 74]]}
      />
      <Code
        id="31-026"
        section={RESUME}
        phase="example"
        title={<>อนุมัติในโค้ดจริง</>}
        body={<>resume ด้วย approve ใบเดียวที่เลขโต๊ะเดิม</>}
        snippet="lesson"
        lines={[[64, 71]]}
        highlight={[[66, 66]]}
      />
      <Output
        id="31-027"
        section={RESUME}
        phase="example"
        title={<>ผลจริง: ลบแล้ว เหลือ []</>}
        body={<>AI รายงานแถวที่ลบ; <C>listExpenses</C> ไม่เหลือแถวทดสอบ</>}
        notice={<>ผลจริง lesson 35 · ตัดบางบรรทัด (…)</>}
        snippet="lessonRun"
      />
      <Explain
        id="31-028"
        section={RESUME}
        phase="watchout"
        title={<>ต่อไป: พลาดตอนเก็บกวาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="31-029"
        section={RESUME}
        phase="watchout"
        title={<>เก็บกวาดด้วย delete: P2025</>}
        symptom={<>PrismaClientKnownRequestError P2025</>}
        cause={<>แถวถูกลบไปแล้วตอน approve; <C>delete</C> ต้องเจอแถวจึงทำงาน</>}
        fix={<>ใช้ <C>deleteMany</C> หรือเช็กก่อน</>}
        visual={<ExpenseGate step="cleanup" danger />}
      />
      <Output
        id="31-030"
        section={RESUME}
        phase="watchout"
        title={<>ผลจริง: P2025 หลังลบสำเร็จ</>}
        body={<>แถวหายแล้ว; <C>delete</C> พยายามลบซ้ำจึงไม่เจอ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัด</>}
        snippet="p2025"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="31-031"
        section="Closing"
        title={<>มีประตูกับไม่มี ต่างกันตรงไหน</>}
        left={<><B>ไม่มี</B>: <C>delete_expense</C> ลบทันที</>}
        right={<><B>มี</B>: หยุดที่ <C>__interrupt__</C> จนได้ approve/reject</>}
        takeaway={<>งานที่ทำลายสมุดควรมีประตู และเช็กทั้งสองทาง</>}
      />
      <Summary
        id="31-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ล็อกประตูที่ delete ตัวเดียว</>,
          <>อ่าน <C>__interrupt__</C> + guard</>,
          <>approve/reject ที่เลขโต๊ะเดิม</>,
          <>เก็บกวาดด้วย <C>deleteMany</C></>,
          <>ต่อไป Part 32: CLI ถาม y/n</>,
        ]}
      />
      <Sources
        id="31-033"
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
