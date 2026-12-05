import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { DebugCam, ModeBoard, ModeLanes, PartStack, WriterDesk } from '../visuals/part-48';
import { listings, meta, outputs, topics } from './part-48.data';

const CUSTOM = 'custom: สถานีส่งความคืบหน้าเอง';
const MODES = 'หลายโหมดพร้อมกัน';
const DEBUG = 'debug: เห็นทุกเหตุการณ์ในกราฟ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part48() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="48-001"
        section="Opening"
        title={<>สตรีมเองด้วย custom และ debug</>}
        body={<>จบ Part นี้ คุณส่งความคืบหน้าจากในสถานีเอง ขอหลายโหมดในสตรีมเดียว และเปิดดูทุก event ของกราฟได้</>}
      />
      <Explain
        id="48-002"
        section="Opening"
        title={<>Part 47: streamMode เลือกข้อมูลที่กราฟมีอยู่แล้ว</>}
        body={<><C>updates</C> = ของที่สถานีเพิ่งคืน, <C>values</C> = แฟ้มทั้งใบ, <C>messages</C> = คำของครัวทีละก้อน — ทั้งสามกราฟกับครัวส่งให้</>}
        visual={<ModeBoard lit={['updates', 'values', 'messages']} />}
      />
      <Explain
        id="48-003"
        section="Opening"
        title={<>สิ่งที่กราฟไม่ได้บอก: 33% กับทุก event</>}
        body={<><C>custom</C> ให้สถานีส่งความคืบหน้าที่มันรู้เอง; <C>debug</C> ให้เราดูทุกเหตุการณ์ตอนตามบั๊ก — พร้อมวิธีขอหลายโหมดในลูปเดียว</>}
        visual={<ModeBoard lit={['custom', 'debug']} />}
      />

      {/* ---------------- Topic 1: custom ---------------- */}
      <Topic id="48-004" section={CUSTOM} topic="custom" title={<>custom: สถานีส่งความคืบหน้าเอง</>} body={<>ให้สถานีกดส่งข้อมูลที่เราเลือกเองออกมาทีละก้อน</>} visual={<WriterDesk step="need" />} />
      <Explain
        id="48-005"
        section={CUSTOM}
        phase="know"
        title={<>ระหว่างสถานีทำงาน เรามองไม่เห็นอะไร</>}
        body={<>แฟ้มออเดอร์เปลี่ยนตอนสถานีคืนค่า งานที่ใช้เวลานานจึงเงียบทั้งช่วง — เราอยากรู้ว่า "เริ่ม step1 แล้ว 33%"</>}
        visual={<WriterDesk step="need" highlight="station" />}
      />
      <Explain
        id="48-006"
        section={CUSTOM}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ custom</>}
        body={<>ปุ่มที่สถานีกด, สวิตช์ที่เปิดประตู, และก้อนที่ตกลงชามคำตอบ</>}
        visual={<PartStack steps={['1 config.writer(data)', '2 streamMode: "custom"', '3 chunk']} />}
      />
      <Code
        id="48-007"
        section={CUSTOM}
        phase="parts"
        title={<>ชิ้นที่ 1: config.writer(data)</>}
        body={<>พารามิเตอร์ที่สองของสถานีคือ <C>config</C>; เรียก <C>config.writer({'{...}'})</C> เพื่อส่งของออกมาหนึ่งก้อน เรียกกี่ครั้งก็ได้</>}
        snippet="lesson"
        lines={[[19, 26]]}
      />
      <Explain
        id="48-008"
        section={CUSTOM}
        phase="parts"
        title={<>ชิ้นที่ 2: streamMode "custom" คือสวิตช์</>}
        body={<>เปิดสวิตช์นี้ writer ที่เรียกจึงออกมาถึงลูป; ไม่เปิด ข้อมูลยังถูกเรียกแต่ไม่โผล่ในสตรีม</>}
        visual={<WriterDesk step="off" highlight="gate" />}
      />
      <Explain
        id="48-009"
        section={CUSTOM}
        phase="parts"
        title={<>ชิ้นที่ 3: หนึ่งการเรียก = หนึ่งก้อน</>}
        body={<>ก้อนตกลงชามคำตอบตามลำดับที่สถานีเรียก: 33 แล้ว 66; ก้อนเป็นของที่ writer ส่งมา ไม่ใช่แฟ้มออเดอร์</>}
        visual={<WriterDesk step="on" highlight="chunks" />}
      />
      <Example
        id="48-010"
        section={CUSTOM}
        phase="example"
        title={<>รันจริง: custom ได้สองก้อนตามลำดับ</>}
        body={<>สองสถานีเขียน 33 แล้ว 66; ลูปพิมพ์ออกมาทีละก้อน</>}
        snippet="customRun"
        lines={[[41, 46]]}
        notice={<>ผลรันจริง lesson 54</>}
      />
      <Explain
        id="48-011"
        section={CUSTOM}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ custom เงียบ</>}
        body={<>ลืมเปิดสวิตช์ และเปิดแล้วแต่ไม่มีใครกดกริ่ง; อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="48-012"
        section={CUSTOM}
        phase="watchout"
        title={<>ลืม streamMode "custom": ข้อมูลหาย</>}
        symptom={<>เห็นแต่ updates ไม่มี progress</>}
        cause={<><C>streamMode</C> เป็น <C>"updates"</C></>}
        fix={<>ใส่ <C>"custom"</C> หรือ <C>["updates", "custom"]</C></>}
        visual={<WriterDesk step="off" />}
      />
      <Output
        id="48-013"
        section={CUSTOM}
        phase="watchout"
        title={<>ของจริง: writer ถูกเรียก แต่ไม่มีอะไรออก</>}
        body={<>เห็นแค่ updates สองก้อน; progress ที่ writer ส่งมาหายไป</>}
        snippet="noCustom"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดส่วน invoke ด้วย …</>}
      />
      <Error
        id="48-014"
        section={CUSTOM}
        phase="watchout"
        title={<>เปิด custom แล้ว แต่ไม่มีใครเรียก writer</>}
        symptom={<>ลูปได้ 0 ก้อน ไม่มี error</>}
        cause={<>ไม่มีสถานีไหนเรียก <C>config.writer</C></>}
        fix={<>เรียก writer ในสถานีที่อยากรายงาน</>}
        visual={<WriterDesk step="drop" />}
      />
      <Output
        id="48-015"
        section={CUSTOM}
        phase="watchout"
        title={<>ของจริง: 0 ก้อน แต่กราฟยังรันจบ</>}
        body={<>custom ไม่ได้สร้างข้อมูลให้เอง มันแค่เปิดทางให้ writer</>}
        snippet="noWriter"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: many modes ---------------- */}
      <Topic id="48-016" section={MODES} topic="modes" title={<>หลายโหมดพร้อมกัน</>} body={<>ขอ custom กับ updates ในสตรีมเดียว แต่ละก้อนมีป้ายชื่อโหมด</>} visual={<ModeLanes />} />
      <Explain
        id="48-017"
        section={MODES}
        phase="know"
        title={<>เหมือน Part 47: array ได้คู่ [mode, chunk]</>}
        body={<>ทวนของเดิม: array ให้ <C>[mode, chunk]</C>; ของใหม่คือ custom มาก่อน updates เพราะ writer ถูกเรียกก่อนคืนค่า</>}
        visual={<ModeLanes highlight="tag" />}
      />
      <Code
        id="48-018"
        section={MODES}
        phase="example"
        title={<>ขอสองโหมดด้วย array</>}
        body={<>ใส่ชื่อโหมดใน array; ลูป destructure เป็น <C>[mode, chunk]</C></>}
        snippet="lesson"
        lines={[[49, 54]]}
      />
      <Output
        id="48-019"
        section={MODES}
        phase="example"
        title={<>รันจริง: สี่ก้อนสลับ custom/updates</>}
        body={<>custom ของ step1 มาก่อน updates ของ step1 เพราะ writer ถูกเรียกก่อนสถานีคืนค่า</>}
        snippet="multiRun"
        notice={<>ผลรันจริง lesson 54</>}
      />
      <Explain
        id="48-020"
        section={MODES}
        phase="watchout"
        title={<>ต่อไป: 1 ทางที่อ่านคู่ผิด</>}
        body={<>array เปลี่ยนรูปก้อน แม้จะใส่โหมดเดียว; อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="48-021"
        section={MODES}
        phase="watchout"
        title={<>array แม้ชื่อเดียว: chunk กลายเป็นคู่</>}
        symptom={<><C>chunk.progress</C> เป็น undefined</>}
        cause={<><C>["custom"]</C> คืน <C>[mode, chunk]</C></>}
        fix={<>อ่าน <C>[mode, chunk]</C> หรือใช้ string</>}
        visual={<ModeLanes wrongRead />}
      />
      <Output
        id="48-022"
        section={MODES}
        phase="watchout"
        title={<>ของจริง: string กับ array ให้คนละรูป</>}
        body={<>โหมดเดียวเป็น string ได้ของตรง ๆ; ใส่เป็น array แม้ตัวเดียวได้คู่</>}
        snippet="arrayOne"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: debug ---------------- */}
      <Topic id="48-023" section={DEBUG} topic="debug" title={<>debug: เห็นทุกเหตุการณ์ในกราฟ</>} body={<>ทุก task เริ่มและจบ พร้อมของเข้าและผลออก</>} visual={<DebugCam step="off" />} />
      <Explain
        id="48-024"
        section={DEBUG}
        phase="know"
        title={<>updates บอกผล debug บอกทุกเหตุการณ์</>}
        body={<><C>updates</C> = แฟ้มออเดอร์ที่เปลี่ยนหลังสถานี; <C>debug</C> = <C>task</C>/<C>task_result</C> ของทุกสถานี พร้อม input/result</>}
        visual={<DebugCam step="on" highlight="events" />}
      />
      <Example
        id="48-025"
        section={DEBUG}
        phase="know"
        title={<>เปลี่ยนโหมดเป็น debug แล้วนับ event</>}
        body={<>กราฟเดิมสองสถานี; ลูปนับทุกก้อนที่ debug ส่งมา</>}
        snippet="debugCount"
        lines={[[56, 61]]}
        notice={<>ผลรันจริง lesson 54</>}
      />
      <Explain
        id="48-026"
        section={DEBUG}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ debug event</>}
        body={<>ชนิด event, step, และ payload</>}
        visual={<PartStack steps={['1 type', '2 step', '3 payload']} />}
      />
      <Explain
        id="48-027"
        section={DEBUG}
        phase="parts"
        title={<>ชิ้นที่ 1: task กับ task_result</>}
        body={<><C>task</C> = สถานีเริ่มทำงาน; <C>task_result</C> = สถานีจบ พร้อม result หรือ error</>}
        visual={<DebugCam step="on" highlight="types" />}
      />
      <Explain
        id="48-028"
        section={DEBUG}
        phase="parts"
        title={<>ชิ้นที่ 2: step บอกว่าอยู่รอบไหน</>}
        body={<>step นับ super-step ของกราฟ; สอง event ของสถานีเดียวกันมี step เดียวกัน</>}
        visual={<DebugCam step="on" highlight="step" />}
      />
      <Explain
        id="48-029"
        section={DEBUG}
        phase="parts"
        title={<>ชิ้นที่ 3: payload มีของเข้าและของออก</>}
        body={<><C>task</C> มี input/triggers; <C>task_result</C> มี result/interrupts/error — เปิดดูตามบั๊กที่เจอ</>}
        visual={<DebugCam step="detail" />}
      />
      <Output
        id="48-030"
        section={DEBUG}
        phase="example"
        title={<>ของจริง: สี่ event ของกราฟตัวอย่าง</>}
        body={<>task/step1 → task_result/step1 → task/step2 → task_result/step2</>}
        snippet="debugEvents"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="48-031"
        section={DEBUG}
        phase="watchout"
        title={<>ต่อไป: 1 ทางที่นับ event ผิด</>}
        body={<>debug ไม่ใช่รายการขั้น; อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="48-032"
        section={DEBUG}
        phase="watchout"
        title={<>นับ event เป็นขั้น: 2 สถานีได้ 4</>}
        symptom={<>ได้ 4 ทั้งที่กราฟมี 2 สถานี</>}
        cause={<>หนึ่งสถานีมี <C>task</C> + <C>task_result</C></>}
        fix={<>นับ step หรือกรอง <C>type === "task"</C></>}
        visual={<DebugCam step="count" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="48-033"
        section="Closing"
        title={<>custom กับ debug ใช้คนละเวลา</>}
        left={<><B>custom</B>: ให้ผู้ใช้เห็นความคืบหน้า</>}
        right={<><B>debug</B>: ข้อมูลภายใน ใช้ตอนตามบั๊ก</>}
        takeaway={<>ผู้ใช้ดู custom, debug เก็บไว้ตอนพัฒนา</>}
        visual={<DebugCam step="huge" />}
      />
      <Explain
        id="48-034"
        section="Closing"
        title={<>เปรียบเทียบร้านอาหารใช้ได้ถึงไหน</>}
        body={<>กริ่งจริงดังเองและกล้องเห็นทุกบรรทัด; โค้ดต้องกด writer เอง, ไม่เปิด custom แล้วหาย, และ debug เห็นเฉพาะ event ที่กราฟปล่อย</>}
        visual={<WriterDesk step="limit" />}
      />
      <Summary
        id="48-035"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>config.writer</C> ส่ง progress</>,
          <>เปิดด้วย <C>streamMode: "custom"</C></>,
          <>หลายโหมด → <C>[mode, chunk]</C></>,
          <>debug: <C>task</C>/<C>task_result</C></>,
          <>ต่อไป Part 49: store-memory</>,
        ]}
      />
      <Sources
        id="48-036"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/streaming">LangGraph docs: Streaming (custom, multiple modes, debug) (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/CompiledStateGraph/stream">LangGraph API reference: CompiledStateGraph.stream (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/LangGraphRunnableConfig">LangGraph API reference: LangGraphRunnableConfig (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
