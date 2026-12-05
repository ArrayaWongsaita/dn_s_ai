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
  Flow,
  Output,
  Sources,
  Summary,
  Topic,
} from '../components';
import { QCBoard, Stack as StepStack } from '../visuals/part-66';
import { EvalGap, JudgeDesk, TrustBoard } from '../visuals/part-67';
import { listings, meta, outputs, topics } from './part-67.data';

const JUDGE = 'judge: โมเดลอีกตัวให้คะแนน';
const MISSING = 'judge ที่ขาดข้อมูล';
const TRUST = 'เชื่อคะแนนได้แค่ไหน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE_NOTICE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;
const SCORE_NOTICE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — คะแนนอาจขยับ ±1</>;

export default function Part67() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="67-001"
        section="Opening"
        title={<>LLM-as-judge: ให้โมเดลตรวจคำตอบ</>}
        body={<>จบ Part นี้ คุณเขียน judge ที่ให้คะแนนคำตอบปลายเปิดพร้อมเหตุผล และรู้ว่าเมื่อไรไม่ควรเชื่อคะแนนนั้น</>}
      />
      <Explain
        id="67-002"
        section="Opening"
        title={<>Part 66: เคสที่คำตอบมีค่าเดียว</>}
        body={<>ใบตรวจก่อนเปิดร้านของ Part 66 — case = <C>name</C> / <C>run</C> / <C>assert</C>; ทั้ง 5 เคสมีค่าที่คาดไว้ค่าเดียว</>}
        visual={<QCBoard step="stamp" />}
      />
      <Explain
        id="67-003"
        section="Opening"
        title={<>แต่คำตอบปลายเปิดไม่มีค่าเดียว</>}
        body={<>คำถาม "อธิบาย embedding" มีคำตอบถูกได้หลายแบบ <C>assert</C> ต้องเลือกข้อความเดียว — คำตอบดี ๆ จึงถูกตัดสินว่าผิด</>}
        visual={<EvalGap step="open" />}
      />
      <Output
        id="67-004"
        section="Opening"
        title={<>ผลจริง: คำตอบถูกสองใบไม่เท่ากัน</>}
        body={<><C>assert.equal</C> ฟ้องตั้งแต่คู่แรก เพราะข้อความต่างกัน แม้ความหมายถูก</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัด stack</>}
        snippet="assertOpen"
      />

      {/* ---------------- Topic 1: judge ---------------- */}
      <Topic
        id="67-005"
        section={JUDGE}
        topic="judge"
        title={<>judge: โมเดลอีกตัวให้คะแนน</>}
        body={<>ให้โมเดลอ่านคำตอบแล้วให้คะแนนตามเกณฑ์</>}
        visual={<JudgeDesk step="flow" />}
      />
      <Explain
        id="67-006"
        section={JUDGE}
        phase="know"
        title={<>คำตอบปลายเปิดต้องมีคนอ่าน</>}
        body={<>เราให้โมเดลอีกตัวอ่านคำถามกับคำตอบ แล้วบอกว่าดีแค่ไหนพร้อมเหตุผล — วิธีนี้เรียกว่า <C>LLM-as-judge</C></>}
        visual={<JudgeDesk step="flow" highlight="judge" />}
      />
      <Code
        id="67-007"
        section={JUDGE}
        phase="know"
        title={<>judge เขียนด้วย schema สองช่อง</>}
        body={<>score 1–5, reason เป็นข้อความ; <C>judge = llm.withStructuredOutput(judgeSchema)</C> แบบเดียวกับ Part 11</>}
        snippet="lesson"
        lines={[[17, 22]]}
      />
      <Explain
        id="67-008"
        section={JUDGE}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ judge</>}
        body={<>rubric, คำถาม+คำตอบ, schema และเส้นผ่าน/ไม่ผ่าน</>}
        visual={<StepStack steps={['1 rubric', '2 คำถาม+คำตอบ', '3 schema', '4 เส้นผ่าน']} />}
      />
      <Explain
        id="67-009"
        section={JUDGE}
        phase="parts"
        title={<>ชิ้นที่ 1: rubric คือเกณฑ์ให้คะแนน</>}
        body={<>บอกว่า 1 กับ 5 ต่างกันอย่างไร เช่น 5 = ถูกต้องครบ, 1 = ผิด — judge ใช้เกณฑ์นี้ตัดสิน</>}
        visual={<JudgeDesk step="rubric" highlight="rubric" />}
      />
      <Explain
        id="67-010"
        section={JUDGE}
        phase="parts"
        title={<>ชิ้นที่ 2: ต้องเห็นทั้งคำถามและคำตอบ</>}
        body={<>ถ้าส่งแต่คำตอบ judge ไม่รู้ว่า "5" ผิดหรือถูก — คำถามคือหลักฐานขั้นต่ำ</>}
        visual={<JudgeDesk step="inputs" highlight="slip" />}
      />
      <Explain
        id="67-011"
        section={JUDGE}
        phase="parts"
        title={<>ชิ้นที่ 3: schema บังคับรูปคำตอบ</>}
        body={<>ได้ score กับ reason ครบทุกครั้ง ไม่ต้องเดาว่าโมเดลจะเขียนอะไร</>}
        visual={<JudgeDesk step="verdict" highlight="card" />}
      />
      <Explain
        id="67-012"
        section={JUDGE}
        phase="parts"
        title={<>ชิ้นที่ 4: เส้นผ่านเป็นของเรา</>}
        body={<>judge ให้คะแนนมา แต่เราตัดสินว่า <C>score &gt;= 4</C> คือผ่าน — เกณฑ์อยู่ในโค้ด ไม่ใช่ในโมเดล</>}
        visual={<JudgeDesk step="gate" highlight="gate" />}
      />
      <Code
        id="67-013"
        section={JUDGE}
        phase="example"
        title={<>สร้าง prompt ให้ judge</>}
        body={<>ประกอบ rubric + คำถาม + คำตอบ เป็นข้อความเดียว แล้วส่งให้ judge อ่าน</>}
        snippet="lesson"
        lines={[[35, 46]]}
      />
      <Example
        id="67-014"
        section={JUDGE}
        phase="example"
        title={<>ตัดสินด้วย score + ผลจริง</>}
        body={<>ถ้า <C>score &gt;= 4</C> พิมพ์ PASS พร้อม reason — ผลจริงผ่านทั้งสองเคส</>}
        notice={<>ผลรันจริงของ lesson; คะแนนอาจขยับถ้ารันใหม่</>}
        snippet="lesson"
        lines={[[48, 51]]}
      />

      {/* ---------------- Topic 2: missing inputs ---------------- */}
      <Topic
        id="67-015"
        section={MISSING}
        topic="missing"
        title={<>judge ที่ขาดข้อมูล</>}
        body={<>ให้อะไรไม่ครบ ก็ได้คำตอบที่ไม่น่าเชื่อ</>}
        visual={<JudgeDesk step="missing" />}
      />
      <Explain
        id="67-016"
        section={MISSING}
        phase="know"
        title={<>judge รู้เท่าที่เราใส่ใน prompt</>}
        body={<>มันไม่เห็นคำถาม ไม่เห็นนโยบาย และไม่รู้เกณฑ์ — ถ้าขาดอะไร มันจะเดาแทน และเดาได้มั่นใจ</>}
        visual={<JudgeDesk step="missing" highlight="slots" />}
      />
      <Explain
        id="67-017"
        section={MISSING}
        phase="watchout"
        title={<>ต่อไป: 3 อย่างที่ถ้าขาดแล้วคะแนนผิด</>}
        body={<>rubric, คำถาม, หลักฐาน — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="67-018"
        section={MISSING}
        phase="watchout"
        title={<>rubric กว้าง: คะแนนแกว่งที่เส้นผ่าน</>}
        symptom={<>คำตอบเดิมได้ 4 บ้าง 3 บ้าง</>}
        cause={<>1–5 ไม่ได้บอกว่า 3 กับ 4 ต่างกันตรงไหน</>}
        fix={<>เขียนความหมายของแต่ละระดับ</>}
        visual={<JudgeDesk step="vague" />}
      />
      <Output
        id="67-019"
        section={MISSING}
        phase="watchout"
        title={<>ผลจริง: ผ่าน 2/5 กับ 0/5</>}
        body={<>rubric กว้างให้ 4 4 3 3 3 (ผ่าน 2 รอบ); rubric มีระดับให้ 3 ทั้ง 5 รอบ (ไม่ผ่าน)</>}
        notice={SCORE_NOTICE}
        snippet="probeA"
      />
      <Error
        id="67-020"
        section={MISSING}
        phase="watchout"
        title={<>ไม่มีคำถาม: ตอบผิดก็ได้ 5</>}
        symptom={<>"5" ได้ <C>score=5</C></>}
        cause={<>judge ไม่รู้ว่าโจทย์คือ 2+2</>}
        fix={<>ส่งคำถามไปพร้อมคำตอบทุกครั้ง</>}
        visual={<JudgeDesk step="missingQuestion" />}
      />
      <Output
        id="67-021"
        section={MISSING}
        phase="watchout"
        title={<>ผลจริง: ใส่คำถามแล้วตกทันที</>}
        body={<>คำตอบ "5": มีคำถามได้ <C>score=1</C>, ไม่มีคำถามได้ <C>score=5</C> — คนละผล</>}
        notice={SCORE_NOTICE}
        snippet="probeC"
      />
      <Error
        id="67-022"
        section={MISSING}
        phase="watchout"
        title={<>ไม่มีหลักฐาน: ขัดกันก็ยังผ่าน</>}
        symptom={<>ตอบ 30 วันกับ 7 วันได้ 5 ทั้งคู่</>}
        cause={<>judge ไม่มีนโยบายร้านให้เทียบ</>}
        fix={<>แนบข้อความอ้างอิง/นโยบายไปด้วย</>}
        visual={<JudgeDesk step="missingEvidence" />}
      />
      <Output
        id="67-023"
        section={MISSING}
        phase="watchout"
        title={<>ผลจริง: มีนโยบายแล้วจับได้</>}
        body={<>ไม่ให้นโยบาย: 30 = 5, 7 = 5; ให้ นโยบาย: 30 = 1, 7 = 5 — คะแนนอาจขยับ ±1</>}
        notice={<>{PROBE_NOTICE} — ตัด reason</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 3: trust ---------------- */}
      <Topic
        id="67-024"
        section={TRUST}
        topic="trust"
        title={<>เชื่อคะแนนได้แค่ไหน</>}
        body={<>คะแนนเป็นความเห็น ไม่ใช่ความจริง</>}
        visual={<TrustBoard step="all" />}
      />
      <Explain
        id="67-025"
        section={TRUST}
        phase="know"
        title={<>judge เก่งแค่ไหนก็ยังเป็นความเห็น</>}
        body={<>นักชิมจริงได้ลิ้มรสจาน แต่ judge อ่านแค่ข้อความ — คำตอบที่เขียนดีแต่ผิดจึงผ่านได้; คะแนนจึงเป็นความเห็น ไม่ใช่ความจริง</>}
        visual={<TrustBoard step="opinion" />}
      />
      <Explain
        id="67-026"
        section={TRUST}
        phase="parts"
        title={<>ต่อไป: 3 อย่างที่ทำให้เชื่อได้</>}
        body={<>rubric มีระดับ, judge คนละครัว และเทียบคะแนนกับคน — แล้วดู 2 ข้อควรระวัง</>}
        visual={<StepStack steps={['1 rubric มีระดับ', '2 judge คนละครัว', '3 เทียบคะแนน']} />}
      />
      <Explain
        id="67-027"
        section={TRUST}
        phase="parts"
        title={<>อย่างที่ 1: rubric ที่มีระดับ</>}
        body={<>เขียนว่า 1, 3, 5 หมายถึงอะไร; สเกลสั้น ๆ ที่ทุกระดับนิยามชัด มักดีกว่าสเกลกว้าง</>}
        visual={<TrustBoard step="anchors" />}
      />
      <Explain
        id="67-028"
        section={TRUST}
        phase="parts"
        title={<>อย่างที่ 2: judge คนละครัว</>}
        body={<>ถ้าใช้โมเดลตระกูลเดียวกับผู้ตอบ มันอาจเข้าข้างคำตอบของตัวเอง (<C>self-enhancement</C>) — ใช้ตระกูลอื่นถ้าเลือกได้</>}
        visual={<TrustBoard step="separate" />}
      />
      <Explain
        id="67-029"
        section={TRUST}
        phase="parts"
        title={<>อย่างที่ 3: calibrate กับคน</>}
        body={<>เทียบคะแนน judge กับคนบนตัวอย่างหนึ่งชุด; เก็บข้อที่คนแก้เป็น <C>few-shot</C> แล้ววัดว่าตรงกันกี่เปอร์เซ็นต์บนชุดที่เหลือ</>}
        visual={<TrustBoard step="calibrate" />}
      />
      <Explain
        id="67-030"
        section={TRUST}
        phase="watchout"
        title={<>ระวัง: judge ครัวเดียวกับคนตอบ</>}
        body={<>งานวิจัยพบว่า judge มักให้คะแนนคำตอบแบบของตัวเองสูงกว่า — ถ้าเป็นไปได้ใช้โมเดลต่างตระกูลกับผู้ตอบ</>}
        visual={<TrustBoard step="self" />}
      />
      <Explain
        id="67-031"
        section={TRUST}
        phase="watchout"
        title={<>ระวัง: ไม่ calibrate = ผ่านผิดทั้งปี</>}
        body={<>judge ที่ไม่เคยเทียบกับคนอาจให้คะแนนซ้ำได้แต่ยังผิด — <C>false pass</C> = ผ่านทั้งที่คนไม่ผ่าน; สุ่มตัวอย่างเทียบคน</>}
        visual={<TrustBoard step="uncalibrated" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="67-032"
        section="Closing"
        title={<>judge กับคน ใช้ต่างกัน</>}
        left={<><B>judge</B>: เร็ว ประหยัด กวาดทุกเคส</>}
        right={<><B>คน</B>: ช้า แพง แต่เป็นความจริง</>}
        takeaway={<>ให้ judge กวาดก่อน แล้วให้คนตรวจตัวอย่าง/เคสสำคัญ</>}
      />
      <Summary
        id="67-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน judge: <C>score</C> + <C>reason</C></>,
          <>ส่ง rubric, คำถาม, หลักฐาน</>,
          <>ตั้งเส้นผ่าน <C>&gt;= 4</C></>,
          <>judge คนละครัว + calibrate</>,
          <>ต่อไป Part 68: guardrails</>,
        ]}
      />
      <Sources
        id="67-034"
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
