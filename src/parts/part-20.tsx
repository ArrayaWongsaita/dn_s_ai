import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Drawer, History, Snapshot, StepList } from '../visuals/part-20';
import { listings, meta, outputs, topics } from './part-20.data';

const TABLE = 'thread_id: หลายโต๊ะ ลิ้นชักเดียว';
const READ = 'getState: เปิดดูช่องของโต๊ะนั้น';
const HISTORY = 'getStateHistory: ทุกใบที่ลิ้นชักเก็บ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part20() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="20-001"
        section="Opening"
        title={<>หลาย thread และตรวจ state</>}
        body={<>จบ Part นี้ คุณคุยหลายโต๊ะพร้อมกันในลิ้นชักเดียวได้ และเปิดดูได้ว่าลิ้นชักเก็บอะไรไว้ให้แต่ละโต๊ะ</>}
      />
      <Explain
        id="20-002"
        section="Opening"
        title={<>Part 19: ลิ้นชักของโต๊ะเดียว</>}
        body={<>ใส่ <C>checkpointer</C> กับเลขโต๊ะแล้ว agent คุยต่อได้เอง เราไม่ต้องส่ง history ไปให้</>}
        visual={<Drawer step="one" />}
      />
      <Explain
        id="20-003"
        section="Opening"
        title={<>วันนี้มีสองโต๊ะพร้อมกัน</>}
        body={<>สองโต๊ะถามเรื่องเดียวกันในโปรเซสเดียว ต้องไม่ปนกัน และเราอยากเปิดดูด้วยว่าเก็บอะไรไว้</>}
        visual={<Drawer step="two" />}
      />

      {/* ---------------- Topic 1: many tables, one drawer ---------------- */}
      <Topic id="20-004" section={TABLE} topic="table" title={<>thread_id: หลายโต๊ะ ลิ้นชักเดียว</>} body={<>ลิ้นชักเดิม แยกช่องตามเลขโต๊ะ</>} visual={<Drawer step="two" />} />
      <Explain
        id="20-005"
        section={TABLE}
        phase="know"
        title={<>เลขโต๊ะเดิม ช่องเดิม</>}
        body={<>Part 19 มีโต๊ะเดียว ตอนนี้ลิ้นชักเดิมแยกช่องตามเลขโต๊ะ: เลขเดิมได้ช่องเดิม เลขใหม่ได้ช่องว่าง — เลขโต๊ะอยู่ที่ <C>config</C></>}
        visual={<Drawer step="trace" />}
      />
      <Code
        id="20-006"
        section={TABLE}
        phase="know"
        title={<>เพิ่มมาอีกก้อนเดียว: config ที่สอง</>}
        body={<>เลขโต๊ะของอีกโต๊ะอยู่ใน <C>config</C> อีกก้อน ไม่ต้องแก้ <C>messages</C> หรือลูปของ agent</>}
        snippet="lesson"
        lines={[[23, 24], [26, 29]]}
        highlight={[[23, 23]]}
      />
      <Example
        id="20-007"
        section={TABLE}
        phase="example"
        title={<>ผลจริง: สองโต๊ะไม่ปนกัน</>}
        body={<>ถามชื่อที่โต๊ะไหน ได้ชื่อของโต๊ะนั้น ทั้งสองรอบถามว่า "ฉันชื่ออะไร" เหมือนกัน</>}
        snippet="threads"
        lines={[[36, 39], [45, 46]]}
        notice={<>ผลรันจริง lesson 22 — ตัดผลรันที่เหลือด้วย …</>}
      />
      <Explain
        id="20-008"
        section={TABLE}
        phase="watchout"
        title={<>ต่อไป: สองจุดที่ทำให้ช่องปนหรือว่าง</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="20-009"
        section={TABLE}
        phase="watchout"
        title={<>เลขโต๊ะเดียวกันสองคน: ช่องปนกัน</>}
        symptom={<>คนที่สองถามชื่อ ได้ชื่อของคนแรก</>}
        cause={<>เลขโต๊ะเดียวกันคือช่องเดียวกัน</>}
        fix={<>หนึ่งบทสนทนา หนึ่งเลขโต๊ะ</>}
        visual={<Drawer step="shared" />}
      />
      <Output
        id="20-010"
        section={TABLE}
        phase="watchout"
        title={<>ของจริง: คนที่สองได้ชื่อของคนแรก</>}
        body={<>โปรแกรมใช้เลขโต๊ะเดิมกับคำถามของอีกคน คำตอบจึงเป็นของคนแรก</>}
        notice={<>ผลจริงจากโค้ดทดลอง A — ** คือ markdown จากโมเดล (ไม่อยู่ใน repo)</>}
        snippet="probeA"
      />
      <Error
        id="20-011"
        section={TABLE}
        phase="watchout"
        title={<>ออกเลขโต๊ะใหม่ทุกครั้ง: ช่องว่างเสมอ</>}
        symptom={<>ทุก invoke เริ่มบทสนทนาใหม่</>}
        cause={<>เลขโต๊ะใหม่คือช่องใหม่ที่ยังไม่มีใบสั่ง</>}
        fix={<>สร้างครั้งเดียวแล้วใช้ซ้ำทุกเทิร์น</>}
        visual={<Drawer step="newid" />}
      />
      <Output
        id="20-012"
        section={TABLE}
        phase="watchout"
        title={<>ของจริง: โต๊ะใหม่ตอบว่าไม่รู้จักเรา</>}
        body={<>การออกเลขโต๊ะทุกครั้งทำให้ความจำไม่ต่อเนื่อง ไม่มี error ให้เห็น</>}
        notice={<>ผลจริงจากโค้ดทดลอง H — ตัดข้อความยาวด้วย …</>}
        snippet="probeH"
      />

      {/* ---------------- Topic 2: getState ---------------- */}
      <Topic id="20-013" section={READ} topic="read" title={<>getState: เปิดดูช่องของโต๊ะนั้น</>} body={<>อ่านของที่เก็บไว้ ไม่ต้องถามโมเดล</>} visual={<Snapshot step="full" />} />
      <Explain
        id="20-014"
        section={READ}
        phase="know"
        title={<>getState = ใบล่าสุดของช่องนั้น</>}
        body={<>ได้การ์ด <C>StateSnapshot</C>: <C>values</C> คือของจริง <C>next</C> บอกว่าจบหรือยัง — อ่านจากลิ้นชัก ไม่ได้ถามโมเดลใหม่</>}
        visual={<Snapshot step="open" />}
      />
      <Example
        id="20-015"
        section={READ}
        phase="know"
        title={<>สามบรรทัดที่เปิดดู state</>}
        body={<><C>getState</C> ใช้ <C>config</C> ตัวเดิม แล้ว <C>messages</C> อยู่ใน <C>values</C></>}
        snippet="count"
        lines={[[49, 51]]}
        notice={<>ผลรันจริง lesson 22 — ตัดบรรทัดอื่นด้วย …</>}
      />
      <Explain
        id="20-016"
        section={READ}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ state</>}
        body={<>ที่อยู่ของเมธอด ที่เก็บข้อความ และธงว่าจบหรือยัง</>}
        visual={<StepList steps={['1 agent.graph', '2 values', '3 next']} />}
      />
      <Explain
        id="20-017"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 1: เมธอดอยู่บน agent.graph</>}
        body={<><C>agent.graph</C> คือกราฟที่ compile แล้ว <C>getState</C> ไม่ได้อยู่บนผลของ <C>invoke</C></>}
        visual={<Snapshot step="graph" />}
      />
      <Explain
        id="20-018"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 2: ข้อความอยู่ใน state.values</>}
        body={<>snapshot มีช่อง <C>values</C> ที่เก็บ state จริง <C>messages</C> อยู่ในนั้น ไม่ได้อยู่ที่ตัว snapshot</>}
        visual={<Snapshot step="values" />}
      />
      <Explain
        id="20-019"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 3: state.next บอกว่าจบหรือยัง</>}
        body={<><C>next: []</C> แปลว่ากราฟทำจบแล้ว ถ้ามีชื่อขั้นแปลว่ายังค้างอยู่ที่ขั้นนั้น</>}
        visual={<Snapshot step="next" />}
      />
      <Example
        id="20-020"
        section={READ}
        phase="example"
        title={<>ตัวอย่างจริง: ดึงคำตอบล่าสุดจาก state</>}
        body={<>ไม่ต้อง <C>invoke</C> ใหม่ — อ่านใช้ 3 ms, invoke ใช้ 3,005 ms</>}
        snippet="readState"
        lines={[[26, 26], [29, 31]]}
        highlight={[[26, 26]]}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) — ผลจริงจาก probe F</>}
      />
      <Explain
        id="20-021"
        section={READ}
        phase="watchout"
        title={<>ต่อไป: สองจุดที่อ่าน state ผิด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="20-022"
        section={READ}
        phase="watchout"
        title={<>ลืม .values: ได้ undefined</>}
        symptom={<><C>state.messages</C> พิมพ์ออกมาเป็น <C>undefined</C></>}
        cause={<>ข้อความอยู่ใน <C>state.values.messages</C></>}
        fix={<>อ่าน <C>state.values.messages</C></>}
        visual={<Snapshot step="wrong" />}
      />
      <Output
        id="20-023"
        section={READ}
        phase="watchout"
        title={<>ของจริง: บรรทัดที่ถูกกับบรรทัดที่ผิด</>}
        body={<>บรรทัดแรกอ่านถูกชั้น บรรทัดที่สองลืม <C>.values</C> จึงได้ <C>undefined</C></>}
        notice={<>ผลจริงจากโค้ดทดลอง C (ไม่อยู่ใน repo)</>}
        snippet="probeC1"
      />
      <Error
        id="20-024"
        section={READ}
        phase="watchout"
        title={<>เลขโต๊ะพิมพ์ผิด: ได้ช่องเปล่า</>}
        symptom={<><C>values</C> เป็น <C>{'{}'}</C> แล้ว <C>.length</C> พังเป็น TypeError</>}
        cause={<>เลขโต๊ะผิดยังไม่มี checkpoint ให้อ่าน</>}
        fix={<>พิมพ์ให้ตรง หรือเก็บในตัวแปรเดียว</>}
        visual={<Drawer step="typo" />}
      />
      <Output
        id="20-025"
        section={READ}
        phase="watchout"
        title={<>ของจริง: ไม่มีใครบอกว่าผิดโต๊ะ</>}
        body={<>ร้านจริงมีคนทักว่าหยิบผิดช่อง ที่นี่เงียบแล้วโปรแกรมพัง</>}
        notice={<>ผลจริงจากโค้ดทดลอง C — ตัด stack trace ด้วย … (ไม่อยู่ใน repo)</>}
        snippet="probeC2"
      />

      {/* ---------------- Topic 3: getStateHistory ---------------- */}
      <Topic id="20-026" section={HISTORY} topic="history" title={<>getStateHistory: ทุกใบที่ลิ้นชักเก็บ</>} body={<>ไม่ใช่แค่ใบล่าสุด</>} visual={<History step="cards" />} />
      <Explain
        id="20-027"
        section={HISTORY}
        phase="know"
        title={<>หนึ่งการ invoke เก็บหลายใบ</>}
        body={<>ลิ้นชักเก็บสำเนาทุกขั้น ไม่ใช่ใบเดียว: 2 ครั้งใน lesson = 6 ใบ</>}
        visual={<History step="count" />}
      />
      <Output
        id="20-028"
        section={HISTORY}
        phase="know"
        title={<>ของจริง: 6 ใบ เรียงใหม่สุดไปเก่าสุด</>}
        body={<>step ลดจาก 4 ลงถึง -1 ใบแรกที่ได้คือใบใหม่สุด</>}
        notice={<>ผลรันจริง lesson 22 — ตัดบรรทัดบนด้วย …</>}
        snippet="lessonHistory"
      />
      <Explain
        id="20-029"
        section={HISTORY}
        phase="parts"
        title={<>ต่อไป: สองสิ่งที่ต้องอ่านให้ออก</>}
        body={<>วิธีไล่ทั้งกอง และของที่อยู่บนใบแต่ละใบ</>}
        visual={<StepList steps={['1 for await', '2 step + next']} />}
      />
      <Explain
        id="20-030"
        section={HISTORY}
        phase="parts"
        title={<>ชิ้นที่ 1: getStateHistory ไม่ใช่ array</>}
        body={<>มันคืนของมาทีละใบ ไม่ใช่ array — ต้องใช้ <C>for await … of</C> ไม่มี <C>.length</C> หรือ <C>.at</C></>}
        visual={<History step="await" />}
      />
      <Explain
        id="20-031"
        section={HISTORY}
        phase="parts"
        title={<>ชิ้นที่ 2: ทุกใบมีการ์ดเหมือน getState</>}
        body={<>แต่ละใบเป็น StateSnapshot: <C>metadata.step</C> บอกขั้น <C>next</C> บอกว่าตอนนั้นค้างอะไร</>}
        visual={<History step="step" />}
      />
      <Example
        id="20-032"
        section={HISTORY}
        phase="example"
        title={<>ตัวอย่างจริง: เก็บทุกใบลง array แล้วอ่าน</>}
        body={<>ลูปเดียวเก็บทุกใบ แล้วพิมพ์สิ่งที่ได้</>}
        snippet="historyArray"
        lines={[[25, 27], [32, 32]]}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) — ผลจริงจาก probe G · 2 ครั้งได้ 8 ใบ</>}
      />
      <Error
        id="20-033"
        section={HISTORY}
        phase="watchout"
        title={<>ใบแรกคือใบใหม่สุด</>}
        symptom={<><C>.at(0)</C> ถูกอ่านเป็นตอนเริ่ม และ <C>.at(-1)</C> เป็นล่าสุด</>}
        cause={<>getStateHistory เรียงใหม่ → เก่า</>}
        fix={<>จำทิศทาง หรือ <C>reverse()</C> ก่อนอ่าน</>}
        visual={<History step="order" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="20-034"
        section="Closing"
        title={<>getState หรือ getStateHistory</>}
        left={<>ใบล่าสุด ใบเดียว — ใช้ในแอปจริง</>}
        right={<>ทุกใบ ใหม่ → เก่า — ใช้ตอน debug</>}
        takeaway={<>สงสัยว่ามาถึงตรงนี้ได้อย่างไร ค่อยไล่ history</>}
        visual={<History step="cards" />}
      />
      <Summary
        id="20-035"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>หลายโต๊ะในลิ้นชักเดียว</>,
          <>เปิดดู state ด้วย <C>getState</C></>,
          <>ไล่ทุกใบด้วย <C>getStateHistory</C></>,
        ]}
      />
      <Summary
        id="20-036"
        section="Closing"
        title={<>ต่อจากนี้</>}
        items={[
          <><C>MemorySaver</C> อยู่ใน RAM — ปิดโปรเซสแล้วหาย</>,
          <>Part 21 เก็บลิ้นชักลง <C>Postgres</C></>,
          <>เลขโต๊ะเดิมใช้ต่อได้หลังรีสตาร์ท</>,
        ]}
      />
      <Sources
        id="20-037"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph docs: Checkpointers — thread_id, getState, getStateHistory (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph docs: Persistence — MemorySaver เก็บใน RAM (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents — invoke, thread_id, AgentState (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain docs: Short-term memory — thread คือหนึ่งบทสนทนา (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
