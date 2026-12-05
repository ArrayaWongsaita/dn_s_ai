import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Fork, SourcePick } from '../visuals/part-37';
import { listings, meta, outputs, topics } from './part-37.data';

const FORK = 'ทางแยกในกราฟ';
const ROUTER = 'router: ฟังก์ชันที่ตอบว่าทางไหน';
const MAP = 'pathMap: ชื่อทางกับชื่อสถานี';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part37() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="37-001"
        section="Opening"
        title={<>ทางแยกในกราฟ: conditional edge</>}
        body={<>จบ Part นี้ คุณให้กราฟเลือกทางเองตาม state และบอกได้ว่าทางที่เขียนผิดพังตอน compile ตอน invoke หรือไม่พังเลย</>}
      />
      <Explain
        id="37-002"
        section="Opening"
        title={<>กราฟที่ผ่านมาเดินเป็นเส้นตรง</>}
        body={<>Part 34: เส้นตรง <C>START → upper → END</C>; Part 35: สองสถานีต่อกัน — ทุกครั้งมีแต่ <C>addEdge</C> ไม่ว่าข้อมูลจะเป็นอะไรก็เดินทางเดิม</>}
        visual={<Fork step="line" />}
      />

      {/* ---------------- Topic 1: fork ---------------- */}
      <Topic id="37-003" section={FORK} topic="fork" title={<>ทางแยกในกราฟ</>} body={<>ให้กราฟเลือกทางเองตอนรัน</>} visual={<Fork step="fork" />} />
      <Explain
        id="37-004"
        section={FORK}
        phase="know"
        title={<>ทางแยกคือจุดที่กราฟถาม state</>}
        body={<>กราฟอ่านแฟ้มก่อนแล้วเดินทางเดียว อีกทางไม่ทำงานเลย ไม่ใช่เดินทั้งสองทาง</>}
        visual={<Fork step="fork" />}
      />
      <Explain
        id="37-005"
        section={FORK}
        phase="know"
        title={<>ไล่ค่า 5 ผ่านทางแยก</>}
        body={<>5 ไม่มากกว่า 10 ทางไปสถานี <C>small</C> ถูกเลือก; สถานี <C>big</C> ไม่ได้ทำงาน แฟ้มจึงได้ <C>label</C> เป็น 'ไม่เกิน 10'</>}
        visual={<Fork step="trace5" />}
      />
      <Example
        id="37-006"
        section={FORK}
        phase="know"
        title={<>ทางแยกสี่บรรทัดที่ทำงานจริง</>}
        body={<><C>addConditionalEdges</C> วางอยู่ระหว่างสถานีกับประตู END; รันสองค่าออกสองทาง</>}
        snippet="run"
        lines={[[22, 26], [31, 32]]}
        highlight={[[24, 24]]}
      />

      {/* ---------------- Topic 2: router ---------------- */}
      <Topic id="37-007" section={ROUTER} topic="router" title={<>router: ฟังก์ชันที่ตอบว่าทางไหน</>} body={<>ใครตอบ และตอบด้วยอะไร</>} visual={<Fork step="ask" />} />
      <Explain
        id="37-008"
        section={ROUTER}
        phase="know"
        title={<>router คือป้ายทางแยกที่อ่านแฟ้ม</>}
        body={<>เปิดแฟ้มอ่าน แล้วคืนชื่อทางหนึ่งชื่อ — ไม่ได้ทำงานอื่นและไม่เขียนอะไรลงแฟ้ม</>}
        visual={<Fork step="ask" highlight="router" />}
      />
      <Explain
        id="37-009"
        section={ROUTER}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นแรกของการเรียก</>}
        body={<>ที่ตั้งทางแยก กับคนตอบ — ชิ้นที่ 3 (<C>pathMap</C>) อยู่หัวข้อถัดไป</>}
        visual={<Flow steps={['1 source', '2 router']} />}
      />
      <Explain
        id="37-010"
        section={ROUTER}
        phase="parts"
        title={<>ชิ้นที่ 1: source บอกว่าทางแยกอยู่ตรงไหน</>}
        body={<>ใส่ชื่อสถานี ถ้าจะถามหลังสถานีนั้น หรือ <C>START</C> ถ้าจะถามตั้งแต่เปิดกราฟ — บทนี้ใช้ <C>START</C></>}
        visual={<SourcePick />}
      />
      <Anatomy
        id="37-011"
        section={ROUTER}
        phase="parts"
        title={<>ชิ้นที่ 2: router อ่าน state แล้วตอบ</>}
        body={<>ฟังก์ชันรับ state อ่าน <C>value</C> ส่วนที่เหลือคือ ternary ธรรมดา</>}
        pieces={[
          { text: '(state) => (', n: 1 },
          { text: 'state.value > 10', n: 2 },
          { text: ' ? "big" : "small")', n: 3 },
          { text: ',' },
        ]}
        items={[<>รับ state ทั้งแฟ้ม</>, <>เงื่อนไขที่อ่านจากแฟ้ม</>, <>สองชื่อทางที่ตอบได้</>]}
      />
      <Explain
        id="37-012"
        section={ROUTER}
        phase="watchout"
        title={<>ต่อไป: จุดที่ทำให้ทางแยกพัง</>}
        body={<>เรื่องเดียว อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="37-013"
        section={ROUTER}
        phase="watchout"
        title={<>router คืนของที่จะเขียนลงแฟ้ม</>}
        symptom={<>ขึ้น error ว่าหาปลายทางไม่เจอ</>}
        cause={<>router ไม่ใช่สถานี — คืนได้แค่ชื่อทาง</>}
        fix={<>เขียน <C>label</C> ในสถานี</>}
        visual={<Fork step="writeX" />}
      />
      <Output
        id="37-014"
        section={ROUTER}
        phase="watchout"
        title={<>ของจริง: Branch condition returned …</>}
        body={<>router คืน <C>{'{ label: … }'}</C> จึงไม่มีชื่อทางให้ไปต่อ</>}
        snippet="branch"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัด stack ด้วย …</>}
      />

      {/* ---------------- Topic 3: pathMap ---------------- */}
      <Topic id="37-015" section={MAP} topic="pathmap" title={<>pathMap: ชื่อทางกับชื่อสถานี</>} body={<>ตารางที่บอกว่าชื่อทางไหนไปสถานีไหน</>} visual={<Fork step="names" />} />
      <Explain
        id="37-016"
        section={MAP}
        phase="know"
        title={<>pathMap คือตารางแปลงชื่อ</>}
        body={<>ซ้าย = ชื่อที่ router คืน ขวา = ชื่อสถานี; ถ้าตั้งชื่อทางให้ตรงกับชื่อสถานีอยู่แล้ว ไม่ต้องมีตาราง</>}
        visual={<Fork step="names" highlight="table" />}
      />
      <Explain
        id="37-017"
        section={MAP}
        phase="parts"
        title={<>ต่อไป: 2 เรื่องของ pathMap</>}
        body={<>ทำตารางหนึ่งแถวต่อหนึ่งทาง และดูว่าทุกทางมีปลายทางจริง</>}
        visual={<Flow steps={['1 แถวในตาราง', '2 ปลายทางที่มีจริง']} />}
      />
      <Anatomy
        id="37-018"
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
        id="37-019"
        section={MAP}
        phase="parts"
        title={<>ชิ้นที่ 2: ทุกทางต้องมีปลายทางจริง</>}
        body={<><C>pathMap</C> คือรายชื่อปลายทางทั้งหมด ถ้าทางไหนไม่มีสถานีรับ <C>compile</C> จะไม่ผ่าน</>}
        visual={<Fork step="names" highlight="landing" />}
      />
      <Explain
        id="37-020"
        section={MAP}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ชื่อไม่ตรง</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="37-021"
        section={MAP}
        phase="watchout"
        title={<>ชื่อทางที่ไม่มีสถานี: ไม่พัง แต่เงียบ</>}
        symptom={<>ไม่มี error แต่ <C>label</C> เป็น <C>''</C></>}
        cause={<><C>'big'</C> ไม่ใช่ชื่อสถานี</>}
        fix={<>ตั้งชื่อให้ตรง หรือใส่ <C>pathMap</C></>}
        visual={<Fork step="badName" />}
      />
      <Output
        id="37-022"
        section={MAP}
        phase="watchout"
        title={<>ของจริง: ค่า 20 ไม่มีใครเดินไป</>}
        body={<>ค่า 5 ทำงาน ค่า 20 เงียบ — <C>label</C> ยังเป็น <C>''</C></>}
        snippet="silent"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="37-023"
        section={MAP}
        phase="watchout"
        title={<>pathMap ไม่ครบ: ไม่ผ่านตั้งแต่ compile</>}
        symptom={<><C>UnreachableNodeError</C>: Node large is not reachable</>}
        cause={<>ไม่มีแถวไหนชี้ไปสถานี <C>large</C></>}
        fix={<>ใส่ทุกทางที่ router คืนได้</>}
        visual={<Fork step="missingRow" />}
      />
      <Output
        id="37-024"
        section={MAP}
        phase="watchout"
        title={<>ของจริง: UnreachableNodeError</>}
        body={<>ยังไม่ทัน <C>invoke</C> ก็ throw ตอน <C>compile()</C></>}
        snippet="unreachable"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดคำอธิบายต่อท้ายกับ stack ด้วย …</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="37-025"
        section="Closing"
        title={<>ทางตรงหรือทางแยก</>}
        left={<><B>addEdge</B>: รู้แน่ว่าต่อไปสถานีไหนทุกครั้ง</>}
        right={<><B>addConditionalEdges</B>: ต้องอ่านแฟ้มก่อนแล้วเลือก</>}
        takeaway={<>อยากเขียน state พร้อมเลือกทาง ใช้ Command (Part 40)</>}
      />
      <Compare
        id="37-026"
        section="Closing"
        title={<>ครัวจริงกับกราฟนี้ต่างกันตรงไหน</>}
        left={<><B>ป้ายจริง</B>: ชี้ไปที่ที่ไม่มีในผังได้</>}
        right={<><B>router</B>: คืนได้แค่ชื่อสถานีที่มีอยู่จริง</>}
        takeaway={<>ชื่อที่ไม่มีจึงเงียบ หรือไม่ผ่าน compile</>}
      />
      <Summary
        id="37-027"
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
        id="37-028"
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
