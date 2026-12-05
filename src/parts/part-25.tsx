import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { CallMeter } from '../visuals/part-25';
import { listings, meta, outputs, topics } from './part-25.data';

const CALL = 'หนึ่งการเรียกโมเดล';
const RUN = 'runLimit: เพดานต่อหนึ่งครั้ง';
const THREAD = 'threadLimit: เพดานทั้งบทสนทนา';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part25() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="25-001"
        section="Opening"
        title={<>เพดานการเรียกโมเดล</>}
        body={<>จบ Part นี้ คุณตั้งเพดานจำนวนครั้งที่ agent เรียกโมเดลได้ และเลือกได้ว่าถึงเพดานแล้วจะหยุดหรือโยน error</>}
      />
      <Explain
        id="25-002"
        section="Opening"
        title={<>Part 15: <C>recursionLimit</C> กันลูปด้วยจำนวนขั้น</>}
        body={<><C>recursionLimit</C> 25 ขั้นหยุด agent ที่วนไม่จบด้วย <C>GraphRecursionError</C> แต่ขั้นของกราฟไม่บอกว่าจ่ายค่าโมเดลไปกี่ครั้ง</>}
        visual={<CallMeter step="steps" />}
      />
      <Explain
        id="25-003"
        section="Opening"
        title={<>ขั้นของกราฟไม่เท่ากับจำนวนการเรียกโมเดล</>}
        body={<>คำถามเดียวที่ใช้ tool กิน 2 การเรียกโมเดล แต่กินหลายขั้นของกราฟ เพดานขั้นจึงคุมค่าใช้จ่ายแทนกันไม่ได้</>}
        visual={<CallMeter step="twometers" />}
      />

      {/* ---------------- Topic 1: one model call ---------------- */}
      <Topic id="25-004" section={CALL} topic="call" title={<>หนึ่งการเรียกโมเดล</>} body={<>ทุกเที่ยวที่ไปถามครัว (model) คือหนึ่งครั้ง</>} visual={<CallMeter step="loop" />} />
      <Explain
        id="25-005"
        section={CALL}
        phase="know"
        title={<>หนึ่ง model call = หนึ่งเที่ยวไปถามครัว</>}
        body={<>agent ส่ง <C>messages</C> ไปให้ครัว (model) แล้วรอคำตอบหนึ่งครั้ง; การรัน <C>tool</C> เกิดในโค้ดเรา จึงไม่นับเป็นการเรียกโมเดล</>}
        visual={<CallMeter step="call" />}
      />
      <Explain
        id="25-006"
        section={CALL}
        phase="parts"
        title={<>ต่อไป: 2 เที่ยวของคำถามเดียว</>}
        body={<>คำถาม 123 × 45: เที่ยว 1 ขอ <C>tool calculate</C>, โค้ดรัน tool, เที่ยว 2 เอาผลไปสรุปเป็นคำตอบ</>}
        visual={<CallMeter step="two" />}
      />
      <Output
        id="25-007"
        section={CALL}
        phase="example"
        title={<>ผลจริง: 2 การเรียกโมเดลในคำถามเดียว</>}
        body={<>ai 2 บรรทัด = โมเดลตอบ 2 ครั้ง; ใบเบิก (<C>tool_calls</C>) 1 ใบ, ใบส่งของ (<C>ToolMessage</C>) 1 ใบ อยู่ระหว่างกลาง</>}
        notice={<>ตัดหัวข้อรอบอื่นออก (…)</>}
        snippet="probeA2"
      />

      {/* ---------------- Topic 2: runLimit + exitBehavior ---------------- */}
      <Topic id="25-008" section={RUN} topic="run" title={<>runLimit: เพดานต่อหนึ่งครั้ง</>} body={<>ให้กี่เที่ยวต่อการเรียก agent หนึ่งครั้ง</>} visual={<CallMeter step="run" />} />
      <Explain
        id="25-009"
        section={RUN}
        phase="know"
        title={<>runLimit = โควตาต่อการเรียก agent หนึ่งครั้ง</>}
        body={<>ตัวนับเริ่ม 0 ตรวจก่อนทุกเที่ยว; <C>runLimit 1</C> ให้เรียกครั้งแรกครั้งเดียว แล้วตัดครั้งที่สอง; ไม่ตั้งเลย = ไม่มีเพดาน</>}
        visual={<CallMeter step="runUsed" />}
      />
      <Code
        id="25-010"
        section={RUN}
        phase="know"
        title={<>โค้ดจริง: middleware จำกัดโมเดล</>}
        body={<>Part 23: middleware คือด่านที่แทรกในลูป; ที่นี่ตั้ง <C>runLimit 1</C>, <C>exitBehavior end</C> แล้วใส่ใน middleware</>}
        snippet="lesson"
        lines={[[20, 30]]}
      />
      <Explain
        id="25-011"
        section={RUN}
        phase="parts"
        title={<>ต่อไป: 2 ทางออกเมื่อเพดานหมด</>}
        body={<><C>exitBehavior</C> บอกว่า agent จะทำอะไรเมื่อโควตาหมด: หยุดอย่างสุภาพ หรือโยน error</>}
        visual={<CallMeter step="gate" />}
      />
      <Explain
        id="25-012"
        section={RUN}
        phase="parts"
        title={<>ทางออกที่ 1: end — หยุดอย่างสุภาพ</>}
        body={<>ค่าเริ่มต้นคือ <C>end</C>: agent หยุด แล้วเติม <C>AIMessage</C> ข้อความแจ้งเป็นใบสุดท้าย; ถ้าตัดกลางงานจะไม่ได้คำตอบ เหลือแต่ข้อความแจ้ง</>}
        visual={<CallMeter step="end" />}
      />
      <Explain
        id="25-013"
        section={RUN}
        phase="parts"
        title={<>ทางออกที่ 2: error — โยน error</>}
        body={<><C>exitBehavior: "error"</C> โยน <C>ModelCallLimitMiddlewareError</C>; ต้องครอบ <C>try/catch</C> ไม่งั้นโปรแกรมจบ</>}
        visual={<CallMeter step="error" />}
      />
      <Example
        id="25-014"
        section={RUN}
        phase="example"
        title={<>runLimit 1: tool รัน แต่ไม่ได้คำตอบ</>}
        body={<>tool คำนวณ 5,535 เสร็จแล้ว แต่โควตาหมดก่อนโมเดลจะสรุปคำตอบ</>}
        notice={<>ตัด message อื่นและหมายเหตุออก (…)</>}
        snippet="lesson"
        lines={[[32, 34], [37, 39]]}
      />
      <Explain
        id="25-015"
        section={RUN}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>3 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="25-016"
        section={RUN}
        phase="watchout"
        title={<>runLimit 1 ไม่พอสำหรับคำถามที่ใช้ tool</>}
        symptom={<>tool รันแล้วแต่ไม่มีคำตอบ</>}
        cause={<>หนึ่งรอบ tool ใช้ 2 model call</>}
        fix={<>ตั้ง 2 ขึ้นไป</>}
        visual={<CallMeter step="cut" />}
      />
      <Output
        id="25-017"
        section={RUN}
        phase="watchout"
        title={<>ผลจริง: limit 1 ตัด limit 2 ได้คำตอบ</>}
        body={<>limit 1 เหลือข้อความแจ้ง; limit 2 โมเดลสรุป 5,535</>}
        notice={<>ตัด message ที่เหมือนกันออก (…)</>}
        snippet="probeA"
      />
      <Error
        id="25-018"
        section={RUN}
        phase="watchout"
        title={<>ใช้ error แล้วไม่ดัก โปรแกรมจบ</>}
        symptom={<>หยุดทันทีด้วย <C>ModelCallLimitMiddlewareError</C></>}
        cause={<><C>error</C> mode โยนออกมา</>}
        fix={<><C>try/catch</C> หรือใช้ <C>end</C></>}
        visual={<CallMeter step="crash" />}
      />
      <Output
        id="25-019"
        section={RUN}
        phase="watchout"
        title={<>ผลจริง: error ที่โยนออกมา</>}
        body={<>ชื่อและข้อความบอกชัดว่าเพดานไหนหมด; เมื่อดักแล้วโปรแกรมไปต่อได้</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 3: threadLimit ---------------- */}
      <Topic id="25-020" section={THREAD} topic="thread" title={<>threadLimit: เพดานทั้งบทสนทนา</>} body={<>นับข้ามหลายคำถามในโต๊ะเดียว</>} visual={<CallMeter step="thread" />} />
      <Explain
        id="25-021"
        section={THREAD}
        phase="know"
        title={<>threadLimit = เพดานทั้ง thread</>}
        body={<><C>runLimit</C> รีเซ็ตทุก invoke; <C>threadLimit</C> นับข้ามเทิร์นในเลขโต๊ะ <C>thread_id</C> เดียว; มี checkpointer นับต่อ ไม่มีเริ่มใหม่</>}
        visual={<CallMeter step="thread" highlight="slips" />}
      />
      <Explain
        id="25-022"
        section={THREAD}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ threadLimit</>}
        body={<><C>threadLimit</C> คือเพดานรวม; <C>checkpointer + thread_id</C> ทำให้เพดานนับข้าม invoke ได้</>}
        visual={<CallMeter step="thread" highlight="parts" />}
      />
      <Code
        id="25-023"
        section={THREAD}
        phase="parts"
        title={<>ชิ้นที่ 1: ตั้ง threadLimit ในโค้ด</>}
        body={<>โค้ดทดลอง (ไม่อยู่ใน repo): <C>threadLimit 2</C> + <C>checkpointer</C></>}
        snippet="probeD"
        lines={[[16, 24]]}
      />
      <Explain
        id="25-024"
        section={THREAD}
        phase="parts"
        title={<>ชิ้นที่ 2: checkpointer + thread_id ทำให้ข้ามเทิร์น</>}
        body={<>ผลทดลอง: <C>threadLimit 1</C> + checkpointer + <C>thread_id</C> เดิม → เทิร์น 2 ถูกตัด; ไม่มี → ผ่านทั้งสองเทิร์น</>}
        visual={<CallMeter step="thread" highlight="drawer" />}
      />
      <Output
        id="25-025"
        section={THREAD}
        phase="example"
        title={<>ผลจริง: runLimit รีเซ็ต แต่ threadLimit ไม่รีเซ็ต</>}
        body={<><C>runLimit 1</C> ผ่านสองเทิร์น; เทิร์นที่ 3 ถูก <C>threadLimit 2</C> ตัด</>}
        notice={<>ผลรันจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeD"
      />
      <Error
        id="25-026"
        section={THREAD}
        phase="watchout"
        title={<>threadLimit ไม่มี checkpointer = เพดานไม่ทำงาน</>}
        symptom={<>ทุกเทิร์นผ่านตลอด</>}
        cause={<>ไม่มี checkpointer เพดานจึงไม่นับข้ามเทิร์น</>}
        fix={<>ใส่ checkpointer และส่ง <C>thread_id</C> เดิม</>}
        visual={<CallMeter step="nocheck" />}
      />
      <Output
        id="25-027"
        section={THREAD}
        phase="watchout"
        title={<>ผลจริง: มี vs ไม่มี checkpointer</>}
        body={<>ผลรันจริงจากการทดลองในสไลด์ก่อน</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="25-028"
        section="Closing"
        title={<>runLimit หรือ threadLimit</>}
        left={<>คุมต่อคำขอ; รีเซ็ตทุก invoke</>}
        right={<>คุมทั้งบทสนทนา; ต้องมี checkpointer</>}
        takeaway={<>ใช้คู่กัน: กันลูปและคุมค่าใช้จ่ายทั้งเซสชัน</>}
        visual={<CallMeter step="compare" />}
      />
      <Summary
        id="25-029"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อธิบาย model call กับ tool call</>,
          <>ตั้ง <C>runLimit</C> และเลือก <C>end</C> / <C>error</C></>,
          <>ตั้ง <C>threadLimit</C> กับ checkpointer</>,
          <>ต่อไป Part 26: คนอนุมัติก่อน tool ทำงาน</>,
        ]}
      />
      <Sources
        id="25-030"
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
