import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ResumeDesk } from '../visuals/part-32';
import { listings, meta, outputs, topics } from './part-32.data';

const TURN = 'หนึ่งเทิร์นที่หยุดกลางทาง';
const DECISIONS = 'decisions ให้ตรงใบ';
const LOOP = 'วนจนจบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part32() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="32-001"
        section="Opening"
        title={<>ถาม y/n ก่อนลบ แล้วไปต่อ</>}
        body={<>จบ Part นี้ คุณทำให้ CLI ถามก่อนลบ อ่านคำตอบทีละใบ และพา agent ไปจนจบเทิร์น</>}
      />
      <Explain
        id="32-002"
        section="Opening"
        title={<>Part 31: อนุมัติแบบเขียนไว้ล่วงหน้า</>}
        body={<>เรา invoke ครั้งเดียวแล้ว resume ด้วย approve ที่ hard-code; CLI จริงต้องรออ่านคำตอบจากคน</>}
        visual={<ResumeDesk step="scripted" />}
      />
      <Explain
        id="32-003"
        section="Opening"
        title={<>วันนี้: ให้ CLI ถามกลางเทิร์น</>}
        body={<>คำถาม y/n อยู่ระหว่าง invoke กับคำตอบ; โค้ดต้องถามให้ครบก่อนพิมพ์ AI</>}
        visual={<ResumeDesk step="turn" />}
      />

      {/* ---------------- Topic 1: the turn pauses ---------------- */}
      <Topic id="32-004" section={TURN} topic="turn" title={<>หนึ่งเทิร์นที่หยุดกลางทาง</>} body={<>invoke อาจหยุดก่อนได้คำตอบ</>} visual={<ResumeDesk step="turn" />} />
      <Explain
        id="32-005"
        section={TURN}
        phase="know"
        title={<>agent หยุดรอ ไม่ได้ตอบจบ</>}
        body={<><C>agent.invoke</C> คืน state ที่มี <C>__interrupt__</C>; ยังไม่มีอะไรถูกลบ และข้อความสุดท้ายยังว่างเพราะเป็นข้อความขอ tool</>}
        visual={<ResumeDesk step="paused" />}
      />
      <Code
        id="32-006"
        section={TURN}
        phase="know"
        title={<>จุดหยุดอยู่ในผลของ invoke</>}
        body={<>เรียกด้วย <C>HumanMessage</C>; ผลที่ได้เป็น state ที่อาจหยุดพร้อม <C>__interrupt__</C> ไม่ใช่คำตอบ</>}
        snippet="lesson"
        lines={[[54, 58]]}
      />
      <Explain
        id="32-007"
        section={TURN}
        phase="know"
        title={<>Part 26: สิ่งที่ยังใช้เหมือนเดิม</>}
        body={<><C>__interrupt__</C> + <C>actionRequests</C>/<C>reviewConfigs</C> (คำตอบที่อนุญาต); <C>Command</C> กลับ thread เดิม — เหมือน Part 26</>}
        visual={<ResumeDesk step="recall" />}
      />
      <Code
        id="32-008"
        section={TURN}
        phase="parts"
        title={<>ชิ้นใหม่: ถามทีละใบด้วย rl.question</>}
        body={<><C>trim().toLowerCase()</C> ก่อนเก็บคำตอบ; คำตอบจะกลายเป็น decisions ในหัวข้อถัดไป</>}
        snippet="lesson"
        lines={[[63, 74]]}
      />
      <Output
        id="32-009"
        section={TURN}
        phase="example"
        title={<>ผลจริง: หยุดถามก่อนลบ</>}
        body={<><C>คุณ: ลบรายการ id 9</C> แล้ว CLI แสดงใบเบิกกับคำถาม; ยังไม่ตอบจึงยังไม่ลบ</>}
        notice={<>ตัดบรรทัดหัวข้อ CLI กับคำตอบ y ออก (…)</>}
        snippet="paused"
      />
      <Explain
        id="32-010"
        section={TURN}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนหยุด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="32-011"
        section={TURN}
        phase="watchout"
        title={<>พิมพ์ AI ก่อนถามให้จบ</>}
        symptom={<>ได้ <C>AI:</C> ว่างทั้งที่ยังไม่ได้ตอบ</>}
        cause={<>ข้อความสุดท้ายเป็น AIMessage ที่ขอ tool; <C>text</C> ว่าง</>}
        fix={<>พิมพ์ AI หลังตอบครบทุกใบ</>}
        visual={<ResumeDesk step="early" />}
      />
      <Output
        id="32-012"
        section={TURN}
        phase="watchout"
        title={<>ผลจริง: AI ว่างก่อน resume</>}
        body={<><C>AI (ก่อน resume):</C> ไม่มีข้อความ; พอ resume แล้วจึงมีคำตอบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดรายละเอียดคำตอบ (…)</>}
        snippet="blankAI"
      />

      {/* ---------------- Topic 2: decisions ---------------- */}
      <Topic id="32-013" section={DECISIONS} topic="decisions" title={<>decisions ให้ตรงใบ</>} body={<>ตอบใบไหน ไปใบนั้น</>} visual={<ResumeDesk step="order" />} />
      <Explain
        id="32-014"
        section={DECISIONS}
        phase="know"
        title={<>หนึ่ง interrupt มีได้หลายใบ</>}
        body={<>ถ้าโมเดลขอลบสองรายการในเทิร์นเดียว จะมีสอง <C>actionRequests</C>; decisions ต้องมีสองใบเรียงตามกัน</>}
        visual={<ResumeDesk step="order" highlight="pair" />}
      />
      <Explain
        id="32-015"
        section={DECISIONS}
        phase="know"
        title={<>Part 26: approve กับ reject</>}
        body={<>approve = พนักงาน (agent) รัน tool ตาม args เดิม; reject = ไม่รัน + message กลับ; ครัว (โมเดล) เขียนได้แค่ใบเบิก</>}
        visual={<ResumeDesk step="approveReject" />}
      />
      <Code
        id="32-016"
        section={DECISIONS}
        phase="parts"
        title={<>ชิ้นใหม่: ใส่ decision แล้ว resume</>}
        body={<><C>decisions.push</C> หนึ่งใบต่อหนึ่ง actionRequest แล้ว <C>new Command({'{ resume }'})</C> ที่ config เดิม</>}
        snippet="lesson"
        lines={[[61, 61], [76, 80], [84, 87]]}
      />
      <Output
        id="32-017"
        section={DECISIONS}
        phase="example"
        title={<>ผลจริง: ปฏิเสธใบแรก อนุมัติใบที่สอง</>}
        body={<>ถาม id 22 ตอบ n แล้วถาม id 21 ตอบ y; ใบที่ 2 ถูกลบ ใบแรกยังอยู่</>}
        notice={<>มีอีกรายการให้มีสองใบ; ตัดหัวข้อ/ท้าย (…)</>}
        snippet="twoSlips"
      />
      <Explain
        id="32-018"
        section={DECISIONS}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนตอบ</>}
        body={<>สองเรื่อง: อ่าน y/n ผิด และทำ decisions ไม่ครบ</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="32-019"
        section={DECISIONS}
        phase="watchout"
        title={<>ตอบ n แต่โค้ดกลับอนุมัติ</>}
        symptom={<>แถวยังถูกลบทั้งที่ผู้ใช้ตอบ n</>}
        cause={<><C>answer ? …</C> — สตริง <C>"n"</C> เป็นค่าจริง</>}
        fix={<>เทียบ <C>answer === "y"</C> ตรง ๆ</>}
        visual={<ResumeDesk step="truthy" />}
      />
      <Output
        id="32-020"
        section={DECISIONS}
        phase="watchout"
        title={<>ผลจริง: ตอบ n แล้ว rows left 0</>}
        body={<>โค้ดทดลองตอบ n แต่ branch truthy อนุมัติ; โมเดลรายงานว่าลบสำเร็จ (<C>rows left</C> = แถวที่เหลือ)</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="truthy"
      />
      <Error
        id="32-021"
        section={DECISIONS}
        phase="watchout"
        title={<>ข้ามใบที่ reject: decisions ไม่ครบ</>}
        symptom={<><C>decisions: 1</C> แต่มี 2 ใบ</>}
        cause={<>push เฉพาะใบที่ตอบ y; ใบที่ n ไม่มีคำตอบ</>}
        fix={<>push ทุกใบ; ใบที่ n ใส่ <C>reject + message</C></>}
        visual={<ResumeDesk step="count" />}
      />
      <Output
        id="32-022"
        section={DECISIONS}
        phase="watchout"
        title={<>ผลจริง: หนึ่งคำตอบ สองใบ</>}
        body={<>ตอบ n หนึ่งใบ y หนึ่งใบ แต่โค้ดใส่เฉพาะใบ y; resume จึงพังทันที</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัด stack trace (…)</>}
        snippet="missingDecision"
      />

      {/* ---------------- Topic 3: the loop ---------------- */}
      <Topic id="32-023" section={LOOP} topic="loop" title={<>วนจนจบ</>} body={<>ตอบครั้งเดียวอาจไม่พอ</>} visual={<ResumeDesk step="loop" />} />
      <Explain
        id="32-024"
        section={LOOP}
        phase="know"
        title={<>หลัง resume อาจมีใบใหม่</>}
        body={<>โมเดลเห็นคำตอบแล้วอาจขอลบอีกรายการในเทิร์นเดิม; <C>__interrupt__</C> จึงกลับมาอีก</>}
        visual={<ResumeDesk step="loop2" />}
      />
      <Explain
        id="32-025"
        section={LOOP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของลูป</>}
        body={<>เงื่อนไข while, การ resume ซ้ำที่โต๊ะเดิม และพิมพ์ AI ตอนจบ</>}
        visual={<Flow steps={['while', 'Command', 'print']} />}
      />
      <Code
        id="32-026"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 1: while เช็ก __interrupt__ ทุกรอบ</>}
        body={<>หลัง resume ต้องกลับไปตรวจว่ายังมีใบไหม; ใช้ <C>if</C> ครั้งเดียวจะพลาดรอบสอง</>}
        snippet="lesson"
        lines={[[60, 60], [84, 88]]}
      />
      <Explain
        id="32-027"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 2: รอบสองถามใบใหม่</>}
        body={<>ลูปเดิมอ่าน <C>actionRequests</C> ของ interrupt ใหม่แล้วถามต่อ; ไม่ต้องเรียก <C>runTurn</C> ซ้ำ</>}
        visual={<ResumeDesk step="loop2" highlight="new" />}
      />
      <Code
        id="32-028"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 3: พิมพ์ AI เมื่อไม่มีใบแล้ว</>}
        body={<><C>console.log</C> อยู่นอกลูป; <C>result.messages.at(-1)?.text</C> จึงเป็นคำตอบสุดท้าย</>}
        snippet="lesson"
        lines={[[90, 90]]}
      />
      <Output
        id="32-029"
        section={LOOP}
        phase="example"
        title={<>ผลจริง: เทิร์นเดียวถามสองรอบ</>}
        body={<>ปฏิเสธ id 24 แล้วโมเดลขอลบ id 23; อนุมัติรอบสองจึงได้คำตอบ</>}
        notice={<>ผลจริงจาก lesson — มีอีกรายการที่สร้างไว้ให้มีใบแทน; ตัดหัวข้อ/ท้าย (…)</>}
        snippet="loop"
      />
      <Explain
        id="32-030"
        section={LOOP}
        phase="watchout"
        title={<>ต่อไป: ถ้าไม่วน</>}
        body={<>อาการเดียว: AI ว่างและใบยังค้าง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="32-031"
        section={LOOP}
        phase="watchout"
        title={<>ใช้ if แทน while: รอบสองค้าง</>}
        symptom={<>ได้ <C>AI:</C> ว่าง และยังมี <C>interrupts left: 1</C></>}
        cause={<>ตอบรอบแรกแล้วเลิก ไม่กลับไปถามรอบสอง</>}
        fix={<>ใช้ <C>while</C> ตรวจ <C>__interrupt__</C> จนกว่าจะว่าง</>}
        visual={<ResumeDesk step="singleif" />}
      />
      <Output
        id="32-032"
        section={LOOP}
        phase="watchout"
        title={<>ผลจริง: ใบที่สองยังรอ</>}
        body={<>ตอบรอบแรกแล้ว <C>rows left: 2</C> (แถวที่เหลือ); ใบ id 20 ยังค้างและไม่มีคำตอบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="singleIf"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="32-033"
        section="Closing"
        title={<>เคาน์เตอร์จริง กับ CLI</>}
        left={<><B>ร้านจริง</B>: ผู้จัดการพยักหน้าแล้วจบ</>}
        right={<><B>CLI</B>: ถามที่โต๊ะ + <C>Command</C> กลับ thread เดิม</>}
        takeaway={<>ร้านจริงไม่มีลิ้นชัก/เลขโต๊ะ — โค้ดต้องมี checkpointer</>}
      />
      <Summary
        id="32-034"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>runTurn</C> หนึ่งเทิร์น</>,
          <>อ่าน <C>__interrupt__</C> / <C>actionRequests</C></>,
          <>decisions ตรงใบ + approve/reject</>,
          <><C>while</C> + <C>Command</C> thread เดิม</>,
          <>ต่อไป Part 33: รายงานสรุป</>,
        ]}
      />
      <Sources
        id="32-035"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain docs: Human-in-the-loop (batched decisions, approve/reject) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/concepts/human-in-the-loop">LangChain docs: Human-in-the-loop overview (position matching, decision count error) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph docs: Interrupts (Command resume, same thread) (docs.langchain.com)</A>,
          <A href="https://nodejs.org/api/readline.html">Node.js docs: Readline (rl.question, rl.close) (nodejs.org)</A>,
        ]}
      />
    </Deck>
  );
}
