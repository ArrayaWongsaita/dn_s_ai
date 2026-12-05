import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { StreamDesk, StreamFlow } from '../visuals/part-47';
import { listings, meta, outputs, topics } from './part-47.data';

const STREAM = 'graph.stream(): เปิดสายของกราฟ';
const VALUES = 'values: แฟ้มทั้งใบทุกก้าว';
const MESSAGES = 'messages: คำของโมเดลทีละคำ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part47() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="47-001"
        section="Opening"
        title={<>ดูกราฟเดินทีละก้าวด้วย stream</>}
        body={
          <>
            จบ Part นี้ คุณเปิดสายของกราฟที่เขียนเองได้ เลือกได้ว่าจะดูใบของสถานี แฟ้มทั้งใบ หรือคำของโมเดล
            และกรองก้อนก่อนใช้
          </>
        }
      />
      <Explain
        id="47-002"
        section="Opening"
        title={<>Part 34: invoke รอจนจบ ได้ใบเดียว</>}
        body={
          <>
            ส่ง <C>{'{ count: 0, label: "" }'}</C> แล้วรอ ได้แฟ้มสุดท้าย ไม่เห็นทีละสถานี; Part 18
            สตรีม agent ได้ แต่กราฟนั้น LangChain ประกอบให้
          </>
        }
        visual={<StreamDesk step="invoke" />}
      />

      {/* ---------------- Topic 1: graph.stream + updates ---------------- */}
      <Topic
        id="47-003"
        section={STREAM}
        topic="stream"
        title={<>graph.stream(): เปิดสายของกราฟ</>}
        body={<>เห็นทีละก้าว ไม่ต้องรอจบ</>}
        visual={<StreamDesk step="updates" />}
      />
      <Explain
        id="47-004"
        section={STREAM}
        phase="know"
        title={<>invoke รอจบ stream ส่งมาทีละก้าว</>}
        body={
          <>
            งานเดียวกัน เปลี่ยนแค่เมธอด: สถานีไหนจบ มันส่งก้อนออกมาทันที — ไม่ระบุชื่อโหมด = <C>updates</C>
          </>
        }
        visual={<StreamDesk step="updates" highlight="note" />}
      />
      <Example
        id="47-005"
        section={STREAM}
        phase="know"
        title={<>โปรแกรมเล็กที่สุด: 2 สถานี 2 ก้อน</>}
        body={<>ลูปเดียว อ่านทีละก้อนแล้วพิมพ์ — ผลจริงด้านล่างคือ 2 ก้อนจาก 2 สถานี</>}
        snippet="updatesRun"
        lines={[[26, 32]]}
      />
      <Explain
        id="47-006"
        section={STREAM}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการเปิดสาย</>}
        body={<>อาร์กิวเมนต์ของ stream, สอง await ในบรรทัดเดียว, และรูปของก้อน</>}
        visual={<StreamFlow steps={['1 อาร์กิวเมนต์', '2 await + for await', '3 รูปของก้อน']} />}
      />
      <Anatomy
        id="47-007"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 1: stream รับอะไรบ้าง</>}
        body={<>ของเข้าแฟ้มเหมือน invoke และอ็อบเจกต์บอกว่าจะดูแบบไหน</>}
        pieces={[
          { text: 'graph.stream(' },
          { text: '{ count: 0, label: "" }', n: 1 },
          { text: ', ' },
          { text: '{ streamMode: "updates" }', n: 2 },
          { text: ')' },
        ]}
        items={[<>ของที่ใส่เข้าแฟ้ม (เหมือน <C>invoke</C>)</>, <>เลือกโหมดที่จะดู (ไม่ระบุ = <C>updates</C>)</>]}
      />
      <Explain
        id="47-008"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 2: await เปิดสาย for await ดึงทีละก้อน</>}
        body={<><C>stream()</C> คืน Promise ต้อง <C>await</C> ก่อนแล้ว <C>for await</C> ดึง — เหมือน <C>llm.stream</C> ของ Part 13</>}
        visual={<StreamDesk step="updates" highlight="loop" />}
      />
      <Explain
        id="47-009"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 3: ก้อนหนึ่งมีชื่อสถานีเป็นกุญแจ</>}
        body={
          <>
            <C>{'{ increment: { count: 1 } }'}</C> = ชื่อสถานี → สิ่งที่สถานีคืน รูปเดียวกับ Part 18;
            อ่านต้องผ่านชื่อสถานีก่อน
          </>
        }
        visual={<StreamDesk step="updates" highlight="key" />}
      />
      <Explain
        id="47-010"
        section={STREAM}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดตอนอ่านก้อน</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="47-011"
        section={STREAM}
        phase="watchout"
        title={<>อ่านก้อนเป็น state: chunk.count ว่าง</>}
        symptom={<>ลูปวิ่งครบ แต่ <C>chunk.count</C> เป็น undefined</>}
        cause={<>ของอยู่ใต้ชื่อสถานี ไม่ได้อยู่บนก้อน</>}
        fix={<>ไล่ <C>Object.entries(chunk)</C></>}
        blocks={[outputs.shapeChunks]}
        visual={<StreamDesk step="updates" highlight="danger" />}
      />

      {/* ---------------- Topic 2: values ---------------- */}
      <Topic
        id="47-012"
        section={VALUES}
        topic="values"
        title={<>values: แฟ้มทั้งใบทุกก้าว</>}
        body={<>ทุกก้าวที่แฟ้มเปลี่ยน ได้ของครบทุกช่อง</>}
        visual={<StreamDesk step="values" />}
      />
      <Explain
        id="47-013"
        section={VALUES}
        phase="know"
        title={<>ก้อนของ values คือแฟ้มทั้งใบ</>}
        body={
          <>
            ไม่ใช่ใบของสถานีเดียว: ได้ทุกช่อง — <C>chunk.count</C> ใช้ได้เลย และไม่มีชื่อสถานีอยู่ในก้อน
          </>
        }
        visual={<StreamDesk step="values" highlight="file" />}
      />
      <Example
        id="47-014"
        section={VALUES}
        phase="know"
        title={<>เปลี่ยนค่าเดียวในออปชันที่สอง</>}
        body={<><C>streamMode: &quot;values&quot;</C> — ผลจริง 3 ก้อนจาก 2 สถานี</>}
        snippet="valuesRun"
        lines={[[34, 40]]}
      />
      <Explain
        id="47-015"
        section={VALUES}
        phase="parts"
        title={<>ต่อไป: 2 เรื่องที่ values ทำไม่เหมือน updates</>}
        body={<>ก้อนที่มาก่อนสถานีแรก กับก้าวที่ไม่เปลี่ยนอะไร</>}
        visual={<StreamFlow steps={['1 ก้อนแรกคือ input', '2 ก้าวที่ไม่เปลี่ยน']} />}
      />
      <Explain
        id="47-016"
        section={VALUES}
        phase="parts"
        title={<>ชิ้นที่ 1: ก้อนแรกคือของที่เราส่งเข้าไป</>}
        body={<>state ตอนยื่นเข้าครัวยังไม่มีใครแตะ จึงมี count 0 — 2 สถานีจึงได้ 3 ก้อน</>}
        visual={<StreamDesk step="values" highlight="input" />}
      />
      <Explain
        id="47-017"
        section={VALUES}
        phase="parts"
        title={<>ชิ้นที่ 2: ก้าวที่ไม่เปลี่ยนอะไร ไม่มีก้อน</>}
        body={
          <>
            ในกราฟตัวอย่าง สถานี <C>log</C> คืน <C>{'{}'}</C> จึงไม่มีก้อนใหม่ใน values — แต่ updates ยังมี{' '}
            <C>{'{ log: {} }'}</C> ของก้าวนั้น
          </>
        }
        visual={<StreamDesk step="values" highlight="missing" />}
      />
      <Output
        id="47-018"
        section={VALUES}
        phase="example"
        title={<>ตัวอย่าง: ดูสองโหมดพร้อมกัน</>}
        body={<>ส่ง array เข้า <C>streamMode</C> → ลูปได้ <C>[mode, chunk]</C>; log มีแต่ฝั่ง updates</>}
        snippet="twoModes"
        notice={PROBE}
      />

      {/* ---------------- Topic 3: messages ---------------- */}
      <Topic
        id="47-019"
        section={MESSAGES}
        topic="messages"
        title={<>messages: คำของโมเดลทีละคำ</>}
        body={<>ฟังครัวพูดขณะทำ</>}
        visual={<StreamDesk step="messages" />}
      />
      <Explain
        id="47-020"
        section={MESSAGES}
        phase="know"
        title={<>ได้ยินครัวพูด ไม่ใช่ดูสถานี</>}
        body={<>ทุกครั้งที่โมเดลพิมพ์ มีก้อนออกมาทันที พร้อม <C>metadata</C> ที่บอกว่ามาจากสถานีไหน — แม้สถานีจะเรียก <C>invoke</C></>}
        visual={<StreamDesk step="messages" highlight="words" />}
      />
      <Code
        id="47-021"
        section={MESSAGES}
        phase="know"
        title={<>สถานีที่เรียก invoke เฉย ๆ ก็ยังสตรีม</>}
        body={<>ในโค้ดไม่มี <C>llm.stream</C> เลย มีแต่ <C>await llm.invoke</C> — LangGraph ดักคำของโมเดลให้เอง</>}
        snippet="messagesNode"
        lines={[[23, 26], [31, 36]]}
      />
      <Explain
        id="47-022"
        section={MESSAGES}
        phase="parts"
        title={<>เหมือน Part 18: คู่ [chunk, metadata]</>}
        body={
          <>
            <C>metadata.langgraph_node</C> บอกว่ามาจากสถานีไหน และก้อนที่ <C>text</C> ว่างต้องข้าม — กฎชุดเดิม
            ใช้กับกราฟของเราเอง
          </>
        }
        visual={<StreamDesk step="messages" highlight="recall" />}
      />
      <Example
        id="47-023"
        section={MESSAGES}
        phase="example"
        title={<>ผลจริง: เรื่องตลกขึ้นทีละคำ</>}
        body={<>ลูปกรองก้อนที่ <C>text</C> ว่าง (ตอนโมเดลคิดในใจ) แล้วพิมพ์เฉพาะของสถานี <C>chat</C></>}
        snippet="jokeRun"
        lines={[[38, 42]]}
      />
      <Error
        id="47-024"
        section={MESSAGES}
        phase="watchout"
        title={<>messages กับกราฟที่ไม่มีโมเดล: เงียบ</>}
        symptom={<>ลูปวิ่งจบ ไม่มีอะไรพิมพ์ออกมา</>}
        cause={<><C>messages</C> เห็นแค่คำของโมเดล</>}
        fix={<>ดูสถานีด้วย <C>updates</C>/<C>values</C></>}
        blocks={[outputs.noModel]}
        visual={<StreamDesk step="messages" highlight="silent" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="47-025"
        section="Closing"
        title={<>updates หรือ values</>}
        left={<><B>updates</B>: ใบของสถานี มีชื่อสถานี</>}
        right={<><B>values</B>: แฟ้มทั้งใบ ไม่มีชื่อสถานี</>}
        takeaway={<>ใครทำอะไร → updates, ของครบ → values; <C>messages</C> = คำของโมเดล</>}
        visual={<StreamDesk step="both" />}
      />
      <Summary
        id="47-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>graph.stream</C> + <C>for await</C></>,
          <><C>updates</C> = ใบของสถานี</>,
          <><C>values</C> = แฟ้มทั้งใบ (ก้อนแรก input)</>,
          <><C>messages</C> = คำของโมเดล</>,
          <>ต่อไป Part 48: custom stream</>,
        ]}
      />
      <Sources
        id="47-027"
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
