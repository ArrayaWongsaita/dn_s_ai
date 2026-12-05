import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Focus, Output, Sources, Summary, Topic } from '../components';
import { Restaurant } from '../visuals/part-01';
import { AvgBars, LogDesk, MeasureDesk, Stack, SummarySheet } from '../visuals/part-75';
import { listings, meta, outputs, topics } from './part-75.data';

const LOG = 'log: หนึ่งบรรทัดต่อหนึ่งการเรียก';
const MEASURE = 'วัดเวลาและโทเคน';
const METRICS = 'metrics: บวกทุกบรรทัดเป็นตัวเลขชุดเดียว';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part75() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="75-001"
        section="Opening"
        title={<>observability: จดทุกการเรียกให้ย้อนดูได้</>}
        body={<>observability = เก็บร่องรอยให้ย้อนดูได้; จบ Part นี้คุณตอบได้ว่าทุกครั้งใช้เวลาและโทเคนเท่าไร</>}
      />
      <Explain
        id="75-002"
        section="Opening"
        title={<>ตอนนี้เราเห็นแค่จานที่กลับมา</>}
        body={<>ทุก Part ที่ผ่านมาได้ <B>AIMessage</B> กลับมาแล้วจบ ไม่มีใครจดว่ากี่มิลลิวินาที กี่โทเคน — ไม่มีอะไรให้ย้อนดู</>}
        visual={<Restaurant step="full" highlight="wait" />}
      />
      <Focus
        id="75-003"
        section="Opening"
        title={<>คำถามที่ตอบไม่ได้ตอนนี้</>}
        body={<>ทำไมเมื่อวานช้า เดือนนี้จ่ายค่าโมเดลไปเท่าไร ครั้งไหนพัง — ไม่มีข้อมูลสักข้อ</>}
        visual={<Stack steps={['ช้าไหม', 'แพงไหม', 'พังตรงไหน', 'ไม่มีข้อมูล']} highlight={3} />}
      />

      {/* ---------------- Topic 1: log ---------------- */}
      <Topic
        id="75-004"
        section={LOG}
        topic="log"
        title={<>log: หนึ่งบรรทัดต่อหนึ่งการเรียก</>}
        body={<>ทุกเที่ยวไปครัวมีบรรทัดของตัวเอง — console.log หนึ่งครั้งต่อการเรียก ออกที่ stdout</>}
        visual={<LogDesk />}
      />
      <Explain
        id="75-005"
        section={LOG}
        phase="know"
        title={<>จดหนึ่งบรรทัดทุกครั้งที่เรียก</>}
        body={<>Part 27 ด่าน audit จดว่าครัวถูกเรียก; บทนี้จดเป็นบรรทัดที่สคริปต์อ่านต่อได้ พร้อมเวลาและโทเคน</>}
        visual={<LogDesk highlight="write" />}
      />
      <Explain
        id="75-006"
        section={LOG}
        phase="parts"
        title={<>ต่อไป: 4 กลุ่มของช่อง</>}
        body={<>9 ช่องอ่านเป็น 4 กลุ่ม: ของใคร · เมื่อไรเกิดอะไร · ใครตอบและกินไปเท่าไร · ถามอะไร</>}
        visual={<Stack steps={['ของใคร', 'เมื่อไร/อะไร', 'ใครตอบ/เท่าไร', 'ถามอะไร']} />}
      />
      <Explain
        id="75-007"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 1: trace_id = ของคำขอไหน</>}
        body={<>id เดียวต่อหนึ่งคำขอ: ทุกการเรียกของคำขอนั้นจด id นี้ ไว้รวมยอดและตามหาว่าเกิดอะไรขึ้น</>}
        visual={<LogDesk highlight="trace" />}
      />
      <Explain
        id="75-008"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 2: timestamp กับ event</>}
        body={<>เมื่อไร (ISO, เป็น UTC — <C>12:10Z</C> คือ 19:10 เวลาไทย) และเกิดอะไร (ชื่อเหตุการณ์ที่เอาไว้กรอง)</>}
        visual={<LogDesk highlight="time" />}
      />
      <Explain
        id="75-009"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 3: model, latency_ms, token</>}
        body={<>ใครตอบ ใช้เวลาเท่าไร และกินไปเท่าไร: <C>input + output = total</C>; output นับรวมที่โมเดลคิดในใจ (Part 9)</>}
        visual={<LogDesk highlight="numbers" />}
      />
      <Explain
        id="75-010"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 4: prompt_preview = ถามอะไร</>}
        body={<>เก็บ 60 ตัวอักษรแรก: บรรทัดเต็ม 741 เหลือ 119 และคำถามยาว ๆ ก็ไม่ถูกจดทั้งก้อน (Part 68)</>}
        visual={<LogDesk highlight="preview" />}
      />
      <Code
        id="75-011"
        section={LOG}
        phase="example"
        title={<>บรรทัดนั้นสร้างด้วย JSON.stringify</>}
        body={<>object เดียว ชื่อช่องคงที่ — ชื่อช่องคือสัญญาที่สคริปต์รวมยอดใช้ ไม่ใช่คำอธิบาย</>}
        snippet="lesson"
        lines={[[35, 41]]}
      />
      <Output
        id="75-012"
        section={LOG}
        phase="example"
        title={<>ผลจริง: หนึ่งบรรทัดต่อหนึ่งการเรียก</>}
        body={<>อีกบรรทัดโครงเหมือนกันทุกช่อง ต่างที่ 7,702 ms กับ 454 token</>}
        notice={<>ตัดบรรทัดที่สองของ run นี้ออก</>}
        snippet="logLine"
      />
      <Explain
        id="75-013"
        section={LOG}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>สองเรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="75-014"
        section={LOG}
        phase="watchout"
        title={<>log เป็นประโยค: สคริปต์รวมยอดพัง</>}
        symptom={<>แก้คำในประโยคแล้วดึงตัวเลขไม่ได้</>}
        cause={<>ข้อความไม่มีชื่อช่อง ต้องเดาด้วย regex</>}
        fix={<>พิมพ์ JSON ที่มีชื่อช่องคงที่</>}
        visual={<LogDesk wrong />}
      />
      <Output
        id="75-015"
        section={LOG}
        phase="watchout"
        title={<>ผลจริง: 142, 127 แล้วก็ NaN, NaN</>}
        body={<>ประโยคเก่าดึงได้ ประโยคที่แก้คำดึงไม่ได้; JSON บรรทัดเดียว parse ได้ทั้งคู่</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="sentence"
      />
      <Error
        id="75-016"
        section={LOG}
        phase="watchout"
        title={<>trace_id ตั้งครั้งเดียวนอกฟังก์ชัน</>}
        symptom={<>สองคำขอใน log ใช้ id เดียวกัน</>}
        cause={<>สร้าง id ตอนโปรเซสเริ่ม ครั้งเดียวตลอดอายุ</>}
        fix={<>สร้างใหม่ทุกคำขอแล้วส่งเข้าไป</>}
        visual={<LogDesk mode="two" wrong />}
      />
      <Output
        id="75-017"
        section={LOG}
        phase="watchout"
        title={<>ผลจริง: id เดียวกันสองครั้ง</>}
        body={<>แบบที่ 1 ได้ id เดียวกันทั้งสองคำขอ; แบบที่ 2 ได้คนละ id</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="sharedIds"
      />

      {/* ---------------- Topic 2: measure ---------------- */}
      <Topic
        id="75-018"
        section={MEASURE}
        topic="measure"
        title={<>วัดเวลาและโทเคนของการเรียก</>}
        body={<>สองตัวเลขที่ต้องได้มาเอง: เวลาจับเอง โทเคนอ่านจากใบเสร็จ</>}
        visual={<MeasureDesk />}
      />
      <Explain
        id="75-019"
        section={MEASURE}
        phase="know"
        title={<>จับเวลาคร่อมการเรียกครั้งเดียว</>}
        body={<>อ่าน <C>performance.now()</C> ก่อนเรียก เก็บไว้ แล้วอ่านอีกครั้งหลังได้คำตอบ: ตัวหลัง − ตัวก่อน = เวลาที่ใช้; ลืม await ได้แทบ 0</>}
        visual={<MeasureDesk highlight="start" />}
      />
      <Explain
        id="75-020"
        section={MEASURE}
        phase="know"
        title={<>โทเคนไม่ต้องนับ มากับใบเสร็จ</>}
        body={<><C>usage_metadata</C> ของ <B>AIMessage</B> (Part 8) มีสามช่อง; ถ้าใช้ stream ใบเสร็จมากับก้อนสุดท้าย (Part 13)</>}
        visual={<MeasureDesk highlight="receipt" />}
      />
      <Explain
        id="75-021"
        section={MEASURE}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของการวัด</>}
        body={<>จุดเริ่ม-จุดหยุดของนาฬิกา และการอ่านใบเสร็จ</>}
        visual={<Stack steps={['performance.now()', 'usage_metadata']} />}
      />
      <Example
        id="75-022"
        section={MEASURE}
        phase="parts"
        title={<>ชิ้นที่ 1: จับเวลาคร่อม await</>}
        body={<>เก็บ <C>startedAt</C> ก่อน <C>await</C> แล้วเอาค่าหลังลบ <C>startedAt</C></>}
        snippet="timer"
        lines={[[23, 25], [33, 33]]}
        notice={<>ตัดช่องอื่นของบรรทัดนั้นออก</>}
      />
      <Code
        id="75-023"
        section={MEASURE}
        phase="parts"
        title={<>ชิ้นที่ 2: อ่านใบเสร็จแบบไม่พัง</>}
        body={<>ไม่มีใบเสร็จก็ยังบวกต่อได้ ไม่กลายเป็น NaN — run นี้ได้ 38, 227, 265</>}
        snippet="read"
        lines={[[26, 26], [29, 30]]}
      />
      <Code
        id="75-024"
        section={MEASURE}
        phase="example"
        title={<>ประกอบกันใน loggedInvoke</>}
        body={<>เรียงตามจริง: เริ่มจับเวลา → await → หยุด → อ่านใบเสร็จ → บวกเข้าตัวนับ</>}
        snippet="lesson"
        lines={[[22, 31]]}
      />

      {/* ---------------- Topic 3: metrics ---------------- */}
      <Topic
        id="75-025"
        section={METRICS}
        topic="metrics"
        title={<>metrics: บวกทุกบรรทัดเป็นตัวเลขชุดเดียว</>}
        body={<>จาก log หลายบรรทัดเป็นตัวเลขไม่กี่ตัว</>}
        visual={<SummarySheet />}
      />
      <Explain
        id="75-026"
        section={METRICS}
        phase="know"
        title={<>metric คือผลบวกที่โตขึ้นทุกครั้ง</>}
        body={<>ไม่ต้องนั่งบวกทีหลัง: ทุกการเรียกบวกเข้าตัวนับทันที เปิดดูเมื่อไรก็ได้ค่าล่าสุด</>}
        visual={<SummarySheet highlight="counters" />}
      />
      <Output
        id="75-027"
        section={METRICS}
        phase="know"
        title={<>ผลจริงของ metrics</>}
        body={<>calls 2, input 75, output 644, avg 7,055 — บวกสดจากการเรียกสองครั้งในหัวข้อแรก ไม่ได้นับ log ใหม่</>}
        snippet="metrics"
      />
      <Explain
        id="75-028"
        section={METRICS}
        phase="parts"
        title={<>ต่อไป: 2 กลุ่มของตัวเลข</>}
        body={<>ตัวนับ 4 ตัวที่บวกสะสม และค่าเฉลี่ยที่หารครั้งเดียวตอนพิมพ์</>}
        visual={<Flow steps={['ตัวนับ 4 ตัว', 'avg_latency_ms']} />}
      />
      <Explain
        id="75-029"
        section={METRICS}
        phase="parts"
        title={<>ชิ้นที่ 1: ตัวนับ 4 ตัว</>}
        body={<>calls, inputTokens, outputTokens, totalLatencyMs — บวกในฟังก์ชันเดียวกับการเรียก; total 14,110 เอาไปหารต่อสไลด์หน้า</>}
        visual={<SummarySheet highlight="counters" />}
      />
      <Explain
        id="75-030"
        section={METRICS}
        phase="parts"
        title={<>ชิ้นที่ 2: ค่าเฉลี่ยหารตอนจบ</>}
        body={<>avg = totalLatencyMs ÷ calls = 14,110 ÷ 2 = 7,055 — หารครั้งเดียว ไม่ต้องสะสม</>}
        visual={<SummarySheet highlight="avg" />}
      />
      <Code
        id="75-031"
        section={METRICS}
        phase="example"
        title={<>ที่ที่ตัวนับถูกบวก</>}
        body={<>บวกหลัง await ผ่าน: การเรียกที่พังไม่ทำให้ยอดโทเคนเพี้ยน — แต่ต้องจดแยกเองว่าเรียกแล้วพัง</>}
        snippet="lesson"
        lines={[[28, 31]]}
      />
      <Error
        id="75-032"
        section={METRICS}
        phase="watchout"
        title={<>ค่าเฉลี่ยไม่ใช่เวลาของครั้งหนึ่ง</>}
        symptom={<>รายงานว่า 7,055 ms ต่อครั้ง</>}
        cause={<>ค่าเฉลี่ย = ผลรวม ÷ จำนวน</>}
        fix={<>ดูค่าสูงสุด และ p95 (ค่าที่ 95% เร็วกว่านี้)</>}
        visual={<AvgBars />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="75-033"
        section="Closing"
        title={<>log ต่อครั้ง vs metrics สรุป</>}
        left={<>ครั้งนั้นเกิดอะไร: เวลาและโทเคน</>}
        right={<>ตอนนี้เป็นอย่างไร: ผลรวมและค่าเฉลี่ย</>}
        takeaway={<>เก็บทั้งคู่ — metrics สะสมจากการเรียกเดียวกัน</>}
      />
      <Explain
        id="75-034"
        section="Closing"
        title={<>ของจริงไม่ต้องจดเอง: tracing</>}
        body={<>เครื่องมือจริงอย่าง LangSmith หรือ OpenTelemetry เก็บทุกขั้นของคำขอให้: หนึ่งขั้นคือหนึ่ง run ที่ผูกด้วย trace id เดียว</>}
        visual={<LogDesk mode="runs" />}
      />
      <Summary
        id="75-035"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>จด log หนึ่งบรรทัดต่อการเรียก</>,
          <>trace_id · เวลา · token ที่วัดเอง</>,
          <>รวมเป็น metrics แต่ไม่เชื่อค่าเฉลี่ย</>,
          <>ต่อไป Part 76: เก็บกวาด checkpoint</>,
        ]}
      />
      <Sources
        id="75-036"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://opentelemetry.io/docs/concepts/observability-primer/">OpenTelemetry — Observability primer</A>,
          <A href="https://opentelemetry.io/docs/concepts/signals/metrics/">OpenTelemetry — Metrics</A>,
          <A href="https://prometheus.io/docs/practices/histograms/">Prometheus — Histograms and summaries</A>,
          <A href="https://docs.langchain.com/langsmith/observability-concepts">LangSmith — Observability concepts</A>,
          <A href="https://platform.openai.com/docs/api-reference/chat/object">OpenAI API reference — CompletionUsage</A>,
          <A href="https://nodejs.org/api/perf_hooks.html#performancenow">Node.js — perf_hooks (performance.now())</A>,
        ]}
      />
    </Deck>
  );
}
