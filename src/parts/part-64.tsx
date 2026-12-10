import { A, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Gate, Thread } from '../visuals/part-64';
import { listings, meta, outputs, topics } from './part-64.data';

const EDIT = 'context editing: ตัด tool result เก่า';
const WRONG = 'ตั้งค่าผิด: เงียบทั้งสองทาง';
const NOT_REPO = <>ผลจริงจากโค้ดทดลอง</>;

export default function Part64() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="64-001"
        section="Opening"
        title={<>ตัด tool result เก่าเมื่อ context แน่น</>}
        body={<>จบ Part นี้ คุณตั้ง context editing ให้แทนผลค้นหาเก่าด้วย <C>[cleared]</C> และรู้ว่าทำไมบางครั้งมันไม่ตัดอะไรเลย</>}
      />
      <Explain
        id="64-002"
        section="Opening"
        title={<>ทุก tool call ทิ้งใบส่งของไว้ในประวัติ</>}
        body={<>tool result 1 ใบ = tool message 1 ใบ — ค้น 2 ครั้งได้ 2 ใบ ใบละราว 1,700 ตัวอักษร และ agent ส่งทั้งกองไปใหม่ทุกเที่ยว</>}
        visual={<Thread />}
      />
      <Explain
        id="64-003"
        section="Opening"
        title={<>context editing ปิดทับใบเก่าด้วย [cleared]</>}
        body={<>แทน content ของ tool result เก่าด้วย <C>[cleared]</C> เหลือใบใหม่สุดไว้ตาม <C>keep</C>; ไม่เรียกโมเดล ไม่ต้องมี checkpointer</>}
        visual={<Thread cleared={1} />}
      />

      {/* ---------------- Topic 1: context editing ---------------- */}
      <Topic id="64-004" section={EDIT} topic="edit" title={<>context editing: ตัด tool result เก่า</>} body={<>ด่านเดียวที่เปลี่ยนกองผลค้นหาก่อนถึงครัว</>} visual={<Gate state="plain" />} />
      <Explain
        id="64-005"
        section={EDIT}
        phase="know"
        title={<>ด่านนับ token ทุกครั้งก่อนเรียกโมเดล</>}
        body={<>ถ้าทั้งบทสนทนาเกิน <C>trigger</C> ด่านเก็บ tool result ใหม่สุดไว้ตาม <C>keep</C> แล้วแทนที่ใบที่เหลือด้วย <C>placeholder</C></>}
        visual={<Gate state="cut" />}
      />
      <Code
        id="64-006"
        section={EDIT}
        phase="know"
        title={<>ตั้งค่าด้วย ClearToolUsesEdit</>}
        body={<>middleware รับรายการ <C>edits</C> ไว้; วันนี้มีกลยุทธ์เดียวคือ <C>ClearToolUsesEdit</C> ซึ่งรับ <C>trigger</C>, <C>keep</C> และ <C>placeholder</C></>}
        snippet="lesson"
        lines={[[31, 39]]}
        highlight={[[34, 36]]}
      />
      <Explain
        id="64-007"
        section={EDIT}
        phase="parts"
        title={<>trigger: token เท่าไหร่ถึงเริ่มตัด</>}
        body={<>นับแบบ summarization ใน Part 23 แต่ lesson ตั้ง 100 เพื่อให้เห็นการตัด — ค่าเริ่มต้น 100,000 ทำให้บทสนทนาสั้นไม่ถูกแตะ</>}
      />
      <Explain
        id="64-008"
        section={EDIT}
        phase="parts"
        title={<>keep: เก็บ tool result ใหม่สุดกี่ใบ</>}
        body={<><C>keep</C> นับเฉพาะ tool result ไม่ใช่ทุก message เหมือน Part 23 — <C>keep</C> 1 กับผล 2 ใบ จึงเหลือใบใหม่สุดใบเดียว</>}
        visual={<Thread keep="one" />}
      />
      <Explain
        id="64-009"
        section={EDIT}
        phase="parts"
        title={<>placeholder: ข้อความที่ครัวเห็นแทน</>}
        body={<>content เปลี่ยนเป็น <C>[cleared]</C> แต่ <C>ToolMessage</C> กับ <C>tool_call_id</C> ยังอยู่ — รายละเอียดเก่าหายจากสายตาของโมเดลเท่านั้น</>}
      />
      <Output
        id="64-010"
        section={EDIT}
        phase="parts"
        title={<>ผลจริง: [cleared] ไม่ได้ลบ message</>}
        body={<>ยังมี 5 ใบเท่าเดิม: ai ใบเดิมพก <C>tool_calls</C> 2 ใบ และ tool message ครบ 2 ใบ — ใบแรกเหลือแต่ <C>[cleared]</C></>}
        notice={NOT_REPO}
        snippet="probeMessageStays"
      />
      <Code
        id="64-011"
        section={EDIT}
        phase="example"
        title={<>ประกอบเข้า agent แล้วเรียกครั้งเดียว</>}
        body={<>เสียบ middleware ใน <C>createAgent</C> แล้ว invoke ด้วย human message สองใบ</>}
        snippet="lesson"
        lines={[[41, 46], [48, 53]]}
        highlight={[[45, 45]]}
      />
      <Output
        id="64-012"
        section={EDIT}
        phase="example"
        title={<>ผลจริง: ใบเก่า [cleared], ใบใหม่เต็ม</>}
        body={<>tool messages ยัง 2 ใบ ใบแรกเป็น <C>[cleared]</C> ใบใหม่ยังเต็ม 1,725 ตัวอักษร</>}
        snippet="lessonPreview"
      />

      {/* ---------------- Topic 2: wrong settings ---------------- */}
      <Topic id="64-013" section={WRONG} topic="wrong" title={<>ตั้งค่าผิด: เงียบทั้งสองทาง</>} body={<>ไม่มี error — ได้ทั้งไม่ตัดและตัดเกิน</>} visual={<Gate state="no" />} />
      <Explain
        id="64-014"
        section={WRONG}
        phase="know"
        title={<>สามทางที่ตั้งผิดแล้วไม่มี error</>}
        body={<>middleware ไม่ตรวจว่าค่าที่ใส่ทำให้เกิดอะไร — ต้องดูจากผลที่ได้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />
      <Error
        id="64-015"
        section={WRONG}
        phase="watchout"
        title={<>middleware เปล่า ๆ: trigger 100,000</>}
        symptom={<>2 ใบยังเต็ม ไม่มี <C>[cleared]</C> เลย</>}
        cause={<><C>trigger</C> 100,000 ไม่ถึง และ <C>keep</C> 3 ครอบทั้ง 2 ใบ</>}
        fix={<>ตั้ง <C>trigger</C> และ <C>keep</C> ให้ตรงข้อมูล</>}
      />
      <Output
        id="64-016"
        section={WRONG}
        phase="watchout"
        title={<>ผลจริง: 2 ใบเต็มทั้งคู่</>}
        body={<>ผลยังยาว 1,695 และ 1,693 ตัวอักษร — ไม่มีใบไหนถูกปิด</>}
        notice={NOT_REPO}
        snippet="probeDefaults"
      />
      <Error
        id="64-017"
        section={WRONG}
        phase="watchout"
        title={<>trigger ถึง แต่ keep 3 ครอบทั้ง 2 ใบ</>}
        symptom={<>2 ใบยังเต็ม ไม่มี <C>[cleared]</C></>}
        cause={<><C>keep</C> 3 ≥ จำนวนผลที่มี 2 ใบ</>}
        fix={<>ตั้ง <C>keep</C> ต่ำกว่าจำนวนผล</>}
        visual={<Thread keep="both" />}
      />
      <Output
        id="64-018"
        section={WRONG}
        phase="watchout"
        title={<>ผลจริง: trigger 100 แต่ keep 3</>}
        body={<>ทั้ง 2 ใบยังเต็ม 1,682 และ 1,701 ตัวอักษร</>}
        notice={NOT_REPO}
        snippet="probeKeepCovers"
      />
      <Error
        id="64-019"
        section={WRONG}
        phase="watchout"
        title={<>keep 0: ตัดแม้ใบใหม่สุด</>}
        symptom={<>ทุกใบเป็น <C>[cleared]</C> โมเดลจึงตอบว่าผลเป็นค่าว่าง</>}
        cause={<><C>keep</C> 0 ไม่เหลือผลให้โมเดลอ่าน</>}
        fix={<>เก็บอย่างน้อย 1 ใบที่งานนี้ต้องใช้</>}
        visual={<Thread cleared={2} />}
      />
      <Output
        id="64-020"
        section={WRONG}
        phase="watchout"
        title={<>ผลจริง: 2 ใบเป็น [cleared]</>}
        body={<>AI บอกว่าผลค้นเป็นค่าว่างทั้งคู่ ทั้งที่เครื่องมือคืนข้อความยาว ๆ มา</>}
        notice={NOT_REPO}
        snippet="probeKeepZero"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="64-021"
        section="Closing"
        title={<>ตัดได้ แต่ไม่ได้แปลว่าลืมได้</>}
        body={<>ร้านจริงลอกแผ่นปิดอ่านต้นฉบับได้ แต่ที่นี่ <C>[cleared]</C> คือทั้งหมดที่เหลือ — งานที่ต้องใช้รายละเอียดเก่าต้องค้นใหม่</>}
      />
      <Compare
        id="64-022"
        section="Closing"
        title={<>context editing กับ summarization</>}
        left={<>แทนผลเก่าด้วย <C>[cleared]</C> ไม่เรียกโมเดล</>}
        right={<>ให้โมเดลย่อประวัติเป็นโน้ต 1 ใบ</>}
        takeaway={<>ทั้งคู่ใช้ <C>trigger</C> กับ <C>keep</C> แต่ <C>keep</C> นับคนละอย่าง</>}
      />
      <Summary
        id="64-023"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ตั้ง <C>trigger</C>, <C>keep</C> และ <C>placeholder</C></>,
          <><C>[cleared]</C> ไม่ได้ลบ message</>,
          <>ระวังค่าเริ่มต้น 100,000/3 และ <C>keep</C> 0</>,
          <>ต่อไป Part 65: model routing</>,
        ]}
      />
      <Sources
        id="64-024"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#context-editing">LangChain docs: Prebuilt middleware — Context editing (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/context-engineering">LangChain docs: Context engineering in agents (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/contextEditingMiddleware">LangChain API reference: contextEditingMiddleware (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/ClearToolUsesEdit">LangChain API reference: ClearToolUsesEdit (reference.langchain.com)</A>,
          <A href="https://github.com/langchain-ai/langchainjs/blob/main/libs/langchain/src/agents/middleware/contextEditing.ts">LangChain source: contextEditing.ts (github.com/langchain-ai/langchainjs)</A>,
        ]}
      />
    </Deck>
  );
}
