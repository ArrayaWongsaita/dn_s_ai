import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { DeskFlow, SendDesk } from '../visuals/part-39';
import { listings, meta, outputs, topics } from './part-39.data';

const WHY = 'ทำไมต้องมีใบงาน';
const TICKET = 'ใบงานหนึ่งใบมีอะไร';
const MERGE = 'รวมผลกลับเข้าช่องเดียว';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part39() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="39-001"
        section="Opening"
        title={<>แจกงานทีละใบด้วย Send</>}
        body={<>จบ Part นี้ คุณสั่งให้สถานีเดิมทำงานซ้ำทีละชิ้นด้วย <C>Send</C> และรวมผลทุกใบกลับเข้าช่องเดียวได้</>}
      />
      <Explain
        id="39-002"
        section="Opening"
        title={<>Part 38: ป้ายทางแยกชี้กลับสถานีเดิม</>}
        body={<>Part 37 ให้ป้ายทางแยกเลือกสถานี; Part 38 ให้ชี้กลับสถานีเดิมได้หลายรอบ (รอบละ super-step) — ทุกรอบสถานีได้แฟ้มทั้งใบ</>}
        visual={<SendDesk step="rounds" />}
      />

      {/* ---------------- Topic 1: why a slip ---------------- */}
      <Topic id="39-003" section={WHY} topic="why" title={<>ทำไมต้องมีใบงาน</>} body={<>ของหลายชิ้นในแฟ้มเดียว</>} visual={<SendDesk step="folder" />} />
      <Explain
        id="39-004"
        section={WHY}
        phase="know"
        title={<>สถานีเดิมทำงานได้ทีละชิ้นต่อรอบ</>}
        body={<>ทำ 3 ชิ้นด้วยป้ายทางแยกเดิม: เขียนสถานี 3 ตัว หรือวนซ้ำพร้อมตัวนับของเรา — ได้ทีละรอบ ไม่พร้อมกัน</>}
        visual={<SendDesk step="folder" highlight="folder" />}
      />
      <Explain
        id="39-005"
        section={WHY}
        phase="know"
        title={<>Send: ฉีกใบงานหนึ่งใบต่อหนึ่งชิ้น</>}
        body={<>ป้ายทางแยกคืนใบงาน 3 ใบ ใบละชิ้น; สถานีเดิมถูกเรียก 3 ครั้งในรอบเดียว และจำนวนรู้ตอนรัน</>}
        visual={<SendDesk step="dispatch" highlight="gate" />}
      />
      <Explain
        id="39-006"
        section={WHY}
        phase="know"
        title={<>ชื่อของรูปนี้: fan-out / map-reduce</>}
        body={<>แตกงานเป็นหลายใบแล้วรวมผล เอกสารเรียกว่า <B>map-reduce</B>; ถ้าแตกออกเฉย ๆ เรียกว่า <B>fan-out</B></>}
        visual={<SendDesk step="merge" highlight="both" />}
      />

      {/* ---------------- Topic 2: what one slip holds ---------------- */}
      <Topic id="39-007" section={TICKET} topic="ticket" title={<>ใบงานหนึ่งใบมีอะไร</>} body={<>หนึ่งใบ = หนึ่ง <C>Send</C> ไม่ใช่แฟ้มออเดอร์</>} visual={<SendDesk step="dispatch" highlight="ticket" />} />
      <Explain
        id="39-008"
        section={TICKET}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของใบงาน</>}
        body={<>ชื่อสถานี, ของบนใบ, ป้ายทางแยกที่คืนเป็นอาร์เรย์, และสิ่งที่สถานีเห็น</>}
        visual={<DeskFlow steps={['ชื่อสถานี', 'ของบนใบ', 'คืนเป็นอาร์เรย์', 'สถานีเห็นแค่ใบ']} />}
      />
      <Anatomy
        id="39-009"
        section={TICKET}
        phase="parts"
        title={<>ชิ้นที่ 1–2: ชื่อสถานี กับของบนใบ</>}
        body={<>อาร์กิวเมนต์แรกคือชื่อสถานี; ที่สองคือ state ที่สถานีนั้นได้ในรอบนี้</>}
        pieces={[
          { text: 'new Send(' },
          { text: '"worker"', n: 1 },
          { text: ', ' },
          { text: '{ topic }', n: 2 },
          { text: ')' },
        ]}
        items={[<>ชื่อสถานีที่จะถูกเรียก</>, <>ของบนใบ: state ของรอบนั้น</>]}
      />
      <Code
        id="39-010"
        section={TICKET}
        phase="parts"
        title={<>ชิ้นที่ 3: ป้ายทางแยกคืนใบเป็นอาร์เรย์</>}
        body={<>ป้ายทางแยกได้ state ทั้งแฟ้ม; map ทุกชิ้นใน <C>topics</C> เป็น <C>Send</C> แล้วคืนจาก <C>addConditionalEdges</C></>}
        snippet="lesson"
        lines={[[29, 35]]}
        highlight={[[33, 34]]}
      />
      <Explain
        id="39-011"
        section={TICKET}
        phase="parts"
        title={<>ชิ้นที่ 4: สถานีเห็นแค่ของบนใบ</>}
        body={<>ใน <C>worker</C>, state มีแค่ <C>{'{ topic }'}</C>; <C>topics</C> อ่านไม่ได้ — <C>topic</C> จึงต้องประกาศใน schema ด้วย</>}
        visual={<SendDesk step="station" highlight="note" />}
      />
      <Output
        id="39-012"
        section={TICKET}
        phase="parts"
        title={<>ผลจริง: อ่าน topics ในสถานี = พัง</>}
        body={<>สถานีที่ถูกเรียกด้วยใบงานไม่มีช่อง <C>topics</C>; ทั้งสามใบพังพร้อมกัน</>}
        snippet="errTopics"
        notice={PROBE}
      />
      <Output
        id="39-013"
        section={TICKET}
        phase="parts"
        title={<>ผลจริง: ค่าบนใบไม่ลงแฟ้ม</>}
        body={<>ค่าบนใบเป็น input ของสถานี ไม่ใช่ค่าที่เขียนลงแฟ้ม — รันปกติจึงได้ <C>topic: undefined</C></>}
        snippet="fullResult"
        notice={PROBE}
      />
      <Explain
        id="39-014"
        section={TICKET}
        phase="watchout"
        title={<>ต่อไป: จุดที่ใบงานพลาด</>}
        body={<>หนึ่งจุด: ใบงานที่ไม่ได้เขียนของลงไป — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<DeskFlow steps={WATCH} />}
      />
      <Error
        id="39-015"
        section={TICKET}
        phase="watchout"
        title={<>ลืมใส่ของบนใบ: สถานีได้ undefined</>}
        symptom={<>ได้ <C>ประมวลผล undefined</C> สามค่า</>}
        cause={<><C>{'new Send("worker", {})'}</C> ไม่มี <C>topic</C></>}
        fix={<>ส่ง <C>{'{ topic }'}</C> ไปกับใบ</>}
        visual={<SendDesk step="station" highlight="ticket-blank" />}
      />
      <Output
        id="39-016"
        section={TICKET}
        phase="watchout"
        title={<>ผลจริง: สามใบ ได้ undefined สามครั้ง</>}
        body={<>อ่าน <C>state.topic</C> เป็น <C>undefined</C> เฉย ๆ ไม่ได้เรียกเมธอด จึงไม่พังและทำงานต่อ</>}
        snippet="blankTicket"
        notice={PROBE}
      />

      {/* ---------------- Topic 3: merging the results ---------------- */}
      <Topic id="39-017" section={MERGE} topic="merge" title={<>รวมผลกลับเข้าช่องเดียว</>} body={<>ทุกใบลงช่อง <C>results</C> รอบเดียว</>} visual={<SendDesk step="merge" />} />
      <Explain
        id="39-018"
        section={MERGE}
        phase="know"
        title={<>ทุกใบลงช่อง results ช่องเดียว</>}
        body={<>ใบงานทุกใบของรอบนั้นทำงานพร้อมกัน (super-step เดียว); สถานีคืนช่อง <C>results</C> ทุกใบ จึงเขียนช่องเดียวหลายครั้ง</>}
        visual={<SendDesk step="merge" highlight="slot" />}
      />
      <Explain
        id="39-019"
        section={MERGE}
        phase="know"
        title={<>Part 36: ช่องที่รวมค่าหลายใบ</>}
        body={<><C>ReducedValue</C> + <C>reducer</C> ที่ <C>left.concat(right)</C> และ <C>.default()</C> ลิสต์ว่าง; ช่องนี้รับได้หลายครั้งแทนการเขียนทับ</>}
        visual={<SendDesk step="merge" highlight="list" />}
      />
      <Explain
        id="39-020"
        section={MERGE}
        phase="parts"
        title={<>ลำดับของผลไม่ได้รับประกัน</>}
        body={<>เอกสารเตือนว่าลำดับของรอบขนานไม่แน่นอน; รันนี้เรียงตรงกับ <C>topics</C> แต่โค้ดไม่ควรพึ่งลำดับ</>}
        visual={<SendDesk step="done" highlight="order" />}
      />
      <Example
        id="39-021"
        section={MERGE}
        phase="example"
        title={<>ตัวอย่างจริง: ผลรวม 3 ค่า</>}
        body={<><C>invoke</C> ส่งแค่ <C>topics</C>; <C>results</C> เริ่มจาก <C>.default()</C> แล้วเก็บผลทุกใบ</>}
        snippet="run"
        lines={[[39, 41], [43, 43]]}
      />
      <Error
        id="39-022"
        section={MERGE}
        phase="watchout"
        title={<>ช่องไม่มี reducer: ค่าเดียวต่อรอบ</>}
        symptom={<><C>LastValue can only receive one value per step</C></>}
        cause={<><C>results</C> เป็น <C>z.array</C> ธรรมดา ไม่มี reducer</>}
        fix={<>ประกาศ <C>ReducedValue</C> + <C>concat</C></>}
        visual={<SendDesk step="merge" highlight="slot-danger" />}
      />
      <Output
        id="39-023"
        section={MERGE}
        phase="watchout"
        title={<>ผลจริง: ตอนที่ยังไม่ได้ประกาศ reducer</>}
        body={<>ใบทั้งสามเขียนช่อง <C>results</C> พร้อมกัน จึงพังก่อนได้ผลลัพธ์</>}
        snippet="noReducer"
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="39-024"
        section="Closing"
        title={<>ป้ายทางแยกแบบเดิม กับใบงาน</>}
        left={<><B>ป้ายทางแยก</B>: คืนชื่อสถานี 1 ชื่อ; ทุกสถานีได้แฟ้มทั้งใบ</>}
        right={<><B>ใบงาน</B>: คืนหลายใบ; สถานีได้ของบนใบ</>}
        takeaway={<>ของหลายชิ้นและจำนวนไม่แน่นอน → ใบงาน</>}
      />
      <Summary
        id="39-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แตกงานด้วย <C>Send</C> จากป้ายทางแยก</>,
          <>สถานีเห็นแค่ของบนใบ</>,
          <>ช่องที่รับหลายใบต้องมี reducer</>,
          <>ลำดับของผลไม่ได้รับประกัน</>,
          <>ต่อไป Part 40: <C>Command</C></>,
        ]}
      />
      <Sources
        id="39-026"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — Send, super-steps, reducers (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-send-command">LangGraph docs: Use Send and Command — the map-reduce example (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/INVALID_CONCURRENT_GRAPH_UPDATE">LangGraph docs: INVALID_CONCURRENT_GRAPH_UPDATE — one value per step (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-control-flow">LangGraph docs: Build sequences, branches, loops — order of parallel updates (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/Send">LangGraph API reference: Send (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
