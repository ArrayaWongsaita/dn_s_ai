import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { Recall, SlotSource, StateSheet } from '../visuals/part-35';
import { listings, meta, outputs, topics } from './part-35.data';

const UPDATE = 'คืนแค่ช่องที่เปลี่ยน';
const START = 'ค่าเริ่มต้นของช่อง';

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
        title={<>กราฟเดิม: สถานี upper คืนช่องเดียว</>}
        body={<>state (แฟ้มออเดอร์) มี input กับ output; upper (node) คืนแค่ช่อง output แต่ผล invoke มี input ครบ</>}
        visual={<Recall />}
      />
      <Focus
        id="35-003"
        section="Opening"
        title={<>ช่องที่ไม่ได้คืน ยังอยู่ได้อย่างไร</>}
        body={<>สถานีไม่ได้คืน input — ทำไมช่องนั้นยังอยู่? และก่อนสถานีแรก ช่องมีค่าอะไร? สองคำถามนี้คือเรื่องของ Part นี้</>}
      />

      {/* ---------------- Topic 1: update ---------------- */}
      <Topic
        id="35-004"
        section={UPDATE}
        topic="update"
        title={<>คืนแค่ช่องที่เปลี่ยน</>}
        body={<>สถานีคืนเฉพาะช่องที่แก้ — LangGraph เติมช่องนั้นให้</>}
        visual={<StateSheet step="map" />}
      />
      <Explain
        id="35-005"
        section={UPDATE}
        phase="know"
        title={<>state คือแฟ้มออเดอร์ที่มีช่องชื่อ</>}
        body={<>ทุกสถานีอ่านแฟ้มใบเดียวกัน; แต่ละช่องเก็บค่าเดียว — <C>count</C> เก็บตัวเลข, <C>note</C> เก็บข้อความ</>}
        visual={<StateSheet step="slots" />}
      />
      <Code
        id="35-006"
        section={UPDATE}
        phase="know"
        title={<>สองช่องนี้ประกาศด้วย StateSchema</>}
        body={<><C>count</C> เป็น <C>z.number()</C>, <C>note</C> เป็น <C>z.string()</C>; <C>.default()</C> คือค่าที่พิมพ์ไว้ในช่องก่อนใครเขียน</>}
        snippet="lesson"
        lines={[[13, 16]]}
      />
      <Code
        id="35-007"
        section={UPDATE}
        phase="parts"
        title={<>สถานีคืนแค่ช่องของตัวเอง</>}
        body={<><C>increment</C> คืน <C>count</C> ช่องเดียว; <C>addNote</C> คืน <C>note</C> ช่องเดียว — ไม่ต้องคืนทั้งแฟ้ม</>}
        snippet="lesson"
        lines={[[19, 24]]}
        highlight={[[20, 20], [23, 23]]}
      />
      <Explain
        id="35-008"
        section={UPDATE}
        phase="parts"
        title={<>ช่องที่ไม่คืน อยู่ต่อ</>}
        body={<>object ที่คืนเป็นชุดค่าบางช่อง: LangGraph เปลี่ยนเฉพาะช่องที่อยู่ในนั้น ช่อง <C>note</C> จึงไม่หายไป</>}
        visual={<StateSheet step="merge" />}
      />
      <Explain
        id="35-009"
        section={UPDATE}
        phase="parts"
        title={<>LangGraph ไม่บวกให้</>}
        body={<>ค่าที่คืนแทนที่ค่าเดิมทันที; การบวกอยู่ที่ <C>state.count + 1</C> ในสถานี ไม่ใช่ใน LangGraph — Part 36 สอนสะสม</>}
        visual={<StateSheet step="overwrite" />}
      />
      <Example
        id="35-010"
        section={UPDATE}
        phase="example"
        title={<>รันจริง: เริ่ม count 10</>}
        body={<><C>invoke</C> ส่ง <C>count: 10</C> เข้าไป; <C>increment</C> คำนวณ 10 + 1; ผลลัพธ์คือ state ทั้งใบ</>}
        snippet="second"
        lines={[[19, 24], [35, 36]]}
      />
      <Error
        id="35-011"
        section={UPDATE}
        phase="watchout"
        title={<>คืนผิดชื่อ: ไม่มี error</>}
        symptom={<>count ยังเป็น 10</>}
        cause={<><C>cuont</C> ไม่มีใน schema; แก้ <C>state</C> ตรง ๆ ก็ไม่ถูกบันทึก</>}
        fix={<>คืนชื่อช่องให้ตรงกับ <C>StateSchema</C></>}
        visual={<StateSheet step="silent" />}
      />

      {/* ---------------- Topic 2: starting value ---------------- */}
      <Topic
        id="35-012"
        section={START}
        topic="start"
        title={<>ค่าเริ่มต้นของช่อง</>}
        body={<>ก่อนสถานีแรก ช่องมีค่าอะไร</>}
        visual={<SlotSource step="question" />}
      />
      <Explain
        id="35-013"
        section={START}
        phase="know"
        title={<>invoke มาก่อน .default()</>}
        body={<>ส่ง <C>{'{ count: 10 }'}</C> → เริ่ม 10; ไม่ส่ง → ใช้ <C>.default(0)</C>; ค่าที่ส่งมาชนะค่าที่พิมพ์ไว้</>}
        visual={<SlotSource step="both" />}
      />
      <Example
        id="35-014"
        section={START}
        phase="example"
        title={<>รันจริง: ไม่ส่ง count → เริ่ม 0</>}
        body={<><C>invoke</C> ไม่มี <C>count</C>; ช่องใช้ <C>.default(0)</C>; <C>increment</C> อ่าน 0 แล้วบวกเป็น 1</>}
        snippet="first"
        lines={[[13, 16], [30, 32]]}
        highlight={[[14, 14]]}
      />
      <Error
        id="35-015"
        section={START}
        phase="watchout"
        title={<>ไม่ส่ง count และไม่มี default: NaN</>}
        symptom={<>Validation failed</>}
        cause={<>undefined + 1 เป็น <C>NaN</C>; schema รับ number ไม่ได้</>}
        fix={<>ใส่ <C>.default(0)</C> หรือส่ง <C>count</C> มา</>}
        visual={<SlotSource step="none" />}
      />
      <Output
        id="35-016"
        section={START}
        phase="watchout"
        title={<>ผลจริง: schema ไม่รับ NaN</>}
        body={<>ค่า NaN ถูกปฏิเสธก่อนถึงช่อง; กราฟจึงไม่มีผลลัพธ์ให้อ่าน</>}
        snippet="errNaN"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="35-017"
        section="Closing"
        title={<>แฟ้มจริง กับ state</>}
        left={<><B>แฟ้มจริง</B>: เขียนแผ่นเดียว; ชื่อผิดมีคนเห็น</>}
        right={<><B>state</B>: คืนเฉพาะช่อง; ชื่อผิดเงียบ</>}
        takeaway={<>state ไม่เตือนชื่อช่องผิด — จุดที่ต้องระวัง</>}
      />
      <Summary
        id="35-018"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ <C>StateSchema</C> หลายช่อง</>,
          <>คืนเฉพาะช่องที่เปลี่ยน</>,
          <>ช่องอื่นอยู่; ค่าใหม่ทับค่าเดิม</>,
          <>ค่าแรกจาก <C>invoke</C>/<C>.default()</C></>,
          <>ต่อไป Part 36: ช่องสะสมค่า</>,
        ]}
      />
      <Sources
        id="35-019"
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
