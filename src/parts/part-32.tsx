import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { ResumeDesk, SlipOrder, TurnLoop } from '../visuals/part-32';
import { listings, meta, outputs, topics } from './part-32.data';

const TURN = 'หนึ่งเทิร์นที่หยุดกลางทาง';
const DECISIONS = 'decisions ต้องตรงใบ';
const LOOP = 'วนจนจบ';

export default function Part32() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="32-001"
        section="Opening"
        title={<>ถาม y/n ก่อนลบ แล้วไปต่อ</>}
        body={<>จบ Part นี้ CLI ถามทุกครั้งก่อนลบ อ่านคำตอบทีละใบเบิก และพา agent ไปจนจบเทิร์น</>}
      />
      <Explain
        id="32-002"
        section="Opening"
        title={<>Part 31: approve เขียนไว้ในโค้ด</>}
        body={<>resume ด้วย approve ที่พิมพ์ไว้ล่วงหน้า ไม่เคยรอใครตอบ — CLI จริงต้องรอคนพิมพ์</>}
        visual={<ResumeDesk step="scripted" />}
      />

      {/* ---------------- Topic 1: the turn pauses ---------------- */}
      <Topic id="32-003" section={TURN} topic="turn" title={<>หนึ่งเทิร์นที่หยุดกลางทาง</>} body={<>invoke อาจหยุดก่อนได้คำตอบ</>} visual={<ResumeDesk step="turn" />} />
      <Explain
        id="32-004"
        section={TURN}
        phase="know"
        title={<>ผลของ invoke คือ state ที่หยุดรอ</>}
        body={<>ยังไม่มีข้อความตอบ: ผลมี <C>__interrupt__</C> และในนั้นมีใบเบิกที่รอ (<C>actionRequests</C>) — สมุดยังไม่เปลี่ยน</>}
        visual={<ResumeDesk step="paused" />}
      />
      <Code
        id="32-005"
        section={TURN}
        phase="know"
        title={<>เทิร์นคือฟังก์ชัน runTurn</>}
        body={<>พิมพ์หนึ่งครั้ง เรียก <C>runTurn</C> ครั้งเดียว; ข้างในยื่น <C>HumanMessage</C> ให้ <C>agent.invoke</C> ที่ <C>config</C> เดิม</>}
        snippet="lesson"
        lines={[[54, 58]]}
      />
      <Code
        id="32-006"
        section={TURN}
        phase="parts"
        title={<>อ่านใบเบิกทีละใบแล้วถาม</>}
        body={<>วน <C>actionRequests</C> พิมพ์ใบให้เห็น แล้วรอคำตอบด้วย <C>rl.question</C>; <C>trim().toLowerCase()</C> ทำให้ &quot;Y&quot; เป็น y</>}
        snippet="lesson"
        lines={[[67, 74]]}
        highlight={[[72, 72]]}
      />
      <Output
        id="32-007"
        section={TURN}
        phase="example"
        title={<>ผลจริง: ถามก่อนลบ</>}
        body={<>สั่งลบ id 9 แล้ว CLI พิมพ์ใบเบิกให้ดูก่อนถาม — ยังไม่มีอะไรถูกลบ</>}
        notice={<>ผลจริง lesson 36 · ตัดบรรทัดหัวข้อและคำตอบ y ออก (…)</>}
        snippet="paused"
      />
      <Error
        id="32-008"
        section={TURN}
        phase="watchout"
        title={<>พิมพ์ AI ก่อนตอบครบ: ว่าง</>}
        symptom={<>ได้ <C>AI:</C> ว่าง</>}
        cause={<>ข้อความสุดท้ายยังเป็น <C>AIMessage</C> ที่ขอ tool — <C>text</C> ว่าง</>}
        fix={<>พิมพ์ AI หลังตอบครบทุกใบ</>}
        visual={<ResumeDesk step="early" />}
      />
      <Output
        id="32-009"
        section={TURN}
        phase="watchout"
        title={<>ผลจริง: ก่อน resume AI ยังว่าง</>}
        body={<>ผลบอกว่ามีใบรอ 1 ใบ; พอตอบครบและ resume แล้ว AI จึงมีข้อความ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบรรทัดท้าย (…)</>}
        snippet="blankAI"
      />

      {/* ---------------- Topic 2: decisions ---------------- */}
      <Topic
        id="32-010"
        section={DECISIONS}
        topic="decisions"
        title={<>decisions ต้องตรงใบ</>}
        body={<>ตอบใบไหน ไปใบนั้น</>}
        visual={<SlipOrder step="pair" />}
      />
      <Explain
        id="32-011"
        section={DECISIONS}
        phase="know"
        title={<>เทิร์นเดียวขอลบสองรายการได้</>}
        body={<>โมเดลเขียนได้สองใบในเทิร์นเดียว: <C>actionRequests</C> มีสองใบ <C>decisions</C> จึงต้องมีสองใบ เรียงตามลำดับ</>}
        visual={<SlipOrder step="pair" highlight="slips" />}
      />
      <Explain
        id="32-012"
        section={DECISIONS}
        phase="parts"
        title={<>approve รันตามใบ reject ไม่รัน</>}
        body={<><C>approve</C> ให้ agent รัน tool ตาม args บนใบ; <C>reject</C> ไม่รัน แล้วส่ง <C>message</C> กลับให้โมเดลรู้เหตุผล</>}
        visual={<SlipOrder step="answers" />}
      />
      <Code
        id="32-013"
        section={DECISIONS}
        phase="parts"
        title={<>แต่ละใบกลายเป็นหนึ่ง decision</>}
        body={<>ตอบ y → <C>approve</C>, นอกนั้น <C>reject</C> + <C>message</C>; push ทุกใบแล้วส่งกลับด้วย <C>{'Command({ resume })'}</C></>}
        snippet="lesson"
        lines={[[76, 80], [84, 87]]}
        highlight={[[77, 77]]}
      />
      <Output
        id="32-014"
        section={DECISIONS}
        phase="example"
        title={<>ผลจริง: n ใบแรก y ใบที่สอง</>}
        body={<>ถาม id 22 ตอบ n แล้วถาม id 21 ตอบ y — ลบใบที่สอง ใบแรกยังอยู่</>}
        notice={<>ผลจริง lesson 36 · ตัดหัวข้อ CLI กับบางบรรทัด (…)</>}
        snippet="twoSlips"
      />
      <Error
        id="32-015"
        section={DECISIONS}
        phase="watchout"
        title={<>ตอบ n แต่โค้ดอนุมัติ</>}
        symptom={<>แถว id 13 หายจากสมุด</>}
        cause={<><C>answer ? …</C> — สตริง <C>&quot;n&quot;</C> เป็นค่าจริง จึงเข้า branch approve</>}
        fix={<>เทียบตรง ๆ ด้วย <C>answer === &quot;y&quot;</C></>}
      />
      <Output
        id="32-016"
        section={DECISIONS}
        phase="watchout"
        title={<>ผลจริง: ตอบ n แล้ว rows left 0</>}
        body={<>โมเดลรายงานว่าลบสำเร็จ และ <C>rows left</C> เป็น 0 — แถวหายไปแล้ว</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดคำอธิบายต่อท้าย (…)</>}
        snippet="truthy"
      />
      <Error
        id="32-017"
        section={DECISIONS}
        phase="watchout"
        title={<>ข้ามใบที่ตอบ n: decisions ไม่ครบ</>}
        symptom={<><C>decisions: 1</C> แต่มี 2 ใบ</>}
        cause={<>push เฉพาะใบที่ตอบ y คำตอบจึงขาดไปหนึ่งใบ</>}
        fix={<>push ทุกใบ; ใบที่ n ใส่ <C>reject</C> + <C>message</C></>}
        visual={<SlipOrder step="mismatch" />}
      />
      <Output
        id="32-018"
        section={DECISIONS}
        phase="watchout"
        title={<>ผลจริง: หนึ่งคำตอบ สองใบ</>}
        body={<>LangChain เทียบจำนวน <C>decisions</C> กับใบที่ค้าง แล้วโยน error ตอน resume</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="missingDecision"
      />

      {/* ---------------- Topic 3: the loop ---------------- */}
      <Topic id="32-019" section={LOOP} topic="loop" title={<>วนจนจบ</>} body={<>ตอบครั้งเดียวอาจไม่พอ</>} visual={<TurnLoop step="loop" />} />
      <Explain
        id="32-020"
        section={LOOP}
        phase="know"
        title={<>หลัง resume โมเดลขอใบใหม่ได้</>}
        body={<>โมเดลเห็นคำตอบแล้วอาจขอลบอีกรายการในเทิร์นเดิม: <C>__interrupt__</C> กลับมาอีกพร้อมใบใหม่</>}
        visual={<TurnLoop step="again" />}
      />
      <Code
        id="32-021"
        section={LOOP}
        phase="parts"
        title={<>while ตรวจ __interrupt__ ทุกรอบ</>}
        body={<>ตอบรอบแรกแล้วต้องกลับไปเช็กอีก; <C>if</C> ครั้งเดียวจะหยุดทั้งที่ยังมีใบรอ</>}
        snippet="lesson"
        lines={[[60, 60], [84, 88]]}
        highlight={[[60, 60]]}
      />
      <Code
        id="32-022"
        section={LOOP}
        phase="parts"
        title={<>จบแล้วจึงพิมพ์ AI</>}
        body={<><C>console.log</C> อยู่นอกลูป; <C>result.messages.at(-1)?.text</C> จึงเป็นคำตอบสุดท้ายของเทิร์น</>}
        snippet="lesson"
        lines={[[84, 91]]}
        highlight={[[90, 90]]}
      />
      <Output
        id="32-023"
        section={LOOP}
        phase="example"
        title={<>ผลจริง: เทิร์นเดียวถามสองรอบ</>}
        body={<>ตอบ n ให้ id 24 แล้วโมเดลขอ id 23 แทน; อนุมัติรอบสองจึงได้คำตอบ</>}
        notice={<>ผลจริง lesson 36 · ตัดหัวข้อ CLI กับบางบรรทัด (…)</>}
        snippet="loop"
      />
      <Error
        id="32-024"
        section={LOOP}
        phase="watchout"
        title={<>ใช้ if แทน while: ใบที่สองค้าง</>}
        symptom={<>ได้ <C>AI:</C> ว่าง และ <C>interrupts left: 1</C></>}
        cause={<>ตอบรอบแรกแล้วเลิก ไม่กลับไปถามรอบสอง</>}
        fix={<>ใช้ <C>while</C> ตรวจ <C>__interrupt__</C> จนกว่าจะว่าง</>}
        visual={<TurnLoop step="if" />}
      />
      <Output
        id="32-025"
        section={LOOP}
        phase="watchout"
        title={<>ผลจริง: ใบที่สองยังรอ</>}
        body={<>ตอบใบแรกไปแล้ว แต่ id 20 ยังค้างและไม่มีใครตอบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="singleIf"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="32-026"
        section="Closing"
        title={<>พยักหน้าครั้งเดียว หรือถามจนครบ</>}
        left={<><B>ร้านจริง</B>: ผู้จัดการพยักหน้าแล้วจบ</>}
        right={<><B>CLI</B>: ถามทุกใบแล้วส่ง <C>Command</C> กลับ thread เดิม</>}
        takeaway={<>โค้ดต้องวนจนไม่มีใบค้าง</>}
      />
      <Summary
        id="32-027"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ถาม y/n และอ่านใบจาก <C>actionRequests</C></>,
          <>ทำ <C>decisions</C> ให้ครบใบ approve / reject</>,
          <><C>while</C> + <C>Command</C> จนจบเทิร์น</>,
          <>ต่อไป Part 33: ใบสรุปยอด</>,
        ]}
      />
      <Sources
        id="32-028"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain docs: Human-in-the-loop (batched decisions, approve/reject) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/concepts/human-in-the-loop">LangChain docs: Human-in-the-loop overview (one decision per action request) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph docs: Interrupts (Command resume, same thread) (docs.langchain.com)</A>,
          <A href="https://nodejs.org/api/readline.html">Node.js docs: Readline (rl.question, rl.close) (nodejs.org)</A>,
        ]}
      />
    </Deck>
  );
}
