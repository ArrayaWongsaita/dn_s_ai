import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { SendDesk } from '../visuals/part-39';
import { listings, meta, outputs, topics } from './part-39.data';

const WHY = 'ทำไมต้องมี Send';
const TICKET = 'ใบงานหนึ่งใบมีอะไร';
const MERGE = 'รวมผลกลับเข้าช่องเดียว';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part39() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="39-001"
        section="Opening"
        title={<>แจกงานทีละใบด้วย Send</>}
        body={<>จบ Part นี้ คุณให้ป้ายทางแยกคืน <C>Send</C> หลายใบ เพื่อเรียกสถานีเดิมทีละชิ้นในรอบเดียว และรวมผลทุกใบกลับเข้าช่องเดียว</>}
      />
      <Explain
        id="39-002"
        section="Opening"
        title={<>Part 38: ป้ายทางแยกชี้กลับสถานีเดิม</>}
        body={<>Part 37 ให้ป้ายเลือกสถานี; Part 38 ให้ชี้กลับสถานีเดิมได้หลายรอบ — ทุกรอบสถานีได้แฟ้มทั้งใบ</>}
        visual={<SendDesk step="rounds" />}
      />

      {/* ---------------- Topic 1: why a slip ---------------- */}
      <Topic id="39-003" section={WHY} topic="why" title={<>ทำไมต้องมี Send</>} body={<>ของหลายชิ้นในแฟ้มเดียว แต่สถานีได้ทั้งแฟ้มในครั้งเดียว</>} visual={<SendDesk step="folder" />} />
      <Explain
        id="39-004"
        section={WHY}
        phase="know"
        title={<>ป้ายทางแยกเดิมบอกแค่สถานี ไม่ได้บอกชิ้น</>}
        body={<>ป้ายคืนชื่อสถานี; สถานีนั้นได้แฟ้มทั้งใบ — ของ 3 ชิ้นจึงต้องวนเองในสถานี หรือเขียนสถานี 3 ตัว</>}
        visual={<SendDesk step="folder" highlight="folder" />}
      />
      <Explain
        id="39-005"
        section={WHY}
        phase="know"
        title={<>Send: ใบงานหนึ่งใบต่อหนึ่งชิ้น</>}
        body={<>ป้ายคืน <C>Send</C> 3 ตัว ใบละ <C>topic</C>; <C>worker</C> ถูกเรียก 3 ครั้งใน super-step เดียว — จำนวนใบมาจาก <C>topics</C> ตอนรัน</>}
        visual={<SendDesk step="slips" highlight="gate" />}
      />
      <Explain
        id="39-006"
        section={WHY}
        phase="know"
        title={<>ชื่อของรูปนี้: fan-out / map-reduce</>}
        body={<>แตกงานเป็นหลายใบแล้วรวมผล เอกสารเรียกว่า map-reduce; ถ้าแตกออกอย่างเดียวไม่รวม เรียกว่า fan-out</>}
        visual={<SendDesk step="merge" highlight="both" />}
      />

      {/* ---------------- Topic 2: what one slip holds ---------------- */}
      <Topic id="39-007" section={TICKET} topic="ticket" title={<>ใบงานหนึ่งใบมีอะไร</>} body={<>หนึ่งใบ = หนึ่ง <C>Send</C>: ไปที่ไหน กับอะไร</>} visual={<SendDesk step="slips" />} />
      <Explain
        id="39-008"
        section={TICKET}
        phase="know"
        title={<>Send หนึ่งใบบอกสองอย่าง</>}
        body={<><C>{'new Send("worker", { topic })'}</C> บอกชื่อสถานีปลายทาง และ state ที่สถานีนั้นจะได้ — ใบละหนึ่งชิ้น</>}
        visual={<SendDesk step="slips" highlight="ticket" />}
      />
      <Anatomy
        id="39-009"
        section={TICKET}
        phase="parts"
        title={<>Send รับสองอย่าง: ชื่อสถานี กับของบนใบ</>}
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
        title={<>กราฟที่ต่อ Send: worker ถูกเรียก 3 ครั้ง</>}
        body={<><C>worker</C> คืนผลเข้าช่อง <C>results</C>; ป้ายแตก <C>topics</C> เป็น <C>Send</C> ใบละชิ้น แล้วจบที่ <C>END</C></>}
        snippet="lesson"
        lines={[[29, 37]]}
        highlight={[[34, 34]]}
      />
      <Explain
        id="39-011"
        section={TICKET}
        phase="parts"
        title={<>สถานีเห็นแค่ของบนใบ</>}
        body={<>ใน <C>worker</C> state ที่ <C>Send</C> ส่งมามีแค่ <C>topic</C> เท่านั้น; <C>topics</C> อ่านไม่ได้ — จึงต้องประกาศ <C>topic</C> ใน schema ด้วย</>}
        visual={<SendDesk step="stations" highlight="note" />}
      />
      <Output
        id="39-012"
        section={TICKET}
        phase="parts"
        title={<>ผลจริง: อ่าน topics ในสถานี = พัง</>}
        body={<>สถานีที่ได้ใบงานไม่มีช่อง <C>topics</C>; อ่าน <C>state.topics.length</C> จึงพังทั้งสามใบ</>}
        snippet="errTopics"
        notice={PROBE}
      />
      <Output
        id="39-013"
        section={TICKET}
        phase="parts"
        title={<>ผลจริง: ของบนใบไม่ลงแฟ้ม</>}
        body={<>ค่าบนใบเป็น input ของสถานี ไม่ใช่ค่าที่เขียนลงแฟ้ม — รันจบ <C>topic</C> จึงเป็น <C>undefined</C></>}
        snippet="fullResult"
        notice={PROBE}
      />
      <Error
        id="39-014"
        section={TICKET}
        phase="watchout"
        title={<>ลืมใส่ของบนใบ: สถานีได้ undefined</>}
        symptom={<>ผลลัพธ์เป็น <C>ประมวลผล undefined</C> สามค่า</>}
        cause={<><C>{'new Send("worker", {})'}</C> ไม่มี <C>topic</C></>}
        fix={<>ส่ง <C>{'{ topic }'}</C> ไปกับใบ</>}
        visual={<SendDesk step="blank" />}
      />
      <Output
        id="39-015"
        section={TICKET}
        phase="watchout"
        title={<>ผลจริง: สามใบ ได้ undefined สามครั้ง</>}
        body={<>อ่าน <C>state.topic</C> เป็น <C>undefined</C> เฉย ๆ ไม่ได้เรียกเมธอด จึงไม่พังและทำงานต่อ</>}
        snippet="blankTicket"
        notice={PROBE}
      />

      {/* ---------------- Topic 3: merging the results ---------------- */}
      <Topic id="39-016" section={MERGE} topic="merge" title={<>รวมผลกลับเข้าช่องเดียว</>} body={<>ทุกใบเขียนช่อง <C>results</C> ในรอบเดียว</>} visual={<SendDesk step="merge" />} />
      <Explain
        id="39-017"
        section={MERGE}
        phase="know"
        title={<>ทุกใบลงช่อง results ช่องเดียว</>}
        body={<>ใบงานทุกใบของรอบนั้นเดินใน super-step เดียว; <C>worker</C> ทุกใบคืน <C>results</C> จึงเขียนช่องเดียวหลายครั้ง</>}
        visual={<SendDesk step="merge" highlight="slot" />}
      />
      <Explain
        id="39-018"
        section={MERGE}
        phase="know"
        title={<>ช่อง results ต้องมี reducer</>}
        body={<><C>ReducedValue</C> กับ <C>reducer</C> ทำให้ช่องรับหลายค่า; ที่นี่ <C>left.concat(right)</C> ต่อผลทุกใบ (Part 36)</>}
        visual={<SendDesk step="merge" highlight="list" />}
      />
      <Explain
        id="39-019"
        section={MERGE}
        phase="know"
        title={<>ลำดับของผลไม่ได้รับประกัน</>}
        body={<>ใบที่เดินใน super-step เดียวกันเรียงลำดับไม่แน่นอน; รันนี้ตรงกับ <C>topics</C> แต่โค้ดไม่ควรพึ่งลำดับ</>}
        visual={<SendDesk step="merge" highlight="order" />}
      />
      <Example
        id="39-020"
        section={MERGE}
        phase="example"
        title={<>ตัวอย่างจริง: ผลรวม 3 ค่า</>}
        body={<><C>invoke</C> ส่งแค่ <C>topics</C>; <C>results</C> เริ่มจาก <C>.default()</C> แล้วเก็บผลทุกใบ</>}
        snippet="run"
        lines={[[39, 41], [43, 43]]}
      />
      <Error
        id="39-021"
        section={MERGE}
        phase="watchout"
        title={<>ช่องไม่มี reducer: รับได้ค่าเดียวต่อรอบ</>}
        symptom={<><C>LastValue can only receive one value per step</C></>}
        cause={<><C>results</C> เป็น <C>z.array</C> ธรรมดา ไม่มี <C>reducer</C></>}
        fix={<>ประกาศ <C>ReducedValue</C> + <C>concat</C></>}
        visual={<SendDesk step="slot-danger" />}
      />
      <Output
        id="39-022"
        section={MERGE}
        phase="watchout"
        title={<>ผลจริง: ตอนที่ยังไม่ได้ประกาศ reducer</>}
        body={<>ใบทั้งสามเขียนช่อง <C>results</C> พร้อมกัน จึงพังก่อนได้ผลลัพธ์</>}
        snippet="noReducer"
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="39-023"
        section="Closing"
        title={<>ป้ายคืนชื่อสถานี กับป้ายคืน Send</>}
        left={<><B>ป้ายเดิม</B>: คืนชื่อสถานี; ทุกสถานีได้แฟ้มทั้งใบ</>}
        right={<><B>ป้ายคืน Send</B>: คืนหลายใบ; สถานีได้ของบนใบ</>}
        takeaway={<>ของหลายชิ้นและจำนวนไม่แน่นอน → <C>Send</C></>}
      />
      <Summary
        id="39-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แตกงานด้วย <C>Send</C> จากป้ายทางแยก</>,
          <>สถานีเห็นแค่ของบนใบ</>,
          <>ช่องที่รับหลายใบต้องมี <C>reducer</C></>,
          <>ลำดับของผลไม่ได้รับประกัน</>,
          <>ต่อไป Part 40: <C>Command</C></>,
        ]}
      />
      <Sources
        id="39-025"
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
