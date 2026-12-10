import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary } from '../components';
import { Declare, StationMap } from '../visuals/part-40';
import { listings, meta, outputs, topics } from './part-40.data';

const TOPIC = 'Command: update + goto';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part40() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="40-001"
        section="Opening"
        title={<>Command: เขียน state แล้วเลือกทางในก้าวเดียว</>}
        body={<>จบ Part นี้ คุณให้สถานีเขียน state และเลือกสถานีถัดไปในใบเดียว และรู้ทันทีว่าอะไรทำให้กราฟไม่ผ่าน compile</>}
      />
      <Explain
        id="40-002"
        section="Opening"
        title={<>Part 37: สองจังหวะ สองที่</>}
        body={<>สถานีเขียนแฟ้ม แล้วป้ายทางแยกที่อยู่อีกที่หนึ่งอ่านแฟ้มเลือกสถานี — คนที่รู้ว่าตัวเองเขียนอะไร ไม่ใช่คนเลือกทาง</>}
        visual={<StationMap step="split" />}
      />

      {/* ---------------- Topic: Command ---------------- */}
      <Explain
        id="40-003"
        section={TOPIC}
        phase="know"
        title={<>Command: ใบเดียวที่สถานีคืนเอง</>}
        body={<><C>Command</C> ตัวเดียวกับที่ใช้ resume ใน Part 26 — ใส่ <C>update</C> กับ <C>goto</C> แล้วคืนจากสถานี ไม่ต้องมีป้ายทางแยก</>}
        visual={<StationMap step="one" />}
      />
      <Explain
        id="40-004"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 1: update คือของที่จะเขียน</>}
        body={<>ใส่ช่องที่จะเขียนเหมือนตอนคืน object เดิม ไม่ใส่ <C>goto</C> ก็ได้ — เส้นตายตัว (<C>addEdge</C>) พาไปต่อเอง</>}
        visual={<StationMap step="update" />}
      />
      <Example
        id="40-005"
        section={TOPIC}
        phase="parts"
        title={<>รันจริง: update อย่างเดียว</>}
        body={<>start เขียน 5 แล้ว <C>addEdge</C> จาก start ไป finish พาไปบวก 10 — invoke ครั้งเดียว</>}
        snippet="updateOnly"
        lines={[[8, 10], [13, 13], [17, 17]]}
        notice={PROBE}
      />
      <Explain
        id="40-006"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 2: goto บอกสถานีถัดไป</>}
        body={<>ในใบเดียวกับที่เขียน: ใส่ชื่อสถานี หรือ <C>END</C>; คิดจาก state ที่เพิ่งอ่านได้ เหมือนป้ายทางแยกที่ย้ายเข้ามาอยู่ในสถานี</>}
        visual={<StationMap step="goto" />}
      />
      <Example
        id="40-007"
        section={TOPIC}
        phase="parts"
        title={<>goto คิดจากค่าในแฟ้ม</>}
        body={<>350 ไป auto, 2500 ไป manager — ฟังก์ชัน <C>decide</C> ตัวเดียวใช้ทั้ง update และ goto</>}
        snippet="gotoFromState"
        lines={[[12, 15], [23, 24]]}
        highlight={[[13, 14]]}
        notice={PROBE}
      />
      <Anatomy
        id="40-008"
        section={TOPIC}
        phase="parts"
        title={<>สองช่องของใบ Command</>}
        body={<>สองช่องที่ใช้บ่อยที่สุดของใบนี้:</>}
        pieces={[
          { text: 'new Command({ ' },
          { text: 'update: { value: 1 }', n: 1 },
          { text: ', ' },
          { text: 'goto: "finish"', n: 2 },
          { text: ' })' },
        ]}
        items={[<>ช่องที่จะเขียนลงแฟ้ม</>, <>ชื่อสถานีที่จะไปต่อ</>]}
      />
      <Explain
        id="40-009"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 3: ends อยู่ที่ addNode</>}
        body={<>กราฟต้องรู้ล่วงหน้าว่าใบ <C>Command</C> ของสถานีนี้จะชี้ไปไหนได้ — จึงประกาศที่อาร์กิวเมนต์ที่สามของ <C>addNode</C> ไม่ใช่บนใบ</>}
        visual={<Declare step="ends" />}
      />
      <Code
        id="40-010"
        section={TOPIC}
        phase="parts"
        title={<>ของจริง: addNode ที่ประกาศ ends</>}
        body={<><C>ends</C> เป็นอาร์กิวเมนต์ที่สาม ต่อจากชื่อสถานีและฟังก์ชันที่คืน <C>Command</C></>}
        snippet="lesson"
        lines={[[23, 32]]}
        highlight={[[31, 31]]}
      />

      {/* ---------------- The whole program ---------------- */}
      <Explain
        id="40-011"
        section={TOPIC}
        phase="example"
        title={<>ไล่ค่า 0 ผ่านสองสถานี</>}
        body={<>start เขียน 1 แล้วชี้ finish; finish อ่าน 1 บวก 10 เขียน 11 — invoke ครั้งเดียวจบ</>}
        visual={<StationMap step="trace" />}
      />
      <Example
        id="40-012"
        section={TOPIC}
        phase="example"
        title={<>รันจริง: ได้ {`{ value: 11 }`}</>}
        body={<>finish ต่อจาก start ใน invoke เดียว แล้วพิมพ์ผลจริง</>}
        snippet="run"
        lines={[[33, 36], [38, 39]]}
        highlight={[[38, 38]]}
      />

      {/* ---------------- What goes wrong ---------------- */}
      <Error
        id="40-013"
        section={TOPIC}
        phase="watchout"
        title={<>ลืม ends: พังตั้งแต่ compile</>}
        symptom={<>ขึ้น <C>UnreachableNodeError</C></>}
        cause={<>ชี้ไป finish แต่ไม่ได้ประกาศว่าสถานีนี้ไปถึงได้</>}
        fix={<>ใส่ <C>{`{ ends: ["finish"] }`}</C> เป็นอาร์กิวเมนต์ที่สาม</>}
        visual={<Declare step="missing" />}
      />
      <Output
        id="40-014"
        section={TOPIC}
        phase="watchout"
        title={<>ของจริง: UnreachableNodeError</>}
        body={<>ยังไม่ทัน invoke ก็ throw ตอน <C>compile()</C> และข้อความบอกวิธีแก้ไว้แล้ว</>}
        snippet="noEnds"
        notice={<>{PROBE} · ตัด stack ด้วย …</>}
      />
      <Error
        id="40-015"
        section={TOPIC}
        phase="watchout"
        title={<>วาง addEdge ไว้ด้วย: วิ่งสองทาง</>}
        symptom={<>ไม่มี error แต่ผลมีของทางอื่นปน</>}
        cause={<><C>Command</C> เป็นเส้นเพิ่ม ไม่แทนเส้นตายตัว</>}
        fix={<>ถ้าให้ <C>Command</C> เลือกทาง ตัด <C>addEdge</C> จากสถานีนั้นออก</>}
        visual={<Declare step="two" />}
      />
      <Output
        id="40-016"
        section={TOPIC}
        phase="watchout"
        title={<>ของจริง: สองทางรันทั้งคู่</>}
        body={<>start, audit, finish รันหมด และได้ <C>seen</C> จากทางที่ไม่ควรไป</>}
        snippet="twoRoads"
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="40-017"
        section="Closing"
        title={<>Command หรือ conditional edge</>}
        left={<><B>addConditionalEdges</B>: สถานีเขียน state, ป้ายเลือกทาง</>}
        right={<><B>Command</B>: เขียนและเลือกในใบเดียว</>}
        takeaway={<>ทางเดียวง่าย ๆ router อ่านง่ายกว่า</>}
      />
      <Compare
        id="40-018"
        section="Closing"
        title={<>ครัวจริงกับ Command</>}
        left={<><B>ครัวจริง</B>: คนเขียนแฟ้มกับคนเลือกสถานีเป็นคนละคน</>}
        right={<><B>Command</B>: สถานีเดียวทำทั้งสองอย่าง</>}
        takeaway={<>จุดที่ภาพไม่ตรง: ครัวจริงไม่มีสถานีที่เลือกทางเอง</>}
      />
      <Summary
        id="40-019"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>คืน <C>Command</C> จากสถานี พร้อม <C>update</C> และ <C>goto</C></>,
          <>ประกาศ <C>ends</C> ให้ครบทุกปลายทาง</>,
          <>รู้ว่าพังตอน compile หรือเงียบ</>,
          <>ต่อไป Part 41: เก็บ state ข้ามโปรเซส</>,
        ]}
      />
      <Sources
        id="40-020"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — Command, ends, static edges from the same node (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-send-command">LangGraph docs: Use Send and Command — Command and the ends declaration (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/Command">LangGraph API reference: Command — update, goto, graph, resume (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
