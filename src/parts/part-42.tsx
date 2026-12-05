import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { SubgraphMap } from '../visuals/part-42';
import { listings, meta, outputs, topics } from './part-42.data';

const SUB = 'กราฟย่อย: เอากราฟไปเป็นสถานี';
const PRIVATE = 'state ส่วนตัว: แมปเข้า-ออกเอง';
const MODES = 'checkpointer ของกราฟย่อย';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part42() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="42-001"
        section="Opening"
        title={<>กราฟซ้อนกราฟ: เอากราฟไปเป็นสถานี</>}
        body={<>จบ Part นี้ คุณเอากราฟที่เขียนไว้ไปเป็นสถานีของอีกกราฟ เลือกได้ว่า state ร่วมหรือแยก และจะจำข้ามการเรียกไหม</>}
      />
      <Explain
        id="42-002"
        section="Opening"
        title={<>Part 34–41: กราฟหนึ่งใบ มีสถานีของตัวเอง</>}
        body={<>ที่ผ่านมา node เป็นฟังก์ชัน; แฟ้มออเดอร์ใบเดียวเดินผ่านทุกสถานี — ยังไม่เคยมีกราฟซ้อนในกราฟ</>}
        visual={<SubgraphMap step="plain" />}
      />

      {/* ---------------- Topic 1: subgraph ---------------- */}
      <Topic id="42-003" section={SUB} topic="sub" title={<>กราฟย่อย: เอากราฟไปเป็นสถานี</>} body={<>กราฟเล็กที่ใช้ซ้ำได้ กลายเป็นสถานีเดียวของกราฟใหญ่</>} visual={<SubgraphMap step="shared" />} />
      <Explain
        id="42-004"
        section={SUB}
        phase="know"
        title={<>กราฟหนึ่งใบกลายเป็นสถานีของอีกกราฟ</>}
        body={<>กราฟลูกมี START/END ของตัวเอง; แม่เห็นเป็นกล่องเดียว แล้วส่งงานต่อ. ไล่ hello: start เติม → ลูกเติม sub</>}
        visual={<SubgraphMap step="shared" highlight="box" />}
      />
      <Code
        id="42-005"
        section={SUB}
        phase="know"
        title={<>กราฟย่อยที่เล็กที่สุด</>}
        body={<>สร้างกราฟลูกแล้ว compile — กราฟแม่เอาไปใส่เป็นสถานีได้เลย</>}
        snippet="lesson46"
        lines={[[11, 19]]}
      />
      <Explain
        id="42-006"
        section={SUB}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการเอากราฟไปเป็นสถานี</>}
        body={<>กราฟที่ compile แล้ว, การใส่เป็นสถานี และช่อง state ที่ใช้ร่วมกัน</>}
        visual={<Flow steps={['1 compile', '2 addNode', '3 ช่องร่วม']} />}
      />
      <Explain
        id="42-007"
        section={SUB}
        phase="parts"
        title={<>ชิ้นที่ 1: กราฟที่ compile แล้ว</>}
        body={<><C>compile()</C> คืนกราฟที่พร้อมทำงาน มี START/END ของตัวเอง; builder ที่ยังไม่ compile ใส่เป็นสถานีไม่ได้</>}
        visual={<SubgraphMap step="shared" highlight="inner" />}
      />
      <Explain
        id="42-008"
        section={SUB}
        phase="parts"
        title={<>ชิ้นที่ 2: addNode รับกราฟได้เลย</>}
        body={<><C>addNode("child", subgraph)</C> วางกราฟลูกเป็นสถานี; ลูกศรของแม่ต่อเข้าที่กล่อง ไม่ต้องมีฟังก์ชันห่อ</>}
        visual={<SubgraphMap step="shared" highlight="box" />}
      />
      <Explain
        id="42-009"
        section={SUB}
        phase="parts"
        title={<>ชิ้นที่ 3: ช่อง state ชื่อเดียวกัน</>}
        body={<>ลูกอ่านและเขียนช่อง <C>foo</C> ของแฟ้มเดียวกับแม่; ช่องที่ลูกมีคนเดียวไม่โผล่ที่แม่</>}
        visual={<SubgraphMap step="shared" highlight="key" />}
      />
      <Output
        id="42-010"
        section={SUB}
        phase="parts"
        title={<>ผลจริง: ช่องส่วนตัวของลูกไม่โผล่ที่แม่</>}
        body={<>ลูกมี <C>foo</C> กับ <C>bar</C>; แม่มีแค่ <C>foo</C> — bar ใช้ข้างในแต่ไม่โผล่ที่แม่</>}
        snippet="sharedExtra"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Example
        id="42-011"
        section={SUB}
        phase="example"
        title={<>ตัวอย่างจริง: กราฟแม่เรียกกราฟลูก</>}
        body={<>เริ่ม hello → start เติม → ลูกเติม sub; invoke คืนแฟ้มทั้งใบ</>}
        snippet="lesson46"
        lines={[[21, 27], [29, 29]]}
      />

      {/* ---------------- Topic 2: private state ---------------- */}
      <Topic id="42-012" section={PRIVATE} topic="private" title={<>state ส่วนตัว: แมปเข้า-ออกเอง</>} body={<>schema คนละชุด: ส่งเข้า-ส่งออกเองในโหนด</>} visual={<SubgraphMap step="private" />} />
      <Explain
        id="42-013"
        section={PRIVATE}
        phase="know"
        title={<>schema คนละชุด: แมปเองในโหนด</>}
        body={<>แม่มี <C>foo</C>, ลูกมี <C>bar</C>; โหนดแมปคัดลอก foo → bar, เรียกลูก แล้วคัดลอก bar → result กลับ</>}
        visual={<SubgraphMap step="private" highlight="maps" />}
      />
      <Code
        id="42-014"
        section={PRIVATE}
        phase="know"
        title={<>โหนดที่แมปเข้า-ออก</>}
        body={<>ฟังก์ชันเดียวทำสามอย่าง: แมปเข้า, invoke, แมปออก</>}
        snippet="lesson47"
        lines={[[38, 45]]}
        notice={<>แสดงเฉพาะโหนด; ที่เหลือของกราฟตัดออก</>}
      />
      <Explain
        id="42-015"
        section={PRIVATE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของโหนดแมป</>}
        body={<>แมปเข้า, รอผลจาก invoke และแมปออก</>}
        visual={<Flow steps={['1 แมปเข้า', '2 await invoke', '3 แมปออก']} />}
      />
      <Anatomy
        id="42-016"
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
        items={[<>เรียกกราฟลูก</>, <>ชื่อช่องของลูก</>, <>ค่าที่มาจากช่อง foo ของแม่</>]}
      />
      <Explain
        id="42-017"
        section={PRIVATE}
        phase="parts"
        title={<>ชิ้นที่ 2: invoke แล้วรอผล</>}
        body={<><C>subgraph.invoke</C> คืน state สุดท้ายของลูกทั้งก้อน (Promise); ต้อง <C>await</C> ก่อนอ่าน <C>output.bar</C></>}
        visual={<SubgraphMap step="private" highlight="call" />}
      />
      <Anatomy
        id="42-018"
        section={PRIVATE}
        phase="parts"
        title={<>ชิ้นที่ 3: แมปออก {'{ result: output.bar }'}</>}
        body={<>เขียนค่าจากแฟ้มของลูกกลับเข้าช่องของแม่; result ต้องมีใน schema ของแม่</>}
        pieces={[
          { text: 'return', n: 1 },
          { text: ' ' },
          { text: '{ result', n: 2 },
          { text: ': ' },
          { text: 'output.bar', n: 3 },
          { text: ' };' },
        ]}
        items={[<>คืนให้กราฟแม่</>, <>ชื่อช่องของแม่</>, <>ค่าที่อ่านจากแฟ้มลูก</>]}
      />
      <Example
        id="42-019"
        section={PRIVATE}
        phase="example"
        title={<>ตัวอย่างจริง: hello กลายเป็น HELLO</>}
        body={<>foo ของแม่ถูกส่งเป็น bar ของลูก; ลูกแปลงเป็นตัวใหญ่แล้วส่งกลับเป็น result</>}
        snippet="lesson47"
        lines={[[38, 45], [50, 50]]}
      />
      <Explain
        id="42-020"
        section={PRIVATE}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่การแมปพลาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="42-021"
        section={PRIVATE}
        phase="watchout"
        title={<>addNode ตรง ๆ ทั้งที่ schema ไม่ร่วมกัน</>}
        symptom={<>TypeError ใน node ลูก</>}
        cause={<>แม่ไม่ได้ส่งค่า <C>bar</C> เข้ามา</>}
        fix={<>ใช้โหนดแมป</>}
        visual={<SubgraphMap step="private" highlight="wrongDirect" />}
      />
      <Output
        id="42-022"
        section={PRIVATE}
        phase="watchout"
        title={<>ผลจริง: TypeError ตอน invoke</>}
        body={<>กราฟลูกเรียก <C>toUpperCase</C> บนช่องที่แม่ไม่ได้ส่งไป</>}
        snippet="typeError"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="42-023"
        section={PRIVATE}
        phase="watchout"
        title={<>เรียกแล้วแต่ไม่คืนค่าที่แมป</>}
        symptom={<>result ยังเป็น <C>''</C> ไม่มี error</>}
        cause={<>return output ตรง ๆ หรือไม่ return</>}
        fix={<><C>{'return { result: output.bar }'}</C></>}
        visual={<SubgraphMap step="private" highlight="noMap" />}
      />
      <Output
        id="42-024"
        section={PRIVATE}
        phase="watchout"
        title={<>ผลจริง: ได้ผลลัพธ์ว่างเงียบ ๆ</>}
        body={<>ทั้งไม่ return และ return output ตรง ๆ ให้ result เป็น <C>''</C></>}
        snippet="emptyResult"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: checkpointer modes ---------------- */}
      <Topic id="42-025" section={MODES} topic="modes" title={<>checkpointer ของกราฟย่อย</>} body={<>ลิ้นชัก = checkpointer, เลขโต๊ะ = thread_id (Part 19)</>} visual={<SubgraphMap step="modes" />} />
      <Explain
        id="42-026"
        section={MODES}
        phase="know"
        title={<>กราฟย่อยมีลิ้นชักของตัวเองไหม</>}
        body={<>3 แบบ: <C>false</C> = ไม่มีลิ้นชัก, ไม่ระบุ = ชั่วคราว, <C>true</C> = ยืมลิ้นชักของเลขโต๊ะ (Part 19)</>}
        visual={<SubgraphMap step="modes" />}
      />
      <Output
        id="42-027"
        section={MODES}
        phase="know"
        title={<>ผลจริง: เรียกสองครั้งด้วยเลขโต๊ะเดิม</>}
        body={<>ตัวนับบวก 1 ทุกครั้ง; แบบไหนจำ แบบไหนเริ่มใหม่ เห็นจากเลขท้าย</>}
        snippet="modes"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="42-028"
        section={MODES}
        phase="parts"
        title={<>ต่อไป: 3 โหมดของลิ้นชัก</>}
        body={<>false, ไม่ระบุ และ true</>}
        visual={<Flow steps={['1 false', '2 ไม่ระบุ', '3 true']} />}
      />
      <Explain
        id="42-029"
        section={MODES}
        phase="parts"
        title={<>ชิ้นที่ 1: false = ไม่มีลิ้นชัก</>}
        body={<><C>checkpointer: false</C> = stateless; ทุกครั้งเริ่มจากค่าเริ่มต้น ไม่มีอะไรจำข้ามครั้ง</>}
        visual={<SubgraphMap step="modes" highlight="noDrawer" />}
      />
      <Explain
        id="42-030"
        section={MODES}
        phase="parts"
        title={<>ชิ้นที่ 2: ไม่ระบุ = จำเฉพาะครั้งนี้</>}
        body={<>per-invocation: ยืมลิ้นชักของแม่ชั่วคราวเฉพาะครั้งนี้ แต่ครั้งหน้าเริ่มใหม่</>}
        visual={<SubgraphMap step="modes" highlight="tempDrawer" />}
      />
      <Explain
        id="42-031"
        section={MODES}
        phase="parts"
        title={<>ชิ้นที่ 3: true = ยืมลิ้นชักของแม่</>}
        body={<>per-thread: ยืม checkpointer ของแม่ (Part 41) เก็บตามเลขโต๊ะ (thread_id); ครั้งหน้าไปต่อจากเดิม</>}
        visual={<SubgraphMap step="modes" highlight="drawer" />}
      />
      <Code
        id="42-032"
        section={MODES}
        phase="parts"
        title={<>ทวน Part 41: เลือกโหมดตอน compile</>}
        body={<>สองบรรทัดเลือก false/true; แม่ compile ด้วย MemorySaver (Part 41) เพื่อให้ลูกยืมได้</>}
        snippet="lesson47"
        lines={[[68, 69], [75, 80]]}
      />
      <Example
        id="42-033"
        section={MODES}
        phase="example"
        title={<>ตัวอย่างจริง: ไม่จำได้ 1 จำได้ 2</>}
        body={<>เริ่ม result 0; ลูกเขียน count กับ result; แม่เห็นแค่ result — เรียกสองครั้งด้วยเลขโต๊ะเดิม</>}
        snippet="lesson47counter"
        lines={[[84, 85], [89, 90], [92, 93]]}
      />
      <Error
        id="42-034"
        section={MODES}
        phase="watchout"
        title={<>true แต่แม่ไม่มี checkpointer</>}
        symptom={<>error ว่าใช้ true กับ root graph ไม่ได้</>}
        cause={<>แม่ไม่มี checkpointer — ลูกถูกมองเป็น root</>}
        fix={<>ใส่ MemorySaver ให้แม่ (Part 41)</>}
        visual={<SubgraphMap step="modes" highlight="rootError" />}
      />
      <Output
        id="42-035"
        section={MODES}
        phase="watchout"
        title={<>ผลจริง: error ตอน invoke</>}
        body={<>ข้อความเต็มจาก LangGraph เมื่อแม่ไม่มีลิ้นชัก</>}
        snippet="modeError"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="42-036"
        section="Closing"
        title={<>state ร่วม หรือ state ส่วนตัว</>}
        left={<><B>ร่วม</B>: ชื่อช่องตรงกัน → <C>addNode</C></>}
        right={<><B>แยก</B>: ไม่มีช่องร่วม → โหนดแมป</>}
        takeaway={<>ดูชื่อช่องก่อน; ไม่ร่วมใช้โหนดแมป</>}
      />
      <Compare
        id="42-037"
        section="Closing"
        title={<>ครัวจริง กับกราฟย่อย</>}
        left={<><B>ครัวจริง</B>: สถานีย่อยมีที่เก็บของเสมอ</>}
        right={<><B>กราฟลูก</B>: เลือกได้แม้ไม่มีลิ้นชัก</>}
        takeaway={<>ร้านจริงไม่มีโหมดให้เลือก — โค้ดเลือกตอน compile</>}
      />
      <Summary
        id="42-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เอากราฟเป็นสถานี</>,
          <>state ร่วมด้วย <C>addNode</C></>,
          <>state แยกด้วยโหนดแมป</>,
          <>3 โหมด checkpointer</>,
          <>true ต้องมีลิ้นชักที่แม่</>,
          <>ต่อไป Part 43: time travel</>,
        ]}
      />
      <Sources
        id="42-039"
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
