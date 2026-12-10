import {
  A,
  Anatomy,
  B,
  C,
  Code,
  Compare,
  Cover,
  Deck,
  Error,
  Explain,
  Flow,
  Output,
  Sources,
  Summary,
  Topic,
} from '../components';
import { MergeDesk, OneQuery, RewriteDesk } from '../visuals/part-73';
import { listings, meta, outputs, topics } from './part-73.data';

const QUERY = 'คำถามสั้น = ค้นแค่มุมเดียว';
const REWRITE = 'ให้ครัวเขียนคำถามใหม่';
const MERGE = 'ค้นทุกคำถาม แล้วรวมใบซ้ำ';
const EXPERIMENT = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part73() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="73-001"
        section="Opening"
        title={<>Query rewrite: ถามสั้น ให้ครัวเขียนคำถามเพิ่ม</>}
        body={<>จบ Part นี้คุณสั่งครัว (LLM) เขียนใบค้น (คำถามที่ส่งไปค้น) 2–3 ใบที่ความหมายเดิม ค้นทุกใบ แล้วรวมการ์ดที่ไม่ซ้ำได้</>}
      />
      <Explain
        id="73-002"
        section="Opening"
        title={<>RAG ค้นด้วยคำถามเดียวมาตลอด</>}
        body={<>Part 60–72 embed คำถามเป็นจุดเดียวแล้วหยิบ top-k; จึงเห็นการ์ดชุดเดียว — คำที่ใช้ต่างจากเอกสาร การ์ดที่ควรได้อาจอยู่นอกวง</>}
        visual={<Flow steps={['คำถาม', 'embed', 'top-k']} />}
      />

      {/* ---------------- Topic 1: one query, one point ---------------- */}
      <Topic
        id="73-003"
        section={QUERY}
        topic="query"
        title={<>คำถามสั้น = ค้นแค่มุมเดียว</>}
        body={<>หนึ่งคำถามถูก embed เป็นจุดเดียวบนแผนที่ความหมาย</>}
        visual={<OneQuery step="slip" />}
      />
      <Explain
        id="73-004"
        section={QUERY}
        phase="know"
        title={<>top-k: หยิบการ์ดในวง k=3</>}
        body={<>จุดหนึ่งจุดมีเพื่อนบ้าน 3 ใบ; ทั้งสามใบคือทั้งหมดที่ครัวเห็น — ใบที่ใกล้ที่สุดสามใบ ไม่ใช่ใบที่ถูกที่สุด</>}
        visual={<OneQuery step="ring" />}
      />
      <Explain
        id="73-005"
        section={QUERY}
        phase="know"
        title={<>การ์ดนอกวงไม่เคยถูกหยิบ</>}
        body={<>การ์ดที่ตอบคำถามอาจอยู่นอกวง — มันจะไม่ถูกส่งไปเลย; คำถามสั้นจึงพลาดได้</>}
        visual={<OneQuery step="outside" />}
      />
      <Output
        id="73-006"
        section={QUERY}
        phase="example"
        title={<>ผลจริง: ถามสั้น ได้ใบที่ 3 ไม่เกี่ยว</>}
        body={<>WFH ได้กี่วัน → WFH 2 วัน, การ์ดผสม, แล้วก็ลาป่วย; ใบที่ 3 ไม่เกี่ยวกับ WFH</>}
        notice={EXPERIMENT}
        snippet="single"
      />

      {/* ---------------- Topic 2: the kitchen writes new search slips ---------------- */}
      <Topic
        id="73-007"
        section={REWRITE}
        topic="rewrite"
        title={<>ให้ครัวเขียนคำถามใหม่</>}
        body={<>คำถามเดียว = หนึ่งจุด; ให้ครัวเขียนใบค้นเพิ่ม 2–3 ใบก่อนค้น</>}
        visual={<RewriteDesk step="one" />}
      />
      <Explain
        id="73-008"
        section={REWRITE}
        phase="know"
        title={<>rewrite คือเขียนใบค้นใหม่ ไม่ใช่ตอบ</>}
        body={<>ครัวอ่านคำถามเดิมแล้วเขียนใบค้น 2–3 ใบที่ความหมายเดิม — แต่ละใบคืออีกจุดบนแผนที่; ยังไม่ต้องตอบ</>}
        visual={<RewriteDesk step="expand" />}
      />
      <Code
        id="73-009"
        section={REWRITE}
        phase="know"
        title={<>แบบฟอร์ม: object ที่มี queries เป็น array</>}
        body={<>z.object บังคับให้ครัวตอบเป็น object; queries เป็น array ของ string 1–3 ข้อ — withStructuredOutput ใช้แบบนี้ (Part 11)</>}
        snippet="lesson"
        lines={[[16, 20]]}
        highlight={[[17, 17]]}
      />
      <Anatomy
        id="73-010"
        section={REWRITE}
        phase="parts"
        title={<>ชิ้นที่ 1: array ของข้อความ 1–3 ข้อ</>}
        body={<>1–3 ข้อคือเพดานการค้น: ใบละหนึ่ง embed + หนึ่งค้น; ครัวจะให้ 1 ใบก็ได้</>}
        pieces={[
          { text: 'z.array(' },
          { text: 'z.string()', n: 1 },
          { text: ')' },
          { text: '.min(1)', n: 2 },
          { text: '.max(3)', n: 3 },
        ]}
        items={[<>สมาชิกทุกตัวเป็นข้อความ</>, <>อย่างน้อย 1 ข้อ</>, <>อย่างมาก 3 ข้อ</>]}
      />
      <Code
        id="73-011"
        section={REWRITE}
        phase="parts"
        title={<>ชิ้นที่ 2: prompt บอกความหมายและคำสำคัญ</>}
        body={<>3 กฎ: ความหมายเหมือนเดิม, ใช้ภาษาไทย, คงคำสำคัญ; ไม่มีข้อแรก ครัวจะเขียนคนละเรื่อง</>}
        snippet="lesson"
        lines={[[22, 31]]}
        highlight={[[25, 26]]}
      />
      <Explain
        id="73-012"
        section={REWRITE}
        phase="parts"
        title={<>ชิ้นที่ 3: withStructuredOutput คืน object</>}
        body={<>แบบ Part 11: ได้ object ตาม schema พร้อมใช้ — อ่าน rewritten.queries ได้เลย ไม่ต้อง split หรือ JSON.parse เอง</>}
        visual={<RewriteDesk step="object" />}
      />
      <Output
        id="73-013"
        section={REWRITE}
        phase="example"
        title={<>ผลจริง: สามคำถามความหมายเดิม</>}
        body={<>สามแบบใช้คำต่างกัน แต่ยังถามเรื่อง WFH กับจำนวนวัน — เอาไปค้นต่อได้ทันที</>}
        snippet="queries"
      />
      <Error
        id="73-014"
        section={REWRITE}
        phase="watchout"
        title={<>prompt ไม่บอกความหมายเดิม: คำถามเบี่ยง</>}
        symptom={<>คำถามต่อสัปดาห์/ต่อเดือน/ความคิดเห็น</>}
        cause={<>ไม่บอกความหมายเดิม ครัวจึงถามคนละเรื่อง</>}
        fix={<>เติมกฎ: ความหมายเดิม + คงคำสำคัญ</>}
        visual={<RewriteDesk step="drift" />}
      />
      <Output
        id="73-015"
        section={REWRITE}
        phase="watchout"
        title={<>ของจริง: สามใบถามคนละเรื่อง</>}
        body={<>ในคลัง 7 ใบ คำถามที่เบี่ยงยังได้การ์ด 5; คลังใหญ่จะดึงคนละเรื่อง</>}
        notice={EXPERIMENT}
        snippet="drift"
      />

      {/* ---------------- Topic 3: search every query, merge duplicates ---------------- */}
      <Topic
        id="73-016"
        section={MERGE}
        topic="merge"
        title={<>ค้นทุกคำถาม แล้วรวมใบซ้ำ</>}
        body={<>สามคำถาม สามกอง; การ์ดใบเดิมโผล่ได้ทุกกอง</>}
        visual={<MergeDesk step="three" />}
      />
      <Code
        id="73-017"
        section={MERGE}
        phase="know"
        title={<>ค้นทีละใบ: 3 ใบค้น × k=3</>}
        body={<>for ของ rewritten.queries; แต่ละรอบ embed ใบค้นนั้นแล้วขอ 3 ใบ — ได้ไม่เกิน 9 แถว</>}
        snippet="lesson"
        lines={[[38, 39]]}
      />
      <Explain
        id="73-018"
        section={MERGE}
        phase="know"
        title={<>9 แถว มีการ์ดเดิมซ้ำทุกกอง</>}
        body={<>การ์ด 5 กับ 7 อยู่ทั้งสามกอง; การ์ด 2 อยู่สองกอง; การ์ด 1 อยู่กองเดียว — รวมแล้วมีแค่ 4 ใบ</>}
        visual={<MergeDesk step="stacks" />}
      />
      <Explain
        id="73-019"
        section={MERGE}
        phase="parts"
        title={<>Map by text: การ์ดใบเดิมเก็บครั้งเดียว</>}
        body={<>key = ข้อความบนการ์ด; เจอครั้งแรกแล้วเก็บ; ใบซ้ำที่เจอทีหลังถูกข้าม — เก็บใบแรก ไม่ใช่ใบที่ใกล้สุด</>}
        visual={<MergeDesk step="map" />}
      />
      <Code
        id="73-020"
        section={MERGE}
        phase="parts"
        title={<>โค้ด Map: has ก่อน set</>}
        body={<>seen.has(match.text) เช็กก่อน; ถ้ายังไม่มีจึง set — ลอง set ทุกครั้ง ใบสุดท้ายจะทับใบแรก</>}
        snippet="lesson"
        lines={[[36, 36], [41, 48]]}
        highlight={[[42, 42]]}
      />
      <Code
        id="73-021"
        section={MERGE}
        phase="parts"
        title={<>เรียงระยะแล้วหยิบ 3 ใบ</>}
        body={<>distance น้อย = ใกล้; sort จากน้อยไปมากแล้ว slice(0, 3) — ระยะของคนละคำถามเทียบกันตรง ๆ ไม่ได้ เป็นเพียงการประมาณ</>}
        snippet="lesson"
        lines={[[52, 54]]}
      />
      <Output
        id="73-022"
        section={MERGE}
        phase="example"
        title={<>ผลจริง: สามใบที่ไม่ซ้ำ</>}
        body={<>0.511 WFH 2 วัน · 0.553 การ์ดผสม 15 วัน · 0.609 ลาพักร้อน 10 วัน — สามใบไม่ซ้ำ</>}
        snippet="merged"
      />
      <Error
        id="73-023"
        section={MERGE}
        phase="watchout"
        title={<>ไม่ตัดใบซ้ำ: การ์ด 5 สามครั้ง</>}
        symptom={<>top-3 เป็นการ์ด 5 ทั้งสามช่อง</>}
        cause={<>เอา 9 แถวมา sort/slice ก่อนตัดซ้ำ</>}
        fix={<>Map by text ก่อน sort</>}
      />
      <Output
        id="73-024"
        section={MERGE}
        phase="watchout"
        title={<>ของจริง: การ์ด 5 สามครั้ง</>}
        body={<>0.478/0.480/0.511 ใบเดียวกันคนละคำถาม; ใบอื่นไม่เคยได้ที่นั่ง</>}
        notice={EXPERIMENT}
        snippet="noDedupe"
      />
      <Error
        id="73-025"
        section={MERGE}
        phase="watchout"
        title={<>ค้นแค่ใบค้นแรก: ใบที่ 3 เปลี่ยน</>}
        symptom={<>ใบที่ 3 เป็นลาป่วย 0.614</>}
        cause={<>ไม่ได้วนทุกใบค้น</>}
        fix={<>ค้นทุกใบค้นแล้วรวม</>}
      />
      <Output
        id="73-026"
        section={MERGE}
        phase="watchout"
        title={<>ของจริง: ลาป่วย vs ลาพักร้อน</>}
        body={<>ใบค้นแรกได้ลาป่วย; ทั้ง 3 ใบค้นได้ลาพักร้อน 10 วัน 0.609</>}
        notice={EXPERIMENT}
        snippet="firstQuery"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="73-027"
        section="Closing"
        title={<>คำถามเดียว vs สามคำถาม</>}
        left={<><B>คำถามเดียว</B>: WFH · ผสม · ลาป่วย</>}
        right={<><B>สามคำถาม</B>: WFH · ผสม · ลาพักร้อน 10 วัน</>}
        takeaway={<>rewrite เปลี่ยนใบที่ 3; วัดผล (Part 74) + เพิ่ม 1 ครั้งเรียกโมเดล</>}
      />
      <Summary
        id="73-028"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน schema 1–3 + <C>withStructuredOutput</C></>,
          <>สั่งครัวเขียนใบค้นที่ความหมายเดิม</>,
          <>ค้นทุกใบค้น + <C>Map</C> by text</>,
          <>เรียง <C>distance</C> + <C>slice 3</C></>,
          <>ระวังใบซ้ำ/ค้นใบแรก</>,
        ]}
      />
      <Sources
        id="73-029"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/retrieval-optimization">LangChain docs: Improve retrieval quality — Transform the query (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models#structured-output">LangChain docs: Models — Structured output (docs.langchain.com)</A>,
          <A href="https://zod.dev/api#arrays">Zod docs: Defining schemas — Arrays (zod.dev)</A>,
          <A href="https://arxiv.org/abs/2305.14283">Ma et al., Query Rewriting for Retrieval-Augmented Large Language Models (arXiv 2305.14283)</A>,
        ]}
      />
    </Deck>
  );
}
