import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Focus, Li, Output, Sources, Summary, Topic, Ul } from '../components';
import { Restaurant } from '../visuals/part-01';
import { AvgBars, LogDesk, MeasureDesk, SummarySheet } from '../visuals/part-75';
import { listings, meta, outputs, topics } from './part-75.data';

const LOG = 'log: หนึ่งรายการต่อหนึ่งการเรียก';
const MEASURE = 'วัดเวลาและโทเคน';
const METRICS = 'metrics: บวกทุกครั้งเป็นตัวเลขชุดเดียว';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part75() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="75-001"
        section="Opening"
        title={<>observability: จดทุกการเรียกให้ย้อนดูได้</>}
        body={<>จบ Part นี้คุณตอบได้ว่าแต่ละครั้งใช้เวลาเท่าไร กินโทเคนเท่าไร และตอนนี้รวมแล้วเท่าไร</>}
      />
      <Explain
        id="75-002"
        section="Opening"
        title={<>ทุก Part ที่ผ่านมา เราไม่เคยจดการเรียก</>}
        body={<>ขอแล้วได้ <B>AIMessage</B> กลับมา แล้วจบ — ไม่มีอะไรถูกจดไว้ให้ย้อนดู</>}
        visual={<Restaurant step="full" highlight="wait" />}
      />
      <Focus
        id="75-003"
        section="Opening"
        title={<>คำถามที่ตอบไม่ได้ตอนนี้</>}
        body={<>เมื่อวานช้าทำไม · ใช้โทเคนไปเท่าไร · ครั้งไหนพัง — ไม่มีข้อมูลสักข้อ</>}
      />

      {/* ---------------- Topic 1: log ---------------- */}
      <Topic
        id="75-004"
        section={LOG}
        topic="log"
        title={<>log: หนึ่งรายการต่อหนึ่งการเรียก</>}
        body={<>ทุกเที่ยวไปครัวมีรายการของตัวเอง — <C>console.log</C> หนึ่งครั้งต่อการเรียก</>}
        visual={<LogDesk />}
      />
      <Explain
        id="75-005"
        section={LOG}
        phase="know"
        title={<>จดหนึ่งรายการทุกครั้งที่เรียก</>}
        body={<>Part 27 มีด่านจดการเรียกไว้แล้ว — แต่ยังไม่บอกว่าเมื่อไร นานเท่าไร กินเท่าไร; บทนี้จดครบในรายการเดียว</>}
        visual={<LogDesk highlight="write" />}
      />
      <Code
        id="75-006"
        section={LOG}
        phase="know"
        title={<>หนึ่งรายการคือ JSON object เดียว</>}
        body={<>ทุกช่องมีชื่อคงที่; สคริปต์อ่านช่องตามชื่อนี้ ไม่ต้องเดาจากคำอธิบาย</>}
        snippet="lesson"
        lines={[[35, 44]]}
        notice={<>ตัด <C>console.log(</C> และ <C>null, 2</C> ที่สั่งเว้นบรรทัดออก</>}
      />
      <Explain
        id="75-007"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 1: trace_id — การเรียกนี้อยู่ในคำขอไหน</>}
        body={<>หนึ่ง id ต่อหนึ่งคำขอ: ทุกการเรียกของคำขอนั้นใช้ id เดียวกัน ไว้รวมยอดและตามรอย</>}
        visual={<LogDesk highlight="trace" />}
      />
      <Explain
        id="75-008"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 2: timestamp + event — เมื่อไร เกิดอะไร</>}
        body={<><C>timestamp</C> เป็นเวลา UTC — <C>12:10Z</C> คือ 19:10 เวลาไทย; <C>event</C> เป็นชื่อเหตุการณ์ไว้กรอง</>}
        visual={<LogDesk highlight="time" />}
      />
      <Explain
        id="75-009"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 3: model + latency_ms — ใครตอบ ใช้เวลาเท่าไร</>}
        body={<><C>model</C> บอกว่าใครตอบ; <C>latency_ms</C> คือเวลาที่จับคร่อมการเรียก — วิธีจับอยู่หัวข้อถัดไป</>}
        visual={<LogDesk highlight="who" />}
      />
      <Explain
        id="75-010"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 4: โทเคนสามตัว — กินไปเท่าไร</>}
        body={<><C>input + output = total</C>; <C>output</C> รวมโทเคนที่โมเดลคิดในใจ (Part 9) — ตัวเลขนี้มาจากผู้ให้บริการ ไม่ได้นับเอง</>}
        visual={<LogDesk highlight="tokens" />}
      />
      <Explain
        id="75-011"
        section={LOG}
        phase="parts"
        title={<>ช่องที่ 5: prompt_preview — ถามอะไร</>}
        body={<>เก็บ 60 ตัวอักษรแรก; คำถามยาวแค่ไหนก็ไม่ถูกจดทั้งก้อน (Part 68)</>}
        visual={<LogDesk highlight="preview" />}
      />
      <Output
        id="75-012"
        section={LOG}
        phase="example"
        title={<>ผลจริง: หนึ่งรายการต่อหนึ่งการเรียก</>}
        body={<>run นี้มีสองรายการ; สไลด์นี้แสดงอันแรก</>}
        notice={<>พิมพ์เว้นบรรทัดเพื่ออ่านง่าย — ยังเป็น object เดียว</>}
        snippet="logLine"
      />
      <Error
        id="75-013"
        section={LOG}
        phase="watchout"
        title={<>log เป็นประโยค: สคริปต์รวมยอดพัง</>}
        symptom={<>แก้คำในประโยคแล้วดึงตัวเลขไม่ได้</>}
        cause={<>ข้อความไม่มีชื่อช่อง ต้องเดาด้วย regex</>}
        fix={<>พิมพ์ JSON ที่มีชื่อช่องคงที่</>}
        visual={<LogDesk mode="sentence" />}
      />
      <Output
        id="75-014"
        section={LOG}
        phase="watchout"
        title={<>ผลจริง: 142, 127 แล้วก็ NaN, NaN</>}
        body={<>ประโยคเก่าดึงได้ ประโยคที่แก้คำดึงไม่ได้; JSON ก้อนเดียว parse ได้ทั้งคู่</>}
        notice={PROBE}
        snippet="sentence"
      />
      <Error
        id="75-015"
        section={LOG}
        phase="watchout"
        title={<>trace_id สร้างครั้งเดียวนอกฟังก์ชัน</>}
        symptom={<>สองคำขอใน log ใช้ id เดียวกัน</>}
        cause={<>สร้าง id ตอนโปรแกรมเริ่ม ครั้งเดียวตลอดอายุ</>}
        fix={<>สร้างใหม่ทุกคำขอแล้วส่งเข้าไปในฟังก์ชัน</>}
        visual={<LogDesk mode="two" />}
      />
      <Output
        id="75-016"
        section={LOG}
        phase="watchout"
        title={<>ผลจริง: id เดียวกันสองครั้ง</>}
        body={<>แบบที่ 1 ได้ id เดียวกันทั้งสองคำขอ; แบบที่ 2 สร้างใหม่ทุกคำขอ ได้คนละ id</>}
        notice={PROBE}
        snippet="sharedIds"
      />

      {/* ---------------- Topic 2: measure ---------------- */}
      <Topic
        id="75-017"
        section={MEASURE}
        topic="measure"
        title={<>วัดเวลาและโทเคนของการเรียก</>}
        body={<>สองตัวเลขที่ต้องได้มาเอง: เวลาจับเอง โทเคนอ่านจากใบเสร็จ</>}
        visual={<MeasureDesk />}
      />
      <Explain
        id="75-018"
        section={MEASURE}
        phase="know"
        title={<>ครัวไม่บอกเวลา — เราจับเอง</>}
        body={<>อ่าน <C>performance.now()</C> ก่อนเรียก เก็บไว้ แล้วอ่านอีกครั้งหลังได้คำตอบ: ตัวหลัง − ตัวก่อน = เวลาที่ใช้</>}
        visual={<MeasureDesk highlight="start" />}
      />
      <Explain
        id="75-019"
        section={MEASURE}
        phase="know"
        title={<>โทเคนไม่ต้องนับ — มากับใบเสร็จ</>}
        body={<><C>usage_metadata</C> ของ <B>AIMessage</B> มีสามช่อง; ถ้าใช้ stream ใบเสร็จมากับก้อนสุดท้าย (Part 13)</>}
        visual={<MeasureDesk highlight="receipt" />}
      />
      <Code
        id="75-020"
        section={MEASURE}
        phase="parts"
        title={<>ชิ้นที่ 1: จับเวลาคร่อม await</>}
        body={<>เก็บ <C>startedAt</C> ก่อน <C>await</C> แล้วเอาค่าหลังลบ</>}
        snippet="lesson"
        lines={[[23, 25]]}
        highlight={[[25, 25]]}
        notice={<>ลืม <C>await</C> = ได้ Promise แทนคำตอบ เวลาจึงเกือบ 0</>}
      />
      <Code
        id="75-021"
        section={MEASURE}
        phase="parts"
        title={<>ชิ้นที่ 2: อ่านใบเสร็จแบบไม่พัง</>}
        body={<><C>{'usage?.input_tokens ?? 0'}</C> — ไม่มีใบเสร็จก็บวก 0 ไม่กลายเป็น NaN</>}
        snippet="lesson"
        lines={[[26, 26], [29, 30]]}
        highlight={[[29, 29]]}
      />
      <Code
        id="75-022"
        section={MEASURE}
        phase="example"
        title={<>ประกอบกันใน loggedInvoke</>}
        body={<>เริ่มจับเวลา → <C>await</C> → หยุด → อ่านใบเสร็จ → บวกเข้าตัวนับ</>}
        snippet="lesson"
        lines={[[22, 31]]}
      />

      {/* ---------------- Topic 3: metrics ---------------- */}
      <Topic
        id="75-023"
        section={METRICS}
        topic="metrics"
        title={<>metrics: บวกทุกครั้งเป็นตัวเลขชุดเดียว</>}
        body={<>จากรายการหลายอันเป็นตัวเลขไม่กี่ตัว</>}
        visual={<SummarySheet />}
      />
      <Explain
        id="75-024"
        section={METRICS}
        phase="know"
        title={<>metric คือผลบวกที่โตขึ้นทุกครั้ง</>}
        body={<>ไม่ต้องนับ log ใหม่ทีหลัง: ทุกการเรียกบวกเข้าตัวนับทันที เปิดดูเมื่อไรก็ได้ค่าล่าสุด</>}
        visual={<SummarySheet highlight="counters" />}
      />
      <Code
        id="75-025"
        section={METRICS}
        phase="parts"
        title={<>ชิ้นที่ 1: ตัวนับ 4 ตัว</>}
        body={<><C>calls</C>, <C>inputTokens</C>, <C>outputTokens</C>, <C>totalLatencyMs</C> — บวกในฟังก์ชันเดียวกับการเรียก; total 14,110 ms เอาไปหารต่อ</>}
        snippet="lesson"
        lines={[[28, 31]]}
      />
      <Code
        id="75-026"
        section={METRICS}
        phase="parts"
        title={<>ชิ้นที่ 2: ค่าเฉลี่ยหารตอนจบ</>}
        body={<><C>avg_latency_ms = totalLatencyMs ÷ calls = 14,110 ÷ 2 = 7,055</C> — หารครั้งเดียว ไม่ต้องสะสม</>}
        snippet="lesson"
        lines={[[64, 68]]}
        highlight={[[68, 68]]}
      />
      <Output
        id="75-027"
        section={METRICS}
        phase="example"
        title={<>ผลจริงของ metrics</>}
        body={<>calls 2, input 75, output 644, avg 7,055 — บวกสดจากการเรียกสองครั้งในหัวข้อแรก ไม่ได้นับ log ใหม่</>}
        snippet="metrics"
      />
      <Error
        id="75-028"
        section={METRICS}
        phase="watchout"
        title={<>ค่าเฉลี่ยไม่ใช่เวลาของครั้งไหน</>}
        symptom={<>รายงานว่า 7,055 ms ต่อครั้ง</>}
        cause={<>ค่าเฉลี่ย = ผลรวม ÷ จำนวน</>}
        fix={<>ดูค่าสูงสุด และ p95 (ค่าที่ 95% เร็วกว่านี้)</>}
        visual={<AvgBars />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="75-029"
        section="Closing"
        title={<>log ต่อครั้ง vs metrics สรุป</>}
        left={<>ครั้งนั้นเกิดอะไร: เวลาและโทเคน</>}
        right={<>ตอนนี้เป็นอย่างไร: ผลรวมและค่าเฉลี่ย</>}
        takeaway={<>เก็บทั้งคู่ — metrics บวกจากการเรียกเดียวกัน</>}
      />
      <Explain
        id="75-030"
        section="Closing"
        title={<>ของจริงไม่ต้องจดเอง: tracing</>}
        body={<>LangSmith หรือ OpenTelemetry เก็บทุกขั้นของคำขอให้: หนึ่งขั้นคือหนึ่ง run ที่ผูกด้วย trace id เดียว</>}
        visual={<LogDesk mode="runs" />}
      />
      <Explain
        id="75-031"
        section="Closing"
        title={<>ข้อจำกัดของสิ่งที่จด</>}
        body={
          <Ul>
            <Li>การเรียกที่พังไม่ถูกจด</Li>
            <Li><C>prompt_preview</C> ตัดที่ 60 ตัวอักษร</Li>
            <Li>ค่าเฉลี่ยซ่อนค่าสูงสุด</Li>
            <Li>ตัวนับอยู่ในหน่วยความจำ — รีสตาร์ทแล้วเริ่มใหม่</Li>
          </Ul>
        }
      />
      <Summary
        id="75-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>จด log หนึ่งรายการต่อการเรียก</>,
          <><C>trace_id</C> · เวลา · โทเคนที่วัดเอง</>,
          <>รวมเป็น metrics แต่ไม่เชื่อค่าเฉลี่ย</>,
          <>ต่อไป Part 76: เก็บกวาด checkpoint</>,
        ]}
      />
      <Sources
        id="75-033"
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
