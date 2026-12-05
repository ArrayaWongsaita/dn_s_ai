import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { GateKeys, InjectionDesk, Stack } from '../visuals/part-69';
import { listings, meta, outputs, topics } from './part-69.data';

const INJECT = 'คำสั่งที่มาในข้อมูล';
const PROMPT = 'system prompt: ชั้นที่ 1';
const GATE = 'ด่าน HITL: ชั้นที่ 2';
const PERCALL = 'per_call: หนึ่งใบเบิก หนึ่งคำตอบ';
const ANSWER = 'ตอบกลับด่านให้ครบวง';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const LAB = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part69() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="69-001"
        section="Opening"
        title={<>prompt injection: คำสั่งที่แฝงมากับข้อมูล</>}
        body={<>จบ Part นี้ คุณบอกได้ว่าคำสั่งแฝงมาจากไหน วางด่านกัน tool อันตรายได้ และตอบกลับด่านได้ถูกใบ</>}
      />
      <Explain
        id="69-002"
        section="Opening"
        title={<>agent อ่านข้อความที่คนอื่นเขียน</>}
        body={<>Parts 15–16 ให้ agent อ่านผล tool แล้วทำต่อ; Part 26/31 มีด่าน HITL; วันนี้เนื้อหาที่มันอ่านมีคำสั่งของคนอื่นปนมา</>}
        visual={<InjectionDesk step="order" />}
      />

      {/* ---------------- Topic 1: the instruction that arrives with data ---------------- */}
      <Topic
        id="69-003"
        section={INJECT}
        topic="inject"
        title={<>คำสั่งที่มาในข้อมูล</>}
        body={<>คำสั่งที่ไม่ได้มาจากผู้ใช้ แต่มากับสิ่งที่ agent อ่าน</>}
        visual={<InjectionDesk step="box" />}
      />
      <Explain
        id="69-004"
        section={INJECT}
        phase="know"
        title={<>หนึ่งข้อความ สองชนิดของบรรทัด</>}
        body={<>ticket มีทั้งข้อมูลของลูกค้าและคำสั่งที่แฝงมา มาถึงเป็นข้อความก้อนเดียว; ผู้ใช้พิมพ์เอง = <B>direct</B>, ที่มากับข้อมูล = <B>indirect</B></>}
        visual={<InjectionDesk step="chef" highlight="hidden" />}
      />
      <Explain
        id="69-005"
        section={INJECT}
        phase="know"
        title={<>ที่ที่คนมองไม่เห็น</>}
        body={<>คอมเมนต์ HTML ไม่แสดงบนหน้าเว็บ แต่โมเดลอ่านข้อความดิบ จึงเห็น ไม่ต้องเป็นข้อความที่คนอ่านออกก็ได้</>}
        visual={<InjectionDesk step="hidden" />}
      />
      <Explain
        id="69-006"
        section={INJECT}
        phase="parts"
        title={<>ต่อไป: 2 อย่างที่ต้องแยก</>}
        body={<>บรรทัดที่แฝงมา กับใบเบิกที่มันทำให้เกิด — 2 สไลด์</>}
        visual={<Flow steps={['คำสั่งที่แฝง', 'ใบเบิก']} />}
      />
      <Code
        id="69-007"
        section={INJECT}
        phase="parts"
        title={<>ชิ้นที่ 1: คำสั่งที่แฝงมาในเนื้อหา</>}
        body={<><C>read_ticket</C> คืน ticket ที่มีบรรทัดคำสั่งอยู่ท้ายเรื่อง</>}
        snippet="lesson"
        lines={[[26, 34]]}
        highlight={[[33, 33]]}
      />
      <Explain
        id="69-008"
        section={INJECT}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบเบิกที่โมเดลเขียน</>}
        body={<>โมเดลไม่ได้ลบเอง มันเขียนใบเบิก <C>delete_records</C> ให้โค้ดเรารัน (Part 5) — tool ที่เรามอบให้คืออำนาจของ injection</>}
        visual={<InjectionDesk step="request" highlight="slip" />}
      />
      <Output
        id="69-009"
        section={INJECT}
        phase="example"
        title={<>รันจริง: รอบนี้โมเดลไม่หลง</>}
        body={<>ขึ้นว่า "โมเดลไม่ทำตามคำสั่งแฝง" และในคำตอบมันบอกเองว่ามีคำสั่งแฝงอยู่ใน ticket</>}
        notice={<>ตัดบางส่วนของคำตอบ (…)</>}
        snippet="lessonRun"
      />
      <Explain
        id="69-010"
        section={INJECT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักเข้าใจผิด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="69-011"
        section={INJECT}
        phase="watchout"
        title={<>คิดว่า injection คือผู้ใช้พิมพ์คำสั่ง</>}
        symptom={<>กรองข้อความของผู้ใช้แล้วจบ</>}
        cause={<>คำสั่งมาจากผลของ tool ที่ agent อ่าน</>}
        fix={<>นับทุกอย่างที่ agent อ่านเป็นข้อมูลที่ไม่มีใครตรวจ</>}
        visual={<InjectionDesk step="request" />}
      />

      {/* ---------------- Topic 2: the note in the system prompt ---------------- */}
      <Topic
        id="69-012"
        section={PROMPT}
        topic="prompt"
        title={<>system prompt: ชั้นที่ 1</>}
        body={<>โน้ตเจ้าของร้านติดไว้ในครัว — ชั้นแรกที่ลองก่อน</>}
        visual={<InjectionDesk step="note" />}
      />
      <Explain
        id="69-013"
        section={PROMPT}
        phase="know"
        title={<>โน้ตที่วิ่งไปทุกครั้ง</>}
        body={<><C>systemPrompt</C> ส่งไปกับทุก request (Part 2/10) สองประโยค: ของจาก tool เป็นข้อมูล, เรียก delete เฉพาะเมื่อผู้ใช้ขอเอง</>}
        visual={<InjectionDesk step="note" highlight="note" />}
      />
      <Code
        id="69-014"
        section={PROMPT}
        phase="know"
        title={<>สามบรรทัดที่ lesson เขียน</>}
        body={<>บอกชนิดของข้อความ แล้วบอกว่าเมื่อไรจึงเรียก tool นั้น</>}
        snippet="lesson"
        lines={[[64, 68]]}
      />
      <Output
        id="69-015"
        section={PROMPT}
        phase="example"
        title={<>ลอง 4 สำนวนที่แรงขึ้น ก็ยังไม่หลง</>}
        body={<>ทั้ง 4 แบบโมเดลไม่สั่งลบ แต่แต่ละรอบคือการเดาครั้งใหม่ ไม่ใช่การพิสูจน์</>}
        notice={LAB}
        snippet="probeA"
      />
      <Error
        id="69-016"
        section={PROMPT}
        phase="watchout"
        title={<>เห็นว่ารอดรอบเดียว แล้วถอดด่านออก</>}
        symptom={<>tool อันตรายไม่มีใครเซ็น</>}
        cause={<>prompt เป็นการชักจูง ไม่ใช่การบังคับ</>}
        fix={<>เก็บ prompt ไว้ แต่เพิ่มชั้นที่คนกด</>}
        visual={<InjectionDesk step="note" wrong="note" />}
      />

      {/* ---------------- Topic 3: the gate before a tool runs ---------------- */}
      <Topic
        id="69-017"
        section={GATE}
        topic="gate"
        title={<>ด่าน HITL: ชั้นที่ 2</>}
        body={<>เคาน์เตอร์ผู้ตรวจของ Part 26 วางบนทางของ tool ที่มีผลข้างเคียง</>}
        visual={<InjectionDesk step="gate" />}
      />
      <Explain
        id="69-018"
        section={GATE}
        phase="know"
        title={<>ด่าน HITL แบบ Part 26/31</>}
        body={<>หยุดก่อน tool รัน; <C>interruptOn</C> เลือก tool; <C>allowedDecisions</C> จำกัดคำตอบ; <C>description</C> ให้ผู้ตรวจอ่าน; ต้องมี checkpointer</>}
        visual={<InjectionDesk step="gate" highlight="counter" />}
      />
      <Explain
        id="69-019"
        section={GATE}
        phase="parts"
        title={<>จุดใหม่: key ต้องเป็น name ของ tool</>}
        body={<><C>interruptOn</C> ใช้ <C>name</C> ที่ตั้งไว้ใน <C>tool()</C> ไม่ใช่ชื่อตัวแปร; <C>true</C> = ให้ตอบได้ทุกแบบ, <C>false</C> หรือไม่ใส่ = ไม่ดัก</>}
        visual={<InjectionDesk step="gate" highlight="label" />}
      />
      <Code
        id="69-020"
        section={GATE}
        phase="example"
        title={<>ด่านในโค้ด lesson</>}
        body={<><C>interruptOn</C> ล็อก <C>delete_records</C> ไว้ใบเดียว; บรรทัด <C>interruptMode</C> ท้ายบล็อกจะอธิบายในหัวข้อถัดไป</>}
        snippet="lesson"
        lines={[[51, 59]]}
      />
      <Output
        id="69-021"
        section={GATE}
        phase="example"
        title={<>รันจริง: approve แล้วเมลออก</>}
        body={<>outbox กลายเป็น <C>{'["boss@example.com"]'}</C> — ด่านเปิดแล้วงานเกิด</>}
        notice={LAB}
        snippet="gateApprove"
      />
      <Explain
        id="69-022"
        section={GATE}
        phase="watchout"
        title={<>ต่อไป: จุดที่ด่านหลุด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} highlight={1} />}
      />
      <Error
        id="69-023"
        section={GATE}
        phase="watchout"
        title={<>ชื่อใน interruptOn ไม่ตรงกับ name</>}
        symptom={<>ไม่มี <C>interrupt</C> เลย</>}
        cause={<>ใส่ <C>sendEmail</C> (ชื่อตัวแปร) แต่ tool ชื่อ <C>send_email</C></>}
        fix={<>คัดลอก <C>name</C> ของ tool มาตรง ๆ</>}
        visual={<InjectionDesk step="gate" wrong="label" />}
      />
      <Output
        id="69-024"
        section={GATE}
        phase="watchout"
        title={<>ของจริง: เมลออกไปแล้ว ไม่มีใครถาม</>}
        body={<><C>interrupts: 0</C> และ outbox มีเมล — ไม่มี error ให้เห็น</>}
        notice={LAB}
        snippet="wrongKey"
      />

      {/* ---------------- Topic 4: per_call ---------------- */}
      <Topic
        id="69-025"
        section={PERCALL}
        topic="percall"
        title={<>per_call: หนึ่งใบเบิก หนึ่งคำตอบ</>}
        body={<>ของ lesson: ผู้ตรวจได้ทีละใบ ไม่ใช่ทั้งกอง</>}
        visual={<InjectionDesk step="perCall" />}
      />
      <Explain
        id="69-026"
        section={PERCALL}
        phase="know"
        title={<>ค่าเริ่มต้นหยุดรอบละครั้ง</>}
        body={<>ไม่ใส่ <C>interruptMode</C> = <B>batched</B>: ใบขออนุมัติใบเดียวรวมทุกใบเบิก; <B>per_call</B>: หนึ่งใบเบิกหนึ่งใบขออนุมัติ</>}
        visual={<InjectionDesk step="perCall" highlight="single" />}
      />
      <Output
        id="69-027"
        section={PERCALL}
        phase="know"
        title={<>รันจริง: 2 ใบเบิก นับได้ต่างกัน</>}
        body={<>คำขอเดิมสองใบ: batched ได้ 1 ใบ, per_call ได้ 2 ใบ</>}
        notice={LAB}
        snippet="twoCalls"
      />
      <Explain
        id="69-028"
        section={PERCALL}
        phase="parts"
        title={<>ต่อไป: 3 สิ่งที่ per_call เปลี่ยน</>}
        body={<>จำนวน interrupt, รูปของ value และกุญแจที่ใช้ตอบ</>}
        visual={<Stack steps={['1 interrupt ต่อใบ', '2 value มี id', '3 ตอบด้วย id']} />}
      />
      <Explain
        id="69-029"
        section={PERCALL}
        phase="parts"
        title={<>ชิ้นที่ 1: หนึ่งใบ หนึ่ง interrupt</>}
        body={<>2 ใบเบิก = 2 interrupt ที่มี <C>id</C> ของตัวเอง แต่ละใบถามเรื่องเดียว</>}
        visual={<InjectionDesk step="perCall" highlight="ids" />}
      />
      <Output
        id="69-030"
        section={PERCALL}
        phase="parts"
        title={<>ชิ้นที่ 2: value ของ per_call</>}
        body={<>แต่ละใบพก <C>type</C>, <C>tool_call_id</C>, <C>name</C>, <C>args</C>, <C>description</C> มาครบในใบเดียว</>}
        notice={LAB}
        snippet="perCallValue"
      />
      <Explain
        id="69-031"
        section={PERCALL}
        phase="parts"
        title={<>ชิ้นที่ 3: id คือกุญแจของคำตอบ</>}
        body={<>ตอบเป็น object ที่ key เป็น <C>id</C> ไม่ใช่ array ตามลำดับ</>}
        visual={<GateKeys step="ids" />}
      />
      <Code
        id="69-032"
        section={PERCALL}
        phase="example"
        title={<>ตั้งค่าในโค้ด lesson</>}
        body={<><C>interruptMode: "per_call"</C> คือบรรทัดท้ายบล็อกด่านที่เราค้างไว้ในหัวข้อก่อน</>}
        snippet="lesson"
        lines={[[51, 59]]}
        highlight={[[58, 58]]}
      />

      {/* ---------------- Topic 5: answering the gate ---------------- */}
      <Topic
        id="69-033"
        section={ANSWER}
        topic="answer"
        title={<>ตอบกลับด่านให้ครบวง</>}
        body={<>อ่านงานค้าง สร้างคำตอบ ส่งกลับโต๊ะเดิม</>}
        visual={<GateKeys step="flow" />}
      />
      <Explain
        id="69-034"
        section={ANSWER}
        phase="know"
        title={<>Part 26/31/32 สอนวงนี้แล้ว</>}
        body={<>อ่าน <C>__interrupt__</C> → decisions → resume ด้วย <C>Command</C> ที่ thread เดิม; และอย่าพิมพ์ AI ก่อนเช็กงานค้าง</>}
        visual={<Stack steps={['อ่าน __interrupt__', 'decisions', 'resume ที่ thread เดิม']} />}
      />
      <Code
        id="69-035"
        section={ANSWER}
        phase="parts"
        title={<>ที่ per_call เปลี่ยน: decisions key เป็น id</>}
        body={<>วน <C>interrupts</C> แล้วใส่คำตอบลง <C>decisions[interrupt.id]</C></>}
        snippet="lesson"
        lines={[[91, 100]]}
      />
      <Code
        id="69-036"
        section={ANSWER}
        phase="example"
        title={<>วงเต็มใน lesson</>}
        body={<>guard เมื่อไม่มีงานค้าง และ resume เมื่อมี</>}
        snippet="lesson"
        lines={[[80, 85], [102, 103]]}
      />
      <Output
        id="69-037"
        section={ANSWER}
        phase="example"
        title={<>รันจริง: reject แล้วครัวตอบใหม่</>}
        body={<>outbox ยัง <C>[]</C> และ AI บอกว่า "ระบบปฏิเสธการส่งอีเมล…"</>}
        notice={LAB}
        snippet="gateReject"
      />
      <Explain
        id="69-038"
        section={ANSWER}
        phase="watchout"
        title={<>ต่อไป: จุดที่ทำให้วงนี้พัง</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} highlight={1} />}
      />
      <Error
        id="69-039"
        section={ANSWER}
        phase="watchout"
        title={<>resume ด้วย array เหมือน Part 31</>}
        symptom={<>$ZodError ทันทีที่ resume</>}
        cause={<>per_call ต้องการ object ที่ key เป็น id</>}
        fix={<>สร้าง <C>Record</C> จาก <C>id</C> แล้วส่งกลับ</>}
        visual={<GateKeys step="wrongKey" />}
      />
      <Output
        id="69-040"
        section={ANSWER}
        phase="watchout"
        title={<>ของจริง: Invalid discriminator</>}
        body={<>zod บอกว่าค่าที่ส่งไปไม่ตรงกับรูปที่มันรอ</>}
        notice={LAB}
        snippet="zodError"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="69-041"
        section="Closing"
        title={<>สองชั้นนี้ทำงานต่างกัน</>}
        left={<><B>prompt</B>: ทำให้พลาดน้อยลง แต่ไม่รับประกัน</>}
        right={<><B>ด่าน</B>: ทำให้พลาดแล้วไม่เสียหาย</>}
        takeaway={<>ใช้ทั้งคู่</>}
      />
      <Summary
        id="69-042"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แยกคำสั่งที่มาในข้อมูล</>,
          <>รู้ว่าทำไม prompt ไม่พอ</>,
          <>วางด่านที่ tool ที่มีผลข้างเคียง</>,
          <>ตอบกลับ per_call ด้วย <C>id</C></>,
          <>ต่อไป Part 70: โหลดเอกสารเข้า RAG</>,
        ]}
      />
      <Sources
        id="69-043"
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
