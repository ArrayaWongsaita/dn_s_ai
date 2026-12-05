import {
  A,
  Anatomy,
  B,
  C,
  Code,
  Compare,
  Cover,
  Deck,
  Error,
  Explain,
  Output,
  Sources,
  Summary,
  Topic,
} from '../components';
import { QCBoard, Stack } from '../visuals/part-66';
import { listings, meta, outputs, topics } from './part-66.data';

const HARNESS = 'eval harness: ชุดตรวจที่รันซ้ำได้';
const CASE = 'case: หนึ่งแถวของใบตรวจ';
const RUNNER = 'runner: วิ่งทุก case แล้วสรุป';
const EXIT = 'exit code: ป้ายผลที่เครื่องอ่าน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE_NOTICE = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part66() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="66-001"
        section="Opening"
        title={<>eval harness: ชุดเทสต์ที่รันซ้ำได้</>}
        body={<>จบ Part นี้ คุณเขียนชุดตรวจของตัวเองได้ รันซ้ำทุกครั้งที่แก้โค้ด และรู้ทันทีว่าอะไรพัง</>}
      />
      <Explain
        id="66-002"
        section="Opening"
        title={<>วันนี้เราตรวจด้วยมือ ทีละครั้ง</>}
        body={<>แก้ calculate หรือ schema แล้วต้องจำเองว่าจะรันอะไรซ้ำ ลืมอย่างหนึ่ง = ของพังเงียบ ๆ</>}
        visual={<QCBoard step="manual" />}
      />

      {/* ---------------- Topic 1: eval harness ---------------- */}
      <Topic id="66-003" section={HARNESS} title={<>eval harness: ชุดตรวจที่รันซ้ำได้</>} body={<>ใบตรวจที่รันซ้ำได้ทุกครั้ง</>} visual={<QCBoard step="board" />} />
      <Explain
        id="66-004"
        section={HARNESS}
        phase="know"
        title={<>ใบตรวจที่รันซ้ำได้</>}
        body={<>eval harness = ชุดกรณีตรวจในโค้ด; แต่ละกรณีมีชื่อกับวิธีตรวจ เช่น 2+3 ต้องได้ 5 — รันซ้ำทุกครั้งที่แก้เพื่อจับ regression (ของเดิมพัง)</>}
        visual={<QCBoard step="board" highlight="rows" />}
      />
      <Explain
        id="66-005"
        section={HARNESS}
        phase="know"
        title={<>5 กรณีตรวจ 2 เรื่อง</>}
        body={<>calculate (Part 4/12) 3 กรณี: บวก หาร หารด้วย 0; expenseInputSchema.safeParse (Part 33) 2 กรณี: ปฏิเสธยอดลบ รับยอดถูก</>}
        visual={<QCBoard step="five" />}
      />
      <Output
        id="66-006"
        section={HARNESS}
        phase="example"
        title={<>รันจริง: ผ่านทั้ง 5</>}
        body={<>ไม่มีคำตอบจากโมเดล ไม่มีเน็ต — ผลเท่าเดิมทุกครั้ง</>}
        notice={<>บรรทัด exit มาจาก shell; โปรแกรมพิมพ์ถึง 5/5 passed</>}
        snippet="lesson"
      />

      {/* ---------------- Topic 2: case ---------------- */}
      <Topic id="66-007" section={CASE} title={<>case: หนึ่งแถวของใบตรวจ</>} body={<>ชื่อ + วิธีตรวจ + ค่าที่ถูก</>} visual={<QCBoard step="one" />} />
      <Explain
        id="66-008"
        section={CASE}
        phase="know"
        title={<>หนึ่ง case = ชื่อ + ฟังก์ชันตรวจ</>}
        body={<>name ไว้บอกในผล; run เก็บวิธีตรวจและไม่รับ argument — เรียกเมื่อไรก็ตรวจเรื่องเดิม</>}
        visual={<QCBoard step="one" />}
      />
      <Explain
        id="66-009"
        section={CASE}
        phase="know"
        title={<>assert คือเกณฑ์ที่ตัดสิน</>}
        body={<>assert.equal(ของจริง, ที่คาด) ผ่านแล้วเงียบ ผิดแล้ว throw AssertionError (error บอกค่าจริง/ที่คาด); runner พิมพ์ PASS เอง</>}
        visual={<QCBoard step="stamp" />}
      />
      <Explain
        id="66-010"
        section={CASE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ case</>}
        body={<>ชื่อ, วิธีตรวจ และคำสั่ง assert ที่พาค่าที่คาดมาด้วย</>}
        visual={<Stack steps={['1 name', '2 run', '3 assert + expected']} />}
      />
      <Explain
        id="66-011"
        section={CASE}
        phase="parts"
        title={<>ชิ้นที่ 1: name</>}
        body={<>ตั้งชื่อให้อ่านแล้วรู้ว่าตรวจอะไร เช่น '2 + 3 = 5' — ชื่อนี้ไปอยู่ในบรรทัด PASS/FAIL</>}
        visual={<QCBoard step="one" highlight="name" />}
      />
      <Explain
        id="66-012"
        section={CASE}
        phase="parts"
        title={<>ชิ้นที่ 2: run</>}
        body={<>ฟังก์ชันไม่มี argument ข้างในเรียก calculate หรือ safeParse จริง แล้วให้ assert ตัดสิน; ไม่ต้องคืนค่า</>}
        visual={<QCBoard step="one" highlight="run" />}
      />
      <Explain
        id="66-013"
        section={CASE}
        phase="parts"
        title={<>ชิ้นที่ 3: assert.equal + ค่าที่คาด</>}
        body={<>เทียบค่าจริงกับค่าที่คาดแบบ strict — 1 กับ '1' จึงไม่ผ่าน; safeParse ใช้ result.success</>}
        visual={<QCBoard step="stamp" highlight="equal" />}
      />
      <Output
        id="66-014"
        section={CASE}
        phase="parts"
        title={<>object ใช้ deepEqual ไม่ใช่ equal</>}
        body={<>equal เทียบว่าเป็นก้อนเดียวกัน; deepEqual เทียบทีละช่อง</>}
        notice={<>{PROBE_NOTICE}</>}
        snippet="objectEqual"
      />
      <Code
        id="66-015"
        section={CASE}
        phase="example"
        title={<>case เขียนจริงใน lesson</>}
        body={<><C>EvalCase = {'{ name, run }'}</C>; case แรก — calculate คืนสองแบบ (หาร 0 คืน error ไม่ throw) จึงเช็ก <C>'result' in result</C></>}
        snippet="lesson"
        lines={[[20, 27]]}
        highlight={[[24, 24]]}
      />

      {/* ---------------- Topic 3: runner ---------------- */}
      <Topic id="66-016" section={RUNNER} title={<>runner: วิ่งทุก case แล้วสรุป</>} body={<>ลูปเดียวที่พาเดินทุกแถว</>} visual={<QCBoard step="runner" />} />
      <Explain
        id="66-017"
        section={RUNNER}
        phase="know"
        title={<>ลูปวิ่งต่อ แม้แถวหนึ่งพัง</>}
        body={<>for...of ไล่ทุก case; run() ที่ throw ถูก catch ไว้ แถวถัดไปจึงยังได้ตรวจ</>}
        visual={<QCBoard step="fail" />}
      />
      <Explain
        id="66-018"
        section={RUNNER}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ runner</>}
        body={<>ลูป, try/catch และตัวนับ PASS/FAIL</>}
        visual={<Stack steps={['1 for...of', '2 try/catch', '3 passed + summary']} />}
      />
      <Anatomy
        id="66-019"
        section={RUNNER}
        phase="parts"
        title={<>ชิ้นที่ 1: for...of ไล่ทุก case</>}
        pieces={[
          { text: 'for (const ' },
          { text: 'testCase', n: 1 },
          { text: ' of ' },
          { text: 'cases', n: 2 },
          { text: ') {' },
        ]}
        items={[<>ตัวแปรทีละใบ</>, <>อาร์เรย์ทั้งหมด</>]}
      />
      <Code
        id="66-020"
        section={RUNNER}
        phase="parts"
        title={<>ชิ้นที่ 2: try/catch ต่อ case</>}
        body={<>ครอบ run(), การนับ และการพิมพ์ PASS — error ของแถวนี้จึงไม่หลุดออกไป</>}
        snippet="lesson"
        lines={[[68, 76]]}
        highlight={[[69, 69]]}
      />
      <Explain
        id="66-021"
        section={RUNNER}
        phase="parts"
        title={<>ชิ้นที่ 3: นับแล้วสรุป</>}
        body={<>passed += 1 หลัง run() ผ่าน; FAIL พิมพ์ชื่อกับข้อความ error; สุดท้าย passed/cases.length</>}
        visual={<QCBoard step="score" />}
      />
      <Explain
        id="66-022"
        section={RUNNER}
        phase="example"
        title={<>ต่อไป: ประกอบ runner แล้วรัน</>}
        body={<>ลูป + try/catch + ตัวนับ ต่อกันเป็นไฟล์เดียว แล้วดูผลจริง</>}
        visual={<Stack steps={['for', 'try/catch', 'PASS/FAIL', '4/5']} />}
      />
      <Code
        id="66-023"
        section={RUNNER}
        phase="example"
        title={<>runner ทั้งก้อน</>}
        body={<>อ่านบนลงล่าง; บรรทัดสรุปอยู่ถัดจากลูป</>}
        snippet="lesson"
        lines={[[65, 77]]}
      />
      <Output
        id="66-024"
        section={RUNNER}
        phase="example"
        title={<>รันจริง: 4/5 ยังไปต่อ</>}
        body={<>case แรกพัง แต่ case 2–5 ยังถูกตรวจ</>}
        notice={<>{PROBE_NOTICE} — ทดลองเปลี่ยนค่าที่คาดเป็น 6</>}
        snippet="exitOne"
      />
      <Explain
        id="66-025"
        section={RUNNER}
        phase="watchout"
        title={<>ต่อไป: จุดที่ทำให้ผลหาย</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Stack steps={WATCH} />}
      />
      <Error
        id="66-026"
        section={RUNNER}
        phase="watchout"
        title={<>ไม่มี try/catch: ลูปตายที่ case แรก</>}
        symptom={<>ไม่มี PASS/FAIL ต่อ และไม่มีสรุป</>}
        cause={<>AssertionError หลุดออกจากลูป</>}
        fix={<>ครอบ run() ด้วย try/catch ต่อ case</>}
        visual={<QCBoard step="stopped" />}
      />
      <Output
        id="66-027"
        section={RUNNER}
        phase="watchout"
        title={<>ของจริง: stack ยาวแล้วจบ</>}
        body={<>ทดลองเอา try/catch ออก: ไม่มีบรรทัด 4/5 — หยุดที่ AssertionError ตัวแรก</>}
        notice={<>{PROBE_NOTICE} — ตัด stack ด้วย …</>}
        snippet="noCatch"
      />

      {/* ---------------- Topic 4: exit code ---------------- */}
      <Topic id="66-028" section={EXIT} title={<>exit code: ป้ายผลที่เครื่องอ่าน</>} body={<>ข้อความให้คน ป้ายให้ shell</>} visual={<QCBoard step="exit" />} />
      <Explain
        id="66-029"
        section={EXIT}
        phase="know"
        title={<>PASS/FAIL กับ exit code คนละผู้ฟัง</>}
        body={<>ข้อความบนจอให้คนอ่าน; exit code เป็นตัวเลขที่ shell/CI (เครื่องรันคำสั่งอัตโนมัติ) อ่านแล้วตัดสินว่าผ่าน</>}
        visual={<QCBoard step="exit" highlight="sign" />}
      />
      <Explain
        id="66-030"
        section={EXIT}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ exit code</>}
        body={<>ช่องเก็บรหัส และทางที่ทำให้จบก่อนเวลา</>}
        visual={<Stack steps={['1 process.exitCode', '2 process.exit']} />}
      />
      <Anatomy
        id="66-031"
        section={EXIT}
        phase="parts"
        title={<>ชิ้นที่ 1: process.exitCode = 1</>}
        body={<>ตั้งใน catch เมื่อมี case fail; ค่าเริ่มต้นยังไม่ตั้ง (จบปกติ = 0)</>}
        pieces={[
          { text: 'process', n: 1 },
          { text: '.exitCode', n: 2 },
          { text: ' = 1;', n: 3 },
        ]}
        items={[<>โปรเซส</>, <>ช่องเก็บรหัส</>, <>ค่า 1 = ล้มเหลว</>]}
      />
      <Explain
        id="66-032"
        section={EXIT}
        phase="parts"
        title={<>ชิ้นที่ 2: ทำไมไม่ process.exit(1)</>}
        body={<>มันบังคับจบทันที อาจตัดข้อความสรุปที่ยังพิมพ์ไม่หมด — ตั้ง exitCode แล้วให้จบเอง</>}
        visual={<QCBoard step="exit" />}
      />
      <Compare
        id="66-033"
        section={EXIT}
        phase="example"
        title={<>ผลเดียวกัน ป้ายต่างกัน</>}
        left={<><B>มี process.exitCode = 1</B></>}
        right={<><B>ลืมตั้ง</B></>}
        leftBlocks={[outputs.exitOneShort]}
        rightBlocks={[outputs.exitZeroShort]}
        takeaway={<>{PROBE_NOTICE}; ตัด stack; shell เห็น 1 กับ 0</>}
      />
      <Error
        id="66-034"
        section={EXIT}
        phase="watchout"
        title={<>ลืมตั้ง exitCode: FAIL แต่ exit 0</>}
        symptom={<>จอขึ้น FAIL และ 4/5 แต่ shell ได้ 0</>}
        cause={<>catch ไม่ได้แตะ process.exitCode</>}
        fix={<>ตั้ง process.exitCode = 1 ใน catch</>}
        visual={<QCBoard step="green" highlight="sign" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="66-035"
        section="Closing"
        title={<>assert vs LLM ตรวจ</>}
        left={<><B>คำตอบตายตัว</B> — assert.equal / deepEqual</>}
        right={<><B>คำตอบปลายเปิด</B> — LLM ตรวจ (Part 67)</>}
        takeaway={<>Part นี้ตรวจเฉพาะคำตอบที่รู้ล่วงหน้า</>}
      />
      <Summary
        id="66-036"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน eval harness รันซ้ำได้</>,
          <>case = <C>name</C> + <C>run</C> + <C>assert</C></>,
          <><C>equal</C> / <C>deepEqual</C> ตามชนิด</>,
          <><C>try/catch</C> + <C>exitCode = 1</C></>,
          <>ต่อไป Part 67: LLM ตรวจ</>,
        ]}
      />
      <Sources
        id="66-037"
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
