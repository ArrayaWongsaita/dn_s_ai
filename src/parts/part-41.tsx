import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { Forget, GraphMemory, HistoryStack, ReadDesk } from '../visuals/part-41';
import { listings, meta, outputs, topics } from './part-41.data';

const MEM = 'ให้กราฟจำ state';
const READ = 'เปิดดูลิ้นชักของกราฟ';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part41() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="41-001"
        section="Opening"
        title={<>กราฟที่เราประกอบเองก็จำ state ได้</>}
        body={<>จบ Part นี้ กราฟจะจำ state ข้าม <C>invoke</C> และคุณเปิดดู state กับประวัติของมันได้</>}
      />
      <Compare
        id="41-002"
        section="Opening"
        title={<>agent จำได้ กราฟเรายังไม่จำ</>}
        left={<><C>createAgent({'{ checkpointer }'})</C> + <C>thread_id</C> → จำได้</>}
        right={<><C>compile()</C> เปล่า ๆ → ลืม (Part 34–40)</>}
        takeaway={<>ที่เก็บ state ตัวเดียวกัน ใส่คนละที่</>}
      />
      <Focus
        id="41-003"
        section="Opening"
        title={<>กราฟเดิมสองครั้ง ก็ยังได้ 1</>}
        body={<>ไม่มีที่เก็บ state — <C>invoke</C> ใหม่เริ่มจาก 0 แล้ว <C>tick</C> เป็น 1 ทุกครั้ง</>}
        visual={<Forget step="plain" />}
      />

      {/* ---------------- Topic 1: give the graph a memory ---------------- */}
      <Topic
        id="41-004"
        section={MEM}
        topic="mem"
        title={<>ให้กราฟจำ state: checkpointer + thread_id</>}
        body={<>ติดที่เก็บ state ตอน compile แล้วบอกว่าจะเปิดช่องไหน</>}
        visual={<GraphMemory step="slot" />}
      />
      <Explain
        id="41-005"
        section={MEM}
        phase="know"
        title={<>compile คือตอนที่กราฟได้ลิ้นชัก</>}
        body={<>ต่างจาก agent: กราฟของเราใส่ <C>checkpointer</C> (ลิ้นชักเก็บ state) ตอน <C>compile</C> แล้วกราฟมีที่เก็บสำเนาไว้ใช้ต่อ</>}
        visual={<GraphMemory step="attach" />}
      />
      <Code
        id="41-006"
        section={MEM}
        phase="parts"
        title={<>ชิ้นที่ 1: MemorySaver ในช่อง checkpointer</>}
        body={<><C>MemorySaver</C> เก็บสำเนาไว้ใน RAM; ใส่เป็นค่า <C>checkpointer</C> ตอน <C>compile</C></>}
        snippet="lesson"
        lines={[[14, 22]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="41-007"
        section={MEM}
        phase="parts"
        title={<>ชิ้นที่ 2: thread_id บอกช่อง</>}
        body={<>ลิ้นชักเดียวมีหลายช่อง; <C>thread_id</C> คือช่องของบทสนทนานี้ อยู่ใน <C>configurable</C></>}
        visual={<GraphMemory step="tag" />}
      />
      <Code
        id="41-008"
        section={MEM}
        phase="parts"
        title={<>config สร้างครั้งเดียว ใช้ทุก invoke</>}
        body={<><C>thread_id</C> อยู่ใน <C>configurable</C>; <C>config</C> เป็นอาร์กิวเมนต์ที่สองของ <C>invoke</C></>}
        snippet="lesson"
        lines={[[24, 26]]}
        highlight={[[24, 24]]}
      />
      <Anatomy
        id="41-009"
        section={MEM}
        phase="parts"
        title={<>invoke ด้วย {'{}'} = ใช้ state เดิม</>}
        body={<>ไม่ส่งค่าใหม่; กราฟโหลด state ของ thread จากลิ้นชัก</>}
        pieces={[
          { text: 'graph.invoke', n: 1 },
          { text: '(' },
          { text: '{}', n: 2 },
          { text: ', ' },
          { text: 'config', n: 3 },
          { text: ')' },
        ]}
        items={[<>เรียกกราฟ</>, <>ไม่ส่งค่าใหม่</>, <>ช่องที่จะเปิด</>]}
      />
      <Example
        id="41-010"
        section={MEM}
        phase="example"
        title={<>รันจริง: สอง invoke ได้ count 2</>}
        body={<>ครั้งแรกส่ง <C>count: 0</C>; ครั้งที่สอง <C>{'{}'}</C> ใช้ 1 จากลิ้นชัก แล้ว <C>tick</C> เป็น 2</>}
        snippet="run"
        lines={[[22, 22], [26, 27], [29, 30]]}
        highlight={[[27, 27]]}
        notice={<>ผลรันจริง lesson 45 — ตัด history</>}
      />
      <Error
        id="41-011"
        section={MEM}
        phase="watchout"
        title={<>ลืม checkpointer: ไม่มี error แต่จำไม่ได้</>}
        symptom={<>count ได้ 1 ทุกครั้ง</>}
        cause={<><C>compile()</C> เปล่า ๆ ไม่มีที่เก็บ state</>}
        fix={<><C>compile({'{ checkpointer }'})</C></>}
        visual={<Forget step="noSaver" />}
      />
      <Output
        id="41-012"
        section={MEM}
        phase="watchout"
        title={<>ของจริง: สองครั้งก็ยังได้ 1</>}
        body={<><C>thread_id</C> เดิมทั้งสองครั้ง; แต่ไม่มี <C>checkpointer</C> ให้หยิบ state จึงเริ่มจาก <C>{'{}'}</C> ทุกครั้ง</>}
        snippet="forgotRun"
        notice={PROBE}
      />

      {/* ---------------- Topic 2: open the drawer ---------------- */}
      <Topic
        id="41-013"
        section={READ}
        topic="read"
        title={<>เปิดดูลิ้นชักของกราฟ</>}
        body={<>อ่าน state ล่าสุด และไล่ดูทุกสำเนาที่กราฟเขียนไว้</>}
        visual={<ReadDesk step="drawer" />}
      />
      <Explain
        id="41-014"
        section={READ}
        phase="know"
        title={<>getState เปิดใบล่าสุดของ thread</>}
        body={<>เรียกด้วย <C>config</C> ตัวเดียวกับ <C>invoke</C>; การ์ด <C>StateSnapshot</C>: <C>values</C> คือ state, <C>next</C> งานค้าง, <C>step</C> ขั้นที่เขียน</>}
        visual={<ReadDesk step="card" />}
      />
      <Output
        id="41-015"
        section={READ}
        phase="parts"
        title={<>การ์ดจริงจาก getState</>}
        body={<>อีก thread หนึ่ง: หลัง <C>invoke</C> ครั้งเดียว count 1, ไม่มีงานค้าง, step 1</>}
        snippet="snapshot"
        notice={PROBE}
      />
      <Explain
        id="41-016"
        section={READ}
        phase="parts"
        title={<>getStateHistory ไล่ทุกใบ ใหม่ → เก่า</>}
        body={<>คืน async iterable ต้องใช้ <C>for await … of</C>; ใบแรกที่ได้คือใหม่สุด</>}
        visual={<HistoryStack step="list" />}
      />
      <Explain
        id="41-017"
        section={READ}
        phase="parts"
        title={<>หนึ่ง invoke เขียน 3 ใบ: input, เริ่ม, จบ</>}
        body={<>ครั้งที่สองต่อเลขจากครั้งแรก — <C>step</C> จึงไม่รีเซ็ต</>}
        visual={<HistoryStack step="why" />}
      />
      <Example
        id="41-018"
        section={READ}
        phase="example"
        title={<>รันจริง: 6 ใบ step 4 → -1</>}
        body={<>ใบแรกที่พิมพ์คือใหม่สุด; step ไล่ลงถึง -1 ตรงกับสามใบต่อ invoke</>}
        snippet="history"
        lines={[[32, 35]]}
        notice={<>ผลรันจริง lesson 45 — ตัดบรรทัด history:</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="41-019"
        section="Closing"
        title={<>ลิ้นชักใน RAM กับตู้หลังร้าน</>}
        left={<><B>MemorySaver</B>: RAM, ปิดโปรเซสหาย</>}
        right={<><B>PostgresSaver</B>: อยู่ข้ามโปรเซส (Part 21)</>}
        takeaway={<>ลองด้วย <C>MemorySaver</C>; งานจริงใช้ <C>Postgres</C></>}
      />
      <Summary
        id="41-020"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ติด <C>checkpointer</C> ตอน <C>compile</C></>,
          <><C>thread_id</C> เดิม + <C>{'invoke({}, config)'}</C></>,
          <>อ่าน <C>getState</C> / <C>getStateHistory</C></>,
          <>ต่อไป Part 42: กราฟซ้อนกราฟ</>,
        ]}
      />
      <Sources
        id="41-021"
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
