import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { Branch, Gate, Note, TwoSources } from '../visuals/part-62';
import { listings, meta, outputs, topics } from './part-62.data';

const MIDDLEWARE = 'dynamicSystemPromptMiddleware';
const SOURCES = 'ข้อมูลจาก context หรือ state';

export default function Part62() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="62-001"
        section="Opening"
        title={<>system prompt เปลี่ยนตามบริบท</>}
        body={<>จบ Part นี้ คุณจะให้ agent เขียน system prompt ใหม่ก่อนถึงครัวทุกครั้ง โดยอ่านจากข้อมูลที่ส่งมากับเที่ยวนั้น</>}
      />
      <Explain
        id="62-002"
        section="Opening"
        title={<>system prompt คือโน้ตที่ครัวอ่านทุกเที่ยว</>}
        body={
          <>
            <C>createAgent({'{ systemPrompt }'})</C> วางโน้ตแผ่นเดียวไว้ในครัว (LLM) ครัวอ่านโน้ตเดิมทุกครั้ง ไม่ว่าโต๊ะไหนถาม (Part 10, 15)
          </>
        }
        visual={<Note step="fixed" />}
      />
      <Explain
        id="62-003"
        section="Opening"
        title={<>โน้ตแผ่นเดียวตอบได้ภาษาเดียว</>}
        body={<>โต๊ะ A ถามไทย โต๊ะ B ถามอังกฤษ แต่โน้ตสั่งให้ตอบไทยทั้งคู่ — โต๊ะ B จึงได้คำตอบผิดภาษา</>}
        visual={<Note step="tables" />}
      />
      <Explain
        id="62-004"
        section="Opening"
        title={<>เขียนโน้ตใหม่ทุกครั้งก่อนครัวอ่าน</>}
        body={<>ก่อนเรียกโมเดล อ่านการ์ดของครั้งนั้น แล้วใช้ข้อความที่เลือกได้เป็น system prompt — สองโต๊ะจึงได้สองโน้ต</>}
        visual={<Note step="two" />}
      />

      {/* ---------------- Topic 1: the gate ---------------- */}
      <Topic
        id="62-005"
        section={MIDDLEWARE}
        topic="middleware"
        title={<>ด่านที่เขียนโน้ตใหม่</>}
        body={<>ด่านนี้ยืนอยู่ระหว่างโต๊ะกับครัว และเขียนโน้ตใหม่ก่อนครัวอ่าน</>}
        visual={<Gate step="gate" />}
      />
      <Explain
        id="62-006"
        section={MIDDLEWARE}
        phase="know"
        title={<>middleware คือด่านก่อนถึงครัว</>}
        body={
          <>
            โค้ดเราวางด่านขวางทางไปครัว ด่านได้ใบสั่งของเที่ยวนั้นก่อนใคร — ใส่ไว้ใน <C>middleware: [...]</C> ของ <C>createAgent</C> (Part 23, 27)
          </>
        }
        visual={<Gate step="card" />}
      />
      <Code
        id="62-007"
        section={MIDDLEWARE}
        phase="know"
        title={<>ทำด่านจากฟังก์ชันที่คืนข้อความ</>}
        body={
          <>
            ห่อฟังก์ชันที่รับ <C>(state, runtime)</C> ด้วย <C>{MIDDLEWARE}</C> — ข้อความที่คืนกลายเป็น system prompt ของเที่ยวนั้น
          </>
        }
        snippet="lesson"
        lines={[[20, 28]]}
        highlight={[[26, 26]]}
      />
      <Code
        id="62-008"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ชิ้นที่ 1: contextSchema บอกว่าการ์ดมีอะไร</>}
        body={
          <>
            แบบ Part 22 — <C>z.object</C> ช่องเดียว <C>language</C> เลือกได้ <C>th</C> หรือ <C>en</C>; <C>type Context</C> ให้ TS รู้จักการ์ดใบนี้
          </>
        }
        snippet="lesson"
        lines={[[14, 18]]}
        highlight={[[15, 15]]}
      />
      <Explain
        id="62-009"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ชิ้นที่ 1 ใช้ยังไง: การ์ดที่ด่านอ่าน</>}
        body={
          <>
            <C>runtime.context</C> คือการ์ดที่ส่งมากับ <C>invoke</C> ครั้งนั้น (Part 22) — ด่านจึงรู้ว่าครั้งนี้อ่านภาษาไหน โดยไม่ต้องเดาจากข้อความ
          </>
        }
        visual={<Gate step="card" lit="card" />}
      />
      <Code
        id="62-010"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ชิ้นที่ 2: ฟังก์ชันเลือกโน้ตตามการ์ด</>}
        body={
          <>
            <C>runtime.context.language</C> เป็น <C>en</C> คืนโน้ตอังกฤษ อย่างอื่นคืนโน้ตไทย — เงื่อนไขอยู่ที่โค้ดเรา ไม่ได้อยู่ที่ตัว middleware
          </>
        }
        snippet="lesson"
        lines={[[20, 28]]}
        highlight={[[22, 22]]}
      />
      <Code
        id="62-011"
        section={MIDDLEWARE}
        phase="parts"
        title={<>ชิ้นที่ 3: เสียบด่านเข้าไปใน createAgent</>}
        body={
          <>
            <C>middleware: [languagePrompt]</C> คือการเสียบ — ลืมเสียบแล้วด่านไม่ถูกเรียก และไม่มี error ให้เห็น
          </>
        }
        snippet="lesson"
        lines={[[30, 35]]}
        highlight={[[34, 34]]}
      />
      <Example
        id="62-012"
        section={MIDDLEWARE}
        phase="example"
        title={<>ผลจริง: สองเที่ยว สองโน้ต</>}
        body={<>โค้ดชุดเดียวกัน ต่างกันแค่การ์ดที่ส่งไป — โต๊ะไทยได้โน้ตไทย โต๊ะอังกฤษได้โน้ตอังกฤษ</>}
        snippet="lesson"
        lines={[[37, 40], [47, 48]]}
      />
      <Error
        id="62-013"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>มี systemPrompt อยู่แล้ว: โน้ตต่อกัน</>}
        symptom={<>สองคำสั่งกลายเป็นประโยคเดียว</>}
        cause={<>ต่อข้อความใหม่ไว้ท้ายของเดิม ไม่แทนที่</>}
        fix={<>ใช้ที่เดียว หรือเขียนให้ต่อกันอ่านรู้เรื่อง</>}
        visual={<Gate step="append" />}
      />
      <Output
        id="62-014"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>โน้ตที่ถึงครัว: ต่อกันไม่เว้นวรรค</>}
        body={<>คำสั่งแรกบอกให้ตอบอังกฤษ คำสั่งที่ต่อท้ายบอกให้ตอบไทย — ครัวทำตามอันหลัง</>}
        snippet="append"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="62-015"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>ลืม return: ด่านคืน undefined</>}
        symptom={<>agent หยุดก่อนถึงครัว</>}
        cause={<>ฟังก์ชันจบทางหนึ่งโดยไม่มี <C>return</C> ด่านจึงคืน <C>undefined</C></>}
        fix={<><C>return</C> ให้ครบทุกทางที่ฟังก์ชันจบ</>}
        visual={<Gate step="noreturn" />}
      />
      <Output
        id="62-016"
        section={MIDDLEWARE}
        phase="watchout"
        title={<>error ที่ได้จริง</>}
        body={<>ข้อความบอกตรง ๆ ว่า callback ต้องคืน string หรือ SystemMessage</>}
        snippet="noReturn"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: where the text comes from ---------------- */}
      <Topic
        id="62-017"
        section={SOURCES}
        topic="sources"
        title={<>ข้อความโน้ตมาจากไหน</>}
        body={<>ด่านอ่านได้สองทาง: การ์ดของเที่ยวนี้ กับกองใบสั่งของโต๊ะนี้</>}
        visual={<TwoSources step="both" />}
      />
      <Explain
        id="62-018"
        section={SOURCES}
        phase="know"
        title={<>context: การ์ดที่ส่งมากับเที่ยวนั้น</>}
        body={
          <>
            การ์ดไม่ได้อยู่ในประวัติและไม่ถูกเก็บลงลิ้นชัก — ส่งมาเป็นอาร์กิวเมนต์ที่สองของ <C>invoke</C> ทุกครั้ง (Part 22)
          </>
        }
        visual={<TwoSources step="context" />}
      />
      <Explain
        id="62-019"
        section={SOURCES}
        phase="know"
        title={<>state: ใบสั่งของ thread ในลิ้นชัก</>}
        body={
          <>
            state คือ <C>messages</C> ของ thread นั้น (Part 19) — ด่านจึงอ่านบทสนทนาที่ผ่านมาได้ ไม่ใช่แค่เที่ยวนี้
          </>
        }
        visual={<TwoSources step="state" />}
      />
      <Anatomy
        id="62-020"
        section={SOURCES}
        phase="parts"
        title={<>สองพารามิเตอร์ของด่าน</>}
        body={<>ด่านได้สองก้อนนี้ทุกครั้ง</>}
        pieces={[{ text: '(_state', n: 1 }, { text: ', ' }, { text: 'runtime', n: 2 }, { text: ') => {' }]}
        items={[
          <><C>state</C>: ใบสั่งของ thread (Part 19) — ที่นี่ไม่ใช้ จึงมี <C>_</C> นำหน้า</>,
          <><C>runtime</C>: ที่ถือ <C>context</C> ของเที่ยวนั้น (Part 22)</>,
        ]}
      />
      <Compare
        id="62-021"
        section={SOURCES}
        phase="parts"
        title={<>context กับการ์ด · state กับใบสั่ง</>}
        left={<><B>context</B>: การ์ดของเที่ยวนี้ ส่งทุกครั้ง ไม่เก็บ</>}
        right={<><B>state</B>: messages ของ thread อยู่ในลิ้นชัก</>}
        takeaway={<>ภาษา → context · บทสนทนา → state</>}
      />
      <Error
        id="62-022"
        section={SOURCES}
        phase="watchout"
        title={<>ไม่มี contextSchema: jp ผ่านเงียบ</>}
        symptom={<>การ์ด <C>{'lang: jp'}</C> ได้คำตอบไทย ไม่มี error</>}
        cause={<><C>type Context</C> เป็นแค่ type ตอนรันไม่มีใครตรวจค่า</>}
        fix={<>ประกาศ <C>contextSchema</C> ให้ zod ตรวจ</>}
        visual={<Branch value="jp" />}
      />
      <Output
        id="62-023"
        section={SOURCES}
        phase="watchout"
        title={<>ผลจริง: มี schema กับไม่มี</>}
        body={<>มี schema — jp ถูกปฏิเสธก่อนถึงครัว · ไม่มี — jp ผ่านแล้วตกไปโน้ตไทย</>}
        snippet="noSchema"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดรายละเอียด error (…)</>}
      />
      <Error
        id="62-024"
        section={SOURCES}
        phase="watchout"
        title={<>ลืมส่ง context: ด่านไม่มีอะไรให้อ่าน</>}
        symptom={<>error ก่อนถึงครัว</>}
        cause={<>การ์ดมากับ <C>invoke</C> เท่านั้น ไม่ได้อยู่ใน state</>}
        fix={<>ส่ง <C>{'{ context }'}</C> ทุกครั้งที่เรียก</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="62-025"
        section="Closing"
        title={<>static กับ dynamic</>}
        left={<><B>static</B>: เขียนครั้งเดียว ทุกโต๊ะได้เหมือนกัน</>}
        right={<><B>dynamic</B>: ใหม่ทุกเที่ยว ต่างตามการ์ดหรือประวัติ</>}
        takeaway={<>เริ่ม static ก่อน ใช้ dynamic เมื่อต้องต่างกันจริง</>}
      />
      <Steps
        id="62-026"
        section="Closing"
        title={<>ข้อจำกัดที่ยังต้องรู้</>}
        items={[
          <>โน้ตใหม่ต่อท้ายโน้ตเก่า ไม่ได้แทนที่</>,
          <>context ไม่ถูกเก็บ ต้องส่งมาทุกครั้ง</>,
          <>ครัวอาจไม่ทำตามโน้ต — system prompt เป็นคำขอ ไม่ใช่กฎที่บังคับ</>,
        ]}
      />
      <Summary
        id="62-027"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใช้ <C>{MIDDLEWARE}</C></>,
          <>ส่ง <C>contextSchema</C> + <C>context</C> ทุกครั้ง</>,
          <>แยก <C>state</C> กับ <C>runtime.context</C></>,
          <>ต่อไป Part 63: กรอง tools ตาม role</>,
        ]}
      />
      <Sources
        id="62-028"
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
