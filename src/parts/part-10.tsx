import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Form, Reply, RoleMap, Slips } from '../visuals/part-10';
import { listings, meta, outputs, topics } from './part-10.data';

const MSG = 'messages: 3 ชนิดกับ history';
const TPL = 'ChatPromptTemplate: แม่แบบคำสั่ง';

export default function Part10() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="10-001"
        section="Opening"
        title={<>ข้อความสนทนาและแม่แบบคำสั่ง</>}
        body={<>จบ Part นี้ คุณส่งบทสนทนาทั้งเส้นให้ครัวได้ และเขียนคำสั่งซ้ำ ๆ เป็นแม่แบบที่เติมช่องได้</>}
      />
      <Explain
        id="10-002"
        section="Opening"
        title={<>Part 8 ส่งข้อความเดียวต่อครั้ง</>}
        body={<>Part 8 ส่ง <C>new HumanMessage</C> ใบเดียว ครัวจึงตอบเหมือนไม่เคยคุยกันมาก่อน — เพราะสิ่งที่ครัวเห็นมีเท่าที่อยู่ใน array</>}
        visual={<Slips step="part8" />}
      />

      {/* ---------------- Topic 1: messages + history ---------------- */}
      <Topic
        id="10-003"
        section={MSG}
        topic="messages"
        title={<>message 3 ชนิดกับ history</>}
        body={<>Part 2 ทำ history ด้วย object เอง; ที่นี่ใช้ class ของ LangChain แทน — สามบรรทัดที่ครัวเห็นพร้อมกัน</>}
        visual={<Slips step="set" />}
      />
      <Explain
        id="10-004"
        section={MSG}
        phase="know"
        title={<>role ที่เราเขียนเอง มี class แล้ว</>}
        body={<>ชื่อ class บอก role อยู่ในตัว; ตัวที่ชื่อไม่ตรงคือ <C>user</C> → <C>HumanMessage</C> — คือใบเดียวกัน</>}
        visual={<RoleMap />}
      />
      <Example
        id="10-005"
        section={MSG}
        phase="know"
        title={<>โปรแกรมแรก: สองบรรทัด หนึ่งคำตอบ</>}
        body={<>ประกาศ <C>BaseMessage[]</C> เก็บได้ทั้งสามชนิด แล้ว <C>invoke</C> ทั้ง array — ผลที่ได้เป็น <C>AIMessage</C> ใบหนึ่ง</>}
        snippet="lesson11First"
        lines={[[17, 20], [22, 24]]}
      />
      <Explain
        id="10-006"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 1: SystemMessage คือกฎของร้าน</>}
        body={<>บรรทัดบนสุดบอกครัวว่าต้องเป็นใครและพูดแบบไหน — “คุณเป็นครูสอนภาษาไทย ตอบสั้น ๆ” ครัวอ่านทุกครั้ง</>}
        visual={<Slips step="set" highlight="system" />}
      />
      <Explain
        id="10-007"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 2: HumanMessage คือคำถามของเรา</>}
        body={<>หนึ่งบรรทัดต่อหนึ่งคำถาม; Part 8 ใช้บรรทัดนี้บรรทัดเดียว ตอนนี้มันมีเพื่อนอยู่ด้วย</>}
        visual={<Slips step="set" highlight="human" />}
      />
      <Explain
        id="10-008"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 3: AIMessage คือคำตอบที่ครัวส่งกลับ</>}
        body={<><C>invoke</C> คืน <C>AIMessage</C> ซึ่งเป็น message เหมือนกัน — push ลง array ได้เลย ไม่ต้องแปลงอะไร</>}
        visual={<Slips step="set" highlight="ai" />}
      />
      <Explain
        id="10-009"
        section={MSG}
        phase="parts"
        title={<>ชิ้นที่ 4: <C>.text</C> อ่านข้อความล้วน</>}
        body={<><C>content</C> เป็นของดิบของผู้ให้บริการ เป็น string หรือ array ก็ได้; <C>.text</C> รวมเฉพาะข้อความ ให้ string เสมอ</>}
        visual={<Reply highlight="text" />}
      />
      <Example
        id="10-010"
        section={MSG}
        phase="example"
        title={<>ถามต่อ: ครัวจำชื่อได้เพราะ array</>}
        body={<>push คำตอบลง array แล้ว push คำถามใหม่; <C>invoke</C> array เดิมทั้งก้อน — ครัวจึงเห็นว่ามันตอบอะไรไป</>}
        snippet="lesson11History"
        lines={[[26, 31]]}
      />
      <Error
        id="10-011"
        section={MSG}
        phase="watchout"
        title={<>ลืมเก็บคำตอบของครัว</>}
        symptom={<>ถามต่อเรื่องเดิม ได้คำตอบอีกเรื่อง</>}
        cause={<>array มีแต่คำถาม ไม่มี <C>AIMessage</C> ของรอบก่อน</>}
        fix={<>push <C>new AIMessage(first.text)</C> ก่อนถามต่อ</>}
        visual={<Slips step="missing" />}
      />
      <Output
        id="10-012"
        section={MSG}
        phase="watchout"
        title={<>ของจริง: ถามรหัสเดิม ได้คนละรหัส</>}
        body={<>รอบแรกครัวตั้ง 5821; รอบสองตอบ 7384 — เพราะไม่เห็นคำตอบแรกจึงเดาใหม่</>}
        notice={<>รหัสจากการรันครั้งนี้ (โมเดลไม่ให้ผลซ้ำ)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 2: prompt template ---------------- */}
      <Topic
        id="10-013"
        section={TPL}
        topic="template"
        title={<>แม่แบบคำสั่ง</>}
        body={<>ฟอร์มใบสั่งของ LangChain: คำคงที่พิมพ์ไว้ ช่องที่เปลี่ยนเติมทีหลัง</>}
        visual={<Form step="form" />}
      />
      <Explain
        id="10-014"
        section={TPL}
        phase="know"
        title={<>สองบรรทัดนี้พิมพ์เองทุกครั้ง</>}
        body={<>บทบาทกับหัวข้ออยู่ในข้อความเลย; อยากเปลี่ยนก็ต้องแก้ข้างใน และทุกที่ที่ copy ไป</>}
        visual={<Form step="literal" highlight="slots" />}
      />
      <Code
        id="10-015"
        section={TPL}
        phase="know"
        title={<>fromMessages: เปลี่ยนคำที่เปลี่ยนให้เป็นช่อง</>}
        body={<>อาร์เรย์ของคู่ <C>[role, template]</C>; <C>{'{role}'}</C> <C>{'{topic}'}</C> คือช่องว่าง ไม่ใช่ข้อความที่พิมพ์ออกไป</>}
        snippet="lesson12Template"
        lines={[[14, 17]]}
      />
      <Explain
        id="10-016"
        section={TPL}
        phase="parts"
        title={<>ชิ้นที่ 1: fromMessages สร้างฟอร์ม</>}
        body={<>ทุก <C>{'{...}'}</C> ในข้อความเป็นช่อง; คำที่เหลือคงที่ — ครัวเห็นมันเหมือนเดิมทุกครั้ง</>}
        visual={<Form step="form" highlight="slots" />}
      />
      <Explain
        id="10-017"
        section={TPL}
        phase="parts"
        title={<>ชิ้นที่ 2: formatMessages เติมช่อง</>}
        body={<>เรียก <C>formatMessages({'{ role, topic }'})</C> ได้ messages สองใบที่เติมค่าแล้ว — ยังไม่ส่งไปครัว</>}
        visual={<Form step="filled" />}
      />
      <Output
        id="10-018"
        section={TPL}
        phase="parts"
        title={<>ของจริง: สองใบที่เติมแล้ว</>}
        body={<>content มีคำที่เติมเข้าไป; <C>type</C> เป็น system กับ human ตามที่เขียนไว้</>}
        notice={<>ตัดบรรทัดที่ console.dir พิมพ์เกินมา (…)</>}
        snippet="formatMessages"
      />
      <Explain
        id="10-019"
        section={TPL}
        phase="parts"
        title={<>ชิ้นที่ 3: pipe ต่อฟอร์มเข้ากับครัว</>}
        body={<><C>prompt.pipe(llm)</C> สร้าง chain: เติมช่อง → ส่งเข้า llm; <C>invoke({'{ role, topic }'})</C> ครั้งเดียวจบ</>}
        visual={<Form step="chain" />}
      />
      <Example
        id="10-020"
        section={TPL}
        phase="example"
        title={<>chain เดียว เรียกได้ทุกหัวข้อ</>}
        body={<>สร้างครั้งเดียว แล้วเปลี่ยนแค่ค่าที่ส่ง — ไม่ต้องประกาศ message ใหม่</>}
        snippet="lesson12Chain"
        lines={[[28, 33], [35, 35]]}
      />
      <Error
        id="10-021"
        section={TPL}
        phase="watchout"
        title={<>ลืมเติมช่อง: Missing value</>}
        symptom={<><C>Missing value for input variable `topic`</C></>}
        cause={<>template มี <C>{'{topic}'}</C> แต่ <C>invoke</C> ไม่ได้ส่งมา</>}
        fix={<>ส่งให้ครบทุกช่อง</>}
        visual={<Form step="missing" />}
      />
      <Output
        id="10-022"
        section={TPL}
        phase="watchout"
        title={<>ของจริง: error บอกชื่อช่องที่ขาด</>}
        body={<><C>topic</C> คือช่องที่ยังว่าง; LangChain หยุดก่อนถึงครัว</>}
        notice={<>ตัดลิงก์ช่วยแก้ท้ายข้อความ (…)</>}
        snippet="probeC"
      />
      <Error
        id="10-023"
        section={TPL}
        phase="watchout"
        title={<>วงเล็บปีกกาใน JSON ถูกอ่านเป็นช่อง</>}
        symptom={<>error ชื่อช่องเป็น <C>&quot;name&quot;: &quot;ชื่อ&quot;</C></>}
        cause={<><C>{'{'}</C> เดี่ยวเปิดช่อง; JSON ใน template จึงกลายเป็นช่อง</>}
        fix={<>เขียน <C>{'{{'}</C> และ <C>{'}}'}</C></>}
        visual={<Form step="json" />}
      />
      <Output
        id="10-024"
        section={TPL}
        phase="watchout"
        title={<>ของจริง: ตัวอย่าง JSON กลายเป็นช่อง</>}
        body={<>ชื่อช่องที่ error คือทั้งก้อน <C>&quot;name&quot;: &quot;ชื่อ&quot;</C> — ไม่ใช่ JSON ที่พิมพ์ผิด</>}
        notice={<>ตัดลิงก์ช่วยแก้ท้ายข้อความ (…)</>}
        snippet="probeD"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="10-025"
        section="Closing"
        title={<>เขียน messages เอง หรือใช้แม่แบบ</>}
        left={<><C>เขียนเอง</C>: เปลี่ยนรูปได้ทุกครั้ง</>}
        right={<><C>แม่แบบ</C>: รูปเดิม เติมค่า</>}
        takeaway={<>แม่แบบไม่จำ: history ยังต้อง push เอง</>}
      />
      <Summary
        id="10-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>message 3 ชนิด</>,
          <>history ส่งทั้งก้อน</>,
          <>อ่านคำตอบด้วย <C>.text</C></>,
          <>แม่แบบ <C>ChatPromptTemplate</C></>,
          <>ต่อไป Part 11: structured output</>,
        ]}
      />
      <Sources
        id="10-027"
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
