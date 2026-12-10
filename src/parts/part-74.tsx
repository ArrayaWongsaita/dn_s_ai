import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { CountBoard, KeySheet, Points, SearchLoop, Shelf, Slots } from '../visuals/part-74';
import { listings, meta, outputs, topics } from './part-74.data';

const KEY = 'ใบเฉลย: คำถามคู่กับการ์ดที่ถูก';
const RANK = 'ช่องที่การ์ดถูกอยู่';
const HIT = 'Hit@1 / Hit@3: นับว่ากี่ข้อ';
const MRR = 'MRR: แต้มตามช่องที่เจอ';
const PROBE = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part74() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="74-001"
        section="Opening"
        title={<>วัดตัวค้นด้วยใบเฉลย: Hit@1, Hit@3, MRR</>}
        body={<>จบ Part นี้คุณเขียนเฉลย 6 แถว แล้วได้ตัวเลข 3 ตัวที่บอกว่าตัวค้นหยิบการ์ดถูกขึ้นมากี่ใบแรก</>}
      />
      <Explain
        id="74-002"
        section="Opening"
        title={<>เปลี่ยนวิธีค้นมา 3 บท แต่ยังไม่มีเลขบอกว่าดีขึ้น</>}
        body={<>Part 71 hybrid · 72 rerank · 73 rewrite เปลี่ยนผลค้นทั้งสามครั้ง — เราดูแค่ 3 ใบแรกด้วยตา แล้วเดาว่าดีขึ้น</>}
        visual={<SearchLoop step="ask" />}
      />
      <Explain
        id="74-003"
        section="Opening"
        title={<>วัดขั้นค้น ไม่เรียกครัว</>}
        body={<>ถูกหรือผิดตัดสินจากใบเฉลยที่เราเขียนไว้ ไม่ใช่จากคำตอบของครัว — จึงไม่มีการเรียกโมเดล และได้เลขเดิมทุกครั้งที่รัน</>}
        visual={<SearchLoop step="judge" />}
      />

      {/* ---------------- Topic 1: the answer key ---------------- */}
      <Topic
        id="74-004"
        section={KEY}
        topic="key"
        title={<>ใบเฉลย: คำถามคู่กับการ์ดที่ถูก</>}
        body={<>ไม่มีเฉลยก็บอกไม่ได้ว่าค้นเก่งแค่ไหน</>}
        visual={<KeySheet step="rows" />}
      />
      <Explain
        id="74-005"
        section={KEY}
        phase="know"
        title={<>ใบเฉลยคือแถวที่เราตอบไว้ล่วงหน้า</>}
        body={<>ในโค้ด ใบเฉลยชื่อ <C>dataset</C>: หนึ่งแถวต่อหนึ่งคำถาม พร้อมเลขการ์ดที่ตอบข้อนั้น — เขียนครั้งเดียว ใช้ซ้ำได้ทุกครั้ง</>}
        visual={<KeySheet step="rows" mark="row1" />}
      />
      <Code
        id="74-006"
        section={KEY}
        phase="know"
        title={<>หกแถว เขียนเป็น array ของ object</>}
        body={<><C>question</C> คือคำถามที่ผู้ใช้พิมพ์ · <C>expectedId</C> คือเลขการ์ดที่ควรได้</>}
        snippet="lesson"
        lines={[[14, 21]]}
      />
      <Explain
        id="74-007"
        section={KEY}
        phase="parts"
        title={<>ชิ้นที่ 1: question เขียนอย่างที่คนถามจริง</>}
        body={<>การ์ด 5 ถูกถามสองสำนวน (WFH / ทำงานจากบ้าน) เพื่อดูว่าตัวค้นทนคำพูดต่างกันได้ไหม</>}
        visual={<KeySheet step="question" mark="rows45" />}
      />
      <Explain
        id="74-008"
        section={KEY}
        phase="parts"
        title={<>ชิ้นที่ 2: expectedId เป็นเลขการ์ด ไม่ใช่ชื่อเรื่อง</>}
        body={<>ต้องเปิดการ์ดทั้ง 7 ใบอ่านก่อน จึงรู้ว่าเลขไหนตอบคำถามนั้น — เลขนี้ต้องมีจริงในตาราง</>}
        visual={<KeySheet step="id" mark="row1" />}
      />
      <Output
        id="74-009"
        section={KEY}
        phase="example"
        title={<>ผลจริง: เปิดการ์ดตามเลขในเฉลย</>}
        body={<>6 แถวชี้การ์ด 1, 2, 3, 5, 5, 6 — การ์ด 4 กับ 7 ไม่มีใครถามเลย</>}
        notice={<>{PROBE} · ตัดบางบรรทัด</>}
        snippet="keyCheck"
      />

      {/* ---------------- Topic 2: which slot the right card is in ---------------- */}
      <Topic
        id="74-010"
        section={RANK}
        topic="rank"
        title={<>ช่องที่การ์ดถูกอยู่</>}
        body={<>เหมือนมีคนยื่นการ์ดให้ 3 ใบ แล้วถามว่าใบที่ถูกอยู่ช่องไหน</>}
        visual={<Slots step="three" />}
      />
      <Explain
        id="74-011"
        section={RANK}
        phase="know"
        title={<>ช่องที่เจอ = rank ของข้อนั้น</>}
        body={<><C>searchDemo</C> คืน 3 ใบเรียงตาม distance · เอาเลขการ์ดจากเฉลยไปหาในลิสต์ เจอที่ช่องไหนคือ rank — ไม่เจอเลยคือ 0</>}
        visual={<Slots step="rank" />}
      />
      <Code
        id="74-012"
        section={RANK}
        phase="know"
        title={<>ลูปเดียว ต่อคำถามหนึ่งข้อ</>}
        body={<>ขอ 3 ใบ → <C>rowid</C> คือเลขการ์ดเรียงตามผลค้น → <C>indexOf</C> หาเลขจากเฉลยในลิสต์นั้น</>}
        snippet="lesson"
        lines={[[29, 33]]}
        highlight={[[33, 33]]}
      />
      <Explain
        id="74-013"
        section={RANK}
        phase="parts"
        title={<>ทำไมต้อง +1: indexOf เริ่มนับที่ 0</>}
        body={<>array นับจาก 0 แต่ช่องที่คนนับเริ่มจาก 1 · การ์ด 1 อยู่ที่ index 1 จึงเป็นช่อง 2 · ไม่เจอคืน -1 บวก 1 ได้ 0</>}
        visual={<Slots step="index" />}
      />
      <Output
        id="74-014"
        section={RANK}
        phase="example"
        title={<>ผลจริง: บรรทัดละคำถาม</>}
        body={<>ข้อแรกได้ช่อง 2 อีกห้าข้อได้ช่อง 1 · <C>PASS</C> = เจอ, <C>MISS</C> = ไม่เจอ</>}
        notice={<>ผลจริง lesson 80 · ตัดบางบรรทัด</>}
        snippet="lesson"
      />

      {/* ---------------- Topic 3: Hit@1 and Hit@3 ---------------- */}
      <Topic
        id="74-015"
        section={HIT}
        topic="hit"
        title={<>Hit@1 / Hit@3: นับว่ากี่ข้อ</>}
        body={<>เจอในใบแรกกี่ข้อ และเจอในสามใบแรกกี่ข้อ</>}
        visual={<CountBoard step="board" />}
      />
      <Explain
        id="74-016"
        section={HIT}
        phase="know"
        title={<>นับข้อที่ได้ช่อง 1 กับช่อง 1–3</>}
        body={<><C>hitAt1</C> บวกหนึ่งเมื่อ rank เป็น 1 · <C>hitAt3</C> บวกหนึ่งเมื่อ rank อยู่ระหว่าง 1 ถึง 3</>}
        visual={<CountBoard step="rules" />}
      />
      <Code
        id="74-017"
        section={HIT}
        phase="know"
        title={<>ตัวนับสองตัว บวกหนึ่งเมื่อเงื่อนไขจริง</>}
        body={<><C>rank === 1</C> คือได้ใบแรก · <C>{'rank > 0 && rank <= 3'}</C> คือได้ในสามใบแรก · <C>{'rank > 0'}</C> กันกรณีไม่เจอ</>}
        snippet="lesson"
        lines={[[25, 27], [35, 36]]}
      />
      <Explain
        id="74-018"
        section={HIT}
        phase="parts"
        title={<>หารด้วยจำนวนคำถาม ไม่ใช่จำนวนที่เจอ</>}
        body={<>ตัวหารคือจำนวนคำถามทั้งหมด ไม่ใช่จำนวนข้อที่เจอ · ถ้าเอาข้อที่เจอเป็นตัวหาร ตัวเลขจะสูงเกินจริง</>}
        visual={<CountBoard step="ratio" />}
      />
      <Error
        id="74-019"
        section={HIT}
        phase="watchout"
        title={<>rank 0 ถูกนับเป็น hit</>}
        symptom={<>Hit@3 1.00 ทั้งที่มี MISS</>}
        cause={<>เงื่อนไข <C>{'rank <= 3'}</C> จริงกับ 0 ด้วย</>}
        fix={<>เช็ก <C>{'rank > 0'}</C> ก่อน แล้วจึงเทียบกับ 3</>}
        visual={<CountBoard step="miss" />}
      />
      <Output
        id="74-020"
        section={HIT}
        phase="watchout"
        title={<>ของจริง: 1.00 กับ 0.86</>}
        body={<>7 ข้อมี MISS 1 ข้อ · สูตรที่ลืม <C>{'rank > 0'}</C> ได้ 1.00 ส่วนสูตรที่ถูกได้ 0.86</>}
        notice={<>{PROBE} · ตัดบางบรรทัด</>}
        snippet="probeA"
      />
      <Error
        id="74-021"
        section={HIT}
        phase="watchout"
        title={<>เฉลยเก็บได้ใบเดียว ทั้งที่ตอบได้สองใบ</>}
        symptom={<>การ์ด 7 ตอบ 15 วัน แต่ถูกนับเป็นใบผิด</>}
        cause={<><C>expectedId</C> เก็บได้ใบเดียว</>}
        fix={<>เก็บเป็น <C>expectedIds</C> แล้วหาใบแรกที่ <C>includes</C></>}
        visual={<KeySheet step="rows" danger />}
      />
      <Output
        id="74-022"
        section={HIT}
        phase="watchout"
        title={<>ของจริง: 0.50 กับ 1.00</>}
        body={<>เฉลย <C>[1]</C> เห็นการ์ด 7 ช่อง 1 เป็นใบผิด · เฉลย <C>[1, 7]</C> เจอช่อง 1 = 1.00</>}
        notice={<>{PROBE} · ตัดท้ายบรรทัด</>}
        snippet="probeC"
      />

      {/* ---------------- Topic 4: MRR ---------------- */}
      <Topic
        id="74-023"
        section={MRR}
        topic="mrr"
        title={<>MRR: แต้มตามช่องที่เจอ</>}
        body={<>ช่องที่ 1 ได้เต็ม ช่องที่ 2 ได้ครึ่ง</>}
        visual={<Slots step="points" />}
      />
      <Explain
        id="74-024"
        section={MRR}
        phase="know"
        title={<>Hit@3 บอกว่าเจอ แต่ไม่บอกว่าเจอช่องไหน</>}
        body={<>ทุกช่องในสามใบแรกนับเป็น hit เท่ากัน · MRR (mean reciprocal rank) คือค่าเฉลี่ยของ <C>1/rank</C></>}
        visual={<Points step="table" />}
      />
      <Code
        id="74-025"
        section={MRR}
        phase="know"
        title={<>1 / rank ต่อข้อ แล้วเฉลี่ยทั้งกระดาษ</>}
        body={<>บวกแต้มของทุกข้อที่เจอลง <C>reciprocalRankSum</C> แล้วหารด้วยจำนวนข้อทั้งหมด</>}
        snippet="lesson"
        lines={[[37, 37], [44, 47]]}
      />
      <Explain
        id="74-026"
        section={MRR}
        phase="parts"
        title={<>ชิ้นที่ 1: บวกแต้มของทุกข้อ</>}
        body={<>ข้อแรกได้ช่อง 2 = 0.50 · อีกห้าข้อได้ช่อง 1 = ข้อละ 1.00</>}
        visual={<Points step="sum" />}
      />
      <Explain
        id="74-027"
        section={MRR}
        phase="parts"
        title={<>ชิ้นที่ 2: หารด้วยจำนวนข้อทั้งหมด</>}
        body={<>ตัวหารคือจำนวนข้อทั้งหมด · 0.92 ไม่ได้แปลว่าตอบถูก 92%</>}
        visual={<Points step="mean" />}
      />
      <Output
        id="74-028"
        section={MRR}
        phase="example"
        title={<>ผลจริง: ตัวเลขทั้งสามตัว</>}
        body={<>เจอครบทั้ง 6 ข้อ แต่มีข้อหนึ่งอยู่ช่อง 2 — Hit@3 จึงเต็ม ส่วน Hit@1 กับ MRR ไม่เต็ม</>}
        snippet="metrics"
      />
      <Error
        id="74-029"
        section={MRR}
        phase="watchout"
        title={<>ลืม +1: ใช้ index เป็นตัวหาร</>}
        symptom={<>MRR พิมพ์ Infinity</>}
        cause={<>ช่อง 1 คือ index 0 จึงเป็น <C>1/0</C></>}
        fix={<>ใช้ <C>rank = index + 1</C> เป็นตัวหาร ไม่ใช่ index</>}
        visual={<Points step="danger" />}
      />
      <Output
        id="74-030"
        section={MRR}
        phase="watchout"
        title={<>ของจริง: ห้าข้อได้ Infinity</>}
        body={<>ช่อง 1 คือ index 0 → <C>1/0 = Infinity</C> ห้าข้อ · ช่อง 2 คือ index 1 → ได้ 1 แทน 0.50</>}
        notice={PROBE}
        snippet="probeB"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="74-031"
        section="Closing"
        title={<>Hit@3 1.00 กับ MRR 0.92</>}
        left={<><B>Hit@3 1.00</B> — เจอครบทั้ง 6 ข้อ</>}
        right={<><B>MRR 0.92</B> — ข้อหนึ่งได้ช่อง 2</>}
        takeaway={<>Hit บอกว่าเจอ MRR บอกว่าเจอดีแค่ไหน — ใช้คู่กัน</>}
      />
      <Explain
        id="74-032"
        section="Closing"
        title={<>ตัวเลขนี้วัดตามเฉลย ไม่ได้วัดความจริง</>}
        body={<>6 คำถามคือ 6 ข้อที่เราเลือกเอง ถ้าเฉลยผิด ตัวเลขก็ผิดตาม — การ์ดที่ไม่มีใครถามก็ไม่ถูกวัดเลย</>}
        visual={<Shelf />}
      />
      <Summary
        id="74-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียนเฉลย <C>question</C> → <C>expectedId</C></>,
          <>หา rank ด้วย <C>indexOf + 1</C></>,
          <>นับ Hit@1 / Hit@3 ÷ จำนวนข้อ</>,
          <>คิด MRR จาก 1 / rank</>,
          <>ต่อไป Part 75: observability</>,
        ]}
      />
      <Sources
        id="74-034"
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
