import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { RequestSlip, StepStack, ToolDeck } from '../visuals/part-63';
import { listings, meta, outputs, topics } from './part-63.data';

const FILTER = 'กรองบัตรตามสิทธิ์';
const LEAK = 'ตัวกรองที่พลาดแล้วเงียบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const NOT_REPO = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part63() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="63-001"
        section="Opening"
        title={<>ให้โมเดลเห็น tool ตามสิทธิ์</>}
        body={<>จบ Part นี้ คุณกำหนดได้ว่า role ไหนเห็นบัตร tool ใบไหน และรู้ว่าการซ่อนบัตรไม่ใช่การล็อกประตู</>}
      />
      <Explain
        id="63-002"
        section="Opening"
        title={<>Part 62 เปลี่ยนโน้ต บทนี้เปลี่ยนกองบัตร</>}
        body={<>request ที่ส่งครัวมีทั้ง <C>systemMessage</C> และ <C>tools</C>; Part 62 แก้โน้ต วันนี้แก้กองบัตรที่ครัวเห็น</>}
        visual={<RequestSlip />}
      />
      <Explain
        id="63-003"
        section="Opening"
        title={<>วันนี้ viewer ก็ยังเห็นใบ delete_all</>}
        body={<>ตอนนี้ทุก role ได้บัตร 3 ใบเท่ากัน; viewer ขอลบ ครัวจึงหยิบใบอันตรายได้</>}
        visual={<ToolDeck step="all" />}
      />

      {/* ---------------- Topic 1: filter ---------------- */}
      <Topic
        id="63-004"
        section={FILTER}
        topic="filter"
        title={<>กรองบัตรตามสิทธิ์</>}
        body={<>ครัวเห็นเฉพาะใบที่ role นี้หยิบได้</>}
        visual={<ToolDeck step="full" />}
      />
      <Explain
        id="63-005"
        section={FILTER}
        phase="know"
        title={<>ครัวเลือกจากบัตรที่เห็นเท่านั้น</>}
        body={<>prompt “ห้ามลบ” เป็นแค่คำใบ้; โมเดลเห็นบัตรใบไหนก็เลือกได้ — ซ่อน <C>delete_all</C> จากกองบัตรที่ส่งไป</>}
        visual={<ToolDeck step="menu" />}
      />
      <Output
        id="63-006"
        section={FILTER}
        phase="know"
        title={<>ผลจริง: viewer 2 ใบ, admin 3 ใบ</>}
        body={<>log จาก lesson แสดงรายการที่ผ่านด่านของแต่ละ role; แถวที่ 3 คือรอบที่สองของ admin หลังรัน tool</>}
        snippet="lessonLog"
      />
      <Explain
        id="63-007"
        section={FILTER}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของตัวกรอง</>}
        body={<>role จาก context, กองบัตร <C>request.tools</C>, การกรองตามชื่อ และการส่งกองบัตรใหม่ให้ <C>handler</C></>}
        visual={<StepStack steps={['1 role', '2 request.tools', '3 filter', '4 handler']} />}
      />
      <Explain
        id="63-008"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 1: role มาจาก context (Part 22)</>}
        body={<><C>contextSchema</C> ประกาศ role เป็น admin หรือ viewer; ด่านอ่าน <C>request.runtime.context.role</C></>}
        visual={<ToolDeck step="role" />}
      />
      <Explain
        id="63-009"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 2: request.tools คือกองบัตรของรอบนี้</>}
        body={<>ทุกครั้งที่เรียกโมเดล request มีรายการ tool ที่จะส่งไป; ด่านแก้รายการนี้ได้ก่อนถึงครัว</>}
        visual={<ToolDeck step="tools" />}
      />
      <Anatomy
        id="63-010"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 3: กรองตามชื่อ</>}
        body={<>admin ได้ทั้งกองบัตร; role อื่นใช้บรรทัดนี้ตัดใบ <C>delete_all</C> ออก</>}
        pieces={[
          { text: ': ' },
          { text: 'request.tools', n: 1 },
          { text: '.filter(' },
          { text: '(item) =>', n: 2 },
          { text: ' item.name !== ', n: 3 },
          { text: '"delete_all"', n: 4 },
          { text: ');' },
        ]}
        items={[<>กองบัตรของรอบนี้</>, <>ตรวจทีละใบ</>, <>ชื่อที่เก็บในบัตร</>, <>ชื่อที่ต้องตัดออก</>]}
      />
      <Anatomy
        id="63-011"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 4: ส่งกองบัตรใหม่ให้ handler</>}
        body={<>แบบเดียวกับที่ Part 27 แก้ <C>systemMessage</C>: spread request เดิม แล้วแทน <C>tools</C> ด้วย <C>allowed</C> จากชิ้นที่ 3</>}
        pieces={[
          { text: 'return ' },
          { text: 'handler(', n: 1 },
          { text: '{ ...request, ', n: 2 },
          { text: 'tools: allowed', n: 3 },
          { text: ' });' },
        ]}
        items={[<>เรียกโมเดลจริง</>, <>spread request เดิม</>, <>ใส่กองบัตรใหม่</>]}
      />
      <Explain
        id="63-012"
        section={FILTER}
        phase="example"
        title={<>ต่อไป: ประกอบและรันสอง role</>}
        body={<>เสียบ middleware, เรียก viewer/admin, แล้วอ่านคำตอบจริง</>}
        visual={<StepStack steps={['createAgent', 'viewer', 'admin', 'คำตอบ']} />}
      />
      <Code
        id="63-013"
        section={FILTER}
        phase="example"
        title={<>ประกอบเข้ากับ agent</>}
        body={<>เสียบ <C>contextSchema</C> และ <C>middleware</C> เข้ากับ <C>createAgent</C>; tools ทั้ง 3 ใบยังอยู่ที่ของเดิม</>}
        snippet="lesson"
        lines={[[49, 55]]}
      />
      <Code
        id="63-014"
        section={FILTER}
        phase="example"
        title={<>เรียกสองครั้งด้วย role ต่างกัน</>}
        body={<>viewer กับการ์ดผู้ชม, admin กับการ์ดผู้จัดการ; ด่านอ่าน role จาก context ทุกครั้ง</>}
        snippet="lesson"
        lines={[[57, 65]]}
      />
      <Output
        id="63-015"
        section={FILTER}
        phase="example"
        title={<>คำตอบจริงของสอง role</>}
        body={<>viewer บอกว่าไม่มีเครื่องมือลบ; admin ตอบว่าลบแล้ว เพราะกองบัตรยังมีใบ <C>delete_all</C></>}
        notice={<>ตัดคำตอบด้วย …; ** เป็น markdown ที่โมเดลพิมพ์มา</>}
        snippet="lessonAnswers"
      />

      {/* ---------------- Topic 2: leak ---------------- */}
      <Topic
        id="63-016"
        section={LEAK}
        topic="leak"
        title={<>ตัวกรองที่พลาดแล้วเงียบ</>}
        body={<>ไม่มี error — แค่มีบัตรหลุดไปถึงครัว</>}
        visual={<ToolDeck step="leak" />}
      />
      <Explain
        id="63-017"
        section={LEAK}
        phase="know"
        title={<>ตัวกรองที่พลาดไม่ throw</>}
        body={<>ถ้าลืมส่งกองบัตร ชื่อไม่ตรง หรืออ่าน role ผิดที่ ครัวก็ได้บัตรอันตรายโดยไม่มี error</>}
        visual={<ToolDeck step="leak" />}
      />
      <Explain
        id="63-018"
        section={LEAK}
        phase="watchout"
        title={<>ต่อไป: 3 ทางที่สิทธิ์รั่ว</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้ พร้อมผลรันจริงของแต่ละทาง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="63-019"
        section={LEAK}
        phase="watchout"
        title={<>ลืมส่ง tools: allowed</>}
        symptom={<>log บอกเหลือ 2 ใบ แต่ viewer ลบได้</>}
        cause={<><C>handler(request)</C> ใช้กองบัตรเดิม</>}
        fix={<>spread request แล้วใส่ <C>tools</C></>}
        visual={<ToolDeck step="leak" />}
      />
      <Output
        id="63-020"
        section={LEAK}
        phase="watchout"
        title={<>ผลจริง: log บอก 2 ใบ แต่ลบสำเร็จ</>}
        body={<>allowed เหลือ 2 ใบ แต่โมเดลยังเห็น <C>delete_all</C> เพราะ request เดิมถูกส่งต่อ</>}
        notice={NOT_REPO}
        snippet="probeA"
      />
      <Error
        id="63-021"
        section={LEAK}
        phase="watchout"
        title={<>ชื่อ tool ไม่ตรง: ไม่มีอะไรถูกกรอง</>}
        symptom={<>viewer ยังเห็น <C>delete_all</C></>}
        cause={<>filter เทียบ <C>deleteAll</C> กับ <C>delete_all</C></>}
        fix={<>ใช้ชื่อจาก <C>item.name</C> ให้ตรง</>}
        visual={<ToolDeck step="typo" />}
      />
      <Output
        id="63-022"
        section={LEAK}
        phase="watchout"
        title={<>ผลจริง: tools=delete_all</>}
        body={<>ชื่อที่ไม่ตรงไม่ error; กองบัตรยังมีใบอันตรายและ viewer ลบได้</>}
        notice={NOT_REPO}
        snippet="probeB"
      />
      <Error
        id="63-023"
        section={LEAK}
        phase="watchout"
        title={<>อ่าน role จาก state</>}
        symptom={<>admin ไม่เห็น <C>delete_all</C></>}
        cause={<>role อยู่ใน context ไม่ใช่ state</>}
        fix={<><C>request.runtime.context.role</C></>}
        visual={<ToolDeck step="state" />}
      />
      <Output
        id="63-024"
        section={LEAK}
        phase="watchout"
        title={<>ผลจริง: role=undefined</>}
        body={<>admin ไม่เห็น <C>delete_all</C> จึงบอกว่าลบไม่ได้ ทั้งที่ context ส่ง <C>role=admin</C> มา</>}
        notice={NOT_REPO}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="63-025"
        section="Closing"
        title={<>ซ่อนบัตร ≠ ล็อกประตู</>}
        body={<>การกรองแค่เปลี่ยนสิ่งที่โมเดลเห็น; ฟังก์ชัน tool ยังอยู่ในโค้ดและเรียกได้ ต้องเช็กสิทธิ์ใน tool/service ด้วย</>}
        visual={<ToolDeck step="locked" />}
      />
      <Compare
        id="63-026"
        section="Closing"
        title={<>กรองตามสิทธิ์ vs เลือกตามงาน</>}
        left={<><B>wrapModelCall</B>: role กำหนดบัตร</>}
        right={<><B>llmToolSelectorMiddleware</B>: เลือกใบเมื่อ tool เยอะ</>}
        takeaway={<>ใช้เมื่อ tool 10+ ใบ; สิทธิ์ตัดสินด้วยโค้ด</>}
      />
      <Summary
        id="63-027"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อ่าน role จาก <C>context</C></>,
          <>กรอง <C>request.tools</C> แล้วส่ง <C>tools: allowed</C></>,
          <>ระวัง 3 ทางที่พลาดเงียบ</>,
          <>ซ่อนบัตร ≠ ล็อกประตู</>,
          <>ต่อไป Part 64: context editing</>,
        ]}
      />
      <Sources
        id="63-028"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom">LangChain docs: Custom middleware — dynamically selecting tools (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/context-engineering">LangChain docs: Context engineering — selecting tools, runtime context (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools — dynamic tool selection (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in">LangChain docs: Prebuilt middleware — LLM tool selector (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
