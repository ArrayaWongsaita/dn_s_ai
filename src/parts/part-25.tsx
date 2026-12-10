import { A, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { ThreadTable, Trip } from '../visuals/part-25';
import { listings, meta, outputs, topics } from './part-25.data';

const CALL = 'หนึ่งการเรียกโมเดล';
const RUN = 'runLimit: เพดานต่อหนึ่งครั้ง';
const THREAD = 'threadLimit: เพดานทั้งบทสนทนา';

export default function Part25() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="25-001"
        section="Opening"
        title={<>เพดานการเรียกโมเดล</>}
        body={<>จบ Part นี้ คุณตั้งเพดานจำนวนครั้งที่ agent ไปถามโมเดล และเลือกได้ว่าถึงเพดานแล้วให้หยุดหรือโยน error</>}
      />
      <Explain
        id="25-002"
        section="Opening"
        title={<>ทุกเที่ยวที่ agent ไปครัวมีค่าใช้จ่าย</>}
        body={<>agent วนเองได้หลายรอบ; ทุกครั้งที่ส่ง <C>messages</C> ไปถามโมเดลคือหนึ่งการเรียก และมีค่าใช้จ่าย</>}
        visual={<Trip step="loop" />}
      />
      <Compare
        id="25-003"
        section="Opening"
        title={<>recursionLimit นับขั้นกราฟ ไม่ใช่การเรียกโมเดล</>}
        left={<>Part 15: หยุดเมื่อเดินครบ 25 ขั้น</>}
        right={<>Part นี้: นับเที่ยวที่ไปครัว</>}
        takeaway={<>สองเลขนี้ไม่เท่ากัน</>}
      />

      {/* ---------------- Topic 1: one model call ---------------- */}
      <Topic
        id="25-004"
        section={CALL}
        topic="call"
        title={<>{CALL}</>}
        body={<>ทุกเที่ยวที่ไปถามครัวคือหนึ่งครั้ง</>}
        visual={<Trip step="whole" />}
      />
      <Explain
        id="25-005"
        section={CALL}
        phase="know"
        title={<>หนึ่งการเรียกโมเดล = หนึ่งเที่ยวไปถามครัว</>}
        body={<>agent ส่ง <C>messages</C> ไปให้ครัว (model) แล้วรอคำตอบหนึ่งครั้ง; การรัน <C>tool</C> เกิดในโค้ดเรา จึงไม่นับ</>}
        visual={<Trip step="call" />}
      />
      <Explain
        id="25-006"
        section={CALL}
        phase="know"
        title={<>คำถามที่ใช้ tool หนึ่งครั้ง = 2 การเรียกโมเดล</>}
        body={<>เที่ยว 1 โมเดลขอ <C>tool</C>; โค้ดรัน tool; เที่ยว 2 โมเดลอ่านผลแล้วตอบ — tool ไม่นับเพิ่ม</>}
        visual={<Trip step="two" />}
      />
      <Output
        id="25-007"
        section={CALL}
        phase="example"
        title={<>ผลจริง: ai สองบรรทัดในคำถามเดียว</>}
        body={<>ai 2 บรรทัด = โมเดลตอบ 2 ครั้ง; บรรทัดแรกขอ tool จึงไม่มีข้อความ บรรทัดที่สองคือคำตอบ</>}
        notice={<>ตัดหัวข้อรอบอื่นออก (…)</>}
        snippet="probeA2"
      />

      {/* ---------------- Topic 2: runLimit + exitBehavior ---------------- */}
      <Topic
        id="25-008"
        section={RUN}
        topic="run"
        title={<>{RUN}</>}
        body={<>ให้กี่เที่ยวต่อการเรียก agent หนึ่งครั้ง</>}
      />
      <Explain
        id="25-009"
        section={RUN}
        phase="know"
        title={<>runLimit นับเที่ยวภายใน invoke หนึ่งครั้ง</>}
        body={<>ตัวนับเริ่มที่ 0 ทุกครั้งที่เรียก agent; <C>runLimit 1</C> = เรียกโมเดลได้ครั้งเดียว; ไม่ตั้ง = ไม่มีเพดาน</>}
        visual={<Trip step="run" />}
      />
      <Code
        id="25-010"
        section={RUN}
        phase="know"
        title={<>สร้างด่านแล้วเสียบเข้า createAgent</>}
        body={<>ใช้ <C>modelCallLimitMiddleware</C> ตั้ง <C>runLimit 1</C>, <C>exitBehavior end</C> แล้วใส่ในช่อง middleware</>}
        snippet="lesson"
        lines={[[20, 30]]}
        highlight={[[21, 21]]}
      />
      <Compare
        id="25-011"
        section={RUN}
        phase="parts"
        title={<>ถึงเพดานแล้วให้หยุดหรือโยน error</>}
        left={<><C>end</C> (ค่าเริ่มต้น): หยุด + <C>AIMessage</C> แจ้ง</>}
        right={<><C>error</C>: โยน <C>ModelCallLimitMiddlewareError</C></>}
        takeaway={<>end ได้ข้อความแจ้ง, error ต้องดักเอง</>}
      />
      <Output
        id="25-012"
        section={RUN}
        phase="example"
        title={<>ผลจริง: tool รัน แต่ไม่ได้คำตอบ</>}
        body={<>tool คำนวณ 5,535 เสร็จ แต่เพดานหมดก่อนโมเดลสรุปคำตอบ</>}
        notice={<>ตัด message อื่นและหมายเหตุออก (…)</>}
        snippet="lesson"
      />
      <Error
        id="25-013"
        section={RUN}
        phase="watchout"
        title={<>runLimit 1 ไม่พอสำหรับคำถามที่ใช้ tool</>}
        symptom={<>tool รันแล้ว แต่ไม่มีคำตอบ</>}
        cause={<>หนึ่งรอบ tool ใช้ 2 การเรียกโมเดล</>}
        fix={<>ตั้ง <C>runLimit 2</C> ขึ้นไป</>}
        visual={<Trip step="cut" />}
      />
      <Output
        id="25-014"
        section={RUN}
        phase="watchout"
        title={<>ผลจริง: limit 1 ตัด limit 2 ได้คำตอบ</>}
        body={<>limit 1 เหลือข้อความแจ้ง; limit 2 โมเดลสรุป 5,535</>}
        notice={<>ตัด message ที่เหมือนกันออก (…)</>}
        snippet="probeA"
      />
      <Error
        id="25-015"
        section={RUN}
        phase="watchout"
        title={<>ใช้ exitBehavior error แล้วไม่ดัก โปรแกรมจบ</>}
        symptom={<>หยุดทันทีด้วย <C>ModelCallLimitMiddlewareError</C></>}
        cause={<><C>error</C> mode โยน error ออกมา</>}
        fix={<>ครอบ <C>try/catch</C> หรือใช้ <C>end</C></>}
        visual={<Trip step="error" />}
      />
      <Output
        id="25-016"
        section={RUN}
        phase="watchout"
        title={<>ผลจริง: error ที่โยนออกมา</>}
        body={<>ชื่อและข้อความบอกว่าเพดานไหนหมด; เมื่อดักแล้วโปรแกรมไปต่อได้</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 3: threadLimit ---------------- */}
      <Topic
        id="25-017"
        section={THREAD}
        topic="thread"
        title={<>{THREAD}</>}
        body={<>นับข้ามหลายคำถามในโต๊ะเดียว</>}
        visual={<ThreadTable step="table" />}
      />
      <Explain
        id="25-018"
        section={THREAD}
        phase="know"
        title={<>threadLimit นับข้ามเทิร์นใน thread เดียว</>}
        body={<>runLimit รีเซ็ตทุก invoke; ยอดของ threadLimit นับต่อใน <C>thread_id</C> เดิม ต้องมี checkpointer</>}
        visual={<ThreadTable step="count" />}
      />
      <Code
        id="25-019"
        section={THREAD}
        phase="parts"
        title={<>ตั้ง threadLimit พร้อม checkpointer และ thread_id</>}
        body={<><C>threadLimit 2</C> ใน middleware; MemorySaver เก็บยอด; config ใช้ <C>thread_id</C> เดิมทุกเทิร์น</>}
        snippet="probeD"
        lines={[[16, 26]]}
        highlight={[[19, 19]]}
      />
      <Output
        id="25-020"
        section={THREAD}
        phase="example"
        title={<>ผลจริง: runLimit รีเซ็ต แต่ threadLimit นับต่อ</>}
        body={<>เทิร์น 1-2 ผ่าน; เทิร์น 3 ถูก threadLimit 2 ตัด</>}
        notice={<>ผลรันจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeD"
      />
      <Error
        id="25-021"
        section={THREAD}
        phase="watchout"
        title={<>threadLimit ไม่มี checkpointer = เพดานไม่ทำงาน</>}
        symptom={<>ทุกเทิร์นผ่านตลอด</>}
        cause={<>ไม่มีที่จำยอดข้ามเทิร์น</>}
        fix={<>ใส่ checkpointer + <C>thread_id</C> เดิม</>}
        visual={<ThreadTable step="nocheck" />}
      />
      <Output
        id="25-022"
        section={THREAD}
        phase="watchout"
        title={<>ผลจริง: มี vs ไม่มี checkpointer</>}
        body={<>มี checkpointer: เทิร์น 2 ถูกตัด; ไม่มี: ผ่านทั้งสองเทิร์น</>}
        notice={<>ผลรันจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="25-023"
        section="Closing"
        title={<>runLimit หรือ threadLimit</>}
        left={<><C>runLimit</C>: ต่อ invoke, รีเซ็ตทุกครั้ง</>}
        right={<><C>threadLimit</C>: ทั้ง thread, ต้องมี checkpointer</>}
        takeaway={<>ใช้คู่กัน: กันลูปและคุมค่าใช้จ่าย</>}
      />
      <Summary
        id="25-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แยกการเรียกโมเดลกับ tool call</>,
          <>ตั้ง <C>runLimit</C> + เลือก <C>end</C> / <C>error</C></>,
          <>ตั้ง <C>threadLimit</C> + checkpointer</>,
          <>ต่อไป Part 26: ให้คนอนุมัติ tool</>,
        ]}
      />
      <Sources
        id="25-025"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#model-call-limit">LangChain — Prebuilt middleware: Model call limit (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/modelCallLimitMiddleware">LangChain — modelCallLimitMiddleware API reference (reference.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph — Graph API: Recursion limit (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
