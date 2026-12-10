import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { Fork, PathMap, SourcePick } from '../visuals/part-37';
import { listings, meta, outputs, topics } from './part-37.data';

const FORK = 'ทางแยกในกราฟ';
const ROUTER = 'router: ฟังก์ชันที่ตอบว่าทางไหน';
const MAP = 'pathMap: ชื่อทางกับชื่อสถานี';

export default function Part37() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="37-001"
        section="Opening"
        title={<>ทางแยกในกราฟ: conditional edge</>}
        body={<>จบ Part นี้ กราฟจะเลือกทางเองจากค่าใน state และคุณจะบอกได้ว่าทางที่เขียนผิดพังตอน compile ตอน invoke หรือไม่พังเลย</>}
      />
      <Explain
        id="37-002"
        section="Opening"
        title={<>กราฟที่ผ่านมาเดินเป็นเส้นตรง</>}
        body={<>Part 34–35 ต่อสถานีด้วย <C>addEdge</C> — รู้ล่วงหน้าว่าหลังสถานีนี้ไปไหน ไม่ว่าค่าในแฟ้มจะเป็นอะไรก็เดินทางเดิม</>}
        visual={<Fork step="line" />}
      />

      {/* ---------------- Topic 1: the fork ---------------- */}
      <Topic id="37-003" section={FORK} topic="fork" title={<>ทางแยกในกราฟ</>} body={<>บางครั้งสถานีถัดไปขึ้นกับค่าในแฟ้ม ไม่ใช่เส้นตายตัว</>} visual={<Fork step="fork" />} />
      <Explain
        id="37-004"
        section={FORK}
        phase="know"
        title={<>ทางแยกคือจุดที่กราฟถามแฟ้ม</>}
        body={<>ที่จุดนี้ไม่มีลูกศรตายตัว กราฟอ่านค่าใน state แล้วเลือกทางเดียว — อีกทางไม่ทำงานเลย</>}
        visual={<Fork step="fork" mark="junction" />}
      />
      <Explain
        id="37-005"
        section={FORK}
        phase="know"
        title={<>ไล่ค่า 5 ผ่านทางแยก</>}
        body={<>5 ไม่มากกว่า 10 ทางที่เลือกคือ <C>small</C>; <C>big</C> ไม่ได้ทำงาน แฟ้มจึงได้ <C>label</C> เป็น &apos;ไม่เกิน 10&apos;</>}
        visual={<Fork step="trace5" />}
      />
      <Example
        id="37-006"
        section={FORK}
        phase="example"
        title={<>ทางแยกที่ทำงานจริง</>}
        body={<><C>addConditionalEdges</C> เลือกสถานีแรกจากค่า <C>value</C>; <C>invoke</C> สองค่าออกสองทาง</>}
        snippet="run"
        lines={[[22, 26], [31, 32]]}
        highlight={[[24, 24]]}
      />

      {/* ---------------- Topic 2: the router ---------------- */}
      <Topic id="37-007" section={ROUTER} topic="router" title={<>router: ฟังก์ชันที่ตอบว่าทางไหน</>} body={<>ใครตอบว่าทางไหน และตอบด้วยอะไร</>} visual={<Fork step="router" />} />
      <Explain
        id="37-008"
        section={ROUTER}
        phase="know"
        title={<>router อ่านแฟ้มแล้วคืนชื่อทาง</>}
        body={<>router รับ state ทั้งแฟ้ม แล้วคืนชื่อทางหนึ่งชื่อเป็น string — มันอ่านอย่างเดียว ไม่เขียนอะไรลงแฟ้ม</>}
        visual={<Fork step="router" mark="router" />}
      />
      <Explain
        id="37-009"
        section={ROUTER}
        phase="know"
        title={<>ไล่ค่า 20: router ตอบ big</>}
        body={<>20 มากกว่า 10 router คืน <C>&apos;big&apos;</C> กราฟจึงพาไปสถานี <C>big</C> แล้วได้ <C>label</C> &apos;มากกว่า 10&apos;</>}
        visual={<Fork step="trace20" />}
      />
      <Explain
        id="37-010"
        section={ROUTER}
        phase="parts"
        title={<>source บอกว่าทางแยกอยู่ตรงไหน</>}
        body={<>ชิ้นแรกของ <C>addConditionalEdges</C>; ใส่ชื่อสถานีถ้าจะถามหลังสถานีนั้น หรือ <C>START</C> ถ้าถามตั้งแต่เปิดกราฟ — บทนี้ใช้ <C>START</C></>}
        visual={<SourcePick />}
      />
      <Anatomy
        id="37-011"
        section={ROUTER}
        phase="parts"
        title={<>ชิ้นที่ 2: router อ่าน state แล้วตอบ</>}
        body={<>ฟังก์ชันรับ state อ่าน <C>value</C> แล้วเลือกชื่อทางด้วย ternary</>}
        pieces={[
          { text: '(state) => (', n: 1 },
          { text: 'state.value > 10', n: 2 },
          { text: ' ? "big" : "small")', n: 3 },
          { text: ',' },
        ]}
        items={[<>รับ state ทั้งแฟ้ม</>, <>เงื่อนไขที่อ่านจากแฟ้ม</>, <>สองชื่อทางที่ตอบได้</>]}
      />
      <Error
        id="37-012"
        section={ROUTER}
        phase="watchout"
        title={<>router คืน object แทนชื่อทาง</>}
        symptom={<>error ว่าหาปลายทางไม่เจอ</>}
        cause={<>router ไม่ใช่สถานี — คืนได้แค่ชื่อทาง</>}
        fix={<>คืน <C>&apos;big&apos;</C> / <C>&apos;small&apos;</C>; ปล่อยให้สถานีเขียน <C>label</C></>}
        visual={<Fork step="returnX" />}
      />
      <Output
        id="37-013"
        section={ROUTER}
        phase="watchout"
        title={<>ของจริง: Branch condition returned …</>}
        body={<>router คืน <C>{'{ label: … }'}</C> จึงไม่มีชื่อทางให้ไปต่อ — พังตอน <C>invoke</C></>}
        snippet="branch"
        notice={<>ผลจริง; ตัด stack ด้วย …</>}
      />

      {/* ---------------- Topic 3: the pathMap ---------------- */}
      <Topic id="37-014" section={MAP} topic="pathmap" title={<>pathMap: ชื่อทางกับชื่อสถานี</>} body={<>ตารางที่บอกว่าชื่อทางไหนไปสถานีไหน</>} visual={<PathMap step="table" />} />
      <Explain
        id="37-015"
        section={MAP}
        phase="know"
        title={<>pathMap คือตารางแปลงชื่อ</>}
        body={<>router ตอบเป็นชื่อทาง แต่กราฟต้องรู้ชื่อสถานี; <C>pathMap</C> แปลงชื่อทาง (ซ้าย) เป็นชื่อสถานี (ขวา)</>}
        visual={<PathMap step="table" mark="table" />}
      />
      <Focus
        id="37-016"
        section={MAP}
        phase="know"
        title={<>ถ้าชื่อตรงกัน ไม่ต้องมีตาราง</>}
        body={<>pathMap ไม่บังคับ: ถ้า router คืนชื่อที่เป็นชื่อสถานีอยู่แล้ว เช่น <C>&apos;big&apos;</C> กับ <C>&apos;small&apos;</C> ละไว้ได้</>}
      />
      <Anatomy
        id="37-017"
        section={MAP}
        phase="parts"
        title={<>ชิ้นที่ 1: หนึ่งแถวต่อหนึ่งทาง</>}
        body={<>ชื่อทางเป็น key ชื่อสถานีเป็นค่า</>}
        pieces={[
          { text: '{ ' },
          { text: 'big: "big"', n: 1 },
          { text: ', ' },
          { text: 'small: "small"', n: 2 },
          { text: ' },' },
        ]}
        items={[<>ชื่อทาง <C>big</C> ไปสถานี <C>big</C></>, <>ชื่อทาง <C>small</C> ไปสถานี <C>small</C></>]}
      />
      <Explain
        id="37-018"
        section={MAP}
        phase="parts"
        title={<>ชิ้นที่ 2: ทุกทางต้องมีปลายทางจริง</>}
        body={<><C>pathMap</C> คือรายชื่อปลายทางทั้งหมด; สถานีที่ไม่มีทางไปถึงทำให้ <C>compile</C> ไม่ผ่าน</>}
        visual={<PathMap step="landing" mark="landing" />}
      />
      <Error
        id="37-019"
        section={MAP}
        phase="watchout"
        title={<>ชื่อทางที่ไม่มีสถานี: ไม่พัง แต่เงียบ</>}
        symptom={<>ไม่มี error แต่ <C>label</C> เป็น <C>&apos;&apos;</C></>}
        cause={<><C>&apos;big&apos;</C> ไม่ใช่ชื่อสถานี และไม่มี <C>pathMap</C></>}
        fix={<>ตั้งชื่อทางให้ตรง หรือใส่ <C>pathMap</C></>}
        visual={<PathMap step="silent" />}
      />
      <Output
        id="37-020"
        section={MAP}
        phase="watchout"
        title={<>ของจริง: ค่า 20 ไม่มีใครเดินไป</>}
        body={<>ค่า 5 ถึง <C>small</C>; ค่า 20 ถูกส่งไป <C>&apos;big&apos;</C> ที่ไม่มีสถานี กราฟจึงจบเงียบ ๆ — <C>label</C> ยังเป็น <C>&apos;&apos;</C></>}
        snippet="silent"
        notice={<>ผลจริง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="37-021"
        section={MAP}
        phase="watchout"
        title={<>pathMap ไม่ครบ: compile ไม่ผ่าน</>}
        symptom={<><C>UnreachableNodeError</C>: Node <C>large</C> is not reachable.</>}
        cause={<>ไม่มีทางไหนไปถึงสถานี <C>large</C></>}
        fix={<>เพิ่มทางไป <C>large</C> หรือลบสถานีนั้น</>}
        visual={<PathMap step="missingRow" />}
      />
      <Output
        id="37-022"
        section={MAP}
        phase="watchout"
        title={<>ของจริง: UnreachableNodeError</>}
        body={<>ยังไม่ทัน <C>invoke</C> ก็ throw ตอน <C>compile()</C> เพราะกราฟตรวจว่าทุกสถานีไปถึงได้</>}
        snippet="unreachable"
        notice={<>ผลจริง; ตัดคำอธิบายต่อท้ายด้วย …</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="37-023"
        section="Closing"
        title={<>ทางตรงหรือทางแยก</>}
        left={<><B>addEdge</B>: รู้แน่ว่าต่อไปสถานีไหนทุกครั้ง</>}
        right={<><B>addConditionalEdges</B>: อ่าน state ก่อน แล้วเลือกหนึ่งทาง</>}
        takeaway={<>ทางตายตัวใช้ addEdge; ขึ้นกับ state ใช้ทางแยก</>}
      />
      <Compare
        id="37-024"
        section="Closing"
        title={<>ครัวจริงกับกราฟนี้ต่างกันตรงไหน</>}
        left={<><B>ป้ายจริง</B>: ชี้ไปที่ที่ไม่มีในผังได้</>}
        right={<><B>กราฟ</B>: ไปต่อได้เฉพาะชื่อที่มีสถานีจริง</>}
        takeaway={<>ชื่อที่ไม่มีจึงเงียบ หรือไม่ผ่าน compile</>}
      />
      <Summary
        id="37-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ทางแยกด้วย <C>addConditionalEdges</C></>,
          <>เขียน router และ <C>pathMap</C> ที่ตรงกัน</>,
          <>แยกได้ว่าพังตอน compile ตอน invoke หรือเงียบ</>,
          <>ต่อไป Part 38: ลูป</>,
        ]}
      />
      <Sources
        id="37-026"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — conditional edges, conditional entry point, compile (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-control-flow">LangGraph docs: Build sequences, branches, and loops — conditional branching (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-state">LangGraph docs: Define and update state — nodes return updates, edges route (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/StateGraph">LangGraph API reference: StateGraph — addConditionalEdges, compile, validate (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
