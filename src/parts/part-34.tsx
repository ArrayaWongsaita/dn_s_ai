import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { AgentFrame, GraphMap } from '../visuals/part-34';
import { listings, meta, outputs, topics } from './part-34.data';

const GRAPH = 'กราฟ: state + node + edge';
const BUILD = 'ประกอบกราฟ: StateGraph → compile';
const RUN = 'รันกราฟ: invoke';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part34() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="34-001"
        section="Opening"
        title={<>สร้างกราฟแรกด้วย LangGraph</>}
        body={<>จบ Part นี้ คุณสร้างกราฟใบแรกของตัวเอง แล้วรันด้วย invoke — เห็นข้อมูลเดินผ่านกราฟทีละขั้น</>}
      />
      <Explain
        id="34-002"
        section="Opening"
        title={<>agent ที่ใช้มาเป็นกราฟที่ประกอบไว้ให้แล้ว</>}
        body={<>เรียก <C>agent.invoke</C> มาหลาย Part แต่ไม่เคยเห็นผังข้างใน — ข้างในคือกราฟที่ LangChain ประกอบให้</>}
        visual={<AgentFrame />}
      />
      <Compare
        id="34-003"
        section="Opening"
        title={<>ทำไมต้องประกอบกราฟเอง</>}
        left={<><B>agent.invoke</B>: ได้กราฟสำเร็จรูป แก้ขั้นเองไม่ได้</>}
        right={<><B>กราฟของเรา</B>: เลือกเองว่ามีขั้นอะไร</>}
        takeaway={<>บทนี้เริ่มจากขั้นเดียว แล้ว Part 37 ค่อยเพิ่มทางแยก</>}
      />

      {/* ---------------- Topic 1: graph ---------------- */}
      <Topic id="34-004" section={GRAPH} topic="graph" title={<>{GRAPH}</>} body={<>ข้อมูลก้อนเดียวเดินผ่านขั้นตอนที่เราวางไว้</>} visual={<GraphMap step="path" />} />
      <Explain
        id="34-005"
        section={GRAPH}
        phase="know"
        title={<>ข้อมูลก้อนหนึ่งเดินผ่านกราฟทีละขั้น</>}
        body={<>เริ่มที่ <C>START</C> ผ่านขั้นที่ทำงานหนึ่งขั้น แล้วออกที่ <C>END</C> — ทางทั้งเส้นคือสิ่งที่เราวางไว้</>}
        visual={<GraphMap step="path" highlight="arrows" />}
      />
      <Explain
        id="34-006"
        section={GRAPH}
        phase="parts"
        title={<>state คือข้อมูลก้อนเดียวที่ทุกขั้นอ่านและเขียน</>}
        body={<>วาดเป็นแฟ้มออเดอร์ใบหนึ่ง มีช่องที่ตั้งชื่อไว้ — บทนี้สองช่อง: <C>input</C> เก็บคำถาม, <C>output</C> เก็บคำตอบ</>}
        visual={<GraphMap step="path" highlight="slip" />}
      />
      <Code
        id="34-007"
        section={GRAPH}
        phase="parts"
        title={<>ประกาศช่องของแฟ้มด้วย StateSchema</>}
        body={<><C>StateSchema</C> รับ zod สองช่อง ทั้งคู่เป็น string — ชื่อช่องต้องตรงกับสิ่งที่ฟังก์ชันคืน</>}
        snippet="lesson"
        lines={[[13, 16]]}
      />
      <Code
        id="34-008"
        section={GRAPH}
        phase="parts"
        title={<>node คือขั้นที่ได้แฟ้มไปทำงาน</>}
        body={<>ฟังก์ชันรับ state ทั้งแฟ้ม อ่าน <C>state.input</C> แล้วคืน <C>{'{ output }'}</C> ที่เป็นตัวใหญ่</>}
        snippet="lesson"
        lines={[[19, 21]]}
        highlight={[[20, 20]]}
      />
      <Code
        id="34-009"
        section={GRAPH}
        phase="parts"
        title={<>edge คือลูกศรที่บอกว่าหลังขั้นนี้ไปไหน</>}
        body={<><C>START</C> คือประตูรับเข้า <C>END</C> คือประตูส่งออก — สองบรรทัดนี้คือทางทั้งเส้น ไม่มีทางแยก</>}
        snippet="lesson"
        lines={[[22, 23]]}
      />

      {/* ---------------- Topic 2: build ---------------- */}
      <Topic id="34-010" section={BUILD} topic="build" title={<>{BUILD}</>} body={<>เขียนผังด้วยคำสั่งต่อกัน แล้วแปลงเป็นของที่รันได้</>} visual={<GraphMap step="build" />} />
      <Explain
        id="34-011"
        section={BUILD}
        phase="know"
        title={<>ผังในหัวกลายเป็น object ที่ต่อเติมได้</>}
        body={<><C>new StateGraph(State)</C> สร้าง builder ที่รู้ว่าแฟ้มรูปไหน — ยังเรียก <C>invoke</C> ไม่ได้จนกว่าจะ compile</>}
        visual={<GraphMap step="build" highlight="builder" />}
      />
      <Anatomy
        id="34-012"
        section={BUILD}
        phase="parts"
        title={<>บอก builder ว่าใช้แฟ้มรูปไหน</>}
        pieces={[{ text: 'new ' }, { text: 'StateGraph', n: 1 }, { text: '(State)', n: 2 }]}
        items={[<>สร้าง builder ใหม่</>, <>แฟ้มรูปที่กราฟนี้ใช้</>]}
      />
      <Code
        id="34-013"
        section={BUILD}
        phase="parts"
        title={<>ทุกเมธอดคืน builder ตัวเดิม จึงต่อกันได้</>}
        body={<><C>addNode</C> แล้วต่อ <C>addEdge</C> ได้เพราะแต่ละเมธอดคืน builder — ลูกโซ่จบที่ <C>compile()</C></>}
        snippet="lesson"
        lines={[[18, 24]]}
      />
      <Explain
        id="34-014"
        section={BUILD}
        phase="parts"
        title={<>compile แปลงผังเป็นของที่รันได้</>}
        body={<>ได้ graph ที่มี <C>invoke</C>, <C>stream</C> และ <C>batch</C> เหมือน object ของ llm — ก่อน compile ยังเป็น builder</>}
        visual={<GraphMap step="compiled" />}
      />

      {/* ---------------- Topic 3: run ---------------- */}
      <Topic id="34-015" section={RUN} topic="run" title={<>{RUN}</>} body={<>ปล่อยแฟ้มหนึ่งใบเข้าไป แล้วอ่าน state ที่ได้กลับมา</>} visual={<GraphMap step="run" />} />
      <Explain
        id="34-016"
        section={RUN}
        phase="know"
        title={<>invoke ปล่อยแฟ้มเข้าไปหนึ่งใบ</>}
        body={<>เริ่มที่ <C>START</C> วิ่งตาม edge ถึง <C>END</C> แล้วคืน state สุดท้ายทั้งก้อน ไม่ใช่แค่ <C>output</C></>}
        visual={<GraphMap step="run" highlight="slip" />}
      />
      <Example
        id="34-017"
        section={RUN}
        phase="example"
        title={<>รันจริง: invoke คืน state ทั้งใบ</>}
        body={<><C>input</C> ที่ส่งเข้าไปยังอยู่ และ <C>output</C> ที่ node เขียนก็อยู่ในก้อนเดียวกัน</>}
        snippet="run"
        lines={[[26, 26], [28, 28]]}
        highlight={[[26, 26]]}
      />
      <Error
        id="34-018"
        section={RUN}
        phase="watchout"
        title={<>ลืม compile: invoke ไม่มีให้เรียก</>}
        symptom={<><C>TypeError: graph.invoke is not a function</C></>}
        cause={<>ยังเป็น builder อยู่ — builder ไม่มีเมธอด invoke</>}
        fix={<>เติม <C>.compile()</C> ปิดท้ายลูกโซ่</>}
        visual={<GraphMap step="noCompile" />}
      />
      <Output
        id="34-019"
        section={RUN}
        phase="watchout"
        title={<>ผลจริง: invoke is not a function</>}
        body={<>เรียก <C>invoke</C> บน builder ที่ยังไม่ compile</>}
        notice={<>{PROBE}; ตัด stack ด้วย …</>}
        snippet="errNoCompile"
      />
      <Error
        id="34-020"
        section={RUN}
        phase="watchout"
        title={<>node คืน string แทน object</>}
        symptom={<><C>InvalidUpdateError</C></>}
        cause={<>node ต้องคืน object ของช่องที่จะเขียน เช่น <C>{'{ output: … }'}</C></>}
        fix={<>ห่อค่าที่คืนใน <C>{'{ }'}</C></>}
        visual={<GraphMap step="wrongReturn" />}
      />
      <Output
        id="34-021"
        section={RUN}
        phase="watchout"
        title={<>ผลจริง: InvalidUpdateError</>}
        body={<>LangGraph บอกเองว่า node ต้องคืน object หรือ Command</>}
        notice={<>{PROBE}; ตัด stack ด้วย …</>}
        snippet="errReturnString"
      />
      <Error
        id="34-022"
        section={RUN}
        phase="watchout"
        title={<>key ไม่ตรง schema: หายเงียบ</>}
        symptom={<><C>output</C> เป็น undefined ไม่มี error</>}
        cause={<>คืน <C>{'{ result }'}</C> — แฟ้มไม่มีช่องชื่อนี้ ค่าจึงหาย</>}
        fix={<>คืนชื่อช่องให้ตรงกับ <C>StateSchema</C></>}
        visual={<GraphMap step="wrongKey" />}
      />
      <Output
        id="34-023"
        section={RUN}
        phase="watchout"
        title={<>ผลจริง: ไม่มี error แต่ output หาย</>}
        body={<>ผลลัพธ์มีแค่ <C>input</C> — ช่อง <C>output</C> ไม่ถูกเขียน</>}
        notice={<>{PROBE}</>}
        snippet="errWrongKey"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="34-024"
        section="Closing"
        title={<>กราฟนี้ต่างจากครัวจริงตรงไหน</>}
        left={<><B>ครัวจริง</B>: หลายสถานีทำพร้อมกัน คนเลือกทางเอง</>}
        right={<><B>กราฟนี้</B>: ทีละ node ทางตายตัว</>}
        takeaway={<>ทางแยกกับลูปจะมา Part 37–38</>}
      />
      <Summary
        id="34-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>กราฟ = state + node + edge</>,
          <>ประกาศ state ด้วย <C>StateSchema</C></>,
          <><C>compile()</C> ก่อน invoke</>,
          <>อ่าน state ทั้งก้อน</>,
          <>ต่อไป Part 35: คืนแค่ช่องที่เปลี่ยน</>,
        ]}
      />
      <Sources
        id="34-026"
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
