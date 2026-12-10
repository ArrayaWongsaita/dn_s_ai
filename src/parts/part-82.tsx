import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { ModelCall, ModelLadder, ToolRound } from '../visuals/part-82';
import { listings, meta, outputs, topics } from './part-82.data';

const TOOL = 'error ของ tool: ใครเขียน ToolMessage';
const FALLBACK = 'ครัวสำรอง: ใบสั่งเดินไปครัวถัดไป';
const OWN = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;
const LESSON = <>ผลจริงของ lesson 88 (ตัดบางบรรทัด)</>;

export default function Part82() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="82-001"
        section="Opening"
        title={<>tool พัง โมเดลล่ม ก็ยังตอบได้</>}
        body={<>จบ Part นี้คุณจะทำให้ run ที่ tool พังหรือโมเดลเรียกไม่ได้ยังจบด้วยคำตอบ และรู้ว่าข้อความไหนไม่ควรหลุดถึงผู้ใช้</>}
      />
      <Compare
        id="82-002"
        section="Opening"
        title={<>คำตอบขาดได้สองที่</>}
        left={<><B>tool พัง</B> — ครัวอ่าน error ดิบแล้วเล่าต่อ</>}
        right={<><B>โมเดลล่ม</B> — invoke โยน error ไม่มีคำตอบ</>}
        takeaway={<>สองจังหวะนี้มี middleware คนละตัวรออยู่</>}
      />

      {/* ---------------- Topic 1: toolErrorMiddleware ---------------- */}
      <Topic
        id="82-003"
        section={TOOL}
        topic="toolerror"
        title={<>error ของ tool: ใครเขียน ToolMessage</>}
        body={<>ครัวอ่าน <C>ToolMessage</C> ไม่เคยเห็นของจริงในห้องเก็บของ</>}
        visual={<ToolRound step="round" />}
      />
      <Explain
        id="82-004"
        section={TOOL}
        phase="know"
        title={<>Part 30: error ของ tool ไม่ทำให้ run ตาย</>}
        body={<>LangChain เขียน ToolMessage ที่มี status เป็น error ให้เอง แต่ข้อความข้างในคือ error ดิบของเรา</>}
        visual={<ToolRound step="round" slip={{ text: 'Error: upstream 503' }} />}
      />
      <Output
        id="82-005"
        section={TOOL}
        phase="know"
        title={<>ผลจริง: ครัวอ่าน error ดิบแล้วเล่าต่อ</>}
        body={<>ไม่ใส่ด่าน ครัวจึงได้ error ดิบทั้งก้อนไปอ่าน แล้วเอ่ยถึงมันในคำตอบ</>}
        notice={OWN}
        snippet="defaultTrace"
      />
      <Explain
        id="82-006"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: onError เลือกข้อความเอง</>}
        body={<>ได้ error กับ request มาคิด แล้วคืนข้อความที่จะไปอยู่ใน ToolMessage</>}
        visual={<ToolRound step="gate" highlight="gate" />}
      />
      <Explain
        id="82-007"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2: request บอกว่าใบไหนพัง</>}
        body={<><C>request.toolCall</C> มี <C>name</C>, <C>args</C> และ <C>id</C> ของใบนั้น lesson ใช้ name เขียนลงข้อความ</>}
        visual={<ToolRound step="request" highlight="request" />}
      />
      <Explain
        id="82-008"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 3: tools จำกัดว่าดักใบไหน</>}
        body={<>ไม่ใส่ = ดักทุกใบ ใส่ชื่อ = เฉพาะใบนั้น ใบอื่นเดินทางปกติ</>}
        visual={<ToolRound step="filter" highlight="filter" />}
      />
      <Explain
        id="82-009"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 4: ToolMessage ที่ครัวได้อ่าน</>}
        body={<>content คือข้อความที่เราคืน status ยังเป็น error และ <C>tool_call_id</C> ยังเป็นของใบเดิม</>}
        visual={<ToolRound step="request" highlight="slip" slip={{ text: 'ข้อความที่เราคืน', tone: 'accent' }} />}
      />
      <Code
        id="82-010"
        section={TOOL}
        phase="example"
        title={<>ด่านนี้ในโค้ดจริง</>}
        body={<>log ของจริงไว้ฝั่งเรา ส่งครัวแค่ชนิดของปัญหา</>}
        snippet="lesson"
        lines={[[30, 33], [37, 39]]}
        highlight={[[37, 37]]}
      />
      <Output
        id="82-011"
        section={TOOL}
        phase="example"
        title={<>ผลจริง: log อยู่ฝั่งเรา คำตอบอยู่ฝั่งผู้ใช้</>}
        body={<>ครัวอ่านแค่คำว่าใช้งานไม่ได้ชั่วคราว ไม่เห็น 503</>}
        notice={LESSON}
        snippet="lesson"
      />
      <Error
        id="82-012"
        section={TOOL}
        phase="watchout"
        title={<>onError ไม่คืนค่า: ทั้ง run ตาย</>}
        symptom={<>invoke โยน error ออกมา</>}
        cause={<>ไม่คืน = ปล่อย error ต่อ ด่านจึงไม่ได้เขียน ToolMessage</>}
        fix={<>คืน string ทุกครั้ง</>}
        visual={<ToolRound step="gate" missing highlight="gate" />}
      />
      <Output
        id="82-013"
        section={TOOL}
        phase="watchout"
        title={<>ผลจริง: log ขึ้น แต่ run ตาย</>}
        body={<>onError ถูกเรียกจริง (มี log) แต่ invoke โยน error ออกมา</>}
        notice={OWN}
        snippet="throwTrace"
      />
      <Error
        id="82-014"
        section={TOOL}
        phase="watchout"
        title={<>คืน error.message: ของในบ้านหลุดถึงผู้ใช้</>}
        cause={<>ข้อความ error มี IP ชื่อ service และ tenant ติดมาด้วย</>}
        fix={<>คืนชนิดของปัญหา และ log ของจริงไว้ฝั่งเรา</>}
        visual={<ToolRound step="round" slip={{ text: 'ECONNREFUSED 10.4.2.11', tone: 'danger' }} />}
      />
      <Output
        id="82-015"
        section={TOOL}
        phase="watchout"
        title={<>ผลจริง: ผู้ใช้เห็นชื่อ service กับ IP</>}
        body={<>ครัวเล่า IP ชื่อ service และพอร์ตให้ผู้ใช้เห็น — ค่าเป็นข้อมูลสมมติในโค้ดทดลอง</>}
        notice={OWN}
        snippet="leakTrace"
      />

      {/* ---------------- Topic 2: modelFallbackMiddleware ---------------- */}
      <Topic
        id="82-016"
        section={FALLBACK}
        topic="fallback"
        title={<>ครัวสำรอง: ใบสั่งเดินไปครัวถัดไป</>}
        body={<>ครัวถัดไปในรายชื่อมาจาก <C>modelFallbackMiddleware</C></>}
        visual={<ModelLadder step="ladder" />}
      />
      <Explain
        id="82-017"
        section={FALLBACK}
        phase="know"
        title={<>ครัวหลักเรียกไม่ได้: ไม่มีคำตอบเลย</>}
        body={<>ชื่อโมเดลผิดหรือผู้ให้บริการล่ม invoke โยน error ออกมาทั้งก้อน ไม่มี AIMessage ให้อ่าน</>}
        visual={<ModelCall />}
      />
      <Output
        id="82-018"
        section={FALLBACK}
        phase="know"
        title={<>ผลจริง: 400 ตอนยังไม่มีครัวสำรอง</>}
        body={<>ข้อความมาจากผู้ให้บริการ บอกแค่ว่า resolve provider ให้ไม่ได้</>}
        notice={OWN}
        snippet="error400"
      />
      <Compare
        id="82-019"
        section={FALLBACK}
        phase="know"
        title={<>fallback กับ retry ต่างกันตรงไหน</>}
        left={<><B>retry</B> (Part 24, 52): งานเดิม ลองซ้ำที่เดิม</>}
        right={<><B>fallback</B>: ใบสั่งเดิม ส่งไปครัวถัดไป</>}
        takeaway={<>retry = ลองใหม่ · fallback = เปลี่ยนคน</>}
      />
      <Explain
        id="82-020"
        section={FALLBACK}
        phase="parts"
        title={<>ชิ้นที่ 1: ครัวหลักคือ model ของ createAgent</>}
        body={<>modelFallbackMiddleware รับเฉพาะครัวสำรอง ไม่ต้องส่งครัวหลักซ้ำ</>}
        visual={<ModelLadder step="ladder" highlight="primary" />}
      />
      <Explain
        id="82-021"
        section={FALLBACK}
        phase="parts"
        title={<>ชิ้นที่ 2: รายชื่อเรียงตามลำดับที่ให้</>}
        body={<>ลองใบสั่งเดิมกับตัวแรก ถ้ายังไม่ได้ก็ตัวถัดไป จนมีตัวที่ตอบได้</>}
        visual={<ModelLadder step="ladder" highlight="backup" />}
      />
      <Explain
        id="82-022"
        section={FALLBACK}
        phase="parts"
        title={<>ชิ้นที่ 3: หมดรายชื่อ = โยน error</>}
        body={<>error ที่ได้เป็นของตัวสุดท้าย ไม่ใส่รายชื่อเลย = error เดิมของครัวหลัก</>}
        visual={<ModelLadder step="exhausted" highlight="exit" />}
      />
      <Compare
        id="82-023"
        section={FALLBACK}
        phase="parts"
        title={<>ครัวสำรองเป็นชื่อ หรือเป็น object</>}
        left={<><B>ชื่อ</B> <C>'provider:model'</C> — LangChain สร้างให้</>}
        right={<><B>object</B> <C>llm</C> — ใช้ของที่สร้างไว้</>}
        takeaway={<>ใช้ชื่อได้ต้องมีแพ็กเกจกับกุญแจของรายนั้น</>}
      />
      <Example
        id="82-024"
        section={FALLBACK}
        phase="example"
        title={<>ครัวสำรองในโค้ดจริง</>}
        body={<>ครัวหลักคือโมเดลที่ใช้ไม่ได้ ครัวสำรองคือ llm ของเรา</>}
        snippet="fallback"
        lines={[[56, 56], [58, 58], [61, 61], [64, 64], [72, 72]]}
        highlight={[[58, 58]]}
      />
      <Error
        id="82-025"
        section={FALLBACK}
        phase="watchout"
        title={<>สำรองเป็นครัวที่พังตัวเดิม</>}
        symptom={<>ยังได้ 400 เหมือนเดิม</>}
        cause={<>fallback ไม่ซ่อมโมเดล แค่ลองตัวถัดไป</>}
        fix={<>ใส่ครัวที่ใช้ได้จริง เรียงตามที่อยากให้ลอง</>}
        visual={<ModelLadder step="exhausted" highlight="backup" danger backupNote="brokenModel" />}
      />
      <Output
        id="82-026"
        section={FALLBACK}
        phase="watchout"
        title={<>ผลจริง: สองครั้งก็ 400 เดิม</>}
        body={<>ครัวหลัก 400 แล้วครัวสำรองตัวเดิมก็ 400 อีกครั้ง</>}
        notice={OWN}
        snippet="error400again"
      />
      <Error
        id="82-027"
        section={FALLBACK}
        phase="watchout"
        title={<>ครัวสำรองคนละโมเดล คำตอบคนละแบบ</>}
        symptom={<>คำตอบสั้นลงหรือคนละน้ำเสียง และยังผิดได้</>}
        cause={<>คนละโมเดล ไม่มีใครดูคุณภาพคำตอบ</>}
        fix={<>เลือกครัวสำรองที่รับได้ แล้วคุมด้วย eval (Part 74)</>}
        visual={<ModelLadder step="ladder" highlight="backup" danger backupNote="คนละโมเดล" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="82-028"
        section="Closing"
        title={<>สองด่าน สองจังหวะ</>}
        left={<><B>toolErrorMiddleware</B> — รอบที่ tool ทำงาน</>}
        right={<><B>modelFallbackMiddleware</B> — รอบที่เรียกโมเดล</>}
        takeaway={<>ทั้งคู่อยู่ใน <C>middleware: []</C> ต่างที่จับคนละจังหวะ</>}
      />
      <Summary
        id="82-029"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>onError</C> ต้องคืนข้อความ</>,
          <>คืน error.message แล้วของในบ้านหลุด</>,
          <>ครัวสำรองลองตามลำดับ หมดแล้วจึงโยน</>,
          <>ต่อไป Part 83: อัปเดต index แค่ที่เปลี่ยน</>,
        ]}
      />
      <Sources
        id="82-030"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware">LangChain: Middleware overview — hooks before and after each step (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#model-fallback">LangChain: Prebuilt middleware — Model fallback (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/toolErrorMiddleware">LangChain API: toolErrorMiddleware — onError must return content (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/ToolErrorMiddlewareConfig">LangChain API: ToolErrorMiddlewareConfig — onError, tools (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/modelFallbackMiddleware">LangChain API: modelFallbackMiddleware — models tried in order (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
