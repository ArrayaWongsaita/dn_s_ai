import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { CiteDesk, JudgeDesk, PrecisionDesk, Stack, VerifyLoop } from '../visuals/part-81';
import { listings, meta, outputs, topics } from './part-81.data';

const CITE = 'citation: เลข [1] [2] บอกว่าอ้างใบไหน';
const FAITH = 'faithfulness: คำตอบมีหลักฐานในกองไหม';
const PRECISION = 'context precision: การ์ดที่ค้นมาเกี่ยวกี่ใบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part81() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="81-001"
        section="Opening"
        title={<>RAG citations: อ้างอิงให้ตรวจได้</>}
        body={<>จบ Part นี้คุณบังคับ citation ตรวจ faithfulness และวัด context precision ได้</>}
      />
      <Explain
        id="81-002"
        section="Opening"
        title={<>คำตอบที่ถูกแต่ตรวจไม่ได้</>}
        body={<>Part 60 แนบการ์ด [1] [2] ไปกับคำถาม · Part 74 วัดว่าการ์ดที่ถูกอยู่ในกองไหม · แต่ยังไม่มีอะไรบอกว่าประโยคไหนอ้างใบไหน</>}
        visual={<VerifyLoop />}
      />

      {/* ---------------- Topic 1: citation ---------------- */}
      <Topic
        id="81-003"
        section={CITE}
        topic="citation"
        title={<>citation: เลข [1] [2] บอกว่าอ้างใบไหน</>}
        body={<>คำตอบต้องชี้กลับไปที่การ์ด</>}
        visual={<CiteDesk step="base" />}
      />
      <Explain
        id="81-004"
        section={CITE}
        phase="know"
        title={<>คำตอบที่อ้างได้ ตรวจต่อได้</>}
        body={<>เติมเลขให้การ์ดแต่ละใบ แล้วขอให้โมเดลเขียน [1] [2] ท้ายประโยค — คนอ่านเปิดการ์ดใบนั้นดูได้</>}
        visual={<CiteDesk step="base" highlight="marker" />}
      />
      <Code
        id="81-005"
        section={CITE}
        phase="know"
        title={<>ขอให้อ้างในใบสั่ง</>}
        body={<>สร้าง context จาก matches; คำสั่งบอกให้อ้าง [1], [2] ท้ายประโยค แล้วแนบ context กับคำถาม</>}
        snippet="lesson"
        lines={[[22, 24], [26, 30]]}
      />
      <Explain
        id="81-006"
        section={CITE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ citation</>}
        body={<>เลขใน context, คำสั่งให้อ้าง และตัวตรวจว่ามีเครื่องหมาย</>}
        visual={<Stack steps={['1 เลขใน context', '2 คำสั่งอ้าง', '3 regex ตรวจ']} />}
      />
      <Explain
        id="81-007"
        section={CITE}
        phase="parts"
        title={<>ชิ้นที่ 1: เลขในกอง ไม่ใช่ id การ์ด</>}
        body={<><C>{'[${index + 1}]'}</C> นับตามลำดับที่ค้นได้; เก็บ <C>id=</C> ไว้เปิดการ์ดจริง — แบบที่ Part 71 เตือน: [1] = การ์ด 7, [2] = การ์ด 1</>}
        visual={<CiteDesk step="numbered" highlight="position" />}
      />
      <Explain
        id="81-008"
        section={CITE}
        phase="parts"
        title={<>ชิ้นที่ 2: คำสั่งให้อ้างท้ายประโยค</>}
        body={<>บอกทั้งรูปแบบ [1], [2] และตำแหน่งท้ายประโยค; เป็นคำขอ ไม่ใช่การบังคับ — โมเดลอาจลืมหรืออ้างผิด</>}
        visual={<CiteDesk step="prompt" highlight="prompt" />}
      />
      <Explain
        id="81-009"
        section={CITE}
        phase="parts"
        title={<>ชิ้นที่ 3: regex ตรวจแค่ว่ามีเครื่องหมาย</>}
        body={<><C>{'/\\[[12]\\]/'}</C> หา [1] หรือ [2] ในข้อความ → true/false; ไม่ได้เปิดการ์ดดูว่าเลขนั้นตรงกับประโยค</>}
        visual={<CiteDesk step="check" highlight="regex" />}
      />
      <Example
        id="81-010"
        section={CITE}
        phase="example"
        title={<>ผลจริง: คำตอบพร้อมเลขและ has citation</>}
        body={<>คำตอบจริงเขียน [1], [2] ท้ายประโยค; regex คืน true</>}
        snippet="answer"
        lines={[[39, 41]]}
      />
      <Explain
        id="81-011"
        section={CITE}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่ regex ไม่บอก</>}
        body={<>เรื่องที่ 1 อ้างผิดก็ผ่าน · เรื่องที่ 2 คำตอบถูกแต่ไม่ใส่เลขก็ตก</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="81-012"
        section={CITE}
        phase="watchout"
        title={<>อ้างผิดก็ยังผ่าน</>}
        symptom={<><C>has citation: true</C> ทั้งที่ [1] ชี้การ์ด 7 (15 วัน) แต่ประโยคพูด 10 วัน</>}
        cause={<>regex ไม่เปิดการ์ดเทียบ</>}
        fix={<>เปิดการ์ดตามเลขแล้วเทียบ</>}
        visual={<CiteDesk step="wrong" />}
      />
      <Output
        id="81-013"
        section={CITE}
        phase="watchout"
        title={<>ของจริง: ผิดได้ true ถูกได้ false</>}
        body={<>ประโยคอ้างผิด → true · ประโยคถูกแต่ไม่ใส่เลข → false</>}
        snippet="citationCheck"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดข้อความ (…)</>}
      />

      {/* ---------------- Topic 2: faithfulness ---------------- */}
      <Topic
        id="81-014"
        section={FAITH}
        topic="faithfulness"
        title={<>faithfulness: คำตอบมีหลักฐานในกองไหม</>}
        body={<>ให้นักชิมเทียบคำตอบกับ context</>}
        visual={<JudgeDesk step="base" />}
      />
      <Explain
        id="81-015"
        section={FAITH}
        phase="know"
        title={<>แยกประโยคแล้วถามว่ามีในกองไหม</>}
        body={<>นักชิม (Part 67) เช็กทุกประโยคกับการ์ดที่แนบไป; มีข้อเดียวที่ไม่มี → faithful false, score ต่ำกว่า 1</>}
        visual={<JudgeDesk step="base" highlight="claims" />}
      />
      <Code
        id="81-016"
        section={FAITH}
        phase="know"
        title={<>ถาดคำตัดสิน 3 ช่อง</>}
        body={<><C>faithful</C> true/false, <C>score</C> 0–1, <C>reason</C> เหตุผลสั้น ๆ — <C>withStructuredOutput</C> คืน object ตาม schema</>}
        snippet="lesson"
        lines={[[43, 49]]}
      />
      <Explain
        id="81-017"
        section={FAITH}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของนักชิม</>}
        body={<>schema, ใบสั่งที่แนบ context + answer, และวิธีอ่านผล</>}
        visual={<Stack steps={['1 schema', '2 context + answer', '3 คำตัดสิน (verdict)']} />}
      />
      <Explain
        id="81-018"
        section={FAITH}
        phase="parts"
        title={<>ชิ้นที่ 1: schema บังคับรูปคำตัดสิน</>}
        body={<>z.object 3 ช่อง; score ถูกบีบ 0–1; withStructuredOutput (Part 11/67) ให้โมเดลกรอกตามแบบ ไม่ต้อง split ข้อความ</>}
        visual={<JudgeDesk step="schema" highlight="fields" />}
      />
      <Code
        id="81-019"
        section={FAITH}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบสั่งต้องมีทั้ง context และ answer</>}
        body={<>นักชิมเปิดกองการ์ดเทียบกับคำตอบ; ถ้าไม่ส่ง context ไปด้วย จะไม่มีอะไรให้เทียบ</>}
        snippet="lesson"
        lines={[[51, 54], [57, 61], [64, 64]]}
      />
      <Explain
        id="81-020"
        section={FAITH}
        phase="parts"
        title={<>ชิ้นที่ 3: faithful กับ score คนละคำตอบ</>}
        body={<>faithful = ทุกข้อมีหลักฐาน; score = ระดับการสนับสนุน — ข้อเดียวพลาดได้ false แต่ score ยังไม่ใช่ 0</>}
        visual={<JudgeDesk step="score" highlight="score" />}
      />
      <Output
        id="81-021"
        section={FAITH}
        phase="example"
        title={<>ผลจริง: นักชิมคืน faithful true, score 1</>}
        body={<>คำตอบจริงถูกสนับสนุนครบ; reason ชี้ [2] สำหรับ 10 วัน และ [1] สำหรับ 15 วัน</>}
        snippet="verdict"
      />
      <Explain
        id="81-022"
        section={FAITH}
        phase="watchout"
        title={<>ต่อไป: 1 จุดที่นักชิมหลอกเรา</>}
        body={<>faithful true ไม่ได้แปลว่าคำตอบถูก — ขึ้นกับว่าเราให้การ์ดอะไรไป</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="81-023"
        section={FAITH}
        phase="watchout"
        title={<>faithful true = คำตอบถูก</>}
        symptom={<>คำตอบผิดได้ score 1 เมื่อการ์ดผิด</>}
        cause={<>นักชิมเทียบกับ context ที่ให้ ไม่รู้ความจริงนอกกอง</>}
        fix={<>ใช้การ์ดที่สดและถูก + เทียบกับเฉลยอีกชั้น</>}
        visual={<JudgeDesk step="stale" />}
      />
      <Output
        id="81-024"
        section={FAITH}
        phase="watchout"
        title={<>การ์ดจริง false 0.3, การ์ดผิด true 1</>}
        body={<>คำตอบเดิม 20 วัน — การ์ดจริงขัด; การ์ดที่แก้เป็น 20 วันผ่านเต็ม</>}
        snippet="judgeResult"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัด reason (…)</>}
      />

      {/* ---------------- Topic 3: context precision ---------------- */}
      <Topic
        id="81-025"
        section={PRECISION}
        topic="precision"
        title={<>context precision: การ์ดที่ค้นมาเกี่ยวกี่ใบ</>}
        body={<>นับใบที่ตรงเฉลย ÷ ใบที่หยิบมา</>}
        visual={<PrecisionDesk step="base" />}
      />
      <Explain
        id="81-026"
        section={PRECISION}
        phase="know"
        title={<>เอากองที่หยิบมาเทียบกับใบเฉลย</>}
        body={<><C>relevantIds</C> คือ expectedIds ของ Part 74 (การ์ดที่ถูกมี 1 กับ 7); <C>retrievedIds</C> คือกองที่ค้น; ใบที่ตรง ÷ ใบที่หยิบ = สูตร ID-Based</>}
        visual={<PrecisionDesk step="base" highlight="sets" />}
      />
      <Code
        id="81-027"
        section={PRECISION}
        phase="know"
        title={<>ห้าใบที่ใช้คำนวณ</>}
        body={<><C>relevantIds</C> และ <C>retrievedIds</C> เป็น Set; นับใบที่อยู่ในทั้งสอง แล้วหารด้วยขนาดกองที่หยิบ</>}
        snippet="lesson"
        lines={[[68, 71], [73, 76]]}
      />
      <Explain
        id="81-028"
        section={PRECISION}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ precision</>}
        body={<>ชุดเฉลย, ชุดที่ค้นได้ และตัวหาร</>}
        visual={<Stack steps={['1 relevantIds', '2 retrievedIds', '3 ตัวหาร']} />}
      />
      <Explain
        id="81-029"
        section={PRECISION}
        phase="parts"
        title={<>ชิ้นที่ 1: relevantIds เขียนจากใบเฉลย</>}
        body={<><C>relevantIds</C> คือ expectedIds ของ Part 74: การ์ด 1 กับ 7 ตอบเรื่องลาพักร้อน; ถ้าลืม 7 precision ต่ำกว่าจริง</>}
        visual={<PrecisionDesk step="key" highlight="card7" />}
      />
      <Explain
        id="81-030"
        section={PRECISION}
        phase="parts"
        title={<>ชิ้นที่ 2: retrievedIds จาก rowid</>}
        body={<><C>{'new Set(matches.map(m => m.rowid))'}</C> — rowid = id การ์ด (Part 71); Set กันใบซ้ำ</>}
        visual={<PrecisionDesk step="retrieved" highlight="ids" />}
      />
      <Explain
        id="81-031"
        section={PRECISION}
        phase="parts"
        title={<>ชิ้นที่ 3: หารด้วยใบที่หยิบมา</>}
        body={<>2 ใบตรงจาก 2 ใบ = 1.00; หยิบ 3 ใบตรง 2 = 0.67 — ตัวหารเป็น <C>retrievedIds.size</C></>}
        visual={<PrecisionDesk step="divide" />}
      />
      <Example
        id="81-032"
        section={PRECISION}
        phase="example"
        title={<>ผลจริง: precision 1.00 จากกอง [7, 1]</>}
        body={<>ทั้งสองใบอยู่ในเฉลย {'{1, 7}'} — 1.00 บอกว่ากองนี้ไม่มีใบหลอก</>}
        snippet="precision"
        lines={[[73, 77]]}
      />
      <Explain
        id="81-033"
        section={PRECISION}
        phase="watchout"
        title={<>ต่อไป: 1 จุดที่ตัวหารพลิกความหมาย</>}
        body={<>Part 74 Hit@k ถามว่า “การ์ดที่ถูกอยู่ในกองไหม”; precision ถามว่า “ในกองมีใบถูกกี่ใบ” — ตัวหารคนละตัว</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="81-034"
        section={PRECISION}
        phase="watchout"
        title={<>หารด้วย relevantIds.size = recall</>}
        symptom={<>k = 3 ได้ 1.00 ทั้งที่มีใบไม่เกี่ยว</>}
        cause={<>ตัวหารเป็นจำนวนใบเฉลย (recall)</>}
        fix={<>หารด้วย <C>retrievedIds.size</C></>}
        visual={<PrecisionDesk step="wrong" />}
      />
      <Output
        id="81-035"
        section={PRECISION}
        phase="watchout"
        title={<>ของจริง: 0.67 กับ 1.00</>}
        body={<>หยิบ 3 ใบ [7,1,2] ตรงเฉลย 2 ใบ — precision 0.67 · หารด้วยจำนวนใบเฉลยได้ 1.00</>}
        snippet="precisionResult"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="81-036"
        section="Closing"
        title={<>ตรวจคำตอบ กับ ตรวจการค้น</>}
        left={<><B>citation + faithfulness</B>: อ้างการ์ดไหน และมีหลักฐานไหม</>}
        right={<><B>context precision</B>: กองที่หยิบมาเกี่ยวข้องกี่ใบ (ไม่สนลำดับ)</>}
        takeaway={<>ต้องครบทั้งสองชั้น</>}
      />
      <Summary
        id="81-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>บังคับ citation และตรวจว่ามี</>,
          <>นักชิมตรวจ faithfulness</>,
          <>คำนวณ context precision</>,
          <>แยกได้ว่าตัวเลขวัดอะไร</>,
          <>ต่อไป Part 82: tool ล้มเหลว</>,
        ]}
      />
      <Sources
        id="81-038"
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
