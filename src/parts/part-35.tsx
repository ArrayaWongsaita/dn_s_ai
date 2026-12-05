import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { SheetFlow, StateSheet } from '../visuals/part-35';
import { listings, meta, outputs, topics } from './part-35.data';

const UPDATE = 'คืนแค่ช่องที่เปลี่ยน';
const START = 'ค่าเริ่มต้นของช่อง';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part35() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="35-001"
        section="Opening"
        title={<>แฟ้มออเดอร์: คืนแค่ช่องที่เปลี่ยน</>}
        body={<>จบ Part นี้ คุณให้สองสถานีเขียนแฟ้มออเดอร์คนละช่อง และบอกได้ว่าค่าเริ่มต้นกับผลลัพธ์มาจากไหน</>}
      />
      <Explain
        id="35-002"
        section="Opening"
        title={<>Part 34: สร้างกราฟแรกด้วย LangGraph</>}
        body={<>Part 34 สอน graph = state + node + edge; สถานี <C>upper</C> คืนแค่ <C>output</C> แต่ผล <C>invoke</C> มี <C>input</C> อยู่ครบ</>}
        visual={<StateSheet step="one" />}
      />

      {/* ---------------- Topic 1: update ---------------- */}
      <Topic id="35-003" section={UPDATE} topic="update" title={<>คืนแค่ช่องที่เปลี่ยน</>} body={<>สถานีเขียนช่องที่มีในแฟ้ม; LangGraph เติมช่องนั้น</>} visual={<StateSheet step="slots" />} />
      <Explain
        id="35-004"
        section={UPDATE}
        phase="know"
        title={<>state คือแฟ้มออเดอร์ที่มีช่องชื่อ</>}
        body={<>ทุกสถานีอ่านแฟ้มเดียวกัน; แต่ละ key เป็นช่องเก็บค่าเดียว — <C>count</C> เก็บตัวเลข, <C>note</C> เก็บข้อความ</>}
        visual={<StateSheet step="slots" highlight="boxes" />}
      />
      <Code
        id="35-005"
        section={UPDATE}
        phase="know"
        title={<>สองช่องนี้ประกาศด้วย StateSchema</>}
        body={<><C>count</C> เป็นตัวเลข <C>note</C> เป็นข้อความ; <C>.default()</C> คือค่าที่พิมพ์ไว้ในช่องตั้งแต่ยังไม่มีใครเขียน</>}
        snippet="lesson"
        lines={[[13, 16]]}
      />
      <Explain
        id="35-006"
        section={UPDATE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการคืนบางช่อง</>}
        body={<>คืนเฉพาะช่องที่แก้ (ชื่อต้องมีในแฟ้ม) → LangGraph เติมเฉพาะช่องนั้น → ค่าใหม่แทนค่าเดิม</>}
        visual={<SheetFlow steps={['คืนบางช่อง', 'เติมเฉพาะช่อง', 'ทับค่าเดิม']} />}
      />
      <Code
        id="35-007"
        section={UPDATE}
        phase="parts"
        title={<>ชิ้นที่ 1: สถานีคืนแค่ช่องของตัวเอง</>}
        body={<><C>increment</C> คืน <C>count</C> อย่างเดียว; <C>addNote</C> คืน <C>note</C> อย่างเดียว — ไม่ต้อง spread state ทั้งก้อน</>}
        snippet="lesson"
        lines={[[19, 24]]}
        highlight={[[20, 20], [23, 23]]}
      />
      <Explain
        id="35-008"
        section={UPDATE}
        phase="parts"
        title={<>ชิ้นที่ 2: เติมเฉพาะช่องที่คืน</>}
        body={<>ช่องที่ไม่ได้อยู่ใน object ที่คืน ยังคงค่าเดิม; แฟ้มออเดอร์จึงไม่หายไปครึ่งใบ</>}
        visual={<StateSheet step="merge" highlight="count" />}
      />
      <Explain
        id="35-009"
        section={UPDATE}
        phase="parts"
        title={<>ชิ้นที่ 3: ค่าใหม่ทับค่าเดิม</>}
        body={<>ค่าที่คืนแทนที่ค่าเดิม LangGraph ไม่บวกให้; ค่าใหม่ชนะค่าเก่า; Part 36 สอนสะสม</>}
        visual={<StateSheet step="overwrite" />}
      />
      <Example
        id="35-010"
        section={UPDATE}
        phase="example"
        title={<>ตัวอย่างจริง: เริ่ม count 10</>}
        body={<>กราฟเดิมจาก Part 34: 10 มาจาก <C>invoke</C>; <C>increment</C> คำนวณ 10+1; <C>invoke</C> คืน state ทั้งก้อน</>}
        snippet="second"
        lines={[[19, 24], [35, 36]]}
        highlight={[[20, 20], [23, 23]]}
      />
      <Explain
        id="35-011"
        section={UPDATE}
        phase="watchout"
        title={<>ต่อไป: ทบทวนจุดที่หายเงียบ</>}
        body={<>Part 34 สอนเรื่องนี้แล้ว; สไลด์ถัดไปสรุป อาการ → สาเหตุ → วิธีแก้ ในแฟ้มออเดอร์นี้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="35-012"
        section={UPDATE}
        phase="watchout"
        title={<>Part 34: คืนผิดชื่อ/แก้ตรง ๆ = หายเงียบ</>}
        symptom={<>ค่าที่คืนไม่ถึงช่อง; ไม่มี error</>}
        cause={<>key ไม่มีใน schema หรือแก้ state ตรง ๆ</>}
        fix={<>คืน key ตาม schema</>}
        visual={<StateSheet step="recall" />}
      />

      {/* ---------------- Topic 2: starting value ---------------- */}
      <Topic id="35-013" section={START} topic="start" title={<>ค่าเริ่มต้นของช่อง</>} body={<>ก่อนสถานีแรก ช่องมีค่าอะไร</>} visual={<StateSheet step="default" />} />
      <Explain
        id="35-014"
        section={START}
        phase="know"
        title={<>ช่องได้ค่าแรกจาก invoke หรือ .default()</>}
        body={<>ส่ง <C>{'{ count: 10 }'}</C> → เริ่ม 10; ไม่ส่ง <C>count</C> → ใช้ <C>.default(0)</C>; ไม่มีทั้งสองอย่าง → ช่องไม่มีค่า</>}
        visual={<StateSheet step="default" highlight="count" />}
      />
      <Example
        id="35-015"
        section={START}
        phase="example"
        title={<>ตัวอย่างจริง: ไม่ส่ง count → เริ่ม 0</>}
        body={<><C>count</C> ไม่ได้อยู่ใน <C>invoke</C>; <C>increment</C> อ่าน 0 แล้วบวกเป็น 1</>}
        snippet="first"
        lines={[[31, 32]]}
      />
      <Error
        id="35-016"
        section={START}
        phase="watchout"
        title={<>ลืม .default() แล้วไม่ส่งค่า: NaN</>}
        symptom={<>Validation failed … received NaN</>}
        cause={<>ลบ <C>.default(0)</C> ออก → <C>undefined + 1</C></>}
        fix={<>ใส่ <C>.default(0)</C> หรือส่ง <C>count</C></>}
        visual={<StateSheet step="empty" />}
      />
      <Output
        id="35-017"
        section={START}
        phase="watchout"
        title={<>ผลจริง: schema ไม่รับ NaN</>}
        body={<>ค่าเพิ่มไม่ได้ จึงพังก่อนได้ผลลัพธ์</>}
        snippet="errNaN"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="35-018"
        section="Closing"
        title={<>แฟ้มจริง กับ state</>}
        left={<><B>ในครัว</B>: ทุกสถานีเขียนแผ่นเดียว; ชื่อผิดมีคนเห็น</>}
        right={<><B>state</B>: สถานีคืนบางช่อง; ชื่อผิดเงียบ</>}
        takeaway={<>หยุดตรงที่โค้ดไม่เตือนชื่อช่องผิด</>}
        visual={<StateSheet step="merge" />}
      />
      <Summary
        id="35-019"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ state หลายช่อง</>,
          <>สถานีคืนเฉพาะช่องที่เปลี่ยน</>,
          <>ช่องอื่นอยู่; ค่าใหม่ทับค่าเดิม</>,
          <>ค่าเริ่มต้นจาก <C>invoke</C>/<C>.default()</C></>,
          <>ต่อไป Part 36: ทำให้ช่องสะสม</>,
        ]}
      />
      <Sources
        id="35-020"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — state, channels, partial updates (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-state">LangGraph docs: Define and update state — nodes return updates, invoke returns the whole state (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/web/StateSchema">LangGraph API reference: StateSchema — LastValue, native default (reference.langchain.com)</A>,
          <A href="https://zod.dev/api#defaults">Zod docs: Defaults — z.string().default, parse(undefined) (zod.dev)</A>,
        ]}
      />
    </Deck>
  );
}
