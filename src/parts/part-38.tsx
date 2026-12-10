import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { LoopMap, StationChain, StepRow } from '../visuals/part-38';
import { listings, meta, outputs, topics } from './part-38.data';

const LOOP = 'ลูป: ลูกศรวิ่งกลับสถานีเดิม';
const LIMIT = 'recursionLimit: เพดานกันลูป';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดท้ายด้วย …</>;

export default function Part38() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="38-001"
        section="Opening"
        title={<>ลูปในกราฟ: ทำงานเดิมซ้ำจนครบ</>}
        body={<>จบ Part นี้ คุณให้กราฟวนสถานีเดิมจน count ครบ 5 และตั้งเพดานกันลูปที่ไม่มีวันจบได้</>}
      />
      <Explain
        id="38-002"
        section="Opening"
        title={<>จะนับถึง 5 ต้องมีห้าสถานี</>}
        body={<>กราฟที่ผ่านมาเดินหน้าอย่างเดียว ไม่มีลูกศรเส้นไหนชี้กลับ สถานีหนึ่งจึงทำงานได้ครั้งเดียว</>}
        visual={<StationChain />}
      />
      <Compare
        id="38-003"
        section="Opening"
        title={<>เพิ่มสถานี หรือเพิ่มลูกศร</>}
        left={<><B>เพิ่มสถานี</B>: ห้ารอบต้องมีห้าสถานี</>}
        right={<><B>เพิ่มลูกศร</B>: สถานีเดียว วนซ้ำได้หลายรอบ</>}
        takeaway={<>ที่ต้องเพิ่มมีอย่างเดียว: ลูกศรที่ชี้กลับ</>}
      />

      {/* ---------------- Topic 1: loop ---------------- */}
      <Topic id="38-004" section={LOOP} topic="loop" title={<>{LOOP}</>} body={<>สถานีเดิมทำงานซ้ำจนเงื่อนไขบอกให้หยุด</>} visual={<LoopMap step="loop" />} />
      <Explain
        id="38-005"
        section={LOOP}
        phase="know"
        title={<>ลูปคือลูกศรที่ชี้กลับสถานีเดิม</>}
        body={<>สถานีเดียวทำงานซ้ำได้หลายรอบ แฟ้มใบเดิมถูกพาไปด้วยทุกรอบ count จึงขยับขึ้นทีละ 1</>}
        visual={<LoopMap step="loop" highlight="back" />}
      />
      <Code
        id="38-006"
        section={LOOP}
        phase="know"
        title={<>ลูปเขียนด้วย addConditionalEdges ตัวเดิม</>}
        body={<>ป้ายตอบ <C>"tick"</C> ขณะ <C>count</C> ยังไม่ถึง 5 — ชื่อที่ตอบคือสถานีปลายทาง ไม่ต้องมี <C>pathMap</C></>}
        snippet="lesson"
        lines={[[18, 23]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="38-007"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 1: ปลายทางคือสถานีต้นทาง</>}
        body={<>Part 37 ป้ายชี้ไปสถานีอื่น — ที่นี่ป้ายชี้กลับมาที่ <C>tick</C> ตัวเดิม ลูกศรจึงกลายเป็นวง</>}
        visual={<LoopMap step="loop" highlight="back" />}
      />
      <Explain
        id="38-008"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 2: ทางออกที่ END</>}
        body={<>ป้ายเดิมตอบ <C>END</C> เมื่อ <C>count</C> ครบ 5 — END ไม่ใช่สถานี แต่เป็นประตูออกที่ปิดกราฟ</>}
        visual={<LoopMap step="loop" highlight="exit" />}
      />
      <Explain
        id="38-009"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 3: ค่าที่เปลี่ยนทุกรอบ</>}
        body={<><C>tick</C> คืน <C>count + 1</C> ทุกรอบ count จึงไต่ 1 ถึง 5 — ถ้าคืนค่าเดิม เงื่อนไขไม่เปลี่ยนและวนไม่จบ</>}
        visual={<LoopMap step="loop" highlight="count" />}
      />
      <Example
        id="38-010"
        section={LOOP}
        phase="example"
        title={<>ตัวอย่างจริง: 5 รอบ ได้ count 5</>}
        body={<>invoke ครั้งเดียวจบที่ END — สิ่งที่ได้คือ state ทั้งก้อน ไม่ใช่แค่ตัวเลข</>}
        snippet="lesson"
        lines={[[26, 26], [28, 28]]}
        highlight={[[26, 26]]}
      />
      <Error
        id="38-011"
        section={LOOP}
        phase="watchout"
        title={<>ลืมทางออก: ป้ายตอบ tick ตลอด</>}
        symptom={<><C>GraphRecursionError</C> — กราฟไม่เคยถึง END</>}
        cause={<>ไม่มีสาขาไหนคืน <C>END</C></>}
        fix={<>ให้ป้ายคืน <C>END</C> เมื่อครบ 5 และ <C>tick</C> คืน <C>count</C> ใหม่</>}
        visual={<LoopMap step="noExit" />}
      />
      <Output
        id="38-012"
        section={LOOP}
        phase="watchout"
        title={<>ผลจริง: วนจนชนเพดาน</>}
        body={<>เพดาน 5 ขั้นถูกใช้หมดก่อนถึง END — ข้อความบอกว่าหาจุดหยุดไม่เจอ</>}
        snippet="noExit"
        notice={PROBE}
      />

      {/* ---------------- Topic 2: recursionLimit ---------------- */}
      <Topic id="38-013" section={LIMIT} topic="limit" title={<>{LIMIT}</>} body={<>เพดานขั้นของการเรียกครั้งเดียว</>} visual={<LoopMap step="limit" />} />
      <Explain
        id="38-014"
        section={LIMIT}
        phase="know"
        title={<>ลูปที่ไม่หยุดเองต้องมีเพดาน</>}
        body={<>ถ้าเงื่อนไขออกพลาด กราฟจะเรียก <C>tick</C> ไม่มีที่สิ้นสุด — <C>recursionLimit</C> สั่งหยุดหลัง N ขั้น (ไม่ตั้งคือ 25)</>}
        visual={<LoopMap step="limit" highlight="meter" />}
      />
      <Explain
        id="38-015"
        section={LIMIT}
        phase="know"
        title={<>5 รอบใช้ 6 ขั้น</>}
        body={<>หนึ่งรอบนับเป็นหนึ่งขั้น (super-step) และขั้นที่ป้ายพาออกที่ END ก็นับอีกหนึ่ง — ตั้ง 5 จึงไม่พอ ตั้ง 6 ผ่าน</>}
        visual={<StepRow />}
      />
      <Anatomy
        id="38-016"
        section={LIMIT}
        phase="parts"
        title={<>ชิ้นที่ 1: วาง config ชั้นนอก</>}
        body={<><C>recursionLimit</C> เป็น key ที่สองของ <C>invoke</C> ไม่ใช่ key ใน <C>configurable</C></>}
        pieces={[
          { text: 'graph.invoke', n: 1 },
          { text: '(' },
          { text: '{ count: 0 }', n: 2 },
          { text: ', ' },
          { text: '{ recursionLimit: 20 }', n: 3 },
          { text: ')' },
        ]}
        items={[<>เรียกกราฟ</>, <>state เริ่มต้น</>, <>config ชั้นนอก</>]}
      />
      <Steps
        id="38-017"
        section={LIMIT}
        phase="parts"
        title={<>ชิ้นที่ 2: จับ error เอง</>}
        items={[
          <>ห่อ <C>invoke</C> ด้วย <C>try/catch</C></>,
          <>เช็ก <C>error instanceof GraphRecursionError</C></>,
          <>อ่าน <C>message</C> แล้วบอกผู้ใช้</>,
        ]}
      />
      <Output
        id="38-018"
        section={LIMIT}
        phase="parts"
        title={<>ผลจริง: จับได้และอ่านข้อความได้</>}
        body={<>ใน catch error เป็น GraphRecursionError จริง และ message บอกเพดาน</>}
        snippet="caught"
        notice={PROBE}
      />
      <Output
        id="38-019"
        section={LIMIT}
        phase="example"
        title={<>ตัวอย่างจริง: เพดาน 5 ไม่พอ 6 พอ</>}
        body={<>กราฟเดียว ต่างที่ตัวเลข: 5 ขั้นยังไม่ถึง END, 6 ขั้นจบ count 5</>}
        snippet="tooLow"
        notice={PROBE}
      />
      <Error
        id="38-020"
        section={LIMIT}
        phase="watchout"
        title={<>วาง recursionLimit ใต้ configurable: ถูกเมิน</>}
        symptom={<>ตั้ง 5 ไว้ แต่ error บอก 25</>}
        cause={<>LangGraph อ่านแค่ key ชั้นนอกของ config</>}
        fix={<>ย้ายออกมาเป็น <C>{'{ recursionLimit: 20 }'}</C></>}
        visual={<LoopMap step="nested" />}
      />
      <Output
        id="38-021"
        section={LIMIT}
        phase="watchout"
        title={<>ผลจริง: ตั้ง 5 แต่วิ่ง 25 ขั้น</>}
        body={<>นับได้ 25 รอบแล้ว error ที่ 25 — ค่าเริ่มต้นทำงานแทนค่าที่เราตั้ง</>}
        snippet="nested"
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="38-022"
        section="Closing"
        title={<>ครัวจริง กับลูปในกราฟ</>}
        left={<><B>ครัวจริง</B>: คนเห็นว่างานเสร็จแล้วหยุดเอง</>}
        right={<><B>กราฟ</B>: หยุดเพราะเงื่อนไข ไม่ใช่เพราะเห็น</>}
        takeaway={<>เงื่อนไขพลาดเมื่อไร เพดานเป็นคนหยุดให้</>}
      />
      <Summary
        id="38-023"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ลูป = ลูกศรชี้กลับสถานีเดิม</>,
          <>ทางออกคือ <C>END</C></>,
          <>คืนค่าใหม่ทุกรอบ</>,
          <>5 รอบ = 6 ขั้น</>,
          <>เพดานที่ <C>invoke</C>: 25 ขั้น</>,
          <>จับ <C>GraphRecursionError</C></>,
          <>ต่อไป Part 39: <C>Send</C></>,
        ]}
      />
      <Sources
        id="38-024"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — super-steps, recursion limit, GraphRecursionError (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api-control-flow">LangGraph docs: Build sequences, branches, and loops — create and control loops (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/GraphRecursionError">LangGraph API reference: GraphRecursionError (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
