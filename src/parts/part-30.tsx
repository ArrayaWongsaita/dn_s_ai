import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { LedgerDesk, ThreadDrawer } from '../visuals/part-30';
import { listings, meta, outputs, topics } from './part-30.data';

const ACT = 'ให้โมเดลเลือกบัตรเอง';
const THREAD = 'หนึ่ง thread ตลอดการคุย';
const REAL = 'ผลจริงที่ย้อนกลับไม่ได้';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part30() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="30-001"
        section="Opening"
        title={<>agent จดรายจ่ายลงฐานข้อมูลจริง</>}
        body={<>จบ Part นี้ คุณมีโปรแกรมที่พิมพ์ภาษาไทยแล้วมีแถวใหม่ในสมุดบัญชีจริง และรู้ว่ามันลบได้โดยไม่มีใครถาม</>}
      />
      <Explain
        id="30-002"
        section="Opening"
        title={<>Part 29 จบที่บัตร 5 ใบที่เรายื่นเอง</>}
        body={<>เราเรียก <C>addExpenseTool.invoke({'{...}'})</C> ด้วย args ที่พิมพ์เอง ครบทั้งห้าใบ — บัตรพร้อมแล้ว แต่ยังไม่มีใครเลือกให้</>}
        visual={<LedgerDesk step="hand" />}
      />

      {/* ---------------- Topic 1: the agent picks the card ---------------- */}
      <Topic
        id="30-003"
        section={ACT}
        topic="act"
        title={<>ให้โมเดลเลือกบัตรเอง</>}
        body={<>ประโยคเดียว → บัตรหนึ่งใบ → งานหนึ่งอย่าง</>}
        visual={<LedgerDesk step="desk" />}
      />
      <Explain
        id="30-004"
        section={ACT}
        phase="know"
        title={<>ประโยคเดียวผ่านเคาน์เตอร์</>}
        body={<>ครัวอ่าน "กินข้าวผัดไป 120 บาท" แล้วหยิบบัตร <C>add_expense</C> เขียนใบเบิกเอง พนักงานรันให้ ฝ่ายบัญชีกับเสมียนจึงเขียนแถวลงสมุด</>}
        visual={<LedgerDesk step="desk" highlight="slip" />}
      />
      <Example
        id="30-005"
        section={ACT}
        phase="know"
        title={<>สี่ช่องของ createAgent</>}
        body={<>model, บัตร, กติกาของร้าน และลิ้นชัก คือทั้งหมดที่เพิ่มจาก Part 29 — ที่เหลือคือลูปเดิม</>}
        snippet="lesson"
        lines={[[19, 22], [28, 29], [53, 53]]}
        highlight={[[21, 21]]}
      />
      <Explain
        id="30-006"
        section={ACT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของคำสั่งเดียว</>}
        body={<>บัตรที่ให้ครัว, กติกาบนเคาน์เตอร์, สิ่งที่ครัวคืนมา, และคำตอบที่เราพิมพ์ — 4 สไลด์</>}
        visual={<Flow steps={['บัตร', 'กติกา', 'ผลกลับ', 'คำตอบ']} />}
      />
      <Explain
        id="30-007"
        section={ACT}
        phase="parts"
        title={<>ชิ้นที่ 1: บัตร 5 ใบที่ครัวอ่านเอง</>}
        body={<>ครัวอ่านชื่อ คำอธิบาย และ <C>schema</C> ของแต่ละใบแล้วเลือกเอง เราไม่ได้เขียน <C>if/else</C> เลย</>}
        visual={<LedgerDesk step="desk" highlight="cards" />}
      />
      <Code
        id="30-008"
        section={ACT}
        phase="parts"
        title={<>ชิ้นที่ 2: กติกาของร้าน 4 บรรทัด</>}
        body={<>บอกภาษาและความสั้น บอกหน่วยเงิน และบอกว่าเรื่องยอดรวมให้ใช้ <C>summarize_expenses</C> ไม่ใช่ <C>list</C></>}
        snippet="lesson"
        lines={[[22, 27]]}
      />
      <Output
        id="30-009"
        section={ACT}
        phase="parts"
        title={<>ชิ้นที่ 3: ผลที่ครัวได้กลับไป</>}
        body={<>4 ข้อความ: เราถาม → ครัวขอ tool → tool คืน JSON ของแถว → ครัวสรุป; ครัวถูกเรียก 2 ครั้ง</>}
        notice={PROBE}
        snippet="trace"
      />
      <Code
        id="30-010"
        section={ACT}
        phase="parts"
        title={<>ชิ้นที่ 4: พิมพ์คำตอบสุดท้าย</>}
        body={<><C>result.messages.at(-1)?.text</C> คือข้อความสุดท้ายของครัว — ไม่ใช่แถวในสมุด</>}
        snippet="lesson"
        lines={[[53, 53]]}
      />
      <Output
        id="30-011"
        section={ACT}
        phase="example"
        title={<>รันจริง: สามคำสั่ง ได้สามบัตร</>}
        body={<>ประโยคต่างกัน → บัตรต่างใบ (add, list, summarize) โดยเราไม่ได้เอ่ยชื่อบัตรเลย</>}
        notice={<>ตัดบรรทัดว่างและบรรทัดเปิดโปรแกรมออก (…)</>}
        snippet="run3"
      />
      <Explain
        id="30-012"
        section={ACT}
        phase="watchout"
        title={<>ต่อไป: พลาดที่แพงที่สุดของ Part นี้</>}
        body={<>1 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="30-013"
        section={ACT}
        phase="watchout"
        title={<>ลืมใส่ tools: โมเดลบอกว่าบันทึกแล้ว</>}
        symptom={<>ตอบ "บันทึกแล้ว" แต่สมุดไม่เปลี่ยน</>}
        cause={<>ครัวไม่มีบัตรให้หยิบ</>}
        fix={<>ใส่ <C>tools: expenseTools</C> แล้วเปิดสมุดดู</>}
        visual={<LedgerDesk step="desk" danger="nocards" />}
      />
      <Output
        id="30-014"
        section={ACT}
        phase="watchout"
        title={<>ผลจริง: ก่อนหนึ่งแถว หลังหนึ่งแถว</>}
        body={<>ไม่มีอะไรถูกเขียนลงสมุด ทั้งที่คำตอบบอกว่าบันทึกแล้ว</>}
        notice={PROBE}
        snippet="probeG"
      />

      {/* ---------------- Topic 2: one thread ---------------- */}
      <Topic
        id="30-015"
        section={THREAD}
        topic="thread"
        title={<>หนึ่ง thread ตลอดการคุย</>}
        body={<>เลขโต๊ะเดียว ลิ้นชักเดียว จำได้ทั้งบทสนทนา</>}
        visual={<ThreadDrawer />}
      />
      <Explain
        id="30-016"
        section={THREAD}
        phase="know"
        title={<>เทิร์นที่ 2 รู้จัก "กาแฟ" ทั้งที่ไม่ได้บอก</>}
        body={<>ประโยคที่สองพูดสั้น ๆ แต่ครัวตอบถูก เพราะลิ้นชักใต้ป้ายเดิมมีบทสนทนาก่อนหน้าอยู่แล้ว</>}
        visual={<ThreadDrawer highlight="message" />}
      />
      <Code
        id="30-017"
        section={THREAD}
        phase="know"
        title={<>config ตั้งครั้งเดียวนอกลูป</>}
        body={<>ทุกเทิร์นส่ง <C>config</C> เดิมเข้า <C>invoke</C> — ลูปอ่านคำสั่งยังเหมือน Part 7 ไม่ต้องแก้</>}
        snippet="lesson"
        lines={[[31, 32], [48, 51]]}
        highlight={[[31, 31]]}
      />
      <Explain
        id="30-018"
        section={THREAD}
        phase="know"
        title={<>Part 19–20 สอนความจำนี้ไปแล้ว</>}
        body={<><C>thread_id</C> = เลขโต๊ะ, <C>MemorySaver</C> อยู่ใน RAM, ทำใหม่ทุกเทิร์นหรือลืมส่ง config คือพลาดที่รู้แล้ว — ที่ใหม่คือเอามาใช้ใน CLI นี้</>}
        visual={<ThreadDrawer highlight="thread" />}
      />

      {/* ---------------- Topic 3: real, and not undoable ---------------- */}
      <Topic
        id="30-019"
        section={REAL}
        topic="real"
        title={<>ผลจริงที่ย้อนกลับไม่ได้</>}
        body={<>ลบแล้วคือลบ และไม่มีใครถาม</>}
        visual={<LedgerDesk step="erase" />}
      />
      <Explain
        id="30-020"
        section={REAL}
        phase="know"
        title={<>ประโยคเดียวก็ขีดฆ่าได้</>}
        body={<>"ลบรายการกาแฟทิ้ง" → ครัวหยิบบัตร <C>delete_expense</C> → ฝ่ายบัญชีสั่งเสมียนขีดกาแฟที่เพิ่งบันทึกออก ไม่มีคำถามกลับมา</>}
        visual={<LedgerDesk step="erase" highlight="delete" />}
      />
      <Explain
        id="30-021"
        section={REAL}
        phase="example"
        title={<>ต่อไป: 3 อย่างที่เห็นจากของจริง</>}
        body={<>ถามลบแล้วได้อะไรกลับมา, สมุดเหลืออะไร, และถ้า id ผิดล่ะ</>}
        visual={<Flow steps={['ลบทันที', 'สมุดหาย', 'id ผิด']} />}
      />
      <Output
        id="30-022"
        section={REAL}
        phase="example"
        title={<>รันจริง: บอกลบ แล้วลบทันที</>}
        body={<>สองเทิร์นจบในไม่กี่วินาที — ไม่มีประโยคถามยืนยันแม้แต่ครั้งเดียว</>}
        notice={<>ตัดบรรทัดว่างและบรรทัดเปิดโปรแกรมออก (…)</>}
        snippet="deleteRun"
      />
      <Output
        id="30-023"
        section={REAL}
        phase="example"
        title={<>สมุดเหลือแถวเดียว และแถวนั้นไม่ใช่กาแฟ</>}
        body={<>แถวกาแฟหายถาวร: โปรเซสใหม่เปิดสมุดมาเห็นแค่ข้าวผัด</>}
        notice={<>{PROBE} · ตัดฟิลด์วันที่</>}
        snippet="ledger"
      />
      <Output
        id="30-024"
        section={REAL}
        phase="example"
        title={<>id ผิด: CLI ไม่ตาย แต่ครัวได้อ่าน error</>}
        body={<>tool throw → error กลายเป็น <C>ToolMessage</C> ที่ครัวอ่าน</>}
        notice={<>{PROBE} · prisma 7.10.1</>}
        snippet="missingId"
      />
      <Error
        id="30-025"
        section={REAL}
        phase="watchout"
        title={<>คิดว่าโมเดลจะถามก่อนลบ</>}
        symptom={<>ไม่ถามเลย ลบทันที</>}
        cause={<>ด่านอนุมัติจาก Part 26 ยังไม่ได้เสียบ</>}
        fix={<>เสียบ <C>humanInTheLoopMiddleware</C> (Part 31–32)</>}
        visual={<LedgerDesk step="erase" danger="nogate" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="30-026"
        section="Closing"
        title={<>ใช้ไม่ได้ตรง: ร้านจริงมีคนเซ็นก่อนขีดฆ่า</>}
        body={<>ภาพร้านหยุดตรงนี้ — พนักงานจริงต้องมีคนอนุมัติก่อนลบ แต่โค้ดเราขีดทันทีที่ครัวเขียนใบเบิก</>}
        visual={<LedgerDesk step="erase" highlight="gate" />}
      />
      <Compare
        id="30-027"
        section="Closing"
        title={<>จำด้วย array เอง หรือให้ thread จำ</>}
        left={<><B>Part 7/14</B>: push เองทุกใบ</>}
        right={<><B>Part นี้</B>: <C>thread_id</C> เดียว ลิ้นชักถือให้</>}
        takeaway={<>มี checkpointer แล้ว ไม่ต้องถือเอง</>}
      />
      <Summary
        id="30-028"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ต่อ <C>expenseTools</C> เข้า <C>createAgent</C></>,
          <>ไล่ 1 เทิร์นได้ครบ 4 ข้อความ</>,
          <>ทำให้ CLI จำด้วย <C>thread_id</C> เดียว</>,
          <>รู้ว่า <C>delete</C> ไม่มีด่าน → Part 31</>,
        ]}
      />
      <Sources
        id="30-029"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents (createAgent, agent state, checkpointer) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools (what a tool is, actions in the world) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain docs: Short-term memory (thread_id, MemorySaver) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain docs: Human-in-the-loop (pausing before a tool runs) (docs.langchain.com)</A>,
          <A href="https://www.npmjs.com/package/langchain">langchain package: ToolNode.defaultHandleToolErrors (npmjs.com)</A>,
        ]}
      />
    </Deck>
  );
}
