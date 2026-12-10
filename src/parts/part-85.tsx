import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Bag, Board, Checklist, Tables } from '../visuals/part-85';
import { listings, meta, outputs, topics } from './part-85.data';

const FILES = 'ไฟล์เสมือน';
const THREAD = 'ไฟล์อยู่กับโต๊ะ';
const PLAN = 'วางแผนงาน';

export default function Part85() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="85-001"
        section="Opening"
        title={<>Deep Agent จดโน้ตและวางแผน</>}
        body={<>จบ Part นี้ agent เขียน/อ่านไฟล์เสมือนได้ รู้ว่าไฟล์อยู่กับโต๊ะไหน และจดแผนงานหลายขั้นด้วยตัวเอง</>}
      />
      <Explain
        id="85-002"
        section="Opening"
        title={<>Part 84 ให้กระดานจดมา แต่ยังไม่รู้ว่ามันเก็บที่ไหน</>}
        body={<>Part นี้เปิดดู: ไฟล์อยู่ในแฟ้มไหน อยู่กับโต๊ะไหน แล้วเปิดช่องวางแผนที่ยังปิดอยู่</>}
        visual={<Bag />}
      />

      {/* ---------------- Topic 1: virtual files ---------------- */}
      <Topic
        id="85-003"
        section={FILES}
        topic="files"
        title={<>ไฟล์เสมือน: กระดานจดของ agent</>}
        body={<>เขียนแล้วอ่านได้ แต่ไม่ได้อยู่บนดิสก์</>}
        visual={<Board step="base" />}
      />
      <Explain
        id="85-004"
        section={FILES}
        phase="know"
        title={<>ทำไม agent ต้องมีที่เก็บข้อความ</>}
        body={<><C>write_file</C> เขียนข้อความลงไป แล้ว <C>read_file</C> หยิบกลับมา — ระหว่างสองครั้งนั้น ข้อความพักที่ช่อง <C>files</C></>}
        visual={<Flow steps={['write_file', 'files', 'read_file']} highlight={1} />}
      />
      <Explain
        id="85-005"
        section={FILES}
        phase="know"
        title={<>ไฟล์อยู่ในแฟ้มออเดอร์ ไม่ใช่ดิสก์</>}
        body={<><C>write_file</C> เก็บ path → content ไว้ใน state ด้วย <C>StateBackend</C>; <C>fs.existsSync</C> เป็น false</>}
        visual={<Board step="disk" />}
      />
      <Explain
        id="85-006"
        section={FILES}
        phase="know"
        title={<>path คือชื่อไฟล์ ใช้หยิบกลับมา</>}
        body={<>ช่อง <C>files</C> เก็บ path เป็นคีย์: <C>/notes.md</C> กับ <C>notes.md</C> เป็นคนละไฟล์; ค่าคือ content กับ mimeType (ชนิดไฟล์)</>}
        visual={<Board step="map" />}
      />
      <Explain
        id="85-007"
        section={FILES}
        phase="parts"
        title={<>write_file: เขียนใหม่หรือทับไฟล์เดิม</>}
        body={<>รับ <C>file_path</C> กับ <C>content</C>; เขียน path เดิมซ้ำ = ทับของเก่า; คืนข้อความ <C>Successfully wrote to '…'</C></>}
        visual={<Board step="write" />}
      />
      <Explain
        id="85-008"
        section={FILES}
        phase="parts"
        title={<>read_file: อ่านไฟล์ทีละช่วง</>}
        body={<>รับ <C>file_path</C>, <C>offset</C>, <C>limit</C>; คำตอบขึ้นต้นด้วย <C>@@ lines 1-1 of 1 @@</C> แล้วตามด้วยเนื้อหา</>}
        visual={<Board step="read" />}
      />
      <Explain
        id="85-009"
        section={FILES}
        phase="parts"
        title={<>บัตรที่เหลือมาในกระเป๋าแล้ว</>}
        body={<>นอกจาก <C>write_file</C> กับ <C>read_file</C> ยังมี <C>ls</C>, <C>glob</C>, <C>grep</C>, <C>edit_file</C>, <C>delete</C> — <C>tools: []</C> ไม่ปิดบัตรเหล่านี้</>}
        visual={<Board step="cards" />}
      />
      <Code
        id="85-010"
        section={FILES}
        phase="example"
        title={<>สร้าง agent ด้วย createDeepAgent</>}
        body={<>ส่วนที่ตัดมาจาก lesson: สามช่องเดิม <C>model</C>, <C>tools: []</C>, <C>systemPrompt</C></>}
        snippet="lesson"
        lines={[[19, 27], [29, 29]]}
      />
      <Code
        id="85-011"
        section={FILES}
        phase="example"
        title={<>ยื่นใบสั่ง แล้ว agent วนเรียก tool เอง</>}
        body={<>ส่ง <C>HumanMessage</C> หนึ่งใบ; agent เขียน <C>/notes.md</C> แล้วอ่านกลับ ก่อนตอบ — เราไม่ต้องเรียก tool เอง</>}
        snippet="lesson"
        lines={[[31, 37]]}
      />
      <Output
        id="85-012"
        section={FILES}
        phase="example"
        title={<>ผลจริง: 6 ใบ กับ tool call สองใบ</>}
        body={<>human → ai ขอ <C>write_file</C> → tool → ai ขอ <C>read_file</C> → tool → ai ตอบ</>}
        snippet="lessonRun"
      />
      <Error
        id="85-013"
        section={FILES}
        phase="watchout"
        title={<>คิดว่า write_file เขียนลงดิสก์</>}
        symptom={<><C>fs.existsSync(...)</C> เป็น false</>}
        cause={<>เก็บใน state ไม่ได้แตะดิสก์</>}
        fix={<>อ่านผ่าน read_file; อยากได้ไฟล์จริงใช้ FilesystemBackend</>}
        blocks={[outputs.diskRun]}
        visual={<Board step="disk" />}
      />
      <Error
        id="85-014"
        section={FILES}
        phase="watchout"
        title={<>path ไม่ตรง: notes.md กับ /notes.md</>}
        symptom={<>File <C>'/notes.md'</C> not found</>}
        cause={<>path เป็นคีย์ตรงตัว คนละสะกด = คนละไฟล์</>}
        fix={<>ใช้ path เดียวกันทั้งเขียนและอ่าน</>}
        blocks={[outputs.pathMismatch]}
        visual={<Board step="keyError" />}
      />

      {/* ---------------- Topic 2: files live with the table ---------------- */}
      <Topic
        id="85-015"
        section={THREAD}
        topic="thread"
        title={<>ไฟล์อยู่กับโต๊ะ</>}
        body={<>โต๊ะไหน แฟ้มนั้น</>}
        visual={<Tables step="thread" />}
      />
      <Explain
        id="85-016"
        section={THREAD}
        phase="know"
        title={<>ไฟล์ผูกกับโต๊ะ ไม่ใช่ตัว agent</>}
        body={<>ไฟล์อยู่ในแฟ้มออเดอร์ของ thread; invoke รอบใหม่ที่ไม่ได้โหลด thread เดิมจะเริ่มจากแฟ้มว่าง</>}
        visual={<Tables step="thread" highlight="file" />}
      />
      <Explain
        id="85-017"
        section={THREAD}
        phase="know"
        title={<>ไฟล์กลับมาเพราะลิ้นชักกับเลขโต๊ะ</>}
        body={<><C>checkpointer</C> เก็บแฟ้มออเดอร์ของแต่ละ thread; <C>thread_id</C> บอกว่าจะเปิดช่องไหน — ขาดอย่างใดอย่างหนึ่ง ไฟล์ไม่กลับมา</>}
        visual={<Tables step="both" />}
      />
      <Explain
        id="85-018"
        section={THREAD}
        phase="parts"
        title={<>ลิ้นชักคือ checkpointer</>}
        body={<>ส่ง <C>checkpointer</C> ใน <C>createDeepAgent</C>; <C>MemorySaver</C> เก็บใน RAM ปิดโปรเซสหาย — ของจริงใช้ Postgres (Part 21)</>}
        visual={<Tables step="save" />}
      />
      <Explain
        id="85-019"
        section={THREAD}
        phase="parts"
        title={<>เลขโต๊ะคือ thread_id</>}
        body={<>ส่งใน <C>configurable.thread_id</C>; เลขเดิม = โต๊ะเดิม แฟ้มเดิม; เลขใหม่ = โต๊ะใหม่ แฟ้มว่าง</>}
        visual={<Tables step="id" />}
      />
      <Output
        id="85-020"
        section={THREAD}
        phase="example"
        title={<>ผลจริง: invoke ที่สองอ่าน /memo.md ได้</>}
        body={<>invoke แรกเขียน ซื้อนม ลง <C>/memo.md</C>; รอบสองโต๊ะเดิม <C>read_file</C> เจอ 1 บรรทัด</>}
        snippet="threadOk"
      />
      <Error
        id="85-021"
        section={THREAD}
        phase="watchout"
        title={<>ลืมลิ้นชัก: รอบสองหาไฟล์ไม่เจอ</>}
        symptom={<>File not found และ <C>ls /</C> ว่าง</>}
        cause={<>ไม่มี checkpointer จึงไม่มีแฟ้มให้โหลด</>}
        fix={<>ใส่ MemorySaver + thread_id เดิม</>}
        blocks={[outputs.threadFail]}
        visual={<Tables step="noDrawer" />}
      />

      {/* ---------------- Topic 3: planning ---------------- */}
      <Topic
        id="85-022"
        section={PLAN}
        topic="plan"
        title={<>วางแผนงานหลายขั้น</>}
        body={<>ใบเช็กลิสต์ที่ agent เขียนเอง</>}
        visual={<Checklist step="base" />}
      />
      <Explain
        id="85-023"
        section={PLAN}
        phase="know"
        title={<>งานหลายขั้น: จดแผนก่อนลงมือ</>}
        body={<>งานหลายขั้นต้องจำว่าถึงขั้นไหน; <C>write_todos</C> ให้มันเขียนรายการพร้อมสถานะ รอ/ทำ/เสร็จ แล้วขีดทีละข้อ</>}
        visual={<Checklist step="home" />}
      />
      <Explain
        id="85-024"
        section={PLAN}
        phase="know"
        title={<>planning คือใบเช็กลิสต์ที่ต้องเปิดเอง</>}
        body={<>เวอร์ชัน 1.17.1 ไม่มี <C>write_todos</C> มาให้; ใส่ <C>todoListMiddleware()</C> ใน <C>middleware</C> แล้วบัตรนี้จะโผล่</>}
        visual={<Checklist step="gate" />}
      />
      <Code
        id="85-025"
        section={PLAN}
        phase="know"
        title={<>เปิด planning ด้วยบรรทัดเดียว</>}
        body={<>import <C>todoListMiddleware</C> จาก <C>langchain</C> แล้วใส่ใน <C>middleware</C> ของ <C>createDeepAgent</C></>}
        snippet="lesson"
        lines={[[28, 28]]}
      />
      <Explain
        id="85-026"
        section={PLAN}
        phase="parts"
        title={<>write_todos รับรายการงานพร้อมสถานะ</>}
        body={<>args เป็น <C>todos: [{'{ content, status }'}]</C>; status = <C>pending</C>, <C>in_progress</C>, <C>completed</C>; เรียกซ้ำได้หลายครั้ง</>}
        visual={<Checklist step="args" />}
      />
      <Explain
        id="85-027"
        section={PLAN}
        phase="parts"
        title={<>แผนอยู่ในช่อง todos ของแฟ้มออเดอร์</>}
        body={<>อ่านที่ <C>result.todos</C>; โมเดลขีดสถานะเองระหว่างทำงาน</>}
        visual={<Checklist step="state" />}
      />
      <Explain
        id="85-028"
        section={PLAN}
        phase="parts"
        title={<>write_todos ไม่ใช่คำตอบ</>}
        body={<>tool แค่จดแผน; คำตอบที่ผู้ใช้ได้อยู่ที่ <C>result.messages.at(-1)?.text</C></>}
        visual={<Checklist step="answer" />}
      />
      <Output
        id="85-029"
        section={PLAN}
        phase="example"
        title={<>ผลจริง: ก่อนกับหลังใส่ middleware</>}
        body={<>ไม่ใส่: <C>todos undefined</C> · ใส่: <C>write_todos</C> ถูกเรียกและ todos เสร็จครบ 3 ข้อ</>}
        snippet="planRun"
      />
      <Error
        id="85-030"
        section={PLAN}
        phase="watchout"
        title={<>ไม่ใส่ middleware: ไม่มี write_todos</>}
        symptom={<>todos undefined · tools ที่ถูกเรียก ไม่มี write_todos</>}
        cause={<>planning ไม่ได้เปิด</>}
        fix={<>ใส่ todoListMiddleware() ใน middleware</>}
        blocks={[outputs.planNone]}
        visual={<Checklist step="noGate" />}
      />
      <Error
        id="85-031"
        section={PLAN}
        phase="watchout"
        title={<>todos: [] ไม่ได้แปลว่า middleware พัง</>}
        symptom={<><C>todos: []</C> ทั้งที่ใส่ middleware แล้ว</>}
        cause={<>งานสั้น 1–2 ขั้น โมเดลข้ามการจด</>}
        fix={<>ลองงาน 3 ขั้น หรือดู tool calls ว่ามี write_todos</>}
        blocks={[outputs.todosEmpty]}
        visual={<Checklist step="skip" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="85-032"
        section="Closing"
        title={<>กระดานจดกับใบเช็กลิสต์ คนละสวิตช์</>}
        left={<><B>กระดานจด</B>: มาแล้ว ใช้ได้เลย</>}
        right={<><B>ใบเช็กลิสต์</B>: ต้องเปิดเอง</>}
        takeaway={<>งานหลายขั้นเปิด planning; งานสั้นใช้กระดานจดพอ</>}
      />
      <Summary
        id="85-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>บอกได้ว่าไฟล์อยู่ที่ไหน</>,
          <>พาไฟล์ข้าม invoke ด้วย thread เดิม</>,
          <>เปิด planning และอ่าน todos</>,
          <>แยกกระดานจดกับใบเช็กลิสต์</>,
        ]}
        visual={<Bag open focus="plan" />}
      />
      <Sources
        id="85-034"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/deepagents/overview">LangChain docs: Deep Agents overview — virtual filesystem, task planning (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/deepagents/backends">LangChain docs: Deep Agents backends — StateBackend is thread-scoped (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in">LangChain docs: Prebuilt middleware — To-do list, write_todos (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/checkpointers">LangGraph docs: Checkpointers — threads and MemorySaver (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
