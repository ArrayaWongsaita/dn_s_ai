import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { NoteBoard, Stack } from '../visuals/part-62';
import { listings, meta, outputs, topics } from './part-62.data';

const DYNAMIC = 'system prompt ที่ไม่คงที่';
const MIDDLEWARE = 'dynamicSystemPromptMiddleware';
const SOURCES = 'ข้อมูลจาก context หรือ state';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part62() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="62-001"
        section="Opening"
        title={<>system prompt เปลี่ยนตามบริบท</>}
        body={<>จบ Part นี้ คุณใช้ middleware ที่แต่ง system prompt ใหม่ก่อนเรียกโมเดลทุกครั้ง จาก context หรือ state ได้</>}
      />
      <Explain
        id="62-002"
        section="Opening"
        title={<>โน้ตถึงเชฟถูกเขียนครั้งเดียว</>}
        body={<><C>createAgent</C> กับ <C>systemPrompt</C> คือโน้ตแผ่นเดียวหน้าครัว ทุกโต๊ะได้ข้อความเดียวกันทุกครั้งที่เรียก (Part 10, 15)</>}
        visual={<NoteBoard step="static" />}
      />
      <Explain
        id="62-003"
        section="Opening"
        title={<>วันนี้: โน้ตใหม่ก่อนถึงครัว</>}
        body={<>middleware อ่านการ์ดหรือกองใบสั่ง แล้วคำนวณข้อความ system ใหม่ทุกเที่ยว — agent ตัวเดิมจึงตอบคนละภาษาได้</>}
        visual={<Flow steps={['โน้ตเดิม', 'ด่านเขียนโน้ต', 'ครัว']} />}
      />

      {/* ---------------- Topic 1: dynamic ---------------- */}
      <Topic id="62-004" section={DYNAMIC} topic="dynamic" title={<>system prompt ที่ไม่คงที่</>} body={<>โน้ตแผ่นเดียวใช้ทุกโต๊ะไม่ได้</>} visual={<NoteBoard step="static" />} />
      <Explain
        id="62-005"
        section={DYNAMIC}
        phase="know"
        title={<>โน้ตแผ่นเดียว ตอบได้ภาษาเดียว</>}
        body={<>โต๊ะ A ถามไทย โต๊ะ B ถามอังกฤษ แต่โน้ตยังเป็นภาษาเดิม — โต๊ะ B จึงไม่ได้คำสั่งภาษาอังกฤษ</>}
        visual={<NoteBoard step="tables" />}
      />
      <Explain
        id="62-006"
        section={DYNAMIC}
        phase="know"
        title={<>เขียนโน้ตใหม่ทุกครั้งที่โมเดลจะตอบ</>}
        body={<>ก่อนเรียกโมเดลแต่ละครั้ง อ่านว่าลูกค้าภาษาอะไร แล้วเลือกข้อความ th/en — สองเที่ยว สองโน้ต</>}
        visual={<NoteBoard step="dynamic" />}
      />

      {/* ---------------- Topic 2: middleware ---------------- */}
      <Topic id="62-007" section={MIDDLEWARE} topic="middleware" title={<>ด่าน dynamic system prompt</>} body={<>ด่านนี้เขียนโน้ตใหม่ก่อนถึงครัว</>} visual={<NoteBoard step="gate" />} />
      <Explain
        id="62-008"
        section={MIDDLEWARE}
        phase="know"
        title={<>แบบสำเร็จรูปของด่านใน Part 27</>}
        body={<>Part 27 เขียน <C>wrapModelCall</C> แก้ <C>systemMessage</C> เอง; ฟังก์ชันนี้ทำงานเดียวกัน — เรียก fn ก่อนทุกครั้งแล้วต่อท้าย</>}
        visual={<NoteBoard step="gate" lit />}
      />
      <Code
        id="62-009"
        section={MIDDLEWARE}
        phase="know"
        title={<>สร้าง middleware ด้วยฟังก์ชันเดียว</>}
        body={<>ห่อฟังก์ชัน <C>(state, runtime)</C> เป็น middleware; ไม่มี <C>systemPrompt</C> เดิม ข้อความนี้จึงเป็น system message ทั้งหมด</>}
        snippet="lesson"
        lines={[[20, 28]]}
        highlight={[[26, 26]]}
      />
      <Explain
        id="62-010"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ middleware</>}
        body={<>การ์ด, ฟังก์ชันคืนโน้ต และการเสียบพร้อมส่ง context</>}
        visual={<Stack steps={['1 contextSchema', '2 ฟังก์ชัน', '3 middleware + context']} />}
      />
      <Code
        id="62-011"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ชิ้นที่ 1: contextSchema บอกการ์ดมีอะไร</>}
        body={<>แบบ Part 22: <C>z.object</C> หนึ่งช่อง <C>language</C> เลือกได้สองค่า th/en; <C>type Context</C> ไว้ให้ TS รู้จักการ์ด</>}
        snippet="lesson"
        lines={[[14, 18]]}
        highlight={[[18, 18]]}
      />
      <Code
        id="62-012"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ชิ้นที่ 2: ฟังก์ชันเลือกโน้ต</>}
        body={<><C>state</C> = ประวัติบทสนทนา (Part 19); <C>runtime.context</C> = การ์ดที่ส่งมากับ invoke (Part 22); <C>_state</C> = ยังไม่ใช้</>}
        snippet="lesson"
        lines={[[20, 28]]}
        highlight={[[22, 22]]}
      />
      <Code
        id="62-013"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ชิ้นที่ 3: เสียบ + ส่งการ์ด</>}
        body={<><C>middleware: [languagePrompt]</C> เปิดด่าน (ลืมเสียบ = ไม่มีผล); <C>context</C> เป็นอาร์กิวเมนต์ที่สองของ invoke (ลืมส่ง = error)</>}
        snippet="lesson"
        lines={[[30, 35], [37, 40]]}
        highlight={[[33, 34]]}
      />
      <Example
        id="62-014"
        section={MIDDLEWARE}
        phase="example"
        title={<>รันจริง: โต๊ะไทย โต๊ะอังกฤษ</>}
        body={<>โต๊ะอังกฤษใช้โค้ดเดียวกัน เปลี่ยนแค่ context</>}
        snippet="lesson"
        lines={[[37, 40], [42, 42], [47, 48]]}
      />
      <Explain
        id="62-015"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนต่อโน้ต</>}
        body={<>2 เรื่อง: โน้ตเก่ากับโน้ตใหม่ต่อกัน และฟังก์ชันที่ไม่คืนอะไร</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="62-016"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>มี systemPrompt อยู่แล้ว: โน้ตต่อกันติด</>}
        symptom={<>สองคำสั่งกลายเป็นประโยคเดียว</>}
        cause={<><C>concat</C> ต่อท้าย ไม่แทนที่</>}
        fix={<>ใช้ที่เดียว หรือเขียนให้ต่อกันอ่านรู้เรื่อง</>}
        visual={<NoteBoard step="append" />}
      />
      <Output
        id="62-017"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>system message ที่ถึงครัว</>}
        body={<>สมมติมี systemPrompt อังกฤษอยู่แล้ว; โน้ตไทยถูกต่อท้ายติดกัน แล้วโมเดลตอบไทย</>}
        snippet="append"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดข้อความท้าย (…)</>}
      />
      <Error
        id="62-018"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>ลืม return: middleware โยน error</>}
        symptom={<>agent หยุดก่อนถึงครัว</>}
        cause={<>ฟังก์ชันคืน <C>undefined</C></>}
        fix={<>return string หรือ SystemMessage ทุกทาง</>}
        visual={<NoteBoard step="noreturn" />}
      />
      <Output
        id="62-019"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>error ที่ได้จริง</>}
        body={<>ข้อความบอกชัดว่าต้องคืน string หรือ SystemMessage</>}
        snippet="noReturn"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: context or state ---------------- */}
      <Topic id="62-020" section={SOURCES} topic="sources" title={<>ข้อมูลจาก context หรือ state</>} body={<>โน้ตจะเขียนอะไร ขึ้นกับสิ่งที่ส่งเข้ามา</>} visual={<NoteBoard step="sources" />} />
      <Explain
        id="62-021"
        section={SOURCES}
        phase="know"
        title={<>สองทางที่ middleware อ่านได้</>}
        body={<><B>context</B> = การ์ดที่ส่งมากับ invoke (Part 22); <B>state</B> = กองข้อความของบทสนทนานี้ (Part 19)</>}
        visual={<NoteBoard step="sources" highlight="both" tag="context / state" />}
      />
      <Compare
        id="62-022"
        section={SOURCES}
        phase="parts"
        title={<>context กับการ์ด, state กับกองใบสั่ง</>}
        left={<><B>context</B>: ส่งมาทุกครั้ง อ่านอย่างเดียว</>}
        right={<><B>state</B>: messages ใน thread + <C>checkpointer</C></>}
        takeaway={<>context ไม่ถูกเก็บ; state อยู่กับ thread</>}
        visual={<NoteBoard step="sources" highlight="both" />}
      />
      <Explain
        id="62-023"
        section={SOURCES}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดตอนประกาศการ์ด</>}
        body={<>1 เรื่อง: ค่าที่ไม่รู้จักผ่านเข้าไปเงียบ ๆ — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="62-024"
        section={SOURCES}
        phase="watchout"
        title={<>ไม่มี contextSchema: ค่าผิดผ่านเงียบ</>}
        symptom={<>language: jp ได้คำตอบไทย</>}
        cause={<>type ไม่ตรวจค่าตอนรัน</>}
        fix={<>ประกาศ <C>contextSchema</C></>}
        visual={<NoteBoard step="noschema" />}
      />
      <Output
        id="62-025"
        section={SOURCES}
        phase="watchout"
        title={<>ผลจริง: มี schema กับไม่มี</>}
        body={<>มี schema: error; ไม่มี: ค่า jp ผ่านและตกไปเงื่อนไขไทย</>}
        snippet="noSchema"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดรายละเอียด error (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="62-026"
        section="Closing"
        title={<>static กับ dynamic</>}
        left={<><B>static</B>: เขียนครั้งเดียว ทุกโต๊ะเหมือนกัน</>}
        right={<><B>dynamic</B>: เขียนก่อนทุกครั้ง ต่างตามการ์ด/ประวัติ</>}
        takeaway={<>เริ่ม static ก่อน; ใช้ dynamic เมื่อต้องต่างกัน</>}
      />
      <Explain
        id="62-027"
        section="Closing"
        title={<>โน้ตจริงกับ middleware ไม่เหมือนกัน</>}
        body={<>พนักงานจริงเปลี่ยนแผ่นโน้ต แต่โค้ดต่อท้ายแผ่นเก่า; ต้องยื่นการ์ดใหม่ทุกครั้ง; และครัวอาจไม่ทำตามโน้ต</>}
        visual={<NoteBoard step="limit" />}
      />
      <Summary
        id="62-028"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใช้ <C>dynamicSystemPromptMiddleware</C></>,
          <>ประกาศ <C>contextSchema</C> + ส่ง context</>,
          <>รู้ทัน static + dynamic ต่อกัน</>,
          <>ต่อไป Part 63: กรอง tools ตาม role</>,
        ]}
      />
      <Sources
        id="62-029"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://reference.langchain.com/javascript/langchain/index/dynamicSystemPromptMiddleware">LangChain reference: dynamicSystemPromptMiddleware (reference.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/context-engineering">LangChain docs: Context engineering in agents — system prompt, state, runtime context (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom">LangChain docs: Custom middleware — systemMessage, concat, context (docs.langchain.com)</A>,
          <A href="https://github.com/langchain-ai/langchainjs/blob/main/libs/langchain/src/agents/middleware/dynamicSystemPrompt.ts">LangChain source: dynamicSystemPrompt.ts — concat and return check (github.com/langchain-ai)</A>,
        ]}
      />
    </Deck>
  );
}
