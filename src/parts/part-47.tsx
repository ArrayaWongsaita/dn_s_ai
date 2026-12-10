import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { QuietDesk, StreamDesk, TokenDesk } from '../visuals/part-47';
import { listings, meta, outputs, topics } from './part-47.data';

const STREAM = 'graph.stream(): เปิดสายของกราฟ';
const VALUES = 'values: แฟ้มทั้งใบทุกก้าว';
const MESSAGES = 'messages: คำของโมเดลทีละคำ';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part47() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="47-001"
        section="Opening"
        title={<>ดูกราฟเดินทีละก้าวด้วย stream</>}
        body={<>จบ Part นี้ คุณเปิดสายของกราฟที่เขียนเองได้ เลือกได้ว่าจะดูผลของแต่ละสถานี แฟ้มทั้งใบ หรือคำของโมเดล</>}
      />
      <Explain
        id="47-002"
        section="Opening"
        title={<>Part 34: invoke รอจนจบ ได้แฟ้มเดียว</>}
        body={<>ส่งแฟ้มเข้าไปแล้วรอจนจบ; ได้แฟ้มสุดท้ายกลับมาแฟ้มเดียว ไม่เห็นว่าสถานีไหนทำอะไรระหว่างทาง</>}
        visual={<StreamDesk variant="invoke" />}
      />
      <Explain
        id="47-003"
        section="Opening"
        title={<>stream: เปิดสายดูของทุกก้าว</>}
        body={<><C>graph.stream</C> ทำงานเดียวกัน แต่ปล่อยก้อนออกมาทีละก้าว — เราได้เห็นก่อนกราฟจบ</>}
        visual={<StreamDesk variant="updates" highlight="station" />}
      />

      {/* ---------------- Topic 1: graph.stream + updates ---------------- */}
      <Topic
        id="47-004"
        section={STREAM}
        topic="updates"
        title={<>graph.stream(): เปิดสายของกราฟ</>}
        body={<>เห็นทีละก้าว ไม่ต้องรอจบ</>}
        visual={<StreamDesk variant="updates" />}
      />
      <Code
        id="47-005"
        section={STREAM}
        phase="know"
        title={<>กราฟ 2 สถานีที่เราจะใช้</>}
        body={<><C>count</C> เริ่มที่ 0; <C>increment</C> บวกหนึ่ง; <C>describe</C> อ่าน count แล้วเขียน label</>}
        snippet="updatesRun"
        lines={[[13, 24]]}
      />
      <Anatomy
        id="47-006"
        section={STREAM}
        phase="parts"
        title={<>ของเข้าแฟ้ม กับโหมด</>}
        body={<>อาร์กิวเมนต์เหมือน <C>invoke</C>; อ็อบเจกต์ที่สองเลือกโหมด (ไม่ระบุ = <C>updates</C>)</>}
        pieces={[
          { text: 'graph.stream(' },
          { text: '{ count: 0, label: "" }, ', n: 1 },
          { text: '{ streamMode: "updates" })', n: 2 },
        ]}
        items={[<>ของเข้าแฟ้ม</>, <>โหมดที่จะดู; ไม่ระบุ = <C>updates</C></>]}
      />
      <Explain
        id="47-007"
        section={STREAM}
        phase="parts"
        title={<>ก้อนหนึ่งใบมีชื่อสถานีเป็นกุญแจ</>}
        body={<><C>{'{ increment: { count: 1 } }'}</C> — กุญแจคือชื่อสถานี, ค่าคือของที่สถานีคืน; จะอ่าน <C>count</C> จากก้อนตรง ๆ ไม่ได้</>}
        visual={<StreamDesk variant="updates" highlight="chunk" />}
      />
      <Example
        id="47-008"
        section={STREAM}
        phase="example"
        title={<>เปิดสายแล้วดึงทีละก้อน</>}
        body={<><C>await</C> เปิดสายก่อน แล้ว <C>for await</C> ดึงก้อนออกมาทีละใบ — เหมือน <C>llm.stream</C> ใน Part 13</>}
        snippet="updatesRun"
        lines={[[27, 32]]}
        highlight={[[27, 27]]}
      />
      <Error
        id="47-009"
        section={STREAM}
        phase="watchout"
        title={<>อ่านก้อนเป็น state: chunk.count ว่าง</>}
        symptom={<>ลูปวิ่งครบ แต่ <C>chunk.count</C> เป็น undefined</>}
        cause={<>ของอยู่ใต้ชื่อสถานี ไม่ได้อยู่บนก้อน</>}
        fix={<>ไล่ <C>Object.entries(chunk)</C></>}
        blocks={[outputs.shapeChunks]}
        visual={<StreamDesk variant="updates" highlight="danger" />}
      />

      {/* ---------------- Topic 2: values ---------------- */}
      <Topic
        id="47-010"
        section={VALUES}
        topic="values"
        title={<>values: แฟ้มทั้งใบทุกก้าว</>}
        body={<>ทุกก้าวได้ของครบทุกช่อง</>}
        visual={<StreamDesk variant="values" />}
      />
      <Explain
        id="47-011"
        section={VALUES}
        phase="know"
        title={<>values ส่งแฟ้มทั้งใบ ไม่มีชื่อสถานี</>}
        body={<><C>chunk.count</C> ใช้ได้เลย เพราะทั้งก้อนคือแฟ้ม; ต่างจาก <C>updates</C> ที่ต้องผ่านชื่อสถานีก่อน</>}
        visual={<StreamDesk variant="values" highlight="file" />}
      />
      <Explain
        id="47-012"
        section={VALUES}
        phase="parts"
        title={<>ก้อนแรกคือของที่เราส่งเข้าไป</>}
        body={<>state ตอนส่งเข้าไปยังเป็น <C>count 0</C>; 2 สถานีจึงได้ 3 ก้อน — ก้อนแรกไม่มีสถานีไหนทำ</>}
        visual={<StreamDesk variant="values" highlight="input" />}
      />
      <Explain
        id="47-013"
        section={VALUES}
        phase="parts"
        title={<>ก้าวที่ไม่เปลี่ยนอะไร ไม่มีก้อน</>}
        body={<>ในกราฟทดลอง สถานี <C>log</C> คืน <C>{'{}'}</C> จึงไม่มีของใหม่ให้ส่งใน <C>values</C>; แต่ <C>updates</C> ยังส่ง <C>{'{ log: {} }'}</C> ของก้าวนั้น</>}
        visual={<QuietDesk highlight="log" />}
      />
      <Example
        id="47-014"
        section={VALUES}
        phase="example"
        title={<>เปลี่ยนโหมดเดียว: ได้แฟ้มทุกก้าว</>}
        body={<><C>streamMode: &quot;values&quot;</C> — เปลี่ยนค่าเดียว; ผลจริง 3 ก้อนจาก 2 สถานี</>}
        snippet="valuesRun"
        lines={[[35, 40]]}
        highlight={[[37, 37]]}
      />
      <Output
        id="47-015"
        section={VALUES}
        phase="example"
        title={<>ผลจริง: สองโหมดพร้อมกัน</>}
        body={<>ใส่ array เข้า <C>streamMode</C> → แต่ละก้อนเป็นคู่ <C>[mode, chunk]</C>; ผลจริงพิมพ์ mode แล้วตามด้วย chunk</>}
        snippet="twoModes"
        notice={PROBE}
      />

      {/* ---------------- Topic 3: messages ---------------- */}
      <Topic
        id="47-016"
        section={MESSAGES}
        topic="messages"
        title={<>messages: คำของโมเดลทีละคำ</>}
        body={<>ฟังครัวพูดขณะทำ</>}
        visual={<TokenDesk />}
      />
      <Explain
        id="47-017"
        section={MESSAGES}
        phase="know"
        title={<>ได้ยินครัวพูด ไม่ใช่ดูสถานี</>}
        body={<>ทุกครั้งที่โมเดลพิมพ์ มีก้อนออกมาทันที พร้อมป้ายบอกว่ามาจากสถานีไหน — แม้สถานีจะเรียก <C>llm.invoke</C></>}
        visual={<TokenDesk highlight="kitchen" />}
      />
      <Code
        id="47-018"
        section={MESSAGES}
        phase="know"
        title={<>สถานีที่เรียก llm.invoke ก็ยังสตรีม</>}
        body={<>ในโค้ดไม่มี <C>llm.stream</C> เลย มีแต่ <C>await llm.invoke</C> — LangGraph ดักคำของโมเดลให้เอง</>}
        snippet="messagesNode"
        lines={[[22, 29]]}
        highlight={[[24, 24]]}
      />
      <Anatomy
        id="47-019"
        section={MESSAGES}
        phase="parts"
        title={<>ก้อนหนึ่งเป็นคู่: ข้อความ + ป้ายสถานี</>}
        body={<>หนึ่งรอบของลูปได้สองค่า</>}
        pieces={[
          { text: 'for await (' },
          { text: 'const [' },
          { text: 'chunk, ', n: 1 },
          { text: 'metadata', n: 2 },
          { text: ']' },
          { text: ' of stream)' },
        ]}
        items={[<><C>chunk</C>: ข้อความของโมเดล</>, <><C>metadata</C>: ป้ายบอกสถานี (<C>langgraph_node</C>)</>]}
      />
      <Code
        id="47-020"
        section={MESSAGES}
        phase="example"
        title={<>ข้ามก้อนว่าง พิมพ์เฉพาะของ chat</>}
        body={<><C>text</C> ว่างคือความคิดหรือใบเสร็จ; <C>metadata.langgraph_node</C> บอกว่าก้อนมาจากสถานีไหน</>}
        snippet="messagesNode"
        lines={[[38, 42]]}
        highlight={[[39, 39], [41, 41]]}
      />
      <Output
        id="47-021"
        section={MESSAGES}
        phase="example"
        title={<>ผลจริง: เรื่องตลกขึ้นทีละคำ</>}
        body={<>ลูปเขียน <C>chunk.text</C> ต่อกันทีละก้อน; ผลคือเรื่องเดียวที่ค่อย ๆ ขึ้น</>}
        snippet="jokeRun"
        notice={<>ผลรันจริง lesson 53</>}
      />
      <Error
        id="47-022"
        section={MESSAGES}
        phase="watchout"
        title={<>messages กับกราฟที่ไม่มีโมเดล: เงียบ</>}
        symptom={<>ลูปวิ่งจบ ไม่มีอะไรพิมพ์ออกมา</>}
        cause={<><C>messages</C> เห็นแค่คำของโมเดล; กราฟนี้ไม่มีโมเดล</>}
        fix={<>ดูสถานีด้วย <C>updates</C> หรือ <C>values</C></>}
        blocks={[outputs.noModel]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="47-023"
        section="Closing"
        title={<>updates หรือ values</>}
        left={<><B>updates</B>: ใบของสถานี มีชื่อสถานี</>}
        right={<><B>values</B>: แฟ้มทั้งใบ ไม่มีชื่อสถานี</>}
        leftBlocks={[outputs.updatesRun]}
        rightBlocks={[outputs.valuesRun]}
        takeaway={<>ใครทำอะไร → <C>updates</C>; ของครบ → <C>values</C>; <C>messages</C> = คำของโมเดล</>}
      />
      <Explain
        id="47-024"
        section="Closing"
        title={<>ภาพร้านใช้ได้ถึงตรงนี้</>}
        body={<>สายส่งของกราฟเหมือนสายพานส่งอาหาร — แต่ก้าวที่ไม่เปลี่ยนแฟ้มไม่ส่งก้อน และหลายโหมดมาคู่กัน ร้านจริงไม่ทำแบบนี้</>}
      />
      <Summary
        id="47-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>graph.stream</C> + <C>for await</C></>,
          <><C>updates</C> = ใบของสถานี</>,
          <><C>values</C> = แฟ้มทั้งใบ</>,
          <><C>messages</C> = คำของโมเดล</>,
          <>ต่อไป Part 48: custom stream</>,
        ]}
      />
      <Sources
        id="47-026"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/streaming">LangGraph — Streaming: stream modes, updates/values, LLM tokens, filter by node (docs.langchain.com)</A>,
          <>docstring ของ <C>streamMode</C> + <C>DefaultStreamMode</C> — <C>@langchain/langgraph</C> 1.7.6 (<C>dist/pregel/types.d.ts</C> ในแพ็กเกจที่ติดตั้ง)</>,
        ]}
      />
    </Deck>
  );
}
