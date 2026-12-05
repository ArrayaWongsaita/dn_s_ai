import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ContextDesk, Stack } from '../visuals/part-22';
import { listings, meta, outputs, topics } from './part-22.data';

const T1 = 'context: การ์ดของรอบนี้';
const T2 = 'ส่งและอ่าน context';
const T3 = 'context ไม่ใช่ memory';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part22() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="22-001"
        section="Opening"
        title={<>ให้ agent รู้ว่ากำลังรับใช้ใคร</>}
        body={<>จบ Part นี้ คุณส่งข้อมูลของแต่ละครั้งให้ agent และให้ tool อ่านได้ โดยไม่ปนกับบทสนทนาหรือความจำของ thread</>}
      />
      <Explain
        id="22-002"
        section="Opening"
        title={<>ที่ผ่านมา: ลิ้นชักจำบทสนทนา</>}
        body={<>Part 19: checkpointer + thread_id เก็บ messages ของแต่ละโต๊ะ — Part 21 ย้ายลิ้นชักไป Postgres (ตู้หลังร้าน)</>}
        visual={<ContextDesk step="memory" />}
      />
      <Explain
        id="22-003"
        section="Opening"
        title={<>แต่ลิ้นชักไม่รู้ว่าลูกค้าคนนี้เป็นใคร</>}
        body={<>userId กับ plan ไม่ใช่บทสนทนา; ลิ้นชักจึงไม่มี; ต้องส่งเข้าไปพร้อมการเรียกแต่ละครั้ง</>}
        visual={<ContextDesk step="memory-missing" />}
      />

      {/* ---------------- Topic 1: the run card ---------------- */}
      <Topic
        id="22-004"
        section={T1}
        topic="context"
        title={<>context: การ์ดของรอบนี้</>}
        body={<>ข้อมูลของครั้งนั้น ที่ไม่ปนกับบทสนทนา</>}
        visual={<ContextDesk step="split" />}
      />
      <Explain
        id="22-005"
        section={T1}
        phase="know"
        title={<>agent ตัวเดียว รับใช้หลายคน</>}
        body={<>ลูกค้า A เป็น pro, B เป็น free; ถ้าฝัง plan ใน systemPrompt ต้องสร้าง agent ใหม่ทุกคน; ถ้าใส่ใน messages ประวัติปน</>}
        visual={<ContextDesk step="customers" />}
      />
      <Explain
        id="22-006"
        section={T1}
        phase="know"
        title={<>context อยู่ฝั่งโค้ด ไม่ได้ไปครัว</>}
        body={<>tool อ่านการ์ดได้; โมเดลเห็นแค่ messages — context ไม่ได้ไปกับ messages โดยตรง</>}
        visual={<ContextDesk step="pocket" />}
      />

      {/* ---------------- Topic 2: send and read ---------------- */}
      <Topic
        id="22-007"
        section={T2}
        topic="use"
        title={<>ส่งและอ่าน context</>}
        body={<>ประกาศรูป ส่งค่า แล้วให้ tool อ่าน</>}
        visual={<ContextDesk step="path" />}
      />
      <Explain
        id="22-008"
        section={T2}
        phase="know"
        title={<>สามขั้น: ประกาศ → ส่ง → อ่าน</>}
        body={<>ประกาศรูปการ์ด → ส่งค่าของรอบนั้น → tool อ่านการ์ด</>}
        visual={<ContextDesk step="steps" />}
      />
      <Explain
        id="22-009"
        section={T2}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการส่ง context</>}
        body={<>รูปการ์ด, ค่าที่ส่ง, ช่องที่ tool อ่าน, และ type ที่ได้จาก schema</>}
        visual={<Stack steps={['1 contextSchema', '2 context', '3 runtime.context', '4 ToolRuntime']} />}
      />
      <Code
        id="22-010"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 1: contextSchema บอกรูปการ์ด</>}
        body={<>z.object: userId เป็นข้อความ, plan เป็น free/pro; ประกาศใน createAgent ใช้ตรวจตอน invoke และให้ type</>}
        snippet="lesson"
        lines={[[16, 19]]}
        highlight={[[18, 18]]}
      />
      <Anatomy
        id="22-011"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 2: context เป็นอาร์กิวเมนต์ที่สอง</>}
        body={<>ไม่ใช่ใน messages</>}
        pieces={[
          { text: '  { ', n: 1 },
          { text: 'context', n: 2 },
          { text: ': ' },
          { text: '{ userId: "u-123",', n: 3 },
          { text: ' plan: "pro" }', n: 4 },
          { text: ' },', n: 5 },
        ]}
        items={[
          <>อาร์กิวเมนต์ที่สองของ invoke</>,
          <>คีย์ชื่อ context</>,
          <>userId ของรอบนี้</>,
          <>plan ของรอบนี้</>,
          <>ปิด object</>,
        ]}
      />
      <Code
        id="22-012"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 3: tool อ่าน runtime.context</>}
        body={<>tool รับ runtime เป็นพารามิเตอร์ที่สอง; runtime.context คือการ์ดของรอบนั้น</>}
        snippet="lesson"
        lines={[[21, 25]]}
        highlight={[[24, 24]]}
      />
      <Code
        id="22-013"
        section={T2}
        phase="parts"
        title={<>ชิ้นที่ 4: ToolRuntime ทำให้ context มี type</>}
        body={<>ToolRuntime มี type สองตัว: state กับ context; ใส่ typeof contextSchema เป็นตัวที่สอง</>}
        snippet="lesson"
        lines={[[21, 24]]}
        highlight={[[22, 22]]}
      />
      <Example
        id="22-014"
        section={T2}
        phase="example"
        title={<>ผลจริง: เรียกด้วย u-123/pro ได้ข้อมูลนี้</>}
        body={<>tool คืน userId/plan ที่อ่านจาก context; โมเดลเรียบเรียงเป็นคำตอบ</>}
        snippet="lesson"
        lines={[[43, 48]]}
        highlight={[[45, 45]]}
      />
      <Explain
        id="22-015"
        section={T2}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ context ไม่ถึง tool</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="22-016"
        section={T2}
        phase="watchout"
        title={<>ลืมส่ง context ตอน invoke</>}
        symptom={<>error: expected string, received undefined</>}
        cause={<>ไม่ได้ส่ง context → contextSchema ตรวจไม่ผ่าน</>}
        fix={<>ส่ง <C>{'{ context }'}</C> ตอน invoke</>}
        visual={<ContextDesk step="noctx" />}
      />
      <Output
        id="22-017"
        section={T2}
        phase="watchout"
        title={<>ของจริง: error ก่อนถึงโมเดล</>}
        body={<>contextSchema โยน error สองตัว: userId ขาด และ plan ไม่ถูกต้อง</>}
        notice={<>ผลจริง probe F — ตัด error ตัวที่สองด้วย …</>}
        snippet="probeF"
      />
      <Error
        id="22-018"
        section={T2}
        phase="watchout"
        title={<>ไม่มี contextSchema: ค่าผิดผ่านเงียบ</>}
        symptom={<>plan gold ผ่านถึง tool</>}
        cause={<>ยังรันได้ แต่ไม่มีใครตรวจ</>}
        fix={<>ประกาศ contextSchema</>}
        visual={<ContextDesk step="unchecked" />}
      />
      <Output
        id="22-019"
        section={T2}
        phase="watchout"
        title={<>ของจริง: gold ถึง tool ทั้งที่ผิด</>}
        body={<>tool คืน plan gold แล้วโมเดลรายงาน gold ตาม</>}
        snippet="probeA2"
      />

      {/* ---------------- Topic 3: not memory ---------------- */}
      <Topic
        id="22-020"
        section={T3}
        topic="notmemory"
        title={<>context ไม่ใช่ memory</>}
        body={<>การ์ดไม่ได้อยู่ในลิ้นชัก</>}
        visual={<ContextDesk step="drawer" />}
      />
      <Explain
        id="22-021"
        section={T3}
        phase="know"
        title={<>checkpointer เก็บ state ไม่เก็บ context</>}
        body={<>state/messages อยู่ต่อ thread; context อยู่แค่รอบที่ส่ง — ครั้งถัดไปต้องส่งใหม่</>}
        visual={<ContextDesk step="reload" />}
      />
      <Explain
        id="22-022"
        section={T3}
        phase="know"
        title={<>โมเดลไม่เห็นการ์ด</>}
        body={<>ส่ง plan pro ไปกับการเรียก แต่ไม่มี tool คืนค่า; ถามว่าใช้แพ็กเกจอะไร โมเดลตอบว่าไม่มีข้อมูลบัญชี</>}
        visual={<ContextDesk step="kitchen" />}
      />
      <Example
        id="22-023"
        section={T3}
        phase="example"
        title={<>agent ตัวเดียว สองรอบ สองการ์ด</>}
        body={<>รอบแรก u-123/pro, รอบสอง u-999/free; tool อ่านการ์ดของรอบนั้น คำตอบจึงต่างกัน</>}
        notice={<>ผลจริง probe E — ไม่มี checkpointer; ตัดด้วย …</>}
        snippet="probeE"
      />
      <Explain
        id="22-024"
        section={T3}
        phase="watchout"
        title={<>ต่อไป: 2 ครั้งที่เข้าใจผิด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="22-025"
        section={T3}
        phase="watchout"
        title={<>นึกว่า checkpointer จำ context ให้</>}
        symptom={<>invoke ครั้งที่สองไม่ส่ง context → error</>}
        cause={<>checkpointer เก็บ state ไม่ใช่ context</>}
        fix={<>ส่ง context ทุกครั้ง</>}
        visual={<ContextDesk step="memoryloss" />}
      />
      <Output
        id="22-026"
        section={T3}
        phase="watchout"
        title={<>ของจริง: thread เดิม รอบสองพัง</>}
        body={<>รอบแรกผ่าน; รอบสองใน thread เดิมไม่มีการ์ด จึง throw error</>}
        notice={<>ผลจริง probe B — ตัดข้อความยาวด้วย …</>}
        snippet="probeB"
      />
      <Error
        id="22-027"
        section={T3}
        phase="watchout"
        title={<>นึกว่าส่ง context แล้วโมเดลรู้</>}
        symptom={<>ถาม plan แล้วโมเดลตอบว่าไม่เห็นข้อมูล</>}
        cause={<>context ไม่ได้ไปกับ messages</>}
        fix={<>ให้ tool คืนค่า; context ไม่ไปเอง</>}
        visual={<ContextDesk step="kitchenwrong" />}
      />
      <Output
        id="22-028"
        section={T3}
        phase="watchout"
        title={<>ของจริง: โมเดลตอบว่าไม่เห็นแพ็กเกจ</>}
        body={<>ส่ง plan pro ไปแล้ว แต่ไม่มี tool คืนค่า โมเดลจึงตอบว่าไม่มีข้อมูลบัญชี</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="22-029"
        section="Closing"
        title={<>ร้านจริงกับโค้ดต่างกันตรงไหน</>}
        body={<>การ์ดอยู่ในกระเป๋าพนักงาน ครัวมองไม่เห็น; ร้านจริงพนักงานจำลูกค้าได้ แต่โค้ดต้องยื่นการ์ดใหม่ทุกครั้ง</>}
        visual={<ContextDesk step="limit" />}
      />
      <Summary
        id="22-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ <C>contextSchema</C> + ส่ง <C>context</C></>,
          <>tool อ่าน <C>runtime.context</C></>,
          <>context object ไม่ถูกเก็บใน checkpoint</>,
          <>ต่อไป Part 23: สรุปประวัติ</>,
        ]}
      />
      <Sources
        id="22-031"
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
