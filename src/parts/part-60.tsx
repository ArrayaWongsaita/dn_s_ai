import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { AnswerDesk, IndexDesk, RagLoop, SearchDesk } from '../visuals/part-60';
import { listings, meta, outputs, topics } from './part-60.data';

const INDEX = 'เตรียมคลัง: embed เอกสารเก็บลง vec_chunks';
const SEARCH = 'ค้นด้วยความหมาย: embed คำถาม + KNN top-k';
const ANSWER = 'ตอบจาก context: ประกอบ prompt แล้วให้โมเดลตอบ';

export default function Part60() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="60-001"
        section="Opening"
        title={<>RAG แบบความหมาย</>}
        body={<>Part 59 ค้นการ์ดด้วยคำ; Part นี้เปลี่ยนขั้นค้นเป็น embed + KNN แล้วให้โมเดลตอบจากการ์ดที่ค้นได้จริง</>}
      />
      <Explain
        id="60-002"
        section="Opening"
        title={<>ลูปเดิมจาก Part 59</>}
        body={<>สี่ขั้น: เตรียมคลัง → ค้น → แนบการ์ดในใบสั่ง → ตอบ; ขั้นค้นให้คะแนน bigram แล้วหยิบ 2 ใบที่คะแนนสูงสุด</>}
        visual={<RagLoop step="part59" />}
      />
      <Output
        id="60-003"
        section="Opening"
        title={<>keyword ให้การ์ดผิดขึ้นก่อน</>}
        body={<>ถาม “หยุดพักผ่อนได้กี่วัน”: keyword ให้ WFH 0.42 นำหน้า; semantic ให้ลาพักร้อน 0.5287 นำหน้า</>}
        snippet="keywordCompare"
        notice={<>ผลจริงจากโค้ดทดลอง</>}
      />
      <Explain
        id="60-004"
        section="Opening"
        title={<>Part นี้เปลี่ยนแค่ขั้นค้น</>}
        body={<>เตรียมคลัง การแนบการ์ด และการตอบ ยังเหมือนเดิม; ขั้นค้นเปลี่ยนจาก “ให้คะแนนคำ” เป็น “embed แล้ววัดระยะ”</>}
        visual={<RagLoop step="swap" />}
      />
      <Objectives
        id="60-005"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>เตรียมคลังเวกเตอร์ด้วย <C>replaceChunks</C></>,
          <>ค้นด้วย <C>embed</C> + KNN top-k</>,
          <>ตอบจาก context ที่ค้นได้</>,
          <>รู้ว่า top-k มีใบที่ไม่ตอบ</>,
        ]}
      />

      {/* ---------------- Topic 1: index ---------------- */}
      <Topic
        id="60-006"
        section={INDEX}
        topic="index"
        title={<>เตรียมคลัง: embed เอกสารเก็บลง vec_chunks</>}
        body={<>ทำครั้งเดียวก่อนคำถามแรก</>}
        visual={<IndexDesk step="cards" />}
      />
      <Explain
        id="60-007"
        section={INDEX}
        phase="know"
        title={<>การ์ด 5 ใบกลายเป็น 5 แถว</>}
        body={<>หนึ่งแถวเก็บ vector 1,024 ตัว ข้อความเต็ม และป้าย source/category; เตรียมครั้งเดียวแล้วถามได้ทุกคำถาม</>}
        visual={<IndexDesk step="rows" />}
      />
      <Code
        id="60-008"
        section={INDEX}
        phase="parts"
        title={<>embed ทั้งชุดครั้งเดียว</>}
        body={<><C>embed(policyTexts)</C> คืน vector 5 ใบเรียงตรงกับการ์ด; <C>openVectorDb()</C> เปิด vectors.db ที่มีตาราง vec_chunks</>}
        snippet="lesson"
        lines={[[24, 25]]}
        highlight={[[24, 24]]}
      />
      <Code
        id="60-009"
        section={INDEX}
        phase="parts"
        title={<>replaceChunks เขียนทับทั้งก้อน</>}
        body={<>ลบแถวเดิมทั้งหมดก่อน แล้วใส่ทั้ง 5 ใบใน transaction เดียว; เลข <C>id</C> ที่ส่งไปกลายเป็น <C>rowid</C> ของแถว</>}
        snippet="lesson"
        lines={[[27, 36]]}
        highlight={[[30, 30]]}
      />
      <Explain
        id="60-010"
        section={INDEX}
        phase="parts"
        title={<>ทุกแถวมีป้าย 2 อัน</>}
        body={<>source = <C>employee-handbook.md</C>, category = <C>hr</C> ทุกแถว; ป้ายนี้ใช้กรองตอนค้นได้ (Part 58) แต่โจทย์นี้ยังไม่กรอง</>}
        visual={<IndexDesk step="labels" />}
      />
      <Output
        id="60-011"
        section={INDEX}
        phase="example"
        title={<>ผลจริง: 5 แถว rowid 1–5</>}
        body={<>บรรทัดแรกบอกจำนวนแถว แล้วพิมพ์แถวแรกกับแถวสุดท้าย; แถวที่ 5 คือการ์ด WFH</>}
        snippet="indexRows"
        notice={<>ผลจริงจากโค้ดทดลอง</>}
      />
      <Error
        id="60-012"
        section={INDEX}
        phase="watchout"
        title={<>เรียกทีละใบ: คลังเหลือใบเดียว</>}
        symptom={<>เหลือ 1 แถว แล้วได้ “ไม่พบข้อมูล”</>}
        cause={<>ทุกครั้งที่เรียก มันลบทั้งตารางก่อนแล้วใส่เฉพาะใบที่ส่งไป</>}
        fix={<>เรียกครั้งเดียวพร้อม 5 ใบ</>}
        visual={<IndexDesk step="percard" />}
      />
      <Output
        id="60-013"
        section={INDEX}
        phase="watchout"
        title={<>ผลจริง: 1 แถว แล้ว “ไม่พบข้อมูล”</>}
        body={<>คลังเหลือการ์ด WFH ใบเดียว คำถามลาพักร้อนจึงไม่มีการ์ดให้ยึด</>}
        snippet="replaceWrong"
        notice={<>ผลจริงจากโค้ดทดลอง</>}
      />

      {/* ---------------- Topic 2: search ---------------- */}
      <Topic
        id="60-014"
        section={SEARCH}
        topic="search"
        title={<>ค้นด้วยความหมาย: embed คำถาม + KNN top-k</>}
        body={<>การ์ดที่อยู่ใกล้ที่สุดคือการ์ดที่พูดเรื่องเดียวกัน</>}
        visual={<SearchDesk step="query" />}
      />
      <Explain
        id="60-015"
        section={SEARCH}
        phase="know"
        title={<>KNN = หา k ใบที่อยู่ใกล้คำถามที่สุด</>}
        body={<>embed คำถามได้ vector 1,024 ตัวเท่ากับการ์ด แล้ววัด <C>distance</C> กับการ์ดทุกใบ; น้อย = ใกล้</>}
        visual={<SearchDesk step="knn" />}
      />
      <Code
        id="60-016"
        section={SEARCH}
        phase="parts"
        title={<>embed คำถาม แล้วขอ 2 ใบ</>}
        body={<><C>embed([question])</C> คืน vector ใบเดียว; <C>searchChunks(db, queryVector, 2)</C> คืน 2 การ์ดที่ใกล้ที่สุด</>}
        snippet="lesson"
        lines={[[39, 40]]}
        highlight={[[39, 39]]}
      />
      <Explain
        id="60-017"
        section={SEARCH}
        phase="parts"
        title={<>searchChunks ซ่อน SQL ไว้ให้</>}
        body={<>ข้างใน service มี SQL แบบ Part 57: จับคู่ด้วย <C>MATCH</C>, จำกัด <C>k</C>, แล้วเรียงด้วย <C>distance</C></>}
        visual={<SearchDesk step="sql" />}
      />
      <Explain
        id="60-018"
        section={SEARCH}
        phase="parts"
        title={<>distance น้อย = ใกล้ (ตรงข้ามกับคะแนน keyword)</>}
        body={<><C>0.4927</C> ใกล้กว่า <C>0.5287</C>; top-2 คือสองระยะที่น้อยที่สุด ไม่ใช่สองค่าที่มากที่สุด</>}
        visual={<SearchDesk step="distance" />}
      />
      <Example
        id="60-019"
        section={SEARCH}
        phase="example"
        title={<>ค้นจริง: 2 ใบแรกที่ใกล้ที่สุด</>}
        body={<>แต่ละรอบพิมพ์ระยะของการ์ดแต่ละใบ; 0.4927 คือการ์ดลาพักร้อน</>}
        snippet="searchCode"
        lines={[[39, 45]]}
        notice={<>ผลรันจริงของ lesson</>}
      />
      <Explain
        id="60-020"
        section={SEARCH}
        phase="example"
        title={<>k = 2 ไม่ได้แปลว่าได้ 2 คำตอบ</>}
        body={<>การ์ดใบที่ 2 คือลาป่วย 0.5287 ซึ่งไม่มีคำตอบเรื่องลาพักร้อน; โมเดลต้องเลือกใบที่ใช้ได้เอง</>}
        visual={<SearchDesk step="noise" />}
      />
      <Error
        id="60-021"
        section={SEARCH}
        phase="watchout"
        title={<>เรียง distance กลับทาง: ได้ใบไกลสุด</>}
        symptom={<>ได้ WFH 0.5794 กับประกัน 0.6622</>}
        cause={<>เรียงมากไปน้อยแล้วเอา 2 ใบแรก = ไกลสุด</>}
        fix={<>เรียงจากน้อยไปมาก</>}
        visual={<SearchDesk step="wrong" />}
      />
      <Output
        id="60-022"
        section={SEARCH}
        phase="watchout"
        title={<>ผลจริง: สองใบไกลสุด แล้ว “ไม่พบข้อมูล”</>}
        body={<>การ์ดที่ตอบได้อยู่ใกล้ที่สุด แต่ไม่ถูกหยิบ</>}
        snippet="farthestWrong"
        notice={<>ผลจริงจากโค้ดทดลอง</>}
      />

      {/* ---------------- Topic 3: answer ---------------- */}
      <Topic
        id="60-023"
        section={ANSWER}
        topic="answer"
        title={<>ตอบจาก context: ประกอบ prompt แล้วให้โมเดลตอบ</>}
        body={<>โมเดลตอบได้เท่าที่อยู่ในใบสั่ง</>}
        visual={<AnswerDesk step="hits" />}
      />
      <Explain
        id="60-024"
        section={ANSWER}
        phase="know"
        title={<>การ์ด 2 ใบกลายเป็น context 2 บรรทัด</>}
        body={<>ใส่เลข <C>[1]</C> <C>[2]</C> หน้าข้อความแต่ละใบ แล้วต่อด้วยขึ้นบรรทัดใหม่; เลขนี้ทำให้โมเดลอ้างอิงใบได้</>}
        visual={<AnswerDesk step="context" />}
      />
      <Code
        id="60-025"
        section={ANSWER}
        phase="parts"
        title={<>ประกอบ context ด้วย map + join</>}
        body={<><C>map</C> เปลี่ยนแต่ละใบเป็น <C>[n] ข้อความ</C>; <C>join(&quot;\n&quot;)</C> ต่อสองใบเป็นสตริงเดียว</>}
        snippet="lesson"
        lines={[[48, 50]]}
        highlight={[[49, 49]]}
      />
      <Explain
        id="60-026"
        section={ANSWER}
        phase="parts"
        title={<>buildRagPrompt ใส่กฎไว้ข้างบน</>}
        body={<>สามส่วน: กฎสองข้อของ Part 59, context สองบรรทัด, แล้วปิดท้ายด้วยคำถาม</>}
        visual={<AnswerDesk step="prompt" />}
      />
      <Code
        id="60-027"
        section={ANSWER}
        phase="parts"
        title={<>ส่งใบสั่งเข้าโมเดล แล้วอ่าน answer.text</>}
        body={<><C>llm.invoke</C> รับ array ของ message; คำตอบอยู่ใน <C>answer.text</C>; ปิด <C>db.close()</C> เมื่อจบ</>}
        snippet="lesson"
        lines={[[52, 56], [58, 58]]}
        highlight={[[53, 53]]}
      />
      <Example
        id="60-028"
        section={ANSWER}
        phase="example"
        title={<>ตอบจริง: 10 วัน และ 15 วัน</>}
        body={<>context สองใบพอ: ใบแรกบอก 10 วัน แล้วเพิ่มเป็น 15 วันเมื่อครบปี</>}
        snippet="answerCode"
        lines={[[48, 56]]}
        notice={<>ผลรันจริงของ lesson · แสดงเฉพาะบรรทัด AI</>}
      />
      <Error
        id="60-029"
        section={ANSWER}
        phase="watchout"
        title={<>ไม่มีกฎ = โมเดลเดาจากความรู้ตัวเอง</>}
        symptom={<>ได้ “6 วันตามกฎหมาย” ไม่ใช่ 10 วันของบริษัท</>}
        cause={<>ไม่มีข้อความให้ยึดและไม่มีกฎห้ามเดา</>}
        fix={<>ใช้ <C>buildRagPrompt</C> ที่มีกฎ “ไม่พบให้บอก”</>}
        visual={<AnswerDesk step="noguard" />}
      />
      <Output
        id="60-030"
        section={ANSWER}
        phase="watchout"
        title={<>ผลจริง: ถามเปล่า ๆ ไม่มี context</>}
        body={<>โมเดลตอบจากความรู้ตัวเอง: กฎหมายแรงงานขั้นต่ำ 6 วัน ไม่ใช่คู่มือบริษัท</>}
        snippet="noContext"
        notice={<>ผลจริงจากโค้ดทดลอง</>}
      />
      <Output
        id="60-031"
        section={ANSWER}
        phase="watchout"
        title={<>ผลจริง: context ว่าง แต่มีกฎ</>}
        body={<>ได้ “ไม่พบข้อมูล” — คำตอบที่ถูกเมื่อค้นไม่เจอ ดีกว่าเดา</>}
        snippet="emptyContext"
        notice={<>ผลจริงจากโค้ดทดลอง</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="60-032"
        section="Closing"
        title={<>keyword กับ semantic</>}
        left={<><B>keyword</B>: จับตัวอักษรที่ตรงกัน เร็ว</>}
        right={<><B>semantic</B>: จับความหมายด้วย vector</>}
        takeaway={<>คำพ้อง: ใช้ semantic · คำตรง: ใช้ keyword · Part 61 ผสมทั้งคู่</>}
      />
      <Explain
        id="60-033"
        section="Closing"
        title={<>ใกล้ ≠ ถูก</>}
        body={<>แผนที่ 2 มิติเป็นภาพย่อของ 1,024 มิติ; top-k อาจมีใบที่ไม่ตอบ; โมเดลอาจไม่ทำตามกฎ</>}
      />
      <Summary
        id="60-034"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>embed เอกสารลง <C>vec_chunks</C></>,
          <>embed คำถาม + KNN</>,
          <><C>distance</C> น้อย = ใกล้</>,
          <>context + <C>buildRagPrompt</C></>,
          <>Part 61: keyword + vector</>,
        ]}
      />
      <Sources
        id="60-035"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.mistral.ai/inference/embeddings/text-embeddings">Mistral docs: Text Embeddings — mistral-embed 1024 มิติ, batch, RAG (docs.mistral.ai)</A>,
          <A href="https://platform.openai.com/docs/guides/embeddings">OpenAI docs: Embeddings — distance วัดความเกี่ยวข้อง, question answering (platform.openai.com)</A>,
          <A href="https://platform.openai.com/docs/guides/retrieval">OpenAI docs: Retrieval — semantic search และ grounded response (platform.openai.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/retrieval">LangChain docs: Retrieval — ลูป RAG และ 2-step RAG (docs.langchain.com)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.html">sqlite-vec docs: KNN queries — MATCH + k, default L2 (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec docs: vec0 — metadata และ auxiliary columns (alexgarcia.xyz)</A>,
        ]}
      />
    </Deck>
  );
}
