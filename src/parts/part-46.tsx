import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, I, Output, Sources, Steps, Summary, Topic } from '../components';
import { PauseAway, ToolPause } from '../visuals/part-46';
import { listings, meta, outputs, topics } from './part-46.data';

const TOOL = 'interrupt() ในตัว tool';
const RERUN = 'resume แล้ว tool เริ่มใหม่ทั้งก้อน';
const RUNTIME = 'การหยุดที่วิ่งไม่ถึง runtime';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part46() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="46-001"
        section="Opening"
        title={<>หยุดกลางงาน: interrupt ใน tool</>}
        body={<>จบ Part นี้ คุณวางด่านอนุมัติไว้ในตัว tool ได้ และรู้ว่าอะไรจะรันซ้ำเมื่อมีคนตอบ</>}
      />
      <Explain
        id="46-002"
        section="Opening"
        title={<>Part 44–45: interrupt() ในสถานีของกราฟ</>}
        body={<>ค่าโผล่ที่ <C>__interrupt__</C>; <C>Command</C> ที่ thread เดิมส่งค่ากลับเข้าจุดเดิม — วันนี้ย้ายเข้าไปในตัว tool</>}
        visual={<ToolPause step="node" />}
      />

      {/* ---------------- Topic 1: interrupt ใน tool ---------------- */}
      <Topic
        id="46-003"
        section={TOOL}
        topic="tool"
        title={<>interrupt() ในตัว tool</>}
        body={<>หยุดตอนโมเดลขอเรียก แล้วขออนุมัติกลางงาน</>}
        visual={<ToolPause step="pause" />}
      />
      <Explain
        id="46-004"
        section={TOOL}
        phase="know"
        title={<>tool หยุดตรงที่เราเขียน interrupt()</>}
        body={<>ไล่ใบเบิก <C>send_email</C>: ครัวเขียน → สถานี tools รันฟังก์ชันของเรา → ถึงบรรทัด <C>interrupt()</C> ก็หยุด แล้วใบคำถามออกมาหาเรา</>}
        visual={<ToolPause step="pause" highlight="out" />}
      />
      <Code
        id="46-005"
        section={TOOL}
        phase="know"
        title={<>tool ที่หยุดขออนุมัติ</>}
        body={<><C>interrupt()</C> อยู่กลางฟังก์ชัน; ใต้ลงไปคือทางที่ tool ไปต่อเมื่อได้คำตอบ</>}
        snippet="lesson"
        lines={[[19, 29]]}
        highlight={[[20, 20]]}
      />
      <Steps
        id="46-006"
        section={TOOL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการหยุดใน tool</>}
        items={[<>ใบคำถามที่ยื่นออกไป</>, <>ใบตอบกลับที่วิ่งเข้า</>, <>การแตกทางใน tool</>, <>ผลที่กลับเข้าครัว</>]}
      />
      <Output
        id="46-007"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: ใบคำถามที่โผล่ที่ __interrupt__</>}
        body={<>สิ่งที่ใส่ใน <C>interrupt()</C> คือใบที่ผู้ตรวจเห็น: ทั้งก้อนพร้อม id ที่ runtime สร้าง</>}
        notice={<>รวมบรรทัดให้สั้น (ข้อความครบ)</>}
        snippet="interrupt"
      />
      <Explain
        id="46-008"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบตอบกลับคือค่าที่ interrupt() คืน</>}
        body={<><C>Command</C> ที่ thread เดิม: <C>true</C> คือค่าที่ <C>interrupt()</C> คืน แล้วโค้ดใต้ลงไปทำงาน (แต่รันใหม่ทั้งก้อน — หัวข้อ 2)</>}
        visual={<ToolPause step="value" />}
      />
      <Example
        id="46-009"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 3: tool แตกทางเอง</>}
        body={<>ไม่ใช่ <C>true</C> = คืนข้อความยกเลิก; ผลจริง: โมเดลบอกผู้ใช้ว่ายกเลิกแล้ว</>}
        snippet="lessonReject"
        lines={[[27, 31]]}
        notice={<>ผลจริงของฝั่ง <I>ไม่อนุมัติ</I> จากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="46-010"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 4: ผลของ tool กลับเข้าครัว</>}
        body={<>ข้อความที่ tool คืนกลายเป็น ToolMessage; โมเดลอ่านแล้วเขียนคำตอบ — โมเดลไม่เคยเห็นการหยุดนี้</>}
        visual={<Flow steps={['tool', 'ToolMessage', 'ครัว']} highlight={1} />}
      />
      <Example
        id="46-011"
        section={TOOL}
        phase="example"
        title={<>ตัวอย่างจริง: หยุดก่อน แล้วค่อยส่ง</>}
        body={<>agent + <C>MemorySaver</C> + <C>thread_id</C>; invoke ครั้งแรกหยุด ครั้งที่สอง resume</>}
        snippet="lessonRun"
        lines={[[64, 69]]}
        notice={<>ผลรันจริงของ lesson 51 (ตัดบางส่วน)</>}
      />
      <Explain
        id="46-012"
        section={TOOL}
        phase="watchout"
        title={<>ต่อไป: อนุมัติแล้วแต่ถูกอ่านว่าปฏิเสธ</>}
        body={<>2 สไลด์ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="46-013"
        section={TOOL}
        phase="watchout"
        title={<>ใบตอบกลับรูปร่างผิด: ถูกอ่านว่าปฏิเสธ</>}
        symptom={<>อนุมัติแล้วแต่ได้ข้อความยกเลิก</>}
        cause={<>ผู้ใช้ resume ด้วย object แต่ tool เช็ก <C>!== true</C></>}
        fix={<>ส่ง <C>true</C> หรือใช้ responseSchema (Part 45)</>}
        visual={<ToolPause step="branch" highlight="wrong" />}
      />
      <Output
        id="46-014"
        section={TOOL}
        phase="watchout"
        title={<>ผลจริง: approved = {'{ approved: true }'}</>}
        body={<>ค่าที่ได้ไม่ใช่ <C>true</C> จึงตกไปทางยกเลิก</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="resumeShape"
      />

      {/* ---------------- Topic 2: the tool starts over ---------------- */}
      <Topic
        id="46-015"
        section={RERUN}
        topic="rerun"
        title={<>resume แล้ว tool เริ่มใหม่ทั้งก้อน</>}
        body={<>ผลข้างเคียงก่อน interrupt() จึงเกิดซ้ำ</>}
        visual={<ToolPause step="rerun" />}
      />
      <Explain
        id="46-016"
        section={RERUN}
        phase="know"
        title={<>เหมือนสถานีใน Part 44: tool เริ่มใหม่ทั้งก้อน</>}
        body={<>โซนก่อน <C>interrupt()</C> รันทุกครั้งที่ถูกเรียก; โซนหลังรันเมื่อได้ใบตอบกลับเท่านั้น</>}
        visual={<ToolPause step="zones" />}
      />
      <Example
        id="46-017"
        section={RERUN}
        phase="example"
        title={<>เขียนให้ปลอดภัย: ผลข้างเคียงอยู่หลังด่าน</>}
        body={<>ย้ายการเขียนลงบันทึกไปหลัง <C>interrupt()</C>; resume แล้วจึงเขียนแถวเดียว</>}
        snippet="safeOrder"
        lines={[[14, 20]]}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="46-018"
        section={RERUN}
        phase="watchout"
        title={<>ต่อไป: บันทึกสองแถวจากอีเมลฉบับเดียว</>}
        body={<>2 สไลด์ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="46-019"
        section={RERUN}
        phase="watchout"
        title={<>เขียนบันทึกก่อนขออนุมัติ: ได้สองแถว</>}
        symptom={<>บันทึกมี 2 แถวทั้งที่ส่งอีเมลครั้งเดียว</>}
        cause={<>resume แล้ว tool เริ่มจากบรรทัดแรก</>}
        fix={<>ย้ายไปหลัง <C>interrupt()</C></>}
        visual={<ToolPause step="zones" highlight="zone1" />}
      />
      <Output
        id="46-020"
        section={RERUN}
        phase="watchout"
        title={<>ผลจริง: 1 อีเมล บันทึก 2 แถว</>}
        body={<>เขียน 1 แถวก่อนหยุด แล้วเขียนอีกแถวตอน resume</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="beforeGate"
      />

      {/* ---------------- Topic 3: the pause that never arrives ---------------- */}
      <Topic
        id="46-021"
        section={RUNTIME}
        topic="runtime"
        title={<>การหยุดที่วิ่งไม่ถึง runtime</>}
        body={<>try/catch กลืน หรือไม่มีลิ้นชักให้จำ</>}
        visual={<PauseAway step="ok" />}
      />
      <Explain
        id="46-022"
        section={RUNTIME}
        phase="know"
        title={<>การหยุดต้องวิ่งออกไปถึง runtime</>}
        body={<>เหมือน Part 44: exception วิ่งออกจาก tool ไปให้ runtime ซึ่งเขียนจุดหยุดลงลิ้นชัก (<C>checkpointer</C>); ไม่ถึง = ไม่หยุด</>}
        visual={<PauseAway step="ok" highlight="save" />}
      />
      <Explain
        id="46-023"
        section={RUNTIME}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่การหยุดหายไป</>}
        body={<>3 สไลด์: try/catch กลืนใบ (เหมือน Part 44) และไม่มีลิ้นชักรับใบ</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="46-024"
        section={RUNTIME}
        phase="watchout"
        title={<>try/catch ใน tool กลืนการหยุด</>}
        symptom={<><C>__interrupt__</C> เป็น undefined และ tool บอกว่าส่งแล้ว</>}
        cause={<>เหมือน Part 44: catch ดัก exception ของ interrupt ไว้</>}
        fix={<>แยก <C>interrupt()</C> ออกนอก try</>}
        visual={<PauseAway step="catch" />}
      />
      <Error
        id="46-025"
        section={RUNTIME}
        phase="watchout"
        title={<>ไม่มี checkpointer: ได้ tool error</>}
        symptom={<><C>__interrupt__</C> undefined · ToolMessage No checkpointer set</>}
        cause={<>ไม่มีลิ้นชักให้บันทึกจุดหยุด</>}
        fix={<>ใส่ <C>MemorySaver</C> (Part 26 เคย throw)</>}
        visual={<PauseAway step="nodrawer" />}
      />
      <Output
        id="46-026"
        section={RUNTIME}
        phase="watchout"
        title={<>ผลจริง: error ไปอยู่ใน ToolMessage</>}
        body={<>invoke ไม่ throw — โมเดลอ่าน error แล้วบอกผู้ใช้ว่าส่งไม่สำเร็จ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางส่วน (…)</>}
        snippet="noCheckpointer"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="46-027"
        section="Closing"
        title={<>interrupt หรือ middleware</>}
        left={<>ด่านนอก tool: เลือกตามชื่อ tool, ตอบ 4 แบบ</>}
        right={<>ด่านใน tool, payload เราเขียนเอง, ใช้ทุกกราฟ</>}
        takeaway={<>คร่อมหลาย tool → middleware เท่านั้น</>}
      />
      <Compare
        id="46-028"
        section="Closing"
        title={<>ครัวจริง กับ interrupt ใน tool</>}
        left={<>พนักงานจริงทำต่อจากที่ค้าง และจำใบที่เซ็นแล้ว</>}
        right={<>โค้ดเริ่มงานชิ้นนั้นใหม่ทั้งก้อน</>}
        takeaway={<>ภาพร้านใช้ได้ถึงตรงนี้ — ผลข้างเคียงต้องอยู่หลังด่าน</>}
      />
      <Summary
        id="46-029"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>วาง <C>interrupt()</C> ใน tool</>,
          <>ตอบด้วย <C>Command</C> ที่ thread เดิม</>,
          <>แตกทางตามค่าที่ได้</>,
          <>ผลข้างเคียงอยู่หลังด่าน</>,
          <>ต่อไป Part 47: stream</>,
        ]}
      />
      <Sources
        id="46-030"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <><A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph — Interrupts</A>: interrupt ใน tool, กฎของ interrupts</>,
          <><A href="https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt">API reference — interrupt()</A>: ค่าที่คืน และเหตุที่ห้ามครอบ try/catch</>,
          <><A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain — Human-in-the-loop middleware</A>: ด่านของผู้ตรวจแบบ approve / edit / reject / respond</>,
        ]}
      />
    </Deck>
  );
}
