import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { PauseDesk, PartStack } from '../visuals/part-44';
import { listings, meta, outputs, topics } from './part-44.data';

const PAUSE = 'interrupt(): หยุดแล้วถาม';
const RESUME = 'resume: ส่งคำตอบกลับเข้าสถานีเดิม';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part44() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="44-001"
        section="Opening"
        title={<>หยุดกราฟกลางทางด้วย interrupt()</>}
        body={<>จบ Part นี้ คุณสั่งให้กราฟหยุดถามกลางทาง รับคำถามออกมา และส่งคำตอบกลับเข้าสถานีเดิมได้</>}
      />
      <Explain
        id="44-002"
        section="Opening"
        title={<>Part 26: เคาน์เตอร์ HITL หยุด agent ก่อนรัน tool</>}
        body={<>เบื้องหลังเคาน์เตอร์นั้นคือ <C>interrupt()</C>: กราฟหยุดที่จุดหนึ่งแล้วส่งคำถามออกมาให้ผู้ตรวจตอบ</>}
        visual={<PauseDesk step="agent" />}
      />
      <Explain
        id="44-003"
        section="Opening"
        title={<>Part นี้: วางจุดหยุดเองในกราฟ</>}
        body={<>กราฟของเราไม่มีเคาน์เตอร์สำเร็จรูป เราจะวาง <C>interrupt()</C> ไว้ในสถานีเอง แล้วจัดการหยุดกับตอบเอง</>}
        visual={<PauseDesk step="line" />}
      />

      {/* ---------------- Topic 1: pause ---------------- */}
      <Topic id="44-004" section={PAUSE} topic="pause" title={<>interrupt(): หยุดแล้วถาม</>} body={<>กราฟหยุดที่สถานี และยกคำถามออกมาให้ผู้ตรวจ</>} visual={<PauseDesk step="pause" />} />
      <Explain
        id="44-005"
        section={PAUSE}
        phase="know"
        title={<>interrupt() คือป้ายหยุดที่ยกคำถามออกมา</>}
        body={<>เรียกในสถานี กราฟหยุดตรงนั้นทันที; ค่าที่ใส่เข้าไป (<C>payload</C>) ถูกส่งออกมาให้โค้ดนอกกราฟเห็น</>}
        visual={<PauseDesk step="pause" highlight="card" />}
      />
      <Code
        id="44-006"
        section={PAUSE}
        phase="know"
        title={<>สถานีที่หยุดถาม</>}
        body={<>ในสถานี approval เรียก <C>interrupt({'{ question, current }'})</C>; ค่าที่ได้คืนมาคือคำตอบตอน resume</>}
        snippet="lesson"
        lines={[[26, 33]]}
      />
      <Explain
        id="44-007"
        section={PAUSE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการหยุดถาม</>}
        body={<>คำถามที่ส่งเข้าไป, ใบคำถามที่ส่งออกมา, และลิ้นชักที่จำจุดหยุด</>}
        visual={<PartStack steps={['1 interrupt(payload)', '2 __interrupt__', '3 checkpointer + thread_id']} />}
      />
      <Explain
        id="44-008"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 1: interrupt(payload)</>}
        body={<>payload เก็บได้ทุกค่าที่ JSON เก็บได้: ข้อความ ตัวเลข หรือ object; มันคือคำถาม ไม่ใช่คำตอบ</>}
        visual={<PauseDesk step="pause" highlight="payload" />}
      />
      <Explain
        id="44-009"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 2: __interrupt__ บนผลลัพธ์</>}
        body={<>ผลของ invoke ตอนหยุดมี <C>__interrupt__</C> เป็น array ของ <C>{'{ id, value }'}</C>; <C>value</C> คือ payload ตรง ๆ; <C>id</C> คือเลขใบคำถาม</>}
        visual={<PauseDesk step="pause" highlight="result" />}
      />
      <Explain
        id="44-010"
        section={PAUSE}
        phase="parts"
        title={<>ชิ้นที่ 3: checkpointer + thread_id</>}
        body={<>ที่จำจุดหยุด (Part 41); <C>getState(config).next</C> = <C>{'[\'approval\']'}</C> บอกว่าค้างที่สถานีไหน; ไม่มีลิ้นชัก = หยุดไม่ได้</>}
        visual={<PauseDesk step="pause" highlight="drawer" />}
      />
      <Example
        id="44-011"
        section={PAUSE}
        phase="example"
        title={<>รันจริง: หยุดที่ approval</>}
        body={<>กราฟจากสไลด์ก่อนถูกเรียกครั้งแรกแล้วหยุด; ผลจริงด้านขวาคือสิ่งที่ invoke คืนมา</>}
        snippet="paused"
        lines={[[41, 42], [44, 45]]}
        notice={<>ผลรันจริง lesson 49 — ตัดด้วย …; id ต่างทุกครั้ง</>}
      />
      <Explain
        id="44-012"
        section={PAUSE}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่กราฟไม่หยุดจริง</>}
        body={<>ลืมลิ้นชัก (ทวน Part 26) และ try/catch กลืนการหยุด; อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="44-013"
        section={PAUSE}
        phase="watchout"
        title={<>เหมือน Part 26: ลืม checkpointer = หยุดไม่ได้</>}
        symptom={<>Error: No checkpointer set</>}
        cause={<><C>compile()</C> ไม่มีที่เก็บ state</>}
        fix={<><C>.compile({'{ checkpointer }'})</C></>}
        visual={<PauseDesk step="noSaver" />}
      />
      <Error
        id="44-014"
        section={PAUSE}
        phase="watchout"
        title={<>try/catch กลืนการหยุด</>}
        symptom={<>กราฟเดินถึง END ไม่มี <C>__interrupt__</C></>}
        cause={<><C>interrupt</C> หยุดด้วยการ throw <C>GraphInterrupt</C></>}
        fix={<>อย่าห่อด้วย <C>try/catch</C></>}
        visual={<PauseDesk step="tryCatch" />}
      />
      <Output
        id="44-015"
        section={PAUSE}
        phase="watchout"
        title={<>ของจริง: จับ GraphInterrupt แล้วกราฟจบ</>}
        body={<>ผลลัพธ์มี <C>approved: false</C> และไม่มี <C>__interrupt__</C></>}
        snippet="tryCatch"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: resume ---------------- */}
      <Topic id="44-016" section={RESUME} topic="resume" title={<>resume: ส่งคำตอบกลับ</>} body={<>Command พาคำตอบกลับเข้าสถานีเดิม แล้วกราฟทำสถานีนั้นใหม่</>} visual={<PauseDesk step="resume" />} />
      <Explain
        id="44-017"
        section={RESUME}
        phase="know"
        title={<>Command({'{ resume }'}) คือใบตอบกลับ</>}
        body={<><C>graph.invoke(new Command({'{ resume: true }'}), config)</C>; Command ตัวเดียวกับ Part 40 แต่คราวนี้ใช้ช่อง <C>resume</C></>}
        visual={<PauseDesk step="resume" highlight="command" />}
      />
      <Explain
        id="44-018"
        section={RESUME}
        phase="know"
        title={<>สถานีเดิมเริ่มใหม่ทั้งก้อน</>}
        body={<>กราฟไม่ได้ทำต่อจากบรรทัด interrupt — มันเรียกฟังก์ชันสถานีใหม่ตั้งแต่บรรทัดแรก; <C>interrupt()</C> จึงคืนคำตอบแทนการหยุด</>}
        visual={<PauseDesk step="replay" />}
      />
      <Explain
        id="44-019"
        section={RESUME}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ resume</>}
        body={<>ใบตอบกลับ, เลขลิ้นชักเดิม, และการเริ่มสถานีใหม่</>}
        visual={<PartStack steps={['1 Command({ resume })', '2 thread_id เดิม', '3 สถานีเริ่มใหม่']} />}
      />
      <Explain
        id="44-020"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 1: Command({'{ resume }'})</>}
        body={<>Command ตัวเดียวกับ Part 40 แต่แบบ resume ส่งจากนอกกราฟเข้า invoke; <C>{'{}'}</C> ธรรมดา = กราฟถามซ้ำ</>}
        visual={<PauseDesk step="resume" highlight="command" />}
      />
      <Explain
        id="44-021"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 2: thread_id เดิม</>}
        body={<>thread_id คือเลขลิ้นชัก; resume ต้องเข้าช่องเดิม ผิดช่อง = เงียบ เหมือน Part 26</>}
        visual={<PauseDesk step="wrongThread" />}
      />
      <Explain
        id="44-022"
        section={RESUME}
        phase="parts"
        title={<>ชิ้นที่ 3: ผลข้างเคียงก่อน interrupt</>}
        body={<>โค้ดก่อน <C>interrupt()</C> รันอีกรอบทุกครั้งที่ resume; ผลข้างเคียงต้องอยู่หลัง interrupt หรือทำให้รันซ้ำได้</>}
        visual={<PauseDesk step="replay" highlight="before" />}
      />
      <Example
        id="44-023"
        section={RESUME}
        phase="example"
        title={<>รันจริง: pause → resume</>}
        body={<>invoke ครั้งแรกหยุด ครั้งที่สองส่ง <C>Command({'{ resume: true }'})</C> แล้วได้ <C>approved: true</C></>}
        snippet="resumed"
        lines={[[47, 53]]}
        notice={<>ผลรันจริง lesson 49 — ต่อจาก invoke แรกในสไลด์ก่อน</>}
      />
      <Explain
        id="44-024"
        section={RESUME}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่คำตอบไม่ถึงสถานี</>}
        body={<>ส่ง <C>{'{}'}</C> แทน Command และผลข้างเคียงที่รันซ้ำ; อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="44-025"
        section={RESUME}
        phase="watchout"
        title={<>ส่ง {'{}'} แทน Command: กราฟถามซ้ำ</>}
        symptom={<><C>__interrupt__</C> ใบใหม่ id ใหม่</>}
        cause={<><C>{'{}'}</C> ไม่มีค่า resume</>}
        fix={<><C>new Command({'{ resume }'})</C></>}
        visual={<PauseDesk step="plainInput" />}
      />
      <Output
        id="44-026"
        section={RESUME}
        phase="watchout"
        title={<>ของจริง: id เปลี่ยน แปลว่ายังไม่ตอบ</>}
        body={<>สอง invoke ด้วย <C>{'{}'}</C> ได้คำถามคนละใบ; ยังไม่มีคำตอบถูกส่งกลับ</>}
        snippet="plainInput"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="44-027"
        section={RESUME}
        phase="watchout"
        title={<>ผลข้างเคียงก่อน interrupt รันซ้ำ</>}
        symptom={<>แถว/ไฟล์/อีเมลซ้ำ</>}
        cause={<>สถานีเริ่มใหม่ทั้งก้อน</>}
        fix={<>ย้ายไปหลัง interrupt หรือทำให้รันซ้ำได้</>}
        visual={<PauseDesk step="replay" />}
      />
      <Output
        id="44-028"
        section={RESUME}
        phase="watchout"
        title={<>ของจริง: สถานีเริ่ม 2 ครั้ง</>}
        body={<>log start #1 กับ #2 คือโค้ดก่อน interrupt รันซ้ำ; คำตอบมาถึงครั้งที่สอง</>}
        snippet="replay"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="44-029"
        section="Closing"
        title={<>HITL ของ agent กับ interrupt ที่ประกอบเอง</>}
        left={<><C>agent</C>: middleware หยุดให้</>}
        right={<>กราฟ: เราเรียก <C>interrupt()</C> เอง</>}
        takeaway={<>กลไกข้างในเดียวกัน: <C>__interrupt__</C> + Command + thread เดิม</>}
      />
      <Summary
        id="44-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>วาง <C>interrupt(payload)</C></>,
          <>อ่าน <C>__interrupt__</C></>,
          <>resume ด้วย <C>Command</C> บน thread เดิม</>,
          <>รู้ว่าสถานีเริ่มใหม่</>,
          <>ต่อไป Part 45: responseSchema</>,
        ]}
      />
      <Sources
        id="44-031"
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
