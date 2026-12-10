import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Station, Thrown, ToolGate } from '../visuals/part-46';
import { listings, meta, outputs, topics } from './part-46.data';

const TOOL = 'interrupt() ในตัว tool';
const RERUN = 'resume แล้ว tool เริ่มใหม่ทั้งก้อน';
const RUNTIME = 'การหยุดที่วิ่งไม่ถึง runtime';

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
        title={<>Part 44: interrupt() อยู่ในสถานีที่เราเขียน</>}
        body={<><C>interrupt()</C> หยุดกราฟตรงนั้น ยกใบคำถามออกมา แล้วรอ <C>Command</C> ที่ thread เดิม; Part 45 เพิ่มแบบฟอร์มให้ใบตอบกลับ</>}
        visual={<Station step="ours" />}
      />
      <Explain
        id="46-003"
        section="Opening"
        title={<>ใน agent สถานีเป็นของไลบรารี</>}
        body={<><C>createAgent</C> ประกอบกราฟให้ เราไม่ได้เขียนสถานีเอง — ที่เราคุมได้คือฟังก์ชันของ tool</>}
        visual={<Station step="tools" />}
      />

      {/* ---------------- Topic 1: interrupt() in the tool ---------------- */}
      <Topic
        id="46-004"
        section={TOOL}
        topic="tool"
        title={<>interrupt() ในตัว tool</>}
        body={<>หยุดเมื่อโมเดลเรียก tool เพื่อขออนุมัติ</>}
        visual={<ToolGate step="gate" />}
      />
      <Explain
        id="46-005"
        section={TOOL}
        phase="know"
        title={<>วันนี้ tool รันจบในใบเดียว</>}
        body={<>โมเดลเขียนใบเบิกมาขอส่งอีเมล ฟังก์ชันของเรารันจนจบแล้วคืนใบส่งของ — ไม่มีใครถามเราก่อน</>}
        visual={<Flow steps={['ใบเบิก', 'tool รัน', 'ใบส่งของ']} />}
      />
      <Explain
        id="46-006"
        section={TOOL}
        phase="know"
        title={<>interrupt() หยุดงานตรงที่เราเขียน</>}
        body={<>วางไว้บนสุดของฟังก์ชัน; พอโมเดลเรียก tool งานหยุดตรงนั้น แล้วใบคำถามวิ่งออกมาหาเรา</>}
        visual={<ToolGate step="gate" highlight="out" />}
      />
      <Code
        id="46-007"
        section={TOOL}
        phase="know"
        title={<>tool ที่หยุดขออนุมัติ</>}
        body={<><C>interrupt()</C> รับ object ที่เราอยากให้ผู้ตรวจเห็น; ใต้ลงไปคือทางที่ tool ไปต่อเมื่อมีคำตอบ</>}
        snippet="lesson"
        lines={[[19, 29]]}
        highlight={[[20, 20]]}
      />
      <Output
        id="46-008"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: ใบคำถามพา object ของเราออกมา</>}
        body={<><C>value</C> คือ object ที่เราใส่ใน <C>interrupt()</C>; <C>id</C> runtime สร้างใหม่ทุกครั้ง</>}
        snippet="interrupt"
        notice={<>ผลจริง — รวมบรรทัดให้สั้นลง (ข้อความครบ)</>}
      />
      <Explain
        id="46-009"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2: คำตอบกลายเป็นค่าที่ interrupt() คืน</>}
        body={<>resume ด้วย <C>Command</C> บน thread เดิม; <C>interrupt()</C> ไม่หยุดอีก แต่คืน <C>true</C> ให้โค้ดใต้ลงไปทำงานต่อ</>}
        visual={<ToolGate step="answer" highlight="value" />}
      />
      <Code
        id="46-010"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 3: tool แตกทางเอง</>}
        body={<>ไม่ใช่ <C>true</C> = คืนข้อความยกเลิก; tool เป็นคนตัดสิน ไม่ใช่กราฟ</>}
        snippet="lesson"
        lines={[[27, 31]]}
      />
      <Output
        id="46-011"
        section={TOOL}
        phase="parts"
        title={<>ผลจริง: ครัวอ่านข้อความของ tool</>}
        body={<>ข้อความที่ tool คืนกลายเป็น <C>ToolMessage</C>; ครัวไม่เห็นการหยุด — เห็นแค่ผลของ tool</>}
        snippet="lessonReject"
        notice={<>ผลจริงของฝั่งที่ไม่อนุมัติ (ตัดบางส่วน)</>}
      />
      <Example
        id="46-012"
        section={TOOL}
        phase="example"
        title={<>รันจริง: หยุดก่อน แล้วค่อยส่ง</>}
        body={<>invoke ครั้งแรกหยุดที่ <C>interrupt()</C>; ครั้งที่สองส่ง <C>Command({'{ resume: true }'})</C> แล้วได้คำตอบ</>}
        snippet="lessonRun"
        lines={[[64, 69]]}
        notice={<>ผลรันจริง lesson 51 (ตัดบางส่วน)</>}
      />
      <Error
        id="46-013"
        section={TOOL}
        phase="watchout"
        title={<>อนุมัติแล้ว แต่ tool ยังอ่านว่าปฏิเสธ</>}
        symptom={<>ส่ง <C>approved: true</C> แล้ว แต่ได้ข้อความยกเลิก</>}
        cause={<>tool เช็ก <C>!== true</C> แต่ได้ object</>}
        fix={<>ส่ง <C>true</C> หรือใช้ <C>responseSchema</C> (Part 45)</>}
        visual={<ToolGate step="wrong" highlight="wrong" />}
      />
      <Output
        id="46-014"
        section={TOOL}
        phase="watchout"
        title={<>ผลจริง: approved = {'{ approved: true }'}</>}
        body={<>ค่าที่ <C>interrupt()</C> คืนไม่ใช่ <C>true</C> จึงตกไปทางยกเลิก</>}
        snippet="resumeShape"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: the tool starts over ---------------- */}
      <Topic
        id="46-015"
        section={RERUN}
        topic="rerun"
        title={<>resume แล้ว tool เริ่มใหม่ทั้งก้อน</>}
        body={<>ผลข้างเคียงก่อนด่านจึงเกิดซ้ำ</>}
        visual={<ToolGate step="zones" />}
      />
      <Explain
        id="46-016"
        section={RERUN}
        phase="know"
        title={<>tool ไม่ได้ทำต่อ — เริ่มจากบรรทัดแรก</>}
        body={<>เหมือนสถานีใน Part 44: resume เรียกฟังก์ชันใหม่ทั้งก้อน โค้ดก่อน <C>interrupt()</C> จึงรันอีกรอบ</>}
        visual={<ToolGate step="zones" highlight="restart" />}
      />
      <Example
        id="46-017"
        section={RERUN}
        phase="example"
        title={<>เขียนให้ปลอดภัย: ผลข้างเคียงอยู่หลังด่าน</>}
        body={<>ย้าย <C>log.push</C> ไปหลัง <C>interrupt()</C>; resume แล้วจึงเขียนแถวเดียว</>}
        snippet="safeOrder"
        lines={[[14, 20]]}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="46-018"
        section={RERUN}
        phase="watchout"
        title={<>เขียนบันทึกก่อนด่าน: ฉบับเดียวได้สองแถว</>}
        symptom={<>บันทึกมี 2 แถว ทั้งที่อนุมัติครั้งเดียว</>}
        cause={<>resume แล้ว tool เริ่มจากบรรทัดแรก</>}
        fix={<>ย้ายการเขียนไปหลัง <C>interrupt()</C></>}
        visual={<ToolGate step="zones" highlight="zone1" />}
      />
      <Output
        id="46-019"
        section={RERUN}
        phase="watchout"
        title={<>ผลจริง: หยุดรอ 1 แถว → resume เป็น 2 แถว</>}
        body={<>โค้ดเขียนบันทึกก่อนเรียก <C>interrupt()</C> จึงเขียนซ้ำตอน resume</>}
        snippet="beforeGate"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: the pause that never arrives ---------------- */}
      <Topic
        id="46-020"
        section={RUNTIME}
        topic="runtime"
        title={<>การหยุดที่วิ่งไม่ถึง runtime</>}
        body={<>try/catch กลืน หรือไม่มีลิ้นชักให้จำ</>}
        visual={<Thrown step="ok" />}
      />
      <Explain
        id="46-021"
        section={RUNTIME}
        phase="know"
        title={<>interrupt() หยุดด้วยการ throw</>}
        body={<>exception วิ่งออกจาก tool ไปให้ runtime ซึ่งเขียนจุดหยุดลงลิ้นชัก (เหมือน Part 44)</>}
        visual={<Thrown step="ok" highlight="save" />}
      />
      <Error
        id="46-022"
        section={RUNTIME}
        phase="watchout"
        title={<>try/catch ใน tool กลืนการหยุด</>}
        symptom={<><C>__interrupt__</C> เป็น undefined และ tool ตอบว่าส่งแล้ว</>}
        cause={<>catch ดัก exception ของ <C>interrupt</C> ไว้</>}
        fix={<>เอา <C>interrupt()</C> ออกนอก try</>}
        visual={<Thrown step="catch" />}
      />
      <Error
        id="46-023"
        section={RUNTIME}
        phase="watchout"
        title={<>ไม่มีลิ้นชัก: error อยู่ใน ToolMessage</>}
        symptom={<><C>No checkpointer set</C> · invoke ไม่ throw</>}
        cause={<>runtime หาที่เขียนจุดหยุดไม่ได้</>}
        fix={<><C>checkpointer: new MemorySaver()</C></>}
        visual={<Thrown step="nodrawer" />}
      />
      <Output
        id="46-024"
        section={RUNTIME}
        phase="watchout"
        title={<>ผลจริง: error กลายเป็นข้อความของ tool</>}
        body={<>โมเดลอ่าน error แล้วบอกผู้ใช้ว่าส่งไม่สำเร็จ — ไม่มี exception หลุดออกมาให้เราเห็น</>}
        snippet="noCheckpointer"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="46-025"
        section="Closing"
        title={<>ใน tool หรือ middleware</>}
        left={<>middleware (Part 26): เลือกตามชื่อ tool</>}
        right={<>ใน tool: เราเขียน <C>interrupt()</C> เอง หยุดตรงไหนของงานก็ได้</>}
        takeaway={<>คร่อมหลาย tool → middleware เท่านั้น</>}
      />
      <Compare
        id="46-026"
        section="Closing"
        title={<>ครัวจริง กับ interrupt ใน tool</>}
        left={<>พนักงานจริงทำต่อจากที่ค้าง และจำใบที่เซ็นแล้ว</>}
        right={<>โค้ดเริ่มงานชิ้นนั้นใหม่ทั้งก้อน</>}
        takeaway={<>ผลข้างเคียงจึงต้องอยู่หลังด่าน</>}
      />
      <Summary
        id="46-027"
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
        id="46-028"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <><A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph — Interrupts</A>: interrupt ใน tool, กฎของ interrupts</>,
          <><A href="https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt">API reference — interrupt()</A>: ค่าที่คืน และเหตุที่ห้ามครอบ try/catch</>,
          <><A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain — Human-in-the-loop middleware</A>: ด่านอนุมัติแบบ approve / edit / reject / respond</>,
        ]}
      />
    </Deck>
  );
}
