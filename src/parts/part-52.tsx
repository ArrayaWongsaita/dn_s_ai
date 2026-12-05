import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Steps, Summary, Topic } from '../components';
import { DurabilityDesk, FaultLine } from '../visuals/part-52';
import { listings, meta, outputs, topics } from './part-52.data';

const RETRY = 'retryPolicy: ติดกฎลองใหม่ที่สถานี';
const DURABILITY = 'durability: เขียนลิ้นชักตอนไหน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part52() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="52-001"
        section="Opening"
        title={<>กราฟล้มแล้วไปต่อได้</>}
        body={
          <>
            จบ Part นี้ คุณแนบกฎลองใหม่ให้สถานีที่พังชั่วคราวได้ เลือกจังหวะจดลงลิ้นชัก
            และรู้ว่า retry รันงานซ้ำทั้งก้อน
          </>
        }
      />
      <Explain
        id="52-002"
        section="Opening"
        title={<>สถานีเดียวพัง ทั้งกราฟหยุด</>}
        body={
          <>
            Part 24 ให้ middleware ลองใหม่ที่ tool; Part 41 ให้ลิ้นชักเขียนทุกก้าว — แต่สถานีที่ throw
            ยังทำให้ <C>invoke</C> จบด้วย error
          </>
        }
        visual={<FaultLine step="stop" danger />}
      />

      {/* ---------------- Topic 1: retryPolicy ---------------- */}
      <Topic
        id="52-003"
        section={RETRY}
        topic="retry"
        title={<>retryPolicy: ติดกฎลองใหม่ที่สถานี</>}
        body={<>พังชั่วคราวให้ลองใหม่เอง ไม่ต้องเขียน try/catch</>}
        visual={<FaultLine step="retry" />}
      />
      <Explain
        id="52-004"
        section={RETRY}
        phase="know"
        title={<>สถานีเดิมถูกเรียกซ้ำจนผ่าน</>}
        body={
          <>
            ครั้งที่ 1 พัง ครั้งที่ 2 พัง ครั้งที่ 3 ผ่าน — LangGraph พิมพ์บอกทุกครั้งที่ลองใหม่
          </>
        }
        visual={<FaultLine step="retry" highlight="retry" />}
      />
      <Steps
        id="52-005"
        section={RETRY}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ retryPolicy</>}
        items={[
          <>ที่วางกฎ: อาร์กิวเมนต์ที่สาม</>,
          <><C>maxAttempts</C>: นับครั้งแรกด้วย</>,
          <>เวลารอ: <C>initialInterval</C> × <C>backoff</C></>,
          <><C>retryOn</C>: คัด error</>,
        ]}
      />
      <Code
        id="52-006"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 1: กฎอยู่ในอาร์กิวเมนต์ที่สามของ addNode</>}
        body={<>ไม่ใช่ในโค้ดสถานีหรือตอน compile — เป็นอ็อบเจกต์หลังฟังก์ชันสถานี</>}
        snippet="lesson"
        lines={[[40, 47]]}
      />
      <Explain
        id="52-007"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 2: maxAttempts นับครั้งแรกด้วย</>}
        body={<><C>3</C> = ครั้งแรก + ลองใหม่ 2; ค่าเริ่มต้น 3 — ตั้ง 2 คือลอง 2 ครั้ง ไม่ใช่ 3</>}
        visual={<FaultLine step="retry" highlight="count" />}
      />
      <Explain
        id="52-008"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 3: รอนานขึ้นทุกครั้ง</>}
        body={
          <>
            หลักเดียวกับ Part 24 — <C>initialInterval 20</C> → ×<C>backoffFactor</C> = 40 → 80;
            jitter สุ่มบวกลบ (lesson ปิดไว้)
          </>
        }
        visual={<FaultLine step="retry" highlight="timeline" />}
      />
      <Explain
        id="52-009"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 4: retryOn คัด error</>}
        body={
          <>
            Part 24: คืน <C>true</C> = ลองใหม่, <C>false</C> = หยุด; ของใหม่: บัญชีห้ามในตัว เช่น 401,
            404, <C>AbortError</C>, <C>GraphValueError</C>
          </>
        }
        visual={<FaultLine step="retry" highlight="gate" />}
      />
      <Example
        id="52-010"
        section={RETRY}
        phase="example"
        title={<>ผลจริงของ lesson: ผ่านครั้งที่ 3</>}
        body={<>สองบรรทัดแรก LangGraph พิมพ์เอง; invoke คืน value 42 และ attempts 3</>}
        snippet="retryRun"
        lines={[[54, 57]]}
      />
      <Explain
        id="52-011"
        section={RETRY}
        phase="watchout"
        title={<>ต่อไป: จุดที่ retry ไม่ทำงาน</>}
        body={<>สามเรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="52-012"
        section={RETRY}
        phase="watchout"
        title={<>catch ในสถานี: retry เห็นแค่ throw</>}
        symptom={<>retry ไม่ทำงาน — <C>attempts 1</C>, ได้ <C>value -1</C></>}
        cause={<>เหมือน Part 24: <C>try/catch</C> กลืน error — retry เห็นแค่ throw</>}
        fix={<>ปล่อยให้ throw ออกมา</>}
        blocks={[outputs.swallowed]}
        visual={<FaultLine step="swallow" danger />}
      />
      <Error
        id="52-013"
        section={RETRY}
        phase="watchout"
        title={<>2 ของ Part 24 = 3 ครั้ง; ที่นี่ 2 = 2 ครั้ง</>}
        symptom={<>ตั้ง 2 แต่ถูกเรียก 2 ครั้ง</>}
        cause={<><C>maxRetries</C> นับเฉพาะครั้งที่ลองใหม่ — <C>maxAttempts</C> นับครั้งแรกด้วย</>}
        fix={<>อยากได้ 1+2 ตั้ง 3</>}
        blocks={[outputs.attemptCount]}
        visual={<FaultLine step="retry" highlight="count" danger count={2} />}
      />
      <Error
        id="52-014"
        section={RETRY}
        phase="watchout"
        title={<>retry รันทั้งก้อน: อีเมลซ้ำ 3 ฉบับ</>}
        symptom={<>อีเมลยืนยัน 3 ฉบับ</>}
        cause={<>งานก่อนจุดที่พังเกิดซ้ำ — เหมือน resume ใน Part 44</>}
        fix={<>idempotent — รันซ้ำผลเท่าเดิม</>}
        blocks={[outputs.emails]}
        visual={<FaultLine step="side-effect" danger />}
      />

      {/* ---------------- Topic 2: durability ---------------- */}
      <Topic
        id="52-015"
        section={DURABILITY}
        topic="durability"
        title={<>durability: เขียนลิ้นชักตอนไหน</>}
        body={<>ช้าลงเพื่อแลกอะไร</>}
        visual={<DurabilityDesk step="three" />}
      />
      <Explain
        id="52-016"
        section={DURABILITY}
        phase="know"
        title={<>checkpointer เขียนทุกก้าว แต่เลือกจังหวะได้</>}
        body={
          <>
            Part 41: ลิ้นชักเก็บ <C>state</C> ทุกก้าว; <C>durability</C> เลือกว่าจะจดตอนไหน — จบ, ระหว่างก้าว, หรือรอก่อนจบ
          </>
        }
        visual={<DurabilityDesk step="three" highlight="option" />}
      />
      <Code
        id="52-017"
        section={DURABILITY}
        phase="know"
        title={<>lesson สั่ง durability: &quot;sync&quot; ตอน invoke</>}
        body={<>compile ด้วย <C>MemorySaver</C> แล้วส่งตัวเลือกในอาร์กิวเมนต์ที่สอง — ไม่อยู่ใต้ <C>configurable</C></>}
        snippet="lesson"
        lines={[[64, 68]]}
      />
      <Output
        id="52-018"
        section={DURABILITY}
        phase="know"
        title={<>ผลจริง: sync ได้ 3 checkpoint</>}
        body={<>3 ใบ = ใบเริ่ม, ใบก่อนสถานีทำงาน, ใบจบ — ลิ้นชักเก็บครบเมื่อรอเขียนก่อนจบ</>}
        snippet="durabilityRun"
      />
      <Explain
        id="52-019"
        section={DURABILITY}
        phase="parts"
        title={<>ต่อไป: 3 จังหวะจดลงลิ้นชัก</>}
        body={<>exit / async / sync — เร็วขึ้นหรือปลอดภัยขึ้น</>}
        visual={<Flow steps={['exit', 'async', 'sync']} />}
      />
      <Explain
        id="52-020"
        section={DURABILITY}
        phase="parts"
        title={<>exit: จดครั้งเดียวตอนจบ</>}
        body={<>เร็วสุด แต่โปรเซสตายกลางทางไม่มีใบให้ resume — ผลจริงเหลือ 1 ใบ</>}
        visual={<DurabilityDesk step="exit" highlight="end" />}
      />
      <Explain
        id="52-021"
        section={DURABILITY}
        phase="parts"
        title={<>async: จดระหว่างทาง (ค่าเริ่มต้น)</>}
        body={<>เริ่มก้าวถัดไปได้ก่อนจดเสร็จ — สมดุล; ผลจริงเหลือ 3 ใบ</>}
        visual={<DurabilityDesk step="async" highlight="write" />}
      />
      <Explain
        id="52-022"
        section={DURABILITY}
        phase="parts"
        title={<>sync: รอจดก่อนจบ run</>}
        body={<>ปลอดภัยกว่า async แต่ดับกลางทางยังเสียใบล่าสุดได้ — ผลจริง 3 ใบ</>}
        visual={<DurabilityDesk step="sync" highlight="wait" />}
      />
      <Output
        id="52-023"
        section={DURABILITY}
        phase="example"
        title={<>ผลจริง: exit 1, async 3, sync 3</>}
        body={<>กราฟเดียวกันสาม thread; นับ checkpoint ที่เหลือหลังจบ</>}
        notice={<>ตัดบรรทัดของกรณีไม่มี checkpointer ด้านบน (…)</>}
        snippet="modes"
      />
      <Error
        id="52-024"
        section={DURABILITY}
        phase="watchout"
        title={<>ไม่มี checkpointer = durability ไม่ทำงาน</>}
        symptom={<><C>getState</C> ขึ้น <C>No checkpointer set</C></>}
        cause={<>ไม่มีลิ้นชักให้ <C>durability</C> เขียน</>}
        fix={<><C>compile({'{ checkpointer }'})</C></>}
        blocks={[outputs.noSaver]}
        visual={<DurabilityDesk step="none" danger />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="52-025"
        section="Closing"
        title={<>retryPolicy หรือ durability</>}
        left={<>สถานีพังชั่วคราว → ลองใหม่ในสถานีเดิม</>}
        right={<>โปรเซสตายหรือ state หาย → จดลงลิ้นชักให้ resume</>}
        takeaway={<>คนละปัญหา ใช้คู่กัน</>}
      />
      <Summary
        id="52-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>retryPolicy</C> ที่ <C>addNode</C></>,
          <><C>maxAttempts</C> + เวลารอ + <C>retryOn</C></>,
          <>รู้ว่า retry รันสถานีทั้งก้อน</>,
          <><C>durability</C> 3 โหมด</>,
          <>ต่อไป Part 53: embedding พื้นฐาน</>,
        ]}
      />
      <Sources
        id="52-027"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/fault-tolerance">LangGraph — Fault tolerance: retries, parameters, retryOn (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-nodes">LangGraph — Configure nodes: retryPolicy on addNode (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers#durability-modes">LangGraph — Checkpointers: durability modes exit/async/sync (docs.langchain.com)</A>,
          <>docstring ของ <C>durability</C> — <C>@langchain/langgraph</C> 1.7.6 (<C>dist/pregel/types.d.ts</C> ในแพ็กเกจที่ติดตั้ง)</>,
        ]}
      />
    </Deck>
  );
}
