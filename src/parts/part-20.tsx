import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { Drawer, History, ReadPath, Snapshot } from '../visuals/part-20';
import { listings, meta, outputs, topics } from './part-20.data';

const TABLE = 'thread_id: หลายบทสนทนา ลิ้นชักเดียว';
const READ = 'getState: เปิดดู state ของ thread';
const HISTORY = 'getStateHistory: ทุก checkpoint ของ thread';

export default function Part20() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="20-001"
        section="Opening"
        title={<>หลาย thread และการอ่าน state</>}
        body={<>จบ Part นี้ คุณเปิดหลายบทสนทนาใน checkpointer ก้อนเดียวได้ และเปิดดูได้ว่ามันเก็บอะไรไว้ให้แต่ละ thread</>}
      />
      <Explain
        id="20-002"
        section="Opening"
        title={<>Part 19: ลิ้นชักของบทสนทนาเดียว</>}
        body={<>ใส่ checkpointer กับ thread_id แล้ว agent คุยต่อได้เอง เราไม่ต้องส่ง history ไปให้ทุกครั้ง</>}
        visual={<Drawer step="one" />}
      />
      <Focus
        id="20-003"
        section="Opening"
        title={<>แอปจริงมีหลายคนคุยพร้อมกัน</>}
        body={<>หนึ่งโปรเซส สองลูกค้า ลิ้นชักเดียวกัน — อะไรบอกว่าใบไหนเป็นของบทสนทนาไหน</>}
      />

      {/* ---------------- Topic 1: one drawer, many threads ---------------- */}
      <Topic id="20-004" section={TABLE} topic="table" title={<>{TABLE}</>} body={<>ลิ้นชักเดิม แยกช่องตาม thread_id</>} visual={<Drawer step="two" />} />
      <Explain
        id="20-005"
        section={TABLE}
        phase="know"
        title={<>thread_id เดิมได้ช่องเดิม ค่าใหม่ได้ช่องว่าง</>}
        body={<>ลิ้นชักแยกช่องตาม thread_id: ค่าเดิมโหลดของเดิม ค่าใหม่เริ่มจากช่องที่ยังว่าง</>}
        visual={<Drawer step="trace" />}
      />
      <Code
        id="20-006"
        section={TABLE}
        phase="know"
        title={<>เพิ่มอีกก้อนเดียว: config ที่สอง</>}
        body={<>thread_id อยู่ใน config ไม่ได้อยู่ใน messages โค้ด agent และลูปข้างในไม่ต้องแก้</>}
        snippet="lesson"
        lines={[[23, 24], [26, 29]]}
        highlight={[[23, 24]]}
      />
      <Example
        id="20-007"
        section={TABLE}
        phase="example"
        title={<>ผลจริง: สอง thread ไม่ปนกัน</>}
        body={<>ทั้งสอง thread ถามว่า “ฉันชื่ออะไร” เหมือนกัน แต่ละ thread ตอบชื่อของตัวเอง</>}
        snippet="threads"
        lines={[[23, 24], [45, 46]]}
        notice={<>ผลรันจริง lesson 22 — ตัดตรงกลางด้วย …</>}
      />
      <Error
        id="20-008"
        section={TABLE}
        phase="watchout"
        title={<>thread_id เดียวกันสองคน: ช่องเดียว</>}
        symptom={<>คนที่สองถามชื่อ ได้ชื่อของคนแรก</>}
        cause={<>thread_id เดียวกันคือช่องเดียวกัน สองคนจึงรวมกัน</>}
        fix={<>หนึ่งบทสนทนา หนึ่ง thread_id</>}
        visual={<Drawer step="shared" />}
      />
      <Output
        id="20-009"
        section={TABLE}
        phase="watchout"
        title={<>ของจริง: คนที่สองได้ชื่อของคนแรก</>}
        body={<>ใช้ thread_id เดิมกับคำถามของอีกคน คำตอบจึงเป็นของคนแรก</>}
        snippet="probeA"
        notice={<>ผลจริงจากโค้ดทดลอง A — ** คือ markdown จากโมเดล</>}
      />
      <Error
        id="20-010"
        section={TABLE}
        phase="watchout"
        title={<>ออก thread_id ใหม่ทุกครั้ง: ลิ้นชักว่าง</>}
        symptom={<>ทุก invoke เหมือนเริ่มบทสนทนาใหม่</>}
        cause={<>thread_id ใหม่คือช่องที่ยังไม่มี checkpoint</>}
        fix={<>สร้างครั้งเดียว แล้วใช้ซ้ำทุกเทิร์น</>}
        visual={<Drawer step="newid" />}
      />
      <Output
        id="20-011"
        section={TABLE}
        phase="watchout"
        title={<>ของจริง: รอบสอง agent ไม่รู้จักเรา</>}
        body={<>ไม่มี error ไม่มีคำเตือน คำตอบเหมือนเพิ่งคุยกับคนแปลกหน้า</>}
        snippet="probeH"
        notice={<>ผลจริงจากโค้ดทดลอง H — ตัดข้อความยาวด้วย …</>}
      />

      {/* ---------------- Topic 2: read the state ---------------- */}
      <Topic id="20-012" section={READ} topic="read" title={<>{READ}</>} body={<>อ่านจากลิ้นชัก ไม่ต้องถามโมเดล</>} visual={<Snapshot step="full" />} />
      <Explain
        id="20-013"
        section={READ}
        phase="know"
        title={<>getState = ใบล่าสุดของ thread นั้น</>}
        body={<>เรียกด้วย config ตัวเดียวกับ invoke แล้วได้การ์ด StateSnapshot หนึ่งใบ อ่านจากลิ้นชัก ไม่เรียกโมเดล</>}
        visual={<Snapshot step="open" />}
      />
      <Explain
        id="20-014"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 1: เมธอดอยู่บน agent.graph</>}
        body={<><C>agent.graph</C> คือกราฟที่ compile แล้ว <C>getState</C> ไม่ได้อยู่บนผลของ <C>invoke</C></>}
        visual={<Snapshot step="graph" />}
      />
      <Explain
        id="20-015"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 2: state อยู่ใน values</>}
        body={<>messages อยู่ใน <C>values</C> ไม่ได้อยู่ที่ตัวการ์ด จึงต้องอ่าน <C>state.values.messages</C></>}
        visual={<Snapshot step="values" />}
      />
      <Explain
        id="20-016"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 3: next บอกว่าจบหรือยัง</>}
        body={<><C>next: []</C> แปลว่ากราฟทำจบแล้ว ถ้ามีชื่อขั้นแปลว่ายังค้างที่ขั้นนั้น</>}
        visual={<Snapshot step="next" />}
      />
      <Example
        id="20-017"
        section={READ}
        phase="example"
        title={<>ผลจริง: thread A มี 4 messages</>}
        body={<>สามบรรทัดนี้เรียก getState แล้วนับ messages ที่อยู่ใน values</>}
        snippet="count"
        lines={[[49, 51]]}
        notice={<>ผลรันจริง lesson 22 — ตัดบรรทัดอื่นด้วย …</>}
      />
      <Example
        id="20-018"
        section={READ}
        phase="example"
        title={<>อ่าน state ใช้ 3 ms, invoke ใช้ 3,005 ms</>}
        body={<>ไม่ต้อง invoke ใหม่: getState อ่านจากลิ้นชักตรง ๆ</>}
        snippet="readState"
        lines={[[26, 26], [29, 33]]}
      />
      <Error
        id="20-019"
        section={READ}
        phase="watchout"
        title={<>ลืม .values: ได้ undefined</>}
        symptom={<><C>state.messages</C> พิมพ์ออกมาเป็น <C>undefined</C></>}
        cause={<>messages อยู่ใน <C>state.values.messages</C></>}
        fix={<>อ่าน <C>state.values.messages</C></>}
        visual={<ReadPath />}
      />
      <Output
        id="20-020"
        section={READ}
        phase="watchout"
        title={<>ของจริง: บรรทัดที่ถูกกับบรรทัดที่ผิด</>}
        body={<>บรรทัดแรกอ่านถูกชั้น บรรทัดที่สองลืม <C>.values</C> จึงได้ <C>undefined</C></>}
        snippet="probeC1"
        notice={<>ผลจริงจากโค้ดทดลอง C (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="20-021"
        section={READ}
        phase="watchout"
        title={<>thread_id พิมพ์ผิด: ช่องเปล่า</>}
        symptom={<>values เป็น <C>{'{}'}</C> แล้ว <C>.length</C> พังเป็น TypeError</>}
        cause={<>ไม่มี checkpoint ของ thread_id นั้นให้อ่าน</>}
        fix={<>เก็บ thread_id ไว้ในตัวแปรเดียว</>}
        visual={<Drawer step="typo" />}
      />
      <Output
        id="20-022"
        section={READ}
        phase="watchout"
        title={<>ของจริง: ไม่มีใครบอกว่าผิด thread</>}
        body={<>ร้านจริงมีคนทักว่าหยิบผิดช่อง ที่นี่เงียบแล้วโปรแกรมพัง</>}
        snippet="probeC2"
        notice={<>ผลจริงจากโค้ดทดลอง C — ตัด stack trace ด้วย … (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: every checkpoint ---------------- */}
      <Topic id="20-023" section={HISTORY} topic="history" title={<>{HISTORY}</>} body={<>ทุกใบที่ลิ้นชักเก็บไว้ ไม่ใช่แค่ใบล่าสุด</>} visual={<History step="cards" />} />
      <Explain
        id="20-024"
        section={HISTORY}
        phase="know"
        title={<>หนึ่ง invoke เขียน checkpoint หลายใบ</>}
        body={<>กราฟทำกี่ขั้นก็เขียนใบนั้น: รอบที่จบในขั้นเดียวได้ 3 ใบ รอบที่มี tool call ได้มากกว่า</>}
        visual={<History step="count" />}
      />
      <Output
        id="20-025"
        section={HISTORY}
        phase="know"
        title={<>ของจริง: 6 ใบ เรียงจากใหม่ไปเก่า</>}
        body={<>สองรอบของ thread A: step ไล่ลงจาก 4 ถึง -1 ใบแรกที่พิมพ์คือใบใหม่สุด</>}
        snippet="lessonHistory"
        notice={<>ผลรันจริง lesson 22 — ตัดบรรทัดบนด้วย …</>}
      />
      <Explain
        id="20-026"
        section={HISTORY}
        phase="parts"
        title={<>for await: ได้มาทีละใบ ไม่ใช่ array</>}
        body={<>getStateHistory คืน async iterable ต้องใช้ <C>for await … of</C> ไม่มี <C>.length</C> ไม่มี <C>.at</C></>}
        visual={<History step="await" />}
      />
      <Code
        id="20-027"
        section={HISTORY}
        phase="parts"
        title={<>อ่าน step กับ next จากแต่ละใบ</>}
        body={<>แต่ละใบเป็นการ์ดแบบเดียวกับ <C>getState</C>: <C>snapshot.metadata?.step</C> บอกขั้น <C>snapshot.next</C> บอกว่าตอนนั้นยังค้างอะไร</>}
        snippet="lesson"
        lines={[[53, 56]]}
      />
      <Output
        id="20-028"
        section={HISTORY}
        phase="example"
        title={<>ของจริง: 8 ใบ ใบแรกคือใบใหม่สุด</>}
        body={<>เก็บทุกใบลง array แล้วอ่านหัวกับท้าย: ใบแรกคือ step 6 ใบสุดท้ายคือ step -1</>}
        snippet="historyArray"
        notice={<>ผลจริงจากโค้ดทดลอง G (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="20-029"
        section={HISTORY}
        phase="watchout"
        title={<><C>.at(0)</C> คือใบใหม่สุด ไม่ใช่ตอนเริ่ม</>}
        symptom={<>อ่านการ์ดใบแรกเป็นตอนเริ่ม จึงสรุปว่า thread เพิ่งเริ่ม</>}
        cause={<>getStateHistory เรียงใหม่ → เก่า</>}
        fix={<>จำทิศทาง หรือ <C>reverse()</C> ก่อนอ่าน</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="20-030"
        section="Closing"
        title={<>getState หรือ getStateHistory</>}
        left={<>ใบล่าสุด ใบเดียว: ใช้ในแอปจริง</>}
        right={<>ทุกใบ ใหม่ → เก่า: ใช้ตอน debug</>}
        takeaway={<>สงสัยว่ามาถึงตรงนี้ได้อย่างไร ค่อยไล่ history</>}
      />
      <Explain
        id="20-031"
        section="Closing"
        title={<>ลิ้นชักเปรียบเทียบได้ถึงไหน</>}
        body={<>ร้านจริงมีคนทักว่าหยิบผิดช่อง แต่ checkpointer ไม่มีใครทัก: thread_id ผิดได้ช่องว่างเงียบ ๆ</>}
      />
      <Summary
        id="20-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>หลาย thread ใน checkpointer เดียว</>,
          <>อ่าน state ด้วย <C>getState</C></>,
          <>ไล่ทุก checkpoint ด้วย <C>getStateHistory</C></>,
          <>thread_id ผิด = ช่องเปล่า ไม่มี error</>,
        ]}
      />
      <Summary
        id="20-033"
        section="Closing"
        title={<>ต่อจากนี้</>}
        items={[
          <><C>MemorySaver</C> อยู่ใน RAM: ปิดโปรเซสแล้วหาย</>,
          <>Part 21 ย้ายลิ้นชักลง <C>Postgres</C></>,
          <>thread_id เดิมใช้ต่อได้หลังรีสตาร์ท</>,
        ]}
      />
      <Sources
        id="20-034"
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
