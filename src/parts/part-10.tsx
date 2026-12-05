import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Objectives, Output, Sources, Summary, Topic } from '../components';
import { Slip } from '../visuals/part-02';
import { Stack } from '../visuals/part-03';
import { CardStack, Form } from '../visuals/part-10';
import { listings, meta, outputs, topics } from './part-10.data';

const MSG = 'message 3 ชนิดกับ history';
const TPL = 'ChatPromptTemplate: แม่แบบคำสั่ง';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part10() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="10-001"
        section="Opening"
        title={<>ข้อความสนทนาและแม่แบบคำสั่ง</>}
        body={<>จบ Part นี้ คุณเก็บ history ได้ครบ และเปลี่ยนคำสั่งซ้ำ ๆ ให้เป็นแม่แบบที่เติมช่องว่างได้</>}
      />
      <Explain
        id="10-002"
        section="Opening"
        title={<>ที่ผ่านมา เราเขียน messages เองทีละใบ</>}
        body={<>Part 2 เก็บ history ด้วย object เอง; Part 8 ใช้ <C>HumanMessage</C> ใบเดียว; ยังไม่เคยทำ history ด้วย class</>}
        visual={
          <Slip
            rows={[
              { role: 'system', text: 'ตอบสั้น ๆ' },
              { role: 'user', text: 'ฉันชื่อนนท์' },
              { role: 'assistant', text: 'สวัสดีนนท์' },
            ]}
            send
          />
        }
      />
      <Objectives
        id="10-003"
        section="Opening"
        title={<>Part นี้เพิ่มอะไร</>}
        items={[
          <>รู้จัก message 3 ชนิด</>,
          <>เก็บ history แล้วส่งทั้งก้อน</>,
          <>อ่านคำตอบด้วย <C>.text</C></>,
          <>สร้าง messages จาก template</>,
        ]}
        visual={<Stack steps={['1 message', '2 history', '3 template', '4 ส่งเข้าโมเดล']} />}
      />

      {/* ---------------- Topic 1: messages + history ---------------- */}
      <Topic
        id="10-004"
        section={MSG}
        topic="messages"
        title={<>message 3 ชนิดกับ history</>}
        body={<>สามชนิดที่แทน role และใบสั่งหลายใบที่ต้องส่งทั้งชุด</>}
        visual={<CardStack step="send" />}
      />
      <Explain
        id="10-005"
        section={MSG}
        phase="know"
        title={<>หนึ่งบรรทัดของ messages คือหนึ่ง object</>}
        body={<>Part 8 ใช้ <C>HumanMessage</C> ใบเดียว; ตอนนี้เพิ่ม <C>SystemMessage</C> กับ <C>AIMessage</C> — สามชนิดนี้คือสาม role ที่เคยเขียนเอง</>}
        visual={<CardStack step="send" highlight="human" />}
      />
      <Example
        id="10-006"
        section={MSG}
        phase="know"
        title={<>โปรแกรมเล็กสุด: สองใบ หนึ่งคำตอบ</>}
        body={<>ประกาศ <C>BaseMessage[]</C> เก็บได้ทั้งสามชนิด; สร้าง system กับ human, invoke, แล้วอ่าน <C>.text</C></>}
        snippet="lesson11First"
        lines={[[17, 20], [22, 24]]}
      />
      <Explain
        id="10-007"
        section={MSG}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ message</>}
        body={<>สามชนิด และวิธีอ่านข้อความจากคำตอบ</>}
        visual={<Stack steps={['1 SystemMessage', '2 HumanMessage', '3 AIMessage', '4 .text']} />}
      />
      <Explain
        id="10-008"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 1: SystemMessage คือโน้ตเจ้าของร้าน</>}
        body={<>วางกฎกับบทบาทไว้บนสุด เช่น “คุณเป็นครูสอนภาษาไทย ตอบสั้น ๆ”; โมเดลเห็นทุกครั้งที่เรียก</>}
        visual={<CardStack highlight="system" />}
      />
      <Explain
        id="10-009"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 2: HumanMessage คือคำพูดลูกค้า</>}
        body={<>ข้อความที่ผู้ใช้พิมพ์ในรอบนั้น; Part 8 ใช้ใบนี้ใบเดียว ตอนนี้จะใช้หลายใบต่อกัน</>}
        visual={<CardStack highlight="human" />}
      />
      <Explain
        id="10-010"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 3: AIMessage คือจานมาตรฐาน</>}
        body={<><C>invoke</C> คืน <C>AIMessage</C> — จานมาตรฐานที่ครัวส่งกลับ; เก็บทั้งใบลง history เพื่อให้รอบต่อไปรู้ว่าครัวตอบอะไรไปแล้ว</>}
        visual={<CardStack highlight="ai" />}
      />
      <Explain
        id="10-011"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 4: .text อ่านข้อความล้วน</>}
        body={<><C>.content</C> คือของดิบ (string หรือ array); <C>.text</C> รวมเฉพาะข้อความ; lesson นี้พิมพ์ <C>first.text</C></>}
        visual={<CardStack highlight="text" />}
      />
      <Example
        id="10-012"
        section={MSG}
        phase="example"
        title={<>เก็บคำตอบแล้วถามต่อ: history โตขึ้น</>}
        body={<>ต่อจากรอบแรก: push <C>AIMessage</C> กับ <C>HumanMessage</C> ใหม่ แล้วส่ง array เดิมทั้งก้อน</>}
        snippet="lesson11History"
        lines={[[26, 31]]}
      />
      <Explain
        id="10-013"
        section={MSG}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดกับ history</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="10-014"
        section={MSG}
        phase="watchout"
        title={<>ลืมเก็บคำตอบของ AI</>}
        symptom={<>ถามรหัสเดิม ได้รหัสใหม่</>}
        cause={<>history มีแต่คำถาม ไม่มี <C>AIMessage</C></>}
        fix={<>push <C>new AIMessage(first.text)</C> ก่อนถามต่อ</>}
        visual={<CardStack step="missing" />}
      />
      <Output
        id="10-015"
        section={MSG}
        phase="watchout"
        title={<>ของจริง: ถามรหัสเดิม ได้คนละรหัส</>}
        body={<>รอบแรก 5821; รอบสอง 7384 — โมเดลเดาใหม่เพราะไม่เห็นคำตอบเก่า</>}
        notice={<>รหัสจากการรันครั้งนี้ (โมเดลสุ่มใหม่ทุกครั้ง)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 2: prompt template ---------------- */}
      <Topic
        id="10-016"
        section={TPL}
        topic="template"
        title={<>แม่แบบคำสั่ง</>}
        body={<>เขียนรูปแบบครั้งเดียว เติมช่องว่างทุกครั้งที่เรียก</>}
        visual={<Form />}
      />
      <Explain
        id="10-017"
        section={TPL}
        phase="know"
        title={<>แม่แบบคือฟอร์มใบสั่งที่มีช่องว่าง</>}
        body={<>ป้าย system/human กับข้อความคงที่เขียนครั้งเดียว; ค่าที่เปลี่ยนใส่ <C>{'{role}'}</C> <C>{'{topic}'}</C>; ตอนเรียกค่อยเติมค่าจริง</>}
        visual={<Form highlight="role" />}
      />
      <Code
        id="10-018"
        section={TPL}
        phase="know"
        title={<>เขียนแม่แบบด้วย fromMessages</>}
        body={<>อาร์เรย์ของคู่ <C>[role, ข้อความ]</C>; <C>system</C> กับ <C>human</C> คือสองใบในฟอร์ม</>}
        snippet="lesson12Template"
        lines={[[14, 17]]}
      />
      <Explain
        id="10-019"
        section={TPL}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของแม่แบบ</>}
        body={<>สร้างฟอร์ม, กรอกเป็น messages, และต่อฟอร์มเข้ากับโมเดล</>}
        visual={<Stack steps={['1 fromMessages', '2 formatMessages', '3 pipe + invoke']} />}
      />
      <Explain
        id="10-020"
        section={TPL}
        phase="parts"
        title={<>ชิ้นที่ 1: fromMessages สร้างฟอร์ม</>}
        body={<>รับคู่ <C>[role, template]</C>; ทุก <C>{'{...}'}</C> ในข้อความเป็นช่องว่าง ไม่ใช่ข้อความธรรมดา</>}
        visual={<Form highlight="slots" />}
      />
      <Output
        id="10-021"
        section={TPL}
        phase="parts"
        title={<>ชิ้นที่ 2: formatMessages กรอกฟอร์ม</>}
        body={<>เรียก <C>formatMessages({'{ role, topic }'})</C> คืน messages สองใบ</>}
        notice={<>ตัดฟิลด์ lc_*/metadata, Symbol และข้อความท้าย content (…)</>}
        snippet="formatMessages"
      />
      <Explain
        id="10-022"
        section={TPL}
        phase="parts"
        title={<>ชิ้นที่ 3: pipe ต่อฟอร์มเข้ากับครัว</>}
        body={<><C>prompt.pipe(llm)</C> สร้าง chain: เติมช่อง → ส่งเข้า llm; <C>invoke({'{ role, topic }'})</C> ครั้งเดียวจบ</>}
        visual={<Form step="chain" highlight="pipe" />}
      />
      <Example
        id="10-023"
        section={TPL}
        phase="example"
        title={<>chain เดียว เรียกได้ทุกหัวข้อ</>}
        body={<>สร้าง chain ครั้งเดียว แล้วเปลี่ยนแค่ค่าที่ส่ง</>}
        snippet="lesson12Chain"
        lines={[[28, 33], [35, 35]]}
      />
      <Explain
        id="10-024"
        section={TPL}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาดกับแม่แบบ</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="10-025"
        section={TPL}
        phase="watchout"
        title={<>ลืมเติมช่อง: Missing value</>}
        symptom={<><C>Missing value for input variable `topic`</C></>}
        cause={<>template มี <C>{'{topic}'}</C> แต่ <C>invoke</C> ไม่ได้ส่ง</>}
        fix={<>ส่งให้ครบทุกช่อง</>}
        visual={<Form step="filled" highlight="topic" />}
      />
      <Output
        id="10-026"
        section={TPL}
        phase="watchout"
        title={<>ของจริง: error บอกชื่อช่องที่ขาด</>}
        body={<><C>topic</C> คือช่องที่ยังว่าง; LangChain หยุดก่อนถึงครัว</>}
        notice={<>ตัดลิงก์ช่วยแก้ท้ายข้อความ (…)</>}
        snippet="probeC"
      />
      <Error
        id="10-027"
        section={TPL}
        phase="watchout"
        title={<>วงเล็บปีกกาใน JSON ถูกอ่านเป็นช่อง</>}
        symptom={<>error ชื่อช่องเป็น <C>&quot;name&quot;: &quot;ชื่อ&quot;</C></>}
        cause={<>วงเล็บเดี่ยว <C>{'{'}</C> เริ่มช่องว่าง; ตัวอย่าง JSON ใน template จึงกลายเป็นช่อง</>}
        fix={<>เขียน <C>{'{{'}</C> และ <C>{'}}'}</C></>}
        visual={<Form step="json" highlight="braces" />}
      />
      <Output
        id="10-028"
        section={TPL}
        phase="watchout"
        title={<>ของจริง: ตัวอย่าง JSON กลายเป็นช่อง</>}
        body={<>ชื่อช่องที่ error คือทั้งก้อน <C>&quot;name&quot;: &quot;ชื่อ&quot;</C> — ไม่ใช่ JSON ที่พิมพ์ผิด</>}
        notice={<>ตัดลิงก์ช่วยแก้ท้ายข้อความ (…)</>}
        snippet="probeD"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="10-029"
        section="Closing"
        title={<>เขียน messages เอง หรือใช้ template</>}
        left={<><C>เขียนเอง</C>: เปลี่ยนรูปได้ทุกครั้ง</>}
        right={<><C>template</C>: รูปเดิม เติมค่า เหมาะกับงานซ้ำ</>}
        takeaway={<>template ไม่จำ ต้องส่ง history เอง</>}
      />
      <Summary
        id="10-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้าง message 3 ชนิด</>,
          <>เก็บ history แล้วส่งทั้งก้อน</>,
          <>อ่านคำตอบด้วย <C>.text</C></>,
          <>สร้าง messages จาก <C>ChatPromptTemplate</C></>,
          <>ต่อไป Part 11: structured output</>,
        ]}
      />
      <Sources
        id="10-031"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain docs: Messages (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models — Invoke (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate">LangChain reference: ChatPromptTemplate (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate/fromMessages">LangChain reference: fromMessages (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate/formatMessages">LangChain reference: formatMessages (reference.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/errors/INVALID_PROMPT_INPUT">LangChain docs: INVALID_PROMPT_INPUT (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
