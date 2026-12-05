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
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const EXPERIMENT = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part73() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="73-001"
        section="Opening"
        title={<>Query rewrite: ถามสั้น ให้ครัวช่วยขยาย</>}
        body={<>จบ Part นี้คุณเขียนคำถามค้น 2–3 แบบด้วยครัว ค้นทุกแบบ แล้วรวมการ์ดที่ไม่ซ้ำได้</>}
      />
      <Explain
        id="73-002"
        section="Opening"
        title={<>คำถามหนึ่งใบ ค้นหนึ่งครั้ง</>}
        body={<>RAG ที่ผ่านมา embed คำถามแล้วหยิบ top-k; คำถามสั้นหรือใช้คำต่างจากเอกสาร การ์ดที่ควรได้อาจไม่ติด</>}
        visual={<OneQuery step="now" />}
      />

      {/* ---------------- Topic 1: one query, one point ---------------- */}
      <Topic
        id="73-003"
        section={QUERY}
        topic="query"
        title={<>คำถามสั้น = ค้นแค่มุมเดียว</>}
        body={<>คำถามคือใบค้นเดียวที่กล่องบัตรดัชนีเห็น</>}
        visual={<OneQuery step="short" />}
      />
      <Explain
        id="73-004"
        section={QUERY}
        phase="know"
        title={<>คำถามคือใบค้นใบเดียว</>}
        body={<>ข้อความถูก embed เป็นจุดหนึ่งจุด การ์ดที่ใกล้จุดนั้นคือสิ่งที่ได้; คำที่เราใช้จึงเลือกการ์ดให้เอง</>}
        visual={<OneQuery step="point" />}
      />
      <Output
        id="73-005"
        section={QUERY}
        phase="example"
        title={<>ผลจริง: ถามสั้น ได้ 3 ใบ</>}
        body={<>WFH ได้กี่วัน → WFH 2 วัน, การ์ด 7 (ผสม), ลาป่วย; ใบที่ 3 ไม่เกี่ยวกับ WFH</>}
        notice={EXPERIMENT}
        snippet="single"
      />

      {/* ---------------- Topic 2: the kitchen writes new search slips ---------------- */}
      <Topic
        id="73-006"
        section={REWRITE}
        topic="rewrite"
        title={<>ให้ครัวเขียนคำถามใหม่</>}
        body={<>คำถามเดียว กลายเป็น 2–3 ใบค้นความหมายเดิม</>}
        visual={<RewriteDesk step="one" />}
      />
      <Explain
        id="73-007"
        section={REWRITE}
        phase="know"
        title={<>rewrite คือเขียนใบค้นใหม่ ไม่ใช่ตอบ</>}
        body={<>ให้ครัวอ่านคำถามเดิมแล้วเขียนใบค้น 2–3 ใบ; ยังไม่ต้องตอบลูกค้า</>}
        visual={<RewriteDesk step="expand" />}
      />
      <Code
        id="73-008"
        section={REWRITE}
        phase="know"
        title={<>แบบฟอร์ม 1–3 คำถาม</>}
        body={<>zod บอกว่า queries เป็น array ของข้อความ 1–3 ข้อ; withStructuredOutput คืน object ตามแบบ</>}
        snippet="lesson"
        lines={[[16, 20]]}
      />
      <Explain
        id="73-009"
        section={REWRITE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ rewriter</>}
        body={<>แบบคำตอบ, คำสั่ง 3 กฎ และตัวห่อที่คืน object</>}
        visual={<RewriteDesk step="parts" />}
      />
      <Anatomy
        id="73-010"
        section={REWRITE}
        phase="parts"
        title={<>ชิ้นที่ 1: array ของข้อความ 1–3 ข้อ</>}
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
        body={<>3 กฎ: ความหมายเหมือนเดิม, ใช้ภาษาไทย, คงคำสำคัญ; ถ้าไม่มีข้อแรก ครัวจะเขียนคนละเรื่อง</>}
        snippet="lesson"
        lines={[[22, 31]]}
      />
      <Explain
        id="73-012"
        section={REWRITE}
        phase="parts"
        title={<>ชิ้นที่ 3: withStructuredOutput คืน object</>}
        body={<>แบบ Part 11: ได้ object ไม่ต้อง split เอง; อ่าน rewritten.queries ได้เลย</>}
        visual={<RewriteDesk step="return" />}
      />
      <Output
        id="73-013"
        section={REWRITE}
        phase="example"
        title={<>ผลจริง: ได้ 3 คำถาม</>}
        body={<>สามแบบที่คง WFH และเติมคำว่า ทำงานที่บ้าน/จำนวนวัน; เอาไปค้นต่อได้ทันที</>}
        snippet="queries"
      />
      <Explain
        id="73-014"
        section={REWRITE}
        phase="watchout"
        title={<>ต่อไป: 1 เรื่อง (2 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้: prompt ไม่บอกความหมายเดิม</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="73-015"
        section={REWRITE}
        phase="watchout"
        title={<>prompt ไม่บอกความหมายเดิม: คำถามเบี่ยง</>}
        symptom={<>ได้คำถามต่อเดือน/ความเห็น</>}
        cause={<>คำว่า เกี่ยวข้อง กว้างกว่าความหมายเดิม</>}
        fix={<>เติมกฎความหมายเดิม + คงคำสำคัญ</>}
        visual={<RewriteDesk step="drift" />}
      />
      <Output
        id="73-016"
        section={REWRITE}
        phase="watchout"
        title={<>ของจริง: 3 ใบถามคนละเรื่อง</>}
        body={<>ต่อสัปดาห์/ต่อเดือน/ความคิดเห็น — ในชุด 7 ใบนี้ยังได้การ์ด 5 แต่ชุดใหญ่จะดึงคนละเรื่อง</>}
        notice={EXPERIMENT}
        snippet="drift"
      />

      {/* ---------------- Topic 3: search every query, merge duplicates ---------------- */}
      <Topic
        id="73-017"
        section={MERGE}
        topic="merge"
        title={<>ค้นทุกคำถาม แล้วรวมใบซ้ำ</>}
        body={<>สามกองซ้อนกัน เหลือกองเดียว</>}
        visual={<MergeDesk step="three" />}
      />
      <Explain
        id="73-018"
        section={MERGE}
        phase="know"
        title={<>3 คำถาม = 3 กอง ใบซ้ำเต็ม</>}
        body={<>searchDemo ทีละใบค้น k=3 ได้ไม่เกิน 9 แถว; การ์ด 5 (WFH) กับ 7 (ผสม) โผล่ทุกกอง — k=9 ยังเห็นจุดเดียว</>}
        visual={<MergeDesk step="stacks" />}
      />
      <Code
        id="73-019"
        section={MERGE}
        phase="know"
        title={<>วนทุกคำถามด้วย searchDemo</>}
        body={<>for ของ rewritten.queries; แต่ละรอบ embed คำถามนั้นแล้วขอ 3 ใบ</>}
        snippet="lesson"
        lines={[[38, 39]]}
      />
      <Explain
        id="73-020"
        section={MERGE}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของการรวม</>}
        body={<>จาก 9 แถว: ตัดใบซ้ำด้วย Map แบบ Part 61 แล้วเรียงตาม distance</>}
        visual={<MergeDesk step="parts" />}
      />
      <Code
        id="73-021"
        section={MERGE}
        phase="parts"
        title={<>ชิ้นที่ 1: Map แบบ Part 61 — เก็บใบแรก</>}
        body={<>key = ข้อความบนการ์ด; value = text/source/distance; has ก่อน set = ใบแรกชนะ ไม่ใช่ใบที่ใกล้สุด</>}
        snippet="lesson"
        lines={[[36, 36], [41, 50]]}
      />
      <Code
        id="73-022"
        section={MERGE}
        phase="parts"
        title={<>ชิ้นที่ 2: เรียง distance แล้ว slice 3</>}
        body={<>distance ที่ Map เก็บ (ของใบแรก) น้อย = ใกล้; เรียงจากน้อยไปมากแล้วหยิบ 3 ใบแรก (distance จากคนละคำถามเป็นการประมาณ)</>}
        snippet="lesson"
        lines={[[52, 54]]}
      />
      <Output
        id="73-023"
        section={MERGE}
        phase="example"
        title={<>ผลจริง: 3 ใบที่ไม่ซ้ำ</>}
        body={<>0.511 [5] WFH 2 วัน · 0.553 [7] ผสม · 0.609 [1] ลาพักร้อน 10 วัน; 3 ใบไม่ซ้ำ</>}
        notice={<>0.511 = ระยะของคำถามแรก; คำถามที่ 3 เจอ 0.478 (โค้ดทดลอง)</>}
        snippet="merged"
      />
      <Explain
        id="73-024"
        section={MERGE}
        phase="watchout"
        title={<>ต่อไป: 2 เรื่อง (4 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้: ไม่ตัดใบซ้ำ, และค้นแค่คำถามแรก</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="73-025"
        section={MERGE}
        phase="watchout"
        title={<>ไม่ตัดใบซ้ำ: 3 ช่องเป็นใบเดิม</>}
        symptom={<>top-3 เป็นการ์ด 5 สามครั้ง</>}
        cause={<>เอา 9 ใบมา sort/slice ก่อนตัดซ้ำ</>}
        fix={<>Map by text ก่อน sort</>}
        visual={<MergeDesk step="dup" />}
      />
      <Output
        id="73-026"
        section={MERGE}
        phase="watchout"
        title={<>ของจริง: การ์ด 5 สามครั้ง</>}
        body={<>0.478/0.480/0.511 ใบเดียวกันคนละคำถาม; ใบอื่นไม่เคยได้ที่นั่ง</>}
        notice={EXPERIMENT}
        snippet="noDedupe"
      />
      <Error
        id="73-027"
        section={MERGE}
        phase="watchout"
        title={<>ค้นแค่คำถามแรก: ใบที่ 3 เปลี่ยน</>}
        symptom={<>ได้ลาป่วย 0.614</>}
        cause={<>ไม่ได้วนทุก query</>}
        fix={<>ค้นทุกคำถามแล้วรวม</>}
        visual={<MergeDesk step="first" />}
      />
      <Output
        id="73-028"
        section={MERGE}
        phase="watchout"
        title={<>ของจริง: ลาป่วย vs ลาพักร้อน</>}
        body={<>คำถามแรกได้ลาป่วย; ทั้ง 3 คำถามได้ลาพักร้อน 10 วัน 0.609</>}
        notice={EXPERIMENT}
        snippet="firstQuery"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="73-029"
        section="Closing"
        title={<>คำถามเดียว กับ สามคำถาม</>}
        left={<><B>คำถามเดียว</B>: WFH · ผสม · ลาป่วย</>}
        right={<><B>สามคำถาม</B>: WFH · ผสม · ลาพักร้อน 10 วัน</>}
        takeaway={<>rewrite เปลี่ยนใบที่ 3; ต้องวัดผล (Part 74) + ต้นทุน 1 call</>}
      />
      <Summary
        id="73-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน schema 1–3 + <C>withStructuredOutput</C></>,
          <>ค้นทุก query + <C>Map</C> by text เก็บใบแรก</>,
          <>เรียง <C>distance</C> + <C>slice 3</C></>,
          <>ใช้เมื่อคำถามสั้น/คำต่าง; ต่อไป Part 74</>,
        ]}
      />
      <Sources
        id="73-031"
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
