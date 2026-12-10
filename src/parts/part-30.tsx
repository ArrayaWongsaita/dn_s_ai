import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, I, Output, Sources, Summary, Topic } from '../components';
import { Drawer, Shop } from '../visuals/part-30';
import { listings, meta, outputs, topics } from './part-30.data';

const ACT = 'ให้โมเดลเลือกบัตรเอง';
const THREAD = 'หนึ่ง thread ตลอดการคุย';
const REAL = 'ผลจริงที่ย้อนกลับไม่ได้';
const PROBE = <>ผลจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part30() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="30-001"
        section="Opening"
        title={<>agent จดรายจ่ายลงฐานข้อมูลจริง</>}
        body={<>จบ Part นี้ คุณพิมพ์ประโยคภาษาไทยแล้วมีแถวใหม่ในสมุดจริง และรู้ว่าคำสั่งลบทำงานทันทีโดยไม่มีใครถาม</>}
      />
      <Explain
        id="30-002"
        section="Opening"
        title={<>Part 29 จบที่บัตรห้าใบที่เรายื่นเอง</>}
        body={<>เราเรียก <C>addExpenseTool.invoke({'{...}'})</C> ด้วย args ที่พิมพ์เอง ครบทั้งห้าใบ — บัตรพร้อม แต่คนเลือกยังเป็นเรา</>}
        visual={<Shop step="hand" />}
      />
      <Compare
        id="30-003"
        section="Opening"
        title={<>ใครเป็นคนเลือกบัตร</>}
        left={<><B>Part 29</B>: เราพิมพ์ชื่อ tool กับ args เอง</>}
        right={<><B>Part นี้</B>: ครัวอ่านห้าใบแล้วหยิบเอง</>}
        takeaway={<>เราแค่พิมพ์ประโยค ครัวเลือกบัตรให้</>}
      />

      {/* ---------------- Topic 1: the model picks the card ---------------- */}
      <Topic id="30-004" section={ACT} topic="act" title={<>{ACT}</>} body={<>ประโยคเดียว → บัตรหนึ่งใบ → หนึ่งแถวในสมุด</>} visual={<Shop step="desk" />} />
      <Explain
        id="30-005"
        section={ACT}
        phase="know"
        title={<>ประโยคเดียวผ่านเคาน์เตอร์</>}
        body={<>ครัวอ่าน <I>"กินข้าวผัดไป 120 บาท"</I> แล้วหยิบบัตร <C>add_expense</C> เขียนใบเบิกเอง พนักงานรันให้ ฝ่ายบัญชีจึงสั่งเสมียนเขียนแถว</>}
        visual={<Shop step="desk" focus="route" />}
      />
      <Code
        id="30-006"
        section={ACT}
        phase="know"
        title={<>สี่ค่าที่บอก createAgent</>}
        body={<><C>model</C> คือครัว, <C>tools</C> คือบัตรห้าใบ, <C>systemPrompt</C> คือกติกาของร้าน, <C>checkpointer</C> คือลิ้นชักที่จำบทสนทนา</>}
        snippet="lesson"
        lines={[[19, 22], [28, 29]]}
        highlight={[[21, 21]]}
      />
      <Explain
        id="30-007"
        section={ACT}
        phase="know"
        title={<>ครัวอ่านป้ายแล้วเลือกเอง</>}
        body={<>บัตรแต่ละใบมี <C>name</C>, <C>description</C> และ <C>schema</C> — สามอย่างนี้พอให้ครัวเลือกใบ เราไม่ต้องเขียน <C>if/else</C> เลือกเอง</>}
        visual={<Shop step="desk" focus="cards" />}
      />
      <Output
        id="30-008"
        section={ACT}
        phase="know"
        title={<>หนึ่งเทิร์นคือสี่ข้อความ</>}
        body={<>ครัวขอ tool, tool ตอบเป็น JSON ของแถว, แล้วครัวสรุป — สี่ข้อความต่อหนึ่งประโยค</>}
        notice={<>โค้ดทดลองที่พิมพ์ <C>messages</C> ทั้งหมด (ไม่อยู่ใน repo)</>}
        snippet="trace"
      />
      <Code
        id="30-009"
        section={ACT}
        phase="parts"
        title={<>กติกาของร้านสี่บรรทัด</>}
        body={<>บอกภาษาและความสั้น บอกหน่วยเงิน และบอกว่าเรื่องยอดรวมให้ใช้ <C>summarize_expenses</C> ไม่ใช่ <C>list_expenses</C></>}
        snippet="lesson"
        lines={[[22, 27]]}
        highlight={[[26, 26]]}
      />
      <Example
        id="30-010"
        section={ACT}
        phase="parts"
        title={<>คำตอบที่พิมพ์คือข้อความสุดท้าย</>}
        body={<><C>at(-1)</C> คือใบสุดท้ายในกอง <C>messages</C> — บรรทัดนี้จึงพิมพ์ประโยคของครัว ไม่ใช่ JSON ของแถว</>}
        snippet="lesson"
        lines={[[53, 53]]}
      />
      <Output
        id="30-011"
        section={ACT}
        phase="example"
        title={<>รันจริง: สามประโยค สามบัตร</>}
        body={<>ประโยคต่างกัน ครัวหยิบบัตรคนละใบ — เพิ่ม ดู และสรุปยอด — โดยเราไม่เคยเอ่ยชื่อบัตรเลย</>}
        notice={<>ตัดบรรทัดว่างระหว่างเทิร์นออก</>}
        snippet="run3"
      />
      <Error
        id="30-012"
        section={ACT}
        phase="watchout"
        title={<>ลืมใส่ tools: ครัวบอกว่าบันทึกแล้ว</>}
        symptom={<>ตอบ "บันทึกแล้ว" แต่สมุดไม่เปลี่ยน</>}
        cause={<>ครัวไม่มีบัตรให้หยิบ จึงตอบจากประโยคของเรา</>}
        fix={<>ใส่ <C>tools: expenseTools</C> แล้วเปิดสมุดนับแถว</>}
        visual={<Shop step="desk" cards="missing" />}
      />
      <Output
        id="30-013"
        section={ACT}
        phase="watchout"
        title={<>ผลจริง: ก่อนหนึ่งแถว หลังหนึ่งแถว</>}
        body={<>ครัวตอบว่าบันทึกแล้ว แต่จำนวนแถวเท่าเดิม — ไม่มีอะไรถูกเขียนลงสมุด</>}
        notice={PROBE}
        snippet="probeG"
      />

      {/* ---------------- Topic 2: one thread ---------------- */}
      <Topic id="30-014" section={THREAD} topic="thread" title={<>{THREAD}</>} body={<>เลขโต๊ะเดียว ลิ้นชักเดียว จำได้ทั้งบทสนทนา</>} visual={<Drawer />} />
      <Explain
        id="30-015"
        section={THREAD}
        phase="know"
        title={<>เทิร์นที่สองรู้จัก "กาแฟ"</>}
        body={<>ประโยคที่สองสั้นกว่ามาก ไม่บอกว่ากาแฟรายการไหน แต่ครัวตอบถูก เพราะลิ้นชักใต้เลขโต๊ะเดิมจำบทสนทนาก่อนหน้าไว้</>}
        visual={<Drawer highlight="message" />}
      />
      <Code
        id="30-016"
        section={THREAD}
        phase="know"
        title={<>config ตั้งครั้งเดียวนอกลูป</>}
        body={<>ลูปอ่านคำสั่งยังเหมือน Part 7 — ต่างกันแค่ส่ง <C>config</C> ใบเดิมเข้า <C>invoke</C> ทุกเทิร์น</>}
        snippet="lesson"
        lines={[[31, 31], [48, 51]]}
        highlight={[[31, 31]]}
      />
      <Explain
        id="30-017"
        section={THREAD}
        phase="parts"
        title={<>thread_id คือเลขโต๊ะ</>}
        body={<><C>"expense-cli-1"</C> ใช้ทั้งบทสนทนา — เปลี่ยนเลขนี้คือเริ่มบทสนทนาใหม่ที่ลิ้นชักว่าง</>}
        visual={<Drawer highlight="thread" />}
      />
      <Explain
        id="30-018"
        section={THREAD}
        phase="parts"
        title={<>MemorySaver อยู่ใน RAM</>}
        body={<>ลิ้นชักอยู่บนเคาน์เตอร์ ปิดโปรแกรมแล้วหาย — ของจริงใช้ Postgres ที่อยู่ข้ามโปรเซส (Part 21)</>}
        visual={<Drawer highlight="drawer" />}
      />
      <Output
        id="30-019"
        section={THREAD}
        phase="example"
        title={<>รันจริง: ประโยคที่สองสั้นลง</>}
        body={<><I>"ลบรายการกาแฟทิ้ง"</I> ไม่มี id ไม่มีจำนวน — ครัวหยิบกาแฟ 65 บาทที่เพิ่งบันทึกได้ถูกแถว</>}
        notice={<>ตัดบรรทัดว่างระหว่างเทิร์นออก</>}
        snippet="deleteRun"
      />

      {/* ---------------- Topic 3: real, and not undoable ---------------- */}
      <Topic id="30-020" section={REAL} topic="real" title={<>{REAL}</>} body={<>ลบแล้วคือลบ และไม่มีใครถาม</>} visual={<Shop step="erase" card="delete" />} />
      <Explain
        id="30-021"
        section={REAL}
        phase="know"
        title={<>ประโยคเดียวก็ขีดฆ่าแถวได้</>}
        body={<><I>"ลบรายการกาแฟทิ้ง"</I> → ครัวหยิบ <C>delete_expense</C> → ฝ่ายบัญชีสั่งเสมียนลบแถว ไม่มีคำถามกลับมา</>}
        visual={<Shop step="erase" card="delete" focus="ledger" />}
      />
      <Output
        id="30-022"
        section={REAL}
        phase="example"
        title={<>สมุดเหลือแถวเดียว และไม่ใช่กาแฟ</>}
        body={<>โปรเซสใหม่เปิดสมุดมาเห็นแค่ข้าวผัด — แถวกาแฟหายถาวร กู้คืนไม่ได้</>}
        notice={<>{PROBE} · ตัดฟิลด์วันที่</>}
        snippet="ledger"
      />
      <Output
        id="30-023"
        section={REAL}
        phase="example"
        title={<>id ผิด: CLI ไม่ตาย แต่ครัวได้อ่าน error</>}
        body={<>tool โยน error → LangChain ห่อเป็น <C>ToolMessage</C> ให้ครัวอ่าน</>}
        notice={<>{PROBE} · ตัด stack trace</>}
        snippet="missingId"
      />
      <Error
        id="30-024"
        section={REAL}
        phase="watchout"
        title={<>คิดว่าครัวจะถามก่อนลบ</>}
        symptom={<>พิมพ์ "ลบรายการกาแฟทิ้ง" แล้วแถวหายเลย</>}
        cause={<>CLI นี้ยังไม่มีด่านอนุมัติของ Part 26</>}
        fix={<>Part 31 จะวางด่านนั้นก่อนถึงสมุด</>}
        visual={<Shop step="erase" card="delete" gate="missing" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="30-025"
        section="Closing"
        title={<>จำเองด้วย array หรือให้ thread จำ</>}
        left={<><B>Part 7/14</B>: push ใบใหม่ลง array เอง</>}
        right={<><B>Part นี้</B>: <C>config</C> เดียว ลิ้นชักถือให้</>}
        takeaway={<>มี checkpointer แล้ว เราไม่ต้องถือกองเอง</>}
      />
      <Explain
        id="30-026"
        section="Closing"
        title={<>ใช้ไม่ได้ตรง: ร้านจริงมีคนเซ็นก่อนขีดฆ่า</>}
        body={<>ในร้านจริง ผู้จัดการต้องเซ็นก่อนพนักงานขีดฆ่า แต่โค้ดนี้ขีดทันทีที่ครัวเขียนใบเบิก</>}
        visual={<Shop step="erase" card="delete" gate="on" />}
      />
      <Summary
        id="30-027"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ต่อ <C>expenseTools</C> เข้า agent</>,
          <>ไล่ 1 เทิร์นได้ครบ 4 ข้อความ</>,
          <>CLI จำด้วย <C>thread_id</C> เดียว</>,
          <><C>delete_expense</C> ไม่มีด่าน → Part 31</>,
        ]}
      />
      <Sources
        id="30-028"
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
