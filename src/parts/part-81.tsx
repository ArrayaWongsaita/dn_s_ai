import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { CiteDesk, JudgeDesk, PrecisionDesk, VerifyLoop } from '../visuals/part-81';
import { listings, meta, outputs, topics } from './part-81.data';

const CITE = 'citation: อ้างการ์ดใบไหน';
const FAITH = 'faithfulness: มีหลักฐานในกองไหม';
const PRECISION = 'context precision: กองที่ค้นมาเกี่ยวกี่ใบ';
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part81() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="81-001"
        section="Opening"
        title={<>RAG citations: อ้างอิงให้ตรวจได้</>}
        body={<>จบ {'Part\u00A0นี้'} คุณทำให้คำตอบชี้ว่าอ้างการ์ดใบไหน ตรวจว่ามีหลักฐานรองรับ และวัดว่ากองที่ค้นมาเกี่ยวข้องจริง</>}
      />
      <Explain
        id="81-002"
        section="Opening"
        title={<>ตอบถูก แต่ยังตรวจไม่ได้</>}
        body={<>{'Part\u00A060'} แนบการ์ด [1] [2] ไปกับคำถาม; {'Part\u00A074'} วัดว่าการ์ดที่ถูกอยู่ในกอง แต่คำตอบยังไม่บอกว่าประโยคไหนอ้างใบไหน</>}
        visual={<VerifyLoop />}
      />

      {/* ---------------- Topic 1: citation ---------------- */}
      <Topic
        id="81-003"
        section={CITE}
        topic="citation"
        title={<>citation: อ้างการ์ดใบไหน</>}
        body={<>คำตอบต้องชี้การ์ดที่มันใช้</>}
        visual={<CiteDesk step="numbered" />}
      />
      <Explain
        id="81-004"
        section={CITE}
        phase="know"
        title={<>เติมเลขให้การ์ด แล้วให้คำตอบอ้าง</>}
        body={<>การ์ดแต่ละใบได้เลข [1], [2] ตามลำดับที่ค้นได้; คำตอบเขียนเลขนั้นท้ายประโยค — คนอ่านเปิดการ์ดใบนั้นดูได้</>}
        visual={<CiteDesk step="numbered" highlight="number" />}
      />
      <Code
        id="81-005"
        section={CITE}
        phase="know"
        title={<>ชิ้นที่ 1: ใส่เลขใน context</>}
        body={<>context สร้างจาก matches: เติม <C>[index + 1]</C> กับ <C>id</C> ไว้หน้าข้อความ — เลขนี้คือช่องในกอง</>}
        snippet="lesson"
        lines={[[22, 24]]}
        highlight={[[23, 23]]}
      />
      <Explain
        id="81-006"
        section={CITE}
        phase="parts"
        title={<>ชิ้นที่ 1: เลขบอกช่อง ไม่ใช่ id การ์ด</>}
        body={<>เลขในวงเล็บคือลำดับที่ค้นได้ ไม่ใช่ id การ์ด; <C>id=</C> ที่ต่อท้ายคือเลขการ์ดจริง — [1] อาจเป็นการ์ด 7 และ [2] เป็นการ์ด 1</>}
        visual={<CiteDesk step="numbered" highlight="id" />}
      />
      <Code
        id="81-007"
        section={CITE}
        phase="parts"
        title={<>ชิ้นที่ 2: คำสั่งให้อ้างท้ายประโยค</>}
        body={<>บอกโมเดลว่าต้องอ้าง [1], [2] ท้ายประโยค — เป็นคำขอ ไม่ใช่การบังคับ</>}
        snippet="lesson"
        lines={[[26, 30]]}
        highlight={[[30, 30]]}
      />
      <Explain
        id="81-008"
        section={CITE}
        phase="parts"
        title={<>ชิ้นที่ 3: regex ตรวจแค่ว่ามีเครื่องหมาย</>}
        body={<><C>{'/\\[[12]\\]/'}</C> ตอบแค่ว่ามี [1] หรือ [2] ในข้อความไหม — ไม่ได้เปิดการ์ดเทียบว่าเลขตรงกับประโยค</>}
        visual={<CiteDesk step="check" highlight="regex" />}
      />
      <Example
        id="81-009"
        section={CITE}
        phase="example"
        title={<>ผลจริง: คำตอบใส่ [1], [2] ท้ายประโยค</>}
        body={<>คำตอบจริงบอก 10 วันและ 15 วัน พร้อมเลขกำกับ; regex คืน true</>}
        snippet="answer"
        lines={[[39, 41]]}
      />
      <Error
        id="81-010"
        section={CITE}
        phase="watchout"
        title={<>อ้างผิดก็ยังผ่าน</>}
        symptom={<>has citation: true ทั้งที่ [1] ชี้การ์ด 15 วัน แต่ประโยคพูด 10 วัน</>}
        cause={<>regex เช็กแค่ว่ามี [1] หรือ [2]</>}
        fix={<>เปิดการ์ดตามเลขแล้วเทียบข้อความ</>}
        visual={<CiteDesk step="wrong" />}
      />
      <Output
        id="81-011"
        section={CITE}
        phase="watchout"
        title={<>ของจริง: ผิดได้ true ถูกได้ false</>}
        body={<>10 วันอ้าง [1] ที่เป็นการ์ด 15 วัน → true; คำตอบถูกแต่ไม่ใส่เลข → false</>}
        snippet="citationCheck"
        notice={<>{EXPERIMENT} · ตัดข้อความ (…)</>}
      />

      {/* ---------------- Topic 2: faithfulness ---------------- */}
      <Topic
        id="81-012"
        section={FAITH}
        topic="faithfulness"
        title={<>faithfulness: หลักฐานในกอง</>}
        body={<>citation บอกว่าอ้างใบไหน; faithfulness บอกว่าข้อความนั้นมีจริงในใบนั้น</>}
        visual={<JudgeDesk step="base" />}
      />
      <Explain
        id="81-013"
        section={FAITH}
        phase="know"
        title={<>นักชิมอ่านคำตอบเทียบกับกอง</>}
        body={<>LLM-as-judge ({'Part\u00A067'}) อ่าน context กับ answer แล้วบอกว่าทุกข้อความในคำตอบมีหลักฐานในกองไหม</>}
        visual={<JudgeDesk step="verdict" />}
      />
      <Code
        id="81-014"
        section={FAITH}
        phase="parts"
        title={<>ชิ้นที่ 1: ถาดคำตัดสิน 3 ช่อง</>}
        body={<>schema บังคับ <C>faithful</C>, <C>score</C> 0–1 และ <C>reason</C>; <C>withStructuredOutput</C> คืน object ตามแบบ ไม่ต้อง split ข้อความ</>}
        snippet="lesson"
        lines={[[43, 49]]}
        highlight={[[44, 45]]}
      />
      <Code
        id="81-015"
        section={FAITH}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบสั่งต้องมี context และ answer</>}
        body={<>นักชิมต้องเห็นทั้งกองและคำตอบ; ถ้าส่งไปอย่างเดียว จะไม่มีอะไรให้เทียบ</>}
        snippet="lesson"
        lines={[[51, 64]]}
        highlight={[[58, 58], [61, 61]]}
      />
      <Explain
        id="81-016"
        section={FAITH}
        phase="parts"
        title={<>ชิ้นที่ 3: faithful กับ score คนละคำถาม</>}
        body={<>faithful = ทุกข้อมีหลักฐาน; score = ระดับที่กองสนับสนุน — พลาดข้อเดียว faithful เป็น false แต่ score อาจไม่ใช่ 0</>}
        visual={<JudgeDesk step="score" highlight="score" />}
      />
      <Output
        id="81-017"
        section={FAITH}
        phase="example"
        title={<>ผลจริง: การ์ดจริง false 0.3, การ์ดผิด true 1</>}
        body={<>คำตอบเดิม 20 วัน: การ์ดจริง false 0.3; การ์ดผิด true 1</>}
        snippet="judgeResult"
        notice={<>{EXPERIMENT} · ตัด reason (…)</>}
      />
      <Error
        id="81-018"
        section={FAITH}
        phase="watchout"
        title={<>faithful true ไม่ได้แปลว่าถูก</>}
        symptom={<>การ์ดผิดทำให้คำตอบผิดได้ score 1</>}
        cause={<>นักชิมเทียบกับกองที่ให้ ไม่รู้ความจริงข้างนอก</>}
        fix={<>ใช้การ์ดที่สด + เทียบเฉลยอีกชั้น</>}
        visual={<JudgeDesk step="stale" />}
      />

      {/* ---------------- Topic 3: context precision ---------------- */}
      <Topic
        id="81-019"
        section={PRECISION}
        topic="precision"
        title={<>context precision: ใบที่เกี่ยว</>}
        body={<>กองอาจมีใบไม่เกี่ยวปนมา; precision บอกสัดส่วนที่ตรงกับใบเฉลย</>}
        visual={<PrecisionDesk step="base" />}
      />
      <Explain
        id="81-020"
        section={PRECISION}
        phase="know"
        title={<>เอาใบเฉลยเทียบกับกองที่หยิบ</>}
        body={<><C>relevantIds</C> = การ์ดที่ตอบคำถามได้; <C>retrievedIds</C> = การ์ดที่ค้นมา — ใบที่ตรงกัน ÷ ใบที่หยิบ</>}
        visual={<PrecisionDesk step="base" highlight="sets" />}
      />
      <Code
        id="81-021"
        section={PRECISION}
        phase="parts"
        title={<>ชิ้นที่ 1: relevantIds คือใบเฉลย</>}
        body={<>ใบเฉลยของ {'Part\u00A074'}: การ์ด 1 (10 วัน) กับ 7 (15 วัน) ตอบเรื่องลาพักร้อน — ใบที่ควรได้</>}
        snippet="lesson"
        lines={[[15, 17]]}
        highlight={[[17, 17]]}
      />
      <Code
        id="81-022"
        section={PRECISION}
        phase="parts"
        title={<>ชิ้นที่ 2: retrievedIds จาก rowid</>}
        body={<>Set ของ rowid ที่ค้นได้ (rowid = id การ์ด, {'Part\u00A071'}); กรองเอาเฉพาะที่อยู่ใน <C>relevantIds</C> แล้วนับ</>}
        snippet="lesson"
        lines={[[68, 71]]}
        highlight={[[68, 68]]}
      />
      <Code
        id="81-023"
        section={PRECISION}
        phase="parts"
        title={<>ชิ้นที่ 3: หารด้วยใบที่หยิบ</>}
        body={<>ตัวส่วนคือ <C>retrievedIds.size</C> — หยิบ 3 ตรง 2 = 0.67; ถ้าไม่มีใบหลอก หยิบ 2 ตรง 2 = 1.00</>}
        snippet="lesson"
        lines={[[73, 77]]}
        highlight={[[75, 75]]}
      />
      <Example
        id="81-024"
        section={PRECISION}
        phase="example"
        title={<>ผลจริง: precision 1.00 จากกอง [7, 1]</>}
        body={<>ทั้งสองใบอยู่ในเฉลย {'{1, 7}'} — 1.00 บอกว่ากองนี้ไม่มีใบหลอก</>}
        snippet="precision"
        lines={[[73, 77]]}
      />
      <Error
        id="81-025"
        section={PRECISION}
        phase="watchout"
        title={<>หารด้วยใบเฉลย ไม่ใช่ใบที่หยิบ</>}
        symptom={<>k = 3 ได้ 1.00 ทั้งที่มีใบไม่เกี่ยว</>}
        cause={<>ตัวหารเป็นจำนวนใบเฉลย ไม่ใช่ใบที่หยิบ</>}
        fix={<>หารด้วย <C>retrievedIds.size</C></>}
        visual={<PrecisionDesk step="wrong" />}
      />
      <Output
        id="81-026"
        section={PRECISION}
        phase="watchout"
        title={<>ของจริง: 0.67 กับ 1.00</>}
        body={<>หยิบ 3 ใบ [7, 1, 2] ตรงเฉลย 2 ใบ — หารด้วยใบที่หยิบ 0.67; หารด้วยใบเฉลย 1.00</>}
        snippet="precisionResult"
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) · recall-like = ÷ ใบเฉลย</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="81-027"
        section="Closing"
        title={<>ตรวจคำตอบ กับ ตรวจการค้น</>}
        left={<><B>citation + faithfulness</B>: อ้างใบไหน และมีหลักฐานไหม</>}
        right={<><B>context precision</B>: กองที่หยิบมาเกี่ยวกี่ใบ (ไม่สนลำดับ)</>}
        takeaway={<>ต้องครบทั้งสองชั้น</>}
      />
      <Summary
        id="81-028"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>บังคับ citation และตรวจว่ามี</>,
          <>ตรวจ faithfulness ด้วย LLM-as-judge</>,
          <>คำนวณ context precision จาก relevantIds</>,
          <>ต่อไป {'Part\u00A082'}: tool error</>,
        ]}
      />
      <Sources
        id="81-029"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.llamaindex.ai/en/stable/examples/query_engine/citation_query_engine/">LlamaIndex: CitationQueryEngine — sources start at 1 (docs.llamaindex.ai)</A>,
          <A href="https://platform.claude.com/docs/en/build-with-claude/citations">Anthropic: Citations — prompt-based vs API citations, document indices (platform.claude.com)</A>,
          <A href="https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/faithfulness/">RAGAS: Faithfulness — claims supported by the retrieved context (docs.ragas.io)</A>,
          <A href="https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/">RAGAS: Context Precision — rank-aware and ID-based formulas (docs.ragas.io)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/structured-output">LangChain: Structured output — withStructuredOutput (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
