import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { PersonTrace, PiiLimit, PiiPass, ScanDesk, StampDesk, Switches } from '../visuals/part-68';
import { listings, meta, outputs, topics } from './part-68.data';

const PII = 'PII: ข้อมูลที่ปิดก่อนถึงโมเดล';
const GATE = 'piiMiddleware: ด่านหน้าโมเดล';
const STRAT = 'strategy: จะทับด้วยอะไร';
const DETECT = 'detector: หาอะไรได้บ้าง';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part68() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="68-001"
        section="Opening"
        title={<>Guardrails: ซ่อนข้อมูลส่วนตัวก่อนถึงโมเดล</>}
        body={<>จบ Part นี้ คุณจะติดด่านที่ปิดอีเมลและเบอร์โทรก่อนถึงโมเดล และเลือกได้ว่าด่านจะทำอะไรกับค่าที่เจอ</>}
      />
      <Explain
        id="68-002"
        section="Opening"
        title={<>ทุกครั้งที่ agent ตอบ มันส่งประวัติทั้งก้อนไป</>}
        body={<>Part 15: agent ส่ง history ทั้งชุดไปโมเดลทุกเที่ยว — อีเมลที่ลูกค้าพิมพ์ไว้จึงออกจากเครื่องเราไปด้วย</>}
      />
      <Objectives
        id="68-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>ข้อมูลไหนต้องปิด รั่วไปทางไหน</>,
          <>ใส่ด่านให้ agent หนึ่งใบ</>,
          <>redact · mask · hash · block</>,
          <>เขียนตัวตรวจเบอร์โทรเอง</>,
          <>ขอบเขตที่ด่านยังปิดไม่ถึง</>,
        ]}
      />

      {/* ---------------- Topic 1: PII ---------------- */}
      <Topic
        id="68-004"
        section={PII}
        topic="pii"
        title={<>PII: ข้อมูลที่ปิดก่อนถึงโมเดล</>}
        body={<>ข้อมูลที่ชี้ตัวคนได้ และทางที่มันออกไป</>}
        visual={<PiiPass step="leak" />}
      />
      <Explain
        id="68-005"
        section={PII}
        phase="know"
        title={<>PII คือข้อมูลที่บอกได้ว่าเป็นใคร</>}
        body={<>อีเมล เบอร์โทร เลขบัตร ที่อยู่ IP — ใช้ระบุหรือติดต่อคนหนึ่งคนได้ ถ้างานไม่ต้องใช้ ก็ไม่ต้องส่ง</>}
        visual={<PersonTrace />}
      />
      <Explain
        id="68-006"
        section={PII}
        phase="know"
        title={<>ค่าจริงรั่วได้สามทาง</>}
        body={<>ขาเข้า: ข้อความผู้ใช้ · ขาออก: คำตอบโมเดล · ผลจาก tool: ข้อมูลที่ดึงมา — ด่านต้องถูกบอกว่าจะตรวจทางไหน</>}
        visual={<PiiPass step="leak" paths />}
      />
      <Explain
        id="68-007"
        section={PII}
        phase="know"
        title={<>ด่านที่ดีต้องปิดก่อนสร้าง request</>}
        body={<>ถ้าแก้ข้อความใน state ก่อนประกอบ request โมเดลจะเห็นแต่ค่าที่ถูกทับ ไม่เคยเห็นของจริง</>}
        visual={<PiiPass step="input" />}
      />
      <Error
        id="68-008"
        section={PII}
        phase="watchout"
        title={<>ปิดแค่คำตอบกลับ ไม่ช่วยอะไร</>}
        symptom={<>คำตอบสะอาด แต่ค่าจริงถึงโมเดลไปแล้ว</>}
        cause={<>ขาเข้าคือทางที่ค่าจริงออกไป ปิดขาออกไม่ย้อนเวลา</>}
        fix={<>เปิด <C>applyToInput</C> (ค่าเริ่มต้นเปิดอยู่)</>}
        visual={<PiiPass step="input" danger="input" />}
      />

      {/* ---------------- Topic 2: piiMiddleware ---------------- */}
      <Topic
        id="68-009"
        section={GATE}
        topic="middleware"
        title={<>piiMiddleware: ด่านหน้าโมเดล</>}
        body={<>ด่านที่ LangChain ให้มา ใช้ในไม่กี่บรรทัด</>}
        visual={<PiiPass step="gate" />}
      />
      <Explain
        id="68-010"
        section={GATE}
        phase="know"
        title={<>มันคือ middleware ที่แก้ messages ใน state</>}
        body={<>สร้างจากชื่อชนิดข้อมูลกับตัวเลือกไม่กี่ตัว แล้วใส่ใน <C>createAgent</C> เหมือนด่านที่เขียนเองใน Part 27</>}
      />
      <Explain
        id="68-011"
        section={GATE}
        phase="parts"
        title={<>สามสวิตช์บอกว่าจะตรวจใบไหน</>}
        body={<>applyToInput ตรวจข้อความผู้ใช้ · applyToOutput ตรวจคำตอบ · applyToToolResults ตรวจผลจาก tool</>}
        visual={<Switches />}
      />
      <Explain
        id="68-012"
        section={GATE}
        phase="parts"
        title={<><C>applyToInput</C>: เปิดอยู่แล้ว</>}
        body={<>ค่าเริ่มต้นเป็น true; ด่านสแกน HumanMessage ใบสุดท้ายก่อนส่งให้โมเดล</>}
        visual={<Switches on="input" />}
      />
      <Explain
        id="68-013"
        section={GATE}
        phase="parts"
        title={<><C>applyToOutput</C>: ปิดไว้ ต้องเปิดเอง</>}
        body={<>ค่าเริ่มต้นเป็น false; ถ้าไม่เปิด คำตอบที่โมเดลสะท้อนอีเมลกลับมาจะผ่านถึงผู้ใช้ตามเดิม</>}
        visual={<Switches on="output" />}
      />
      <Explain
        id="68-014"
        section={GATE}
        phase="parts"
        title={<><C>applyToToolResults</C>: ปิดไว้เช่นกัน</>}
        body={<>ค่าเริ่มต้นเป็น false; ผลจาก tool มักมีอีเมลหรือที่อยู่ของลูกค้าติดมาด้วย</>}
        visual={<Switches on="tool" />}
      />
      <Code
        id="68-015"
        section={GATE}
        phase="example"
        title={<>ด่านห้าบรรทัด</>}
        body={<>ชื่อชนิด, strategy, และสวิตช์สองตัว — เท่านี้ก็ได้ด่านหนึ่งใบ</>}
        snippet="lesson"
        lines={[[15, 19]]}
      />
      <Code
        id="68-016"
        section={GATE}
        phase="example"
        title={<>เสียบด่านเข้าไปใน agent</>}
        body={<>middleware เป็น array: ใส่ใบเดียวหรือหลายใบก็ได้</>}
        snippet="lesson"
        lines={[[21, 26]]}
        highlight={[[25, 25]]}
      />
      <Output
        id="68-017"
        section={GATE}
        phase="example"
        title={<>ผลจริง: โมเดลเห็น [REDACTED_EMAIL]</>}
        body={<>โมเดลตอบยืนยันว่ามันเห็นแค่ค่าที่ถูกทับ — อีเมลจริงไม่เคยไปถึง</>}
        snippet="lesson"
      />
      <Error
        id="68-018"
        section={GATE}
        phase="watchout"
        title={<>ลืมเปิด applyToOutput: อีเมลกลับมา</>}
        symptom={<>คำตอบมีอีเมลจริง</>}
        cause={<>ค่าเริ่มต้นคือ false ด่านจึงไม่ตรวจคำตอบ</>}
        fix={<>ใส่ <C>applyToOutput: true</C></>}
        visual={<PiiPass step="output" danger="output" />}
      />
      <Output
        id="68-019"
        section={GATE}
        phase="watchout"
        title={<>ผลจริง: เปิดกับไม่เปิด ต่างกันแค่นี้</>}
        body={<>ไม่เปิด: อีเมลจริงกลับมาถึงผู้ใช้ · เปิด: เหลือ [REDACTED_EMAIL]</>}
        notice={PROBE}
        snippet="outputOff"
      />

      {/* ---------------- Topic 3: strategy ---------------- */}
      <Topic
        id="68-020"
        section={STRAT}
        topic="strategy"
        title={<>strategy: จะทับด้วยอะไร</>}
        body={<>อีเมลเดียว สี่วิธีจัดการ</>}
        visual={<StampDesk step="redact" all />}
      />
      <Explain
        id="68-021"
        section={STRAT}
        phase="know"
        title={<>เจอแล้วทำอะไรกับค่านั้น</>}
        body={<>strategy บอกวิธีตอบเมื่อเจอ PII: ทับทั้งค่า เก็บบางส่วน ให้รหัสเดิม หรือไม่รับข้อความนั้นเลย</>}
      />
      <Explain
        id="68-022"
        section={STRAT}
        phase="parts"
        title={<>redact: ทับทั้งค่า</>}
        body={<>ได้ <C>[REDACTED_EMAIL]</C> — รู้ว่ามีอีเมล แต่ไม่รู้ว่าของใคร; เป็นค่าเริ่มต้น</>}
        visual={<StampDesk step="redact" />}
      />
      <Explain
        id="68-023"
        section={STRAT}
        phase="parts"
        title={<>mask: เก็บบางส่วนไว้</>}
        body={<>ได้ <C>s***@example.com</C> — พอให้คนจำลูกค้าได้ เหมาะกับหน้าที่ต้องอ้างอิงลูกค้า</>}
        visual={<StampDesk step="mask" />}
      />
      <Explain
        id="68-024"
        section={STRAT}
        phase="parts"
        title={<>hash: อีเมลเดิมได้รหัสเดิม</>}
        body={<>ได้ <C>{'<email_hash:39bc8cc0>'}</C> — เขียนลง log และ analytics ได้โดยไม่เก็บอีเมลจริง</>}
        visual={<StampDesk step="hash" />}
      />
      <Explain
        id="68-025"
        section={STRAT}
        phase="parts"
        title={<>block: ไม่รับข้อความนั้น</>}
        body={<>โยน <C>PIIDetectionError</C> ทันที — ใช้เมื่อแอปนี้ห้ามรับ PII เด็ดขาด</>}
        visual={<StampDesk step="block" />}
      />
      <Output
        id="68-026"
        section={STRAT}
        phase="example"
        title={<>ผลจริง: อีเมลเดียว สี่แบบ</>}
        body={<>บรรทัดแรกว่าเจอ 1 จุด; สี่บรรทัดถัดมาคือผลของแต่ละ strategy</>}
        notice={PROBE}
        snippet="strategies"
      />
      <Error
        id="68-027"
        section={STRAT}
        phase="watchout"
        title={<>block โยน error ไม่ได้คืนข้อความ</>}
        symptom={<>run หยุดด้วย <C>PIIDetectionError</C></>}
        cause={<>block ตั้งใจให้ throw ไม่ได้คืนข้อความ</>}
        fix={<>ครอบ <C>invoke</C> ด้วย try/catch แล้วบอกผู้ใช้</>}
      />

      {/* ---------------- Topic 4: detector ---------------- */}
      <Topic
        id="68-028"
        section={DETECT}
        topic="detector"
        title={<>detector: หาอะไรได้บ้าง</>}
        body={<>ชนิดที่ด่านรู้จัก และช่องสำหรับเขียนเอง</>}
        visual={<ScanDesk step="custom" />}
      />
      <Explain
        id="68-029"
        section={DETECT}
        phase="know"
        title={<>ห้าชนิดที่ LangChain ให้มา</>}
        body={<>email, credit_card, ip, mac_address, url — ส่งชื่อเป็น string ตัวแรกของ piiMiddleware</>}
        visual={<ScanDesk step="types" />}
      />
      <Explain
        id="68-030"
        section={DETECT}
        phase="know"
        title={<>ด่านดูที่รูปร่าง ไม่ได้ดูที่ชื่อ</>}
        body={<>credit_card ต้องผ่าน Luhn (สูตรเลขบัตร) · ip ต้องอยู่ใน 0–255 · url ต้องมี http(s):// หรือ www. — example.com จึงไม่ถูกจับ</>}
        visual={<ScanDesk step="types" highlight="checks" />}
      />
      <Code
        id="68-031"
        section={DETECT}
        phase="parts"
        title={<>ชื่อที่ไม่มีในรายการ: phone</>}
        body={<>error เกิดตั้งแต่ตอนสร้างด่าน ยังไม่ทันเรียกโมเดล</>}
        snippet="phoneProbe"
        lines={[[10, 14]]}
        highlight={[[11, 11]]}
      />
      <Code
        id="68-032"
        section={DETECT}
        phase="parts"
        title={<>ใส่ detector เองได้</>}
        body={<>detector รับ regex เป็น string, เป็น RegExp หรือเป็นฟังก์ชัน — ที่นี่ใช้เบอร์มือถือไทย 10 หลัก</>}
        snippet="phoneProbe"
        lines={[[16, 21]]}
        highlight={[[17, 17]]}
      />
      <Output
        id="68-033"
        section={DETECT}
        phase="example"
        title={<>ผลจริง: พังตอนสร้าง ผ่านเมื่อมี detector</>}
        body={<>บรรทัดแรกคือ error ตอนไม่ใส่ detector; บรรทัดที่สองคือคำตอบเมื่อใส่ 0[0-9]{'{9}'}</>}
        notice={PROBE}
        snippet="phone"
      />
      <Error
        id="68-034"
        section={DETECT}
        phase="watchout"
        title={<>เลข 16 หลัก ที่ไม่ใช่บัตร</>}
        symptom={<>เลขที่ไม่ผ่าน Luhn เล็ดลอดถึงโมเดล</>}
        cause={<>credit_card ตรวจแค่สูตร Luhn ไม่ได้บอกว่าเป็นบัตรจริง</>}
        fix={<>ทดสอบกับข้อมูลจริงของร้าน</>}
        visual={<ScanDesk step="types" danger />}
      />
      <Error
        id="68-035"
        section={DETECT}
        phase="watchout"
        title={<>ด่านอ่านแค่ใบสุดท้าย</>}
        symptom={<>อีเมลในข้อความเก่ายังถึงโมเดล</>}
        cause={<>สแกนเฉพาะ HumanMessage ใบสุดท้าย; system prompt ไม่ถูกสแกน</>}
        fix={<>ปิดก่อนเก็บลง history หรือเขียนด่านกวาดทุกใบ</>}
        visual={<PiiLimit />}
      />
      <Output
        id="68-036"
        section={DETECT}
        phase="watchout"
        title={<>ผลจริง: อีเมลเก่ายังไม่ถูกปิด</>}
        body={<>อีเมลอยู่ในข้อความก่อนหน้า ด่านจึงไม่แตะ แล้วโมเดลก็อ่านมันออกมาในคำตอบ</>}
        notice={PROBE}
        snippet="lastMessage"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="68-037"
        section="Closing"
        title={<>ปิดต้นทาง กับ ปิดปลายทาง</>}
        left={<><B>ปิดขาเข้า</B> — โมเดลไม่เคยเห็นค่าจริง</>}
        right={<><B>ปิดขาออก</B> — ค่าจริงถึงโมเดลแล้ว</>}
        takeaway={<>เปิดทั้งสองทาง และเก็บค่าจริงไว้ที่ service</>}
      />
      <Summary
        id="68-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ติด <C>piiMiddleware</C></>,
          <>เปิดสวิตช์ <C>applyTo*</C> ให้ถูก</>,
          <>redact · mask · hash · block</>,
          <>detector เบอร์โทร</>,
          <>ขอบเขตของด่าน</>,
          <>Part 69: prompt injection</>,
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
