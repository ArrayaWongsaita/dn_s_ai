import { A, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { CaseRow, Loop, Sheet, Sign } from '../visuals/part-66';
import { listings, meta, outputs, topics } from './part-66.data';

const HARNESS = 'eval harness: ชุดตรวจที่รันซ้ำได้';
const CASE = 'case: หนึ่งแถวของใบตรวจ';
const RUNNER = 'runner: วิ่งทุก case แล้วสรุป';
const EXIT = 'exit code: ป้ายผลที่เครื่องอ่าน';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part66() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="66-001"
        section="Opening"
        title={<>eval harness: ชุดตรวจที่รันซ้ำได้</>}
        body={<>จบ Part นี้ คุณเขียนชุดตรวจของโค้ดตัวเองได้ รันซ้ำทุกครั้งที่แก้ และรู้ทันทีว่าแถวไหนพัง</>}
      />
      <Explain
        id="66-002"
        section="Opening"
        title={<>วันนี้เราตรวจด้วยมือ ทีละครั้ง</>}
        body={<>แก้ calculate หรือ schema แล้วเราต้องจำเองว่าจะลองอะไรซ้ำ ลืมข้อไหนก็ไม่รู้ว่ามันพัง</>}
        visual={<Sheet step="forgot" />}
      />

      {/* ---------------- Topic 1: the harness ---------------- */}
      <Topic id="66-003" section={HARNESS} topic="harness" title={<>eval harness: ชุดตรวจที่รันซ้ำได้</>} body={<>ใบตรวจที่เขียนเป็นโค้ด แล้วให้เครื่องรันทุกครั้ง</>} visual={<Sheet step="named" />} />
      <Code
        id="66-004"
        section={HARNESS}
        phase="know"
        title={<>ชุดตรวจหยิบของเดิมมาใช้</>}
        body={<><C>assert</C> มาจาก <C>node:assert/strict</C> ที่มาพร้อม Node; อีกสองบรรทัดคือ <C>calculate</C> กับ <C>expenseInputSchema</C> ที่เราเขียนไว้แล้ว</>}
        snippet="lesson"
        lines={[[1, 3]]}
      />
      <Explain
        id="66-005"
        section={HARNESS}
        phase="know"
        title={<>5 แถว ตรวจ 2 เรื่อง</>}
        body={<><C>calculate</C> 3 แถว: บวก หาร หารด้วย 0; <C>expenseInputSchema</C> 2 แถว: ปฏิเสธยอดลบ รับยอด 120 — ไม่มีการเรียกโมเดล</>}
        visual={<Sheet step="grouped" />}
      />
      <Output
        id="66-006"
        section={HARNESS}
        phase="example"
        title={<>รันจริง: ผ่านทั้ง 5</>}
        body={<>ไม่มีคำตอบจากโมเดล ไม่มีเน็ต — รันกี่ครั้งผลก็เท่าเดิม</>}
        notice={<>exit=0 ไม่ได้พิมพ์โดยโปรแกรม — เครื่องที่รันคำสั่งเป็นคนเติม</>}
        snippet="lesson"
      />

      {/* ---------------- Topic 2: case ---------------- */}
      <Topic id="66-007" section={CASE} topic="case" title={<>case: หนึ่งแถวของใบตรวจ</>} body={<>ชื่อ + วิธีตรวจ ของแถวเดียว</>} visual={<CaseRow />} />
      <Code
        id="66-008"
        section={CASE}
        phase="know"
        title={<>หนึ่ง case มีสองช่อง</>}
        body={<><C>name</C> เป็นข้อความ, <C>run</C> เป็นฟังก์ชันไม่รับ argument — เรียกเมื่อไรก็ตรวจเรื่องเดิม</>}
        snippet="lesson"
        lines={[[15, 18]]}
      />
      <Explain
        id="66-009"
        section={CASE}
        phase="parts"
        title={<>ช่อง name ไปอยู่ในบรรทัดผล</>}
        body={<>ตั้งชื่อให้อ่านแล้วรู้ว่าตรวจอะไร เช่น 2 + 3 = 5; ชื่อนี้พิมพ์ออกมาข้าง PASS หรือ FAIL</>}
        visual={<CaseRow lit="name" />}
      />
      <Explain
        id="66-010"
        section={CASE}
        phase="parts"
        title={<>ช่อง run คือโค้ดที่ตรวจ</>}
        body={<>ข้างในเรียก <C>calculate</C> จริง แล้วให้ <C>assert</C> ตัดสิน; ไม่ต้องคืนค่า — ผ่านคือไม่ throw</>}
        visual={<CaseRow lit="run" />}
      />
      <Code
        id="66-011"
        section={CASE}
        phase="parts"
        title={<>assert ตัดสินว่าตรงหรือไม่</>}
        body={<>ตรงแล้วเงียบ ไม่ตรงแล้ว throw <C>AssertionError</C> ที่บอกทั้งสองค่า; เทียบแบบเข้ม 1 กับ '1' จึงไม่ผ่าน</>}
        snippet="lesson"
        lines={[[25, 25]]}
      />
      <Output
        id="66-012"
        section={CASE}
        phase="parts"
        title={<>object ต้องใช้ deepEqual</>}
        body={<><C>equal</C> ถามว่าเป็นก้อนเดียวกันไหม; <C>deepEqual</C> ถามว่าข้างในเท่ากันทุกช่องไหม</>}
        notice={PROBE}
        snippet="objectEqual"
      />
      <Code
        id="66-013"
        section={CASE}
        phase="example"
        title={<>case แรกเขียนจริงแบบนี้</>}
        body={<>calculate คืนสองแบบ: ถูกคืน <C>{'{ result }'}</C>, หารด้วย 0 คืน <C>{'{ error }'}</C> — จึงเช็ก <C>'result' in result</C> ก่อนอ่านค่า</>}
        snippet="lesson"
        lines={[[20, 27]]}
        highlight={[[24, 24]]}
      />

      {/* ---------------- Topic 3: runner ---------------- */}
      <Topic id="66-014" section={RUNNER} topic="runner" title={<>runner: วิ่งทุก case แล้วสรุป</>} body={<>ลูปเดียวที่พาเดินทุกแถว</>} visual={<Loop step="plain" />} />
      <Explain
        id="66-015"
        section={RUNNER}
        phase="know"
        title={<>ลูปเดียวเดินทุกแถว</>}
        body={<><C>for...of</C> หยิบ case ทีละใบ เรียก <C>run()</C> แล้วพิมพ์ PASS — ไม่ต้องเขียนห้าครั้ง</>}
        visual={<Loop step="walk" />}
      />
      <Code
        id="66-016"
        section={RUNNER}
        phase="parts"
        title={<>try เปิดก่อน run() แล้วนับ</>}
        body={<>ผ่านแล้ว <C>passed += 1</C> และพิมพ์ PASS; <C>try</C> ต้องครอบ <C>run()</C> เพื่อให้ catch ข้างล่างจับ error ของใบนี้</>}
        snippet="lesson"
        lines={[[67, 71]]}
      />
      <Code
        id="66-017"
        section={RUNNER}
        phase="parts"
        title={<>catch เก็บ error ของใบนั้นไว้</>}
        body={<>พิมพ์ FAIL กับข้อความของ error แล้วลูปไปใบถัดไป — error จึงไม่ทะลุออกนอกลูป</>}
        snippet="lesson"
        lines={[[72, 74]]}
      />
      <Code
        id="66-018"
        section={RUNNER}
        phase="parts"
        title={<>เริ่มนับก่อนลูป แล้วสรุปท้ายไฟล์</>}
        body={<><C>let passed = 0</C> เริ่มก่อนลูป; บรรทัดสุดท้ายพิมพ์ <C>passed/cases.length</C> — เช่น 4/5 passed</>}
        snippet="lesson"
        lines={[[65, 65], [79, 79]]}
      />
      <Output
        id="66-019"
        section={RUNNER}
        phase="example"
        title={<>รันจริง: 4/5 แล้วไปต่อ</>}
        body={<>case แรกพัง แต่ case 2–5 ยังถูกตรวจ — เพราะ catch อยู่ในลูป</>}
        notice={<>ผลจริงจากโค้ดทดลอง — เปลี่ยนค่าที่คาดใน case แรก</>}
        snippet="exitOne"
      />
      <Error
        id="66-020"
        section={RUNNER}
        phase="watchout"
        title={<>ไม่มี try/catch: ลูปตายที่ใบแรก</>}
        symptom={<>ไม่มี PASS/FAIL ต่อจากใบแรก และไม่มีบรรทัดสรุป</>}
        cause={<>AssertionError หลุดออกจากลูป</>}
        fix={<>ครอบ <C>run()</C> ด้วย <C>try/catch</C> ต่อ case</>}
        visual={<Loop step="stopped" />}
      />
      <Output
        id="66-021"
        section={RUNNER}
        phase="watchout"
        title={<>ผลจริง: stack จบที่ AssertionError</>}
        body={<>เอา try/catch ออกแล้ว ไม่มีบรรทัด 4/5 — โปรแกรมหยุดที่ error ตัวแรก</>}
        notice={<>ผลจริงจากโค้ดทดลอง — ตัด stack ด้วย …</>}
        snippet="noCatch"
      />

      {/* ---------------- Topic 4: exit code ---------------- */}
      <Topic id="66-022" section={EXIT} topic="exit" title={<>exit code: ป้ายผลที่เครื่องอ่าน</>} body={<>ข้อความให้คน ป้ายให้ shell</>} visual={<Sign step="text" />} />
      <Explain
        id="66-023"
        section={EXIT}
        phase="know"
        title={<>PASS/FAIL กับ exit code คนละคนอ่าน</>}
        body={<>ข้อความบนจอให้เราอ่าน; exit code เป็นเลขที่ shell อ่าน — shell คือโปรแกรมที่รันคำสั่งใน terminal</>}
        visual={<Sign step="one" />}
      />
      <Code
        id="66-024"
        section={EXIT}
        phase="parts"
        title={<>ตั้ง process.exitCode = 1 ใน catch</>}
        body={<><C>process</C> คือโปรแกรมที่กำลังรัน, <C>exitCode</C> คือช่องเก็บผลของมัน — ไม่ตั้งเลยก็จบด้วย 0</>}
        snippet="lesson"
        lines={[[73, 76]]}
        highlight={[[75, 75]]}
      />
      <Explain
        id="66-025"
        section={EXIT}
        phase="parts"
        title={<>ทำไมไม่ใช้ process.exit(1)</>}
        body={<><C>process.exit</C> จบทันที ข้อความที่ยังพิมพ์ไม่หมดอาจหายไป — ตั้ง <C>exitCode</C> แล้วให้โปรแกรมจบเอง</>}
        visual={<Sign step="cut" />}
      />
      <Output
        id="66-026"
        section={EXIT}
        phase="example"
        title={<>ลืมตั้ง: ผลเหมือนเดิม แต่ป้ายเป็น 0</>}
        body={<>ผลของรอบเดียวกัน ต่างกันแค่บรรทัดสุดท้าย — exit=0</>}
        notice={<>ผลจริงจากโค้ดทดลอง — ตัดตรง …</>}
        snippet="exitZeroShort"
      />
      <Error
        id="66-027"
        section={EXIT}
        phase="watchout"
        title={<>ลืมตั้ง exitCode: FAIL แต่ได้ 0</>}
        symptom={<>จอขึ้น FAIL และ 4/5 passed แต่ shell ได้ 0</>}
        cause={<>catch ไม่ได้แตะ <C>process.exitCode</C></>}
        fix={<>ตั้ง <C>process.exitCode = 1</C> ใน catch</>}
        visual={<Sign step="green" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="66-028"
        section="Closing"
        title={<>assert ตรวจได้แค่คำตอบที่รู้ล่วงหน้า</>}
        left={<>คำตอบตายตัว: <C>equal</C> / <C>deepEqual</C></>}
        right={<>คำตอบปลายเปิด: ให้โมเดลตรวจ (Part 67)</>}
        takeaway={<>Part นี้ตรวจเฉพาะเรื่องที่รู้คำตอบอยู่แล้ว</>}
      />
      <Summary
        id="66-029"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน eval harness เอง</>,
          <>case = <C>name</C> + <C>run</C> + <C>assert</C></>,
          <><C>equal</C> / <C>deepEqual</C> ตามชนิดค่า</>,
          <><C>try/catch</C> ต่อ case, <C>exitCode = 1</C></>,
          <>ต่อไป Part 67: โมเดลตรวจคำตอบ</>,
        ]}
      />
      <Sources
        id="66-030"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://nodejs.org/api/assert.html">Node.js docs: Assert — strict mode, equal, deepEqual, AssertionError (nodejs.org)</A>,
          <A href="https://nodejs.org/api/process.html#processexitcode-1">Node.js docs: Process — process.exitCode and process.exit (nodejs.org)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch">MDN Web Docs: try...catch (developer.mozilla.org)</A>,
          <A href="https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing">TypeScript Handbook: Narrowing — the in operator (typescriptlang.org)</A>,
        ]}
      />
    </Deck>
  );
}
