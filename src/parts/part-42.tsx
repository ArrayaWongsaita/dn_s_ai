import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { Bridge, Modes, Plan } from '../visuals/part-42';
import { listings, meta, outputs, topics } from './part-42.data';

const SUB = 'กราฟลูก: เอากราฟไปเป็นสถานี';
const PRIVATE = 'state คนละชุด: แมปเข้า-ออกเอง';
const MODES = 'checkpointer ของกราฟลูก';

export default function Part42() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="42-001"
        section="Opening"
        title={<>กราฟซ้อนกราฟ: เอากราฟไปเป็นสถานี</>}
        body={<>จบ Part นี้ คุณเอากราฟที่เขียนไว้แล้วไปเป็นสถานีของอีกกราฟได้ และเลือกได้ว่าอีกกราฟจะจำ state ข้ามการเรียกหรือไม่</>}
      />
      <Explain
        id="42-002"
        section="Opening"
        title={<>ที่ผ่านมา สถานีของกราฟคือฟังก์ชัน</>}
        body={<>Part 34–41: สถานีเป็นฟังก์ชันที่รับ state แล้วคืนค่า; ยังไม่เคยมีกราฟทั้งใบเป็นสถานี</>}
        visual={<Plan step="plain" />}
      />
      <Focus
        id="42-003"
        section="Opening"
        title={<>อยากใช้กราฟเดิมซ้ำในกราฟใหม่</>}
        body={<>ทางหนึ่งคือคัดลอกทุกสถานีมาวางในกราฟใหม่ — แล้วต้องดูแลสองชุดให้ตรงกันตลอดไป</>}
        visual={<Plan step="copy" />}
      />

      {/* ---------------- Topic 1: the child graph ---------------- */}
      <Topic
        id="42-004"
        section={SUB}
        topic="child"
        title={<>กราฟลูก: เอากราฟไปเป็นสถานี</>}
        body={<>กราฟที่ compile แล้วใส่เป็นสถานีของอีกกราฟได้เลย</>}
        visual={<Plan step="box" />}
      />
      <Explain
        id="42-005"
        section={SUB}
        phase="know"
        title={<>กราฟลูกมี START กับ END ของตัวเอง</>}
        body={<>กราฟที่เอากราฟลูกไปใส่เรียกว่ากราฟแม่: แม่เห็นลูกเป็นกล่องเดียว แต่ข้างในมีประตูและสถานีของมันครบ</>}
        visual={<Plan step="inner" />}
      />
      <Code
        id="42-006"
        section={SUB}
        phase="parts"
        title={<>ชิ้นที่ 1: กราฟลูกที่ compile แล้ว</>}
        body={<>สร้างเหมือนกราฟปกติทุกอย่าง ต่างแค่วันนี้เราจะไม่เรียกมันตรง ๆ แต่เอาไปวางเป็นสถานี</>}
        snippet="lesson46"
        lines={[[11, 19]]}
      />
      <Code
        id="42-007"
        section={SUB}
        phase="parts"
        title={<>ชิ้นที่ 2: <C>addNode</C> รับกราฟได้เลย</>}
        body={<>กราฟลูกนั่งเป็นสถานีชื่อ <C>child</C>; ลูกศรของแม่ต่อเข้าที่กล่อง ไม่ต้องมีฟังก์ชันห่อ</>}
        snippet="lesson46"
        lines={[[21, 27]]}
        highlight={[[23, 23]]}
      />
      <Explain
        id="42-008"
        section={SUB}
        phase="parts"
        title={<>ชิ้นที่ 3: ชื่อช่องตรงกัน = ช่องเดียวกัน</>}
        body={<>กราฟลูกอ่าน-เขียนช่อง <C>foo</C> ของ state ก้อนเดียวกับแม่ เพราะทั้งคู่ประกาศ <C>foo</C> ไว้ใน schema</>}
        visual={<Plan step="shared" />}
      />
      <Explain
        id="42-009"
        section={SUB}
        phase="parts"
        title={<>ช่องที่มีแต่ในลูก ไม่โผล่ที่แม่</>}
        body={<>ช่องที่กราฟลูกประกาศเพิ่มใช้ได้แค่ในลูก; state ที่แม่ถือมีเฉพาะช่องที่แม่ประกาศไว้</>}
        visual={<Plan step="extra" />}
      />
      <Output
        id="42-010"
        section={SUB}
        phase="parts"
        title={<>ผลจริง: แม่ได้แค่ช่องที่แม่รู้จัก</>}
        body={<>ผลของแม่มีแค่ <C>foo</C>: ช่อง <C>bar</C> ที่ลูกเขียนไว้ไม่โผล่ขึ้นมา</>}
        snippet="sharedExtra"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Example
        id="42-011"
        section={SUB}
        phase="example"
        title={<>รันจริง: hello → start → sub</>}
        body={<>เรียกครั้งเดียว: แม่เติม <C>→ start</C> แล้วลูกเติม <C>→ sub</C>; <C>invoke</C> คืน state ทั้งก้อน</>}
        snippet="lesson46"
        lines={[[21, 27], [29, 29]]}
      />

      {/* ---------------- Topic 2: private state ---------------- */}
      <Topic
        id="42-012"
        section={PRIVATE}
        topic="private"
        title={<>state คนละชุด: แมปเข้า-ออกเอง</>}
        body={<>แม่มี <C>foo</C> กับ <C>result</C>; ลูกมีแค่ <C>bar</C> — ไม่มีชื่อช่องตรงกัน</>}
        visual={<Bridge step="split" />}
      />
      <Explain
        id="42-013"
        section={PRIVATE}
        phase="know"
        title={<>สถานีของแม่เรียกกราฟลูกเองได้</>}
        body={<>สถานีเป็นฟังก์ชันธรรมดา: ข้างในเรียก <C>subgraph.invoke(...)</C> ได้ แล้วคืนช่องที่แม่อยากได้</>}
        visual={<Bridge step="call" />}
      />
      <Explain
        id="42-014"
        section={PRIVATE}
        phase="know"
        title={<>แมป: แปลง state ของแม่ให้เป็นของลูก</>}
        body={<>เขียนเองสองจุด: ตอนส่งเข้า <C>foo</C> → <C>bar</C>, ตอนรับออก <C>bar</C> → <C>result</C></>}
        visual={<Bridge step="inout" />}
      />
      <Anatomy
        id="42-015"
        section={PRIVATE}
        phase="parts"
        title={<>ชิ้นที่ 1: แมปเข้า {'{ bar: state.foo }'}</>}
        body={<>สร้างอินพุตของลูกจากช่องของแม่</>}
        pieces={[
          { text: 'subgraph.invoke', n: 1 },
          { text: '(' },
          { text: '{ bar', n: 2 },
          { text: ': ' },
          { text: 'state.foo', n: 3 },
          { text: ' })' },
        ]}
        items={[<>เรียกกราฟลูก</>, <>ชื่อช่องของลูก</>, <>ค่าที่มาจากช่อง <C>foo</C> ของแม่</>]}
      />
      <Explain
        id="42-016"
        section={PRIVATE}
        phase="parts"
        title={<>ชิ้นที่ 2: <C>await</C> รอผลของลูก</>}
        body={<><C>invoke</C> คืน Promise; <C>await</C> แล้วเก็บ state ก้อนสุดท้ายไว้ใน <C>output</C> ก่อนอ่าน <C>output.bar</C></>}
      />
      <Anatomy
        id="42-017"
        section={PRIVATE}
        phase="parts"
        title={<>ชิ้นที่ 3: แมปออก {'{ result: output.bar }'}</>}
        body={<>เขียนค่าจาก state ของลูกกลับเข้าช่องของแม่</>}
        pieces={[
          { text: 'return', n: 1 },
          { text: ' ' },
          { text: '{ result', n: 2 },
          { text: ': ' },
          { text: 'output.bar', n: 3 },
          { text: ' };' },
        ]}
        items={[<>คืนให้กราฟแม่</>, <>ชื่อช่องของแม่</>, <>ค่าที่อ่านจาก state ของลูก</>]}
      />
      <Example
        id="42-018"
        section={PRIVATE}
        phase="example"
        title={<>รันจริง: hello → HELLO</>}
        body={<><C>foo</C> ของแม่ถูกส่งเป็น <C>bar</C> ของลูก; ลูกแปลงเป็นตัวใหญ่แล้วคืนมาเป็น <C>result</C></>}
        snippet="lesson47"
        lines={[[28, 28], [39, 44], [50, 50]]}
      />
      <Error
        id="42-019"
        section={PRIVATE}
        phase="watchout"
        title={<>ใส่กราฟลูกตรง ๆ ทั้งที่ชื่อช่องไม่ตรง</>}
        symptom={<>TypeError ในสถานีของลูก</>}
        cause={<>แม่ส่ง <C>foo</C> แต่ลูกอ่าน <C>bar</C> — ไม่มีใครเติม <C>bar</C> ให้</>}
        fix={<>ห่อด้วย <C>subgraph.invoke</C> ในสถานีของแม่</>}
        visual={<Bridge step="broken" />}
      />
      <Output
        id="42-020"
        section={PRIVATE}
        phase="watchout"
        title={<>ผลจริง: TypeError ตอน invoke</>}
        body={<>ลูกเรียก <C>toUpperCase</C> บน <C>bar</C> ที่เป็น <C>undefined</C></>}
        snippet="typeError"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="42-021"
        section={PRIVATE}
        phase="watchout"
        title={<>เรียกแล้วแต่ไม่ได้คืนค่าที่แมป</>}
        symptom={<><C>result</C> ยังเป็น <C>{'\'\''}</C> ไม่มี error</>}
        cause={<>ไม่ <C>return</C> เลย หรือ <C>{'return output'}</C> ตรง ๆ (ชื่อช่องไม่ตรงกับแม่)</>}
        fix={<><C>{'return { result: output.bar }'}</C></>}
        visual={<Bridge step="noout" />}
      />
      <Output
        id="42-022"
        section={PRIVATE}
        phase="watchout"
        title={<>ผลจริง: <C>result</C> ว่างเงียบ ๆ</>}
        body={<>ทั้งสองแบบไม่ฟ้อง error — ต้องดูที่ค่าที่คืนมาเอง</>}
        snippet="emptyResult"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: the child's checkpointer ---------------- */}
      <Topic
        id="42-023"
        section={MODES}
        topic="modes"
        title={<>checkpointer ของกราฟลูก</>}
        body={<>checkpointer (ลิ้นชัก) ของกราฟลูก: เลือกตอน compile ว่าจะจำข้ามการเรียกไหม</>}
        visual={<Modes step="drawer" />}
      />
      <Code
        id="42-024"
        section={MODES}
        phase="know"
        title={<>ของที่จะวัด: ตัวนับในกราฟลูก</>}
        body={<>ลูกมี <C>count</C> กับ <C>result</C>; แม่มีแค่ <C>result</C> — ถ้าลูกจำ <C>count</C> ได้ ตัวเลขจะโตขึ้น</>}
        snippet="lesson47"
        lines={[[55, 58], [61, 64]]}
      />
      <Explain
        id="42-025"
        section={MODES}
        phase="know"
        title={<>กราฟลูกจะจำ state ไหม</>}
        body={<>ที่ <C>compile</C>: ไม่ระบุ = ชั่วคราว, <C>checkpointer: false</C> = ไม่เก็บเลย, <C>checkpointer: true</C> = ยืมของแม่ (Part 41)</>}
        visual={<Modes step="cards" />}
      />
      <Explain
        id="42-026"
        section={MODES}
        phase="parts"
        title={<>ชิ้นที่ 1: <C>false</C> = ไม่มี checkpointer</>}
        body={<>ลูกเริ่มจากค่าเริ่มต้นทุกครั้ง: <C>count</C> กลับไป 0 แล้วบวกเป็น 1</>}
        visual={<Modes step="false" />}
      />
      <Explain
        id="42-027"
        section={MODES}
        phase="parts"
        title={<>ชิ้นที่ 2: ไม่ระบุ = ลิ้นชักชั่วคราว</>}
        body={<>LangGraph เปิด checkpointer ให้เฉพาะการเรียกครั้งนี้ พอจบก็ทิ้ง — ครั้งหน้าเริ่มที่ 0 อีก</>}
        visual={<Modes step="omit" />}
      />
      <Explain
        id="42-028"
        section={MODES}
        phase="parts"
        title={<>ชิ้นที่ 3: <C>true</C> = ยืม checkpointer ของแม่</>}
        body={<>LangGraph เก็บ state ของลูกไว้ในลิ้นชักเดียวกับแม่ แยกตาม <C>thread_id</C>; ครั้งหน้าโหลด <C>count</C> เดิมมาบวกต่อ</>}
        visual={<Modes step="true" />}
      />
      <Code
        id="42-029"
        section={MODES}
        phase="parts"
        title={<>สองลูกต่างกันแค่บรรทัด <C>compile</C></>}
        body={<>แม่ compile ด้วย <C>new MemorySaver()</C> เพื่อให้ลูกที่เลือก <C>true</C> ยืมลิ้นชักได้</>}
        snippet="lesson47"
        lines={[[68, 69], [75, 80]]}
      />
      <Output
        id="42-030"
        section={MODES}
        phase="example"
        title={<>ผลจริง: 1, 1 และ 2</>}
        body={<>เรียกสองครั้งด้วย <C>thread_id</C> เดิม; ตัวเลขคือ <C>result</C> ของการเรียกครั้งที่สอง</>}
        snippet="modes"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="42-031"
        section={MODES}
        phase="watchout"
        title={<><C>true</C> แต่แม่ไม่มี checkpointer</>}
        symptom={<><C>checkpointer: true cannot be used for root graphs.</C></>}
        cause={<>แม่ไม่มี checkpointer → ลูกถูกมองเป็นกราฟราก</>}
        fix={<>ใส่ <C>MemorySaver</C> ให้แม่</>}
        visual={<Modes step="rootError" />}
      />
      <Output
        id="42-032"
        section={MODES}
        phase="watchout"
        title={<>ผลจริง: error จาก LangGraph</>}
        body={<>กราฟราก (<C>root graph</C>) = กราฟที่ไม่มีกราฟแม่ — ข้อความเต็มคือ:</>}
        snippet="modeError"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="42-033"
        section="Closing"
        title={<>state ร่วม หรือ state คนละชุด</>}
        left={<><B>ร่วม</B>: ชื่อช่องตรงกัน → <C>addNode</C></>}
        right={<><B>แยก</B>: ชื่อไม่ตรง → เรียก <C>subgraph.invoke</C> เอง</>}
        takeaway={<>ดูชื่อช่องของสองกราฟก่อนตัดสินใจ</>}
      />
      <Compare
        id="42-034"
        section="Closing"
        title={<>ครัวจริง กับกราฟลูก</>}
        left={<><B>ครัวจริง</B>: ห้องครัวย่อยมีที่เก็บของเสมอ</>}
        right={<><B>กราฟลูก</B>: <C>false</C> = ไม่มี checkpointer เลย</>}
        takeaway={<>ครัวจริงเลือกไม่ได้ — โค้ดเราเลือกตอน compile</>}
      />
      <Summary
        id="42-035"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>กราฟทั้งใบเป็นสถานีของแม่</>,
          <>ชื่อช่องตรงกัน → <C>addNode</C></>,
          <>คนละชุด → <C>invoke</C> เอง</>,
          <>checkpointer: <C>false</C> / ไม่ระบุ / <C>true</C></>,
          <>ต่อไป Part 43: time travel</>,
        ]}
      />
      <Sources
        id="42-036"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs">LangGraph docs: Subgraphs — add a subgraph as a node, state communication, persistence modes (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — state, nodes, edges, compile (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph docs: Checkpointers — threads and thread_id (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
