import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Slip, type Row } from '../visuals/part-02';
import { PartMap, Terminal, TwoLoops } from '../visuals/part-07';
import { listings, meta, outputs, topics } from './part-07.data';

const OPEN = 'Opening';
const CLOSE = 'Closing';
const READ = 'รับคำถามจากคีย์บอร์ด';
const HIST = 'จำบทสนทนา';
const LOOP = 'สองลูปซ้อนกัน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

// The slip Part 2 drew: the same conversation the terminal shows, one row per message.
const SLIP: Row[] = [
  { role: 'system', text: 'ตอบสั้น ๆ' },
  { role: 'user', text: '5 * 7 เท่ากับเท่าไร' },
  { role: 'assistant', text: '5 × 7 = 35' },
  { role: 'user', text: 'บวก 3 อีก' },
];

export default function Part07() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="7-001"
        section={OPEN}
        title={<>แชทในเทอร์มินัล</>}
        body={<>จบ Part นี้ คุณได้โปรแกรมแชทที่พิมพ์คุยได้จริง จำบทสนทนา และคำนวณเลขด้วย tool</>}
      />
      <Explain
        id="7-002"
        section={OPEN}
        title={<>ทุก lesson ก่อนหน้ารันครั้งเดียวแล้วจบ</>}
        body={<>Part 1–6 เป็นสคริปต์: รัน → พิมพ์ผล → จบ ไม่มีใครพิมพ์ตอบกลางทาง</>}
        visual={<Terminal step="script" />}
      />
      <Explain
        id="7-003"
        section={OPEN}
        title={<>Part นี้โปรแกรมรอเราอยู่</>}
        body={<>เปิดค้างไว้ คุยได้หลายคำถาม ไม่ปิดตัวเองจนเราพิมพ์ exit</>}
        visual={<Terminal step="wait" />}
      />

      {/* ---------------- Topic 1: the keyboard ---------------- */}
      <Topic id="7-004" section={READ} topic="readline" title={<>รับคำถามจากคีย์บอร์ด</>} body={<>โปรแกรมหยุดรอจนเราพิมพ์ แล้วอ่านมาหนึ่งบรรทัด</>} visual={<Terminal step="read" />} />
      <Explain
        id="7-005"
        section={READ}
        phase="know"
        title={<>readline คือช่องอ่านทีละบรรทัด</>}
        body={<>เปิดช่องคู่: ด้านอ่านฟังคีย์บอร์ด (stdin), ด้านเขียนวาด prompt (stdout) — lesson 06 ใช้ตัวเดียวกันอ่านสตรีมคำตอบ</>}
        visual={<Terminal step="read" highlight="interface" />}
      />
      <Example
        id="7-006"
        section={READ}
        phase="know"
        title={<>โปรแกรมทดลอง: รอพิมพ์ได้</>}
        body={<>โปรแกรมทดลอง (ไม่อยู่ใน repo): วนถาม พิมพ์กลับ จนกว่าจะพิมพ์ exit</>}
        snippet="echo"
        lines={[[6, 6], [9, 12]]}
      />
      <Explain
        id="7-007"
        section={READ}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ readline</>}
        body={<>ตั้งแต่เปิดช่องถึงปิดช่อง — ทีละบรรทัดของ lesson</>}
        visual={<PartMap labels={['createInterface', 'question', 'ตรวจข้อความ', 'close']} />}
      />
      <Explain
        id="7-008"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 1: createInterface เปิดช่อง</>}
        body={<><C>input</C> คือ stdin ที่ฟังคีย์บอร์ด <C>output</C> คือ stdout ที่เขียน prompt และผลลัพธ์</>}
        visual={<Terminal step="read" highlight="interface" />}
      />
      <Explain
        id="7-009"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 2: question คืน Promise</>}
        body={<>ไม่ใช่ <C>prompt()</C> ที่คืน string ทันที — ต้อง <C>await</C>; ลืมแล้วได้ <C>TypeError: input.trim is not a function</C></>}
        visual={<Terminal step="read" highlight="prompt" />}
      />
      <Explain
        id="7-010"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 3: ตรวจข้อความก่อนส่ง</>}
        body={<><C>trim</C> แล้ว: ว่างก็ข้าม — ไม่ส่งข้อความเปล่าให้ครัว; <C>exit</C> หรือ <C>quit</C> ก็ break</>}
        visual={<Terminal step="read" highlight="typed" />}
      />
      <Explain
        id="7-011"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 4: ปิดช่องให้เรียบร้อย</>}
        body={<><C>Ctrl+D</C> ปิด stdin → <C>question</C> reject → <C>catch</C> แล้ว break; จบแล้ว <C>rl.close()</C> คืน stdin</>}
        visual={<Terminal step="closed" />}
      />
      <Code
        id="7-012"
        section={READ}
        phase="example"
        title={<>ตัวอย่างจริง: ลูปนอกรับคำถาม</>}
        body={<>สิบเอ็ดบรรทัดนี้คือหัวข้อนี้ทั้งหัวข้อ: ขอ input → ตรวจ → เก็บลง <C>messages</C></>}
        snippet="lesson"
        lines={[[76, 86]]}
      />
      <Explain
        id="7-013"
        section={READ}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>เรื่องเดียว อ่านแบบ อาการ → สาเหตุ → วิธีแก้ แล้วดูผลจริง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="7-014"
        section={READ}
        phase="watchout"
        title={<>ลืม try/catch: Ctrl+D แล้วตาย</>}
        symptom={<>ERR_USE_AFTER_CLOSE</>}
        cause={<>stdin ปิดแล้ว <C>question</C> ยังถูกเรียก</>}
        fix={<>ครอบ question ด้วย try/catch แล้ว break</>}
        visual={<Terminal step="closed" wrong />}
      />
      <Output
        id="7-015"
        section={READ}
        phase="watchout"
        title={<>ของจริง: stack ที่ได้</>}
        body={<>ส่งคำถามเข้าทาง stdin แล้วปิดทันที โปรแกรมจึงตายแบบนี้</>}
        notice={<>ตัดบรรทัด throw และ stack ที่เหลือออก (…)</>}
        snippet="crash"
      />

      {/* ---------------- Topic 2: the slip across turns ---------------- */}
      <Topic id="7-016" section={HIST} topic="history" title={<>จำบทสนทนา</>} body={<>จาก Part 2 — ที่นี่แค่ไม่ล้างใบสั่งทิ้ง</>} visual={<Terminal step="history" />} />
      <Explain
        id="7-017"
        section={HIST}
        phase="know"
        title={<>จาก Part 2: ใบสั่งหลายบรรทัด</>}
        body={<>Part 2 สอนแล้วว่า <C>messages</C> คือใบสั่งหลายบรรทัดที่ส่งทั้งก้อนทุกครั้ง — ที่นี่ใบสั่งอยู่ข้ามเทิร์น</>}
        visual={<Slip rows={SLIP} send />}
      />
      <Output
        id="7-018"
        section={HIST}
        phase="know"
        title={<>ผลจริง: ถามต่อได้เพราะใบสั่ง</>}
        body={<>เทิร์น 2 ไม่มีเลข 35 ในคำถาม แต่โมเดลรู้ เพราะใบสั่งพาไป</>}
        notice={<>ตัดเทิร์น 3 ที่ถามถึงบทสนทนาก่อนหน้าออก (…)</>}
        snippet="turns"
      />
      <Explain
        id="7-019"
        section={HIST}
        phase="parts"
        title={<>messages อยู่นอกลูป แล้ว push ทั้งสองฝั่ง</>}
        body={<>ประกาศครั้งเดียวก่อน <C>while</C>; ทุกเทิร์น push คำถามแล้ว push คำตอบ — สองใบไฮไลต์คือสิ่งที่ push</>}
        visual={<Slip rows={SLIP} highlight={[1, 2]} send />}
      />
      <Example
        id="7-020"
        section={HIST}
        phase="example"
        title={<>ตัวอย่างจริง: ใบสั่งยาวขึ้นทุกเทิร์น</>}
        body={<>โค้ดทดลอง (ไม่อยู่ใน repo) พิมพ์ <C>role</C> ของทุกใบหลังจบแต่ละคำถาม: 5 ใบ แล้วเป็น 9</>}
        snippet="history"
        lines={[[46, 46], [50, 50], [66, 66]]}
      />
      <Explain
        id="7-021"
        section={HIST}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>เรื่องเดียว: ประกาศ messages ผิดที่</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="7-022"
        section={HIST}
        phase="watchout"
        title={<>messages ในลูป: ลืมทุกเทิร์น</>}
        symptom={<>ถามต่อแล้วครัวตอบ "ต้องการบวก 3 เข้ากับเลขอะไร"</>}
        cause={<>สร้าง messages ใน while จึงเริ่มใหม่ทุกคำถาม</>}
        fix={<>ย้ายประกาศออกไปนอกลูป</>}
        visual={<Terminal step="forget" wrong />}
      />
      <Output
        id="7-023"
        section={HIST}
        phase="watchout"
        title={<>ของจริง: 35 หายไป</>}
        body={<>คำถามที่ 2 ไม่มี 35 ให้ใช้ ครัวจึงถามกลับ</>}
        snippet="noHistory"
      />

      {/* ---------------- Topic 3: the two loops ---------------- */}
      <Topic id="7-024" section={LOOP} topic="loops" title={<>สองลูปซ้อนกัน</>} body={<>ลูปนอกรอเรา ลูปในรอครัว</>} visual={<TwoLoops />} />
      <Explain
        id="7-025"
        section={LOOP}
        phase="know"
        title={<>คำถามหนึ่งข้อใช้หลายรอบก็ได้</>}
        body={<>ลูปนอกวนครั้งต่อคำถาม; ลูปในวนจนครัวตอบเป็นข้อความ ไม่ขอ <C>tool</C> แล้ว</>}
        visual={<TwoLoops step="inner" />}
      />
      <Code
        id="7-026"
        section={LOOP}
        phase="know"
        title={<>chat(): ที่เดียวที่ยิง request</>}
        body={<><C>model</C>, <C>messages</C>, <C>tools</C>, <C>tool_choice</C> (auto) และ <C>temperature</C> อยู่ในฟังก์ชันเดียว</>}
        snippet="lesson"
        lines={[[37, 47]]}
      />
      <Explain
        id="7-027"
        section={LOOP}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของลูปใน</>}
        body={<>ทุกคำถามใน CLI ผ่านสี่ชิ้นนี้</>}
        visual={<PartMap labels={['chat + tools', 'runTool', 'tool message', 'break']} />}
      />
      <Explain
        id="7-028"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 1: tools ไปกับทุก request</>}
        body={<><C>calculatorTool</C> ถูกส่งทุกครั้ง; <C>tool_choice</C> auto = ครัวเลือกเอง (เป็นค่าเริ่มต้นอยู่แล้ว)</>}
        visual={<TwoLoops step="request" />}
      />
      <Explain
        id="7-029"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 2: runTool รันโค้ดเรา</>}
        body={<>ชื่อไม่ใช่ <C>calculate</C> → คืน error; ไม่งั้น <C>JSON.parse</C> + zod แล้วเรียก <C>calculate</C></>}
        visual={<TwoLoops step="run" />}
      />
      <Explain
        id="7-030"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 3: ต่อท้ายสองใบ</>}
        body={<>ใบ assistant ที่มี <C>tool_calls</C> มาก่อน แล้วตามด้วย <C>role tool</C> ที่เขียน <C>tool_call_id</C> เดิม (ทวน Part 5)</>}
        visual={<TwoLoops step="slips" />}
      />
      <Explain
        id="7-031"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 4: หยุดเมื่อไม่มี tool_calls</>}
        body={<>ไม่มี <C>tool_calls</C> = คำตอบจริง พิมพ์แล้ว break กลับไปรอคำถามถัดไป</>}
        visual={<TwoLoops step="exit" />}
      />
      <Example
        id="7-032"
        section={LOOP}
        phase="example"
        title={<>ตัวอย่างจริง: 123 × 45</>}
        body={<>runTool พิมพ์ผลของฟังก์ชันเราเอง แล้วครัวจึงตอบ 5,535</>}
        snippet="lesson"
        lines={[[55, 61]]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="7-033"
        section={CLOSE}
        title={<>เพดานรอบอยู่ไหน</>}
        left={<>Part 5: ลูปมี <C>MAX_ROUNDS</C> 5 รอบ</>}
        right={<>CLI: <C>while (true)</C> ไม่มีเพดาน</>}
        takeaway={<>ไม่มีอะไรหยุดครัวที่ขอไม่หยุด — ใส่เพดานเองถ้าจะใช้จริง</>}
      />
      <Summary
        id="7-034"
        section={CLOSE}
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>รับคำถามด้วย <C>readline</C></>,
          <>ใบสั่งอยู่ข้ามเทิร์น</>,
          <>ต่อ tool loop เข้า CLI</>,
          <>ออกด้วย exit หรือ <C>Ctrl+D</C></>,
          <>ต่อไป: LangChain (<C>llm.invoke</C>)</>,
        ]}
      />
      <Sources
        id="7-035"
        section={CLOSE}
        title={<>แหล่งอ้างอิง</>}
        items={[
          <><A href="https://nodejs.org/api/readline.html">Node.js — readline: rl.question, rl.close(), the 'close' event (nodejs.org)</A></>,
          <><A href="https://platform.openai.com/docs/guides/function-calling">OpenAI — Function calling: tool_choice and running the tool (platform.openai.com)</A></>,
          <><A href="https://platform.openai.com/docs/guides/conversation-state">OpenAI — Conversation state: requests are independent and stateless (platform.openai.com)</A></>,
          <><A href="https://platform.openai.com/docs/api-reference/chat">OpenAI — API reference: messages, tool message (platform.openai.com)</A></>,
        ]}
      />
    </Deck>
  );
}
