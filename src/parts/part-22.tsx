import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { CallCard, DrawerScene, NextRun, TwoCustomers } from '../visuals/part-22';
import { listings, meta, outputs, topics } from './part-22.data';

const T1 = 'context: การ์ดของรอบนี้';
const T2 = 'ส่งและอ่าน context';
const T3 = 'context ไม่ใช่ memory';

export default function Part22() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="22-001"
        section="Opening"
        title={<>ให้ agent รู้ว่ากำลังรับใช้ใคร</>}
        body={<>จบ Part นี้ คุณส่งข้อมูลของแต่ละครั้งให้ agent แล้วให้ tool อ่านได้ โดยไม่ปนกับบทสนทนา</>}
      />
      <Explain
        id="22-002"
        section="Opening"
        title={<>ที่ผ่านมา: ลิ้นชักจำบทสนทนา</>}
        body={<>checkpointer เก็บ messages ของแต่ละ thread ไว้ในลิ้นชัก (Part 19) — Part 21 ย้ายลิ้นชักไป Postgres</>}
        visual={<DrawerScene step="memory" />}
      />
      <Explain
        id="22-003"
        section="Opening"
        title={<>แต่ลิ้นชักไม่รู้ว่าลูกค้าคนนี้เป็นใคร</>}
        body={<>userId กับ plan ไม่ใช่บทสนทนา ลิ้นชักจึงไม่มี — ต้องส่งสองอย่างนี้เข้าไปพร้อมการเรียกแต่ละครั้ง</>}
        visual={<DrawerScene step="who" />}
      />

      {/* ---------------- Topic 1: the card of this run ---------------- */}
      <Topic
        id="22-004"
        section={T1}
        topic="context"
        title={<>context: การ์ดของรอบนี้</>}
        body={<>ข้อมูลของครั้งนั้น ที่ไม่ปนกับบทสนทนา</>}
        visual={<CallCard step="deck" />}
      />
      <Explain
        id="22-005"
        section={T1}
        phase="know"
        title={<>agent ตัวเดียว ดูแลหลายคน</>}
        body={<>plan ของลูกค้าแต่ละคนไม่เหมือนกัน: ฝังใน systemPrompt = agent ใหม่ทุกคน, ใส่ใน messages = ประวัติปน</>}
        visual={<TwoCustomers />}
      />
      <Explain
        id="22-006"
        section={T1}
        phase="know"
        title={<>context ไม่ได้อยู่ใน messages</>}
        body={<>ส่งเป็นพารามิเตอร์ตัวที่สองของ invoke พร้อมการเรียกครั้งนั้น — ไม่ต่อท้ายบทสนทนา</>}
        visual={<CallCard step="send" />}
      />
      <Explain
        id="22-007"
        section={T1}
        phase="know"
        title={<>การ์ดอยู่ฝั่งโค้ด ครัวมองไม่เห็น</>}
        body={<>tool อ่านได้ผ่าน runtime.context; แต่ที่ไปถึงครัวมีแค่ messages</>}
        visual={<CallCard step="read" />}
      />

      {/* ---------------- Topic 2: send and read ---------------- */}
      <Topic
        id="22-008"
        section={T2}
        topic="use"
        title={<>ส่งและอ่าน context</>}
        body={<>ประกาศรูปการ์ด ส่งค่าของรอบนั้น แล้วให้ tool อ่าน</>}
        visual={<CallCard step="declared" />}
      />
      <Code
        id="22-009"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 1: contextSchema บอกรูปการ์ด</>}
        body={<>z.object สองช่อง: userId เป็นข้อความ, plan เป็น free หรือ pro</>}
        snippet="lesson"
        lines={[[16, 19]]}
        highlight={[[18, 18]]}
      />
      <Code
        id="22-010"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 2: ประกาศ schema ตอนสร้าง agent</>}
        body={<>ประกาศครั้งเดียวที่ createAgent — ไม่ได้ส่งไปกับ invoke</>}
        snippet="lesson"
        lines={[[34, 36], [39, 40]]}
        highlight={[[39, 39]]}
      />
      <Anatomy
        id="22-011"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 3: ส่ง context ตอน invoke</>}
        body={<>context เป็นพารามิเตอร์ตัวที่สอง ไม่อยู่ใน messages</>}
        pieces={[
          { text: '  { ' },
          { text: 'context', n: 1 },
          { text: ': { ' },
          { text: 'userId: "u-123",', n: 2 },
          { text: ' plan: "pro"', n: 3 },
          { text: ' } },' },
        ]}
        items={[<>ชื่อช่องในพารามิเตอร์ตัวที่สอง</>, <>userId ของรอบนี้</>, <>plan ของรอบนี้</>]}
      />
      <Code
        id="22-012"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 4: tool อ่าน runtime.context</>}
        body={<>tool รับ runtime เป็นพารามิเตอร์ตัวที่สอง — runtime.context คือการ์ดของรอบนั้น</>}
        snippet="lesson"
        lines={[[21, 25]]}
        highlight={[[24, 24]]}
      />
      <Code
        id="22-013"
        section={T2}
        phase="parts"
        title={<>ToolRuntime ทำให้ context มี type</>}
        body={<>ใส่ typeof schema เป็นพารามิเตอร์ตัวที่สองของ ToolRuntime — runtime.context จึงมี type ตาม schema</>}
        snippet="lesson"
        lines={[[21, 22]]}
        highlight={[[22, 22]]}
      />
      <Example
        id="22-014"
        section={T2}
        phase="example"
        title={<>ผลจริง: เรียกด้วย u-123/pro</>}
        body={<>tool คืน userId กับ plan ที่อ่านจาก context แล้วโมเดลเรียบเรียงเป็นคำตอบ</>}
        snippet="lesson"
        lines={[[43, 46], [48, 48]]}
        highlight={[[45, 45]]}
      />
      <Error
        id="22-015"
        section={T2}
        phase="watchout"
        title={<>ลืมส่ง context ตอน invoke</>}
        symptom={<>error: expected string, received undefined</>}
        cause={<>contextSchema ตรวจไม่ผ่านก่อนถึงโมเดล</>}
        fix={<>ส่ง <C>{'{ context }'}</C> เป็นพารามิเตอร์ตัวที่สอง</>}
        visual={<CallCard step="noctx" />}
      />
      <Output
        id="22-016"
        section={T2}
        phase="watchout"
        title={<>ของจริง: error มาก่อนถึงครัว</>}
        body={<>schema ตรวจก่อนถึงครัว: userId ไม่มีค่า และ plan ที่ให้มาก็ผิด</>}
        notice={<>ผลรันจริง; ตัด error ใบที่สองด้วย …</>}
        snippet="probeF"
      />
      <Error
        id="22-017"
        section={T2}
        phase="watchout"
        title={<>ไม่มี contextSchema: ค่าผิดผ่านเงียบ</>}
        symptom={<>plan gold ถึง tool</>}
        cause={<>ยังรันได้ แต่ไม่มีใครตรวจการ์ด</>}
        fix={<>ประกาศ <C>contextSchema</C> ใน <C>createAgent</C></>}
        blocks={[outputs.probeA2]}
      />

      {/* ---------------- Topic 3: not memory ---------------- */}
      <Topic
        id="22-018"
        section={T3}
        topic="notmemory"
        title={<>context ไม่ใช่ memory</>}
        body={<>การ์ดไม่ได้อยู่ในลิ้นชัก</>}
        visual={<NextRun step="two" />}
      />
      <Explain
        id="22-019"
        section={T3}
        phase="know"
        title={<>checkpointer เก็บ state ไม่เก็บ context</>}
        body={<>messages อยู่ต่อ thread; context อยู่แค่รอบที่ส่ง — ครั้งถัดไปต้องส่งใหม่</>}
        visual={<NextRun step="store" />}
      />
      <Output
        id="22-020"
        section={T3}
        phase="example"
        title={<>agent ตัวเดียว สองรอบ สองการ์ด</>}
        body={<>รอบแรก u-123/pro, รอบสอง u-999/free; tool อ่านการ์ดของรอบนั้น คำตอบจึงต่างกัน</>}
        notice={<>ผลรันจริง ไม่มี checkpointer; ตัดด้วย …</>}
        snippet="probeE"
      />
      <Error
        id="22-021"
        section={T3}
        phase="watchout"
        title={<>นึกว่า checkpointer จำ context ให้</>}
        symptom={<>รอบสองใน thread เดิมไม่ส่ง context → error</>}
        cause={<>ลิ้นชักเก็บ state ไม่ได้เก็บการ์ด</>}
        fix={<>ส่ง context ทุกครั้ง</>}
        visual={<NextRun step="lost" />}
      />
      <Output
        id="22-022"
        section={T3}
        phase="watchout"
        title={<>ของจริง: thread เดิม รอบสองพัง</>}
        body={<>รอบแรกผ่าน; รอบสองไม่มีการ์ด schema จึง throw error</>}
        notice={<>ผลรันจริง; ตัดด้วย …</>}
        snippet="probeB"
      />
      <Error
        id="22-023"
        section={T3}
        phase="watchout"
        title={<>นึกว่าส่ง context แล้วโมเดลรู้</>}
        symptom={<>ถาม plan แล้วโมเดลตอบว่าไม่เห็นข้อมูล</>}
        cause={<>context ไม่ได้ไปกับ messages</>}
        fix={<>ให้ tool คืนค่า — context ไม่ไปถึงครัวเอง</>}
        blocks={[outputs.probeC]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="22-024"
        section="Closing"
        title={<>ร้านจริงกับโค้ดต่างกันตรงไหน</>}
        left={<>พนักงานจำลูกค้าได้เอง ไม่ต้องยื่นการ์ดซ้ำ</>}
        right={<>โค้ดไม่มีใครจำ: ต้องยื่นการ์ดใหม่ทุกครั้ง</>}
        takeaway={<>การ์ดอยู่ในกระเป๋าพนักงาน ครัวมองไม่เห็น</>}
      />
      <Summary
        id="22-025"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ <C>contextSchema</C> และส่ง <C>context</C></>,
          <>tool อ่าน <C>runtime.context</C></>,
          <>context ไม่ถูกเก็บใน checkpoint</>,
          <>ต่อไป Part 23: สรุปประวัติ</>,
        ]}
      />
      <Sources
        id="22-026"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/runtime">LangChain docs: Runtime — context, contextSchema, runtime.context (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools — Context section, per-run context vs thread_id (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents — context passed alongside thread_id (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph docs: Persistence — state and checkpoints per thread (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
