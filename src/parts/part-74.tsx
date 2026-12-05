import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { EvalDesk, RagSteps } from '../visuals/part-74';
import { listings, meta, outputs, topics } from './part-74.data';

const KEY = 'ใบเฉลย: คำถามคู่กับการ์ดที่ถูก';
const HIT = 'Hit@1 กับ Hit@3: การ์ดถูกอยู่ในกี่ใบแรก';
const MRR = 'MRR: อันดับที่ถูกให้แต้มเท่าไหร่';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part74() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="74-001"
        section="Opening"
        title={<>RAG eval: Hit@1, Hit@3, MRR</>}
        body={<>จบ Part นี้คุณวัดขั้นค้นของการ์ด 7 ใบเป็นตัวเลข 3 ตัวได้ และบอกได้ว่าตัวเลขนั้นวัดอะไร</>}
      />
      <Explain
        id="74-002"
        section="Opening"
        title={<>เปลี่ยนวิธีค้นมา 3 บท แต่ยังไม่มีตัวเลขบอกว่าดีขึ้นจริงไหม</>}
        body={<>Part 66 ใช้ <C>assert</C> ตรวจโค้ด · Part 67 ให้นักชิมอ่านคำตอบ · Part นี้วัดขั้นค้นด้วยใบเฉลย ไม่เรียกโมเดล</>}
        visual={<RagSteps highlight={1} />}
      />

      {/* ---------------- Topic 1: the answer key ---------------- */}
      <Topic
        id="74-003"
        section={KEY}
        topic="key"
        title={<>ใบเฉลย: คำถามคู่กับการ์ดที่ถูก</>}
        body={<>ไม่มีเฉลยก็บอกไม่ได้ว่าค้นเก่งแค่ไหน</>}
        visual={<EvalDesk step="key" />}
      />
      <Explain
        id="74-004"
        section={KEY}
        phase="know"
        title={<>ตาเปล่าดูไม่ออกว่าการ์ดที่หยิบมาใช้ได้ไหม</>}
        body={<>ต้องมีคนอ่านการ์ดทั้ง 7 ใบก่อน แล้วเขียนล่วงหน้าว่าแต่ละคำถามควรได้ใบไหน — ไม่ใช่รายการเช็กแบบใบตรวจของ Part 66</>}
        visual={<EvalDesk step="key" highlight="row1" />}
      />
      <Code
        id="74-005"
        section={KEY}
        phase="know"
        title={<>เฉลย 6 แถวเขียนเป็น object</>}
        body={<><C>question</C> กับ <C>expectedId</C> หนึ่งแถวต่อหนึ่งคำถาม</>}
        snippet="lesson"
        lines={[[14, 21]]}
      />
      <Explain
        id="74-006"
        section={KEY}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของแถวเฉลย</>}
        body={<>คำถามที่ผู้ใช้ถามจริง กับเลขการ์ดที่ตอบคำถามนั้น</>}
        visual={<Flow steps={['question', 'expectedId']} />}
      />
      <Explain
        id="74-007"
        section={KEY}
        phase="parts"
        title={<>ชิ้นที่ 1: question เขียนจากคำถามจริง</>}
        body={<>การ์ด 5 ถูกถามสองสำนวน (WFH / ทำงานจากบ้าน) เพื่อดูว่าค้นทนคำพูดต่างกันไหม</>}
        visual={<EvalDesk step="key" highlight="rows45" />}
      />
      <Explain
        id="74-008"
        section={KEY}
        phase="parts"
        title={<>ชิ้นที่ 2: expectedId ต้องอ่านการ์ดก่อนเขียน</>}
        body={<>เลขการ์ด 1–7 ใบที่ตอบคำถามนั้น ไม่ใช่หัวข้อหรือชื่อไฟล์</>}
        visual={<EvalDesk step="key" highlight="id" />}
      />
      <Output
        id="74-009"
        section={KEY}
        phase="example"
        title={<>ผลจริง: เปิดการ์ดตามเลขในเฉลย</>}
        body={<>6 แถวชี้การ์ด 1, 2, 3, 5, 5, 6 — การ์ด 4 กับ 7 ไม่มีใครถามเลย</>}
        snippet="keyCheck"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด</>}
      />

      {/* ---------------- Topic 2: Hit@1 / Hit@3 ---------------- */}
      <Topic
        id="74-010"
        section={HIT}
        topic="hit"
        title={<>Hit@1 กับ Hit@3: การ์ดถูกอยู่ในกี่ใบแรก</>}
        body={<>เจอไหม และเจอในกี่ใบแรก</>}
        visual={<EvalDesk step="slots" />}
      />
      <Explain
        id="74-011"
        section={HIT}
        phase="know"
        title={<>พนักงานหยิบ 3 ใบ เจ้าของร้านถามว่า “อยู่ช่องไหน”</>}
        body={<><C>searchDemo</C> ขอ 3 ใบเรียงตาม distance · เอาเลขการ์ดไปเทียบเฉลย ได้ช่องที่ถูก (<C>rank</C>) หรือ 0 ถ้าไม่เจอ</>}
        visual={<EvalDesk step="rank" />}
      />
      <Code
        id="74-012"
        section={HIT}
        phase="know"
        title={<>โปรแกรมที่สั้นที่สุดที่ได้ตัวเลข</>}
        body={<>ขอลิสต์ 3 ใบ → หา rank → นับ hitAt1 กับ hitAt3</>}
        snippet="lesson"
        lines={[[29, 37]]}
      />
      <Explain
        id="74-013"
        section={HIT}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการนับ</>}
        body={<>ขอลิสต์ k ใบ, หา rank, นับแล้วหารด้วยจำนวนคำถาม</>}
        visual={<Flow steps={['searchDemo k', 'rank', 'hit ÷ 6']} />}
      />
      <Code
        id="74-014"
        section={HIT}
        phase="parts"
        title={<>ชิ้นที่ 1: ขอลิสต์ 3 ใบ</>}
        body={<>k = 3 คือความยาวลิสต์ที่ขอ; Hit@3 จึงวัดระบบที่ขอ 3 ใบเท่านั้น</>}
        snippet="lesson"
        lines={[[30, 31]]}
      />
      <Explain
        id="74-015"
        section={HIT}
        phase="parts"
        title={<>ชิ้นที่ 2: rank = indexOf + 1</>}
        body={<><C>indexOf</C> เริ่มนับที่ 0 จึงบวกหนึ่ง; ไม่เจอคืน -1 แล้ว +1 ได้ 0</>}
        visual={<EvalDesk step="rank" highlight="rank" />}
      />
      <Explain
        id="74-016"
        section={HIT}
        phase="parts"
        title={<>ชิ้นที่ 3: หารด้วยจำนวนคำถาม</>}
        body={<>5/6 = 0.83 และ 6/6 = 1.00 — หารด้วย <C>dataset.length</C> ไม่ใช่จำนวนที่เจอ</>}
        visual={<EvalDesk step="count" />}
      />
      <Example
        id="74-017"
        section={HIT}
        phase="example"
        title={<>ผลจริง: บรรทัดละคำถาม</>}
        body={<>ข้อแรก rank 2 ที่เหลือ rank 1 → Hit@1 0.83 · Hit@3 1.00</>}
        snippet="lesson"
        lines={[[39, 41]]}
        notice={<>ผลจริง lesson 80 (ตัดบางบรรทัด)</>}
      />
      <Explain
        id="74-018"
        section={HIT}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่ทำให้ตัวเลขหลอก</>}
        body={<>เรื่องที่ 1 rank 0 ถูกนับเป็น hit · เรื่องที่ 2 เฉลยใบเดียวทั้งที่มีคำตอบถูกหลายใบ</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="74-019"
        section={HIT}
        phase="watchout"
        title={<>rank 0 นับเป็น hit</>}
        symptom={<>Hit@3 1.00 ทั้งที่มี MISS</>}
        cause={<>rank 0 ผ่านเงื่อนไข <C>{'rank <= 3'}</C></>}
        fix={<>เช็ก <C>{'rank > 0'}</C> ก่อน แล้วจึงเทียบกับ 3</>}
        visual={<EvalDesk step="rank" danger />}
      />
      <Output
        id="74-020"
        section={HIT}
        phase="watchout"
        title={<>ของจริง: 1.00 กับ 0.86</>}
        body={<>7 คำถามมี MISS 1 ข้อ — <C>{'rank <= 3'}</C> ได้ 1.00 แต่ถ้าเช็ก <C>{'rank > 0'}</C> ด้วยจะได้ 0.86</>}
        snippet="probeA"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด</>}
      />
      <Error
        id="74-021"
        section={HIT}
        phase="watchout"
        title={<>เฉลยใบเดียวทั้งที่การ์ดถูกมีสองใบ</>}
        symptom={<>การ์ด 7 ที่ตอบ 15 วัน ถูกนับเป็นใบผิด</>}
        cause={<><C>expectedId</C> เก็บได้ใบเดียว</>}
        fix={<>เก็บเป็น <C>expectedIds</C> แล้วหาใบแรกที่ <C>includes</C></>}
        visual={<EvalDesk step="key" danger />}
      />
      <Output
        id="74-022"
        section={HIT}
        phase="watchout"
        title={<>ของจริง: [1] ได้ 0.50, [1,7] ได้ 1.00</>}
        body={<>การ์ด 7 อยู่ช่อง 1 และตอบได้ 15 วัน — เฉลยแคบทำให้คะแนนต่ำกว่าความจริง</>}
        snippet="probeC"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดท้ายบรรทัด</>}
      />

      {/* ---------------- Topic 3: MRR ---------------- */}
      <Topic
        id="74-023"
        section={MRR}
        topic="mrr"
        title={<>MRR: อันดับที่ถูกให้แต้มเท่าไหร่</>}
        body={<>เจอช่องไหน ได้แต้มเท่านั้น</>}
        visual={<EvalDesk step="points" />}
      />
      <Explain
        id="74-024"
        section={MRR}
        phase="know"
        title={<>Hit@3 บอกว่าเจอ MRR บอกว่าเจอช่องไหน</>}
        body={<>แต้มขึ้นกับว่าการ์ดถูกอยู่ช่องไหน: 1 = 1.00 · 2 = 0.50 · 3 = 0.33 · ไม่เจอ = 0 — ข้อนี้ช่อง 2</>}
        visual={<EvalDesk step="points" highlight="row" />}
      />
      <Code
        id="74-025"
        section={MRR}
        phase="know"
        title={<>1 / rank ต่อข้อ แล้วเฉลี่ย</>}
        body={<>บวกแต้มทุกข้อลง <C>reciprocalRankSum</C> แล้วหารด้วยจำนวนคำถาม</>}
        snippet="lesson"
        lines={[[37, 37], [44, 47]]}
      />
      <Explain
        id="74-026"
        section={MRR}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ MRR</>}
        body={<>แต้มต่อข้อ กับค่าเฉลี่ยทั้งกระดาษ</>}
        visual={<Flow steps={['1 / rank', 'sum ÷ 6']} />}
      />
      <Explain
        id="74-027"
        section={MRR}
        phase="parts"
        title={<>ชิ้นที่ 1: แต้มต่อข้อ</>}
        body={<>ข้อแรก rank 2 → 0.50 · อีก 5 ข้อ rank 1 → 1.00 · บวกกันได้ 5.5</>}
        visual={<EvalDesk step="sum" highlight="row" />}
      />
      <Explain
        id="74-028"
        section={MRR}
        phase="parts"
        title={<>ชิ้นที่ 2: 5.5 / 6 = 0.92</>}
        body={<>หารด้วยจำนวนคำถามทั้งหมด และ 0.92 ไม่ใช่ “ตอบถูก 92%”</>}
        visual={<EvalDesk step="board" />}
      />
      <Output
        id="74-029"
        section={MRR}
        phase="example"
        title={<>ผลจริง: MRR 0.92</>}
        body={<>Hit@1 0.83 กับ Hit@3 1.00 อยู่พร้อมกันได้ — เจอครบแต่มีข้อหนึ่งอยู่ช่อง 2</>}
        snippet="metrics"
      />
      <Explain
        id="74-030"
        section={MRR}
        phase="watchout"
        title={<>ต่อไป: 1 เรื่อง (2 สไลด์)</>}
        body={<>เรื่องนี้: เอาตัว index มาเป็นตัวหารแทน rank</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="74-031"
        section={MRR}
        phase="watchout"
        title={<>ลืม +1 จากชิ้นที่ 2: 1/index</>}
        symptom={<>MRR พิมพ์ Infinity</>}
        cause={<>อันดับ 1 คือ index 0 → <C>1/0</C></>}
        fix={<>เอา <C>rank = index + 1</C> มาเป็นตัวหาร</>}
        visual={<EvalDesk step="points" danger />}
      />
      <Output
        id="74-032"
        section={MRR}
        phase="watchout"
        title={<>ของจริง: ห้าข้อได้ Infinity ข้อที่เหลือได้ 1</>}
        body={<>ช่อง 1 คือ index 0 → <C>1/0 = Infinity</C> ห้าข้อ · ช่อง 2 คือ index 1 → ได้ 1 แทน 0.50</>}
        snippet="probeB"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="74-033"
        section="Closing"
        title={<>Hit@3 1.00 กับ MRR 0.92</>}
        left={<><B>Hit@3 1.00</B> — เจอทั้ง 6 ข้อ ไม่พลาดสักข้อ</>}
        right={<><B>MRR 0.92</B> — หนึ่งข้อเจอช่อง 2 จึงไม่ได้เต็ม</>}
        takeaway={<>ใช้คู่กัน ตัวเลขที่ดีตัวเดียวไม่พอ</>}
      />
      <Summary
        id="74-034"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียนเฉลย <C>question</C> → <C>expectedId</C></>,
          <>หา rank = <C>indexOf + 1</C></>,
          <>นับ Hit@1 / Hit@3 / MRR</>,
          <>ตัวเลขวัดเฉลย ไม่ได้วัดความจริง</>,
          <>ต่อไป Part 75: observability</>,
        ]}
      />
      <Sources
        id="74-035"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://ir-measur.es/en/latest/measures.html">ir_measures: measures (RR/MRR, Success@k) (ir-measur.es)</A>,
          <A href="https://docs.llamaindex.ai/en/stable/module_guides/evaluating/usage_pattern_retrieval/">LlamaIndex: Usage Pattern (Retrieval) — RetrieverEvaluator, hit_rate, mrr (docs.llamaindex.ai)</A>,
          <A href="https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/evaluation/retrieval/metrics.py">LlamaIndex: retrieval/metrics.py — HitRate and MRR as they are computed (github.com/run-llama)</A>,
          <A href="https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/">Ragas: Context Recall, ID-based (docs.ragas.io)</A>,
          <A href="https://www.elastic.co/guide/en/elasticsearch/reference/current/search-rank-eval.html">Elasticsearch: Rank evaluation API (precision, recall, mean_reciprocal_rank, k) (elastic.co)</A>,
        ]}
      />
    </Deck>
  );
}
