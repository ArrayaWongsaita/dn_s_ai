import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { ScoreGate, Slip, TwoPass } from '../visuals/part-72';
import { listings, meta, outputs, topics } from './part-72.data';

const PASS = 'rerank: อ่านการ์ดพร้อมคำถาม';
const CALL = 'การเรียก reranker: ส่งอะไรไป ได้อะไรกลับ';
const USE = 'ใช้ลำดับใหม่: ตัด 2 ใบแรก และราคาที่จ่าย';
const EXPT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part72() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="72-001"
        section="Opening"
        title={<>reranking: จัดอันดับการ์ดใหม่ก่อนตอบ</>}
        body={<>จบ Part นี้ คุณให้ครัว (โมเดล) อ่านการ์ดที่ค้นได้พร้อมคำถาม แล้วจัดลำดับใหม่ให้เหลือ 2 ใบที่ตอบคำถามนี้</>}
      />
      <Explain
        id="72-002"
        section="Opening"
        title={<>ถามด้วยคำอื่น การ์ดที่ตอบได้จึงอยู่ที่ 3</>}
        body={<>ถามว่า “หยุดพักผ่อนได้กี่วัน” — keyword จับแค่ตัวอักษรที่ซ้ำ การ์ด 1 ที่ตอบคำถามนี้จึงได้ 0.316 อยู่ที่ 3</>}
        visual={<TwoPass step="round1" mark="third" />}
      />
      <Objectives
        id="72-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>บอกได้ว่ารอบแรกพลาดอะไร</>,
          <>เรียก reranker ให้คืนลำดับ</>,
          <>เปิดการ์ดด้วย id ที่ได้มา</>,
          <>ตัด 2 ใบแรกไปเป็น context</>,
          <>ตั้ง k ให้กว้างกว่าที่จะใช้</>,
        ]}
      />

      {/* ---------------- Topic 1: the two rounds ---------------- */}
      <Topic
        id="72-004"
        section={PASS}
        topic="twoStages"
        title={<>rerank: อ่านการ์ดพร้อมคำถาม</>}
        body={<>อีกรอบที่อ่านคำถามคู่กับการ์ด แล้วให้ลำดับกลับมา</>}
        visual={<TwoPass step="rerank" />}
      />
      <Explain
        id="72-005"
        section={PASS}
        phase="know"
        title={<>ทำไมรอบแรกพลาด</>}
        body={<>keyword นับตัวอักษรที่ซ้ำ (Part 59) · vector ให้ระยะเดียวต่อใบ (Part 57) — ให้คะแนนการ์ดทีละใบ ไม่ได้อ่านคู่กับคำถาม</>}
      />
      <Explain
        id="72-006"
        section={PASS}
        phase="know"
        title={<>reranker อ่านคู่ ทั้งชุดในครั้งเดียว</>}
        body={<>ส่งคำถามกับการ์ดทุกใบไปพร้อมกัน ได้ลำดับกลับมาหนึ่งชุด ไม่ต้องเรียกทีละใบ</>}
        visual={<TwoPass step="rerank" mark="referee" />}
      />
      <Explain
        id="72-007"
        section={PASS}
        phase="parts"
        title={<>ชิ้นที่ 1: หน้าต่าง k ที่ reranker เห็น</>}
        body={<>บทเรียนเก็บไว้ 5 ใบด้วย <C>slice(0, 5)</C> — ใบที่อยู่นอกหน้าต่างนี้ reranker ไม่มีทางเห็น</>}
        visual={<TwoPass step="rerank" mark="window" />}
      />
      <Explain
        id="72-008"
        section={PASS}
        phase="parts"
        title={<>ชิ้นที่ 2: reranker คือ <C>llm</C> ตัวเดิม</>}
        body={<>ไม่มีบริการใหม่ให้ติดตั้ง — <C>llm</C> ตัวเดิมถูกสั่งให้ตอบเป็นลำดับ (schema อยู่ในหัวข้อถัดไป)</>}
      />
      <Output
        id="72-009"
        section={PASS}
        phase="example"
        title={<>ผลจริง: อันดับไม่เปลี่ยน</>}
        body={<>รอบแรกจัดถูกอยู่แล้ว rerank จึงคืนลำดับเดิม — มันสลับได้แค่ใบในหน้าต่าง</>}
        notice={<>{EXPT} · ตัดบรรทัดที่เหลือ (…)</>}
        snippet="lesson"
      />
      <Error
        id="72-010"
        section={PASS}
        phase="watchout"
        title={<>ตั้งหน้าต่างแคบเกิน: rerank ช่วยไม่ได้</>}
        symptom={<>ได้ 2 ใบที่แย่กว่าอยู่ดี</>}
        cause={<><C>k = 2</C> ทำให้การ์ด 1 (อันดับ 3) ไม่เคยถูกส่งไป</>}
        fix={<>ตั้ง k กว้างกว่าจำนวนใบที่จะใช้จริง</>}
        visual={<TwoPass step="narrow" />}
      />
      <Output
        id="72-011"
        section={PASS}
        phase="watchout"
        title={<>ผลจริงเมื่อ <C>k = 2</C></>}
        body={<>reranker เห็นแค่การ์ด 7 กับ 5 การ์ด 1 จึงไม่ถูกอ่าน และครัวตอบ 15 วัน</>}
        notice={<>{EXPT} · ตัดบางบรรทัด (…)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 2: the call ---------------- */}
      <Topic
        id="72-012"
        section={CALL}
        topic="call"
        title={<>การเรียก reranker: ส่งอะไรไป ได้อะไรกลับ</>}
        body={<>หนึ่งใบที่ส่งไป หนึ่งลำดับที่ได้กลับมา</>}
        visual={<Slip step="in" />}
      />
      <Explain
        id="72-013"
        section={CALL}
        phase="know"
        title={<>สิ่งที่ส่งไป: คำถาม + การ์ดทุกใบขึ้นต้นด้วย id</>}
        body={<>reranker ต้องรู้ว่าถามอะไร จึงมีบรรทัดคำถามอยู่บนสุด และการ์ดทุกใบมี id เพื่อเปิดกลับตอนรับผล</>}
        visual={<Slip step="in" highlight="ids" />}
      />
      <Explain
        id="72-014"
        section={CALL}
        phase="know"
        title={<>สิ่งที่ได้กลับ: ลำดับของ id</>}
        body={<>ไม่ใช่ข้อความให้อ่าน แต่เป็น object <C>{'{ ranking }'}</C> ที่เรียง id จากดีที่สุด (<C>withStructuredOutput</C>, Part 11)</>}
        visual={<Slip step="out" />}
      />
      <Code
        id="72-015"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 1: schema บอกว่ารับเป็นเลข id</>}
        body={<><C>z.array(z.number().int())</C> รับเฉพาะจำนวนเต็ม และ <C>.describe</C> บอกว่าลำดับนี้คืออะไร</>}
        snippet="lesson"
        lines={[[32, 38]]}
        highlight={[[34, 35]]}
      />
      <Code
        id="72-016"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 2: คำถามบรรทัดแรก การ์ดตามด้วย id</>}
        body={<>ใบเดียวรวมทุกอย่าง: บรรทัด <C>คำถาม:</C> แล้วการ์ดทุกใบในรูป <C>[id] ข้อความ</C></>}
        snippet="lesson"
        lines={[[43, 49]]}
        highlight={[[46, 46], [48, 48]]}
      />
      <Code
        id="72-017"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 3: เปิดการ์ดด้วย id ที่ได้มา</>}
        body={<><C>ranking.map((id) =&gt; candidates.find(…))</C> เปลี่ยนเลขกลับเป็นการ์ด เรียงตามลำดับที่ reranker ให้</>}
        snippet="lesson"
        lines={[[53, 56]]}
        highlight={[[55, 55]]}
      />
      <Error
        id="72-018"
        section={CALL}
        phase="watchout"
        title={<>เลขลำดับในข้อความ ไม่ใช่ id</>}
        symptom={<>ได้ 3 แถว ไม่มี error</>}
        cause={<>ใส่ <C>1) 2) 3)</C> ตามลำดับในข้อความ แต่ขอ id — เลขนั้นชี้ไปการ์ดอื่น</>}
        fix={<>ใส่ <C>[id]</C> จริงทุกใบ</>}
        visual={<Slip step="in" wrong />}
      />
      <Output
        id="72-019"
        section={CALL}
        phase="watchout"
        title={<>ผลจริงเมื่อเลขในข้อความไม่ใช่ id</>}
        body={<>reranker ตอบ <C>[3,1,4,2,5]</C> แต่ในหน้าต่างมี 7,5,1,2,6 — พิมพ์ได้ 3 แถว ขาด 2 ใบ ไม่มี error</>}
        notice={<>{EXPT}</>}
        snippet="probeC"
      />

      {/* ---------------- Topic 3: use the order ---------------- */}
      <Topic
        id="72-020"
        section={USE}
        topic="use"
        title={<>ใช้ลำดับใหม่: ตัด 2 ใบแรก</>}
        body={<>ลำดับใหม่ยังไม่ใช่คำตอบ ต้องเลือกใบแรก ๆ ไปแนบคำถาม</>}
        visual={<TwoPass step="cut" />}
      />
      <Explain
        id="72-021"
        section={USE}
        phase="know"
        title={<>ตัดแล้วแนบเป็น context ให้ครัวตอบ</>}
        body={<>เอา 2 ใบแรกหลัง rerank ส่งเข้า <C>buildRagPrompt</C> (Part 59) เป็น context ที่ครัวใช้ตอบ</>}
        visual={<TwoPass step="cut" />}
      />
      <Explain
        id="72-022"
        section={USE}
        phase="know"
        title={<>1 เที่ยว = 1 ครั้งเรียกโมเดล</>}
        body={<>การ์ดทั้ง 5 ใบไปในใบเดียว จึงจ่ายครั้งเดียว · วัดได้ 10,576 ms ต่อการเรียก และจ่ายทุกคำถาม</>}
        visual={<Slip step="in" />}
      />
      <Code
        id="72-023"
        section={USE}
        phase="parts"
        title={<>โค้ดที่ตัด 2 ใบแรก</>}
        body={<><C>answer</C> รับลิสต์แล้วตัดใน <C>slice(0, 2)</C> · โค้ดทดลองส่ง <C>reranked</C> เข้าไปแทน <C>candidates</C></>}
        snippet="probeA"
        lines={[[50, 54]]}
        highlight={[[52, 52]]}
      />
      <Output
        id="72-024"
        section={USE}
        phase="example"
        title={<>ผลจริง: การ์ด 1 ขึ้นที่ 1</>}
        body={<>ก่อน rerank <C>[7]</C> นำ · หลัง rerank <C>[1]</C> นำ และ <C>[7]</C> ตามมา</>}
        notice={<>{EXPT} · ตัดบรรทัดที่เหลือ (…)</>}
        snippet="probeAOrder"
      />
      <Output
        id="72-025"
        section={USE}
        phase="example"
        title={<>ผลจริง: คำตอบเปลี่ยนตาม</>}
        body={<>context ชุดเก่า 2 ใบ: ตอบ 15 วัน · ชุดใหม่: ตอบ 10 วัน และ 15 วันเมื่อครบปี</>}
        notice={<>{EXPT} · ตัดบางบรรทัด (…)</>}
        snippet="probeAAnswer"
      />
      <Error
        id="72-026"
        section={USE}
        phase="watchout"
        title={<>เอา score เดิมมา sort ทับ</>}
        symptom={<>อันดับกลับไปเหมือนก่อน rerank</>}
        cause={<>เรียงด้วยคะแนน keyword อีกครั้ง ทั้งที่ reranker ให้มาแค่อันดับ</>}
        fix={<>ใช้ <C>ranking</C> ตามที่ได้มา ไม่ต้อง sort ซ้ำ</>}
        visual={<TwoPass step="undo" />}
      />
      <Output
        id="72-027"
        section={USE}
        phase="watchout"
        title={<>ผลจริงเมื่อ sort ด้วยคะแนนเดิม</>}
        body={<>rerank ให้ <C>[1]</C> <C>[7]</C> แต่ sort ด้วย 0.526/0.421 ก็กลับเป็น <C>[7]</C> <C>[5]</C> เหมือนเดิม</>}
        notice={<>{EXPT} · ตัดบางบรรทัด (…)</>}
        snippet="probeD"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="72-028"
        section="Closing"
        title={<>llm จัดอันดับ กับ rerank model</>}
        left={<><B>llm</B>: ได้ลำดับ ไม่มีคะแนน</>}
        right={<><B>rerank model</B> (ฝึกมาเพื่อจัดอันดับ): ได้ id + คะแนน</>}
        takeaway={<>บทนี้ใช้ llm; งานจริงมักใช้ตัวขวา</>}
      />
      <Explain
        id="72-029"
        section="Closing"
        title={<>คะแนนใช้จัดอันดับ ไม่ใช่เกณฑ์ตัด</>}
        body={<>คะแนนของ rerank model ผูกกับคำถามข้อนั้น — 0.9 ของข้อหนึ่งไม่เท่ากับอีกข้อ จะตั้งเกณฑ์ต้องวัดเอง</>}
        visual={<ScoreGate />}
      />
      <Summary
        id="72-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>rerank การ์ดด้วย <C>ranking</C></>,
          <>เปิดการ์ดด้วย id</>,
          <>ตัด 2 ใบแรกหลัง rerank</>,
          <>หน้าต่าง k ต้องกว้างพอ</>,
          <>ต่อไป Part 73: เขียนคำถามใหม่ก่อนค้น</>,
        ]}
      />
      <Sources
        id="72-031"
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
