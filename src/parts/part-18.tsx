import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { AgentDesk, Stack } from '../visuals/part-15';
import { AgentStream } from '../visuals/part-18';
import { listings, meta, outputs, topics } from './part-18.data';

const STREAM = 'agent.stream: เปิดสายทั้งลูป';
const MESSAGES = 'messages: สายเดียวหลายต้นทาง';
const UPDATES = 'updates: ความคืบหน้าทีละขั้น';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part18() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="18-001"
        section="Opening"
        title={<>สตรีมจาก agent: เห็นทุกขั้น</>}
        body={<>จบ Part นี้ คุณเปิดสตรีมทั้งลูป อ่านทุกก้อน แยกได้ว่ามาจากโมเดลหรือ tool และเลือกโหมด messages/updates ได้</>}
      />
      <Explain
        id="18-002"
        section="Opening"
        title={<>ทางเดิม: invoke รอจบทั้งลูป</>}
        body={<>Part 15: <C>invoke</C> คืน state เมื่อ agent วนจบ — ระหว่างที่โมเดลคิดและวิ่งไปคำนวณ เราเห็นแต่ความว่างเปล่า</>}
        visual={<AgentDesk step="loop" />}
      />
      <Explain
        id="18-003"
        section="Opening"
        title={<>agent.stream เปิดหน้าต่างระหว่างทาง</>}
        body={<>ลูปเดิมทำเหมือนเดิม แต่ของที่เกิดระหว่างทางถูกส่งออกมาทีละก้อน — ยังไม่จบก็เห็นแล้ว</>}
        visual={<AgentStream step="stream" />}
      />

      {/* ---------------- Topic 1: agent.stream ---------------- */}
      <Topic id="18-004" section={STREAM} topic="stream" title={<>agent.stream: เปิดสายทั้งลูป</>} body={<>เห็นของทุกขั้นระหว่างที่ agent ยังทำอยู่</>} visual={<AgentStream step="stream" />} />
      <Explain
        id="18-005"
        section={STREAM}
        phase="know"
        title={<>invoke รอจานครบ stream เห็นระหว่างทาง</>}
        body={<><C>invoke</C> คืน state ตอนจบ; <C>agent.stream</C> เปิดสายที่ยังวิ่ง — ต้อง await ก่อน; ลูปเดียวกัน แต่ของไหลออกมาทันทีที่เกิด</>}
        visual={<AgentStream step="stream" />}
      />
      <Code
        id="18-006"
        section={STREAM}
        phase="know"
        title={<>เปิดสายด้วย await</>}
        body={<><C>agent</C> ตัวเดิมจาก Part 15; ใส่ <C>streamMode: "messages"</C> เพื่อขอข้อความทีละก้อน — input เหมือน <C>invoke</C></>}
        snippet="lesson"
        lines={[[25, 30]]}
      />
      <Explain
        id="18-007"
        section={STREAM}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการเปิดสาย</>}
        body={<>await (ทวน Part 13), คู่ chunk/metadata, และป้ายชื่อ node</>}
        visual={<Stack steps={['1 await (Part 13)', '2 [chunk, metadata]', '3 metadata.langgraph_node']} />}
      />
      <Explain
        id="18-008"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 1: await เปิดสาย (เหมือน Part 13)</>}
        body={<>Part 13: <C>await llm.stream</C> เปิดสายแบบนี้; <C>agent.stream</C> ก็คืน Promise ของสาย — await แล้วได้สายที่ยังว่าง</>}
        visual={<AgentStream step="open" highlight="call" />}
      />
      <Explain
        id="18-009"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 2: แต่ละก้อนเป็นคู่</>}
        body={<><C>chunk</C> เหมือน Part 13; ที่ใหม่คือ <C>metadata</C> — ได้ <C>{'[chunk,\u00A0metadata]'}</C> เป็นคู่</>}
        visual={<AgentStream step="open" highlight="pair" />}
      />
      <Explain
        id="18-010"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 3: metadata บอก node</>}
        body={<><C>metadata.langgraph_node</C> = ชื่อขั้นที่ส่งก้อนนี้: <C>model_request</C> คือโมเดลคิด, <C>tools</C> คือรัน tool — ใช้กรอง</>}
        visual={<AgentStream step="open" highlight="node" />}
      />
      <Example
        id="18-011"
        section={STREAM}
        phase="example"
        title={<>ผลจริง: ข้อความไหลออกมาทีละก้อน</>}
        body={<>อ่าน <C>chunk.text</C> ของ node <C>model_request</C></>}
        snippet="lessonMessages"
        lines={[[32, 34], [38, 40]]}
        notice={<>ตัดเนื้อเรื่องตลกตรงกลางด้วย …; ผลจริงทั้งรอบ</>}
      />
      <Explain
        id="18-012"
        section={STREAM}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนเปิดสาย</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="18-013"
        section={STREAM}
        phase="watchout"
        title={<>ลืม await ตอนเปิดสาย</>}
        symptom={<><C>TypeError: stream is not async iterable</C></>}
        cause={<>ยังเป็น Promise ยังไม่ใช่สาย</>}
        fix={<><C>await agent.stream(...)</C></>}
        visual={<AgentStream step="open" danger highlight="call" />}
      />
      <Output
        id="18-014"
        section={STREAM}
        phase="watchout"
        title={<>ของจริง: for await บน Promise</>}
        body={<>พังที่บรรทัดลูปก่อนได้ก้อนแรก</>}
        snippet="probeC"
        notice={<>ตัด path เต็มและ stack ที่เหลือ (…)</>}
      />

      {/* ---------------- Topic 2: messages ---------------- */}
      <Topic id="18-015" section={MESSAGES} topic="messages" title={<>messages: สายเดียวหลายต้นทาง</>} body={<>ทุกแผนกส่งของเข้าเส้นเดียวกัน แต่ละก้อนมีป้ายชื่อ</>} visual={<AgentStream step="mixed" />} />
      <Explain
        id="18-016"
        section={MESSAGES}
        phase="know"
        title={<>สายเดียวมีทั้งคำและผลของ tool</>}
        body={<>โมเดลส่งข้อความทีละท่อน; ก้อนขอ tool มี <C>text</C> ว่าง; พอ tool จบ ผล JSON ก็เข้ามาในสายเดียวกัน</>}
        visual={<AgentStream step="mixed" />}
      />
      <Explain
        id="18-017"
        section={MESSAGES}
        phase="parts"
        title={<>ต่อไป: 3 อย่างที่ต้องอ่านในก้อน</>}
        body={<><C>text</C>, ชื่อ node, และ <C>tool_call_chunks</C></>}
        visual={<Stack steps={['1 chunk.text', '2 metadata.langgraph_node', '3 tool_call_chunks']} />}
      />
      <Explain
        id="18-018"
        section={MESSAGES}
        phase="parts"
        title={<>ชิ้นที่ 1: chunk.text</>}
        body={<>ข้อความของก้อนนี้; ก้อนขอ tool ว่าง; ก้อนผล tool เป็น JSON — พิมพ์ทุกก้อนที่มี <C>text</C> จึงยังเลอะ</>}
        visual={<AgentStream step="mixed" highlight="text" />}
      />
      <Explain
        id="18-019"
        section={MESSAGES}
        phase="parts"
        title={<>ชิ้นที่ 2: ชื่อ node</>}
        body={<><C>model_request</C> คือคำของโมเดล; <C>tools</C> คือผลของ tool — กรองด้วยชื่อนี้ก่อนพิมพ์</>}
        visual={<AgentStream step="mixed" highlight="node" />}
      />
      <Explain
        id="18-020"
        section={MESSAGES}
        phase="parts"
        title={<>ชิ้นที่ 3: tool_call_chunks</>}
        body={<>ก้อนขอ tool มี <C>text</C> ว่าง — ถ้า <C>continue</C> ทุกก้อนที่ <C>text</C> ว่าง จะไม่เห็นชื่อ tool; ต้องอ่าน <C>tool_call_chunks</C> ก่อน</>}
        visual={<AgentStream step="toolcall" />}
      />
      <Explain
        id="18-021"
        section={MESSAGES}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่ทำให้สายเลอะ</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="18-022"
        section={MESSAGES}
        phase="watchout"
        title={<>ลืมกรอง node: JSON ปนคำตอบ</>}
        symptom={<>พิมพ์ทุก <C>text</C> แล้วเจอ <C>{'{"expression":…}'}</C> ในคำตอบ</>}
        cause={<>ก้อนจาก <C>tools</C> มี <C>text</C></>}
        fix={<>เช็ก <C>metadata.langgraph_node</C></>}
        visual={<AgentStream step="mixed" danger />}
      />
      <Output
        id="18-023"
        section={MESSAGES}
        phase="watchout"
        title={<>ของจริง: ผล tool โผล่ก่อนคำตอบ</>}
        body={<>ลูปพิมพ์ทุกก้อนที่มี <C>text</C> โดยไม่ดู node</>}
        snippet="probeA"
      />
      <Error
        id="18-024"
        section={MESSAGES}
        phase="watchout"
        title={<>อ่าน args จากก้อนแรก: ได้ {'{}'}</>}
        symptom={<><C>args</C> เป็น <C>{'{}'}</C></>}
        cause={<>args มาเป็น <C>tool_call_chunks</C> ทีละท่อน</>}
        fix={<>รวม chunks เป็น object ก่อนใช้</>}
        visual={<AgentStream step="toolcall" danger />}
      />
      <Output
        id="18-025"
        section={MESSAGES}
        phase="watchout"
        title={<>ของจริง: args ว่างบนก้อนนั้น</>}
        body={<>ชื่อ tool มาแล้ว แต่ args ยังมาไม่ครบ</>}
        snippet="probeD"
      />

      {/* ---------------- Topic 3: updates ---------------- */}
      <Topic id="18-026" section={UPDATES} topic="updates" title={<>updates: ความคืบหน้าทีละขั้น</>} body={<>ไม่ใช่คำตอบทีละคำ แต่เป็นสถานะหลังแต่ละขั้น</>} visual={<AgentStream step="updates" />} />
      <Explain
        id="18-027"
        section={UPDATES}
        phase="know"
        title={<>หลังแต่ละขั้นได้กล่อง {'{ node: state }'}</>}
        body={<>ลูป 2+2 มีสามขั้น: <C>model_request</C> ขอ tool → <C>tools</C> ได้ 4 → <C>model_request</C> ตอบ</>}
        visual={<AgentStream step="updates" />}
      />
      <Output
        id="18-028"
        section={UPDATES}
        phase="know"
        title={<>ผลจริงจากบทเรียน: ชื่อขั้นทีละบรรทัด</>}
        body={<><C>Object.keys(update)</C> ของแต่ละก้อน</>}
        snippet="lessonUpdates"
      />
      <Explain
        id="18-029"
        section={UPDATES}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ update</>}
        body={<>ชื่อขั้น, state ที่เพิ่ม, และข้อความเต็ม</>}
        visual={<Stack steps={['1 ชื่อ node', '2 state.messages', '3 ข้อความเต็ม']} />}
      />
      <Explain
        id="18-030"
        section={UPDATES}
        phase="parts"
        title={<>ชิ้นที่ 1: กุญแจคือชื่อ node</>}
        body={<><C>Object.keys(update)[0]</C> = ขั้นที่เพิ่งจบ — เอาไปทำแถบความคืบหน้าได้</>}
        visual={<AgentStream step="updates" highlight="key" />}
      />
      <Explain
        id="18-031"
        section={UPDATES}
        phase="parts"
        title={<>ชิ้นที่ 2: ค่าคือ state ที่เพิ่ม</>}
        body={<>ใน <C>update.tools.messages</C> มี ToolMessage; ใน <C>update.model_request.messages</C> มี AIMessage — ข้อความเต็ม ไม่ใช่ท่อน</>}
        visual={<AgentStream step="updates" highlight="state" />}
      />
      <Output
        id="18-032"
        section={UPDATES}
        phase="parts"
        title={<>ของจริง: ข้างใน update มีอะไร</>}
        body={<>แต่ละขั้นมีข้อความเต็มของมัน</>}
        snippet="probeE"
      />
      <Example
        id="18-033"
        section={UPDATES}
        phase="example"
        title={<>โปรแกรมเต็ม: พิมพ์ชื่อทุกขั้น</>}
        body={<>ลูปอ่าน <C>Object.keys(update)</C> ของแต่ละรอบ</>}
        snippet="lessonUpdates"
        lines={[[45, 45], [49, 50], [52, 54]]}
      />
      <Explain
        id="18-034"
        section={UPDATES}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดกับ updates</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="18-035"
        section={UPDATES}
        phase="watchout"
        title={<>ไม่ใส่ streamMode: คอร์สนี้ได้ updates</>}
        symptom={<><C>chunk.text</C> เป็น <C>undefined</C></>}
        cause={<>ไม่ใส่ <C>streamMode</C> แล้วได้ <C>updates</C></>}
        fix={<>ใส่ <C>{'{ streamMode: "messages" }'}</C></>}
        visual={<AgentStream step="updates" danger />}
      />
      <Output
        id="18-036"
        section={UPDATES}
        phase="watchout"
        title={<>ของจริง: text undefined ทั้ง 3 ก้อน</>}
        body={<>ทั้งสามก้อนเป็น update ไม่มี <C>text</C></>}
        snippet="probeB"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="18-037"
        section="Closing"
        title={<>messages หรือ updates</>}
        left={<><B>messages</B>: ข้อความทีละท่อน ต้องกรอง node</>}
        right={<><B>updates</B>: เห็นขั้นทีละขั้น ไม่มี token</>}
        takeaway={<>พิมพ์ข้อความใช้ messages; ดูความคืบหน้าใช้ updates</>}
      />
      <Explain
        id="18-038"
        section="Closing"
        title={<>ร้านอาหารใช้ได้ถึงไหน</>}
        body={<>ในร้านจริงเห็นว่าใครถือของมา; ในสตรีมไม่มีป้ายบอกเอง ต้องอ่าน <C>metadata</C>; <C>updates</C> = ใบสรุปขั้น ไม่ใช่อาหาร</>}
        visual={<AgentStream step="limit" />}
      />
      <Summary
        id="18-039"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิดสตรีมด้วย <C>agent.stream</C></>,
          <>อ่าน <C>[chunk, metadata]</C> ใน messages</>,
          <>กรองด้วย <C>metadata.langgraph_node</C></>,
          <>ใช้ <C>updates</C> ดูความคืบหน้า</>,
          <>ต่อไป Part 19: memory</>,
        ]}
      />
      <Sources
        id="18-040"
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
