import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { PiiLimit, PiiPass, ScanDesk, Stack, StampDesk } from '../visuals/part-68';
import { listings, meta, outputs, topics } from './part-68.data';

const PII = 'PII: ข้อมูลที่ต้องปิดก่อนถึงครัว';
const MIDDLE = 'piiMiddleware: ด่านหน้าครัว';
const STRAT = 'strategy: จะทับด้วยอะไร';
const DETECT = 'detector: หาอะไรได้บ้าง';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE_NOTICE = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part68() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="68-001"
        section="Opening"
        title={<>Guardrails: ซ่อนข้อมูลส่วนตัวก่อนถึงโมเดล</>}
        body={<>จบ Part นี้ คุณใส่ด่าน (guardrail) ปิดอีเมล/เบอร์โทรก่อนถึงโมเดล และเลือกได้ว่าด่านจะทำอะไรกับข้อมูล</>}
      />
      <Explain
        id="68-002"
        section="Opening"
        title={<>ทุกใบสั่งที่ส่งไป ครัวอ่านหมด</>}
        body={<>agent ส่งข้อความทั้งกองไปโมเดลทุกครั้ง (Part 15) — อีเมล เบอร์โทร เลขบัตร จึงออกจากร้านไปด้วยถ้าเราไม่คัด</>}
        visual={<PiiPass step="leak" />}
      />

      {/* ---------------- Topic 1: PII ---------------- */}
      <Topic id="68-003" section={PII} topic="pii" title={<>PII: ข้อมูลที่ต้องปิดก่อนถึงครัว</>} body={<>ข้อมูลลูกค้าที่ไม่จำเป็นกับงาน</>} visual={<PiiPass step="leak" />} />
      <Explain
        id="68-004"
        section={PII}
        phase="know"
        title={<>PII คือข้อมูลที่บอกได้ว่าเป็นใคร</>}
        body={<>อีเมล เบอร์โทร เลขบัตร ที่อยู่ IP — ใช้ระบุหรือติดต่อคนคนหนึ่งได้; งานไม่ต้องใช้ ก็ไม่ต้องส่ง</>}
        visual={<PiiPass step="leak" highlight="fields" />}
      />
      <Explain
        id="68-005"
        section={PII}
        phase="know"
        title={<>รั่วได้สามทาง</>}
        body={<>ขาเข้า: ข้อความเรา · ขาออก: คำตอบโมเดล · ใบส่งของ: ผลจาก tool — ด่านต้องถูกบอกว่าจะตรวจทางไหน</>}
        visual={<PiiPass step="leak" highlight="paths" />}
      />
      <Explain
        id="68-006"
        section={PII}
        phase="watchout"
        title={<>ต่อไป: คิดว่าปลอดภัยแล้ว</>}
        body={<>หนึ่งความเข้าใจผิด: ปิดตอนคำตอบกลับมา แล้วคิดว่าข้อมูลไม่เคยออกไป</>}
        visual={<Flow steps={WATCH} />}
      />
      <Explain
        id="68-007"
        section={PII}
        phase="watchout"
        title={<>ระวัง: ปิดขาออกอย่างเดียวไม่พอ</>}
        body={<>ถ้าปิดแค่ขาออก ค่าจริงออกจากร้านไปตั้งแต่ request แรก — ต้องปิดที่ขาเข้า</>}
        visual={<PiiPass step="gate" danger="input" />}
      />

      {/* ---------------- Topic 2: piiMiddleware ---------------- */}
      <Topic id="68-008" section={MIDDLE} topic="middleware" title={<>piiMiddleware: ด่านหน้าครัว</>} body={<>ด่านที่ LangChain ให้มา</>} visual={<PiiPass step="gate" />} />
      <Explain
        id="68-009"
        section={MIDDLE}
        phase="know"
        title={<>ด่านที่แก้ข้อความในมือเรา</>}
        body={<>piiMiddleware ตรวจข้อความก่อนสร้าง request และแก้ข้อความใน state — ผู้ให้บริการไม่เคยเห็นค่าจริง</>}
        visual={<PiiPass step="gate" highlight="gate" />}
      />
      <Code
        id="68-010"
        section={MIDDLE}
        phase="know"
        title={<>ห้าบรรทัดที่เปิดด่าน</>}
        body={<>ชนิดข้อมูล, วิธีทับ, และสองสวิตช์ว่าตรวจขาเข้า/ขาออก</>}
        snippet="lesson"
        lines={[[15, 19]]}
      />
      <Output
        id="68-011"
        section={MIDDLE}
        phase="know"
        title={<>ผลจริง: โมเดลเห็น [REDACTED_EMAIL]</>}
        body={<>โมเดลยืนยันว่าอีเมลที่เห็นคือ [REDACTED_EMAIL] — ค่าจริงไม่เคยถึงครัว</>}
        snippet="lesson"
      />
      <Explain
        id="68-012"
        section={MIDDLE}
        phase="parts"
        title={<>ต่อไป: 3 สวิตช์บอกว่าตรวจตรงไหน</>}
        body={<>middleware = ด่านใน createAgent (Part 23/27); 3 สวิตช์บอกว่าตรวจขาเข้า/ออก/tool</>}
        visual={<Stack steps={['1 applyToInput', '2 applyToOutput', '3 applyToToolResults']} />}
      />
      <Explain
        id="68-013"
        section={MIDDLE}
        phase="parts"
        title={<>สวิตช์ 1: applyToInput เปิดอยู่แล้ว</>}
        body={<>ค่าเริ่มต้น true; สแกน HumanMessage ใบสุดท้ายก่อนเรียกโมเดล</>}
        visual={<PiiPass step="input" highlight="input" />}
      />
      <Explain
        id="68-014"
        section={MIDDLE}
        phase="parts"
        title={<>สวิตช์ 2: applyToOutput ปิดโดยค่าเริ่มต้น</>}
        body={<>ต้องเปิดเอง; สแกน AIMessage ใบสุดท้ายหลังโมเดลตอบ</>}
        visual={<PiiPass step="output" highlight="output" />}
      />
      <Explain
        id="68-015"
        section={MIDDLE}
        phase="parts"
        title={<>สวิตช์ 3: applyToToolResults ปิดโดยค่าเริ่มต้น</>}
        body={<>สแกน ToolMessage หลัง AI ใบสุดท้าย — ผลจากฐานข้อมูลมักมีอีเมล/ที่อยู่</>}
        visual={<PiiPass step="tool" highlight="tool" />}
      />
      <Code
        id="68-016"
        section={MIDDLE}
        phase="example"
        title={<>ประกอบเข้า agent</>}
        body={<>ใส่ middleware ใน createAgent แล้ว invoke ตามปกติ</>}
        snippet="lesson"
        lines={[[21, 26], [28, 29]]}
        highlight={[[25, 25]]}
      />
      <Error
        id="68-017"
        section={MIDDLE}
        phase="watchout"
        title={<>ไม่เปิด applyToOutput: อีเมลกลับมา</>}
        symptom={<>คำตอบมีอีเมลจริง</>}
        cause={<>ค่าเริ่มต้น false</>}
        fix={<>ใส่ <C>applyToOutput: true</C> · ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        blocks={[outputs.outputOff]}
        visual={<PiiPass step="output" danger="output" />}
      />

      {/* ---------------- Topic 3: strategy ---------------- */}
      <Topic id="68-018" section={STRAT} topic="strategy" title={<>strategy: จะทับด้วยอะไร</>} body={<>อีเมลเดียว สี่วิธี</>} visual={<StampDesk step="redact" />} />
      <Explain
        id="68-019"
        section={STRAT}
        phase="know"
        title={<>ตราประทับสี่แบบ</>}
        body={<>redact (ค่าเริ่มต้น), mask, hash, block — เลือกตามว่าปลายทางต้องอ่านค่าจริงได้แค่ไหน</>}
        visual={<StampDesk step="redact" all />}
      />
      <Explain
        id="68-020"
        section={STRAT}
        phase="parts"
        title={<>ต่อไป: 4 ตราของ strategy</>}
        body={<>อ่านทีละดวง: ทับทั้งค่า, เก็บบางส่วน, ให้รหัสเดิม, หรือไม่รับเลย</>}
        visual={<Stack steps={['1 redact', '2 mask', '3 hash', '4 block']} />}
      />
      <Explain
        id="68-021"
        section={STRAT}
        phase="parts"
        title={<>redact: ทับทั้งค่า</>}
        body={<><C>[REDACTED_EMAIL]</C> — รู้ว่ามีค่า แต่ไม่รู้ค่า; ค่าเริ่มต้น</>}
        visual={<StampDesk step="redact" />}
      />
      <Explain
        id="68-022"
        section={STRAT}
        phase="parts"
        title={<>mask: เก็บบางส่วน</>}
        body={<><C>s***@example.com</C> — โดเมนยังอยู่; เหมาะกับ UI ที่คนต้องจำลูกค้าได้</>}
        visual={<StampDesk step="mask" />}
      />
      <Explain
        id="68-023"
        section={STRAT}
        phase="parts"
        title={<>hash: รหัสลูกค้าประจำตัว</>}
        body={<><C>{'<email_hash:39bc8cc0>'}</C> — อีเมลเดิมได้รหัสเดิม; เหมาะกับ analytics/debug</>}
        visual={<StampDesk step="hash" />}
      />
      <Explain
        id="68-024"
        section={STRAT}
        phase="parts"
        title={<>block: ไม่รับใบสั่ง</>}
        body={<>โยน <C>PIIDetectionError</C> — ใช้เมื่อแอปต้องไม่รับ PII เลย</>}
        visual={<StampDesk step="block" />}
      />
      <Output
        id="68-025"
        section={STRAT}
        phase="example"
        title={<>ผลจริง: อีเมลเดียว สี่แบบ</>}
        body={<>redact / mask / hash / block จากตัวแปลงจริง</>}
        notice={<>{PROBE_NOTICE}</>}
        snippet="strategies"
      />

      {/* ---------------- Topic 4: detector ---------------- */}
      <Topic id="68-026" section={DETECT} topic="detector" title={<>detector: หาอะไรได้บ้าง</>} body={<>สิ่งที่ด่านรู้จัก และสิ่งที่ยังมองไม่เห็น</>} visual={<ScanDesk step="types" />} />
      <Explain
        id="68-027"
        section={DETECT}
        phase="know"
        title={<>ห้าชนิดที่ด่านรู้จัก</>}
        body={<>detector = ตัวบอกว่าข้อความช่วงไหนเป็น PII; ชนิดสำเร็จรูปมี email, credit_card, ip, mac_address, url</>}
        visual={<ScanDesk step="types" highlight="email" />}
      />
      <Explain
        id="68-028"
        section={DETECT}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ detector</>}
        body={<>ชนิดสำเร็จรูป, การตรวจเพิ่ม และช่องเขียน detector เอง</>}
        visual={<Stack steps={['1 5 ชนิด', '2 ตรวจเพิ่ม', '3 custom detector']} />}
      />
      <Explain
        id="68-029"
        section={DETECT}
        phase="parts"
        title={<>ตัวตรวจไม่ได้จับตามชื่อ</>}
        body={<>credit_card ตรวจ Luhn (สูตรเลขบัตร); ip ตรวจ 0–255; url ต้องมี http(s):// หรือ www. — example.com ไม่ถูกจับ</>}
        visual={<ScanDesk step="types" highlight="checks" />}
      />
      <Explain
        id="68-030"
        section={DETECT}
        phase="parts"
        title={<>ชนิดที่ด่านไม่รู้จัก: เบอร์โทรไทย</>}
        body={<><C>piiMiddleware("phone")</C> โยน Unknown PII type — detector รับ regex string, RegExp หรือฟังก์ชัน; ต้องใส่เอง</>}
        visual={<ScanDesk step="custom" />}
      />
      <Code
        id="68-031"
        section={DETECT}
        phase="parts"
        title={<>เขียน detector เอง</>}
        body={<>regex <C>0[0-9]{'{9}'}</C> สำหรับเบอร์มือถือไทย; placeholder ใช้ชื่อชนิดที่เราตั้ง</>}
        snippet="phoneProbe"
        lines={[[16, 21]]}
      />
      <Output
        id="68-032"
        section={DETECT}
        phase="example"
        title={<>ผลจริง: ชนิดที่ไม่รู้จักพังตั้งแต่สร้าง</>}
        body={<>ใส่ detector แล้วได้ [REDACTED_PHONE]; ชื่อที่ไม่มีในรายการหยุดตั้งแต่สร้าง</>}
        notice={<>{PROBE_NOTICE}</>}
        snippet="phone"
      />
      <Explain
        id="68-033"
        section={DETECT}
        phase="watchout"
        title={<>ต่อไป: 2 เรื่องที่ detector ยังไม่เห็น</>}
        body={<>รูปร่างไม่ใช่ความหมาย และประวัติเก่าที่อยู่นอกด่าน</>}
        visual={<Flow steps={WATCH} />}
      />
      <Explain
        id="68-034"
        section={DETECT}
        phase="watchout"
        title={<>ระวัง: detector จับตามรูปร่าง</>}
        body={<>เลข 16 หลักทั่วไปไม่ถูกจับเพราะ Luhn ไม่ผ่าน; เลขที่ผ่าน Luhn อาจเป็นเลขอื่น — ทดสอบกับข้อมูลจริง</>}
        visual={<ScanDesk step="types" danger />}
      />
      <Error
        id="68-035"
        section={DETECT}
        phase="watchout"
        title={<>ด่านอ่านแค่ใบสุดท้าย</>}
        symptom={<>อีเมลเก่า/system prompt ไม่ถูกปิด</>}
        cause={<>สแกนเฉพาะใบสุดท้าย</>}
        fix={<>ปิดก่อนเก็บ history; เปิด tool results</>}
        visual={<PiiLimit />}
      />
      <Output
        id="68-036"
        section={DETECT}
        phase="watchout"
        title={<>ผลจริง: อีเมลเก่าไม่ถูกปิด</>}
        body={<>อีเมลใน HumanMessage เก่ายังไปถึงโมเดลและกลับมาในคำตอบ</>}
        notice={<>{PROBE_NOTICE}</>}
        snippet="lastMessage"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="68-037"
        section="Closing"
        title={<>ปิดต้นทาง vs ปิดปลายทาง</>}
        left={<><B>ปิดขาเข้า</B>: ครัวไม่เคยเห็นค่า</>}
        right={<><B>ปิดขาออก</B>: ค่าไปถึงครัวแล้ว</>}
        takeaway={<>ปิดทั้งสองทาง; งานที่ต้องใช้ค่าจริงเก็บที่ tool/service</>}
      />
      <Summary
        id="68-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>piiMiddleware + <C>applyTo*</C></>,
          <>redact / mask / hash / block</>,
          <>detector สำหรับเบอร์โทรไทย</>,
          <>ขอบเขต: ใบสุดท้าย, system prompt</>,
          <>ต่อไป Part 69: prompt injection</>,
        ]}
      />
      <Sources
        id="68-039"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#pii-detection">LangChain docs: Prebuilt middleware — PII detection (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/piiMiddleware">LangChain API reference: piiMiddleware (reference.langchain.com)</A>,
          <A href="https://github.com/langchain-ai/langchainjs/blob/main/libs/langchain/src/agents/middleware/pii.ts">langchain source: agents/middleware/pii.ts (github.com/langchain-ai/langchainjs)</A>,
        ]}
      />
    </Deck>
  );
}
