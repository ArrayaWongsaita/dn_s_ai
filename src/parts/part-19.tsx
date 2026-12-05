import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { MemoryDesk, Stack } from '../visuals/part-19';
import { listings, meta, outputs, topics } from './part-19.data';

const STORE = 'checkpointer: ลิ้นชักเก็บ state';
const KEY = 'thread_id: เลขโต๊ะของบทสนทนา';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part19() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="19-001"
        section="Opening"
        title={<>ให้ agent จำบทสนทนา</>}
        body={<>จบ Part นี้ คุณทำให้ agent <B>จำชื่อ</B> ข้ามการเรียกได้ และรู้ว่าความจำอยู่ที่ไหน หายเมื่อไร</>}
      />
      <Explain
        id="19-002"
        section="Opening"
        title={<>Part 15: จบงานแล้ว state หาย</>}
        body={<>agent.invoke คืน state ของงานนั้น; พอ invoke ใหม่ เริ่มจากศูนย์ เพราะไม่มีอะไรเก็บ state ไว้</>}
        visual={<MemoryDesk step="forget" />}
      />
      <Output
        id="19-003"
        section="Opening"
        title={<>ผลจริง: ถามชื่ออีกครั้ง agent ไม่รู้</>}
        body={<>ไม่มีที่เก็บ state — รอบสองมีแค่ 2 ใบ agent จึงตอบว่าไม่รู้ชื่อ ทั้งที่เพิ่งบอกไป</>}
        notice={<>ผลจริงทดลอง A — ไม่มี checkpointer</>}
        snippet="probeA"
      />

      {/* ---------------- Topic 1: checkpointer ---------------- */}
      <Topic
        id="19-004"
        section={STORE}
        topic="store"
        title={<>checkpointer: ลิ้นชักเก็บ state</>}
        body={<>เก็บ state ไว้ข้างนอก agent</>}
        visual={<MemoryDesk step="drawer" />}
      />
      <Explain
        id="19-005"
        section={STORE}
        phase="know"
        title={<>state ไม่ได้อยู่ในโมเดล</>}
        body={<>Parts 2/7/14 เรา <C>push history</C> เอง; checkpointer เก็บ state แล้วโหลดกลับให้ — โมเดลไม่ได้จำเอง</>}
        visual={<MemoryDesk step="drawer" highlight="copy" />}
      />
      <Explain
        id="19-006"
        section={STORE}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของที่เก็บ</>}
        body={<><C>checkpointer</C> คือช่องใน <C>createAgent</C>; <C>MemorySaver</C> คือที่เก็บจริงที่ใช้ในบทนี้</>}
        visual={<Stack steps={['1 checkpointer', '2 MemorySaver']} />}
      />
      <Explain
        id="19-007"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 1: checkpointer</>}
        body={<>ช่องที่บอก agent ว่าจะเก็บ state ที่ไหน; เก็บสำเนา state ไว้ทุกขั้น และโหลดตอนเริ่ม invoke</>}
        visual={<MemoryDesk step="checkpointer" highlight="checkpointer" />}
      />
      <Explain
        id="19-008"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 2: MemorySaver</>}
        body={<>checkpointer ที่เก็บ checkpoint (สำเนา state) ไว้ใน RAM ของโปรเซส (โปรแกรมที่กำลังรัน); ปิดโปรแกรมแล้วหาย เหมาะทดลอง</>}
        visual={<MemoryDesk step="saver" highlight="saver" />}
      />
      <Code
        id="19-009"
        section={STORE}
        phase="example"
        title={<>สร้าง agent พร้อมลิ้นชัก</>}
        body={<>import <C>MemorySaver</C> จาก <C>@langchain/langgraph</C> แล้วใส่ <C>checkpointer</C> ตอน <C>createAgent</C></>}
        snippet="lesson"
        lines={[[2, 2], [18, 23]]}
        highlight={[[22, 22]]}
        notice={<>ยังไม่ invoke — ตัวอย่างจริงอยู่ในหัวข้อถัดไป</>}
      />
      <Explain
        id="19-010"
        section={STORE}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ลิ้นชักว่าง</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="19-011"
        section={STORE}
        phase="watchout"
        title={<>สร้าง agent ใหม่ทุกครั้ง</>}
        symptom={<>agent ลืมชื่อเงียบ ๆ</>}
        cause={<><C>MemorySaver</C> ใหม่ = ที่เก็บใหม่ ว่างเปล่า</>}
        fix={<>สร้าง agent ครั้งเดียวแล้วใช้ซ้ำ</>}
        visual={<MemoryDesk step="newsaver" />}
      />
      <Output
        id="19-012"
        section={STORE}
        phase="watchout"
        title={<>ของจริง: รอบสองไม่รู้จักชื่อ</>}
        body={<>รอบสองใช้บทสนทนาเดิม แต่ <C>MemorySaver</C> คนละก้อน; รอบสองมี 2 ใบ</>}
        notice={<>ผลจริงทดลอง C — ตัดข้อความยาวด้วย …</>}
        snippet="probeC"
      />
      <Error
        id="19-013"
        section={STORE}
        phase="watchout"
        title={<>ปิดโปรเซสแล้วหวังว่ายังจำได้</>}
        symptom={<>เปิดโปรแกรมใหม่ agent ลืม</>}
        cause={<><C>MemorySaver</C> อยู่ใน RAM; ปิดโปรเซสคือหาย</>}
        fix={<>ใช้ฐานข้อมูล <C>Postgres</C> (Part 21)</>}
        visual={<MemoryDesk step="restart" />}
      />
      <Output
        id="19-014"
        section={STORE}
        phase="watchout"
        title={<>ของจริง: คนละโปรเซส = คนละความจำ</>}
        body={<>รัน <C>save</C> แล้วรัน <C>ask</C> คนละโปรเซส; รอบ <C>ask</C> มี 2 ใบ</>}
        notice={<>ผลจริงทดลอง D — คนละโปรเซส; ตัดข้อความยาวด้วย …</>}
        snippet="probeD"
      />

      {/* ---------------- Topic 2: thread_id ---------------- */}
      <Topic
        id="19-015"
        section={KEY}
        topic="key"
        title={<>thread_id: เลขโต๊ะของบทสนทนา</>}
        body={<>บอกว่า state เป็นของบทสนทนาไหน</>}
        visual={<MemoryDesk step="key" />}
      />
      <Explain
        id="19-016"
        section={KEY}
        phase="know"
        title={<>thread_id คือเลขโต๊ะ</>}
        body={<>checkpointer ใช้ <C>thread_id</C> เป็นเลขโต๊ะของบทสนทนา; thread = บทสนทนาหนึ่งชุด; ค่าเดิม = คุยต่อ; ไม่มี checkpointer = ไม่มีผล</>}
        visual={<MemoryDesk step="key" highlight="tag" />}
      />
      <Code
        id="19-017"
        section={KEY}
        phase="know"
        title={<>บอกเลขโต๊ะตอน invoke</>}
        body={<><C>config</C> มี <C>configurable</C> ข้างใน และเก็บ <C>thread_id</C> ไว้ที่นั่น; ส่งเป็นอาร์กิวเมนต์ที่สองของ invoke</>}
        snippet="lesson"
        lines={[[26, 26], [28, 31]]}
        highlight={[[26, 26], [30, 30]]}
      />
      <Explain
        id="19-018"
        section={KEY}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ config</>}
        body={<><C>config</C> คือ object ที่ส่งไปกับ invoke; <C>thread_id</C> คือเลขโต๊ะที่อยู่ข้างใน</>}
        visual={<Stack steps={['1 config', '2 thread_id']} />}
      />
      <Explain
        id="19-019"
        section={KEY}
        phase="parts"
        title={<>ชิ้นที่ 1: config</>}
        body={<>อาร์กิวเมนต์ที่สองของ <C>agent.invoke</C>; <C>configurable</C> คือส่วนที่ LangGraph อ่านค่าตอนรัน; ใช้ object เดิมซ้ำได้</>}
        visual={<MemoryDesk step="config" highlight="config" />}
      />
      <Explain
        id="19-020"
        section={KEY}
        phase="parts"
        title={<>ชิ้นที่ 2: thread_id</>}
        body={<>เลขโต๊ะของบทสนทนา ต้องอยู่ใน <C>configurable</C>; ค่าเดิม = คุยต่อ; ค่าต่าง = คนละ thread; พนักงานจริงจำหน้าได้โดยไม่ต้องมีเลขโต๊ะ</>}
        visual={<MemoryDesk step="key" highlight="tag" />}
      />
      <Example
        id="19-021"
        section={KEY}
        phase="example"
        title={<>ครั้งที่สองใช้ config เดิม</>}
        body={<>ครั้งแรกแนะนำชื่อ; ครั้งนี้ใช้ <C>config</C> เดิม agent ตอบชื่อได้ — ประวัติถูกโหลดกลับมา (2 ใบแรก + 2 ใบนี้ = 4)</>}
        snippet="lesson"
        lines={[[35, 41]]}
      />
      <Explain
        id="19-022"
        section={KEY}
        phase="watchout"
        title={<>ต่อไป: 1 ทางที่ลืมเลขโต๊ะ</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="19-023"
        section={KEY}
        phase="watchout"
        title={<>ลืมส่ง config ครั้งที่สอง</>}
        symptom={<><C>error missing thread_id</C></>}
        cause={<>checkpointer ไม่รู้ว่าจะเก็บ state ของ thread ไหน</>}
        fix={<>ส่ง <C>config</C> เดิม; <C>thread_id</C> ต้องอยู่ใน <C>configurable</C></>}
        visual={<MemoryDesk step="wrongconfig" />}
      />
      <Output
        id="19-024"
        section={KEY}
        phase="watchout"
        title={<>ของจริง: error บอกว่าขาด thread_id</>}
        body={<>ข้อความเต็มบอกว่าต้องส่ง <C>thread_id</C> ใน <C>configurable</C></>}
        notice={<>ผลจริงทดลอง B — ตัด stack trace และข้อความท้าย error ด้วย …</>}
        snippet="probeB"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="19-025"
        section="Closing"
        title={<>MemorySaver หรือ Postgres</>}
        left={<>RAM: หายเมื่อปิดโปรเซส เหมาะทดลอง</>}
        right={<>Postgres: อยู่ข้ามโปรเซส ใช้จริง (Part 21)</>}
        takeaway={<>เริ่มด้วย MemorySaver, ขึ้นจริงใช้ Postgres</>}
        visual={<MemoryDesk step="cabinet" />}
      />
      <Summary
        id="19-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เพิ่ม <C>checkpointer</C></>,
          <>ส่ง <C>config</C> + <C>thread_id</C> เดิม</>,
          <>agent จำชื่อข้าม invoke</>,
          <><C>MemorySaver</C> อยู่ใน RAM</>,
          <>ต่อไป Part 20: หลาย thread</>,
        ]}
      />
      <Sources
        id="19-027"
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
