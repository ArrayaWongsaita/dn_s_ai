import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { LoopFlow, LoopMap } from '../visuals/part-38';
import { listings, meta, outputs, topics } from './part-38.data';

const LOOP = 'ลูป: ลูกศรวิ่งกลับสถานีเดิม';
const LIMIT = 'recursionLimit: เพดานรอบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part38() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="38-001"
        section="Opening"
        title={<>ลูปในกราฟ: วนจนครบแล้วหยุด</>}
        body={<>จบ Part นี้ คุณสร้างกราฟที่วน node เดิมจนเงื่อนไขครบ และตั้งเพดานกันลูปไม่จบได้</>}
      />
      <Explain
        id="38-002"
        section="Opening"
        title={<>Part 37: ทางแยกเดินหน้าเส้นเดียว</>}
        body={<>conditional edge เลือก big หรือ small แล้วจบที่ END; ลูกศรยังไม่เคยวิ่งย้อนกลับ</>}
        visual={<LoopMap step="branch" />}
      />

      {/* ---------------- Topic 1: loop ---------------- */}
      <Topic id="38-003" section={LOOP} topic="loop" title={<>ลูป: ลูกศรวิ่งกลับสถานีเดิม</>} body={<>node เดิมทำงานซ้ำจนเงื่อนไขบอกให้หยุด</>} visual={<LoopMap step="loop" />} />
      <Explain
        id="38-004"
        section={LOOP}
        phase="know"
        title={<>ลูปคือลูกศรที่วิ่งกลับมาที่ node เดิม</>}
        body={<>กราฟเรียกสถานีเดิมซ้ำได้; หนึ่งรอบคือหนึ่ง super-step (หนึ่งขั้นของกราฟ); ตัวอย่างนี้ tick ถูกเรียก 5 ครั้ง</>}
        visual={<LoopMap step="loop" highlight="back" />}
      />
      <Code
        id="38-005"
        section={LOOP}
        phase="know"
        title={<>กราฟลูปที่เล็กที่สุด</>}
        body={<>tick บวก count แล้ว conditional edge ส่งกลับ tick เองจนครบ 5</>}
        snippet="lesson"
        lines={[[18, 24]]}
      />
      <Explain
        id="38-006"
        section={LOOP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของลูป</>}
        body={<>ลูกศรย้อนกลับ, ทางออก และค่าใหม่ทุกรอบ</>}
        visual={<LoopFlow steps={['1 ลูกศรย้อนกลับ', '2 ทางออก END', '3 ค่าเปลี่ยนทุกรอบ']} />}
      />
      <Explain
        id="38-007"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 1: ลูกศรย้อนกลับ</>}
        body={<>router คืน <C>"tick"</C> = ชื่อ node เดิม; conditional edge จึงพางานกลับเข้าสถานีเดิม</>}
        visual={<LoopMap step="loop" highlight="back" />}
      />
      <Explain
        id="38-008"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 2: ทางออกที่ END</>}
        body={<>router คนเดิมคืน END เมื่อ <C>{'count < 5'}</C> เป็นเท็จ; END คือประตูออก ไม่ใช่ node</>}
        visual={<LoopMap step="exit" highlight="exit" />}
      />
      <Explain
        id="38-009"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 3: ค่าที่เปลี่ยนทุกรอบ</>}
        body={<>tick คืน count ใหม่ทุกรอบ; ถ้าไม่คืนค่า เงื่อนไขจะไม่เปลี่ยนและวนไม่จบ</>}
        visual={<LoopMap step="loop" highlight="count" />}
      />
      <Example
        id="38-010"
        section={LOOP}
        phase="example"
        title={<>ตัวอย่างจริง: วน 5 รอบ ได้ count 5</>}
        body={<>เริ่ม 0; tick ทำงาน 5 ครั้ง; <C>invoke</C> คืน state ทั้งก้อนพร้อม count สุดท้าย</>}
        snippet="lesson"
        lines={[[21, 23], [26, 28]]}
        highlight={[[26, 26]]}
      />
      <Explain
        id="38-011"
        section={LOOP}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ลูปไม่ยอมหยุด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="38-012"
        section={LOOP}
        phase="watchout"
        title={<>ลืมทางออก: router คืน tick ตลอด</>}
        symptom={<>GraphRecursionError — วนจนชนเพดาน</>}
        cause={<>ไม่มีสาขาที่คืน END</>}
        fix={<>router คืน END; tick คืน count ใหม่ (อย่าแก้ state เฉย ๆ)</>}
        visual={<LoopMap step="noExit" />}
      />
      <Output
        id="38-013"
        section={LOOP}
        phase="watchout"
        title={<>ผลจริงเมื่อไม่มีทางออก</>}
        body={<>เพดานที่ตั้งไว้ 5 ขั้นถูกใช้หมดก่อนถึง END</>}
        snippet="noExit"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดข้อความที่เหลือด้วย …</>}
      />

      {/* ---------------- Topic 2: recursionLimit ---------------- */}
      <Topic id="38-014" section={LIMIT} topic="limit" title={<>recursionLimit: เพดานรอบ</>} body={<>กันลูปที่เงื่อนไขพลาด</>} visual={<LoopMap step="limit" />} />
      <Explain
        id="38-015"
        section={LIMIT}
        phase="know"
        title={<>ทวน Part 15: recursionLimit คือเพดาน super-step</>}
        body={<>ทุกครั้งที่ node ทำงานนับ 1 ขั้น; agent ที่ใช้มาก็เป็นกราฟแบบนี้ เจอ 25 ตอนไม่ตั้ง</>}
        visual={<LoopMap step="limit" highlight="meter" />}
      />
      <Output
        id="38-016"
        section={LIMIT}
        phase="know"
        title={<>ผลจริงเมื่อเกินเพดาน</>}
        body={<>ถ้าไม่จับ โปรแกรมพัง; ถ้าจับด้วย <C>try/catch</C> ได้ชื่อ error กับข้อความนี้</>}
        snippet="caught"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดข้อความที่เหลือด้วย …</>}
      />
      <Explain
        id="38-017"
        section={LIMIT}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของเพดาน</>}
        body={<>ตำแหน่งของ config และการจับ error</>}
        visual={<Flow steps={['1 ตำแหน่ง config', '2 จับ error']} />}
      />
      <Anatomy
        id="38-018"
        section={LIMIT}
        phase="parts"
        title={<>ชิ้นที่ 1: วาง config ชั้นนอก</>}
        body={<>recursionLimit เป็น key ที่สองของ <C>invoke</C> ไม่ใช่ใน <C>configurable</C></>}
        pieces={[
          { text: 'graph.invoke', n: 1 },
          { text: '(' },
          { text: '{ count: 0 }', n: 2 },
          { text: ', ' },
          { text: '{ recursionLimit: 20 }', n: 3 },
          { text: ')' },
        ]}
        items={[<>เรียกกราฟ</>, <>อินพุตเริ่มต้น</>, <>config ชั้นนอก</>]}
      />
      <Explain
        id="38-019"
        section={LIMIT}
        phase="parts"
        title={<>ชิ้นที่ 2: จับ error เอง</>}
        body={<><C>try/catch</C> แล้วเช็ก <C>error instanceof GraphRecursionError</C> เพื่อหยุดอย่างสุภาพ</>}
        visual={<Flow steps={['error จากกราฟ', 'catch', 'ข้อความของเรา']} />}
      />
      <Output
        id="38-020"
        section={LIMIT}
        phase="example"
        title={<>ตัวอย่างจริง: เพดาน 5 ยังไม่พอ</>}
        body={<>5 รอบ = 5 ขั้น; ออกที่ END อีก 1; ตั้ง 5 error ตั้ง 6 ผ่าน</>}
        snippet="tooLow"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดข้อความที่เหลือด้วย …</>}
      />
      <Error
        id="38-021"
        section={LIMIT}
        phase="watchout"
        title={<>วาง recursionLimit ใต้ configurable: ถูกเมิน</>}
        symptom={<>ตั้ง 5 แต่ error บอก 25</>}
        cause={<>LangGraph อ่านเฉพาะ key ชั้นนอก</>}
        fix={<>ย้ายออกมาเป็น <C>{'{ recursionLimit: 20 }'}</C></>}
        visual={<LoopMap step="nested" />}
      />
      <Output
        id="38-022"
        section={LIMIT}
        phase="watchout"
        title={<>ผลจริง: วิ่ง 25 รอบ</>}
        body={<>ตัวนับวิ่ง 25 รอบ แล้ว error ที่ 25 แม้ตั้ง 5 ไว้ข้างใน</>}
        snippet="nested"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดข้อความที่เหลือด้วย …</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="38-023"
        section="Closing"
        title={<>ครัวจริง กับลูปในกราฟ</>}
        left={<><B>ครัวจริง</B>: คนเห็นว่างานเสร็จแล้วหยุดเอง</>}
        right={<><B>กราฟ</B>: หยุดเพราะเงื่อนไข; พลาดเมื่อไรเพดานหยุด</>}
        takeaway={<>ลูปในกราฟไม่มีตา — เงื่อนไขต้องครบ</>}
      />
      <Summary
        id="38-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ลูป = edge ชี้กลับ node เดิม</>,
          <>ทางออกคือ <C>END</C></>,
          <>node คืนค่าใหม่</>,
          <><C>recursionLimit</C> ชั้นนอก; default 25</>,
          <>จับ <C>GraphRecursionError</C></>,
          <>ต่อไป Part 39: <C>Send</C></>,
        ]}
      />
      <Sources
        id="38-025"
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
