import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { ClosePaths, History, Readline, ReadlineParts, Terminal, TwoLoops } from '../visuals/part-07';
import { listings, meta, outputs, topics } from './part-07.data';

const READ = 'รับคำถามจากคีย์บอร์ด';
const HIST = 'จำบทสนทนา';
const LOOP = 'สองลูปซ้อนกัน';

export default function Part07() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="7-001"
        section="Opening"
        title={<>แชทในเทอร์มินัล</>}
        body={<>จบ Part นี้ คุณได้โปรแกรมแชทที่พิมพ์คุยได้จริง จำบทสนทนา และคำนวณเลขด้วย tool</>}
      />
      <Explain
        id="7-002"
        section="Opening"
        title={<>ทุก lesson ก่อนหน้ารันครั้งเดียวแล้วจบ</>}
        body={<>Part 1–6 รันครั้งเดียว: สั่ง → รอผล → พิมพ์ → จบ ระหว่างรันเราไม่ได้พิมพ์อะไรเลย</>}
        visual={<Terminal step="script" />}
      />
      <Explain
        id="7-003"
        section="Opening"
        title={<>Part นี้โปรแกรมรอเราอยู่</>}
        body={<>เปิดค้างไว้ คุยได้หลายคำถาม ไม่ปิดตัวเองจนเราพิมพ์ exit</>}
        visual={<Terminal step="wait" />}
      />

      {/* ---------------- Topic 1: the keyboard ---------------- */}
      <Topic
        id="7-004"
        section={READ}
        topic="readline"
        title={<>รับคำถามจากคีย์บอร์ด</>}
        body={<>โปรแกรมหยุดรอจนเราพิมพ์ แล้วอ่านมาหนึ่งบรรทัด</>}
        visual={<Readline />}
      />
      <Explain
        id="7-005"
        section={READ}
        phase="know"
        title={<>readline คือช่องอ่านทีละบรรทัด</>}
        body={<>เปิดช่องคู่: ด้านอ่านฟังคีย์บอร์ด (stdin) ด้านเขียนคำนำหน้าออกจอ (stdout) — Part 6 ใช้ตัวนี้แยกสาย SSE เป็นบรรทัด</>}
        visual={<Readline />}
      />
      <Example
        id="7-006"
        section={READ}
        phase="know"
        title={<>โปรแกรมทดลอง: รอพิมพ์ได้</>}
        body={<>เปิดช่องครั้งเดียว แล้ววนถาม–ตอบจนพิมพ์ exit — ยังไม่ต้องมีครัวเลย</>}
        notice={<>โปรแกรมทดลอง (ไม่อยู่ใน repo)</>}
        snippet="echo"
        lines={[[6, 6], [10, 12]]}
      />
      <Explain
        id="7-007"
        section={READ}
        phase="parts"
        title={<>สี่ชิ้นของ readline</>}
        body={<>จากเปิดช่องถึงปิดช่อง — เรียงตามลำดับที่ใช้จริง</>}
        visual={<ReadlineParts />}
      />
      <Explain
        id="7-008"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 1: createInterface เปิดช่อง</>}
        body={<><C>input</C> คือ stdin ที่ฟังคีย์บอร์ด <C>output</C> คือ stdout ที่เขียนคำนำหน้าและผลลัพธ์ — เปิดครั้งเดียวก่อนลูป</>}
        visual={<Readline highlight="channel" />}
      />
      <Explain
        id="7-009"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 2: question คืน Promise</>}
        body={<><C>readline/promises</C> ทำให้ <C>rl.question()</C> คืน Promise ต้อง <C>await</C> ถึงได้ string — ลืม await แล้ว <C>.trim()</C> พังทันที</>}
        visual={<Readline highlight="promise" />}
      />
      <Code
        id="7-010"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 3: ตรวจข้อความก่อนส่ง</>}
        body={<><C>trim</C> ตัดช่องว่างหัวท้าย; ว่างก็ <C>continue</C> ไม่ส่งให้ครัว; <C>exit</C> หรือ <C>quit</C> ก็ break</>}
        snippet="lesson"
        lines={[[80, 80], [85, 86]]}
      />
      <Explain
        id="7-011"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 4: ปิดช่องให้เรียบร้อย</>}
        body={<><C>Ctrl+D</C> ปิด stdin → <C>question</C> โยน error → <C>catch</C> แล้ว break; ออกจากลูปแล้วเรียก <C>rl.close()</C> คืน stdin</>}
        visual={<ClosePaths />}
      />
      <Code
        id="7-012"
        section={READ}
        phase="example"
        title={<>ตัวอย่างจริง: while รับคำถาม</>}
        body={<>while ของ lesson: ขอ input → trim → ว่างข้าม → exit ออก — คำถามอยู่ใน try/catch</>}
        snippet="lesson"
        lines={[[76, 86]]}
      />
      <Error
        id="7-013"
        section={READ}
        phase="watchout"
        title={<>ลืม try/catch: Ctrl+D แล้วตาย</>}
        symptom={<>ERR_USE_AFTER_CLOSE</>}
        cause={<><C>Ctrl+D</C> ปิด stdin แล้ว question ที่รออยู่โยน error</>}
        fix={<>ครอบ question ด้วย try/catch แล้ว break</>}
        visual={<ClosePaths broken />}
      />
      <Output
        id="7-014"
        section={READ}
        phase="watchout"
        title={<>ของจริง: stack ที่ได้</>}
        body={<>พิมพ์คำถามแล้วปิด stdin ทันที โปรแกรมจึงตายแบบนี้</>}
        notice={<>ตัดบรรทัด throw และ stack ที่เหลือออก (…)</>}
        snippet="crash"
      />
      <Error
        id="7-015"
        section={READ}
        phase="watchout"
        title={<>ลืม await แล้ว .trim() พัง</>}
        symptom={<>TypeError: input.trim is not a function</>}
        cause={<>question คืน Promise ไม่ใช่ string</>}
        fix={<>await question(...) แล้วค่อย .trim()</>}
      />

      {/* ---------------- Topic 2: the slip across turns ---------------- */}
      <Topic
        id="7-016"
        section={HIST}
        topic="history"
        title={<>จำบทสนทนา</>}
        body={<>จาก Part 2 — ที่นี่แค่ไม่ล้างใบสั่งทิ้ง</>}
        visual={<History step="turn1" />}
      />
      <Explain
        id="7-017"
        section={HIST}
        phase="know"
        title={<>จาก Part 2: ใบสั่งหลายบรรทัด</>}
        body={<>Part 2 สอนแล้วว่า <C>messages</C> คือใบสั่งที่ส่งทั้งก้อนทุกครั้ง — ที่นี่ใบสั่งเดิมอยู่ต่อ ไม่ถูกสร้างใหม่ทุกคำถาม</>}
        visual={<History step="turn1" />}
      />
      <Output
        id="7-018"
        section={HIST}
        phase="know"
        title={<>ผลจริง: ถามต่อได้เพราะใบสั่ง</>}
        body={<>เทิร์น 2 (คำถามที่สอง) ไม่มีเลข 35 ในคำถาม แต่โมเดลรู้ เพราะใบสั่งพาไป</>}
        notice={<>ตัดเทิร์น 3 ที่ถามถึงบทสนทนาก่อนหน้าออก (…)</>}
        snippet="turns"
      />
      <Explain
        id="7-019"
        section={HIST}
        phase="parts"
        title={<>messages อยู่นอกลูป แล้วโตขึ้นทุกเทิร์น</>}
        body={<>หลังคำถามที่ 2 มี 9 ใบ: 5 ใบเดิม + 4 ใบใหม่ของเทิร์น 2 — ไม่มีใบไหนถูกล้าง</>}
        visual={<History step="turn2" />}
      />
      <Code
        id="7-020"
        section={HIST}
        phase="parts"
        title={<>จุดที่ 1: ประกาศ messages นอกลูป</>}
        body={<>ประกาศครั้งเดียวก่อน <C>while</C> พร้อม system ใบแรก — ถ้าอยู่ในลูป ทุกคำถามจะเริ่มจากศูนย์</>}
        snippet="lesson"
        lines={[[66, 72]]}
      />
      <Code
        id="7-021"
        section={HIST}
        phase="parts"
        title={<>จุดที่ 2: push ทั้งสองฝั่ง</>}
        body={<>push คำถามลง <C>messages</C> ก่อน แล้ว push assistant ทุกใบที่ <C>chat()</C> คืนมา — ใบสั่งจึงโตทั้งสองทาง</>}
        snippet="lesson"
        lines={[[88, 94]]}
        highlight={[[88, 88], [94, 94]]}
      />
      <Example
        id="7-022"
        section={HIST}
        phase="example"
        title={<>ตัวอย่างจริง: ใบสั่งยาวขึ้นทุกเทิร์น</>}
        body={<>หลังคำถามที่ 1 มี 5 ใบ; หลังคำถามที่ 2 เพิ่มอีก 4 เป็น 9 ใบ</>}
        notice={<>โปรแกรมทดลอง (ไม่อยู่ใน repo)</>}
        snippet="history"
        lines={[[46, 46], [50, 50], [66, 66]]}
      />
      <Error
        id="7-023"
        section={HIST}
        phase="watchout"
        title={<>messages ในลูป: ลืมทุกเทิร์น</>}
        symptom={<>ครัวตอบ &quot;ต้องการบวก 3 เข้ากับเลขอะไร&quot;</>}
        cause={<>สร้าง <C>messages</C> ใน <C>while</C> จึงเริ่มใหม่</>}
        fix={<>ย้ายประกาศออกไปนอกลูป</>}
        visual={<History step="reset" />}
      />
      <Output
        id="7-024"
        section={HIST}
        phase="watchout"
        title={<>ของจริง: 35 หายไป</>}
        body={<>คำถามที่ 2 ไม่มี 35 ให้ใช้ ครัวจึงถามกลับ</>}
        snippet="noHistory"
      />

      {/* ---------------- Topic 3: the two loops ---------------- */}
      <Topic
        id="7-025"
        section={LOOP}
        topic="loops"
        title={<>สองลูปซ้อนกัน</>}
        body={<>ลูปนอกรอเรา ลูปในรอครัว</>}
        visual={<TwoLoops />}
      />
      <Explain
        id="7-026"
        section={LOOP}
        phase="know"
        title={<>คำถามหนึ่งข้อใช้หลายรอบก็ได้</>}
        body={<>ลูปนอกวนครั้งต่อคำถาม; ลูปในวนจนครัวตอบเป็นข้อความ ไม่ขอ tool แล้ว — หนึ่งรอบคือเรียกโมเดลหนึ่งครั้ง</>}
        visual={<TwoLoops highlight="inner" />}
      />
      <Code
        id="7-027"
        section={LOOP}
        phase="know"
        title={<>chat(): ที่เดียวที่ยิง request</>}
        body={<><C>model</C>, <C>messages</C>, <C>tools</C>, <C>tool_choice</C> (auto) และ <C>temperature</C> อยู่ในฟังก์ชันเดียว</>}
        snippet="lesson"
        lines={[[37, 47]]}
      />
      <Explain
        id="7-028"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 1: tools ไปกับทุก request</>}
        body={<>การ์ดเครื่องคิดเลข <C>calculatorTool</C> ถูกส่งทุกครั้ง; <C>tool_choice</C> auto = ครัวเลือกเอง (เป็นค่าเริ่มต้นอยู่แล้ว)</>}
        visual={<TwoLoops highlight="tools" />}
      />
      <Code
        id="7-029"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 2: runTool รันโค้ดเรา</>}
        body={<>ชื่อไม่ใช่ <C>calculate</C> → คืน error; ไม่งั้น <C>JSON.parse</C> + zod แล้วเรียก <C>calculate</C></>}
        snippet="lesson"
        lines={[[50, 52], [55, 61]]}
      />
      <Code
        id="7-030"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 3: ต่อท้ายสองใบ</>}
        body={<>push ใบ assistant ที่มี <C>tool_calls</C> ก่อน แล้วตามด้วย role tool ที่เขียน <C>tool_call_id</C> เดิม (ทวน Part 5)</>}
        snippet="lesson"
        lines={[[94, 94], [102, 109]]}
      />
      <Code
        id="7-031"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 4: หยุดเมื่อไม่มี tool_calls</>}
        body={<>เช็ก <C>tool_calls</C> ตรง ๆ; ว่าง = คำตอบจริง พิมพ์แล้ว break กลับไปรอคำถามถัดไป</>}
        snippet="lesson"
        lines={[[91, 100]]}
      />
      <Example
        id="7-032"
        section={LOOP}
        phase="example"
        title={<>ผลจริง: 5535 มาจากฟังก์ชันเรา</>}
        body={<>runTool พิมพ์ผลที่ <C>calculate</C> คืนมา — ครัวไม่ได้คิดเลขเอง แค่ขอแล้วอ่านผล</>}
        snippet="lesson"
        lines={[[58, 61]]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="7-033"
        section="Closing"
        title={<>เพดานรอบอยู่ไหน</>}
        left={<>Part 5: ลูปมี <C>MAX_ROUNDS</C> 5 รอบ</>}
        right={<>CLI: <C>while (true)</C> ไม่มีเพดาน</>}
        takeaway={<>ไม่มีอะไรหยุดครัวที่ขอไม่หยุด — ใส่เพดานเองถ้าจะใช้จริง</>}
      />
      <Summary
        id="7-034"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>รับคำถามด้วย <C>readline</C></>,
          <><C>messages</C> อยู่ข้ามเทิร์น</>,
          <>ต่อลูป tool เข้า CLI</>,
          <>ออกด้วย exit หรือ <C>Ctrl+D</C></>,
          <>ต่อไป Part 8: LangChain</>,
        ]}
      />
      <Sources
        id="7-035"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://nodejs.org/api/readline.html">Node.js — readline: rl.question, rl.close(), the 'close' event (nodejs.org)</A>,
          <A href="https://platform.openai.com/docs/guides/function-calling">OpenAI — Function calling: tool_choice and running the tool (platform.openai.com)</A>,
          <A href="https://platform.openai.com/docs/guides/conversation-state">OpenAI — Conversation state: requests are independent and stateless (platform.openai.com)</A>,
          <A href="https://platform.openai.com/docs/api-reference/chat">OpenAI — API reference: messages, tool message (platform.openai.com)</A>,
        ]}
      />
    </Deck>
  );
}
