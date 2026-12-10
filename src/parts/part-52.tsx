import { A, Anatomy, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { CountRows, ErrorGate, ModeRows, NoDrawer, RetryLine, WaitBars } from '../visuals/part-52';
import { listings, meta, outputs, topics } from './part-52.data';

const RETRY = 'retryPolicy: แนบกฎลองใหม่ที่สถานี';
const DURABILITY = 'durability: จด state ตอนไหน';
const PROBE = <>ผลจากโค้ดทดลอง (ไม่อยู่ใน repo); … คือบรรทัดที่ตัดออก</>;
const WAITS = [
  { label: 'รอครั้งที่ 1', ms: 20 },
  { label: 'รอครั้งที่ 2', ms: 40 },
];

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
            จบ Part นี้ คุณแนบกฎลองใหม่ให้สถานีที่พังชั่วคราวได้ และเลือกได้ว่าจะให้กราฟรอจด state ก่อนไปต่อไหม
          </>
        }
      />
      <Explain
        id="52-002"
        section="Opening"
        title={<>สถานีเดียวที่พัง ทำให้ invoke จบด้วย error</>}
        body={
          <>
            สถานี <C>flaky</C> โยน error ตั้งแต่ครั้งแรก และไม่มีใครลองใหม่ — <C>invoke</C> จบด้วย error
            งานก่อนหน้าถูกทิ้ง
          </>
        }
        visual={<RetryLine scene="fail" />}
      />

      {/* ---------------- Topic 1: retryPolicy ---------------- */}
      <Topic
        id="52-003"
        section={RETRY}
        topic="retry"
        title={<>retryPolicy: แนบกฎลองใหม่ที่สถานี</>}
        body={<>สถานีเดิมถูกเรียกซ้ำด้วยของเดิม จนผ่านหรือครบจำนวน</>}
        visual={<RetryLine scene="retry" />}
      />
      <Code
        id="52-004"
        section={RETRY}
        phase="know"
        title={<>สถานีที่พังสองครั้งแรก</>}
        body={
          <>
            ทุกครั้งที่ถูกเรียก <C>attempts</C> บวกหนึ่ง; สองครั้งแรก <C>throw</C> ครั้งที่สามคืน <C>value 42</C>
          </>
        }
        snippet="lesson"
        lines={[[30, 39]]}
      />
      <Anatomy
        id="52-005"
        section={RETRY}
        phase="parts"
        title={<>กฎอยู่ที่อาร์กิวเมนต์ที่สามของ addNode</>}
        body={<>อ็อบเจกต์ที่สามหลังฟังก์ชันสถานี — ไม่ใช่ในโค้ดสถานี</>}
        pieces={[
          { text: 'builder.addNode(' },
          { text: '"flaky", ', n: 1 },
          { text: '() => {…}, ', n: 2 },
          { text: '{ retryPolicy }', n: 3 },
          { text: ')' },
        ]}
        items={[<>ชื่อสถานี</>, <>ฟังก์ชันสถานี</>, <>อ็อบเจกต์ตัวเลือก: retryPolicy อยู่ที่นี่</>]}
      />
      <Code
        id="52-006"
        section={RETRY}
        phase="parts"
        title={<>สี่ช่องที่ lesson ตั้งไว้</>}
        body={
          <>
            <C>maxAttempts</C>, <C>initialInterval</C>, <C>backoffFactor</C>, <C>jitter</C> — ช่องไหนไม่ใส่
            ก็ได้ค่าเริ่มต้น
          </>
        }
        snippet="lesson"
        lines={[[40, 47]]}
      />
      <Explain
        id="52-007"
        section={RETRY}
        phase="parts"
        title={<>maxAttempts นับครั้งแรกด้วย</>}
        body={<><C>3</C> = ครั้งแรก + ลองใหม่ 2 ครั้ง; ตั้ง <C>2</C> คือได้ลอง 2 ครั้ง ไม่ใช่ 3</>}
        visual={<RetryLine scene="counting" />}
      />
      <Explain
        id="52-008"
        section={RETRY}
        phase="parts"
        title={<>รอนานขึ้นทุกครั้ง: 20 แล้ว 40 มิลลิวินาที</>}
        body={
          <>
            <C>initialInterval</C> 20 คูณ <C>backoffFactor</C> 2; <C>jitter</C> สุ่มบวกลบ — lesson ปิด{' '}
            <C>jitter</C> ไว้
          </>
        }
        visual={<WaitBars waits={WAITS} />}
      />
      <Explain
        id="52-009"
        section={RETRY}
        phase="parts"
        title={<>retryOn: error ไหนได้ลองใหม่</>}
        body={
          <>
            คืน <C>true</C> = ลองใหม่, <C>false</C> = หยุด; ไม่ใส่ = ลองทุก error ยกเว้นที่ LangGraph ห้าม เช่น 401,
            AbortError
          </>
        }
        visual={<ErrorGate />}
      />
      <Example
        id="52-010"
        section={RETRY}
        phase="example"
        title={<>ผลจริง: ลองสามครั้งแล้วผ่าน</>}
        body={
          <>
            สองบรรทัดแรก LangGraph พิมพ์เองตอนลองใหม่; <C>invoke</C> คืน <C>value 42</C> กับ <C>attempts 3</C>
          </>
        }
        snippet="retryRun"
        lines={[[54, 57]]}
      />
      <Error
        id="52-011"
        section={RETRY}
        phase="watchout"
        title={<>try/catch ในสถานี ทำให้ retry ไม่ทำงาน</>}
        blocks={[outputs.swallowed]}
        cause={<>สถานีกลืน error ไว้ <C>try/catch</C> retry จึงไม่เห็น error</>}
        fix={<>ปล่อย <C>throw</C> ออกมา</>}
        visual={<RetryLine scene="swallow" />}
      />
      <Error
        id="52-012"
        section={RETRY}
        phase="watchout"
        title={<>maxAttempts 2 = 2 ครั้ง ไม่ใช่ 3</>}
        blocks={[outputs.attemptCount]}
        cause={
          <>
            <C>maxRetries</C> ของ Part 24 นับเฉพาะครั้งที่ลองใหม่ — <C>maxAttempts</C> นับครั้งแรกด้วย
          </>
        }
        fix={<>อยากได้ 3 ครั้ง ตั้ง 3</>}
        visual={<CountRows />}
      />
      <Error
        id="52-013"
        section={RETRY}
        phase="watchout"
        title={<>retry รันสถานีทั้งก้อน: อีเมลซ้ำ 3 ฉบับ</>}
        blocks={[outputs.emails]}
        cause={<>งานก่อนจุดที่พังถูกรันซ้ำทุกครั้งที่ลองใหม่ — เหมือน resume ใน Part 44</>}
        fix={<>ทำให้รันซ้ำแล้วผลเท่าเดิม (idempotent)</>}
        visual={<RetryLine scene="emails" />}
      />

      {/* ---------------- Topic 2: durability ---------------- */}
      <Topic
        id="52-014"
        section={DURABILITY}
        topic="durability"
        title={<>durability: จด state ตอนไหน</>}
        body={<>จะรอให้จดเสร็จก่อนไปต่อไหม</>}
        visual={<ModeRows />}
      />
      <Code
        id="52-015"
        section={DURABILITY}
        phase="know"
        title={<>durability อยู่ในอาร์กิวเมนต์ที่สองของ invoke</>}
        body={
          <>
            การเขียนใช้เวลา — <C>durability</C> เลือกว่าจะรอไหม; ค่าอยู่ข้าง <C>configurable</C> ไม่อยู่ข้างใน
          </>
        }
        snippet="lesson"
        lines={[[64, 68]]}
        highlight={[[67, 67]]}
      />
      <Explain
        id="52-016"
        section={DURABILITY}
        phase="parts"
        title={<>exit: จดครั้งเดียวตอนจบ</>}
        body={<>ระหว่างรันไม่มีใบเลย — เร็วสุด แต่ถ้าโปรเซสตายกลางทางก็ไม่มีอะไรให้ resume</>}
        visual={<ModeRows highlight="exit" />}
      />
      <Explain
        id="52-017"
        section={DURABILITY}
        phase="parts"
        title={<>async: จดระหว่างรัน ไม่รอ (ค่าเริ่มต้น)</>}
        body={<>ก้าวถัดไปเริ่มได้ทันทีที่สั่งเขียน — invoke อาจคืนค่าก่อนใบสุดท้ายเขียนเสร็จ</>}
        visual={<ModeRows highlight="async" />}
      />
      <Explain
        id="52-018"
        section={DURABILITY}
        phase="parts"
        title={<>sync: รอให้เขียนครบก่อน run จบ</>}
        body={<>ก้าวถัดไปเริ่มได้ระหว่างเขียน แต่ตอนจบรอให้ครบ — ระหว่างรันใบที่ยังไม่เขียนก็ยังหายได้</>}
        visual={<ModeRows highlight="sync" />}
      />
      <Output
        id="52-019"
        section={DURABILITY}
        phase="example"
        title={<>ผลจริง: exit 1, async 3, sync 3</>}
        body={<>กราฟเดียวกันสาม thread; นับ checkpoint ที่เหลือหลังจบ</>}
        snippet="modes"
        notice={PROBE}
      />
      <Error
        id="52-020"
        section={DURABILITY}
        phase="watchout"
        title={<>ไม่มี checkpointer: durability ไม่มีที่เขียน</>}
        blocks={[outputs.noSaver]}
        cause={<>compile โดยไม่ใส่ <C>checkpointer</C> — <C>durability</C> จึงไม่มีอะไรให้เขียน</>}
        fix={<><C>compile({'{ checkpointer }'})</C></>}
        visual={<NoDrawer />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="52-021"
        section="Closing"
        title={<>retryPolicy หรือ durability</>}
        left={<>สถานีพังชั่วคราว → ลองใหม่ที่สถานีเดิม</>}
        right={<>โปรเซสตายหรือ state หาย → resume จาก checkpoint</>}
        takeaway={<>คนละปัญหา ใช้คู่กันได้</>}
      />
      <Summary
        id="52-022"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>retryPolicy</C> ที่ <C>addNode</C></>,
          <><C>maxAttempts</C> + เวลารอ + <C>retryOn</C></>,
          <>retry รันสถานีทั้งก้อน</>,
          <><C>durability</C> สามโหมด</>,
          <>ต่อไป Part 53: embedding</>,
        ]}
      />
      <Sources
        id="52-023"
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
