import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { RerankDesk, RerankMessage, ScoreScale, Stack } from '../visuals/part-72';
import { listings, meta, outputs, topics } from './part-72.data';

const STAGES = 'rerank: อ่านการ์ดพร้อมคำถาม';
const CALL = 'การเรียก reranker: ส่งอะไรไป ได้อะไรกลับ';
const USE = 'ใช้ลำดับใหม่: ตัด top-k และราคาที่จ่าย';

export default function Part72() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="72-001"
        section="Opening"
        title={<>reranking: จัดอันดับการ์ดใหม่ก่อนตอบ</>}
        body={<>จบ Part นี้ คุณเอาการ์ดที่ค้นได้ 5 ใบไปให้ครัวอ่านพร้อมคำถาม จัดลำดับใหม่ แล้วตัดเหลือ 2 ใบที่ตอบได้จริง</>}
      />
      <Explain
        id="72-002"
        section="Opening"
        title={<>ตอนนี้: ตัวค้นหยิบการ์ดมา 5 ใบ</>}
        body={<>คลัง 7 ใบของ Part 71 — keyword (Part 59) หรือ vector (Part 57) คืนการ์ดพร้อมคะแนนแล้ว โดยไม่ต้องให้โมเดลอ่านการ์ดทีละใบ</>}
        visual={<RerankDesk step="stage1" />}
      />
      <Explain
        id="72-003"
        section="Opening"
        title={<>แต่การ์ดที่ตรงที่สุดกลับอยู่อันดับ 3</>}
        body={<>ถาม "หยุดพักผ่อนได้กี่วัน": keyword ให้การ์ดผสม (15 วัน) <B>0.526</B> นำ การ์ดนโยบาย (10 วัน) <B>0.316</B> อยู่ที่ 3</>}
        visual={<RerankDesk step="stage1" highlight="wrong-top1" />}
      />

      {/* ---------------- Topic 1: the two rounds ---------------- */}
      <Topic id="72-004" section={STAGES} topic="twoStages" title={<>rerank: อ่านการ์ดพร้อมคำถาม</>} body={<>เพิ่มอีกรอบที่อ่าน (คำถาม, การ์ด) พร้อมกัน แล้วคืนลำดับใหม่</>} visual={<RerankDesk step="stage2" />} />
      <Explain
        id="72-005"
        section={STAGES}
        phase="know"
        title={<>รอบแรกหยิบให้ครบ รอบสองเรียงให้ถูก</>}
        body={<>Part 71 รวมอันดับโดยไม่เคยอ่านคำถามคู่กับการ์ด; rerank อ่านทั้งคู่พร้อมกัน รอบแรกจึงพลาดได้</>}
        visual={<RerankDesk step="stage2" highlight="stage1" />}
      />
      <Explain
        id="72-006"
        section={STAGES}
        phase="know"
        title={<>reranker คือโมเดลที่อ่านคู่ (คำถาม, การ์ด)</>}
        body={<>ส่งการ์ด 5 ใบกับคำถามไปครั้งเดียว ได้อันดับกลับมาหนึ่งชุด — งานนี้เกิดตอนผู้ใช้ถาม ไม่ได้เตรียมไว้ล่วงหน้า</>}
        visual={<RerankDesk step="stage2" highlight="reranker" />}
      />
      <Explain
        id="72-007"
        section={STAGES}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของสองรอบ</>}
        body={<>ตัวค้นรอบแรก, หน้าต่างผู้สมัคร, reranker</>}
        visual={<Stack steps={['1 ตัวค้นรอบแรก', '2 หน้าต่างผู้สมัคร k', '3 reranker']} />}
      />
      <Explain
        id="72-008"
        section={STAGES}
        phase="parts"
        title={<>ชิ้นที่ 1: ตัวค้นรอบแรก</>}
        body={<>keyword นับ bigram (Part 59) หรือ vector KNN (Part 57) — ไม่ต้องให้โมเดลอ่านการ์ดทีละใบ</>}
        visual={<RerankDesk step="stage1" highlight="retriever" />}
      />
      <Explain
        id="72-009"
        section={STAGES}
        phase="parts"
        title={<>ชิ้นที่ 2: หน้าต่างผู้สมัคร k</>}
        body={<>บทเรียนหยิบมา 5 ใบจาก 7 (<C>slice(0, 5)</C>); ใบที่หลุดหน้าต่างนี้ reranker ไม่มีทางเห็น</>}
        visual={<RerankDesk step="stage1" highlight="window" />}
      />
      <Explain
        id="72-010"
        section={STAGES}
        phase="parts"
        title={<>ชิ้นที่ 3: reranker</>}
        body={<>อ่านคำถาม + การ์ดทั้ง k ใบแล้วคืนลำดับใหม่ — ช้ากว่ารอบแรกมาก และจ่ายเพิ่มทุกครั้งที่เรียก</>}
        visual={<RerankDesk step="stage2" highlight="reranker" />}
      />
      <Explain
        id="72-011"
        section={STAGES}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>3 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />
      <Error
        id="72-012"
        section={STAGES}
        phase="watchout"
        title={<>ตั้งหน้าต่างแคบเกิน: rerank ช่วยไม่ได้</>}
        symptom={<>ได้ 2 ใบที่แย่กว่าอยู่ดี</>}
        cause={<>k = 2 ทำให้การ์ดที่ตอบได้ (อันดับ 3) ไม่เคยถูกส่งไป</>}
        fix={<>ตั้ง k กว้างกว่าที่จะใช้จริง</>}
        visual={<RerankDesk step="window" />}
      />
      <Output
        id="72-013"
        section={STAGES}
        phase="watchout"
        title={<>ผลจริงเมื่อ k = 2</>}
        body={<>การ์ด id 1 อยู่อันดับ 3 จึงไม่เคยถูกส่งไป — เหมือนการ์ดที่หลุดทั้งสองกองใน Part 71</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 2: the call ---------------- */}
      <Topic id="72-014" section={CALL} topic="call" title={<>การเรียก reranker</>} body={<>เรียกครั้งเดียว: คำถาม + การ์ดทุกใบพร้อม id → ได้ลำดับของ id</>} visual={<RerankMessage step="in" />} />
      <Explain
        id="72-015"
        section={CALL}
        phase="know"
        title={<>สิ่งที่ส่งไป: คำถาม + การ์ดทีละใบพร้อม id</>}
        body={<>คำถามอยู่บรรทัดบน การ์ดทุกใบขึ้นต้นด้วย <C>[id]</C> ของมัน — "เกี่ยวข้อง" หมายถึงเกี่ยวข้องกับคำถามนี้</>}
        visual={<RerankMessage step="in" highlight="ids" />}
      />
      <Explain
        id="72-016"
        section={CALL}
        phase="know"
        title={<>สิ่งที่ได้กลับ: ลำดับของ id</>}
        body={<>ไม่ใช่ข้อความให้อ่าน — ได้ object <C>{'{ ranking }'}</C> เป็นเลขเรียงจากดีที่สุด (แบบเดียวกับ Part 11)</>}
        visual={<RerankMessage step="out" />}
      />
      <Explain
        id="72-017"
        section={CALL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการเรียกครั้งนี้</>}
        body={<>การ์ด+id, คำถาม, schema, การเปิดการ์ดด้วย id</>}
        visual={<Stack steps={['1 การ์ด + id', '2 คำถาม', '3 schema ranking', '4 เปิดการ์ดด้วย id']} />}
      />
      <Explain
        id="72-018"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 1: การ์ดแต่ละใบมี id</>}
        body={<>id คือป้ายเดียวกับที่ใช้เปิดการ์ดตอนรับผล — ไม่ใช่เลขลำดับในข้อความ</>}
        visual={<RerankMessage step="in" highlight="id1" />}
      />
      <Code
        id="72-019"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 2: คำถามต้องอยู่ในใบ</>}
        body={<>ถ้าไม่ส่งคำถาม ครัวไม่รู้ว่า "เกี่ยวข้อง" กับอะไร ลำดับที่ได้จึงไม่มีเหตุผลรองรับ</>}
        snippet="lesson"
        lines={[[43, 48]]}
        highlight={[[46, 46]]}
      />
      <Code
        id="72-020"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 3: schema บอกว่ารับเป็นเลขจำนวนเต็ม</>}
        body={<><C>z.array(z.number().int())</C> + <C>.describe(&quot;id …&quot;)</C> ผ่าน <C>withStructuredOutput</C> (Part 11)</>}
        snippet="lesson"
        lines={[[32, 36]]}
        highlight={[[34, 34]]}
      />
      <Code
        id="72-021"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 4: เปิดการ์ดด้วย id ที่ได้มา</>}
        body={<><C>ranking.map(id =&gt; candidates.find(...))</C> — ได้การ์ดเรียงตามลำดับใหม่</>}
        snippet="lesson"
        lines={[[53, 56]]}
        highlight={[[55, 55]]}
      />
      <Output
        id="72-022"
        section={CALL}
        phase="example"
        title={<>ผลจริง: อันดับไม่เปลี่ยน</>}
        body={<>อีกคำถาม &quot;WFH ได้กี่วัน&quot;: rerank สลับได้แค่ใบในหน้าต่าง รอบแรกจัดถูกแล้ว อันดับจึงเท่าเดิม</>}
        notice={<>ตัดบรรทัดที่เหลือของสองรายการ (…)</>}
        snippet="lesson"
      />
      <Error
        id="72-023"
        section={CALL}
        phase="watchout"
        title={<>id กับการ์ดต้องเป็นชุดเดียวกัน</>}
        symptom={<>พิมพ์ได้ 3 แถว ไม่มี error</>}
        cause={<>ในใบใส่เลข 1..5 แต่ขอ id — id เลยชี้ไปการ์ดอื่น</>}
        fix={<>ใส่ <C>[id]</C> จริงทุกใบ และเปิดการ์ดด้วย id เดียวกัน</>}
        visual={<RerankMessage step="in" wrong />}
      />
      <Output
        id="72-024"
        section={CALL}
        phase="watchout"
        title={<>ผลจริงเมื่อเลขในข้อความไม่ใช่ id</>}
        body={<>ตอบ <C>[3,1,4,2,5]</C>: สองใบไม่มีในหน้าต่าง อีกสองใบหายไป — พิมพ์ได้ 3 แถว เลขเริ่มที่ 2</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeC"
      />

      {/* ---------------- Topic 3: use the order ---------------- */}
      <Topic id="72-025" section={USE} topic="use" title={<>ใช้ลำดับใหม่: ตัด top-k</>} body={<>ลำดับใหม่ยังไม่ใช่คำตอบ — ต้องเลือกใบแรก ๆ ไปแนบคำถาม</>} visual={<RerankDesk step="cut" />} />
      <Explain
        id="72-026"
        section={USE}
        phase="know"
        title={<>ลำดับใหม่ยังไม่ใช่คำตอบ</>}
        body={<>เอา 2 ใบแรกหลัง rerank แนบเป็น context ให้ครัวตอบ (<C>buildRagPrompt</C> ของ Part 59)</>}
        visual={<RerankDesk step="cut" highlight="bracket" />}
      />
      <Explain
        id="72-027"
        section={USE}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นที่เหลือ</>}
        body={<>ตัด top-k แล้วราคาของอีกหนึ่งเที่ยว</>}
        visual={<Stack steps={['1 ตัด top-2', '2 1 เที่ยว = 1 ครั้งเรียกโมเดล']} />}
      />
      <Code
        id="72-028"
        section={USE}
        phase="parts"
        title={<>ชิ้นที่ 1: ตัด top-2 หลัง rerank</>}
        body={<>ฟังก์ชัน <C>answer</C> ตัด 2 ใบแรกของลิสต์ที่รับมา — โค้ดทดลองส่ง <C>reranked</C> เข้าไป</>}
        snippet="probeA"
        lines={[[51, 54]]}
        highlight={[[52, 52]]}
      />
      <Explain
        id="72-029"
        section={USE}
        phase="parts"
        title={<>ชิ้นที่ 2: 1 เที่ยว = 1 ครั้งเรียกโมเดล</>}
        body={<>วัดได้ 8.8 และ 10.6 วินาที ที่ 5 ใบ (เครื่องเดียว วันเดียว ตัวเลขไม่คงที่); รอบแรกไม่ต้องอ่านการ์ดเลย</>}
        visual={<RerankDesk step="stage2" highlight="reranker" clock="10.6 s" />}
      />
      <Explain
        id="72-030"
        section={USE}
        phase="example"
        title={<>ต่อไป: ผลจริงของคำถามเดียว</>}
        body={<>อันดับก่อน → อันดับหลัง rerank → คำตอบที่เปลี่ยนตาม</>}
        visual={<Flow steps={['อันดับก่อน', 'หลัง rerank', 'คำตอบ']} />}
      />
      <Output
        id="72-031"
        section={USE}
        phase="example"
        title={<>ผลจริง: อันดับเปลี่ยน</>}
        body={<>การ์ด 7 (ผสม 15 วัน) ตกจากที่ 1 การ์ด 1 (นโยบาย 10 วัน) ขึ้นที่ 1</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบรรทัดที่เหลือ (…)</>}
        snippet="probeAOrder"
      />
      <Output
        id="72-032"
        section={USE}
        phase="example"
        title={<>ผลจริง: คำตอบเปลี่ยนตาม</>}
        body={<>ก่อน: [7],[5] → ตอบ 15 วัน; หลัง: [1],[7] → ตอบ 10 วัน … 15 วัน</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="probeAAnswer"
      />
      <Error
        id="72-033"
        section={USE}
        phase="watchout"
        title={<>เอา score เดิมมา sort ทับ</>}
        symptom={<>อันดับกลับไปเหมือนก่อน rerank</>}
        cause={<>เรียงด้วยคะแนน keyword อีกครั้ง ทั้งที่ครัวให้มาแค่อันดับ</>}
        fix={<>ใช้ <C>ranking</C> เท่านั้น — ไม่ได้ขอคะแนนจากครัว</>}
        visual={<RerankDesk step="undo" />}
      />
      <Output
        id="72-034"
        section={USE}
        phase="watchout"
        title={<>ผลจริงเมื่อ sort ด้วยคะแนนเดิม</>}
        body={<>rerank ให้ <C>[1],[7]</C> แต่ sort ทับด้วย 0.526/0.421 กลับเป็น <C>[7],[5]</C></>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="probeD"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="72-035"
        section="Closing"
        title={<>LLM จัดอันดับ vs rerank model</>}
        left={<><B>LLM</B>: ได้แค่อันดับ ไม่มีคะแนน</>}
        right={<><B>rerank model</B>: คืน index (id) + relevance score</>}
        takeaway={<>ผลิตจริงมักใช้ตัวขวา แต่ยังต้องตัด top-k เอง</>}
      />
      <Explain
        id="72-036"
        section="Closing"
        title={<>คะแนน rerank ใช้จัดอันดับ ไม่ใช่เกณฑ์ตัด</>}
        body={<>คะแนน 0–1 ของ rerank model ขึ้นกับคำถาม — 0.9 ของคำถามหนึ่งไม่เท่ากับอีกคำถาม; จะตั้งเกณฑ์ต้องวัดเอง</>}
        visual={<ScoreScale />}
      />
      <Summary
        id="72-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>rerank การ์ดด้วย <C>ranking</C></>,
          <>เปิดการ์ดด้วย id</>,
          <>ตัด top-2 หลัง rerank</>,
          <>รอบแรกต้องกว้างพอ</>,
          <>ต่อไป Part 73: เขียนคำถามใหม่ก่อนค้น</>,
        ]}
      />
      <Sources
        id="72-038"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <><A href="https://www.pinecone.io/learn/series/rag/rerankers/">Pinecone — Rerankers and Two-Stage Retrieval</A></>,
          <><A href="https://docs.cohere.com/docs/rerank-overview">Cohere — An Overview of Cohere&apos;s Rerank Model</A></>,
          <><A href="https://docs.cohere.com/docs/reranking-best-practices">Cohere — Best Practices for using Rerank</A></>,
        ]}
      />
    </Deck>
  );
}
