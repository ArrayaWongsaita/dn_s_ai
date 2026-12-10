import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Nested, Output, Sources, Summary, Topic } from '../components';
import { ForgetRounds, MemoryDesk, SaverLost } from '../visuals/part-19';
import { listings, meta, outputs, topics } from './part-19.data';

const STORE = 'checkpointer: ลิ้นชักเก็บ state';
const KEY = 'thread_id: เลขโต๊ะของบทสนทนา';

export default function Part19() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="19-001"
        section="Opening"
        title={<>ให้ agent จำบทสนทนา</>}
        body={<>จบ Part นี้ agent จะ<B>จำชื่อ</B>ข้ามการเรียกได้ และคุณจะรู้ว่าความจำนั้นอยู่ที่ไหน หายเมื่อไร</>}
      />
      <Explain
        id="19-002"
        section="Opening"
        title={<>Part 15: จบ invoke แล้ว state หาย</>}
        body={<><C>agent.invoke</C> คืน state ของรอบนั้น แต่ไม่ได้เก็บไว้ที่ไหน; invoke ครั้งถัดไปจึงเริ่มจาก state ว่าง</>}
        visual={<ForgetRounds />}
      />
      <Output
        id="19-003"
        section="Opening"
        title={<>ผลจริง: รอบสอง agent ไม่รู้จักชื่อ</>}
        body={<>รอบแรกบอกชื่อ รอบสองถามอีกครั้ง — agent ตอบว่าไม่รู้ (messages 2 ใบ)</>}
        notice={<>ผลจริงจากการทดลอง A — ไม่มี checkpointer</>}
        snippet="probeA"
      />

      {/* ---------------- Topic 1: checkpointer ---------------- */}
      <Topic
        id="19-004"
        section={STORE}
        topic="store"
        title={<>checkpointer: ลิ้นชักเก็บ state</>}
        body={<>ที่เก็บ state ของ agent อยู่ข้างนอกตัว agent</>}
        visual={<MemoryDesk step="drawer" />}
      />
      <Explain
        id="19-005"
        section={STORE}
        phase="know"
        title={<>checkpointer เก็บ state ไว้ข้างนอก</>}
        body={<>ใส่ตอน <C>createAgent</C>; agent เก็บ checkpoint (สำเนา state) ทุกขั้น แล้วโหลดกลับมาตอน invoke ใหม่</>}
        visual={<MemoryDesk step="save" />}
      />
      <Explain
        id="19-006"
        section={STORE}
        phase="parts"
        title={<>สองชิ้นที่ต้องแยกให้ออก</>}
        body={<><C>checkpointer</C> คือช่องที่บอกว่าเก็บที่ไหน; <C>MemorySaver</C> คือตัวเก็บจริงที่ใช้ในบทนี้</>}
        visual={<MemoryDesk step="slot" />}
      />
      <Explain
        id="19-007"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 1: checkpointer</>}
        body={<>ชื่อช่องใน <C>createAgent</C> ที่บอกว่าจะเก็บ state ที่ไหน — ข้างในจะเป็น RAM หรือฐานข้อมูลก็ได้</>}
        visual={<MemoryDesk step="slot" highlight="checkpointer" />}
      />
      <Explain
        id="19-008"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 2: MemorySaver</>}
        body={<><C>checkpointer</C> ตัวหนึ่งที่เก็บ checkpoint ไว้ใน RAM ของโปรเซส (โปรแกรมที่กำลังรัน); ปิดโปรเซสแล้วหาย เหมาะกับการทดลอง</>}
        visual={<MemoryDesk step="saver" />}
      />
      <Code
        id="19-009"
        section={STORE}
        phase="example"
        title={<>สร้าง agent พร้อม checkpointer</>}
        body={<>import <C>MemorySaver</C> แล้วเพิ่มช่อง <C>checkpointer</C> ตอน <C>createAgent</C> — บรรทัดเดียว</>}
        snippet="lesson"
        lines={[[2, 2], [18, 23]]}
        highlight={[[22, 22]]}
      />

      <Error
        id="19-010"
        section={STORE}
        phase="watchout"
        title={<>สร้าง agent ใหม่ทุกครั้ง</>}
        symptom={<>agent ลืมชื่อเงียบ ๆ</>}
        cause={<><C>new MemorySaver()</C> ใหม่ = ที่เก็บใหม่ ว่างเปล่า</>}
        fix={<>สร้าง agent ครั้งเดียว แล้วใช้ตัวเดิมทุกครั้ง</>}
        visual={<SaverLost mode="new" />}
      />
      <Output
        id="19-011"
        section={STORE}
        phase="watchout"
        title={<>ของจริง: MemorySaver ใหม่ก็ลืม</>}
        body={<>รอบสองใช้บทสนทนาเดิม แต่ <C>MemorySaver</C> คนละก้อน; messages มี 2 ใบ</>}
        notice={<>ผลจริงจากการทดลอง C — ตัดข้อความยาวด้วย …</>}
        snippet="probeC"
      />
      <Error
        id="19-012"
        section={STORE}
        phase="watchout"
        title={<>ปิดโปรเซสแล้วหวังว่ายังจำได้</>}
        symptom={<>เปิดโปรเซสใหม่ agent ลืมทุกอย่าง</>}
        cause={<><C>MemorySaver</C> อยู่ใน RAM; ปิดโปรเซสคือหาย</>}
        fix={<>เก็บลงฐานข้อมูล เช่น <C>Postgres</C> (Part 21)</>}
        visual={<SaverLost mode="restart" />}
      />
      <Output
        id="19-013"
        section={STORE}
        phase="watchout"
        title={<>ของจริง: คนละโปรเซส = คนละความจำ</>}
        body={<>รัน <C>save</C> แล้วรัน <C>ask</C> คนละโปรเซส; รอบ <C>ask</C> มี 2 ใบ</>}
        notice={<>ผลจริงจากการทดลอง D — คนละโปรเซส; ตัดข้อความยาวด้วย …</>}
        snippet="probeD"
      />

      {/* ---------------- Topic 2: thread_id ---------------- */}
      <Topic
        id="19-014"
        section={KEY}
        topic="key"
        title={<>thread_id: เลขโต๊ะของบทสนทนา</>}
        body={<>บอก checkpointer ว่า state นี้เป็นของบทสนทนาไหน</>}
        visual={<MemoryDesk step="tag" />}
      />
      <Explain
        id="19-015"
        section={KEY}
        phase="know"
        title={<>thread_id คือเลขโต๊ะของบทสนทนา</>}
        body={<>thread คือบทสนทนาหนึ่งชุด; ใช้ <C>thread_id</C> ค่าเดิมทุกครั้งเพื่อคุยต่อ, เปลี่ยนค่าเมื่อเริ่มเรื่องใหม่</>}
        visual={<MemoryDesk step="tag" highlight="tag" />}
      />
      <Explain
        id="19-016"
        section={KEY}
        phase="parts"
        title={<>thread_id อยู่ข้างใน configurable</>}
        body={<><C>config</C> คือ object ที่ส่งเป็นอาร์กิวเมนต์ที่สองของ <C>invoke</C>; <C>thread_id</C> ต้องอยู่ในช่อง <C>configurable</C> ข้างใน</>}
        visual={<Nested levels={['config', 'configurable', 'thread_id: "memory-demo-1"']} highlight={2} />}
      />
      <Code
        id="19-017"
        section={KEY}
        phase="example"
        title={<>ครั้งแรก: สร้าง config แล้วส่งตอน invoke</>}
        body={<>สร้าง <C>config</C> ครั้งเดียว; ส่งเป็นอาร์กิวเมนต์ที่สองของ <C>invoke</C> — บทสนทนานี้เริ่มแล้ว</>}
        snippet="lesson"
        lines={[[25, 32]]}
        highlight={[[26, 26], [30, 30]]}
      />
      <Code
        id="19-018"
        section={KEY}
        phase="example"
        title={<>ครั้งที่สอง: ใช้ config เดิม</>}
        body={<>ไม่ได้ส่ง history เอง; checkpointer โหลด 2 ใบแรกกลับมาให้ก่อนตอบ</>}
        snippet="lesson"
        lines={[[34, 41]]}
        highlight={[[37, 37]]}
      />
      <Output
        id="19-019"
        section={KEY}
        phase="example"
        title={<>ผลจริง: จำชื่อได้ และ thread มี 4 ใบ</>}
        body={<>รอบแรก 2 ใบ บวกรอบสอง 2 ใบ = 4; agent ตอบชื่อที่บอกไว้ได้</>}
        snippet="lesson"
      />

      <Error
        id="19-020"
        section={KEY}
        phase="watchout"
        title={<>ลืมส่ง config</>}
        symptom={<>Error: <C>missing a required "thread_id"</C></>}
        cause={<>checkpointer ไม่รู้ว่า state เป็นของ thread ไหน</>}
        fix={<>ส่ง <C>config</C> ที่มี <C>thread_id</C> ใน <C>configurable</C></>}
        visual={<MemoryDesk step="notag" />}
      />
      <Output
        id="19-021"
        section={KEY}
        phase="watchout"
        title={<>ของจริง: error บอกว่าขาด thread_id</>}
        body={<>ข้อความเต็มบอกให้ใส่ <C>thread_id</C> ใน <C>configurable</C></>}
        notice={<>ผลจริงจากการทดลอง B — ตัด stack trace และข้อความท้ายด้วย …</>}
        snippet="probeB"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="19-022"
        section="Closing"
        title={<>MemorySaver หรือ Postgres</>}
        left={<><C>MemorySaver</C>: RAM, หายเมื่อปิดโปรเซส</>}
        right={<><C>Postgres</C>: อยู่ข้ามโปรเซส (Part 21)</>}
        takeaway={<>เริ่มด้วย MemorySaver; ใช้จริงเปลี่ยนเป็น Postgres</>}
      />
      <Explain
        id="19-023"
        section="Closing"
        title={<>ลิ้นชักกับเลขโต๊ะใช้ได้ถึงไหน</>}
        body={<>พนักงานจริงจำหน้าได้โดยไม่ต้องมีเลขโต๊ะ; แต่โค้ดไม่รู้จักใคร จึงต้องส่ง <C>thread_id</C> เดิมทุกครั้ง</>}
      />
      <Summary
        id="19-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>checkpointer</C> ตอน <C>createAgent</C></>,
          <><C>MemorySaver</C> เก็บใน RAM</>,
          <>ส่ง <C>config</C> + <C>thread_id</C> เดิม</>,
          <>agent จำชื่อข้าม invoke</>,
          <>ต่อไป Part 20: หลาย thread</>,
        ]}
      />
      <Sources
        id="19-025"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain docs: Short-term memory — checkpointer, thread (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents — createAgent, thread_id, AgentState (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph docs: Persistence — MemorySaver in RAM (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph docs: Checkpointers — thread_id in configurable (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
