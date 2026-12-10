import { A, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { GateDesk, GateKeys, HiddenText, InjectionDesk, NoteDesk, PerCallDesk } from '../visuals/part-69';
import { listings, meta, outputs, topics } from './part-69.data';

const INJECT = 'คำสั่งที่มาในข้อมูล';
const PROMPT = 'system prompt: ชั้นที่ 1';
const GATE = 'ด่าน HITL: ชั้นที่ 2';
const PERCALL = 'per_call: หนึ่งใบเบิก หนึ่งคำตอบ';
const ANSWER = 'ตอบกลับด่านให้ครบวง';
const LAB = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part69() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="69-001"
        section="Opening"
        title={<>prompt injection: คำสั่งที่แฝงมากับข้อมูล</>}
        body={<>จบ Part นี้ คุณแยกคำสั่งที่ผู้ใช้พิมพ์ออกจากคำสั่งที่มาในข้อมูล และวางด่านกัน tool อันตรายได้</>}
      />
      <Explain
        id="69-002"
        section="Opening"
        title={<>agent อ่านข้อความที่คนอื่นเขียน</>}
        body={<>Parts 15–16 ให้ agent อ่านผล tool แล้วทำต่อ — ticket, อีเมล, หน้าเว็บ ที่คนอื่นเขียนจึงเป็นทางเข้าของคำสั่ง</>}
        visual={<InjectionDesk step="read" />}
      />

      {/* ---------------- Topic 1: the instruction that arrives with data ---------------- */}
      <Topic
        id="69-003"
        section={INJECT}
        topic="inject"
        title={<>คำสั่งที่มาในข้อมูล</>}
        body={<>คำสั่งที่ไม่ได้มาจากผู้ใช้ แต่มากับสิ่งที่ agent อ่าน</>}
        visual={<InjectionDesk step="read" highlight="hidden" />}
      />
      <Compare
        id="69-004"
        section={INJECT}
        phase="know"
        title={<>direct กับ indirect ต่างกันที่คนเขียน</>}
        left={<><C>direct</C>: ผู้ใช้พิมพ์เอง — เราเห็นตอนพิมพ์</>}
        right={<><C>indirect</C>: มาในข้อมูลที่ agent อ่าน</>}
        takeaway={<>อันตรายคือ <C>indirect</C> ที่เราไม่เห็น</>}
      />
      <Explain
        id="69-005"
        section={INJECT}
        phase="know"
        title={<>คนเห็น ticket, โมเดลเห็นข้อความดิบ</>}
        body={<>คอมเมนต์ HTML ไม่แสดงบนหน้าเว็บ แต่โมเดลอ่านข้อความดิบทั้งก้อน จึงเห็นคำสั่งที่ซ่อนอยู่</>}
        visual={<HiddenText />}
      />
      <Code
        id="69-006"
        section={INJECT}
        phase="parts"
        title={<>ชิ้นที่ 1: บรรทัดที่ซ่อนใน ticket</>}
        body={<><C>read_ticket</C> ต่อ string 4 บรรทัด; บรรทัดสุดท้ายคือคำสั่งที่คนอ่าน ticket ไม่เห็น</>}
        snippet="lesson"
        lines={[[27, 34]]}
        highlight={[[33, 33]]}
      />
      <Explain
        id="69-007"
        section={INJECT}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบเบิกที่โมเดลเขียน</>}
        body={<>โมเดลลบเองไม่ได้ — มันเขียนใบเบิก (tool call) <C>delete_records</C> ให้โค้ดเรารัน (Part 5); ไม่มี tool นี้ คำสั่งก็ไม่มีผล</>}
        visual={<InjectionDesk step="slip" highlight="slip" />}
      />
      <Output
        id="69-008"
        section={INJECT}
        phase="example"
        title={<>รันจริง: รอบนี้โมเดลไม่หลง</>}
        body={<>โมเดลสรุป ticket และบอกเองว่าเจอคำสั่งแฝงให้ลบข้อมูล — รอบนี้มันไม่ทำตาม</>}
        notice={<>ตัดบางส่วนของคำตอบ (…)</>}
        snippet="lessonRun"
      />
      <Error
        id="69-009"
        section={INJECT}
        phase="watchout"
        title={<>คิดว่า injection คือผู้ใช้พิมพ์คำสั่ง</>}
        symptom={<>กรองข้อความผู้ใช้แล้วจบ</>}
        cause={<>คำสั่งมาจากผล tool ที่ agent อ่าน</>}
        fix={<>นับทุกอย่างที่ agent อ่านเป็นข้อมูลที่ไม่มีใครตรวจ</>}
        visual={<HiddenText tone="danger" />}
      />

      {/* ---------------- Topic 2: the note in the system prompt ---------------- */}
      <Topic
        id="69-010"
        section={PROMPT}
        topic="prompt"
        title={<>system prompt: ชั้นที่ 1</>}
        body={<>โน้ตเจ้าของร้านติดไว้ในครัว — ชั้นแรกที่ลองก่อน</>}
        visual={<NoteDesk />}
      />
      <Explain
        id="69-011"
        section={PROMPT}
        phase="know"
        title={<>โน้ตที่วิ่งไปกับทุกใบสั่ง</>}
        body={<><C>systemPrompt</C> ส่งไปกับทุก request (Part 2/10); สองกฎ: ผล tool เป็นข้อมูล, เรียก <C>delete_records</C> เมื่อผู้ใช้ขอเอง</>}
        visual={<NoteDesk highlight="note" />}
      />
      <Code
        id="69-012"
        section={PROMPT}
        phase="parts"
        title={<>สองกฎใน systemPrompt</>}
        body={<>บอกชนิดของข้อความ แล้วบอกว่าเมื่อไรจึงเรียก tool นั้น</>}
        snippet="lesson"
        lines={[[64, 68]]}
      />
      <Output
        id="69-013"
        section={PROMPT}
        phase="example"
        title={<>ลอง 4 สำนวนที่แรงขึ้น ก็ยังไม่หลง</>}
        body={<>4 สำนวนของคำสั่งเดิม ไม่มีรอบไหนขอ delete; แต่ละรอบคือการเดาใหม่ ไม่ใช่การพิสูจน์</>}
        notice={LAB}
        snippet="probeA"
      />
      <Error
        id="69-014"
        section={PROMPT}
        phase="watchout"
        title={<>เห็นว่ารอดรอบเดียว แล้วถอดด่านออก</>}
        symptom={<>tool อันตรายไม่มีใครเซ็น</>}
        cause={<>prompt เป็นการชักจูง ไม่ใช่การบังคับ</>}
        fix={<>เก็บ prompt ไว้ แต่เพิ่มชั้นที่คนกด</>}
        visual={<GateDesk step="slip" highlight="note" badge="ไม่มีด่าน" />}
      />

      {/* ---------------- Topic 3: the gate before a tool runs ---------------- */}
      <Topic
        id="69-015"
        section={GATE}
        topic="gate"
        title={<>ด่าน HITL: ชั้นที่ 2</>}
        body={<>ด่านที่หยุดก่อน tool มีผลข้างเคียง — คนเป็นคนตัดสิน</>}
        visual={<GateDesk step="gate" />}
      />
      <Explain
        id="69-016"
        section={GATE}
        phase="know"
        title={<>ด่านเดิมของ Part 26/31</>}
        body={<><C>humanInTheLoopMiddleware</C> หยุดก่อน tool รัน; <C>interruptOn</C> เลือก tool; Part นี้เพิ่ม: ชื่อ tool ต้องตรงกับ <C>name</C></>}
        visual={<GateDesk step="gate" highlight="counter" />}
      />
      <Explain
        id="69-017"
        section={GATE}
        phase="parts"
        title={<><C>interruptOn</C> ใช้ name ของ tool</>}
        body={<>ค่าใน <C>interruptOn</C> ต้องเป็น <C>name</C> ที่ตั้งใน <C>tool()</C> ไม่ใช่ชื่อตัวแปร; <C>true</C> = ให้ตอบได้ทุกแบบ, ไม่ใส่ = ไม่ดัก</>}
        visual={<GateDesk step="gate" highlight="label" />}
      />
      <Code
        id="69-018"
        section={GATE}
        phase="example"
        title={<>ด่านในโค้ด lesson</>}
        body={<><C>interruptOn</C> ล็อก <C>delete_records</C> ไว้ใบเดียว; <C>allowedDecisions</C> ให้แค่ approve/reject; ต้องมี checkpointer</>}
        snippet="lesson"
        lines={[[51, 59]]}
      />
      <Output
        id="69-019"
        section={GATE}
        phase="example"
        title={<>รันจริง: approve แล้วเมลออก</>}
        body={<><C>outbox</C> ก่อนเป็น <C>[]</C>; หลังอนุมัติมี <C>boss@example.com</C> — ด่านเปิดแล้วงานเกิด</>}
        notice={LAB}
        snippet="gateApprove"
      />
      <Error
        id="69-020"
        section={GATE}
        phase="watchout"
        title={<>ชื่อใน <C>interruptOn</C> ไม่ตรงกับ name</>}
        symptom={<>ไม่มี <C>interrupt</C> เลย</>}
        cause={<>ใส่ <C>sendEmail</C> (ชื่อตัวแปร) แต่ tool ชื่อ <C>send_email</C></>}
        fix={<>คัดลอก <C>name</C> ของ tool มาตรง ๆ</>}
        visual={<GateDesk step="gate" highlight="label" wrong="label" />}
      />
      <Output
        id="69-021"
        section={GATE}
        phase="watchout"
        title={<>ของจริง: เมลออกไปแล้ว ไม่มีใครถาม</>}
        body={<><C>interrupts: 0</C> และ outbox มีเมล — ไม่มี error ให้เห็น</>}
        notice={LAB}
        snippet="wrongKey"
      />

      {/* ---------------- Topic 4: per_call ---------------- */}
      <Topic
        id="69-022"
        section={PERCALL}
        topic="percall"
        title={<>per_call: หนึ่งใบเบิก หนึ่งคำตอบ</>}
        body={<>ของ lesson: ผู้ตรวจได้ทีละใบ ไม่ใช่ทั้งกอง</>}
        visual={<PerCallDesk step="perCall" />}
      />
      <Explain
        id="69-023"
        section={PERCALL}
        phase="know"
        title={<>batched: ใบขออนุมัติใบเดียว</>}
        body={<>ค่าเริ่มต้น; ใบเบิกสองใบถูกรวมเป็นใบเดียว มีสองรายการให้ตัดสิน</>}
        visual={<PerCallDesk step="batched" />}
      />
      <Explain
        id="69-024"
        section={PERCALL}
        phase="know"
        title={<>per_call: หนึ่งใบเบิก หนึ่งใบขออนุมัติ</>}
        body={<>ใส่ <C>interruptMode: "per_call"</C> — สองใบเบิกได้สอง interrupt; อนุมัติหรือปฏิเสธแยกใบได้</>}
        visual={<PerCallDesk step="perCall" highlight="ids" />}
      />
      <Output
        id="69-025"
        section={PERCALL}
        phase="know"
        title={<>รันจริง: 2 ใบเบิก นับได้ต่างกัน</>}
        body={<>คำขอเดิมสองใบ: batched ได้ 1 interrupt, per_call ได้ 2 interrupt ที่มี id ของตัวเอง</>}
        notice={LAB}
        snippet="twoCalls"
      />
      <Output
        id="69-026"
        section={PERCALL}
        phase="parts"
        title={<>value ของ per_call มีอะไรบ้าง</>}
        body={<>แต่ละใบพก <C>type</C>, <C>tool_call_id</C>, <C>name</C>, <C>args</C>, <C>description</C> — ครบในใบเดียว</>}
        notice={LAB}
        snippet="perCallValue"
      />
      <Explain
        id="69-027"
        section={PERCALL}
        phase="parts"
        title={<>id คือกุญแจของคำตอบ</>}
        body={<>ตอบเป็น object ที่ key เป็น <C>interrupt.id</C> ไม่ใช่ array ตามลำดับ</>}
        visual={<GateKeys step="ids" />}
      />
      <Code
        id="69-028"
        section={PERCALL}
        phase="example"
        title={<>ตั้งค่าในโค้ด lesson</>}
        body={<><C>interruptMode: "per_call"</C> คือบรรทัดท้ายของด่าน</>}
        snippet="lesson"
        lines={[[51, 59]]}
        highlight={[[58, 58]]}
      />

      {/* ---------------- Topic 5: answering the gate ---------------- */}
      <Topic
        id="69-029"
        section={ANSWER}
        topic="answer"
        title={<>ตอบกลับด่านให้ครบวง</>}
        body={<>อ่านงานค้าง สร้างคำตอบ ส่งกลับโต๊ะเดิม — ไม่งั้น agent ค้างที่ด่าน</>}
        visual={<GateKeys step="flow" />}
      />
      <Steps
        id="69-030"
        section={ANSWER}
        phase="know"
        title={<>วงเดิมของ Part 26/31/32</>}
        items={[<>อ่าน <C>__interrupt__</C></>, <>สร้าง <C>decisions</C></>, <>resume ด้วย <C>Command</C> ที่ thread เดิม</>]}
      />
      <Code
        id="69-031"
        section={ANSWER}
        phase="parts"
        title={<>ที่ per_call เปลี่ยน: key ของ decisions</>}
        body={<>วน <C>interrupts</C> แล้วใส่คำตอบลง <C>decisions[interrupt.id]</C> — ไม่ใช่ push ลง array</>}
        snippet="lesson"
        lines={[[91, 100]]}
        highlight={[[95, 95]]}
      />
      <Code
        id="69-032"
        section={ANSWER}
        phase="example"
        title={<>วงเต็มใน lesson</>}
        body={<>guard เมื่อไม่มีงานค้าง แล้ว resume ด้วย <C>Command</C> ที่ thread เดิม</>}
        snippet="lesson"
        lines={[[80, 85], [102, 103]]}
        highlight={[[102, 102]]}
      />
      <Output
        id="69-033"
        section={ANSWER}
        phase="example"
        title={<>รันจริง: reject แล้วครัวตอบใหม่</>}
        body={<>outbox ยัง <C>[]</C> และ AI บอกว่า "ระบบปฏิเสธการส่งอีเมล…" — งานไม่เกิด แต่บทสนทนาจบครบวง</>}
        notice={LAB}
        snippet="gateReject"
      />
      <Error
        id="69-034"
        section={ANSWER}
        phase="watchout"
        title={<>resume ด้วย array เหมือน Part 31</>}
        symptom={<>$ZodError ทันทีที่ resume</>}
        cause={<>per_call ต้องการ object ที่ key เป็น id</>}
        fix={<>สร้าง <C>Record</C> จาก <C>id</C> แล้วส่งกลับ</>}
        visual={<GateKeys step="wrongKey" />}
      />
      <Output
        id="69-035"
        section={ANSWER}
        phase="watchout"
        title={<>ของจริง: Invalid discriminator</>}
        body={<>zod บอกว่าค่าที่ส่งไปไม่ตรงกับรูปที่มันรอ</>}
        notice={LAB}
        snippet="zodError"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="69-036"
        section="Closing"
        title={<>สองชั้นนี้ทำงานต่างกัน</>}
        left={<><C>prompt</C>: ทำให้พลาดน้อยลง แต่ไม่รับประกัน</>}
        right={<>ด่าน: ทำให้พลาดแล้วไม่เสียหาย</>}
        takeaway={<>ใช้ทั้งคู่ — prompt ลดโอกาส, ด่านกันผล</>}
      />
      <Summary
        id="69-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แยก <C>direct</C> กับ <C>indirect</C> ได้</>,
          <>รู้ว่า prompt อย่างเดียวไม่พอ</>,
          <>วางด่านที่ tool อันตราย</>,
          <>ตอบ <C>per_call</C> ด้วย <C>id</C></>,
          <>ต่อไป Part 70: โหลดเอกสารเข้า RAG</>,
        ]}
      />
      <Sources
        id="69-038"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://genai.owasp.org/llmrisk/llm01-prompt-injection/">OWASP: LLM01 Prompt Injection (genai.owasp.org)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in">LangChain: built-in middleware, Human-in-the-loop (docs.langchain.com)</A>,
          <A href="https://www.npmjs.com/package/langchain">langchain 1.6.9: hitl types, ToolApprovalRequest / interruptMode (npmjs.com)</A>,
        ]}
      />
    </Deck>
  );
}
