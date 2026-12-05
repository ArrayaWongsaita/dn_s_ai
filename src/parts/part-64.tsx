import { A, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ContextStack, StepStack } from '../visuals/part-64';
import { listings, meta, outputs, topics } from './part-64.data';

const EDIT = 'context editing: ตัดใบส่งของเก่า';
const WRONG = 'ตั้งค่าผิด: เงียบทั้งสองทาง';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const NOT_REPO = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part64() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="64-001"
        section="Opening"
        title={<>ตัดผลลัพธ์เก่าเมื่อ context โต</>}
        body={<>จบ Part นี้ คุณตั้งค่าให้ agent ตัด tool result เก่าเมื่อ context แน่น และรู้ว่าทำไมบางครั้งไม่มีอะไรเกิดขึ้น</>}
      />
      <Explain
        id="64-002"
        section="Opening"
        title={<>ใบส่งของเก่ากองเต็มโต๊ะ</>}
        body={<>ทุก tool call ทิ้ง tool message ไว้ในประวัติ; ค้น 2 ครั้งได้ข้อความละ ~1,700 ตัวอักษร — ไม่มีเลขตายตัว และ agent ส่งทั้งกองทุกครั้ง</>}
        visual={<ContextStack step="full" />}
      />
      <Explain
        id="64-003"
        section="Opening"
        title={<>แปะแผ่นปิดทับใบเก่า</>}
        body={<><C>context editing</C> แทนเนื้อหา tool result เก่าด้วย <C>[cleared]</C> เก็บผลใหม่สุดตาม <C>keep</C> — ไม่ต้องเรียกโมเดลสรุป</>}
        visual={<ContextStack step="clear" />}
      />

      {/* ---------------- Topic 1: context editing ---------------- */}
      <Topic
        id="64-004"
        section={EDIT}
        topic="edit"
        title={<>context editing: ตัดใบส่งของเก่า</>}
        body={<>middleware เปลี่ยนเนื้อหาใบเก่าก่อนถึงครัว</>}
        visual={<ContextStack step="gate" />}
      />
      <Explain
        id="64-005"
        section={EDIT}
        phase="know"
        title={<>ประตูตรวจความแน่นก่อนส่งครัว</>}
        body={<>ก่อนเรียกโมเดลทุกครั้ง ด่านนับ token ของบทสนทนา; เกิน <C>trigger</C> แล้วดู <C>keep</C> — เก็บผลใหม่สุดไว้ ที่เหลือถูกแทนด้วย <C>[cleared]</C></>}
        visual={<ContextStack step="gate" highlight="gate" />}
      />
      <Code
        id="64-006"
        section={EDIT}
        phase="know"
        title={<>ตั้งค่าด้วย ClearToolUsesEdit</>}
        body={<>หนึ่ง middleware หนึ่งกลยุทธ์: <C>trigger</C>, <C>keep</C> และ <C>placeholder</C> (แผ่นปิด <C>[cleared]</C>) — ไม่ต้องมี checkpointer</>}
        snippet="lesson"
        lines={[[31, 39]]}
      />
      <Explain
        id="64-007"
        section={EDIT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการตั้งค่า</>}
        body={<>ประตูกับรายการ edit, <C>trigger</C>, <C>keep</C> และแผ่นปิด</>}
        visual={<StepStack steps={['1 middleware + edits', '2 trigger', '3 keep', '4 แผ่นปิด [cleared]']} />}
      />
      <Explain
        id="64-008"
        section={EDIT}
        phase="parts"
        title={<>ชิ้นที่ 1: middleware กับ edits</>}
        body={<><C>contextEditingMiddleware</C> คือด่าน; <C>edits</C> คือรายการกลยุทธ์ที่รันตามลำดับ — วันนี้มี <C>ClearToolUsesEdit</C> ตัวเดียว</>}
        visual={<ContextStack step="gate" highlight="gate" />}
      />
      <Explain
        id="64-009"
        section={EDIT}
        phase="parts"
        title={<>ชิ้นที่ 2: trigger แบบเดียวกับ Part 23</>}
        body={<>ที่ใหม่คือค่าเริ่มต้น 100,000 tokens — lesson ตั้ง 100 เพื่อให้เห็นการตัด; ไม่ตั้ง = บทสนทนาสั้นไม่ถูกตัด</>}
        visual={<ContextStack step="trigger" highlight="trigger" />}
      />
      <Explain
        id="64-010"
        section={EDIT}
        phase="parts"
        title={<>ชิ้นที่ 3: keep นับเฉพาะ tool result</>}
        body={<><C>keep</C> เหมือน Part 23 แต่ที่นี่นับเฉพาะ tool result ไม่ใช่ทุก message — <C>keep</C> 3 กับผล 2 ใบ = ไม่ตัด</>}
        visual={<ContextStack step="keep" highlight="keep" />}
      />
      <Explain
        id="64-011"
        section={EDIT}
        phase="parts"
        title={<>ชิ้นที่ 4: แผ่นปิด [cleared] คือสิ่งที่ครัวเห็นแทน</>}
        body={<>content เปลี่ยนเป็น <C>[cleared]</C> แต่ <C>ToolMessage</C> กับ <C>tool_call_id</C> ยังอยู่ — รายละเอียดเก่าหายจากสายตาโมเดล</>}
        visual={<ContextStack step="placeholder" highlight="placeholder" />}
      />
      <Output
        id="64-012"
        section={EDIT}
        phase="parts"
        title={<>ผลจริง: message ไม่ได้หาย</>}
        body={<>AI ใบเดียวมี 2 <C>tool_calls</C>; tool message ยังครบ 2 ใบ ใบแรกเหลือ 9 ตัวอักษร</>}
        notice={NOT_REPO}
        snippet="probeMessageStays"
      />
      <Code
        id="64-013"
        section={EDIT}
        phase="example"
        title={<>ประกอบเข้า agent</>}
        body={<>เสียบใน <C>middleware</C> array แล้ว invoke ด้วยสอง human messages</>}
        snippet="lesson"
        lines={[[41, 46], [48, 53]]}
      />
      <Output
        id="64-014"
        section={EDIT}
        phase="example"
        title={<>ผลจริง: 2 ใบ, ใบแรก [cleared]</>}
        body={<>ใบเก่าถูกแทนที่ ใบใหม่ยังเต็ม 1,725 ตัวอักษร; ยังมี tool message 2 ใบเหมือนเดิม</>}
        notice={<>ผลรันจริง รอบที่ <C>long_search</C> ถูกเรียก 2 ครั้ง</>}
        snippet="lessonPreview"
      />

      {/* ---------------- Topic 2: wrong settings ---------------- */}
      <Topic
        id="64-015"
        section={WRONG}
        topic="wrong"
        title={<>ตั้งค่าผิด: เงียบทั้งสองทาง</>}
        body={<>ไม่มี error — ได้ทั้งไม่ตัดและตัดเกิน</>}
        visual={<ContextStack step="defaults" />}
      />
      <Explain
        id="64-016"
        section={WRONG}
        phase="watchout"
        title={<>ต่อไป: 3 ทางที่ตั้งค่าผิด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้ พร้อมผลรันจริงของแต่ละทาง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="64-017"
        section={WRONG}
        phase="watchout"
        title={<>middleware เปล่า ๆ: ค่าเริ่มต้น 100,000</>}
        symptom={<>2 ใบยังเต็ม ไม่มี <C>[cleared]</C></>}
        cause={<><C>trigger</C> 100k ไม่ถึง, <C>keep</C> 3 ครอบ 2 ใบ</>}
        fix={<>ตั้ง <C>trigger</C> และ <C>keep</C> ให้ตรงข้อมูล</>}
        visual={<ContextStack step="defaults" />}
      />
      <Output
        id="64-018"
        section={WRONG}
        phase="watchout"
        title={<>ผลจริง: 2 ใบเต็ม ไม่มี [cleared]</>}
        body={<>middleware เปล่า ๆ: ทั้งสองผลยังยาว ~1,690 ตัวอักษร</>}
        notice={NOT_REPO}
        snippet="probeDefaults"
      />
      <Error
        id="64-019"
        section={WRONG}
        phase="watchout"
        title={<>trigger ถึง แต่ keep 3 ครอบทั้ง 2 ใบ</>}
        symptom={<>2 ใบยังเต็ม ไม่มี <C>[cleared]</C></>}
        cause={<><C>keep</C> 3 ≥ 2 ผล</>}
        fix={<>ตั้ง <C>keep</C> ต่ำกว่าจำนวนผล</>}
        visual={<ContextStack step="keepCovers" />}
      />
      <Output
        id="64-020"
        section={WRONG}
        phase="watchout"
        title={<>ผลจริง: trigger 100, keep 3</>}
        body={<>ทั้งสองใบยังเต็ม ~1,690 ตัวอักษร; <C>trigger</C> ถึงแล้วแต่ไม่มีอะไรถูกตัด</>}
        notice={NOT_REPO}
        snippet="probeKeepCovers"
      />
      <Error
        id="64-021"
        section={WRONG}
        phase="watchout"
        title={<>keep 0: ตัดแม้ใบล่าสุด</>}
        symptom={<>ทุกใบเป็น <C>[cleared]</C> โมเดลบอกไม่มีข้อมูล</>}
        cause={<><C>keep</C> 0 ไม่เหลือผลให้อ่าน</>}
        fix={<>เก็บอย่างน้อย 1 ใบที่งานนี้ต้องใช้</>}
        visual={<ContextStack step="keepZero" />}
      />
      <Output
        id="64-022"
        section={WRONG}
        phase="watchout"
        title={<>ผลจริง: 2 ใบเป็น [cleared]</>}
        body={<>AI บอกว่าผลค้นหาเป็นค่าว่างทั้งคู่</>}
        notice={NOT_REPO}
        snippet="probeKeepZero"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="64-023"
        section="Closing"
        title={<>ตัดได้ แต่ไม่ได้แปลว่าลืมได้</>}
        body={<>ร้านจริงลอกแผ่นปิดอ่านต้นฉบับได้; ที่นี่ <C>[cleared]</C> คือทั้งหมดที่เหลือ — งานที่ต้องใช้รายละเอียดเก่าต้องค้นใหม่หรือเก็บไว้</>}
        visual={<ContextStack step="gone" />}
      />
      <Compare
        id="64-024"
        section="Closing"
        title={<>context editing vs summarization</>}
        left={<>context editing: แทน tool result ด้วย <C>[cleared]</C></>}
        right={<>summarization: ย่อบทสนทนาเป็นโน้ตสรุป</>}
        takeaway={<>ไม่เรียกโมเดล vs เรียกโมเดล</>}
      />
      <Summary
        id="64-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ตั้ง <C>trigger</C>, <C>keep</C> และแผ่นปิด <C>[cleared]</C></>,
          <><C>[cleared]</C> ไม่ได้ลบ message</>,
          <>ระวัง 100k/3 และ <C>keep</C> 0</>,
          <>แยกจาก summarization</>,
          <>ต่อไป Part 65: model routing</>,
        ]}
      />
      <Sources
        id="64-026"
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
