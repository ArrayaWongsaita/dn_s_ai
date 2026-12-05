import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { GraphDesk } from '../visuals/part-41';
import { listings, meta, outputs, topics } from './part-41.data';

const MEM = 'checkpointer + thread_id';
const READ = 'เปิดดูลิ้นชักของกราฟ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part41() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="41-001"
        section="Opening"
        title={<>กราฟจำ state ด้วย checkpointer</>}
        body={<>จบ Part นี้ คุณติดลิ้นชักให้กราฟที่ประกอบเอง ให้จำข้าม invoke และเปิดดู state กับประวัติได้</>}
      />
      <Explain
        id="41-002"
        section="Opening"
        title={<>Part 19–20: agent จำได้เพราะมีลิ้นชัก</>}
        body={<><C>createAgent({'{ checkpointer }'})</C> + <C>thread_id</C> ทำให้ agent จำข้าม invoke; กราฟที่เราประกอบเองยังไม่มีอะไรเก็บ state</>}
        visual={<GraphDesk step="agent" />}
      />
      <Explain
        id="41-003"
        section="Opening"
        title={<>กราฟเดิมสองครั้ง ก็ยังได้ 1</>}
        body={<>ไม่มีที่เก็บ state — invoke ใหม่เริ่มจาก count 0 แล้ว tick เป็น 1 ทุกครั้ง</>}
        visual={<GraphDesk step="forget" />}
      />

      {/* ---------------- Topic 1: checkpointer + thread_id ---------------- */}
      <Topic
        id="41-004"
        section={MEM}
        topic="mem"
        title={<>checkpointer + thread_id</>}
        body={<>ติดลิ้นชักให้กราฟ แล้วเขียนเลขช่องลงไป</>}
        visual={<GraphDesk step="compile" />}
      />
      <Explain
        id="41-005"
        section={MEM}
        phase="know"
        title={<>ลิ้นชักติดกับกราฟตอน compile</>}
        body={<><C>compile({'{ checkpointer }'})</C> บอกว่าจะเก็บ state ที่ไหน; ทุกก้าวของกราฟเขียนสำเนาลงลิ้นชัก; <C>thread_id</C> บอกช่อง</>}
        visual={<GraphDesk step="compile" highlight="drawer" />}
      />
      <Explain
        id="41-006"
        section={MEM}
        phase="know"
        title={<>Part 19: ลิ้นชักและเลขช่อง</>}
        body={<><C>MemorySaver</C> อยู่ใน RAM; <C>thread_id</C> อยู่ใน <C>configurable</C> ส่งเป็นอาร์กิวเมนต์ที่สอง; ลืม <C>thread_id</C> = error; <C>MemorySaver</C> ใหม่ = ว่าง</>}
        visual={<GraphDesk step="recall" />}
      />
      <Code
        id="41-007"
        section={MEM}
        phase="parts"
        title={<>ชิ้นใหม่: checkpointer อยู่ใน compile</>}
        body={<>ต่างจาก agent ที่ใส่ใน <C>createAgent</C>; กราฟที่ประกอบเองใส่ตอน <C>compile</C> — บรรทัดเดียวจบ</>}
        snippet="lesson"
        lines={[[22, 22]]}
      />
      <Example
        id="41-008"
        section={MEM}
        phase="example"
        title={<>รันจริง: สอง invoke ได้ count 2</>}
        body={<>ครั้งแรก count 0; ครั้งที่สอง <C>{'{}'}</C> — getState อ่าน state เดิมที่โหลดมา แล้ว tick เป็น 2</>}
        snippet="run"
        lines={[[24, 30]]}
        notice={<>ผลรันจริง lesson 45 — ตัด history</>}
      />
      <Explain
        id="41-009"
        section={MEM}
        phase="watchout"
        title={<>ต่อไป: ทางที่ทำให้กราฟไม่จำ</>}
        body={<>อาการเดียว: ไม่มีลิ้นชัก แต่ไม่มี error</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="41-010"
        section={MEM}
        phase="watchout"
        title={<>ลืม checkpointer: ไม่มี error แต่จำไม่ได้</>}
        symptom={<>count ได้ 1 ทุกครั้ง</>}
        cause={<><C>compile()</C> เปล่า ๆ ไม่มีที่เก็บ state</>}
        fix={<><C>compile({'{ checkpointer }'})</C></>}
        visual={<GraphDesk step="noSaver" />}
      />
      <Output
        id="41-011"
        section={MEM}
        phase="watchout"
        title={<>ของจริง: สองครั้งก็ยังได้ 1</>}
        body={<><C>thread_id</C> เดิมทั้งสองครั้ง แต่ไม่มีลิ้นชักให้หยิบ</>}
        snippet="forgotRun"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: open the drawer ---------------- */}
      <Topic
        id="41-012"
        section={READ}
        topic="read"
        title={<>เปิดดูลิ้นชักของกราฟ</>}
        body={<>อ่าน state และประวัติของกราฟได้เอง</>}
        visual={<GraphDesk step="state" />}
      />
      <Explain
        id="41-013"
        section={READ}
        phase="know"
        title={<>Part 20: การ์ด state</>}
        body={<><C>getState</C>: การ์ด <C>values</C>/<C>next</C>/<C>step</C> (อ่านอย่างเดียว); <C>getStateHistory</C>: <C>for await</C> ใหม่ → เก่า; thread ไม่เคยใช้: <C>values</C> = <C>{'{}'}</C>; <C>.at(0)</C> = ใหม่สุด</>}
        visual={<GraphDesk step="state" highlight="card" />}
      />
      <Output
        id="41-014"
        section={READ}
        phase="parts"
        title={<>การ์ดจริงจาก getState</>}
        body={<>อีก thread หลังหนึ่ง invoke: values count 1, next [] จบ, step 1</>}
        snippet="snapshot"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัด source ออก</>}
      />
      <Example
        id="41-015"
        section={READ}
        phase="example"
        title={<>รันจริง: 6 ใบ = 2 invoke × 3</>}
        body={<>1 invoke = 3 ใบ (input -1, เริ่ม 0, จบ 1); 2 invoke = 6 ใบ; step ไม่รีเซ็ตใน thread เดียว</>}
        snippet="history"
        lines={[[33, 35]]}
        notice={<>ผลรันจริง lesson 45 — ตัดบรรทัดอื่นด้วย …</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="41-016"
        section="Closing"
        title={<>ลิ้นชักจริงกับลิ้นชักของกราฟ</>}
        left={<>ลิ้นชักจริง: เก็บทุกแผ่น ปิดร้านยังอยู่</>}
        right={<>MemorySaver: RAM ปิดโปรเซสหาย</>}
        takeaway={<>ของจริงใช้ Postgres (Part 21); สำเนาในกราฟมีเลข step</>}
      />
      <Summary
        id="41-017"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ติด <C>checkpointer</C> ตอน <C>compile</C></>,
          <>ใช้ <C>thread_id</C> เดิม</>,
          <>ส่ง <C>{'{}'}</C> เป็น input ว่าง</>,
          <>อ่านด้วย <C>getState</C>/<C>getStateHistory</C></>,
          <>ต่อไป Part 42: subgraph</>,
        ]}
      />
      <Sources
        id="41-018"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph docs: Persistence — checkpointers (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph docs: Checkpointers — thread_id, getState, getStateHistory (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — compile attaches checkpointers (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/MemorySaver">LangGraph API reference: MemorySaver (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/CompiledStateGraph/getState">LangGraph API reference: getState (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/CompiledStateGraph/getStateHistory">LangGraph API reference: getStateHistory (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
