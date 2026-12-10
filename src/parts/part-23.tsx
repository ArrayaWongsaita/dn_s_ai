import { A, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Focus, Output, Sources, Summary, Topic } from '../components';
import { SummaryDesk, TriggerForms } from '../visuals/part-23';
import { listings, meta, outputs, topics } from './part-23.data';

const MW = 'summarizationMiddleware: ด่านย่อประวัติ';
const KNOBS = 'trigger กับ keep: เมื่อไรย่อ เก็บกี่ใบ';
const AFTER = 'หลังย่อ: เหลืออะไร เสียอะไร';

export default function Part23() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="23-001"
        section="Opening"
        title={<>ให้ agent สรุปความจำเก่า</>}
        body={<>จบ Part นี้ agent จะย่อประวัติเก่าเป็นโน้ต 1 ใบ และคุณตั้งได้ว่าย่อเมื่อไร เก็บใบล่าสุดกี่ใบ</>}
      />
      <Explain
        id="23-002"
        section="Opening"
        title={<>ทุกเทิร์น agent ส่งประวัติทั้งกองเข้าครัว</>}
        body={<><C>checkpointer</C> (Part 19) เก็บ <C>messages</C> ไว้ครบ ยิ่งคุยนานกองยิ่งสูง — ทุกเทิร์น agent ส่งทั้งกองไปครัว</>}
        visual={<SummaryDesk step="full" />}
      />
      <Output
        id="23-003"
        section="Opening"
        title={<>ผลจริง: 21 ใบ ≈ 980 token ในเทิร์นเดียว</>}
        body={<>ประวัติ 10 รอบ + คำถามอีก 1 ข้อ — ยังไม่พัง แต่จ่ายและรอเพิ่มทุกครั้ง</>}
        notice={<>ผลจริงทดลอง D · ตัวนับเป็นการประมาณ</>}
        snippet="before"
      />

      {/* ---------------- Topic 1: middleware and the summary ---------------- */}
      <Topic
        id="23-004"
        section={MW}
        topic="mw"
        title={<>summarizationMiddleware: ด่านย่อประวัติ</>}
        body={<>ของเก่าหลายใบ → โน้ตสรุป 1 ใบ</>}
        visual={<SummaryDesk step="summary" />}
      />
      <Explain
        id="23-005"
        section={MW}
        phase="know"
        title={<>middleware คือด่านที่แทรกในลูปของ agent</>}
        body={<><C>summarizationMiddleware</C> ตรวจประวัติก่อนเรียกโมเดลทุกครั้ง; <C>createAgent</C> เรียกให้เอง เราไม่ต้องเรียก</>}
        visual={<SummaryDesk step="gate" />}
      />
      <Focus
        id="23-006"
        section={MW}
        phase="know"
        title={<>ตัดทิ้ง ประหยัด แต่ลืม — สรุป เก็บใจความไว้</>}
        body={<>ถ้าตัดใบเก่าทิ้ง agent จะจำไม่ได้ว่าเคยคุยเรื่องอะไร; <C>summarizationMiddleware</C> จึงย่อของเก่าเป็นโน้ต 1 ใบแทน</>}
      />
      <Explain
        id="23-007"
        section={MW}
        phase="know"
        title={<>ย่อ 3 จังหวะ: เกินเกณฑ์ → เขียนโน้ต → แทนที่</>}
        body={<>ก่อนเรียกโมเดล middleware วัดขนาดประวัติ; เกินเกณฑ์แล้วให้โมเดลเขียนโน้ต แล้วแทนของเก่าทั้งกองด้วยโน้ต 1 ใบ</>}
        visual={<Flow steps={['เกินเกณฑ์', 'เขียนโน้ต', 'แทนที่']} />}
      />
      <Code
        id="23-008"
        section={MW}
        phase="parts"
        title={<>ชิ้นที่ 1: สร้าง middleware ด้วยโมเดลเขียนโน้ต</>}
        body={<><C>summarizationMiddleware</C> รับโมเดลที่จะเขียนโน้ต; ค่าที่เหลือจะอธิบายในหัวข้อถัดไป</>}
        snippet="lesson"
        lines={[[16, 17], [20, 20]]}
      />
      <Explain
        id="23-009"
        section={MW}
        phase="parts"
        title={<>model คือโมเดลที่เขียนโน้ตสรุป</>}
        body={<>การย่อคือการเรียกโมเดลอีก 1 ครั้ง — จ่ายเพิ่มและช้าลง; เลือกโมเดลเล็ก ๆ ได้ เพราะงานคือสรุป ไม่ใช่ตอบลูกค้า</>}
      />
      <Code
        id="23-010"
        section={MW}
        phase="parts"
        title={<>ชิ้นที่ 2: เสียบในช่อง middleware ของ createAgent</>}
        body={<>สร้าง agent ตามปกติ แล้วเพิ่ม <C>middleware: [summaryMiddleware]</C>; เราไม่ต้องเรียกมันเอง</>}
        snippet="lesson"
        lines={[[22, 28]]}
        highlight={[[27, 27]]}
      />
      <Output
        id="23-011"
        section={MW}
        phase="example"
        title={<>ผลจริง: 21 ใบเหลือ 6 ใบ</>}
        body={<>โน้ต 1 + ใบล่าสุด 4 + คำตอบ 1 = 6; ใบแรกเป็นโน้ตสรุป</>}
        notice={<>ผลจริง lesson 26 · 300 กับ 4 ตั้งให้เห็นผลเร็ว งานจริงตั้งเผื่อกว้างกว่านี้</>}
        snippet="lesson"
      />

      {/* ---------------- Topic 2: trigger and keep ---------------- */}
      <Topic
        id="23-012"
        section={KNOBS}
        topic="knobs"
        title={<>trigger กับ keep: เมื่อไรย่อ เก็บกี่ใบ</>}
        body={<>สองปุ่มที่ต้องตั้งคู่กัน</>}
        visual={<SummaryDesk step="threshold" />}
      />
      <Explain
        id="23-013"
        section={KNOBS}
        phase="know"
        title={<>trigger คือเกณฑ์ว่าถึงเมื่อไรจะย่อ</>}
        body={<>นับได้ 3 หน่วย: <C>tokens</C>, <C>messages</C> หรือ <C>fraction</C> (สัดส่วนของ context window); ไม่ใส่ <C>trigger</C> = ไม่ย่อเลย</>}
        visual={<SummaryDesk step="threshold" highlight="trigger" />}
      />
      <Explain
        id="23-014"
        section={KNOBS}
        phase="parts"
        title={<>ตัวนับ token เป็นการประมาณจากตัวอักษร</>}
        body={<>ค่าเริ่มต้นนับจากจำนวนตัวอักษร ไม่ใช่ token จริงของโมเดล; เลขที่ตั้งไว้จึงอาจถึงเร็วกว่าที่คิด</>}
        visual={<SummaryDesk step="threshold" highlight="counter" />}
      />
      <Explain
        id="23-015"
        section={KNOBS}
        phase="parts"
        title={<>trigger หลายเงื่อนไข: object ต้องครบ, array เอาอันใดก่อน</>}
        body={<>object เดียวใส่หลายค่า = ต้องครบทุกค่า; ใส่เป็น array = เงื่อนไขใดถึงก่อนก็ย่อ</>}
        visual={<TriggerForms />}
      />
      <Explain
        id="23-016"
        section={KNOBS}
        phase="parts"
        title={<>keep คือใบล่าสุดที่เก็บไว้ไม่ย่อ</>}
        body={<>เลือกอย่างเดียว: <C>messages</C> (จำนวนใบ) / <C>tokens</C> / <C>fraction</C>; ไม่ใส่ = 20 ใบ; ใบที่เก็บไม่ถูกย่อ</>}
        visual={<SummaryDesk step="keep" />}
      />
      <Code
        id="23-017"
        section={KNOBS}
        phase="example"
        title={<>ตั้ง trigger กับ keep ในโค้ดจริง</>}
        body={<><C>trigger</C> 300 token, <C>keep</C> 4 ใบ — <C>summarizationMiddleware</C> รับสองค่านี้ตอนสร้าง</>}
        snippet="lesson"
        lines={[[16, 20]]}
        highlight={[[18, 19]]}
      />
      <Output
        id="23-018"
        section={KNOBS}
        phase="example"
        title={<>4 ใบที่เก็บไว้คือใบไหน</>}
        body={<>ไม่ใช่ 4 คู่คำถาม-คำตอบ แต่เป็น 4 ข้อความล่าสุด — ของเก่าถูกย่อ</>}
        notice={<>ทดลอง D · ตัดข้อความยาวในใบ #2 ด้วย …</>}
        snippet="kept"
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
        body={<>ใส่ <C>keep</C> ไว้แล้วแต่ไม่มี <C>trigger</C> — ใบแรกยังเป็นข้อความครั้งที่ 1</>}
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
        fix={<>เลือก <C>messages</C>, <C>tokens</C> หรือ <C>fraction</C> อย่างใดอย่างหนึ่ง</>}
        blocks={[outputs.err]}
      />

      {/* ---------------- Topic 3: after the summary ---------------- */}
      <Topic
        id="23-022"
        section={AFTER}
        topic="after"
        title={<>หลังย่อ: เหลืออะไร เสียอะไร</>}
        body={<>state ถูกเขียนทับด้วยโน้ต + ใบล่าสุด + คำตอบ</>}
        visual={<SummaryDesk step="after" />}
      />
      <Explain
        id="23-023"
        section={AFTER}
        phase="know"
        title={<>หลังย่อ ของเก่าถูกเขียนทับในลิ้นชัก</>}
        body={<><C>messages</C> เหลือโน้ต 1 + ใบที่เก็บ + คำตอบ; เทิร์นถัดไปเริ่มจากชุดนี้ ไม่ใช่ 21 ใบเดิม</>}
        visual={<SummaryDesk step="after" highlight="note" />}
      />
      <Output
        id="23-024"
        section={AFTER}
        phase="know"
        title={<>โน้ตคือ HumanMessage ใบหนึ่ง</>}
        body={<>ขึ้นต้นด้วย <C>Here is a summary of the conversation to date:</C> และมีป้าย <C>summarization</C> กำกับ</>}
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
      <Error
        id="23-026"
        section={AFTER}
        phase="watchout"
        title={<>trigger ต่ำเกิน: ย่อใหม่ทุกเทิร์น</>}
        symptom={<>6 ใบเท่าเดิม แต่โน้ตถูกเขียนใหม่ 378 → 640</>}
        cause={<>เกณฑ์ต่ำกว่าหรือใกล้ขนาดหลังย่อ</>}
        fix={<>ตั้ง <C>trigger</C> สูงกว่า <C>keep</C> หลายเท่า</>}
        visual={<SummaryDesk step="again" />}
      />
      <Output
        id="23-027"
        section={AFTER}
        phase="watchout"
        title={<>ของจริง: สองเทิร์น โน้ตถูกเขียนใหม่</>}
        body={<>เทิร์น 1 กับ 2 ได้ 6 ใบเท่ากัน โน้ตยาวขึ้น 378 → 640 ตัวอักษร</>}
        notice={<>ทดลอง E · ตัดบรรทัดสุดท้ายด้วย …</>}
        snippet="probeE"
      />
      <Explain
        id="23-028"
        section={AFTER}
        phase="watchout"
        title={<>โน้ตเก็บใจความ ไม่เก็บทุกค่า</>}
        body={<>ชื่อ เลข วันที่ ที่ต้องแม่นยำ อย่าฝากไว้กับโน้ต — ใส่ใน <C>systemPrompt</C> หรือ <C>context</C> (Part 22)</>}
        visual={<SummaryDesk step="lossy" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="23-029"
        section="Closing"
        title={<>เก็บทุกใบ หรือ ย่อเป็นโน้ต</>}
        left={<>ครบทุกคำ แต่จ่ายเต็มทุกเทิร์น</>}
        right={<>สั้นลง จ่ายเพิ่มตอนย่อ รายละเอียดอาจหาย</>}
        takeaway={<>งานยาวใช้ย่อ งานที่ต้องแม่นใช้ system prompt</>}
        visual={<SummaryDesk step="compare" />}
      />
      <Summary
        id="23-030"
        section="Closing"
        title={<>คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>summarizationMiddleware</C> ใน <C>middleware</C></>,
          <><C>trigger</C> = เกณฑ์ · <C>keep</C> = ใบล่าสุดที่เก็บ</>,
          <>หลังย่อ รายละเอียดเก่าอาจหาย</>,
          <>ต่อไป Part 24: tool ลองใหม่</>,
        ]}
      />
      <Sources
        id="23-031"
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
