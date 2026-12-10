import { A, Anatomy, C, Code, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { DecisionKeys, GateScene, SlipCard, ToolCards, TwoAnswers } from '../visuals/part-26';
import { listings, meta, outputs, topics } from './part-26.data';

const GATE = 'เคาน์เตอร์อนุมัติ: หยุดก่อนรัน tool';
const PAUSE = 'หยุดและจำ: ใบเบิกที่ค้างอยู่';
const RESUME = 'ให้ทำต่อ: approve / edit';
const REJECT = 'ไม่ให้รัน: reject / respond';

export default function Part26() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="26-001"
        section="Opening"
        title={<>ขออนุมัติก่อน agent ลงมือ</>}
        body={<>จบ Part นี้ agent จะหยุดรอผู้ตรวจเซ็นก่อนรัน tool ที่มีผลจริง และคุณสั่งต่อได้ทั้ง approve, edit, reject และ respond</>}
      />
      <Explain
        id="26-002"
        section="Opening"
        title={<>ตอนนี้ agent ลงมือเองทันทีที่ครัวขอ</>}
        body={<>Part 15: agent วนลูปเอง พอโมเดลขอใช้ tool มันก็รันให้เลย — ส่งอีเมลหรือลบข้อมูลจึงเกิดขึ้นจริงโดยไม่มีใครถาม</>}
        visual={<GateScene step="path" />}
      />
      <Explain
        id="26-003"
        section="Opening"
        title={<>แทรกจุดหยุดหนึ่งจุดก่อนถึง tool</>}
        body={<>middleware ชื่อ <C>humanInTheLoopMiddleware</C> วางจุดรอไว้บนทางนั้น: โมเดลขอ, ผู้ตรวจดู, แล้ว tool จึงรัน</>}
        visual={<GateScene step="gate" />}
      />

      {/* ---------------- Topic 1: the counter ---------------- */}
      <Topic id="26-004" section={GATE} topic="gate" title={<>เคาน์เตอร์อนุมัติ: หยุดก่อนรัน tool</>} body={<>human-in-the-loop: ให้ผู้ตรวจเซ็นก่อน tool รัน</>} visual={<GateScene step="people" />} />
      <Explain
        id="26-005"
        section={GATE}
        phase="know"
        title={<>tool อ่านข้อมูล กับ tool เปลี่ยนของจริง</>}
        body={<><C>get_weather</C> อ่านแล้วจบ ปล่อยผ่านได้; <C>send_email</C> หรือการลบข้อมูล ส่งผลจริงและย้อนยาก จึงควรให้ผู้ตรวจเซ็น</>}
        visual={<ToolCards />}
      />
      <Focus
        id="26-006"
        section={GATE}
        phase="know"
        title={<>ด่านทำงานเฉพาะเมื่อเสียบใน createAgent</>}
        body={<>สร้างเสร็จแล้วต้องใส่ใน <C>middleware: [...]</C> — ไม่เสียบ = ไม่มีอะไรหยุด และไม่มี error บอกด้วย</>}
      />
      <Explain
        id="26-007"
        section={GATE}
        phase="parts"
        title={<>interruptOn บอกว่า tool ไหนต้องขอ</>}
        body={<>ใส่ชื่อ tool เป็น key; ตัวที่ไม่อยู่ในรายการวิ่งผ่านเลย — ใส่ <C>true</C> = ขอทุกตัว, <C>false</C> = ไม่ขอเลย</>}
        visual={<GateScene step="rules" highlight="tools" />}
      />
      <Explain
        id="26-008"
        section={GATE}
        phase="parts"
        title={<>allowedDecisions ให้ปุ่มกับผู้ตรวจ</>}
        body={<>เลือกได้ว่าให้ตอบแบบไหน: approve, edit, reject, respond — <C>send_email</C> ในบทนี้เปิดสามแบบแรก</>}
        visual={<DecisionKeys on={['approve', 'edit', 'reject']} />}
      />
      <Explain
        id="26-009"
        section={GATE}
        phase="parts"
        title={<>description คือข้อความที่ผู้ตรวจอ่าน</>}
        body={<>บอกให้ชัดว่ากำลังจะเซ็นอะไร เช่น “ต้องอนุมัติก่อนส่งอีเมล” — ข้อความนี้ไปโผล่ในใบเบิกที่คนเห็น</>}
        visual={<GateScene step="rules" highlight="note" />}
      />
      <Code
        id="26-010"
        section={GATE}
        phase="example"
        title={<>สามชิ้นนี้อยู่ใน middleware ก้อนเดียว</>}
        body={<>สร้างครั้งเดียวตอนประกาศ แล้วส่งเข้า <C>createAgent</C> — เราไม่ต้องเรียกมันเองที่ไหน</>}
        snippet="lesson"
        lines={[[34, 41]]}
        highlight={[[36, 39]]}
      />
      <Code
        id="26-011"
        section={GATE}
        phase="example"
        title={<>เสียบ middleware และให้ลิ้นชัก</>}
        body={<><C>middleware: [hitlMiddleware]</C> เปิดด่าน; <C>checkpointer</C> คือที่เก็บงานตอนหยุด (Part 19)</>}
        snippet="lesson"
        lines={[[43, 45], [48, 50]]}
        highlight={[[48, 49]]}
      />

      {/* ---------------- Topic 2: the pause ---------------- */}
      <Topic id="26-012" section={PAUSE} topic="pause" title={<>หยุดและจำ: ใบเบิกที่ค้างอยู่</>} body={<>โค้ดหยุดกลางทาง แต่ state ไม่หาย</>} visual={<GateScene step="paused" highlight="slip" />} />
      <Explain
        id="26-013"
        section={PAUSE}
        phase="know"
        title={<>invoke คืน __interrupt__ แทนคำตอบ</>}
        body={<>agent หยุดก่อนถึง tool; tool ยังไม่รัน; งานที่ค้างถูกเก็บไว้ให้เรียกต่อ — ไม่ใช่ error</>}
        visual={<GateScene step="paused" highlight="flag" />}
      />
      <Output
        id="26-014"
        section={PAUSE}
        phase="know"
        title={<>ผลจริง: ใบเบิกที่รออยู่บนเคาน์เตอร์</>}
        body={<><C>actionRequests</C> = สิ่งที่โมเดลขอ; <C>reviewConfigs</C> = คำตอบที่ผู้ตรวจมีให้เลือก</>}
        notice={<>ตัดบรรทัดนอกสุดและย่อบรรทัดให้สั้นลง (…)</>}
        snippet="interrupt"
      />
      <Explain
        id="26-015"
        section={PAUSE}
        phase="parts"
        title={<>actionRequests: หนึ่งใบมีสามช่อง</>}
        body={<><C>name</C> = tool ที่ขอ, <C>args</C> = ของที่ขอ, <C>description</C> = ข้อความถึงผู้ตรวจ</>}
        visual={<SlipCard />}
      />
      <Explain
        id="26-016"
        section={PAUSE}
        phase="parts"
        title={<>reviewConfigs บอกว่าตรงนี้ตอบอะไรได้</>}
        body={<>หนึ่งคู่ต่อหนึ่งใบเบิก: <C>actionName</C> กับ <C>allowedDecisions</C> — เอาไปสร้างปุ่มให้ผู้ตรวจ</>}
      />
      <Explain
        id="26-017"
        section={PAUSE}
        phase="parts"
        title={<>งานที่ค้างอยู่ในลิ้นชักตามเลขโต๊ะ</>}
        body={<>resume ต้องใช้ <C>thread_id</C> เดิม ไม่งั้นคำตอบไปคนละช่อง (Part 20)</>}
        visual={<GateScene step="paused" highlight="drawer" />}
      />
      <Code
        id="26-018"
        section={PAUSE}
        phase="example"
        title={<>เรียกครั้งแรก: หยุด แล้วอ่านใบเบิก</>}
        body={<>invoke ตามปกติ; งานหยุดที่ด่าน แล้ว <C>console.dir</C> พิมพ์ทั้งใบออกมาให้ดู</>}
        snippet="lesson"
        lines={[[55, 65]]}
        highlight={[[64, 65]]}
      />
      <Error
        id="26-019"
        section={PAUSE}
        phase="watchout"
        title={<>ลืม checkpointer: หยุดไม่ได้เลย</>}
        symptom={<>Error: No checkpointer set</>}
        cause={<>ด่านต้องเก็บ state ตอนหยุด — ไม่มีที่เก็บ</>}
        fix={<>ใส่ <C>MemorySaver</C> หรือ Postgres ใน <C>createAgent</C></>}
        visual={<GateScene step="noDrawer" />}
      />
      <Output
        id="26-020"
        section={PAUSE}
        phase="watchout"
        title={<>ผลจริง: error ตั้งแต่ invoke ครั้งแรก</>}
        body={<>ไม่มีอะไรถูกเก็บ และ tool ไม่รัน — ยังไปไม่ถึงจุดหยุด</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeA"
      />

      {/* ---------------- Topic 3: resume ---------------- */}
      <Topic id="26-021" section={RESUME} topic="resume" title={<>ให้ทำต่อ: approve / edit</>} body={<>ตอบกลับที่โต๊ะเดิม</>} visual={<GateScene step="resume" />} />
      <Explain
        id="26-022"
        section={RESUME}
        phase="know"
        title={<>resume คือเรียกซ้ำที่ thread_id เดิม</>}
        body={<>ส่ง <C>new Command({'{ resume }'})</C> เข้า <C>agent.invoke</C> พร้อม config เดิม; agent ทำงานต่อจากจุดที่หยุด</>}
        visual={<GateScene step="resume" />}
      />
      <Anatomy
        id="26-023"
        section={RESUME}
        phase="know"
        title={<>สั่งต่อหนึ่งครั้งมีอะไรบ้าง</>}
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
        items={[<>คำสั่งที่ส่งกลับโต๊ะเดิม</>, <>ช่องคำตอบของผู้ตรวจ</>, <>หนึ่งคำตอบต่อหนึ่งใบเบิก</>, <>คำตอบใบนี้: ให้รันตามใบเดิม</>]}
      />
      <Explain
        id="26-024"
        section={RESUME}
        phase="parts"
        title={<>ให้ทำต่อมีสองแบบ: approve กับ edit</>}
        body={<>approve = รันตามใบเดิม; edit = แก้ใบเบิกก่อนรัน — อีกสองปุ่มไม่ให้ tool ทำงาน</>}
        visual={<DecisionKeys on={['approve', 'edit']} />}
      />
      <Example
        id="26-025"
        section={RESUME}
        phase="example"
        title={<>approve: รันตาม args ที่โมเดลขอ</>}
        body={<>ส่ง decisions หนึ่งใบไปที่ thread เดิม แล้ว agent ทำงานต่อจนจบ — อีเมลถูกส่งจริง</>}
        snippet="approveRun"
        lines={[[68, 73]]}
        highlight={[[69, 69]]}
      />
      <Code
        id="26-026"
        section={RESUME}
        phase="example"
        title={<>edit: ส่ง editedAction กลับไปแทน</>}
        body={<>ต้องมีทั้ง <C>name</C> และ <C>args</C> ใหม่; args คือของที่ tool จะใช้จริง</>}
        snippet="lesson"
        lines={[[94, 103]]}
        highlight={[[96, 97]]}
      />
      <Output
        id="26-027"
        section={RESUME}
        phase="example"
        title={<>ผลจริง: ส่งไป bob ไม่ใช่ alice</>}
        body={<>tool รันด้วย args ที่ผู้ตรวจแก้ และโมเดลรายงานตามที่รันจริง</>}
        notice={<>ตัดคำตอบที่เหลือและย่อบรรทัด (…)</>}
        snippet="editFinal"
      />
      <Error
        id="26-028"
        section={RESUME}
        phase="watchout"
        title={<>resume ผิด thread: ไม่มีอะไรเกิดขึ้น</>}
        symptom={<>ไม่มี error แต่ผลว่างและ tool ไม่รัน</>}
        cause={<>Command ไปถึงโต๊ะที่ไม่มีงานค้าง</>}
        fix={<>ใช้ <C>config</C> กับ <C>thread_id</C> ชุดเดิมทุกครั้ง</>}
      />
      <Output
        id="26-029"
        section={RESUME}
        phase="watchout"
        title={<>ผลจริง: resumed at table-b ได้ undefined</>}
        body={<>โต๊ะใหม่ไม่มีงานค้าง จึงไม่มีข้อความให้อ่าน</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 4: reject and respond ---------------- */}
      <Topic id="26-030" section={REJECT} topic="reject" title={<>ไม่ให้รัน: reject / respond</>} body={<>สองคำตอบที่ tool ไม่ได้ทำงาน</>} visual={<TwoAnswers />} />
      <Compare
        id="26-031"
        section={REJECT}
        phase="know"
        title={<>reject กับ respond ต่างกันตรงไหน</>}
        left={<><C>reject</C>: ไม่ให้ทำ พร้อมบอกเหตุผล</>}
        right={<><C>respond</C>: คนตอบแทน tool</>}
        takeaway={<>ทั้งคู่ tool ไม่รัน; respond เฉพาะ tool ที่ถามผู้ใช้</>}
      />
      <Anatomy
        id="26-032"
        section={REJECT}
        phase="parts"
        title={<>reject: ไม่รัน แล้วบอกเหตุผลกลับ</>}
        body={<>ครัวได้ข้อความนี้แทนผลของ tool จึงรู้ว่าถูกปฏิเสธ ไม่ใช่พัง</>}
        pieces={[
          { text: '{ ' },
          { text: 'type: "reject"', n: 1 },
          { text: ', ' },
          { text: 'message', n: 2 },
          { text: ': "ยังไม่ต้องส่ง" }' },
        ]}
        items={[<>บอกว่าไม่ให้ทำ</>, <>เหตุผลที่ครัวได้อ่าน</>]}
      />
      <Output
        id="26-033"
        section={REJECT}
        phase="parts"
        title={<>ผลจริง: ปฏิเสธแล้วอีเมลไม่ออก</>}
        body={<>tool ไม่รัน; โมเดลรายงานว่ายังไม่ส่งและรอเจ้าของร้านยืนยัน</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดคำตอบที่เหลือ (…)</>}
        snippet="probeD"
      />
      <Code
        id="26-034"
        section={REJECT}
        phase="parts"
        title={<>respond: คนตอบแทน tool</>}
        body={<><C>message</C> บังคับ และกลายเป็นผลสำเร็จของ tool — ใช้กับ <C>ask_user</C> ไม่ใช่ tool ที่มีผลจริง</>}
        snippet="lesson"
        lines={[[153, 160]]}
        highlight={[[156, 156]]}
      />
      <Output
        id="26-035"
        section={REJECT}
        phase="example"
        title={<>ผลจริง: ask_user ไม่ถูกเรียก</>}
        body={<>คำตอบของคนกลายเป็นผลของ tool; โมเดลอ่านแล้วตอบต่อ</>}
        notice={<>ตัดคำตอบที่เหลือ (…)</>}
        snippet="respondRun"
      />
      <Error
        id="26-036"
        section={REJECT}
        phase="watchout"
        title={<>เอา respond ไปปฏิเสธ: โมเดลคิดว่าสำเร็จ</>}
        symptom={<>โมเดลบอกส่งอีเมลแล้ว ทั้งที่ tool ไม่รัน</>}
        cause={<><C>respond</C> คือผลสำเร็จแทน tool ไม่ใช่คำปฏิเสธ</>}
        fix={<>ถ้าไม่ให้ทำ ใช้ <C>reject</C></>}
      />
      <Output
        id="26-037"
        section={REJECT}
        phase="watchout"
        title={<>ผลจริง: final บอกส่งแล้ว แต่ tool ran: 0</>}
        body={<>tool ไม่ถูกเรียก; โมเดลพูดตามข้อความ respond ที่คนใส่เข้าไป</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด (…)</>}
        snippet="probeC"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="26-038"
        section="Closing"
        title={<>เซ็นทุก tool หรือเฉพาะที่เปลี่ยนของจริง</>}
        left={<>ทุก tool: ปลอดภัย แต่ต้องกดทุกครั้ง</>}
        right={<>เฉพาะที่เปลี่ยน: เร็ว แต่ลืมชื่อก็รันเอง</>}
        takeaway={<>ย้อนกลับไม่ได้ → ใส่ใน <C>interruptOn</C></>}
      />
      <Summary
        id="26-039"
        section="Closing"
        title={<>คุณทำได้แล้ว</>}
        items={[
          <>ตั้ง HITL ใน <C>createAgent</C></>,
          <>อ่าน <C>__interrupt__</C></>,
          <>resume ที่ <C>thread_id</C> เดิม</>,
          <>เลือก approve / edit / reject / respond</>,
          <>ต่อไป Part 27: middleware เอง</>,
        ]}
      />
      <Sources
        id="26-040"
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
