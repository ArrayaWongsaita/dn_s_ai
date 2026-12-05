import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { SummaryDesk, TriggerForms } from '../visuals/part-23';
import { listings, meta, outputs, topics } from './part-23.data';

const MW = 'summarizationMiddleware: ด่านย่อประวัติ';
const KNOBS = 'trigger กับ keep: เมื่อไรย่อ เก็บกี่ใบ';
const AFTER = 'หลังย่อ: เหลืออะไร เสียอะไร';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part23() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="23-001"
        section="Opening"
        title={<>ให้ agent สรุปความจำเก่า</>}
        body={<>จบ Part นี้ คุณทำให้ agent ย่อประวัติเก่าเป็นโน้ต 1 ใบ และตั้งได้ว่าย่อเมื่อไร เก็บกี่ใบ</>}
      />
      <Explain
        id="23-002"
        section="Opening"
        title={<>agent ส่งทั้งกองเข้าครัวทุกเทิร์น</>}
        body={<><C>checkpointer</C> (Part 19) เก็บทุกใบไว้ในลิ้นชัก เราไม่ได้ส่ง history เอง — แต่ agent ส่งทุกใบที่โหลดมาเข้าครัวทุกครั้ง</>}
        visual={<SummaryDesk step="full" />}
      />
      <Output
        id="23-003"
        section="Opening"
        title={<>ผลจริง: 21 ใบ ≈ 980 token ต่อเทิร์น</>}
        body={<>ยังไม่พัง แค่จ่ายและรอเพิ่มขึ้นทุกครั้ง — ประวัติ 10 รอบ + คำถามอีก 1 ข้อ</>}
        notice={<>ผลจริงทดลอง D · ตัวนับเป็นการประมาณ</>}
        snippet="before"
      />

      {/* ---------------- Topic 1: middleware ---------------- */}
      <Topic
        id="23-004"
        section={MW}
        topic="mw"
        title={<>summarizationMiddleware: ด่านย่อประวัติ</>}
        body={<>ของเก่าหลายใบ → โน้ตสรุป 1 ใบ</>}
        visual={<SummaryDesk step="full" />}
      />
      <Explain
        id="23-005"
        section={MW}
        phase="know"
        title={<>middleware คือด่านในลูปของ agent</>}
        body={<>ลูป agent: เรียกครัว → รัน tool → วน; <C>middleware</C> เป็นด่านก่อน/หลังทุกขั้น ไม่ใช่ที่เก็บ state (checkpointer, Part 19)</>}
        visual={<SummaryDesk step="hook" highlight="mw" />}
      />
      <Explain
        id="23-006"
        section={MW}
        phase="know"
        title={<>ถึงเกณฑ์แล้วย่อ: ของเก่ากองหนึ่งเหลือโน้ต 1 ใบ</>}
        body={<>ก่อนเรียกครัว ด่านนี้ดูขนาดประวัติ ถ้าเกินเกณฑ์ ให้โมเดลเขียนสรุปของเก่า แล้วแทนทั้งกองด้วยโน้ตใบเดียว</>}
        visual={<SummaryDesk step="summary" highlight="note" />}
      />
      <Explain
        id="23-007"
        section={MW}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ middleware</>}
        body={<>จุดที่มันเข้าไปแทรก กับโมเดลที่เขียนโน้ตให้</>}
        visual={<Flow steps={['จุดเสียบใน createAgent', 'โมเดลเขียนโน้ต']} />}
      />
      <Code
        id="23-008"
        section={MW}
        phase="parts"
        title={<>ชิ้นที่ 1: เสียบใน createAgent</>}
        body={<>สร้าง middleware ไว้ก่อน แล้วใส่ในช่อง <C>middleware</C> — เราไม่ต้องเรียกมันเอง</>}
        snippet="lesson"
        lines={[[22, 28]]}
        highlight={[[27, 27]]}
      />
      <Explain
        id="23-009"
        section={MW}
        phase="parts"
        title={<>ชิ้นที่ 2: โมเดลที่เขียนโน้ต</>}
        body={<>การย่อคือการเรียกโมเดลอีก 1 ครั้ง (จ่ายเพิ่ม ช้าลง) — ต้องบอกว่าจะใช้โมเดลไหนเขียน และเลือกตัวเล็ก ๆ ได้</>}
        visual={<SummaryDesk step="writer" highlight="model" />}
      />

      {/* ---------------- Topic 2: trigger and keep ---------------- */}
      <Topic
        id="23-010"
        section={KNOBS}
        topic="knobs"
        title={<>trigger กับ keep</>}
        body={<>เมื่อไรย่อ เก็บกี่ใบ — สองปุ่มที่ต้องตั้งคู่กัน</>}
        visual={<SummaryDesk step="threshold" />}
      />
      <Explain
        id="23-011"
        section={KNOBS}
        phase="know"
        title={<>trigger คือเกณฑ์ว่าถึงเมื่อไรจะย่อ</>}
        body={<>นับได้ 3 หน่วย: <C>tokens</C>, <C>messages</C> หรือ <C>fraction</C> (สัดส่วนของ context) — ไม่ใส่ <C>trigger</C> = ไม่ย่อเลย</>}
        visual={<SummaryDesk step="threshold" highlight="trigger" />}
      />
      <Explain
        id="23-012"
        section={KNOBS}
        phase="parts"
        title={<>ต่อไป: 3 เรื่องของสองปุ่ม</>}
        body={<>ตัวนับ, หลายเงื่อนไข, แล้วค่อยดูว่า <C>keep</C> เก็บอะไร</>}
        visual={<Flow steps={['ตัวนับ', 'หลายเงื่อนไข', 'keep']} />}
      />
      <Explain
        id="23-013"
        section={KNOBS}
        phase="parts"
        title={<>เรื่องที่ 1: ตัวนับเป็นการประมาณ</>}
        body={<>ค่าเริ่มต้นนับจากจำนวนตัวอักษร ไม่ใช่ token จริงของโมเดล เลขที่ตั้งไว้จึงถึงเร็วกว่าที่คิด</>}
        visual={<SummaryDesk step="threshold" highlight="counter" />}
      />
      <Explain
        id="23-014"
        section={KNOBS}
        phase="parts"
        title={<>เรื่องที่ 2: ใส่ trigger หลายเงื่อนไขได้</>}
        body={<>หลายค่าใน object เดียว = ต้องครบทุกค่า ใส่เป็น array = เงื่อนไขใดถึงก่อนก็ย่อ</>}
        visual={<TriggerForms />}
      />
      <Explain
        id="23-015"
        section={KNOBS}
        phase="parts"
        title={<>เรื่องที่ 3: keep เก็บใบล่าสุดกี่ใบ</>}
        body={<>เลือกอย่างเดียว: <C>messages</C> (จำนวนใบ) / <C>tokens</C> / <C>fraction</C> — ไม่ใส่ = 20 ใบ; ใบที่เก็บไม่ถูกย่อ</>}
        visual={<SummaryDesk step="after" highlight="keep" />}
      />
      <Code
        id="23-016"
        section={KNOBS}
        phase="example"
        title={<>ตั้งสองปุ่มในโค้ดจริง</>}
        body={<><C>trigger</C> 300 token, <C>keep</C> 4 ใบ — middleware รับสองค่านี้ตอนสร้าง</>}
        snippet="lesson"
        lines={[[16, 20]]}
        highlight={[[18, 19]]}
      />
      <Output
        id="23-017"
        section={KNOBS}
        phase="example"
        title={<>ผลจริง: 21 ใบเหลือ 6 ใบ</>}
        body={<>โน้ต 1 + ที่เก็บ 4 + คำตอบ 1 = 6 และใบแรกเป็นโน้ตสรุป</>}
        notice={<>ผลจริง lesson 26 · 300 กับ 4 ตั้งให้เห็นผลเร็ว งานจริงตั้งเผื่อกว้างกว่านี้</>}
        snippet="lesson"
      />
      <Explain
        id="23-018"
        section={KNOBS}
        phase="watchout"
        title={<>ต่อไป: 3 ทางที่ตั้งแล้วไม่ทำงาน</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="23-019"
        section={KNOBS}
        phase="watchout"
        title={<>ลืม trigger: middleware ไม่ทำอะไรเลย</>}
        symptom={<>ข้อความยังครบ 22 ใบ ไม่มีโน้ต</>}
        cause={<>ไม่มีเกณฑ์ = ไม่ย่อ</>}
        fix={<>ใส่ <C>trigger</C></>}
        visual={<SummaryDesk step="no-trigger" />}
      />
      <Output
        id="23-020"
        section={KNOBS}
        phase="watchout"
        title={<>ของจริง: 22 ใบ ใบแรกยังเป็นของเก่า</>}
        body={<>ใส่ <C>keep</C> ไว้แล้วแต่ไม่มี <C>trigger</C> — ใบแรกยังเป็นข้อความเก่าครั้งที่ 1</>}
        notice={<>ผลจริงทดลอง A</>}
        snippet="probeA"
      />
      <Error
        id="23-021"
        section={KNOBS}
        phase="watchout"
        title={<>ใส่ keep สองอย่าง: สร้างไม่ได้</>}
        symptom={<>throw ตอนสร้าง middleware</>}
        cause={<><C>keep</C> ต้องเลือกอย่างเดียว</>}
        fix={<>เลือก <C>messages</C> หรือ <C>tokens</C> อย่างใดอย่างหนึ่ง</>}
        blocks={[outputs.err]}
      />

      {/* ---------------- Topic 3: after the summary ---------------- */}
      <Topic
        id="23-022"
        section={AFTER}
        topic="after"
        title={<>หลังย่อ: เหลืออะไร เสียอะไร</>}
        body={<>state ถูกเขียนทับด้วยโน้ต + ใบล่าสุด</>}
        visual={<SummaryDesk step="after" />}
      />
      <Explain
        id="23-023"
        section={AFTER}
        phase="know"
        title={<>state ใหม่ = โน้ต 1 + ใบล่าสุด + คำตอบ</>}
        body={<>ของเก่าไม่ได้อยู่ในลิสต์ที่ส่งให้ครัวอีก; <C>systemPrompt</C> อยู่แยก ไม่ถูกย่อ</>}
        visual={<SummaryDesk step="after" highlight="note" />}
      />
      <Output
        id="23-024"
        section={AFTER}
        phase="know"
        title={<>โน้ตคือ HumanMessage ใบหนึ่ง</>}
        body={<>ขึ้นต้นด้วย <C>Here is a summary of the conversation to date:</C> และมี <C>lc_source: summarization</C></>}
        snippet="note"
      />
      <Output
        id="23-025"
        section={AFTER}
        phase="example"
        title={<>ผลจริง: 980 → 238 token</>}
        body={<>21 ใบ ≈ 980 token เหลือ 6 ใบ ≈ 238 token</>}
        notice={<>ทดลอง D · ความยาวโน้ตขึ้นกับโมเดลแต่ละรอบ ตัวเลขจึงเปลี่ยน</>}
        snippet="tokens"
      />
      <Output
        id="23-026"
        section={AFTER}
        phase="example"
        title={<>4 ใบที่เก็บไว้คือใบไหน</>}
        body={<>ไม่ใช่ 4 คู่คำถาม-คำตอบ แต่เป็น 4 ข้อความล่าสุด — ที่ถูกย่อคือของเก่า</>}
        notice={<>ทดลอง D · ตัดข้อความยาวในใบ #2 ด้วย …</>}
        snippet="kept"
      />
      <Error
        id="23-027"
        section={AFTER}
        phase="watchout"
        title={<>trigger ต่ำเกิน: ย่อใหม่ทุกเทิร์น</>}
        symptom={<>6 ใบเท่าเดิม แต่โน้ตถูกเขียนใหม่ 378 → 640 ตัวอักษร</>}
        cause={<>ตั้งเกณฑ์ต่ำกว่าหรือใกล้ขนาดหลังย่อ</>}
        fix={<>ตั้ง <C>trigger</C> สูงกว่า <C>keep</C> หลายเท่า</>}
        visual={<SummaryDesk step="again" />}
      />
      <Output
        id="23-028"
        section={AFTER}
        phase="watchout"
        title={<>ของจริง: สองเทิร์น โน้ตถูกเขียนใหม่</>}
        body={<>เทิร์น 1 กับเทิร์น 2 ได้ 6 ใบเท่ากัน โน้ตยาวขึ้นจาก 378 เป็น 640 ตัวอักษร</>}
        notice={<>ทดลอง E · ตัดบรรทัดสุดท้ายด้วย …</>}
        snippet="probeE"
      />
      <Explain
        id="23-029"
        section={AFTER}
        phase="watchout"
        title={<>โน้ตย่อทิ้งรายละเอียด</>}
        body={<>โน้ตเก็บใจความ ไม่เก็บทุกค่า — ชื่อ เลข วันที่ ที่ต้องแม่นยำ ฝากไว้ใน <C>systemPrompt</C> หรือ context (Part 22)</>}
        visual={<SummaryDesk step="lossy" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="23-030"
        section="Closing"
        title={<>เก็บทุกใบ หรือ ย่อเป็นโน้ต</>}
        left={<>ครบทุกคำ แต่จ่ายเต็มทุกเทิร์น</>}
        right={<>สั้นลง จ่ายเพิ่ม 1 ครั้ง รายละเอียดอาจหาย</>}
        takeaway={<>งานยาวใช้ย่อ งานที่ต้องแม่นใช้ system prompt</>}
        visual={<SummaryDesk step="compare" />}
      />
      <Summary
        id="23-031"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>middleware</C> ใน <C>createAgent</C></>,
          <><C>trigger</C> = เกณฑ์ · <C>keep</C> = ใบล่าสุดที่เก็บ</>,
          <>หลังย่อ รายละเอียดเก่าหาย</>,
          <>ต่อไป Part 24: tool ลองใหม่เมื่อพัง</>,
        ]}
      />
      <Sources
        id="23-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/overview">LangChain docs: Middleware overview (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#summarization">LangChain docs: Summarization ใน built-in middleware (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory#summarize-messages">LangChain docs: Short-term memory — Summarize messages (docs.langchain.com)</A>,
          <>Source code: <C>summarizationMiddleware</C> ในแพ็กเกจ <C>langchain</C> (npm) — dist/agents/middleware/summarization.js</>,
        ]}
      />
    </Deck>
  );
}
