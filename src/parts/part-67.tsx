import {
  A,
  B,
  C,
  Code,
  Compare,
  Cover,
  Deck,
  Error,
  Example,
  Explain,
  Output,
  Sources,
  Steps,
  Summary,
  Topic,
} from '../components';
import { QCBoard } from '../visuals/part-66';
import { Anchors, Calibration, EvalGap, JudgeDesk, Kitchens, OpinionCard } from '../visuals/part-67';
import { listings, meta, outputs, topics } from './part-67.data';

const JUDGE = 'judge: โมเดลอีกตัวให้คะแนน';
const MISSING = 'judge ที่ขาดข้อมูล';
const TRUST = 'เชื่อคะแนนได้แค่ไหน';
const SCORE_NOTICE = <>ผลจริงจากโค้ดทดลอง — คะแนนอาจขยับ ±1</>;

export default function Part67() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="67-001"
        section="Opening"
        title={<>LLM-as-judge: ให้โมเดลตรวจคำตอบ</>}
        body={<>จบ Part นี้ คุณเขียน judge — โมเดลอีกตัวที่ให้คะแนน — พร้อมเหตุผล และรู้ว่าเมื่อไรไม่ควรเชื่อถือ</>}
      />
      <Explain
        id="67-002"
        section="Opening"
        title={<>Part 66 ตรวจได้แค่คำตอบที่มีค่าเดียว</>}
        body={<>ใบตรวจ 5 แถวของ Part 66 เทียบทุกแถวกับค่าที่คาดไว้ค่าเดียว — ถูกหรือผิดชัดเจน</>}
        visual={<QCBoard step="stamp" />}
      />
      <Explain
        id="67-003"
        section="Opening"
        title={<>แต่คำตอบปลายเปิดมีคำตอบถูกหลายแบบ</>}
        body={<>สองคำตอบอาจพูดเรื่องเดียวกันด้วยคำต่างกัน แต่ <C>assert.equal</C> ไม่มีทางรู้ว่าทั้งคู่ถูก</>}
        visual={<EvalGap />}
      />
      <Output
        id="67-004"
        section="Opening"
        title={<>ผลจริง: assert.equal ฟ้องตั้งแต่คู่แรก</>}
        body={<>ข้อความไม่เหมือนกันจึงไม่ผ่าน แม้ความหมายของทั้งสองคำตอบจะถูก</>}
        notice={<>ผลจริงจากโค้ดทดลอง — ตัด stack</>}
        snippet="assertOpen"
      />

      {/* ---------------- Topic 1: judge ---------------- */}
      <Topic
        id="67-005"
        section={JUDGE}
        topic="judge"
        title={<>judge: โมเดลอีกตัวให้คะแนน</>}
        body={<>โมเดลที่สองอ่านคำถามกับคำตอบแล้วให้คะแนน</>}
        visual={<JudgeDesk step="flow" />}
      />
      <Explain
        id="67-006"
        section={JUDGE}
        phase="know"
        title={<>ให้โมเดลอีกตัวอ่านคำตอบ</>}
        body={<>judge อ่านคำถามกับคำตอบ แล้วให้คะแนนพร้อมเหตุผล; วิธีนี้เรียกว่า LLM-as-judge</>}
        visual={<JudgeDesk step="flow" highlight="judge" />}
      />
      <Steps
        id="67-007"
        section={JUDGE}
        phase="parts"
        title={<>สี่ชิ้นของ judge</>}
        items={[
          <>rubric — เกณฑ์ให้คะแนนแต่ละระดับ</>,
          <>คำถาม + คำตอบ — สิ่งที่ judge อ่าน</>,
          <>schema — รูปของ <C>score</C> กับ <C>reason</C></>,
          <>เกณฑ์ผ่าน — <C>score &gt;= 4</C> อยู่ในโค้ดเรา</>,
        ]}
      />
      <Explain
        id="67-008"
        section={JUDGE}
        phase="parts"
        title={<>rubric บอกว่า 1 กับ 5 ต่างกันอย่างไร</>}
        body={<>เช่น 5 = ถูกต้องครบ, 3 = ถูกบางส่วน, 1 = ผิด; judge ใช้เกณฑ์นี้ตัดสิน ไม่ใช่รสนิยม</>}
        visual={<JudgeDesk step="rubric" highlight="rubric" />}
      />
      <Explain
        id="67-009"
        section={JUDGE}
        phase="parts"
        title={<>judge ต้องเห็นทั้งคำถามและคำตอบ</>}
        body={<>ถ้าส่งแต่คำตอบ judge ไม่รู้ว่า "5" ผิดหรือถูก — คำถามคือหลักฐานขั้นต่ำ</>}
        visual={<JudgeDesk step="inputs" highlight="inputs" />}
      />
      <Code
        id="67-010"
        section={JUDGE}
        phase="parts"
        title={<>schema บังคับให้ตอบครบสองช่อง</>}
        body={<><C>score</C> เป็นตัวเลข 1–5, <C>reason</C> เป็นข้อความ; <C>withStructuredOutput</C> คืน object ตามรูปนี้ทุกครั้ง</>}
        snippet="lesson"
        lines={[[17, 22]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="67-011"
        section={JUDGE}
        phase="parts"
        title={<>เกณฑ์ผ่านเป็นของเรา ไม่ใช่ของ judge</>}
        body={<>judge ให้ <C>score</C> มา; โค้ดเราตัดสินว่า <C>score &gt;= 4</C> คือผ่าน — เปลี่ยนเกณฑ์ได้โดยไม่ต้องแก้ judge</>}
        visual={<JudgeDesk step="gate" highlight="gate" />}
      />
      <Code
        id="67-012"
        section={JUDGE}
        phase="example"
        title={<>ประกอบข้อความเดียวส่งให้ judge</>}
        body={<>ในเดโม ข้อความมีคำสั่งให้คะแนน 1–5, คำถาม และคำตอบ; ลูปหยิบ case ทีละใบ</>}
        snippet="lesson"
        lines={[[35, 46]]}
        highlight={[[42, 43]]}
      />
      <Example
        id="67-013"
        section={JUDGE}
        phase="example"
        title={<>ผลจริง: ผ่านทั้งสองเคส</>}
        body={<>judge ให้ <C>score=5</C> ทั้งคู่ เพราะคำตอบถูกและชัดเจน; reason อธิบายว่าทำไม</>}
        notice={<>ผลรันจริงของ lesson; score อาจขยับถ้ารันใหม่</>}
        snippet="lesson"
        lines={[[48, 51]]}
      />

      {/* ---------------- Topic 2: missing inputs ---------------- */}
      <Topic
        id="67-014"
        section={MISSING}
        topic="missing"
        title={<>judge ที่ขาดข้อมูล</>}
        body={<>ให้อะไรไม่ครบ ก็ได้คำตอบที่ไม่น่าเชื่อ</>}
        visual={<JudgeDesk step="missing" />}
      />
      <Explain
        id="67-015"
        section={MISSING}
        phase="know"
        title={<>judge รู้เท่าที่เราใส่ใน prompt</>}
        body={<>มันไม่เห็นคำถาม ไม่เห็นนโยบาย และไม่รู้เกณฑ์; ถ้าขาดอะไร มันจะเดาแทน และมักเดาอย่างมั่นใจ</>}
        visual={<JudgeDesk step="missing" highlight="judge" />}
      />
      <Steps
        id="67-016"
        section={MISSING}
        phase="watchout"
        title={<>สามอย่างที่ขาดแล้วคะแนนผิด</>}
        items={[
          <>rubric กว้าง: คะแนนแกว่งที่เกณฑ์ผ่าน</>,
          <>ไม่มีคำถาม: คำตอบผิดก็ได้ 5</>,
          <>ไม่มีหลักฐาน: ขัดกันก็ยังผ่าน</>,
        ]}
      />
      <Error
        id="67-017"
        section={MISSING}
        phase="watchout"
        title={<>rubric กว้าง: คะแนนแกว่งที่เกณฑ์ผ่าน</>}
        symptom={<>คำตอบเดิมได้ 4 บ้าง 3 บ้าง</>}
        cause={<>เลข 1–5 ไม่ได้บอกว่า 3 กับ 4 ต่างกันตรงไหน</>}
        fix={<>เขียนความหมายของทุกระดับ เช่น 5, 3, 1</>}
        visual={<JudgeDesk step="vague" />}
      />
      <Output
        id="67-018"
        section={MISSING}
        phase="watchout"
        title={<>ผลจริง: กว้างแกว่ง · มีระดับนิ่ง</>}
        body={<>rubric กว้างได้ 4 4 3 3 3 (ผ่าน 2/5); rubric มีระดับได้ 3 ทุกครั้ง (ผ่าน 0/5)</>}
        notice={SCORE_NOTICE}
        snippet="probeA"
      />
      <Error
        id="67-019"
        section={MISSING}
        phase="watchout"
        title={<>ไม่มีคำถาม: คำตอบผิดก็ได้&nbsp;5</>}
        symptom={<>คำตอบ "5" ของโจทย์ 2+2 ได้ <C>score=5</C></>}
        cause={<>judge ไม่รู้ว่าโจทย์คืออะไร จึงตัดสินแค่ว่าคำตอบเขียนดี</>}
        fix={<>ส่งคำถามไปพร้อมคำตอบทุกครั้ง</>}
        visual={<JudgeDesk step="missingQuestion" />}
      />
      <Output
        id="67-020"
        section={MISSING}
        phase="watchout"
        title={<>ผลจริง: ใส่คำถามแล้วตกทันที</>}
        body={<>คำตอบ "5": มีคำถามได้ <C>score=1</C>, ไม่มีคำถามได้ <C>score=5</C> — ต่างกันที่คำถาม</>}
        notice={SCORE_NOTICE}
        snippet="probeC"
      />
      <Error
        id="67-021"
        section={MISSING}
        phase="watchout"
        title={<>ไม่มีหลักฐาน: ขัดกันก็ยังผ่าน</>}
        symptom={<>ตอบว่า 30 วันกับ 7 วัน ก็ได้ 5 ทั้งคู่</>}
        cause={<>judge ไม่มีนโยบายร้านให้เทียบว่าอันไหนถูก</>}
        fix={<>แนบข้อความอ้างอิงหรือนโยบายไปใน prompt</>}
        visual={<JudgeDesk step="missingEvidence" />}
      />
      <Output
        id="67-022"
        section={MISSING}
        phase="watchout"
        title={<>ผลจริง: มีนโยบายแล้วจับได้</>}
        body={<>ไม่ให้นโยบาย: 30 วัน = 5, 7 วัน = 5; ให้นโยบาย: 30 วัน = 1, 7 วัน = 5</>}
        notice={<>ผลจริงจากโค้ดทดลอง — ตัด reason</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 3: trust ---------------- */}
      <Topic
        id="67-023"
        section={TRUST}
        topic="trust"
        title={<>เชื่อคะแนนได้แค่ไหน</>}
        body={<>คะแนนของ judge เป็นความเห็น ไม่ใช่ความจริง</>}
        visual={<OpinionCard />}
      />
      <Explain
        id="67-024"
        section={TRUST}
        phase="know"
        title={<>judge เก่งแค่ไหนก็เห็นแค่ข้อความ</>}
        body={<>นักชิมจริงได้ลิ้มรสจาน แต่ judge อ่านแค่ข้อความ — คำตอบที่เขียนดีแต่ผิดจึงผ่านได้</>}
        visual={<OpinionCard lit="judge" />}
      />
      <Steps
        id="67-025"
        section={TRUST}
        phase="parts"
        title={<>สามอย่างที่ทำให้เชื่อคะแนนได้</>}
        items={[
          <>rubric มีระดับ: นิยาม 1, 3, 5</>,
          <>judge คนละครัว: ไม่เข้าข้างตัวเอง</>,
          <>calibrate: เทียบคะแนนกับคน</>,
        ]}
      />
      <Explain
        id="67-026"
        section={TRUST}
        phase="parts"
        title={<>rubric ที่มีระดับทำให้คะแนนนิ่ง</>}
        body={<>เขียนว่า 1, 3, 5 หมายถึงอะไร; สเกลสั้นแต่ทุกระดับชัด มักดีกว่าสเกลกว้างที่ระดับกลางไม่นิยาม</>}
        visual={<Anchors />}
      />
      <Explain
        id="67-027"
        section={TRUST}
        phase="parts"
        title={<>ใช้ judge คนละครัวกับผู้ตอบ</>}
        body={<>โมเดลมักให้คะแนนคำตอบของตัวเองสูงกว่า เรียกว่า <C>self-enhancement</C> — ถ้าเลือกได้ใช้ตระกูลอื่น</>}
        visual={<Kitchens />}
      />
      <Explain
        id="67-028"
        section={TRUST}
        phase="parts"
        title={<>calibrate: เทียบ judge กับคนบนตัวอย่าง</>}
        body={<>ให้คนให้คะแนนชุดตัวอย่าง เทียบกับ judge; เก็บข้อที่ต่างเป็น <C>few-shot</C> แล้ววัดซ้ำบนชุดที่เหลือ</>}
        visual={<Calibration step="known" />}
      />
      <Error
        id="67-029"
        section={TRUST}
        phase="watchout"
        title={<>ไม่ calibrate: ผ่านผิดทั้งปี</>}
        symptom={<>คะแนนนิ่ง แต่คนตรวจไม่ผ่าน</>}
        cause={<>ไม่เคยเทียบกับคน จึงไม่รู้ว่า judge ผ่านผิด (<C>false pass</C>)</>}
        fix={<>สุ่มตัวอย่างเทียบคน และนับ <C>false pass</C></>}
        visual={<Calibration step="unknown" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="67-030"
        section="Closing"
        title={<>judge กับคน ใช้ต่างกัน</>}
        left={<><B>judge</B>: เร็ว ประหยัด กวาดทุกเคส</>}
        right={<><B>คน</B>: ช้า แพง แต่เป็นความจริง</>}
        takeaway={<>ให้ judge กวาดก่อน แล้วให้คนตรวจตัวอย่างและเคสสำคัญ</>}
      />
      <Summary
        id="67-031"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน judge: <C>score</C> + <C>reason</C></>,
          <>ส่ง rubric, คำถาม, หลักฐาน</>,
          <>ตั้งเกณฑ์ผ่าน <C>&gt;= 4</C></>,
          <>judge คนละครัว, calibrate</>,
          <>ต่อไป Part 68: guardrails</>,
        ]}
      />
      <Sources
        id="67-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/langsmith/llm-as-judge">LangChain docs: How to define an LLM-as-a-judge evaluator (docs.langchain.com)</A>,
          <A href="https://www.langchain.com/articles/llm-as-a-judge">LangChain: What is LLM-as-a-Judge & How Can it Evaluate AI Agents? (langchain.com)</A>,
          <A href="https://developers.openai.com/cookbook/examples/custom-llm-as-a-judge">OpenAI cookbook: Custom LLM as a judge (developers.openai.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models — structured output, withStructuredOutput (docs.langchain.com)</A>,
          <A href="https://nodejs.org/api/assert.html">Node.js docs: Assert — equal, AssertionError (nodejs.org)</A>,
        ]}
      />
    </Deck>
  );
}
