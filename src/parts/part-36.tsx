import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Msgs, Slot } from '../visuals/part-36';
import { listings, meta, outputs, topics } from './part-36.data';

const REDUCER = 'reducer: กฎการรวมค่า';
const MESSAGES = 'MessagesValue: reducer ของ messages';

export default function Part36() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="36-001"
        section="Opening"
        title={<>รวมค่าด้วย reducer</>}
        body={<>จบ Part นี้ คุณทำให้ช่องของ state สะสมค่าจากหลายสถานีได้ และบอกได้ว่า <C>MessagesValue</C> เก็บ messages อย่างไร</>}
      />
      <Explain
        id="36-002"
        section="Opening"
        title={<>ค่าใหม่ทับค่าเดิม</>}
        body={<>ทุกช่องของ state เก็บได้ค่าเดียว สถานีที่เขียนทีหลังจึงทับของก่อน — เรียกพฤติกรรมนี้ว่า <B>last-write-wins</B></>}
        visual={<Slot step="overwrite" />}
      />
      <Explain
        id="36-003"
        section="Opening"
        title={<>อยากได้ทั้งสองค่า</>}
        body={<>วันนี้ไม่ต้องเลือกค่าเดียว: <C>tags</C> ควรจบเป็น <C>['first', 'second']</C> และ <C>messages</C> ควรมีครบทุกใบ</>}
      />

      {/* ---------------- Topic 1: the reducer ---------------- */}
      <Topic
        id="36-004"
        section={REDUCER}
        topic="reducer"
        title={<>reducer: กฎการรวมค่า</>}
        body={<>บอกช่องหนึ่งว่าค่าใหม่จะรวมกับค่าเก่าอย่างไร</>}
        visual={<Slot step="rule" />}
      />
      <Explain
        id="36-005"
        section={REDUCER}
        phase="know"
        title={<>reducer คือกฎที่ติดอยู่ที่ช่อง</>}
        body={<>ทุกครั้งที่สถานีเขียนช่อง <C>tags</C> LangGraph เรียก reducer ด้วย <C>left</C> (ค่าเก่า) และ <C>right</C> (ค่าใหม่) แล้วเก็บค่าที่ reducer คืน</>}
        visual={<Slot step="rule" highlight="gate" />}
      />
      <Code
        id="36-006"
        section={REDUCER}
        phase="know"
        title={<>ประกาศ reducer ใน StateSchema</>}
        body={<><C>tags</C> ประกาศเป็น <C>ReducedValue</C> พร้อมกฎของมัน; ส่วน <C>messages</C> ใช้ reducer สำเร็จรูป (หัวข้อถัดไป)</>}
        snippet="lesson"
        lines={[[21, 27]]}
      />
      <Explain
        id="36-007"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 1: value schema</>}
        body={<>อาร์กิวเมนต์แรกบอกว่าช่องเก็บอะไร: <C>z.array(z.string())</C> คือ array ของ string — reducer ต้องคืนค่าชนิดนี้</>}
        visual={<Slot step="value" />}
      />
      <Explain
        id="36-008"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 2: inputSchema</>}
        body={<>สถานีส่ง &apos;first&apos; มาค่าเดียว ไม่ใช่ array; <C>inputSchema: z.string()</C> จึงเป็นคนละชนิดกับของที่เก็บ</>}
        visual={<Slot step="input" />}
      />
      <Anatomy
        id="36-009"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 3: reducer รวมสองค่า</>}
        body={<>ทุกครั้งที่ช่องถูกเขียน สองค่านี้วิ่งเข้าบรรทัดนี้</>}
        pieces={[
          { text: 'reducer', n: 1 },
          { text: ': ' },
          { text: '(left, right)', n: 2 },
          { text: ' => ' },
          { text: 'left.concat(right)', n: 3 },
          { text: ',' },
        ]}
        items={[<>ตัวเลือกของ <C>ReducedValue</C></>, <><C>left</C> = ค่าเก่า, <C>right</C> = ค่าใหม่</>, <>ต่อท้ายแล้วคืน array</>]}
      />
      <Explain
        id="36-010"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 4: default คือค่าเริ่มต้น</>}
        body={<>ก่อนสถานีแรกเขียน ช่อง <C>tags</C> ยังเป็น <C>[]</C>; <C>default(() =&gt; [])</C> ต่อท้าย value schema และคืน array ใหม่ทุกครั้งที่เริ่ม</>}
        visual={<Slot step="default" />}
      />
      <Code
        id="36-011"
        section={REDUCER}
        phase="example"
        title={<>สองสถานีเขียน tags คนละครั้ง</>}
        body={<><C>first</C> คืน <C>{'{ tags: "first" }'}</C> และ <C>second</C> คืน <C>{'{ tags: "second" }'}</C> — ทั้งคู่ส่ง string เดียว ไม่ใช่ array</>}
        snippet="lesson"
        lines={[[30, 36]]}
        highlight={[[31, 31], [35, 35]]}
      />
      <Example
        id="36-012"
        section={REDUCER}
        phase="example"
        title={<>รันจริง: tags ได้สองค่า</>}
        body={<>reducer ต่อทั้งสองค่าตามลำดับ first → second; <C>invoke</C> คืน <C>tags</C> เป็น <C>['first', 'second']</C></>}
        snippet="tags"
        lines={[[23, 26], [47, 47]]}
        highlight={[[25, 25]]}
      />
      <Error
        id="36-013"
        section={REDUCER}
        phase="watchout"
        title={<>คืน array ทั้งที่ inputSchema เป็น string</>}
        symptom={<>Validation failed for field &quot;tags&quot;</>}
        cause={<>สถานีคืน <C>[&apos;first&apos;]</C> แต่ <C>inputSchema</C> รับได้แค่ string</>}
        fix={<>คืน string ใบเดียว</>}
        visual={<Slot step="wrong" />}
      />
      <Output
        id="36-014"
        section={REDUCER}
        phase="watchout"
        title={<>ของจริง: Validation failed</>}
        body={<>LangGraph ตรวจค่าที่สถานีส่งก่อนถึง reducer — เขียนค่าผิดชนิดครั้งเดียวก็พังทันที</>}
        snippet="errInput"
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) · ตัด stack ด้วย …</>}
      />

      {/* ---------------- Topic 2: MessagesValue ---------------- */}
      <Topic
        id="36-015"
        section={MESSAGES}
        topic="messages"
        title={<>MessagesValue</>}
        body={<>reducer ของ messages ที่เก็บทุกใบให้แล้ว</>}
      />
      <Explain
        id="36-016"
        section={MESSAGES}
        phase="know"
        title={<>ทำไม messages ต้องเก็บทุกใบ</>}
        body={<>agent (Part 15) ส่ง messages ทั้งกองให้โมเดลทุกครั้ง; ถ้าช่องเก็บได้ใบเดียว มันจะเห็นแค่คำถามล่าสุด</>}
        visual={<Msgs step="slot" />}
      />
      <Code
        id="36-017"
        section={MESSAGES}
        phase="know"
        title={<>ประกาศ MessagesValue หนึ่งบรรทัด</>}
        body={<><C>messages: MessagesValue</C> ให้ reducer มาพร้อมของมัน — ไม่ต้องเขียน <C>inputSchema</C> หรือ reducer เอง</>}
        snippet="lesson"
        lines={[[21, 22], [27, 27]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="36-018"
        section={MESSAGES}
        phase="parts"
        title={<>อย่างที่ 1: ใบใหม่ต่อท้าย</>}
        body={<>สถานีคืน ai หนึ่งใบ; <C>MessagesValue</C> เก็บใบเดิมไว้แล้วต่อใบใหม่เข้าไป</>}
        visual={<Msgs step="append" highlight="new" />}
      />
      <Explain
        id="36-019"
        section={MESSAGES}
        phase="parts"
        title={<>อย่างที่ 2: id เดิมแทนที่ใบเดิม</>}
        body={<>ใบใหม่ที่ <C>id</C> ตรงกับใบที่มีอยู่จะแทนที่ใบนั้นในช่องเดิม — จำนวนใบไม่เพิ่ม</>}
        visual={<Msgs step="byId" highlight="id" />}
      />
      <Code
        id="36-020"
        section={MESSAGES}
        phase="parts"
        title={<>อย่างที่ 3: เขียน object ธรรมดาได้</>}
        body={<><C>{'{ role: "ai", content: "…" }'}</C> ถูกแปลงเป็น <C>AIMessage</C> ก่อนเก็บ</>}
        snippet="lesson"
        lines={[[30, 33]]}
        highlight={[[32, 32]]}
      />
      <Output
        id="36-021"
        section={MESSAGES}
        phase="example"
        title={<>รันจริง: messages 3 ใบ</>}
        body={<>1 ใบจาก <C>invoke</C> + ai จาก first + ai จาก second</>}
        snippet="messages"
      />
      <Output
        id="36-022"
        section={MESSAGES}
        phase="example"
        title={<>ผลจริง: id เดิมแทนที่</>}
        body={<>ใบที่ <C>id</C> <C>m1</C> เดิมถูกเขียนทับ; ยังมี 1 ใบ แต่เนื้อหาเปลี่ยน</>}
        snippet="byId"
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="36-023"
        section={MESSAGES}
        phase="watchout"
        title={<>ใช้ z.array ธรรมดากับ messages</>}
        symptom={<>messages เหลือ 1 ใบ</>}
        cause={<><C>z.array</C> ไม่มี reducer; สถานีที่สองจึงทับทั้งกอง</>}
        fix={<>เปลี่ยนช่องนี้เป็น <C>MessagesValue</C></>}
        visual={<Msgs step="plain" />}
      />
      <Output
        id="36-024"
        section={MESSAGES}
        phase="watchout"
        title={<>ของจริง: เหลือใบเดียว</>}
        body={<>เหลือแค่ ai จาก second — user กับ ai จาก first หายไป</>}
        snippet="plainMessages"
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="36-025"
        section="Closing"
        title={<>แฟ้มจริง กับ state</>}
        left={<><B>แฟ้มจริง</B>: คนเลือกเองว่าจะทับหรือต่อ</>}
        right={<><B>state</B>: กฎติดอยู่ที่ช่องตั้งแต่ประกาศ schema</>}
        takeaway={<>คนเลือกทีหลังได้; state เลือกไว้ล่วงหน้า</>}
      />
      <Summary
        id="36-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ <C>ReducedValue</C> พร้อม reducer</>,
          <>แยก value schema กับ <C>inputSchema</C></>,
          <>ใช้ <C>MessagesValue</C> แทน reducer ที่เขียนเอง</>,
          <>ต่อไป Part 37: ทางแยกในกราฟ</>,
        ]}
      />
      <Sources
        id="36-027"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — State, Reducers, MessagesValue (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-state">LangGraph docs: Define and update state — reducers, MessagesValue, shorthand (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/ReducedValue">LangGraph API reference: ReducedValue (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/MessagesValue">LangGraph API reference: MessagesValue (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
