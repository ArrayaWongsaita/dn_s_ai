import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { PauseDesk, ResumeDesk } from '../visuals/part-44';
import { listings, meta, outputs, topics } from './part-44.data';

const PAUSE = 'interrupt(): หยุดแล้วถาม';
const RESUME = 'resume: ส่งคำตอบกลับเข้าสถานีเดิม';
const PROBE = <>ผลรันจริงของโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part44() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="44-001"
        section="Opening"
        title={<>หยุดกราฟกลางทางด้วย interrupt()</>}
        body={<>จบ Part นี้ คุณวางจุดหยุดในสถานีของกราฟ รับใบคำถามออกมา และส่งคำตอบกลับเข้าสถานีเดิมได้</>}
      />
      <Explain
        id="44-002"
        section="Opening"
        title={<>กราฟที่ผ่านมาเดินจบเองไม่ถามใคร</>}
        body={<>invoke ครั้งเดียวแล้วกราฟวิ่งถึง END — แต่งานบางอย่าง เช่นลบแถวหรือส่งอีเมล ต้องรอคนอนุมัติก่อน</>}
        visual={<PauseDesk step="run" />}
      />
      <Compare
        id="44-003"
        section="Opening"
        title={<>Part 26 กับ Part นี้ต่างกันตรงไหน</>}
        left={<>เคาน์เตอร์อนุมัติ: middleware หยุดให้</>}
        right={<>กราฟของเรา: เรียก interrupt() เอง</>}
        takeaway={<>ผลที่ได้รูปเดียวกัน: __interrupt__ + Command</>}
      />

      {/* ---------------- Topic 1: pause ---------------- */}
      <Topic
        id="44-004"
        section={PAUSE}
        topic="pause"
        title={<>{PAUSE}</>}
        body={<>กราฟหยุดที่สถานี แล้วยกคำถามออกมาให้โค้ดเรา</>}
        visual={<PauseDesk step="pause" />}
      />
      <Explain
        id="44-005"
        section={PAUSE}
        phase="know"
        title={<>เรียกแล้วกราฟหยุดตรงบรรทัดนั้น</>}
        body={<>กราฟไม่เดินต่อไปที่ END — งานที่ค้างถูกเก็บในลิ้นชัก และค่าที่ใส่เข้าไปถูกยกออกมาเป็นคำถาม</>}
        visual={<PauseDesk step="pause" highlight="station" />}
      />
      <Code
        id="44-006"
        section={PAUSE}
        phase="know"
        title={<>สถานี approval เรียก interrupt()</>}
        body={<>ค่าที่ส่งเข้าไปคือคำถาม; ค่าที่ได้คืนมาคือคำตอบที่ผู้ตรวจส่งกลับเข้าสถานี</>}
        snippet="lesson"
        lines={[[25, 36]]}
        highlight={[[27, 30]]}
      />
      <Explain
        id="44-007"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 1: payload คือคำถาม</>}
        body={<>payload เก็บได้ทุกค่าที่ JSON เก็บได้: ข้อความ ตัวเลข หรือ object — มันคือคำถาม ไม่ใช่คำตอบ</>}
        visual={<PauseDesk step="pause" highlight="payload" />}
      />
      <Explain
        id="44-008"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 2: __interrupt__ บนผลของ invoke</>}
        body={<>value คือ payload ตรง ๆ; id คือเลขใบคำถาม และเปลี่ยนใหม่ทุกครั้งที่กราฟหยุดถาม</>}
        visual={<PauseDesk step="result" highlight="result" />}
      />
      <Explain
        id="44-009"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 3: checkpointer + thread_id</>}
        body={<>ลิ้นชักที่จำจุดหยุด — getState(config).next คืน ['approval'] แปลว่ายังค้างที่สถานีนี้</>}
        visual={<PauseDesk step="drawer" highlight="drawer" />}
      />
      <Example
        id="44-010"
        section={PAUSE}
        phase="example"
        title={<>รันจริง: invoke แล้วหยุดที่ approval</>}
        body={<>ครั้งแรกยังไม่มีคำตอบ สิ่งที่ได้คือ __interrupt__ หนึ่งใบพร้อม payload</>}
        snippet="paused"
        lines={[[41, 42], [44, 45]]}
        notice={<>ผลรันจริง lesson 49 · id ต่างทุกครั้ง</>}
      />
      <Error
        id="44-011"
        section={PAUSE}
        phase="watchout"
        title={<>ลืม checkpointer: กราฟหยุดไม่ได้</>}
        symptom={<>Error: No checkpointer set</>}
        cause={<>compile() ไม่มี checkpointer</>}
        fix={<>.compile({'{ checkpointer }'})</>}
        visual={<PauseDesk step="noSaver" />}
      />
      <Error
        id="44-012"
        section={PAUSE}
        phase="watchout"
        title={<>try/catch กลืนการหยุดของ interrupt</>}
        symptom={<>กราฟเดินถึง END และไม่มี __interrupt__</>}
        cause={<>interrupt() หยุดด้วยการ throw GraphInterrupt</>}
        fix={<>อย่าห่อ interrupt() ด้วย try/catch</>}
        visual={<PauseDesk step="tryCatch" />}
      />
      <Output
        id="44-013"
        section={PAUSE}
        phase="watchout"
        title={<>ของจริง: จับ GraphInterrupt แล้วกราฟจบ</>}
        body={<>ใน catch คือ GraphInterrupt; ผลที่ได้ approved: false และไม่มี __interrupt__</>}
        snippet="tryCatch"
        notice={PROBE}
      />

      {/* ---------------- Topic 2: resume ---------------- */}
      <Topic
        id="44-014"
        section={RESUME}
        topic="resume"
        title={<>{RESUME}</>}
        body={<>Command พาคำตอบกลับไปที่สถานีที่ค้าง แล้วกราฟทำสถานีนั้นใหม่</>}
        visual={<ResumeDesk step="command" />}
      />
      <Explain
        id="44-015"
        section={RESUME}
        phase="know"
        title={<>ชิ้นที่ 1: new Command({'{ resume }'})</>}
        body={<>Command ตัวเดียวกับ Part 40 แต่คราวนี้ใช้ช่อง resume; ส่งเป็นอาร์กิวเมนต์แรกของ invoke</>}
        visual={<ResumeDesk step="command" highlight="command" />}
      />
      <Explain
        id="44-016"
        section={RESUME}
        phase="know"
        title={<>ชิ้นที่ 2: สถานีเริ่มใหม่ทั้งก้อน</>}
        body={<>กราฟไม่ได้ทำต่อจากบรรทัด interrupt — interrupt() คืนคำตอบแล้วโค้ดรันใหม่ตั้งแต่บรรทัดแรก</>}
        visual={<ResumeDesk step="replay" highlight="replay" />}
      />
      <Explain
        id="44-017"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 3: thread_id เดิม ลิ้นชักเดิม</>}
        body={<>งานที่ค้างอยู่ในลิ้นชักของ thread_id เดิม — resume เข้าช่องอื่นจึงไม่มีงานให้ทำต่อ</>}
        visual={<ResumeDesk step="wrongThread" />}
      />
      <Example
        id="44-018"
        section={RESUME}
        phase="example"
        title={<>รันจริง: pause แล้ว resume ได้ approved: true</>}
        body={<>invoke ครั้งที่สองส่ง Command({'{ resume: true }'}) เข้า thread เดิม</>}
        snippet="resumed"
        lines={[[47, 51], [53, 53]]}
        notice={<>ผลรันจริง lesson 49 · ต่อจาก invoke แรก</>}
      />
      <Error
        id="44-019"
        section={RESUME}
        phase="watchout"
        title={<>ส่ง {'{}'} แทน Command: กราฟถามซ้ำ</>}
        symptom={<>__interrupt__ ใบใหม่ id ใหม่</>}
        cause={<>ส่ง {'{}'} แทนใบตอบกลับ จึงไม่มีค่า resume ให้ interrupt()</>}
        fix={<>ส่ง new Command({'{ resume }'})</>}
        visual={<ResumeDesk step="plain" />}
      />
      <Output
        id="44-020"
        section={RESUME}
        phase="watchout"
        title={<>ของจริง: id ใหม่แปลว่ายังไม่ตอบ</>}
        body={<>สอง invoke ด้วย {'{}'} ได้คำถามคนละใบ — ยังไม่มีคำตอบถูกส่งกลับ</>}
        snippet="plainInput"
        notice={PROBE}
      />
      <Error
        id="44-021"
        section={RESUME}
        phase="watchout"
        title={<>โค้ดก่อน interrupt รันซ้ำทุกครั้ง</>}
        symptom={<>แถวหรืออีเมลซ้ำ</>}
        cause={<>สถานีเริ่มใหม่ทั้งก้อน</>}
        fix={<>ย้ายไปหลัง interrupt() หรือทำให้รันซ้ำได้</>}
        visual={<ResumeDesk step="replay" highlight="replay" />}
      />
      <Output
        id="44-022"
        section={RESUME}
        phase="watchout"
        title={<>ของจริง: สถานีเริ่มสองครั้ง</>}
        body={<>log start #1 กับ #2 คือโค้ดก่อน interrupt รันซ้ำ; คำตอบมาถึงครั้งที่สอง</>}
        snippet="replay"
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="44-023"
        section="Closing"
        title={<>เคาน์เตอร์จริง กับสถานีในกราฟ</>}
        left={<>ผู้ตรวจเซ็นแล้วงานเดินต่อจากจุดเดิม</>}
        right={<>กราฟเริ่มสถานีนั้นใหม่ทั้งก้อน</>}
        takeaway={<>งานข้างเคียงจึงต้องอยู่หลัง interrupt() หรือรันซ้ำได้</>}
      />
      <Summary
        id="44-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>interrupt(payload) ในสถานี</>,
          <>อ่าน __interrupt__ {'[{ id, value }]'}</>,
          <>resume ด้วย Command ที่ thread เดิม</>,
          <>สถานีเริ่มใหม่ทั้งก้อน</>,
          <>Part 45: responseSchema</>,
        ]}
      />
      <Sources
        id="44-025"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/interrupts">LangGraph docs: Interrupts (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/interrupt">LangGraph API reference: interrupt (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/Command">LangGraph API reference: Command (reference.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop">LangChain docs: Human-in-the-loop (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
