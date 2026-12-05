import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Checklist, Desk, Drawer, Notepad, Stack } from '../visuals/part-85';
import { listings, meta, outputs, topics } from './part-85.data';

const FILES = 'ไฟล์เสมือน: กระดานจดในมือ agent';
const THREAD = 'ไฟล์อยู่กับโต๊ะ';
const PLAN = 'แผนงาน: ใบเช็กลิสต์ของ agent';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part85() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="85-001"
        section="Opening"
        title={<>Deep Agent จดโน้ตและวางแผน</>}
        body={<>จบ Part นี้คุณให้ agent เขียน/อ่านไฟล์และวางแผนงานหลายขั้นได้ พร้อมรู้ว่าไฟล์อยู่ที่ไหน</>}
      />
      <Explain
        id="85-002"
        section="Opening"
        title={<>Part 84 ให้กระเป๋ามาแล้ว แต่ยังไม่มีใบเช็กลิสต์</>}
        body={<>กระเป๋า 3 ช่อง: <B>กระดานจด</B> <B>ผู้ช่วย</B> <B>โน้ตสรุป</B> — planning ยังปิดอยู่ Part นี้เปิดมัน</>}
        visual={<Desk step="bag" />}
      />
      <Explain
        id="85-003"
        section="Opening"
        title={<>Part นี้เปิดช่อง planning</>}
        body={<>เพิ่ม <C>todoListMiddleware</C> ให้ <C>write_todos</C> — ใบเช็กลิสต์; ที่เหลือเปิดดูข้างในกระดานจดกับแฟ้ม</>}
        visual={<Desk step="planning" />}
      />

      {/* ---------------- Topic 1: files ---------------- */}
      <Topic
        id="85-004"
        section={FILES}
        topic="files"
        title={<>ไฟล์เสมือน: กระดานจดในมือ agent</>}
        body={<>เขียนแล้วอ่านได้ แต่ไม่ได้อยู่บนดิสก์</>}
        visual={<Notepad step="base" />}
      />
      <Explain
        id="85-005"
        section={FILES}
        phase="know"
        title={<>ไฟล์อยู่ในช่อง files ของแฟ้มออเดอร์</>}
        body={<>Part 84 เห็น <C>result.files</C> แล้ว — Part นี้เปิดดูข้างใน: ช่อง <C>files</C> เก็บ path → เนื้อหา; <C>fs.existsSync</C> เป็น false</>}
        visual={<Notepad step="state" />}
      />
      <Explain
        id="85-006"
        section={FILES}
        phase="know"
        title={<>เขียนแล้วอ่านต่อในเทิร์นเดียว</>}
        body={<><C>write_file</C> เขียน <C>/notes.md</C> → tool result → <C>read_file</C> อ่านกลับ → tool result; โมเดลเห็นผลทั้งสองใบ</>}
        visual={<Notepad step="trace" />}
      />
      <Explain
        id="85-007"
        section={FILES}
        phase="parts"
        title={<>ต่อไป: 5 ชิ้นของกระดานจด</>}
        body={<>ชื่อ path, เขียน, อ่าน, บัตรที่แถมมา และช่อง <C>files</C> ที่เก็บของจริง</>}
        visual={<Stack steps={['1 path', '2 write_file', '3 read_file', '4 บัตร 4 ใบ', '5 ช่อง files']} />}
      />
      <Explain
        id="85-008"
        section={FILES}
        phase="parts"
        title={<>ชิ้นที่ 1: path คือกุญแจ</>}
        body={<><C>/notes.md</C> กับ <C>notes.md</C> เป็นคนละ key; ใช้ <C>/</C> นำหน้าให้เหมือนกันทุกครั้ง</>}
        visual={<Notepad step="key" />}
      />
      <Explain
        id="85-009"
        section={FILES}
        phase="parts"
        title={<>ชิ้นที่ 2: write_file</>}
        body={<>รับ <C>file_path</C> กับ <C>content</C>; เขียน path เดิมซ้ำ = ทับของเก่า; คืน <C>Successfully wrote to '/notes.md'</C></>}
        visual={<Notepad step="write" />}
      />
      <Explain
        id="85-010"
        section={FILES}
        phase="parts"
        title={<>ชิ้นที่ 3: read_file</>}
        body={<>รับ <C>file_path</C>, <C>offset</C>, <C>limit</C>; คืนหัว <C>@@ lines 1-1 of 1 @@</C> แล้วตามด้วยเนื้อหา</>}
        visual={<Notepad step="read" />}
      />
      <Explain
        id="85-011"
        section={FILES}
        phase="parts"
        title={<>ชิ้นที่ 4: ของในกระเป๋าจาก Part 84</>}
        body={<>กระดานจดเพิ่มอีก 4 ใบ: <C>ls</C>/<C>glob</C>/<C>grep</C>/<C>edit_file</C>; <C>tools: []</C> ไม่ปิดของแถม — Part 84 เห็น 8 ใบ</>}
        visual={<Notepad step="tools" />}
      />
      <Output
        id="85-012"
        section={FILES}
        phase="parts"
        title={<>ชิ้นที่ 5: ช่อง files เก็บอะไร</>}
        body={<>key คือ path; ค่าเป็น <C>content</C> กับ <C>mimeType</C> — ไฟล์ .md ได้ <C>text/markdown</C></>}
        snippet="files"
      />
      <Explain
        id="85-013"
        section={FILES}
        phase="example"
        title={<>ต่อไป: โปรแกรมจริงของ lesson</>}
        body={<>สร้าง agent → ยื่นใบสั่ง → อ่านผลที่พิมพ์ออกมา 3 สไลด์</>}
        visual={<Flow steps={['createDeepAgent', 'invoke', 'output']} />}
      />
      <Code
        id="85-014"
        section={FILES}
        phase="example"
        title={<>สร้าง agent ด้วย createDeepAgent</>}
        body={<>model, <C>tools: []</C>, systemPrompt — แบบ Part 84; บรรทัด middleware คือของใหม่ของ Part นี้</>}
        snippet="lesson"
        lines={[[19, 29]]}
      />
      <Code
        id="85-015"
        section={FILES}
        phase="example"
        title={<>ยื่นใบสั่งให้ agent</>}
        body={<><C>agent.invoke({'{ messages }'})</C> หนึ่ง HumanMessage แล้ว agent วนเรียก tool เองจนได้คำตอบ</>}
        snippet="lesson"
        lines={[[31, 37]]}
      />
      <Output
        id="85-016"
        section={FILES}
        phase="example"
        title={<>ผลจริงของ lesson: 6 messages</>}
        body={<>6 ใบ = human → ai → tool → ai → tool → ai; งานสั้นจึงยังไม่เห็น <C>write_todos</C></>}
        snippet="lessonRun"
      />

      <Explain
        id="85-017"
        section={FILES}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่หาไฟล์ไม่เจอ</>}
        body={<>2 จุดแรก: อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="85-018"
        section={FILES}
        phase="watchout"
        title={<>คิดว่า write_file เขียนลงดิสก์</>}
        symptom={<><C>fs.existsSync</C> เป็น false</>}
        cause={<>เก็บในแฟ้มออเดอร์ ไม่ใช่ดิสก์</>}
        fix={<>อ่านผ่าน <C>read_file</C> หรือ <C>result.files</C></>}
        blocks={[outputs.diskRun]}
        visual={<Notepad step="disk" />}
      />
      <Error
        id="85-019"
        section={FILES}
        phase="watchout"
        title={<>path ไม่ตรง: notes.md กับ /notes.md</>}
        symptom={<>File <C>'/notes.md'</C> not found</>}
        cause={<>path เป็น key ตรงตัว</>}
        fix={<>เติม <C>/</C> ให้ตรงกันทุกที่</>}
        blocks={[outputs.pathMismatch]}
        visual={<Notepad step="keyDanger" />}
      />

      {/* ---------------- Topic 2: thread ---------------- */}
      <Topic
        id="85-020"
        section={THREAD}
        topic="thread"
        title={<>ไฟล์อยู่กับโต๊ะ</>}
        body={<>ลิ้นชักไหน กระดานนั้น</>}
        visual={<Drawer step="base" />}
      />
      <Explain
        id="85-021"
        section={THREAD}
        phase="know"
        title={<>ไฟล์ผูกกับโต๊ะ ไม่ใช่ตัว agent</>}
        body={<>ไฟล์ถูกเก็บในแฟ้มออเดอร์ของโต๊ะ; invoke รอบใหม่ที่ไม่มีเลขโต๊ะคือห้องใหม่ที่ยังไม่มีกระดาน</>}
        visual={<Drawer step="thread" />}
      />
      <Explain
        id="85-022"
        section={THREAD}
        phase="know"
        title={<>ใส่ลิ้นชักแล้วไฟล์กลับมา</>}
        body={<>ลิ้นชัก + เลขโต๊ะเดิม → <C>read_file</C> เจอไฟล์เดิม; เปลี่ยนโต๊ะหรือไม่มีลิ้นชัก → ว่าง</>}
        visual={<Drawer step="checkpointer" />}
      />
      <Explain
        id="85-023"
        section={THREAD}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นที่ทำให้ไฟล์อยู่ต่อ</>}
        body={<>StateBackend, ลิ้นชัก และเลขโต๊ะ</>}
        visual={<Flow steps={['StateBackend', 'ลิ้นชัก', 'เลขโต๊ะ']} />}
      />
      <Explain
        id="85-024"
        section={THREAD}
        phase="parts"
        title={<>ชิ้นที่ 1: StateBackend คือค่าเริ่มต้น</>}
        body={<>เก็บไฟล์ในแฟ้มออเดอร์ ไม่แตะดิสก์; ถ้าอยากเขียนไฟล์จริงต้องเปลี่ยนเป็น <C>FilesystemBackend</C> เอง</>}
        visual={<Drawer step="backend" />}
      />
      <Explain
        id="85-025"
        section={THREAD}
        phase="parts"
        title={<>ชิ้นที่ 2: ลิ้นชักคือ checkpointer</>}
        body={<>MemorySaver อยู่ใน RAM ปิดโปรเซสหาย; ใส่ใน <C>createDeepAgent({'{ checkpointer }'})</C>; ของจริงใช้ Postgres ตู้หลังร้าน (Part 21)</>}
        visual={<Drawer step="saver" />}
      />
      <Explain
        id="85-026"
        section={THREAD}
        phase="parts"
        title={<>ชิ้นที่ 3: เลขโต๊ะคือ thread_id</>}
        body={<>ส่งใน <C>configurable.thread_id</C>; เลขเดิม = โต๊ะเดิม กระดานเดิม; เลขใหม่ = กระดานว่าง</>}
        visual={<Drawer step="id" />}
      />
      <Output
        id="85-027"
        section={THREAD}
        phase="example"
        title={<>ผลจริง: มีลิ้นชัก อ่าน /memo.md ได้</>}
        body={<>invoke แรกเขียน <B>ซื้อนม</B>; invoke ที่สองโต๊ะเดิมอ่านกลับมาได้ 1 บรรทัด</>}
        snippet="threadOk"
      />
      <Error
        id="85-028"
        section={THREAD}
        phase="watchout"
        title={<>ลืมลิ้นชัก: รอบสองไม่พบไฟล์</>}
        symptom={<>File not found และ <C>ls /</C> ว่าง</>}
        cause={<>invoke ใหม่แฟ้มใหม่</>}
        fix={<>ใส่ <C>MemorySaver</C> + <C>thread_id</C> เดิม</>}
        blocks={[outputs.threadFail]}
        visual={<Drawer step="empty" />}
      />

      {/* ---------------- Topic 3: plan ---------------- */}
      <Topic
        id="85-029"
        section={PLAN}
        topic="plan"
        title={<>แผนงาน: ใบเช็กลิสต์ของ agent</>}
        body={<>เขียนเอง ขีดเอง</>}
        visual={<Checklist step="base" />}
      />
      <Explain
        id="85-030"
        section={PLAN}
        phase="know"
        title={<>planning = ใบเช็กลิสต์ที่ agent เขียนเอง</>}
        body={<>งานหลายขั้น: เขียนรายการพร้อมสถานะก่อนลงมือ แล้วขีดเป็นกำลังทำ/เสร็จ; รายการอยู่ในช่อง <C>todos</C> ของแฟ้มออเดอร์</>}
        visual={<Checklist step="todos" />}
      />
      <Code
        id="85-031"
        section={PLAN}
        phase="know"
        title={<>เปิด planning ด้วย todoListMiddleware</>}
        body={<>import จาก langchain แล้วใส่ใน <C>middleware: [...]</C> ของ createDeepAgent</>}
        snippet="lesson"
        lines={[[4, 4], [28, 28]]}
      />
      <Explain
        id="85-032"
        section={PLAN}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ planning</>}
        body={<>ประตู middleware, tool <C>write_todos</C>, ช่อง <C>todos</C> และคำตอบสุดท้าย</>}
        visual={<Stack steps={['1 middleware', '2 write_todos', '3 ช่อง todos', '4 คำตอบ']} />}
      />
      <Explain
        id="85-033"
        section={PLAN}
        phase="parts"
        title={<>ชิ้นที่ 1: todoListMiddleware คือประตู</>}
        body={<>ในเวอร์ชันที่ติดตั้ง (1.17.1) planning ต้องเปิดเอง; ไม่ใส่ = ไม่มี <C>write_todos</C> — ตามผลจริงที่เห็น</>}
        visual={<Checklist step="gate" />}
      />
      <Explain
        id="85-034"
        section={PLAN}
        phase="parts"
        title={<>ชิ้นที่ 2: write_todos รับรายการงาน</>}
        body={<>args <C>todos: [{'{ content, status }'}]</C>; status = <C>pending</C>, <C>in_progress</C>, <C>completed</C>; เรียกซ้ำได้หลายครั้ง</>}
        visual={<Checklist step="args" />}
      />
      <Explain
        id="85-035"
        section={PLAN}
        phase="parts"
        title={<>ชิ้นที่ 3: todos อยู่ในแฟ้มออเดอร์</>}
        body={<>อ่านที่ <C>result.todos</C>; โมเดลขีดสถานะเอง; งาน 1–2 ขั้นอาจข้ามจนได้ <C>todos: []</C></>}
        visual={<Checklist step="state" />}
      />
      <Explain
        id="85-036"
        section={PLAN}
        phase="parts"
        title={<>ชิ้นที่ 4: write_todos ไม่ใช่คำตอบ</>}
        body={<>tool แค่ติดตามงาน; คำตอบที่ลูกค้าได้อยู่ที่ <C>result.messages.at(-1).text</C></>}
        visual={<Checklist step="answer" />}
      />
      <Output
        id="85-037"
        section={PLAN}
        phase="example"
        title={<>ก่อน/หลังใส่ middleware</>}
        body={<>งาน 3 ขั้น (a.md/b.md): ไม่ใส่ <C>todos undefined</C> · ใส่ <C>write_todos</C> 3 ครั้ง</>}
        snippet="planRun"
      />
      <Explain
        id="85-038"
        section={PLAN}
        phase="watchout"
        title={<>ต่อไป: 2 เรื่องที่ทำให้เข้าใจผิด</>}
        body={<>ไม่มี middleware กับ <C>todos</C> ว่าง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="85-039"
        section={PLAN}
        phase="watchout"
        title={<>ไม่ใส่ middleware: ไม่มี write_todos</>}
        symptom={<><C>todos undefined</C> และ tool list ไม่มี <C>write_todos</C></>}
        cause={<>planning ต้องเปิดเอง</>}
        fix={<>ใส่ <C>todoListMiddleware()</C></>}
        blocks={[outputs.planNone]}
        visual={<Checklist step="gateDanger" />}
      />
      <Error
        id="85-040"
        section={PLAN}
        phase="watchout"
        title={<>เห็น todos: [] แล้วคิดว่า middleware พัง</>}
        symptom={<><C>todos []</C> ทั้งที่ใส่ middleware</>}
        cause={<>งาน &lt; 3 ขั้น โมเดลข้ามเอง</>}
        fix={<>ลองงาน 3 ขั้น หรือดู tool calls</>}
        blocks={[outputs.todosEmpty]}
        visual={<Checklist step="skip" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="85-041"
        section="Closing"
        title={<>สองของแถม คนละสวิตช์</>}
        left={<><B>กระดานจด</B>: มากับ deep agent ทุกตัว</>}
        right={<><B>planning</B>: ต้องเสียบ <C>todoListMiddleware</C> ก่อน</>}
        takeaway={<>เปิด planning เมื่อต้องงานหลายขั้น</>}
      />
      <Summary
        id="85-042"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้าง deep agent + เปิด planning</>,
          <>เขียน/อ่านกระดานจด</>,
          <>ไฟล์อยู่กับโต๊ะ ต้องมีลิ้นชัก</>,
          <>อ่าน <C>todos</C> กับ <C>messages</C> เป็น</>,
          <>ต่อไป: ใช้กับงานจริง</>,
        ]}
      />
      <Sources
        id="85-043"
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
