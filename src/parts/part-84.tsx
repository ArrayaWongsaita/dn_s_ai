import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { Bag, Defaults, TwoLanes, Waiter } from '../visuals/part-84';
import { listings, meta, outputs, topics } from './part-84.data';

const T1 = 'Deep agent คืออะไร';
const T2 = 'ในกระเป๋ามีอะไร';
const T3 = 'ลองรัน: กระเป๋าเปลี่ยนอะไร';
const T4 = 'ค่าเริ่มต้นที่ต้องรู้';
const OWN = <>โค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part84() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="84-001"
        section="Opening"
        title={<>Deep Agent เบื้องต้น</>}
        body={<>จบ Part นี้ คุณสร้าง agent ที่มีกระเป๋าเครื่องมือติดมาให้ รู้ว่าข้างในมีอะไร และอะไรที่ต้องเปิดเอง</>}
      />
      <Explain
        id="84-002"
        section="Opening"
        title={<>ที่ผ่านมา: เราประกอบ agent เองทุกชิ้น</>}
        body={<>Part 15: <C>createAgent</C> รับ model, tools, systemPrompt แล้ววนลูปให้ — เรายื่นบัตร <C>calculate</C> ใบเดียว</>}
        visual={<Waiter step="plain" />}
      />

      {/* ---------------- Topic 1: what a deep agent is ---------------- */}
      <Topic
        id="84-003"
        section={T1}
        topic="harness"
        title={<>Deep agent คืออะไร</>}
        body={<><C>createDeepAgent</C>: ลูปเดิม แต่มีของพ่วงมาให้</>}
        visual={<Waiter step="bag" />}
      />
      <Explain
        id="84-004"
        section={T1}
        phase="know"
        title={<>harness = กรอบที่ประกอบ agent ให้</>}
        body={<>ลูปของ Part 15 ยังอยู่ครบ: ขอ tool → รัน → ส่งผลกลับ; harness แค่เตรียม tool กับ middleware มาให้ครบ</>}
        visual={<Waiter step="bag" highlight="loop" />}
      />
      <Explain
        id="84-005"
        section={T1}
        phase="parts"
        title={<>ชิ้นที่ 1–3: สามช่องที่เหมือนเดิม</>}
        body={<>model = llm เดิม · tools = บัตร <C>calculate</C> เดิม · systemPrompt = โน้ตเดิม — โค้ดสลับแค่ชื่อฟังก์ชัน</>}
        visual={<Waiter step="bag" highlight="three" />}
      />
      <Explain
        id="84-006"
        section={T1}
        phase="parts"
        title={<>ชิ้นที่ 4: กระเป๋าที่เราไม่ได้เขียน</>}
        body={<>harness ใส่ tool ไฟล์กับ <C>task</C> มาให้เป็นชิ้นส่วนของ agent; โน้ตสรุปมาเป็น middleware — ไม่มีในโค้ดเรา</>}
        visual={<Waiter step="bag" highlight="kit" />}
      />
      <Example
        id="84-007"
        section={T1}
        phase="example"
        title={<>โปรแกรมจริง: สามช่องเดิม</>}
        body={<>ผลจริง 4 ใบ (human → ai → tool → ai) เหมือน Part 15 — deep agent ไม่ได้เปลี่ยนวิธีวน</>}
        snippet="lesson"
        lines={[[20, 25], [31, 32]]}
      />

      {/* ---------------- Topic 2: the bag ---------------- */}
      <Topic
        id="84-008"
        section={T2}
        topic="bag"
        title={<>ในกระเป๋ามีอะไร</>}
        body={<>ของที่โมเดลเห็นทุกครั้งที่เขียนใบเบิก</>}
        visual={<Bag />}
      />
      <Explain
        id="84-009"
        section={T2}
        phase="know"
        title={<>กระเป๋าแบ่งสามกลุ่ม ไม่ใช่ก้อนเดียว</>}
        body={<>กระดานจด = บัตรแตะไฟล์ · ผู้ช่วย = <C>task</C> · โน้ตสรุป = middleware ที่ย่อประวัติเมื่อยาว</>}
        visual={<Bag highlight="all" />}
      />
      <Explain
        id="84-010"
        section={T2}
        phase="parts"
        title={<>กลุ่ม 1: กระดานจด 7 บัตร</>}
        body={<>อ่าน: <C>ls</C>, <C>read_file</C>, <C>glob</C>, <C>grep</C> · เขียน: <C>write_file</C>, <C>edit_file</C>, <C>delete</C> — แตะไฟล์ผ่านบัตร ไม่ได้แตะดิสก์ของเรา</>}
        visual={<Bag highlight="files" />}
      />
      <Explain
        id="84-011"
        section={T2}
        phase="parts"
        title={<>กลุ่ม 2: ผู้ช่วย task</>}
        body={<>แบบผู้เชี่ยวชาญของ Part 51: ส่งงานให้ agent อีกคนที่เห็นแค่งานนั้น แล้วได้รายงานกลับมาใบเดียว</>}
        visual={<Bag highlight="task" />}
      />
      <Explain
        id="84-012"
        section={T2}
        phase="parts"
        title={<>กลุ่ม 3: โน้ตสรุป</>}
        body={<>แบบ Part 23: ประวัติยาวถูกย่อเป็นโน้ตใบเดียวแล้วแทนของเก่า — harness เสียบ middleware นี้ให้แล้ว</>}
        visual={<Bag highlight="notes" />}
      />
      <Code
        id="84-013"
        section={T2}
        phase="example"
        title={<>ของจริง: ด่านที่พิมพ์รายการบัตร</>}
        body={<>middleware ของ Part 27 เปิดดูก่อนส่งครัว: <C>{'request.tools.map((t) => t.name)'}</C> — ไม่ต้องเดาจากเอกสาร</>}
        snippet="dumpTools"
        lines={[[14, 22]]}
        highlight={[[19, 19]]}
        notice={OWN}
      />
      <Output
        id="84-014"
        section={T2}
        phase="example"
        title={<>ผลจริง: โมเดลเห็น 9 บัตร</>}
        body={<><C>calculate</C> ของเราบวก 8 บัตรของ harness — ชื่อที่เห็นคือชื่อที่โมเดลเขียนในใบเบิก</>}
        notice={OWN}
        snippet="toolsSeen"
      />
      <Error
        id="84-015"
        section={T2}
        phase="watchout"
        title={<>tools: [] ไม่ได้ลบของในกระเป๋า</>}
        symptom={<>tools ว่าง แต่ agent ยังเขียนไฟล์ได้</>}
        cause={<>บัตรในกระเป๋ามาจาก middleware ไม่ได้มาจาก tools</>}
        fix={<>ตั้งค่าที่ harness; <C>tools: []</C> ไม่ช่วย</>}
        visual={<Waiter step="bag" emptyTools />}
      />
      <Output
        id="84-016"
        section={T2}
        phase="watchout"
        title={<>ผลจริง: ส่ง tools: [] ก็ยังเห็น 8 บัตร</>}
        body={<>ไม่มี <C>calculate</C> แต่กระดานจดกับ <C>task</C> ยังอยู่ — 8 บัตรนั้นเป็นของ harness ล้วน</>}
        notice={OWN}
        snippet="toolsEmpty"
      />

      {/* ---------------- Topic 3: a real run ---------------- */}
      <Topic
        id="84-017"
        section={T3}
        topic="run"
        title={<>ลองรัน: กระเป๋าเปลี่ยนอะไร</>}
        body={<>คำถามเดียวกัน สอง agent คนละชุดมือ</>}
        visual={<TwoLanes step="ask" />}
      />
      <Explain
        id="84-018"
        section={T3}
        phase="know"
        title={<>คำถามเดียว ถามสองคน</>}
        body={<>ให้จดโน้ตลง <C>/notes.md</C> แล้วอ่านกลับมา; ทั้งคู่ได้ llm ตัวเดิมและบัตร <C>calculate</C> ใบเดียว</>}
        visual={<TwoLanes step="answer" />}
      />
      <Code
        id="84-019"
        section={T3}
        phase="example"
        title={<>สลับแค่ตัวสร้าง</>}
        body={<>model, tools, systemPrompt ชุดเดียวกัน; ต่างกันแค่ <C>createAgent</C> กับ <C>createDeepAgent</C></>}
        snippet="plainVsDeep"
        lines={[[17, 21], [35, 39]]}
        notice={OWN}
      />
      <Output
        id="84-020"
        section={T3}
        phase="example"
        title={<>createAgent: 2 ใบ แล้วบอกว่าทำไม่ได้</>}
        body={<>ไม่มีบัตรไฟล์ จึงได้แค่ข้อความ — ไม่มี error ให้จับ</>}
        notice={OWN}
        snippet="plain"
      />
      <Steps
        id="84-021"
        section={T3}
        phase="example"
        title={<>6 ใบของ deep agent เกิดอะไรขึ้น</>}
        items={[
          <>human: ขอจดโน้ต</>,
          <>ai: ขอ <C>write_file</C></>,
          <>tool: ตอบว่าเขียนแล้ว</>,
          <>ai: ขอ <C>read_file</C></>,
          <>tool: คืนเนื้อหา</>,
          <>ai: ตอบลูกค้า</>,
        ]}
      />
      <Output
        id="84-022"
        section={T3}
        phase="example"
        title={<>ผลจริง: 6 ใบ มี write_file</>}
        body={<>เขียน <C>/notes.md</C> แล้วอ่านคืน; <C>files</C> กับ <C>exists on disk</C> บอกว่าไฟล์อยู่กับ state ไม่ได้อยู่บนดิสก์</>}
        notice={OWN}
        snippet="deep"
      />
      <Compare
        id="84-023"
        section={T3}
        phase="watchout"
        title={<>ไม่ใช่เพราะโมเดลเก่งขึ้น</>}
        left={<><B>ถ้าเป็นเพราะโมเดล</B>: ต้องเปลี่ยน llm ถึงจะทำได้</>}
        right={<><B>ความจริง</B>: llm ตัวเดิม แต่มี <C>write_file</C> ให้หยิบ</>}
        takeaway={<>งานที่ทำได้เพิ่มเพราะมือ ไม่ใช่เพราะสมอง</>}
      />

      {/* ---------------- Topic 4: the defaults ---------------- */}
      <Topic
        id="84-024"
        section={T4}
        topic="defaults"
        title={<>ค่าเริ่มต้นที่ต้องรู้</>}
        body={<>สองอย่างที่ createDeepAgent ตั้งไว้ก่อนเรา</>}
        visual={<Defaults />}
      />
      <Explain
        id="84-025"
        section={T4}
        phase="know"
        title={<>สองอย่างที่เราไม่ได้ตั้งเอง</>}
        body={<>model มาจาก harness ส่วน <C>write_todos</C> ไม่มีมาให้ — ทั้งคู่คือค่าเริ่มต้นของ 1.17.1 ที่ต้องรู้ก่อนเขียนโค้ด</>}
        visual={<Defaults highlight="both" />}
      />
      <Explain
        id="84-026"
        section={T4}
        phase="parts"
        title={<>ค่าเริ่มต้นที่ 1: model คือ Anthropic</>}
        body={<>ไม่ส่ง model = harness เลือกโมเดล Anthropic ให้ ซึ่งโปรเจกต์เราไม่ได้ติดตั้ง — ต้องส่ง llm เดิมทุกครั้ง</>}
        visual={<Defaults highlight="model" />}
      />
      <Explain
        id="84-027"
        section={T4}
        phase="parts"
        title={<>ค่าเริ่มต้นที่ 2: ยังไม่มี write_todos</>}
        body={<>1.17.1 ไม่ได้ใส่ <C>todoListMiddleware</C> มาให้; ไม่มีบัตร <C>write_todos</C> ในรายการ ต้องเพิ่มเอง (Part 85)</>}
        visual={<Defaults highlight="planning" />}
      />
      <Example
        id="84-028"
        section={T4}
        phase="example"
        title={<>ลืม model: error ก่อนถึงครัว</>}
        body={<>ไม่ใช่ 400 จากผู้ให้บริการ แต่เป็น import ของแพ็กเกจ Anthropic ที่ไม่มีในโปรเจกต์</>}
        snippet="forgotModel"
        lines={[[10, 13], [21, 22]]}
        notice={OWN}
      />
      <Error
        id="84-029"
        section={T4}
        phase="watchout"
        title={<>สั่ง write_todos: โมเดลบอกว่าไม่มี</>}
        symptom={<>ตอบว่าไม่มีเครื่องมือนี้</>}
        cause={<>todo middleware ไม่ได้เปิดไว้</>}
        fix={<>เพิ่ม <C>todoListMiddleware</C> ใน middleware (Part 85)</>}
      />
      <Output
        id="84-030"
        section={T4}
        phase="watchout"
        title={<>ผลจริง: แผนในข้อความ แล้ว calculate ต่อ</>}
        body={<>ไม่มี error แต่เราไม่ได้แผนแบบมีโครง — โมเดลชดเชยด้วยการพิมพ์แผนเอง</>}
        notice={OWN}
        snippet="writeTodos"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="84-031"
        section="Closing"
        title={<>createAgent หรือ createDeepAgent</>}
        left={<><B>createAgent</B>: ประกอบเอง — งานสั้น</>}
        right={<><B>createDeepAgent</B>: ไฟล์, task, โน้ตสรุปมาให้ — งานหลายขั้น</>}
        takeaway={<>เลือกตามงาน ไม่ใช่ตามชื่อ</>}
      />
      <Summary
        id="84-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้าง deep agent และเปิดดูบัตรในกระเป๋า</>,
          <>ไฟล์อยู่กับ state ไม่ใช่ดิสก์</>,
          <>ค่าเริ่มต้นสองข้อของ 1.17.1</>,
          <>ต่อไป Part 85: ใช้กระดานจดจริง</>,
        ]}
      />
      <Sources
        id="84-033"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/deepagents/overview">Deep Agents docs: Overview (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/deepagents/subagents">Deep Agents docs: Subagents (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/deepagents/backends">Deep Agents docs: Backends — StateBackend (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/concepts/products">LangChain docs: Runtimes, frameworks, and harnesses (docs.langchain.com)</A>,
          <A href="https://github.com/langchain-ai/deepagentsjs">deepagents README (github.com/langchain-ai/deepagentsjs)</A>,
        ]}
      />
    </Deck>
  );
}
