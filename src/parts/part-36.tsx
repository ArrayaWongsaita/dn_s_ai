import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic, Code } from '../components';
import { MergeGate, MessageGate, Stack } from '../visuals/part-36';
import { listings, meta, outputs, topics } from './part-36.data';

const REDUCER = 'reducer: กฎการรวมค่า';
const MESSAGES = 'MessagesValue: reducer ของ messages';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part36() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="36-001"
        section="Opening"
        title={<>รวมค่าด้วย reducer</>}
        body={<>จบ Part นี้ คุณทำให้ช่องหนึ่งของ state สะสมค่าจากหลายสถานีได้ และบอกได้ว่า <C>MessagesValue</C> เก็บ messages อย่างไร</>}
      />
      <Explain
        id="36-002"
        section="Opening"
        title={<>Part 35: เขียนทับค่าเดิม</>}
        body={<>แต่ละช่องเก็บค่าเดียว; สถานีที่เขียนทีหลังทับของก่อน — เรียกพฤติกรรมนี้ว่า <B>last&#8209;write&#8209;wins</B></>}
        visual={<MergeGate step="overwrite" />}
      />
      <Explain
        id="36-003"
        section="Opening"
        title={<>วันนี้: อยากได้ทั้งสองค่า</>}
        body={<>เราไม่ต้องเลือกค่าเดียว; ให้ <C>tags</C> เก็บ <C>['first', 'second']</C> และให้ <C>messages</C> เก็บทุกใบ</>}
        visual={<MergeGate step="wanted" />}
      />

      {/* ---------------- Topic 1: reducer ---------------- */}
      <Topic
        id="36-004"
        section={REDUCER}
        topic="reducer"
        title={<>reducer: กฎการรวมค่า</>}
        body={<>บอก state ว่าค่าใหม่จะรวมกับค่าเก่าอย่างไร</>}
        visual={<MergeGate step="rule" />}
      />
      <Explain
        id="36-005"
        section={REDUCER}
        phase="know"
        title={<>reducer คือกฎที่ติดไว้ที่ช่อง</>}
        body={<>ทุกครั้งที่สถานีเขียนช่องนี้ LangGraph เรียก reducer ด้วย <C>left</C> (ค่าเก่า) และ <C>right</C> (ค่าใหม่) แล้วเก็บผลที่คืน</>}
        visual={<MergeGate step="rule" highlight="gate" />}
      />
      <Code
        id="36-006"
        section={REDUCER}
        phase="know"
        title={<>ประกาศ reducer ใน StateSchema</>}
        body={<><C>tags</C> เก็บเป็น array ของ string แต่ละสถานีส่ง string เดียว; <C>messages</C> ใช้ reducer สำเร็จรูปของหัวข้อหน้า</>}
        snippet="lesson"
        lines={[[21, 27]]}
      />
      <Explain
        id="36-007"
        section={REDUCER}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ ReducedValue</>}
        body={<>value schema, inputSchema, reducer, default — ดูทีละชิ้นจากบรรทัดเดียวกัน</>}
        visual={<Stack steps={['1 value schema', '2 inputSchema', '3 reducer', '4 default']} />}
      />
      <Explain
        id="36-008"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 1: value schema คือของที่เก็บ</>}
        body={<>ช่อง <C>tags</C> เก็บ array ของ string; <C>default(() =&gt; [])</C> คือค่าเริ่มต้นก่อนมีใครเขียน</>}
        visual={<MergeGate step="value" highlight="slot" />}
      />
      <Explain
        id="36-009"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 2: inputSchema คือของที่สถานีส่งมา</>}
        body={<>สถานีส่ง string หนึ่งใบ ไม่ใช่ array; <C>inputSchema</C> จึงเป็น <C>z.string()</C> คนละชนิดกับของที่เก็บ</>}
        visual={<MergeGate step="input" highlight="update" />}
      />
      <Anatomy
        id="36-010"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 3: reducer รวมค่า</>}
        body={<>ตัดบรรทัด reducer เป็นสามส่วน</>}
        pieces={[
          { text: 'reducer', n: 1 },
          { text: ': (left, right) => ', n: 2 },
          { text: 'left.concat(right)', n: 3 },
          { text: ',' },
        ]}
        items={[<>ชื่อช่องที่ดูแล</>, <>left = ค่าเก่า, right = ค่าใหม่</>, <>concat ต่อท้ายแล้วคืน array</>]}
      />
      <Explain
        id="36-011"
        section={REDUCER}
        phase="parts"
        title={<>ชิ้นที่ 4: default คือค่าเริ่มต้น</>}
        body={<>ก่อนสถานีแรกเขียน <C>tags</C> ยังเป็น <C>[]</C>; <C>default</C> รับฟังก์ชันที่คืน array เริ่มต้น</>}
        visual={<MergeGate step="default" highlight="default" />}
      />
      <Example
        id="36-012"
        section={REDUCER}
        phase="example"
        title={<>รันจริง: tags ได้สองใบ</>}
        body={<>หลัง <C>invoke</C> สองสถานีเขียน <C>tags</C> คนละครั้ง; reducer ต่อทั้งสองใบตามลำดับ first → second</>}
        snippet="tags"
        lines={[[23, 26], [47, 48]]}
        highlight={[[25, 25]]}
        notice={<>ผลจริงจาก lesson 40; ตัดบรรทัด <C>messages</C> ออก (…)</>}
      />
      <Explain
        id="36-013"
        section={REDUCER}
        phase="watchout"
        title={<>ต่อไป: จุดที่ทำให้ reducer ไม่ทำงาน</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="36-014"
        section={REDUCER}
        phase="watchout"
        title={<>คืน array แต่ inputSchema บอก string</>}
        symptom={<>Validation failed for field "tags"</>}
        cause={<>สถานีคืน array แต่ <C>inputSchema</C> เป็น <C>z.string()</C></>}
        fix={<>คืน string ใบเดียว</>}
        visual={<MergeGate step="wrongInput" />}
      />
      <Output
        id="36-015"
        section={REDUCER}
        phase="watchout"
        title={<>ของจริง: Validation failed</>}
        body={<>LangGraph ตรวจค่าที่สถานีส่งก่อนเรียก reducer จึงพังตั้งแต่ write แรก</>}
        snippet="errInput"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัด stack ด้วย …</>}
      />

      {/* ---------------- Topic 2: MessagesValue ---------------- */}
      <Topic
        id="36-016"
        section={MESSAGES}
        topic="messages"
        title={<>MessagesValue</>}
        body={<>reducer สำเร็จรูปของ messages</>}
        visual={<MessageGate step="messages" />}
      />
      <Explain
        id="36-017"
        section={MESSAGES}
        phase="know"
        title={<>messages คือรายการที่ต้องเก็บทุกใบ</>}
        body={<>MessagesValue คือ <C>ReducedValue</C> ที่เตรียมไว้; array ธรรมดาเหลือใบเดียว — agent (Part 15/19) จึงเก็บใบสั่งครบ</>}
        visual={<MessageGate step="compare" />}
      />
      <Code
        id="36-018"
        section={MESSAGES}
        phase="know"
        title={<>ประกาศ MessagesValue</>}
        body={<>หนึ่งบรรทัดแทน reducer ที่ต้องเขียนเอง; สถานีคืนแค่ message ใหม่ที่อยากเพิ่ม</>}
        snippet="lesson"
        lines={[[22, 22], [29, 37]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="36-019"
        section={MESSAGES}
        phase="parts"
        title={<>ต่อไป: 3 อย่างที่ MessagesValue ทำให้</>}
        body={<>append, update by id, shorthand — ดูจากช่อง messages เดียวกัน</>}
        visual={<Flow steps={['append', 'update by id', 'shorthand']} />}
      />
      <Explain
        id="36-020"
        section={MESSAGES}
        phase="parts"
        title={<>อย่างที่ 1: ใบใหม่ต่อท้าย</>}
        body={<>สถานีคืน ai หนึ่งใบ; MessagesValue เก็บ user เดิมแล้วต่อ ai — สุดท้ายมี 3 ใบ</>}
        visual={<MessageGate step="append" highlight="new" />}
      />
      <Explain
        id="36-021"
        section={MESSAGES}
        phase="parts"
        title={<>อย่างที่ 2: ใบเลขเดิมแทนที่</>}
        body={<>ถ้า <C>id</C> ตรงกับใบที่มีอยู่ ใบใหม่แทนที่ใบเดิมในช่องเดิม ไม่ได้เพิ่มอีกใบ</>}
        visual={<MessageGate step="byId" highlight="id" />}
      />
      <Output
        id="36-022"
        section={MESSAGES}
        phase="parts"
        title={<>ผลจริง: id เดิมแทนที่</>}
        body={<>ส่ง ai id <C>m1</C> เข้าไปทับ ai id <C>m1</C> เดิม; จำนวนยังเป็น 1 แต่เนื้อหาเปลี่ยน</>}
        snippet="byId"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="36-023"
        section={MESSAGES}
        phase="parts"
        title={<>อย่างที่ 3: เขียนแบบย่อได้</>}
        body={<><C>{'{ role: "ai", content: "…" }'}</C> ถูกแปลงเป็น <C>AIMessage</C> ให้ก่อนเก็บ</>}
        visual={<MessageGate step="shorthand" highlight="wire" />}
      />
      <Output
        id="36-024"
        section={MESSAGES}
        phase="example"
        title={<>รันจริง: messages 3 ใบ</>}
        body={<>graph สองสถานีจากสไลด์ก่อน; 3 = user ที่ส่งเข้า + ai จาก first + ai จาก second</>}
        snippet="messages"
      />
      <Explain
        id="36-025"
        section={MESSAGES}
        phase="watchout"
        title={<>ต่อไป: ถ้าไม่ใช้ MessagesValue</>}
        body={<>อาการเดียว: ประวัติหาย เหลือใบสุดท้าย</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="36-026"
        section={MESSAGES}
        phase="watchout"
        title={<>ใช้ array ธรรมดากับ messages</>}
        symptom={<>messages เหลือ 1 ใบ</>}
        cause={<><C>z.array(...)</C> ไม่มี reducer; สถานีที่สองทับทั้งกอง</>}
        fix={<>เปลี่ยนเป็น <C>MessagesValue</C></>}
        visual={<MessageGate step="plain" />}
      />
      <Output
        id="36-027"
        section={MESSAGES}
        phase="watchout"
        title={<>ของจริง: เหลือใบเดียว</>}
        body={<>มีแค่ ai จาก second — user กับ ai จาก first หาย</>}
        snippet="plainMessages"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="36-028"
        section="Closing"
        title={<>แฟ้มจริง กับแฟ้มในโค้ด</>}
        left={<><B>แฟ้มจริง</B>: คนเลือกเองว่าจะทับหรือต่อ</>}
        right={<><B>แฟ้มในโค้ด</B>: กฎติดที่ช่องตั้งแต่ประกาศ schema</>}
        takeaway={<>ร้านจริงคนเลือกเอง; โค้ดติดกฎตายตัว</>}
      />
      <Summary
        id="36-029"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ <C>ReducedValue</C></>,
          <>แยก value schema กับ <C>inputSchema</C></>,
          <>เขียน <C>reducer</C> + <C>default</C></>,
          <>ใช้ <C>MessagesValue</C></>,
          <>ต่อไป Part 37: conditional edges</>,
        ]}
      />
      <Sources
        id="36-030"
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
