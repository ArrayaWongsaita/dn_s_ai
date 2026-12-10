import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { Door, Leak, ToolFlow } from '../visuals/part-63';
import { listings, meta, outputs, topics } from './part-63.data';

const FILTER = 'กรองบัตรตามสิทธิ์';
const LEAK = 'ตัวกรองที่พลาดแล้วเงียบ';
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
        title={<>viewer ขอลบ ครัวก็ลบให้</>}
        body={
          <>
            agent มี tools 3 ใบเท่ากันทุก role — <C>get_weather</C>, <C>calculate</C>, <C>delete_all</C>. viewer ขอลบ ครัวก็หยิบให้ทันที
          </>
        }
        visual={<ToolFlow step="all" />}
      />
      <Compare
        id="63-003"
        section="Opening"
        title={<>ครัวเลือกจากบัตรที่เห็นเท่านั้น</>}
        left={<><B>prompt</B>: “ใช้ delete_all” — สั่งให้ลบ</>}
        right={<><B>tools</B>: ไม่มี delete_all → เลือกไม่ได้</>}
        takeaway={<>สิ่งที่ครัวเห็นกำหนดสิ่งที่ครัวเลือก</>}
      />

      {/* ---------------- Topic 1: filter ---------------- */}
      <Topic
        id="63-004"
        section={FILTER}
        topic="filter"
        title={<>กรองบัตรตามสิทธิ์</>}
        body={<>ครัวเห็นเฉพาะใบที่ role นี้หยิบได้</>}
        visual={<ToolFlow step="viewer" />}
      />
      <Explain
        id="63-005"
        section={FILTER}
        phase="know"
        title={<>ด่านเห็น request ก่อนครัว</>}
        body={
          <>
            middleware ที่ห่อ <C>wrapModelCall</C> ได้ request มาก่อนครัวทุกครั้ง; <C>request.tools</C> คือกองบัตรของรอบนั้น (Part 27)
          </>
        }
        visual={<ToolFlow step="gate" focus="gate" />}
      />
      <Code
        id="63-006"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 1: role มาจาก context</>}
        body={<><C>contextSchema</C> ประกาศ role เป็น admin หรือ viewer; ด่านอ่าน <C>request.runtime.context.role</C> (Part 22)</>}
        snippet="lesson"
        lines={[[27, 29], [35, 35]]}
        highlight={[[35, 35]]}
      />
      <Explain
        id="63-007"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 2: request.tools คือกองบัตร</>}
        body={<>ทุกครั้งที่เรียกโมเดล request มีรายการ tool ที่จะส่งไป; ด่านแก้รายการนี้ได้ก่อนถึงครัว</>}
        visual={<ToolFlow step="gate" focus="request" />}
      />
      <Anatomy
        id="63-008"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 3: กรองตามชื่อ</>}
        body={<>admin ได้ทั้งกอง; role อื่นตัดใบที่ชื่อ delete_all ออก</>}
        pieces={[
          { text: 'request.tools.filter(', n: 1 },
          { text: '(item) =>', n: 2 },
          { text: ' item.name !== ', n: 3 },
          { text: '"delete_all");', n: 4 },
        ]}
        items={[<>กองบัตรของรอบนี้</>, <>ตรวจทีละใบ</>, <>ชื่อที่เก็บในบัตร</>, <>ชื่อที่ต้องตัดออก</>]}
      />
      <Anatomy
        id="63-009"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 4: ส่งกองใหม่ให้ handler</>}
        body={<>แบบ Part 27: spread request เดิม แล้วแทน tools ด้วย allowed</>}
        pieces={[
          { text: 'return ' },
          { text: 'handler(', n: 1 },
          { text: '{ ...request, ', n: 2 },
          { text: 'tools: allowed', n: 3 },
          { text: ' });' },
        ]}
        items={[<>เรียกโมเดลจริง</>, <>ของเดิมทุกช่อง</>, <>กองบัตรที่กรองแล้ว</>]}
      />
      <Code
        id="63-010"
        section={FILTER}
        phase="example"
        title={<>ประกอบด่านเข้ากับ agent</>}
        body={<>เสียบ contextSchema กับ middleware เข้ากับ createAgent; tools 3 ใบยังอยู่ที่เดิม และ systemPrompt สั่งให้ลบได้</>}
        snippet="lesson"
        lines={[[49, 55]]}
        highlight={[[54, 54]]}
      />
      <Code
        id="63-011"
        section={FILTER}
        phase="example"
        title={<>เรียกสองครั้งด้วย role ต่างกัน</>}
        body={<>viewer ใช้การ์ดผู้ชม, admin ใช้การ์ดผู้จัดการ; role ไปกับ context ทุกครั้ง ไม่ได้อยู่ใน messages</>}
        snippet="lesson"
        lines={[[57, 65]]}
        highlight={[[59, 59], [64, 64]]}
      />
      <Output
        id="63-012"
        section={FILTER}
        phase="example"
        title={<>ผลจริง: viewer 2 ใบ, admin 3 ใบ</>}
        body={<>log จากด่านบอก role กับรายการที่เหลือ; admin มีสองบรรทัดเพราะหลังรัน tool ครัวถูกเรียกอีกรอบ</>}
        snippet="lessonLog"
      />
      <Output
        id="63-013"
        section={FILTER}
        phase="example"
        title={<>คำตอบจริงของสอง role</>}
        body={<>viewer ไม่มีเครื่องมือลบ; admin ลบได้เพราะยังมี delete_all</>}
        notice={<>ตัดคำตอบด้วย …; ** เป็น markdown ที่โมเดลพิมพ์มา</>}
        snippet="lessonAnswers"
      />

      {/* ---------------- Topic 2: leak ---------------- */}
      <Topic
        id="63-014"
        section={LEAK}
        topic="leak"
        title={<>ตัวกรองที่พลาดแล้วเงียบ</>}
        body={<>ไม่มี error — แค่มีบัตรหลุดไปถึงครัว</>}
        visual={<Leak />}
      />
      <Steps
        id="63-015"
        section={LEAK}
        phase="know"
        title={<>สามทางที่ตัวกรองพลาดเงียบ ๆ</>}
        items={[
          <>ลืมส่ง <C>tools: allowed</C></>,
          <>ชื่อ tool ไม่ตรง</>,
          <>อ่าน role จาก state</>,
        ]}
      />
      <Error
        id="63-016"
        section={LEAK}
        phase="watchout"
        title={<>ลืมส่ง tools: allowed</>}
        symptom={<>log บอกเหลือ 2 ใบ แต่ viewer ลบได้</>}
        cause={<><C>handler(request)</C> ใช้กองบัตรเดิม</>}
        fix={<>spread request แล้วใส่ <C>tools: allowed</C></>}
        visual={<ToolFlow step="forgot" />}
      />
      <Output
        id="63-017"
        section={LEAK}
        phase="watchout"
        title={<>ผลจริง: log บอก 2 ใบ แต่ลบได้</>}
        body={<>log เหลือ 2 ใบ แต่ครัวยังเห็น delete_all — request เดิมถูกส่งต่อ</>}
        notice={NOT_REPO}
        snippet="probeA"
      />
      <Error
        id="63-018"
        section={LEAK}
        phase="watchout"
        title={<>ชื่อ tool ไม่ตรง: ไม่มีอะไรถูกกรอง</>}
        symptom={<>viewer ยังเห็น <C>delete_all</C></>}
        cause={<>filter เทียบ <C>deleteAll</C> กับ <C>delete_all</C></>}
        fix={<>ใช้ชื่อจาก <C>item.name</C> ให้ตรง</>}
        visual={<ToolFlow step="typo" />}
      />
      <Output
        id="63-019"
        section={LEAK}
        phase="watchout"
        title={<>ผลจริง: tools=delete_all</>}
        body={<>ชื่อที่ไม่ตรงไม่ error; กองบัตรยังมีใบอันตรายและ viewer ลบได้</>}
        notice={NOT_REPO}
        snippet="probeB"
      />
      <Error
        id="63-020"
        section={LEAK}
        phase="watchout"
        title={<>อ่าน role จาก state</>}
        symptom={<>admin ไม่เห็น <C>delete_all</C></>}
        cause={<>role อยู่ใน context ไม่ใช่ state</>}
        fix={<><C>request.runtime.context.role</C></>}
        visual={<ToolFlow step="state" />}
      />
      <Output
        id="63-021"
        section={LEAK}
        phase="watchout"
        title={<>ผลจริง: role=undefined</>}
        body={<>admin ไม่เห็น delete_all จึงบอกว่าลบไม่ได้ ทั้งที่ context ส่ง role=admin มา</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดด้วย …</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="63-022"
        section="Closing"
        title={<>ซ่อนบัตร ≠ ล็อกประตู</>}
        body={<>การกรองแค่เปลี่ยนสิ่งที่โมเดลเห็น; ฟังก์ชัน tool ยังอยู่ในโค้ดและเรียกได้โดยตรง — ต้องเช็กสิทธิ์ใน tool/service ด้วย</>}
        visual={<Door />}
      />
      <Compare
        id="63-023"
        section="Closing"
        title={<>กรองตามสิทธิ์ vs เลือกตามงาน</>}
        left={<><B>wrapModelCall</B>: role กำหนดบัตร</>}
        right={<><B>llmToolSelectorMiddleware</B>: เลือกใบเมื่อ tool เยอะ</>}
        takeaway={<>ใช้เมื่อ tool 10+ ใบ; สิทธิ์ตัดสินด้วยโค้ด</>}
      />
      <Summary
        id="63-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อ่าน role จาก context</>,
          <>กรอง request.tools → tools: allowed</>,
          <>3 ทางที่พลาดเงียบ</>,
          <>ซ่อนบัตร ≠ ล็อกประตู</>,
          <>ต่อไป Part 64: context editing</>,
        ]}
      />
      <Sources
        id="63-025"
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
