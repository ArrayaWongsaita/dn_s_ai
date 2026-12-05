import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ApprovalDesk, Stack } from '../visuals/part-26';
import { listings, meta, outputs, topics } from './part-26.data';

const GATE = 'ประตูอนุมัติ: หยุดก่อนรัน tool';
const PAUSE = 'หยุดและจำ: ใบเบิกที่ค้างอยู่';
const RESUME = 'ให้ทำต่อ: approve / edit';
const REJECT = 'ไม่ให้รัน: reject / respond';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part26() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="26-001"
        section="Opening"
        title={<>ขออนุมัติก่อน agent ลงมือ</>}
        body={<>จบ Part นี้ คุณทำให้ agent หยุดรอคนอนุมัติก่อนรัน tool ที่มีผลข้างเคียง และสั่งต่อได้ทั้ง approve, edit, reject และ respond</>}
      />
      <Explain
        id="26-002"
        section="Opening"
        title={<>ที่ผ่านมา: agent ลงมือทันที</>}
        body={<>Part 15: agent วนเอง — พอครัวเขียนใบเบิก agent ก็วิ่งไปหยิบของให้ทันที; ส่งอีเมลหรือลบข้อมูลจึงเกิดขึ้นจริง</>}
        visual={<ApprovalDesk step="run" />}
      />
      <Explain
        id="26-003"
        section="Opening"
        title={<>อยากได้เคาน์เตอร์ให้คนเซ็นก่อน</>}
        body={<>แทรกจังหวะหนึ่งก่อนรัน tool: โมเดลขอ, คนดู, แล้วสั่งว่าให้ทำ แก้ หรือไม่ทำ</>}
        visual={<ApprovalDesk step="gate" />}
      />

      {/* ---------------- Topic 1: the gate ---------------- */}
      <Topic id="26-004" section={GATE} topic="gate" title={<>ประตูอนุมัติ: หยุดก่อนรัน tool</>} body={<>tool ที่มีผลข้างเคียงต้องมีคนเซ็น</>} visual={<ApprovalDesk step="gate" />} />
      <Explain
        id="26-005"
        section={GATE}
        phase="know"
        title={<>tool บางตัวทำแล้วย้อนกลับไม่ได้</>}
        body={<>อ่านข้อมูลกับส่งอีเมลต่างกัน: อย่างหลังเกิดผลจริงและย้อนกลับยาก HITL จึงให้คนตรวจก่อน</>}
        visual={<ApprovalDesk step="gate" highlight="slip" />}
      />
      <Explain
        id="26-006"
        section={GATE}
        phase="know"
        title={<>HITL คือด่านก่อนรัน tool</>}
        body={<>Part 23: middleware คือด่านในลูป agent; HITL วางด่านเดียวกันก่อน tool รัน — ต้องมี checkpointer, invoke หยุดที่ <C>__interrupt__</C></>}
        visual={<ApprovalDesk step="config" />}
      />
      <Explain
        id="26-007"
        section={GATE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการตั้งประตู</>}
        body={<>รายชื่อ tool ที่ต้องขอ, คำตอบที่อนุญาต และข้อความที่คนตรวจเห็น</>}
        visual={<Stack steps={['1 interruptOn', '2 allowedDecisions', '3 description']} />}
      />
      <Explain
        id="26-008"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 1: interruptOn บอกว่า tool ไหนต้องขอ</>}
        body={<><C>true</C> = หยุดทุก tool, <C>false</C> = ผ่านเลย, object = ตั้งรายละเอียด; tool ที่ไม่อยู่ในรายการถูก auto-approve</>}
        visual={<ApprovalDesk step="config" highlight="tools" />}
      />
      <Explain
        id="26-009"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 2: allowedDecisions บอกตอบได้กี่แบบ</>}
        body={<>เลือกจาก approve, edit, reject, respond; lesson เปิดสามแบบแรกให้ <C>send_email</C></>}
        visual={<ApprovalDesk step="config" highlight="decisions" />}
      />
      <Explain
        id="26-010"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 3: description ข้อความที่คนตรวจเห็น</>}
        body={<>ข้อความบนใบเบิก เช่น “⚠️ ต้องอนุมัติก่อนส่งอีเมล”; ไม่ใส่ก็ได้ ระบบใช้ข้อความเริ่มต้นให้</>}
        visual={<ApprovalDesk step="config" highlight="note" />}
      />
      <Code
        id="26-011"
        section={GATE}
        phase="example"
        title={<>ตั้งประตูในโค้ดจริง</>}
        body={<>middleware หนึ่งก้อน ระบุ <C>send_email</C> และคำตอบที่อนุญาต</>}
        snippet="lesson"
        lines={[[34, 41]]}
        highlight={[[36, 39]]}
      />

      {/* ---------------- Topic 2: the pause ---------------- */}
      <Topic id="26-012" section={PAUSE} topic="pause" title={<>หยุดและจำ: ใบเบิกที่ค้างอยู่</>} body={<>โค้ดหยุดกลางทาง แต่ state ไม่หาย</>} visual={<ApprovalDesk step="paused" />} />
      <Explain
        id="26-013"
        section={PAUSE}
        phase="know"
        title={<>ผลที่ได้ไม่ใช่คำตอบ แต่คือ __interrupt__</>}
        body={<>agent หยุดก่อนรัน tool; tool ยังไม่ทำงาน; งานที่ค้างถูกเก็บไว้ให้เรียกต่อ</>}
        visual={<ApprovalDesk step="paused" highlight="flag" />}
      />
      <Output
        id="26-014"
        section={PAUSE}
        phase="know"
        title={<>ผลจริง: ใบเบิกที่รออยู่บนเคาน์เตอร์</>}
        body={<><C>actionRequests</C> บอกสิ่งที่โมเดลขอ, <C>reviewConfigs</C> บอกคำตอบที่อนุญาต</>}
        notice={<>ตัดบรรทัดนอกสุดและย่อบรรทัดให้สั้น (…)</>}
        snippet="interrupt"
      />
      <Explain
        id="26-015"
        section={PAUSE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของตอนหยุด</>}
        body={<>ใบเบิก, ช่องเซ็นที่อนุญาต และลิ้นชักที่เก็บงานค้าง</>}
        visual={<Stack steps={['1 actionRequests', '2 reviewConfigs', '3 checkpointer + thread_id']} />}
      />
      <Explain
        id="26-016"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 1: actionRequests คือใบเบิกที่รอ</>}
        body={<><C>name</C> = tool ที่ขอ, <C>args</C> = ของที่ขอ, <C>description</C> = ข้อความให้คนตรวจ</>}
        visual={<ApprovalDesk step="paused" highlight="slip" />}
      />
      <Explain
        id="26-017"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 2: reviewConfigs คือคำตอบที่อนุญาต</>}
        body={<><C>actionName</C> กับ <C>allowedDecisions</C> — ใช้สร้างปุ่มให้คนตรวจเลือก</>}
        visual={<ApprovalDesk step="paused" highlight="decisions" />}
      />
      <Explain
        id="26-018"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 3: checkpointer + thread_id คือลิ้นชัก</>}
        body={<>งานที่หยุดถูกเก็บตามเลขโต๊ะ; resume ต้องใช้ <C>thread_id</C> เดิม ไม่งั้นคำตอบไปโต๊ะอื่น</>}
        visual={<ApprovalDesk step="paused" highlight="drawer" />}
      />
      <Code
        id="26-019"
        section={PAUSE}
        phase="example"
        title={<>เรียกแล้วอ่าน __interrupt__</>}
        body={<>invoke ครั้งแรกหยุด; <C>console.dir</C> แสดงใบเบิกทั้งใบ</>}
        snippet="lesson"
        lines={[[55, 65]]}
        highlight={[[64, 65]]}
      />
      <Explain
        id="26-020"
        section={PAUSE}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนหยุด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="26-021"
        section={PAUSE}
        phase="watchout"
        title={<>ลืม checkpointer: หยุดไม่ได้</>}
        symptom={<>Error: No checkpointer set</>}
        cause={<>middleware ต้องเก็บ state ตอนหยุด แต่ไม่มีลิ้นชัก</>}
        fix={<>ใส่ <C>MemorySaver</C> หรือ Postgres ใน <C>createAgent</C></>}
        visual={<ApprovalDesk step="paused" noDrawer />}
      />
      <Output
        id="26-022"
        section={PAUSE}
        phase="watchout"
        title={<>ผลจริง: error ก่อนได้ interrupt</>}
        body={<>ไม่มีอะไรถูกเก็บและ tool ไม่รัน — ขึ้น error ตั้งแต่ invoke ครั้งแรก</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeA"
      />

      {/* ---------------- Topic 3: approve / edit ---------------- */}
      <Topic id="26-023" section={RESUME} topic="resume" title={<>ให้ทำต่อ: approve / edit</>} body={<>ตอบกลับที่โต๊ะเดิม</>} visual={<ApprovalDesk step="resume" />} />
      <Explain
        id="26-024"
        section={RESUME}
        phase="know"
        title={<>resume = เรียกซ้ำที่โต๊ะเดิม</>}
        body={<>ใช้ <C>agent.invoke</C> ด้วย <C>new Command({'{ resume: … }'})</C> กับ <C>thread_id</C> เดิม; agent ทำงานต่อจากจุดที่หยุด</>}
        visual={<ApprovalDesk step="resume" highlight="command" />}
      />
      <Anatomy
        id="26-025"
        section={RESUME}
        phase="know"
        title={<>สั่งต่อหนึ่งครั้งมีอะไรบ้าง</>}
        body={<>Command ห่อ resume ซึ่งห่อ decisions; แต่ละใบมี type และเรียงตาม <C>actionRequests</C></>}
        pieces={[
          { text: 'new ' },
          { text: 'Command', n: 1 },
          { text: '({ ' },
          { text: 'resume', n: 2 },
          { text: ': { ' },
          { text: 'decisions', n: 3 },
          { text: ': [{ ' },
          { text: 'type: "approve"', n: 4 },
          { text: ' }] } })' },
        ]}
        items={[<>ตัวคำสั่ง resume</>, <>ช่องคำตอบ</>, <>รายการคำตอบ</>, <>คำตอบใบนี้</>]}
      />
      <Explain
        id="26-026"
        section={RESUME}
        phase="parts"
        title={<>ต่อไป: 2 คำตอบที่ให้ทำต่อ</>}
        body={<>ประทับอนุมัติใบเดิม กับแก้ใบเบิกก่อนประทับ</>}
        visual={<Stack steps={['1 approve', '2 edit']} />}
      />
      <Explain
        id="26-027"
        section={RESUME}
        phase="parts"
        title={<>approve: ประทับอนุมัติ รันตามใบเดิม</>}
        body={<>tool ทำงานด้วย <C>args</C> ที่โมเดลขอ ไม่มีการแก้</>}
        visual={<ApprovalDesk step="approve" />}
      />
      <Code
        id="26-028"
        section={RESUME}
        phase="parts"
        title={<>edit: แก้ใบเบิกก่อนประทับ</>}
        body={<>ส่ง <C>editedAction</C> ครบทั้ง <C>name</C> และ <C>args</C> ใหม่</>}
        snippet="lesson"
        lines={[[96, 102]]}
        highlight={[[99, 100]]}
      />
      <Output
        id="26-029"
        section={RESUME}
        phase="parts"
        title={<>ผลจริง: แก้ผู้รับเป็น bob แล้วส่ง</>}
        body={<>tool รันด้วย <C>args</C> ที่แก้ — โมเดลรายงาน bob ไม่ใช่ alice</>}
        notice={<>ตัดคำตอบที่เหลือและย่อบรรทัด (…)</>}
        snippet="editFinal"
      />
      <Example
        id="26-030"
        section={RESUME}
        phase="example"
        title={<>ผลจริง: approve แล้วอีเมลถูกส่ง</>}
        body={<>resume ด้วย approve ใบเดียว แล้วอ่านคำตอบสุดท้าย</>}
        notice={<>ตัดคำตอบที่เหลือ (…)</>}
        snippet="approveRun"
        lines={[[68, 73]]}
        highlight={[[69, 69]]}
      />
      <Error
        id="26-031"
        section={RESUME}
        phase="watchout"
        title={<>resume ผิด thread: คำตอบไปโต๊ะอื่น</>}
        symptom={<>ไม่มี error แต่ผลว่างและ tool ไม่รัน</>}
        cause={<>Command ไปที่ thread ใหม่ที่ไม่มีงานค้าง</>}
        fix={<>ใช้ config/<C>thread_id</C> เดิมทุกครั้ง</>}
        visual={<ApprovalDesk step="wrongthread" />}
      />
      <Output
        id="26-032"
        section={RESUME}
        phase="watchout"
        title={<>ผลจริง: resumed at table-b ไม่มีอะไรเกิดขึ้น</>}
        body={<>thread ใหม่ไม่มีงานค้าง จึงไม่มีข้อความให้อ่าน และ tool ไม่รัน</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 4: reject / respond ---------------- */}
      <Topic id="26-033" section={REJECT} topic="reject" title={<>ไม่ให้รัน: reject / respond</>} body={<>สองคำตอบที่ tool ไม่ได้ทำงาน</>} visual={<ApprovalDesk step="reject" />} />
      <Explain
        id="26-034"
        section={REJECT}
        phase="know"
        title={<>tool ไม่รันทั้งคู่ แต่ความหมายต่างกัน</>}
        body={<>reject = บอกว่าไม่ให้ทำ พร้อมเหตุผล; respond = คนตอบแทน tool สำหรับคำถามถึงผู้ใช้</>}
        visual={<ApprovalDesk step="rejectRespond" />}
      />
      <Explain
        id="26-035"
        section={REJECT}
        phase="parts"
        title={<>ต่อไป: 2 คำตอบนี้</>}
        body={<>ปฏิเสธพร้อมเหตุผล กับการตอบแทน tool</>}
        visual={<Stack steps={['1 reject', '2 respond']} />}
      />
      <Explain
        id="26-036"
        section={REJECT}
        phase="parts"
        title={<>reject: ไม่รัน แล้วบอกเหตุผลกลับครัว</>}
        body={<><C>message</C> ไม่บังคับ แต่ควรใส่; โมเดลได้รับเป็น feedback ว่าถูกปฏิเสธ</>}
        visual={<ApprovalDesk step="reject" highlight="note" />}
      />
      <Output
        id="26-037"
        section={REJECT}
        phase="parts"
        title={<>ผลจริง: ปฏิเสธแล้วอีเมลไม่ถูกส่ง</>}
        body={<>tool ไม่รัน; โมเดลรายงานว่ายังไม่ส่งและรอเจ้าของร้านยืนยัน</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดคำตอบที่เหลือ (…)</>}
        snippet="probeD"
      />
      <Explain
        id="26-038"
        section={REJECT}
        phase="parts"
        title={<>respond: คนตอบแทน tool</>}
        body={<><C>message</C> บังคับ; ถูกส่งกลับเป็นผลสำเร็จของ tool; ใช้กับ <C>ask_user</C> เท่านั้น</>}
        visual={<ApprovalDesk step="respond" />}
      />
      <Example
        id="26-039"
        section={REJECT}
        phase="example"
        title={<>ผลจริง: respond ทำให้ได้คำตอบสีฟ้า</>}
        body={<>ask_user ไม่ได้ถูกเรียก; คำตอบของคนกลายเป็นผลของ tool</>}
        notice={<>เริ่มที่บรรทัด decisions และตัดคำตอบที่เหลือ (…)</>}
        snippet="respondRun"
        lines={[[156, 162]]}
        highlight={[[156, 156]]}
      />
      <Error
        id="26-040"
        section={REJECT}
        phase="watchout"
        title={<>เอา respond ไปปฏิเสธ: โมเดลคิดว่าสำเร็จ</>}
        symptom={<>โมเดลบอกส่งอีเมลแล้ว ทั้งที่ tool ไม่รัน</>}
        cause={<><C>respond</C> คือผลสำเร็จแทน tool ไม่ใช่การปฏิเสธ</>}
        fix={<>ใช้ <C>reject</C> เมื่อจะไม่ให้ทำ</>}
        visual={<ApprovalDesk step="fakeSuccess" />}
      />
      <Output
        id="26-041"
        section={REJECT}
        phase="watchout"
        title={<>ผลจริง: final บอกส่งแล้ว แต่ tool ran: 0</>}
        body={<>tool ไม่ได้ถูกเรียก; โมเดลรายงานตามข้อความ respond ที่คนใส่เข้าไป</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด (…)</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="26-042"
        section="Closing"
        title={<>ร้านจริงกับโค้ดต่างกันตรงไหน</>}
        body={<>ผู้จัดการพยักหน้าแล้วจบ; โค้ดต้องเรียกซ้ำ thread เดิม และ respond ใช้แทน tool ได้เฉพาะคำถามถึงผู้ใช้</>}
        visual={<ApprovalDesk step="limit" />}
      />
      <Summary
        id="26-043"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ตั้ง HITL middleware</>,
          <>อ่าน <C>__interrupt__</C></>,
          <>resume ที่ <C>thread_id</C> เดิม</>,
          <>เลือก approve / edit / reject / respond</>,
          <>ต่อไป Part 27: middleware เอง</>,
        ]}
      />
      <Sources
        id="26-044"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain docs: Human-in-the-loop (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#human-in-the-loop">LangChain docs: Built-in middleware — Human-in-the-loop (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph docs: Interrupts (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
