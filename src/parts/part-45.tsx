import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary } from '../components';
import { InterruptForm, PartsMap } from '../visuals/part-45';
import { listings, meta, outputs, topics } from './part-45.data';

const TOPIC = 'responseSchema: ใบคำตอบที่มีแบบฟอร์ม';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part45() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="45-001"
        section="Opening"
        title={<>interrupt + schema: ตรวจคำตอบที่ส่งกลับ</>}
        body={<>จบ Part นี้ คุณแนบ schema ให้ interrupt ได้ ผู้เรียกเห็นแบบฟอร์ม และคำตอบผิดรูปถูกจับก่อนกราฟไปต่อ</>}
      />
      <Explain
        id="45-002"
        section="Opening"
        title={<>Part 44: interrupt รับคำตอบดิบ</>}
        body={<><C>interrupt()</C> หยุดแล้วคืน<B>ใบคำถาม</B>; <span style={{ whiteSpace: 'nowrap' }}><B>ใบตอบกลับ</B></span> คือ <C>Command({'{ resume }'})</C> — ค่าที่ได้ยังไม่ถูกตรวจ</>}
        visual={<InterruptForm step="raw" />}
      />
      <Explain
        id="45-003"
        section="Opening"
        title={<>คำตอบผิดรูปก็ผ่านเข้าไป</>}
        body={<>ผู้เรียกส่ง <C>{'{ accepted: true }'}</C> แต่โค้ดอ่านช่อง <C>approved</C> — ไม่มีใครทัก กราฟได้ <C>false</C> แล้วเดินต่อ</>}
        visual={<InterruptForm step="raw" highlight="wrong" />}
      />
      <Output
        id="45-004"
        section="Opening"
        title={<>ของจริง: คำตอบผิดรูปก็ผ่าน</>}
        body={<>ไม่มี schema และไม่มีใครตรวจ — <B>แฟ้มออเดอร์</B>ได้ค่าเริ่มต้นเอง</>}
        snippet="noSchema"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัด id (…)</>}
      />

      {/* ---------------- Topic: responseSchema ---------------- */}
      <Explain
        id="45-005"
        section={TOPIC}
        phase="know"
        title={<>แนบแบบฟอร์มไปกับจุดหยุด</>}
        body={<>อาร์กิวเมนต์ที่สองของ <C>interrupt</C> รับ <C>responseSchema</C> — บอกว่าคำตอบที่ส่งกลับต้องมีช่องอะไร ชนิดไหน</>}
        visual={<InterruptForm step="form" />}
      />
      <Code
        id="45-006"
        section={TOPIC}
        phase="know"
        title={<>แบบฟอร์มเขียนด้วย zod</>}
        body={<><C>Decision</C>: <C>approved</C> (boolean) กับ <C>note</C> (string, default <C>""</C>) ส่งเป็น <C>responseSchema</C></>}
        snippet="lesson"
        lines={[[21, 24], [33, 33], [35, 36], [38, 38]]}
        highlight={[[35, 35]]}
        notice={<>ต้องใช้ @langchain/langgraph 1.4.16+</>}
      />
      <Explain
        id="45-007"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ responseSchema</>}
        body={<>ตัวเลือกที่สอง, สำเนาแบบฟอร์มที่ผู้เรียกเห็น, การตรวจตอน resume และค่า default</>}
        visual={<PartsMap steps={['1 responseSchema: ตัวเลือกที่สอง', '2 response_schema: สำเนาที่ผู้เรียกเห็น', '3 ตรวจด้วย zod ตอน resume', '4 default เติมช่องที่ไม่ได้ส่ง']} />}
      />
      <Explain
        id="45-008"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 1: responseSchema คือรูปของคำตอบ</>}
        body={<><C>value</C> ยังเป็นคำถาม; <C>responseSchema</C> บอกว่าคำตอบที่ส่งกลับต้องมีอะไร — <C>Decision</C> เป็นคนละใบกับ <C>State</C></>}
        visual={<InterruptForm step="form" highlight="opt" />}
      />
      <Output
        id="45-009"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 2: response_schema</>}
        body={<>ใบคำถามมี <C>response_schema</C> (JSON Schema) สำหรับผู้เรียก — ตัวตรวจคือ zod</>}
        snippet="interruptCard"
        notice={<>ผลรันจริงจากบทเรียน — ตัด value/id/$schema/required (…)</>}
      />
      <Explain
        id="45-010"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 3: zod ตรวจตอน resume</>}
        body={<>ค่าที่ส่งกลับถูก parse ด้วย <C>Decision</C>; zod ตัวเดียวกับ Part 3 — ผ่านแล้ว <C>interrupt</C> คืนค่าที่ตรวจแล้ว ผิดรูปได้ <C>ZodError</C></>}
        visual={<InterruptForm step="check" highlight="checker" />}
      />
      <Explain
        id="45-011"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 4: default เติมช่องที่ไม่ได้ส่ง</>}
        body={<><C>note</C> ไม่ส่งมาก็ได้ zod เติม <C>""</C>; <C>approved</C> ไม่มี default จึงต้องส่งมาทุกครั้ง</>}
        visual={<InterruptForm step="check" highlight="default" />}
      />
      <Example
        id="45-012"
        section={TOPIC}
        phase="example"
        title={<>ตัวอย่างจริง: ส่งแค่ approved</>}
        body={<>ตอน resume ส่ง <C>{'{ approved: true }'}</C> — <C>note</C> ถูกเติมเป็น <C>""</C> และแฟ้มออเดอร์ได้ทั้งสองช่อง</>}
        snippet="run"
        lines={[[52, 58]]}
        highlight={[[54, 54]]}
        notice={<>ผลรันจริงจากบทเรียน</>}
      />
      <Explain
        id="45-013"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดง่าย</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="45-014"
        section={TOPIC}
        phase="watchout"
        title={<>ส่ง true แบบ Part 44: ZodError</>}
        symptom={<>invoke โยน <C>$ZodError</C></>}
        cause={<>schema ต้องการ object ไม่ใช่ <C>true</C></>}
        fix={<>ส่ง <C>{'{ approved: true }'}</C> แล้ว resume เดิม</>}
        visual={<InterruptForm step="bad" />}
      />
      <Output
        id="45-015"
        section={TOPIC}
        phase="watchout"
        title={<>ของจริง: ผิดแล้วส่งใหม่ได้</>}
        body={<>thread เดิมยังค้างอยู่ — ส่ง object ที่ถูกต้องแล้วไปต่อ</>}
        snippet="retry"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัด path (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="45-016"
        section="Closing"
        title={<>ไม่ใส่ schema กับใส่ schema</>}
        left={<><B>ไม่ใส่</B>: ค่าอะไรก็ผ่าน ช่องผิดเงียบ</>}
        right={<><B>ใส่ zod</B>: ตรวจชนิด/ช่อง เติม default ผิดได้ <C>ZodError</C></>}
        takeaway={<>ให้คำตอบขับแฟ้มออเดอร์ — ใส่ทุกครั้ง</>}
      />
      <Compare
        id="45-017"
        section="Closing"
        title={<>ฟอร์มจริงกับ zod</>}
        left={<><B>แบบฟอร์มจริง</B>: ผู้ตรวจถามซ้ำจนครบ</>}
        right={<><B>zod</B>: <C>ZodError</C> แล้วกราฟค้างรอ</>}
        takeaway={<>กราฟไม่ถามซ้ำ — ผู้ตรวจต้องส่งใหม่</>}
      />
      <Summary
        id="45-018"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แนบ <C>responseSchema</C> ให้ interrupt</>,
          <>อ่าน <C>response_schema</C></>,
          <>zod ตรวจ + เติม default; ผิดส่งใหม่ thread เดิม</>,
          <>ต่อไป Part 46: interrupt ใน tool</>,
        ]}
      />
      <Sources
        id="45-019"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph docs: Interrupts — responseSchema, validation, retry (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/web/interrupt">LangGraph API reference: interrupt (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/web/InterruptOptions">LangGraph API reference: InterruptOptions (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
