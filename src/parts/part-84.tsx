import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Defaults, Harness, Stack } from '../visuals/part-84';
import { listings, meta, outputs, topics } from './part-84.data';

const HARNESS = 'Deep agent คือ agent harness';
const BAG = 'ในกระเป๋ามีอะไร';
const RUN = 'ลองรัน: กระเป๋าเปลี่ยนอะไร';
const DEFAULTS = 'ค่าเริ่มต้นที่ต้องรู้';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const OWN = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;
const OWN_CODE = <>โค้ดทดลองสำหรับ Part นี้ (ไม่อยู่ใน repo)</>;

export default function Part84() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="84-001"
        section="Opening"
        title={<>Deep Agent เบื้องต้น</>}
        body={<>จบ Part นี้ คุณสร้าง agent ที่มีกระเป๋าเครื่องมือประจำตัว และบอกได้ว่าอะไรมาฟรี อะไรต้องเปิดเอง</>}
      />
      <Explain
        id="84-002"
        section="Opening"
        title={<>ที่ผ่านมา: agent ที่เราประกอบเอง</>}
        body={<>Part 15: <C>createAgent</C> รับ model + tools + systemPrompt แล้ววนลูปให้ — เรายื่นบัตร calculate ใบเดียว</>}
        visual={<Harness step="plain" />}
      />
      <Explain
        id="84-003"
        section="Opening"
        title={<>วันนี้: พนักงานคนเดิม มาพร้อมกระเป๋า</>}
        body={<><C>createDeepAgent</C> สร้าง agent แบบเดียวกัน แต่บริษัทแม่พ่วงชุดเครื่องมือมาให้ — ต้องเปิดดูว่ามีอะไร</>}
        visual={<Harness step="bag" />}
      />

      {/* ---------------- Topic 1: harness ---------------- */}
      <Topic
        id="84-004"
        section={HARNESS}
        topic="harness"
        title={<>Deep agent คือ agent harness</>}
        body={<>ลูปเดิม + ชุดอุปกรณ์ที่มากับตำแหน่ง</>}
        visual={<Harness step="bag" />}
      />
      <Explain
        id="84-005"
        section={HARNESS}
        phase="know"
        title={<>harness = กรอบสำเร็จรูปที่พ่วงของมาให้</>}
        body={<>ไม่ใช่โมเดลใหม่: ลูปเรียก tool เดิม แต่มี tool, พรอมป์ต และผู้ช่วยที่เราไม่ต้องเขียนติดมา</>}
        visual={<Harness step="bag" highlight="kit" />}
      />
      <Explain
        id="84-006"
        section={HARNESS}
        phase="know"
        title={<>สามช่องเดิม + ของที่เพิ่มมา</>}
        body={<>model, tools, systemPrompt ยังเป็นสามช่องของ Part 15; ที่เพิ่มคือชุดที่สี่ซึ่งเราไม่ได้ใส่</>}
        visual={<Harness step="bag" highlight="three" />}
      />
      <Explain
        id="84-007"
        section={HARNESS}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ deep agent</>}
        body={<>สามช่องที่เราเคยกรอก กับอีกชิ้นที่มาพร้อมฟังก์ชัน</>}
        visual={<Stack steps={['model', 'tools', 'systemPrompt', 'กระเป๋า']} />}
      />
      <Explain
        id="84-008"
        section={HARNESS}
        phase="parts"
        title={<>ชิ้นที่ 1–3: สามช่องที่เหมือนเดิม</>}
        body={<>ส่ง llm เดิม, บัตร calculate เดิม, systemPrompt เดิม — โค้ดสลับแค่ชื่อฟังก์ชัน</>}
        visual={<Harness step="bag" highlight="three" />}
      />
      <Explain
        id="84-009"
        section={HARNESS}
        phase="parts"
        title={<>ชิ้นที่ 4: กระเป๋าที่เราไม่ได้เขียน</>}
        body={<>ชุดจัดการไฟล์กับ task ถูกเสียบเป็น tool; โน้ตสรุปเป็น middleware — ดูรายการ tool จริงได้ที่ตัวอย่างถัดไป</>}
        visual={<Harness step="bag" highlight="kit" />}
      />
      <Explain
        id="84-010"
        section={HARNESS}
        phase="parts"
        title={<>ลูปยังเป็นลูปของ Part 15</>}
        body={<>โมเดลขอ tool → โค้ดรัน → ส่งผลกลับ → โมเดลตอบ; deep agent ไม่ได้เปลี่ยนวิธีวน</>}
        visual={<Harness step="bag" highlight="loop" />}
      />
      <Example
        id="84-011"
        section={HARNESS}
        phase="example"
        title={<>โปรแกรมเล็กสุด: lesson 90</>}
        body={<>สามช่องเหมือน createAgent — ผลจริงยังเป็น 4 ใบแบบ Part 15</>}
        snippet="lesson"
        lines={[[20, 25], [31, 32]]}
      />

      {/* ---------------- Topic 2: the bag ---------------- */}
      <Topic
        id="84-012"
        section={BAG}
        topic="bag"
        title={<>ในกระเป๋ามีอะไร</>}
        body={<>สามช่องที่โมเดลเห็นก่อนเขียนใบเบิก</>}
        visual={<Harness step="bag" highlight="all" />}
      />
      <Explain
        id="84-013"
        section={BAG}
        phase="know"
        title={<>กระเป๋าแบ่งสามช่อง</>}
        body={<>กระดานจด (อ่าน/เขียนไฟล์), ผู้ช่วย (task), โน้ตสรุป (สรุปประวัติเมื่อยาว)</>}
        visual={<Harness step="bag" highlight="all" />}
      />
      <Code
        id="84-014"
        section={BAG}
        phase="know"
        title={<>ดูของจริง: ด่านที่พิมพ์รายการ tool</>}
        body={<>middleware ของ Part 27 เปิดกระเป๋าดู <C>request.tools</C> ก่อนส่งครัว — ไม่ใช่เดาจาก README</>}
        snippet="dumpTools"
        lines={[[14, 22]]}
        highlight={[[19, 19]]}
        notice={OWN}
      />
      <Explain
        id="84-015"
        section={BAG}
        phase="parts"
        title={<>ต่อไป: 3 ช่องของกระเป๋า</>}
        body={<>กระดานจด · ผู้ช่วย · โน้ตสรุป — ทีละช่อง</>}
        visual={<Flow steps={['กระดานจด', 'ผู้ช่วย', 'โน้ตสรุป']} />}
      />
      <Explain
        id="84-016"
        section={BAG}
        phase="parts"
        title={<>ช่องที่ 1: กระดานจด — อ่าน</>}
        body={<><C>ls</C> ดูรายชื่อ, <C>read_file</C> เปิดไฟล์, <C>glob</C> หาไฟล์ตามชื่อ, <C>grep</C> หาในเนื้อหา</>}
        visual={<Harness step="bag" highlight="read" />}
      />
      <Explain
        id="84-017"
        section={BAG}
        phase="parts"
        title={<>ช่องที่ 1: กระดานจด — เขียน</>}
        body={<><C>write_file</C> สร้าง, <C>edit_file</C> แก้ข้อความ, <C>delete</C> ลบ — ทั้งหมดเป็น tool ที่โมเดลขอได้</>}
        visual={<Harness step="bag" highlight="write" />}
      />
      <Explain
        id="84-018"
        section={BAG}
        phase="parts"
        title={<>ช่องที่ 2: ผู้ช่วย task</>}
        body={<>แบบผู้เชี่ยวชาญของ Part 51: ส่งงานให้ผู้ช่วยอีกคน (subagent) ที่เห็นแค่งานนั้น แล้วได้รายงานกลับใบเดียว</>}
        visual={<Harness step="bag" highlight="help" />}
      />
      <Explain
        id="84-019"
        section={BAG}
        phase="parts"
        title={<>ช่องที่ 3: โน้ตสรุป</>}
        body={<>แบบ Part 23: ประวัติยาวถูกย่อเป็นโน้ตใบเดียว — แต่ harness เสียบ middleware ให้เอง</>}
        visual={<Harness step="bag" highlight="notes" />}
      />
      <Output
        id="84-020"
        section={BAG}
        phase="example"
        title={<>ผลจริง: โมเดลเห็น 9 ใบ</>}
        body={<>calculate ของเรา + 8 ใบของ harness; ชื่อที่เห็นคือชื่อที่โมเดลเขียนในใบเบิก</>}
        notice={OWN}
        snippet="toolsSeen"
      />
      <Explain
        id="84-021"
        section={BAG}
        phase="watchout"
        title={<>ต่อไป: กับดักของกระเป๋า</>}
        body={<>1 เรื่อง: คิดว่า <C>tools: []</C> = ไม่มี tool — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="84-022"
        section={BAG}
        phase="watchout"
        title={<>tools: [] ไม่ได้ลบของในกระเป๋า</>}
        symptom={<>tools ว่าง แต่ agent ยังเขียนไฟล์ได้</>}
        cause={<>ชุดนี้มาจาก middleware</>}
        fix={<>แก้ด้วยการตั้งค่า harness (นอก Part นี้)</>}
        visual={<Harness step="bag" danger />}
      />
      <Output
        id="84-023"
        section={BAG}
        phase="watchout"
        title={<>ผลจริง: tools ว่าง แต่ยังเห็น 8 ใบ</>}
        body={<>รายการที่โมเดลเห็นตอนส่ง <C>tools: []</C> — ไม่มี calculate แต่กระดานจดกับ task ยังอยู่</>}
        notice={OWN}
        snippet="toolsEmpty"
      />

      {/* ---------------- Topic 3: a real run ---------------- */}
      <Topic
        id="84-024"
        section={RUN}
        topic="run"
        title={<>ลองรัน: กระเป๋าเปลี่ยนอะไร</>}
        body={<>คำถามเดียวกัน สอง agent คนละชุดมือ</>}
        visual={<Harness step="run" />}
      />
      <Explain
        id="84-025"
        section={RUN}
        phase="know"
        title={<>คำถามเดิม ถามสองคน</>}
        body={<>ให้จดโน้ตลง <C>/notes.md</C>: createAgent ตอบว่าไม่มีมือ; createDeepAgent จดลงกระดานแล้วอ่านคืน</>}
        visual={<Harness step="run" trace />}
      />
      <Output
        id="84-026"
        section={RUN}
        phase="know"
        title={<>createAgent: 2 ใบ แล้วบอกว่าทำไม่ได้</>}
        body={<>ไม่มี tool ไฟล์ จึงได้แค่ข้อความ — ไม่มี error ให้จับ</>}
        notice={OWN}
        snippet="plain"
      />
      <Explain
        id="84-027"
        section={RUN}
        phase="example"
        title={<>ต่อไป: โปรแกรมเดียว สองตัวสร้าง</>}
        body={<>คำถามเดียวกัน; ต่างกันแค่ createAgent กับ createDeepAgent</>}
        visual={<Flow steps={['คำถาม', 'createAgent', 'createDeepAgent']} />}
      />
      <Code
        id="84-028"
        section={RUN}
        phase="example"
        title={<>สลับแค่ตัวสร้าง</>}
        body={<>model, tools, systemPrompt ชุดเดียวกัน — ผลต่างกันเพราะ tool ในกระเป๋า</>}
        snippet="plainVsDeep"
        lines={[[17, 21], [35, 39]]}
        notice={OWN}
      />
      <Output
        id="84-029"
        section={RUN}
        phase="example"
        title={<>deep agent: 6 ใบ มี write_file</>}
        body={<>โมเดลเขียน <C>/notes.md</C> แล้วอ่านคืน; <C>files</C> มีไฟล์นี้ — อยู่ใน state ไม่ได้อยู่บนดิสก์</>}
        notice={OWN}
        snippet="deep"
      />
      <Explain
        id="84-030"
        section={RUN}
        phase="watchout"
        title={<>ไม่ใช่เพราะโมเดลเก่งขึ้น</>}
        body={<>llm ตัวเดิมตอบทั้งสองรอบ; ต่างที่ deep agent มีมือให้หยิบ — งานที่ทำได้จึงเพิ่ม</>}
        visual={<Harness step="run" danger />}
      />

      {/* ---------------- Topic 4: defaults ---------------- */}
      <Topic
        id="84-031"
        section={DEFAULTS}
        topic="defaults"
        title={<>ค่าเริ่มต้นที่ต้องรู้</>}
        body={<>สองอย่างที่ createDeepAgent ตั้งให้ ถ้าไม่รู้จะเสียเวลา</>}
        visual={<Defaults />}
      />
      <Explain
        id="84-032"
        section={DEFAULTS}
        phase="know"
        title={<>ไม่ใส่ = ใช้ค่าของ harness</>}
        body={<>model กับ planning (วางแผนงาน) ไม่ได้มาจากเรา; ค่าเริ่มต้นของ 1.17.1 ทำให้โค้ดพังหรือไม่มี tool ใช้</>}
        visual={<Defaults highlight="dials" />}
      />
      <Explain
        id="84-033"
        section={DEFAULTS}
        phase="parts"
        title={<>ต่อไป: 2 ค่าเริ่มต้น</>}
        body={<>โมเดลเริ่มต้น และ planning (วางแผนงาน) ที่ยังไม่เปิด</>}
        visual={<Flow steps={['model', 'planning']} />}
      />
      <Explain
        id="84-034"
        section={DEFAULTS}
        phase="parts"
        title={<>ค่าเริ่มต้นที่ 1: โมเดล Anthropic</>}
        body={<>ไม่ส่ง model = harness เลือกโมเดล Anthropic ให้ ซึ่งโปรเจกต์เราไม่ได้ติดตั้ง — ต้องส่ง llm เดิม</>}
        visual={<Defaults highlight="model" />}
      />
      <Explain
        id="84-035"
        section={DEFAULTS}
        phase="parts"
        title={<>ค่าเริ่มต้นที่ 2: planning ปิดอยู่</>}
        body={<>ในเวอร์ชันที่ติดตั้ง (1.17.1) ไม่มี <C>write_todos</C> ในรายการ — ต้องเพิ่ม <C>todoListMiddleware</C> เอง (Part 85)</>}
        visual={<Defaults highlight="planning" />}
      />
      <Example
        id="84-036"
        section={DEFAULTS}
        phase="example"
        title={<>ลืม model: error ก่อนถึงครัว</>}
        body={<>ไม่ใช่ 400 จากผู้ให้บริการ แต่เป็น import ของแพ็กเกจ Anthropic ที่ไม่มีในโปรเจกต์</>}
        snippet="forgotModel"
        lines={[[10, 13], [21, 22]]}
        notice={OWN}
      />
      <Explain
        id="84-037"
        section={DEFAULTS}
        phase="watchout"
        title={<>ต่อไป: ขอ write_todos แล้วเกิดอะไร</>}
        body={<>1 เรื่อง: โมเดลไม่มี tool นั้น — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="84-038"
        section={DEFAULTS}
        phase="watchout"
        title={<>สั่ง write_todos: โมเดลบอกว่าไม่มี</>}
        symptom={<>ตอบว่าไม่มีเครื่องมือนี้</>}
        cause={<>todo middleware ไม่ได้เปิด</>}
        fix={<>เพิ่ม <C>todoListMiddleware</C> (Part 85)</>}
        visual={<Defaults highlight="planning" danger />}
      />
      <Output
        id="84-039"
        section={DEFAULTS}
        phase="watchout"
        title={<>ผลจริง: แผนในข้อความ แล้ว calculate ต่อ</>}
        body={<>โมเดลชดเชยด้วยการเขียนแผนเอง — ไม่มี error แต่เราไม่ได้วางแผนแบบมีโครง</>}
        notice={OWN}
        snippet="writeTodos"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="84-040"
        section="Closing"
        title={<>createAgent หรือ createDeepAgent</>}
        left={<><B>createAgent</B>: ประกอบเองทุกชิ้น เลือก tool เอง</>}
        right={<><B>createDeepAgent</B>: ได้กระเป๋ามาตรฐาน ไฟล์/ผู้ช่วย/โน้ตสรุป</>}
        takeaway={<>เลือกตามงาน ไม่ใช่ตามชื่อ</>}
      />
      <Summary
        id="84-041"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้าง deep agent และรู้จักกระเป๋า</>,
          <>เปิดดู tool จริงด้วย middleware</>,
          <>เห็นไฟล์อยู่ใน state ไม่ใช่ดิสก์</>,
          <>ตั้ง model เอง; ต่อไป Part 85 ใช้ไฟล์จริง</>,
        ]}
      />
      <Sources
        id="84-042"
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
