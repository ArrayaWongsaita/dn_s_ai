import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary } from '../components';
import { InterruptForm } from '../visuals/part-45';
import { listings, meta, outputs, topics } from './part-45.data';

const TOPIC = 'responseSchema: ใบคำตอบที่มีแบบฟอร์ม';

export default function Part45() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="45-001"
        section="Opening"
        title={<>คำตอบที่ส่งกลับต้องมีแบบฟอร์ม</>}
        body={<>จบ Part นี้ คุณแนบ <C>schema</C> ให้ <C>interrupt</C> ได้ ผู้เรียกเห็นแบบฟอร์ม และคำตอบผิดรูปถูกจับก่อนกราฟไปต่อ</>}
      />
      <Explain
        id="45-002"
        section="Opening"
        title={<>Part 44: หยุดได้แล้ว แต่ยังไม่ตรวจคำตอบ</>}
        body={<><C>interrupt()</C> หยุดกราฟแล้วคืนค่าที่ผู้เรียกส่งกลับมาทาง <C>Command({'{ resume }'})</C> โดยไม่ตรวจ — ค่าแบบไหนก็ผ่าน</>}
        visual={<InterruptForm step="raw" />}
      />
      <Explain
        id="45-003"
        section="Opening"
        title={<>ตอบผิดรูปก็ผ่านเงียบ ๆ</>}
        body={<>ผู้เรียกส่ง <C>{'{ accepted: true }'}</C> แต่โค้ดอ่าน <C>approved</C> ไม่เจอช่อง (<C>undefined</C>) แล้ว <C>State</C> เติม default <C>false</C> — กราฟเดินต่อเหมือนถูกปฏิเสธ</>}
        visual={<InterruptForm step="raw" highlight="wrong" />}
      />
      <Output
        id="45-004"
        section="Opening"
        title={<>ของจริง: อนุมัติแล้ว แต่ state ได้ false</>}
        body={<>resumed เป็น <C>{'{ approved: false, note: \'\' }'}</C> ตาม default ของ <C>State</C> — ไม่มี error</>}
        snippet="noSchema"
        notice={<>ผลจริงจากโค้ดทดลอง · ตัด id (…)</>}
      />

      {/* ---------------- Topic: responseSchema ---------------- */}
      <Explain
        id="45-005"
        section={TOPIC}
        phase="know"
        title={<>แนบแบบฟอร์มไปกับจุดหยุด</>}
        body={<>อาร์กิวเมนต์ที่สองของ <C>interrupt</C> รับ <C>{'{ responseSchema }'}</C> — บอกว่าคำตอบที่ส่งกลับต้องมีช่องอะไร ชนิดไหน</>}
        visual={<InterruptForm step="form" />}
      />
      <Code
        id="45-006"
        section={TOPIC}
        phase="know"
        title={<>สอง schema: Decision กับ State</>}
        body={<><C>Decision</C> บังคับ <C>approved</C>; <C>State</C> ให้ default <C>false</C> — ช่องชื่อเดียวกันแต่คนละใบ</>}
        snippet="lesson"
        lines={[[21, 29]]}
        highlight={[[27, 27]]}
      />
      <Code
        id="45-007"
        section={TOPIC}
        phase="know"
        title={<>ส่ง Decision เข้าไปใน interrupt</>}
        body={<>อาร์กิวเมนต์ที่สอง <C>{'{ responseSchema: Decision }'}</C>; ค่าที่ได้คือ <C>decision</C> ที่มีสองช่อง แล้วเขียนลง <C>State</C></>}
        snippet="lesson"
        lines={[[33, 36], [38, 38]]}
        highlight={[[35, 35]]}
      />
      <Explain
        id="45-008"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 1: responseSchema อยู่ที่อาร์กิวเมนต์ที่สอง</>}
        body={<>อาร์กิวเมนต์แรกคือคำถาม; อาร์กิวเมนต์ที่สองคือ <C>{'{ responseSchema: Decision }'}</C> — ไม่ใส่ก็ไม่มีแบบฟอร์ม</>}
        visual={<InterruptForm step="form" highlight="opt" />}
      />
      <Output
        id="45-009"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 2: ผู้เรียกเห็น response_schema</>}
        body={<>ใบคำถามพา <C>response_schema</C> (JSON Schema) ออกมาให้ผู้เรียก — <C>zod</C> ตรวจจริง</>}
        snippet="interruptCard"
        notice={<>ผลรันจริง lesson 50 · ตัดบางบรรทัด (…)</>}
      />
      <Explain
        id="45-010"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 3: zod ตรวจตอน resume</>}
        body={<>ตอน resume ค่าที่ส่งกลับถูก parse ด้วย <C>Decision</C> — ผ่านแล้ว <C>interrupt()</C> คืนค่าที่ตรวจแล้ว พร้อมช่อง <C>approved</C>/<C>note</C></>}
        visual={<InterruptForm step="check" highlight="checker" />}
      />
      <Explain
        id="45-011"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 4: default เติมช่องที่ไม่ได้ส่ง</>}
        body={<><C>note</C> ไม่ส่งมาก็ได้ <C>zod</C> เติม <C>""</C>; <C>approved</C> ไม่มี default จึงต้องส่งทุกครั้ง ไม่งั้น <C>zod</C> ไม่ผ่าน</>}
        visual={<InterruptForm step="check" highlight="default" />}
      />
      <Example
        id="45-012"
        section={TOPIC}
        phase="example"
        title={<>รันจริง: ส่งแค่ approved</>}
        body={<>ส่ง <C>{'{ approved: true }'}</C> กลับเข้า thread เดิม; <C>note</C> ถูกเติมเป็น <C>""</C> และ <C>resumed</C> มีครบสองช่อง</>}
        snippet="run"
        lines={[[52, 58]]}
        notice={<>ผลรันจริง lesson 50</>}
      />
      <Error
        id="45-013"
        section={TOPIC}
        phase="watchout"
        title={<>ส่ง true แบบ Part 44: ZodError</>}
        symptom={<>invoke โยน <C>$ZodError</C></>}
        cause={<>schema ต้องการ object ไม่ใช่ <C>true</C></>}
        fix={<>ส่ง <C>{'{ approved: true }'}</C> แล้ว resume thread เดิม</>}
        visual={<InterruptForm step="bad" />}
      />
      <Output
        id="45-014"
        section={TOPIC}
        phase="watchout"
        title={<>ของจริง: thread ยังค้าง ส่งใหม่ได้</>}
        body={<>error ไม่ปิด thread — ส่ง object ใหม่เข้าไป ครั้งที่สองได้ <C>{'{ approved: true, note: \'\' }'}</C></>}
        snippet="retry"
        notice={<>ผลจริงจากโค้ดทดลอง</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="45-015"
        section="Closing"
        title={<>ไม่ใส่ schema กับใส่ schema</>}
        left={<><B>ไม่ใส่</B>: ค่าไหนก็ผ่าน ช่องผิดกลายเป็น default</>}
        right={<><B>ใส่ zod</B>: ตรวจชนิด เติม default; ผิดได้ <C>ZodError</C></>}
        takeaway={<>คำตอบที่ขับแฟ้ม state ต้องมีแบบฟอร์ม</>}
      />
      <Compare
        id="45-016"
        section="Closing"
        title={<>Part 44 กับ Part 45</>}
        left={<><B>Part 44</B>: ส่ง <C>true</C> — ได้ <C>true</C></>}
        right={<><B>Part 45</B>: ส่ง <C>{'{ approved: true }'}</C> — ได้ object</>}
        takeaway={<><C>responseSchema</C> เปลี่ยนคำตอบดิบเป็น object</>}
      />
      <Summary
        id="45-017"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แนบ <C>responseSchema</C> ให้ <C>interrupt</C></>,
          <>ผู้เรียกเห็น <C>response_schema</C></>,
          <><C>zod</C> ตรวจ เติม default; ผิดส่งใหม่</>,
          <>ต่อไป Part 46: <C>interrupt</C> ใน tool</>,
        ]}
      />
      <Sources
        id="45-018"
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
