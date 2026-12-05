import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary } from '../components';
import { CommandMap } from '../visuals/part-40';
import { listings, meta, outputs, topics } from './part-40.data';

const TOPIC = 'Command: update + goto';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part40() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="40-001"
        section="Opening"
        title={<>Command: เขียน state แล้วเลือกทางในก้าวเดียว</>}
        body={<>จบ Part นี้ คุณให้สถานีเขียน state และเลือกสถานีถัดไปในใบเดียว และรู้ว่าลืมอะไรแล้วกราฟไม่ผ่าน compile</>}
      />
      <Explain
        id="40-002"
        section="Opening"
        title={<>Part 37 ทำงานสองจังหวะ</>}
        body={<>สถานีเขียนแฟ้มก่อน แล้วป้ายทางแยกค่อยอ่านแฟ้มเลือกสถานี — สองคนสองที่ ต้องต่อสายให้ตรงกัน</>}
        visual={<CommandMap step="split" />}
      />

      {/* ---------------- Topic: Command ---------------- */}
      <Explain
        id="40-003"
        section={TOPIC}
        phase="know"
        title={<>Command ยุบสองจังหวะไว้ที่สถานี</>}
        body={<><C>Command</C> ตัวเดียวกับที่ใช้ resume ใน Part 26 — คราวนี้ใส่ <C>update</C> กับ <C>goto</C> กราฟจึงไม่ต้องมีป้ายทางแยก</>}
        visual={<CommandMap step="merged" />}
      />
      <Explain
        id="40-004"
        section={TOPIC}
        phase="know"
        title={<>ไล่ค่า 0 ผ่านสองสถานี</>}
        body={<>start เขียน 1 แล้วชี้ finish; finish อ่าน 1 บวก 10 เขียน 11 — invoke ครั้งเดียวจบ</>}
        visual={<CommandMap step="trace" />}
      />
      <Explain
        id="40-005"
        section={TOPIC}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ Command</>}
        body={<><C>update</C> กับ <C>goto</C> อยู่ในใบที่ node คืน ส่วน <C>ends</C> อยู่ที่ <C>addNode</C> — แต่ละชิ้นมีสไลด์ของตัวเอง</>}
        visual={<Flow steps={['1 update', '2 goto', '3 ends']} />}
      />
      <Explain
        id="40-006"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 1: update เขียนแฟ้ม</>}
        body={<>ใส่ช่องที่จะเขียนเหมือนคืน object เดิม ใส่ตัวเดียวไม่มี <C>goto</C> ก็ได้ เส้นตายตัวพาไปต่อเอง</>}
        visual={<CommandMap step="update" />}
      />
      <Example
        id="40-007"
        section={TOPIC}
        phase="parts"
        title={<>ของจริง: Command ที่มีแค่ update</>}
        body={<>ไม่มี goto — เส้นตายตัวพาไปต่อ</>}
        snippet="updateOnly"
        lines={[[8, 10], [12, 14], [17, 17]]}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="40-008"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 2: goto บอกสถานีถัดไป</>}
        body={<>เหมือน conditional edge ที่ตัดสินใจในสถานี: ใส่ชื่อสถานี หรือ <C>END</C>; รับ <C>Send</C> ของ Part 39 ได้ด้วย ยังไม่ต้องใช้</>}
        visual={<CommandMap step="goto" />}
      />
      <Example
        id="40-009"
        section={TOPIC}
        phase="parts"
        title={<>ของจริง: goto คิดจากค่าที่เพิ่งอ่าน</>}
        body={<>350 ไป auto, 2500 ไป manager — โปรแกรมเดียวตัดสินจาก state</>}
        snippet="gotoFromState"
        lines={[[12, 15], [23, 24]]}
        highlight={[[13, 14]]}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Anatomy
        id="40-010"
        section={TOPIC}
        phase="parts"
        title={<>ชิ้นที่ 3: ends อยู่ที่ addNode ไม่ใช่ที่ Command</>}
        body={<>อาร์กิวเมนต์ที่สามของ <C>addNode</C></>}
        pieces={[
          { text: '.addNode(' },
          { text: '"start", ', n: 1 },
          { text: '() => ' },
          { text: 'new Command({ … }), ', n: 2 },
          { text: '{ ends: ["finish"] },', n: 3 },
          { text: ')' },
        ]}
        items={[
          <>ชื่อสถานี</>,
          <>ฟังก์ชันที่คืน <C>Command</C></>,
          <>รายชื่อทางที่ชี้ไปได้</>,
        ]}
      />
      <Explain
        id="40-011"
        section={TOPIC}
        phase="parts"
        title={<>ทำไมต้องประกาศ ends</>}
        body={<>กราฟตรวจตอน compile ว่าทุกสถานีมีทางเข้า <C>ends</C> คือรายชื่อที่บอกว่าสถานีนี้ชี้ไปไหนได้ และยังใช้วาดผัง</>}
        visual={<CommandMap step="ends" />}
      />
      <Explain
        id="40-012"
        section={TOPIC}
        phase="example"
        title={<>ต่อไป: โปรแกรมเต็มที่รันได้</>}
        body={<>สองสไลด์: สถานี start ที่คืน Command กับส่วนที่เหลือของกราฟและ invoke</>}
        visual={<Flow steps={['1 สถานี start', '2 ที่เหลือ + invoke']} />}
      />
      <Code
        id="40-013"
        section={TOPIC}
        phase="example"
        title={<>สถานี start คืน Command พร้อม ends</>}
        body={<><C>addNode</C> รับฟังก์ชันที่คืน <C>Command</C> และประกาศ <C>ends</C> เป็นอาร์กิวเมนต์ที่สาม</>}
        snippet="lesson"
        lines={[[24, 32]]}
        highlight={[[31, 31]]}
      />
      <Example
        id="40-014"
        section={TOPIC}
        phase="example"
        title={<>ที่เหลือของกราฟกับผลจริง</>}
        body={<>finish บวก 10, invoke ครั้งเดียว, ได้ <C>{'{ value: 11 }'}</C></>}
        snippet="run"
        lines={[[33, 36], [38, 39]]}
        highlight={[[38, 38]]}
      />
      <Explain
        id="40-015"
        section={TOPIC}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่พลาดง่าย</>}
        body={<>ทั้งคู่เป็นเรื่องของเส้นทาง ไม่ใช่วิธีเขียนฟังก์ชัน อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="40-016"
        section={TOPIC}
        phase="watchout"
        title={<>ลืม ends: พังตั้งแต่ compile</>}
        symptom={<>ขึ้น <C>UnreachableNodeError</C></>}
        cause={<>ชี้ไป finish แต่ไม่ได้ประกาศว่าสถานีนี้ไปถึงได้</>}
        fix={<>ใส่ <C>{'{ ends: ["finish"] }'}</C> ที่ addNode</>}
        visual={<CommandMap step="noEnds" />}
      />
      <Output
        id="40-017"
        section={TOPIC}
        phase="watchout"
        title={<>ของจริง: UnreachableNodeError</>}
        body={<>ยังไม่ทัน invoke ก็ throw ตอน compile() และข้อความบอกวิธีแก้ไว้แล้ว</>}
        snippet="noEnds"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัด stack ด้วย …</>}
      />
      <Error
        id="40-018"
        section={TOPIC}
        phase="watchout"
        title={<>วาง addEdge ไว้ด้วย: วิ่งสองทาง</>}
        symptom={<>ไม่มี error แต่ผลมีของทางอื่นปน</>}
        cause={<><C>Command</C> เป็นเส้นเพิ่ม ไม่ได้แทนเส้นตายตัว</>}
        fix={<>ถ้าให้ <C>Command</C> เลือกทาง ตัด <C>addEdge</C> ออกจากสถานีนั้น</>}
        visual={<CommandMap step="twoRoads" />}
      />
      <Output
        id="40-019"
        section={TOPIC}
        phase="watchout"
        title={<>ของจริง: สองทางรันทั้งคู่</>}
        body={<>start, audit, finish รันหมด และได้ seen จากทางที่ไม่ควรไป</>}
        snippet="twoRoads"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="40-020"
        section="Closing"
        title={<>Command หรือ conditional edge</>}
        left={<><B>addConditionalEdges</B>: node เขียน state, ป้ายเลือกทาง</>}
        right={<><B>Command</B>: เขียนและเลือกในใบเดียว</>}
        takeaway={<>ทางเดียวง่าย ๆ router อ่านง่ายกว่า</>}
      />
      <Compare
        id="40-021"
        section="Closing"
        title={<>ครัวจริงกับ Command ต่างกันตรงไหน</>}
        left={<><B>ครัวจริง</B>: คนเขียนแฟ้มไม่ใช่คนเลือกสถานี</>}
        right={<><B>Command</B>: สั่งจากใน tool หรือ resume หลัง interrupt ได้</>}
        takeaway={<>สองอย่างนี้ร้านอาหารไม่มีภาพให้</>}
      />
      <Summary
        id="40-022"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>คืน <C>new Command({'{ update, goto }'})</C> จากสถานี</>,
          <>ประกาศ <C>ends</C> ให้ครบทุกปลายทาง</>,
          <>แยกได้ว่าพังตอน compile หรือเงียบ</>,
          <>ต่อไป Part 41: เก็บ state ข้ามโปรเซส</>,
        ]}
      />
      <Sources
        id="40-023"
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
