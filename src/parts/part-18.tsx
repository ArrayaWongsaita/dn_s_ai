import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Belt, Outlet, Pair, ReqChunk, StepLedger } from '../visuals/part-18';
import { listings, meta, outputs, topics } from './part-18.data';

const STREAM = 'agent.stream: เปิดสายทั้งลูป';
const MESSAGES = 'messages: สายเดียวหลายต้นทาง';
const UPDATES = 'updates: ความคืบหน้าทีละขั้น';

export default function Part18() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="18-001"
        section="Opening"
        title={<>สตรีมจาก agent: เห็นทุกขั้น</>}
        body={<>จบ Part นี้คุณเปิดสายของ agent เอง แยกได้ว่าก้อนไหนมาจากโมเดล ก้อนไหนมาจาก tool และเลือกโหมดดูให้ตรงงาน</>}
      />
      <Explain
        id="18-002"
        section="Opening"
        title={<>ทางเดิม: invoke ไม่พูดอะไรจนจบ</>}
        body={<>Part 15: <C>invoke</C> คืน <C>{'{ messages }'}</C> ตอนลูปจบ — ระหว่างที่โมเดลคิดกับ tool ทำงาน หน้าจอว่าง</>}
        visual={<Outlet step="closed" />}
      />
      <Explain
        id="18-003"
        section="Opening"
        title={<>agent.stream เปิดลูปเดิมให้เราฟัง</>}
        body={<>ลูปเดิมทำเหมือนเดิม แต่ผลถูกส่งออกมาทีละก้อนทันทีที่เกิด — ยังไม่จบก็เห็นแล้ว</>}
        visual={<Outlet step="open" />}
      />

      {/* ---------------- Topic 1: agent.stream ---------------- */}
      <Topic id="18-004" section={STREAM} topic="stream" title={<>{STREAM}</>} body={<>เห็นของทุกขั้นระหว่างที่ agent ยังทำอยู่</>} visual={<Outlet step="open" />} />
      <Explain
        id="18-005"
        section={STREAM}
        phase="know"
        title={<>invoke รอจบ stream เห็นระหว่างทาง</>}
        body={<><C>invoke</C> คืน state ตอนจบ; <C>agent.stream</C> คืนสาย — <C>await</C> แล้วได้ตัวสาย ไม่ใช่คำตอบ</>}
        visual={<Outlet step="open" />}
      />
      <Code
        id="18-006"
        section={STREAM}
        phase="know"
        title={<>ขอเป็นสาย: argument ที่สอง</>}
        body={<>input เหมือน <C>invoke</C>; argument ที่สองบอกว่าจะให้ส่งอะไรออกมา — ที่นี่คือ <C>streamMode: &quot;messages&quot;</C></>}
        snippet="lesson"
        lines={[[25, 30]]}
        highlight={[[29, 29]]}
      />
      <Explain
        id="18-007"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 1: await แค่เปิดสาย</>}
        body={<>เหมือน Part 13: <C>await</C> แล้วได้สายที่ยังว่าง คำตอบจะไหลเข้ามาใน <C>for await</C> ทีหลัง</>}
        visual={<Outlet step="open" highlight="exit" />}
      />
      <Explain
        id="18-008"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 2: แต่ละก้อนมาเป็นคู่</>}
        body={<>Part 13 ได้ก้อนเดียว; ที่นี่ <C>for await</C> ให้ <C>{'[chunk, metadata]'}</C> — ก้อนนั้นกับป้ายของมัน</>}
        visual={<Pair step="pair" />}
      />
      <Explain
        id="18-009"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 3: ป้ายบอกว่ามาจากขั้นไหน</>}
        body={<><C>metadata.langgraph_node</C> เป็น <C>model_request</C> เมื่อเป็นคำของโมเดล และเป็น <C>tools</C> เมื่อเป็นผลของ tool</>}
        visual={<Pair step="node" />}
      />
      <Error
        id="18-010"
        section={STREAM}
        phase="watchout"
        title={<>ลืม await: ได้ Promise ไม่ใช่สาย</>}
        symptom={<><C>TypeError: stream is not async iterable</C></>}
        cause={<><C>agent.stream</C> ยังไม่ถูก <C>await</C> ตัวแปรจึงยังเป็น <C>Promise</C></>}
        fix={<><C>await agent.stream(...)</C></>}
        visual={<Outlet step="closed" danger />}
      />
      <Output
        id="18-011"
        section={STREAM}
        phase="watchout"
        title={<>ของจริง: พังก่อนได้ก้อนแรก</>}
        body={<><C>for await</C> ใช้กับ <C>Promise</C> ไม่ได้ — ลูปไม่เริ่มเลย</>}
        snippet="probeC"
        notice={<>ตัด path เต็มและ stack ที่เหลือ (…)</>}
      />

      {/* ---------------- Topic 2: messages ---------------- */}
      <Topic id="18-012" section={MESSAGES} topic="messages" title={<>{MESSAGES}</>} body={<>ทุกอย่างที่เกิดในลูปออกมาบนสายเดียว</>} visual={<Belt />} />
      <Explain
        id="18-013"
        section={MESSAGES}
        phase="know"
        title={<>บนสายเดียวมีทั้งคำตอบและ JSON</>}
        body={<>ผลของ tool กลับมาเป็นข้อความ JSON บนสายเดียวกับคำตอบ — <C>text</C> ของก้อนนั้นจึงไม่ใช่คำที่โมเดลพูด</>}
        visual={<Belt />}
      />
      <Explain
        id="18-014"
        section={MESSAGES}
        phase="parts"
        title={<>ชิ้นที่ 1: text ของแต่ละก้อน</>}
        body={<>ก้อนของโมเดลมีคำ ก้อนของ <C>tools</C> มี JSON และก้อนที่ขอ tool ไม่มี <C>text</C> เลย</>}
        visual={<Belt highlight="text" />}
      />
      <Explain
        id="18-015"
        section={MESSAGES}
        phase="parts"
        title={<>ชิ้นที่ 2: node บอกว่าใครพูด</>}
        body={<>ก่อนพิมพ์ให้ดู <C>metadata.langgraph_node</C> — พิมพ์ทุกก้อนที่มี <C>text</C> แปลว่า JSON ของ tool ก็ออกด้วย</>}
        visual={<Belt highlight="node" />}
      />
      <Explain
        id="18-016"
        section={MESSAGES}
        phase="parts"
        title={<>ชิ้นที่ 3: args มาทีละท่อน</>}
        body={<>ก้อนที่ขอ tool ไม่มี <C>text</C> แต่มี <C>tool_call_chunks</C>: ชื่อ tool มาก่อน args ตามมาทีละท่อน</>}
        visual={<ReqChunk />}
      />
      <Example
        id="18-017"
        section={MESSAGES}
        phase="example"
        title={<>ผลจริง: คำตอบล้วน ไม่มี JSON</>}
        body={<>ลูปข้ามก้อนที่ไม่มี <C>text</C> แล้วพิมพ์เฉพาะ node <C>model_request</C></>}
        snippet="lessonMessages"
        lines={[[32, 34], [38, 40]]}
        notice={<>ตัดกลางเรื่องตลกด้วย …</>}
      />
      <Error
        id="18-018"
        section={MESSAGES}
        phase="watchout"
        title={<>ไม่กรอง node: JSON ปนคำตอบ</>}
        symptom={<>คำตอบมี <C>{'{"expression":…}'}</C> โผล่มา</>}
        cause={<>ก้อนจาก <C>tools</C> มี <C>text</C> เป็น JSON</>}
        fix={<>ดู <C>metadata.langgraph_node</C> ก่อนพิมพ์</>}
        visual={<Belt danger />}
      />
      <Output
        id="18-019"
        section={MESSAGES}
        phase="watchout"
        title={<>ของจริง: JSON มาก่อนคำตอบ</>}
        body={<>ลูปพิมพ์ทุกก้อนที่มี <C>text</C> โดยไม่ดู node</>}
        snippet="probeA"
      />
      <Error
        id="18-020"
        section={MESSAGES}
        phase="watchout"
        title={<>อ่าน args จากก้อนแรก: ได้ {'{}'}</>}
        symptom={<><C>args</C> เป็น <C>{'{}'}</C></>}
        cause={<>args มาเป็น <C>tool_call_chunks</C> ทีละท่อน</>}
        fix={<>รวม chunks ให้ครบก่อนใช้</>}
        visual={<ReqChunk danger />}
      />
      <Output
        id="18-021"
        section={MESSAGES}
        phase="watchout"
        title={<>ของจริง: ก้อนแรกมีแต่ชื่อ tool</>}
        body={<><C>calculate</C> มาแล้ว แต่ <C>args</C> ยังว่าง</>}
        snippet="probeD"
      />

      {/* ---------------- Topic 3: updates ---------------- */}
      <Topic id="18-022" section={UPDATES} topic="updates" title={<>{UPDATES}</>} body={<>ไม่ใช่คำตอบทีละคำ แต่เป็นสถานะหลังแต่ละขั้น</>} visual={<StepLedger />} />
      <Explain
        id="18-023"
        section={UPDATES}
        phase="know"
        title={<>หนึ่งก้อนต่อหนึ่งขั้น</>}
        body={<>ขอ <C>updates</C> แล้วแต่ละรอบได้ <C>{'{ node: state }'}</C> ของขั้นที่เพิ่งจบ — ไม่มีข้อความทีละท่อน</>}
        visual={<StepLedger />}
      />
      <Code
        id="18-024"
        section={UPDATES}
        phase="know"
        title={<>เปลี่ยนค่าเดียวใน argument ที่สอง</>}
        body={<>เปิดสายแบบเดิม เปลี่ยนแค่ <C>streamMode</C> — ตัวลูปอ่านของคนละแบบ</>}
        snippet="lesson"
        lines={[[45, 50]]}
        highlight={[[49, 49]]}
      />
      <Output
        id="18-025"
        section={UPDATES}
        phase="know"
        title={<>ผลจริง: สามบรรทัด สามขั้น</>}
        body={<>ลูป 2 + 2 มีสามขั้น: ขอ tool → ได้ 4 → ตอบ</>}
        snippet="lessonUpdates"
      />
      <Explain
        id="18-026"
        section={UPDATES}
        phase="parts"
        title={<>ชิ้นที่ 1: กุญแจคือชื่อขั้น</>}
        body={<><C>Object.keys(update)[0]</C> คือชื่อขั้นที่เพิ่งจบ — เอาไปทำแถบความคืบหน้าหรือ log ได้</>}
        visual={<StepLedger highlight="key" />}
      />
      <Explain
        id="18-027"
        section={UPDATES}
        phase="parts"
        title={<>ชิ้นที่ 2: ค่าคือ state ที่ขั้นนั้นเพิ่ม</>}
        body={<><C>update.tools.messages</C> มี <C>ToolMessage</C>; <C>update.model_request.messages</C> มี <C>AIMessage</C> — ข้อความเต็ม ไม่ใช่ท่อน</>}
        visual={<StepLedger highlight="state" />}
      />
      <Output
        id="18-028"
        section={UPDATES}
        phase="parts"
        title={<>ของจริง: ข้างในแต่ละขั้น</>}
        body={<>ขั้นของ <C>tools</C> มี JSON ของผล tool; ขั้นของโมเดลมีข้อความเต็ม</>}
        snippet="probeE"
      />
      <Error
        id="18-029"
        section={UPDATES}
        phase="watchout"
        title={<>ไม่ได้ขอ messages: text เป็น undefined</>}
        symptom={<><C>chunk.text</C> เป็น <C>undefined</C></>}
        cause={<>ไม่ได้ใส่ <C>streamMode</C> — ค่าเริ่มต้นของเวอร์ชันนี้คือ <C>updates</C></>}
        fix={<>ใส่ <C>{'{ streamMode: "messages" }'}</C></>}
        visual={<StepLedger danger />}
      />
      <Output
        id="18-030"
        section={UPDATES}
        phase="watchout"
        title={<>ของจริง: สามก้อน ไม่มี text สักก้อน</>}
        body={<>อ่าน <C>text</C> บน update จึงได้ <C>undefined</C> ทั้งสามครั้ง</>}
        snippet="probeB"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="18-031"
        section="Closing"
        title={<>messages หรือ updates</>}
        left={<><B>messages</B>: เห็นคำทีละท่อน ต้องกรอง node เอง</>}
        right={<><B>updates</B>: เห็นขั้นทีละขั้น ไม่มีคำ</>}
        takeaway={<>ตอบผู้ใช้แบบสดใช้ messages; ดูความคืบหน้าใช้ updates</>}
      />
      <Explain
        id="18-032"
        section="Closing"
        title={<>ร้านอาหารใช้ได้ถึงไหน</>}
        body={<>ในร้านเห็นว่าใครถือจานมา แต่บนสายทุกก้อนหน้าตาเหมือนกัน ต้องอ่าน <C>metadata</C> เอง</>}
        visual={<Belt plain />}
      />
      <Summary
        id="18-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิดสายด้วย <C>agent.stream</C></>,
          <>ฟังทีละคู่ <C>{'[chunk, metadata]'}</C></>,
          <>กรอง node ก่อนพิมพ์</>,
          <>โหมด <C>updates</C> บอกขั้น ไม่บอกคำ</>,
          <>ต่อไป Part 19: memory</>,
        ]}
      />
      <Sources
        id="18-034"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/streaming">LangChain docs: Streaming — streamMode messages/updates, [chunk, metadata] (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/streaming">LangGraph docs: Streaming — updates ต่อ step, langgraph_node (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/CompiledStateGraph/stream">LangGraph API: CompiledStateGraph.stream — Promise ของสาย (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
