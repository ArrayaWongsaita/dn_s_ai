import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { GraphMap, Stack } from '../visuals/part-34';
import { listings, meta, outputs, topics } from './part-34.data';

const GRAPH = 'กราฟ: state + node + edge';
const BUILD = 'ประกอบกราฟ: StateGraph → compile';
const RUN = 'รันกราฟ: invoke';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part34() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="34-001"
        section="Opening"
        title={<>สร้างกราฟแรกด้วย LangGraph</>}
        body={<>จบ Part นี้ คุณประกอบกราฟจาก state, node, edge แล้วรันด้วย invoke ได้ และอ่านผลเป็น state ทั้งก้อน</>}
      />
      <Explain
        id="34-002"
        section="Opening"
        title={<>agent ที่ใช้มา ทำงานบนกราฟ</>}
        body={<>agent ที่ใช้มาเดินบน graph; แฟ้มออเดอร์ (state) ของ agent เก็บ <C>messages</C>; Part 20 เปิดดูแฟ้มด้วย <C>graph.getState</C> — วันนี้เราประกอบเอง</>}
        visual={<GraphMap step="hidden" />}
      />

      {/* ---------------- Topic 1: graph ---------------- */}
      <Topic id="34-003" section={GRAPH} topic="graph" title={<>กราฟ: state + node + edge</>} body={<>ข้อมูลก้อนเดียวเดินผ่านขั้นตอนที่เราวางไว้</>} visual={<GraphMap step="route" />} />
      <Explain
        id="34-004"
        section={GRAPH}
        phase="know"
        title={<>กราฟคือผังครัวกับแฟ้มออเดอร์แฟ้มเดียว</>}
        body={<>แฟ้มออเดอร์ (state) เดินจากสถานี (node) ตามลูกศร (edge); START คือประตูรับเข้า, END คือประตูส่งออก</>}
        visual={<GraphMap step="route" highlight="slip" />}
      />
      <Explain
        id="34-005"
        section={GRAPH}
        phase="know"
        title={<>ไล่แฟ้มออเดอร์หนึ่งแฟ้มผ่านสถานี upper</>}
        body={<>อ่าน <C>input</C> "hello langgraph" แล้วเขียน <C>output</C> "HELLO LANGGRAPH" ลงแฟ้มเดิม</>}
        visual={<GraphMap step="trace" />}
      />
      <Explain
        id="34-006"
        section={GRAPH}
        phase="parts"
        title={<>ต่อไป: 3 ส่วนของกราฟ</>}
        body={<>state, node, edge — สามส่วนที่ต้องมี</>}
        visual={<Flow steps={['1 state', '2 node', '3 edge']} />}
      />
      <Explain
        id="34-007"
        section={GRAPH}
        phase="parts"
        title={<>ชิ้นที่ 1: state คือแฟ้มออเดอร์ร่วม</>}
        body={<>ข้อมูลที่ทุก node อ่านและเขียน มีรูปตาม schema — บทนี้มีสองช่อง input กับ output</>}
        visual={<GraphMap step="trace" highlight="slip" />}
      />
      <Explain
        id="34-008"
        section={GRAPH}
        phase="parts"
        title={<>ชิ้นที่ 2: node คือสถานีที่ทำงาน</>}
        body={<>ฟังก์ชันรับ state แล้วคืนส่วนที่เปลี่ยน — upper อ่าน input เขียน output</>}
        visual={<GraphMap step="trace" highlight="station" />}
      />
      <Explain
        id="34-009"
        section={GRAPH}
        phase="parts"
        title={<>ชิ้นที่ 3: edge คือลูกศรบอกทาง</>}
        body={<>เส้นทางตายตัวจาก node หนึ่งไปอีก node; START ทางเข้า, END ทางออก</>}
        visual={<GraphMap step="trace" highlight="arrows" />}
      />

      {/* ---------------- Topic 2: build ---------------- */}
      <Topic id="34-010" section={BUILD} topic="build" title={<>ประกอบกราฟ: StateGraph → compile</>} body={<>เขียนผังด้วยคำสั่งต่อกัน แล้วแปลงเป็นของที่รันได้</>} visual={<GraphMap step="build" />} />
      <Explain
        id="34-011"
        section={BUILD}
        phase="know"
        title={<>จากผังในหัวเป็นของที่รันได้</>}
        body={<>สร้าง builder (ตัวสร้าง graph) จาก schema ของ state, ลงทะเบียน node, ลาก edge แล้ว compile — ได้ graph หนึ่งก้อน</>}
        visual={<GraphMap step="build" highlight="builder" />}
      />
      <Explain
        id="34-012"
        section={BUILD}
        phase="parts"
        title={<>ต่อไป: 5 ชิ้นของ builder</>}
        body={<>ประกาศ state → สร้าง builder → addNode → addEdge → compile</>}
        visual={<Stack steps={['1 StateSchema', '2 StateGraph', '3 addNode', '4 addEdge', '5 compile']} />}
      />
      <Code
        id="34-013"
        section={BUILD}
        phase="parts"
        title={<>ชิ้นที่ 1: ประกาศรูป state</>}
        body={<><C>StateSchema</C> รับ zod: <C>input</C> กับ <C>output</C> เป็น string ทั้งคู่</>}
        snippet="lesson"
        lines={[[13, 16]]}
      />
      <Anatomy
        id="34-014"
        section={BUILD}
        phase="parts"
        title={<>ชิ้นที่ 2: เปิด builder</>}
        body={<>บอกว่า graph นี้ใช้ state รูปไหน</>}
        pieces={[
          { text: 'new ' },
          { text: 'StateGraph', n: 1 },
          { text: '(State)', n: 2 },
        ]}
        items={[<>สร้าง builder ใหม่</>, <>schema ที่ graph นี้ใช้</>]}
      />
      <Code
        id="34-015"
        section={BUILD}
        phase="parts"
        title={<>ชิ้นที่ 3: ปักป้าย node</>}
        body={<><C>addNode("upper", fn)</C> ลงทะเบียนฟังก์ชันใต้ชื่อที่ edge จะใช้</>}
        snippet="lesson"
        lines={[[19, 21]]}
      />
      <Code
        id="34-016"
        section={BUILD}
        phase="parts"
        title={<>ชิ้นที่ 4: ลาก edge</>}
        body={<><C>addEdge(START, "upper")</C> แล้ว <C>addEdge("upper", END)</C> — ทางเข้าและทางออก</>}
        snippet="lesson"
        lines={[[22, 23]]}
      />
      <Explain
        id="34-017"
        section={BUILD}
        phase="parts"
        title={<>ชิ้นที่ 5: compile แปลงผังเป็นของจริง</>}
        body={<>ตรวจโครง graph แล้วคืน graph ที่ใช้ <C>invoke</C>/<C>stream</C>/<C>batch</C> ได้เหมือน llm — ต้อง compile ก่อนใช้</>}
        visual={<GraphMap step="compiled" />}
      />
      <Code
        id="34-018"
        section={BUILD}
        phase="example"
        title={<>ผังทั้งก้อนในโค้ดเดียว</>}
        body={<>ห้าชิ้นต่อกันเป็นลูกโซ่เดียว จบที่ <C>compile()</C></>}
        snippet="lesson"
        lines={[[13, 16], [18, 24]]}
      />

      {/* ---------------- Topic 3: run ---------------- */}
      <Topic id="34-019" section={RUN} topic="run" title={<>รันกราฟ: invoke</>} body={<>ปล่อยแฟ้มออเดอร์หนึ่งแฟ้มให้เดินตามผัง</>} visual={<GraphMap step="run" />} />
      <Explain
        id="34-020"
        section={RUN}
        phase="know"
        title={<>invoke คือปล่อยแฟ้มออเดอร์เข้าไป</>}
        body={<>เริ่มที่ START วิ่งตาม edge จนถึง END แล้วคืน state สุดท้ายทั้งก้อน</>}
        visual={<GraphMap step="run" highlight="slip" />}
      />
      <Example
        id="34-021"
        section={RUN}
        phase="example"
        title={<>รันจริง: ได้ state กลับมาทั้งใบ</>}
        body={<><C>invoke</C> รับ <C>{'{ input }'}</C> แล้ว <C>console.log</C> ทั้งก้อน — node เขียน <C>output</C> เป็น HELLO LANGGRAPH</>}
        snippet="run"
        lines={[[26, 28]]}
        highlight={[[26, 26]]}
      />
      <Explain
        id="34-022"
        section={RUN}
        phase="watchout"
        title={<>ต่อไป: 3 จุดที่ทำให้กราฟพัง</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="34-023"
        section={RUN}
        phase="watchout"
        title={<>ลืม compile: invoke ไม่มีให้เรียก</>}
        symptom={<>TypeError: graph.invoke is not a function</>}
        cause={<>ยังเป็น builder ไม่ใช่ graph</>}
        fix={<>เติม <C>.compile()</C></>}
        visual={<GraphMap step="noCompile" />}
      />
      <Output
        id="34-024"
        section={RUN}
        phase="watchout"
        title={<>ของจริง: invoke is not a function</>}
        body={<>เรียก invoke บน builder — ยังไม่เคย compile</>}
        snippet="errNoCompile"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัด stack ด้วย …</>}
      />
      <Error
        id="34-025"
        section={RUN}
        phase="watchout"
        title={<>node คืน string แทน object</>}
        symptom={<>InvalidUpdateError</>}
        cause={<>node ต้องคืน object ของช่องที่จะอัปเดต</>}
        fix={<C>{'return { output: … }'}</C>}
        visual={<GraphMap step="wrongReturn" />}
      />
      <Output
        id="34-026"
        section={RUN}
        phase="watchout"
        title={<>ของจริง: InvalidUpdateError</>}
        body={<>LangGraph บอกว่า node ต้องคืน object หรือ Command</>}
        snippet="errReturnString"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัด stack ด้วย …</>}
      />
      <Error
        id="34-027"
        section={RUN}
        phase="watchout"
        title={<>key ไม่ตรง schema: หายเงียบ</>}
        symptom={<>output เป็น undefined ไม่มี error</>}
        cause={<>คืน <C>{'{ result }'}</C> หรือแก้ state ตรง ๆ — ค่าไม่ถึง output</>}
        fix={<>คืน key output ให้ตรง schema</>}
        visual={<GraphMap step="wrongKey" />}
      />
      <Output
        id="34-028"
        section={RUN}
        phase="watchout"
        title={<>ของจริง: ไม่มี error แต่ output หาย</>}
        body={<>ผลลัพธ์มีแค่ input — ช่อง output ไม่ถูกเขียน</>}
        snippet="errWrongKey"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="34-029"
        section="Closing"
        title={<>ผังครัวกับกราฟนี้ต่างกันตรงไหน</>}
        left={<><B>ครัวจริง</B>: หลายสถานีพร้อมกัน คนเลือกทางเอง</>}
        right={<><B>กราฟนี้</B>: ทีละ node ทางตายตัว</>}
        takeaway={<>ทางแยกกับลูปจะมา Part 37–38</>}
      />
      <Summary
        id="34-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ state ด้วย <C>StateSchema</C></>,
          <>ต่อ <C>StateGraph</C> + node + edge</>,
          <><C>compile()</C> ก่อนใช้</>,
          <>อ่าน state ทั้งก้อน</>,
          <>ต่อไป Part 35: partial update</>,
        ]}
      />
      <Sources
        id="34-031"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — state, nodes, edges, compile, START/END (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-state">LangGraph docs: Define and update state — nodes return updates, invoke returns the whole state (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/thinking-in-graph-api">LangGraph docs: Thinking in the Graph API (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/StateGraph">LangGraph API reference: StateGraph, compile, CompiledStateGraph (reference.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents — agent state uses LangGraph's StateSchema (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
