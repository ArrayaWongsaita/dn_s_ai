import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { IndexDesk, MatchDesk, OrderSlip, RagLoop } from '../visuals/part-60';
import { listings, meta, outputs, topics } from './part-60.data';

const INDEX = 'เตรียมคลัง: embed เอกสารเก็บลง vec_chunks';
const SEARCH = 'ค้นด้วยความหมาย: embed คำถาม + KNN top-k';
const ANSWER = 'ตอบจาก context: ประกอบ prompt แล้วให้โมเดลตอบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part60() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="60-001"
        section="Opening"
        title={<>RAG แบบความหมาย</>}
        body={<>จบ Part นี้ คุณประกอบ RAG ที่ค้นคู่มือด้วย embedding + sqlite-vec แล้วให้โมเดลตอบจากการ์ดที่ค้นได้จริง</>}
      />
      <Explain
        id="60-002"
        section="Opening"
        title={<>Part 59: RAG ที่ค้นด้วย keyword</>}
        body={<>ทวนลูปเดิม: คำถาม → ให้คะแนน bigram → หยิบ top-2 → แนบ context ในใบสั่ง → โมเดลตอบ; วันนี้เปลี่ยนแค่ขั้นค้น</>}
        visual={<RagLoop step="keyword" />}
      />
      <Output
        id="60-003"
        section="Opening"
        title={<>keyword กับ semantic</>}
        body={<>keyword: ทำงานบ้าน 0.42, ลาพักร้อน 0.32; semantic: ลาพักร้อน 0.5287 — ดูอันดับ</>}
        snippet="keywordCompare"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="60-004"
        section="Opening"
        title={<>วันนี้เปลี่ยนแค่ขั้นค้น</>}
        body={<>ลูปเดิม: เตรียมคลัง → ค้น → ใบสั่ง → ตอบ; เปลี่ยน “ให้คะแนน keyword” เป็น “embed คำถาม + KNN”</>}
        visual={<RagLoop step="swap" />}
      />

      {/* ---------------- Topic 1: index ---------------- */}
      <Topic
        id="60-005"
        section={INDEX}
        topic="index"
        title={<>เตรียมคลัง: embed เอกสารเก็บลง vec_chunks</>}
        body={<>ทำครั้งเดียวก่อนถาม</>}
        visual={<IndexDesk step="cards" />}
      />
      <Explain
        id="60-006"
        section={INDEX}
        phase="know"
        title={<>การ์ด 5 ใบกลายเป็น 5 แถว</>}
        body={<>แต่ละใบได้ vector 1024 ตัว + ข้อความ + ป้าย source/category; ถามกี่ครั้งก็ใช้คลังเดิม</>}
        visual={<IndexDesk step="rows" />}
      />
      <Explain
        id="60-007"
        section={INDEX}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการเตรียมคลัง</>}
        body={<>embed ทั้งชุด, เขียนทับทั้งก้อน, และป้ายบอกที่มา</>}
        visual={<Flow steps={['1 embed', '2 replaceChunks', '3 ป้าย']} />}
      />
      <Code
        id="60-008"
        section={INDEX}
        phase="parts"
        title={<>ชิ้นที่ 1: embed เหมือน Part 57</>}
        body={<><B>เหมือน Part 57</B>: <C>embed(docs)</C> ครั้งเดียวได้ vector ทุกใบ; ใหม่: <C>replaceChunks</C> ห่อ DELETE + INSERT เป็นฟังก์ชันเดียว</>}
        snippet="lesson"
        lines={[[24, 25]]}
      />
      <Code
        id="60-009"
        section={INDEX}
        phase="parts"
        title={<>ชิ้นที่ 2: replaceChunks เขียนทับทั้งก้อน</>}
        body={<><C>DELETE</C> ของเดิมทั้งหมด แล้ว <C>INSERT</C> ทุกใบใน transaction เดียว; 1 ใบ = 1 แถว rowid = id</>}
        snippet="lesson"
        lines={[[27, 36]]}
      />
      <Explain
        id="60-010"
        section={INDEX}
        phase="parts"
        title={<>ชิ้นที่ 3: ป้าย source/category</>}
        body={<>ทุกแถวติด <C>employee-handbook.md</C> / <C>hr</C>; ป้ายนี้ใช้กรองใน KNN ได้ (Part 58) แต่คำถามนี้ยังไม่กรอง</>}
        visual={<IndexDesk step="labels" />}
      />
      <Output
        id="60-011"
        section={INDEX}
        phase="example"
        title={<>ผลจริง: 5 แถว ป้ายเดียวกันหมด</>}
        body={<>เรียกครั้งเดียวกับ array 5 ใบ; ได้ 5 แถว rowid 1–5</>}
        snippet="indexRows"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบางแถว (…)</>}
      />
      <Explain
        id="60-012"
        section={INDEX}
        phase="watchout"
        title={<>ต่อไป: จุดที่ทำให้คลังเหลือใบเดียว</>}
        body={<>อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="60-013"
        section={INDEX}
        phase="watchout"
        title={<>replaceChunks ทีละใบ: เหลือใบสุดท้าย</>}
        symptom={<>เหลือ 1 แถว แล้วถามลาพักร้อนได้ “ไม่พบข้อมูล”</>}
        cause={<>ทุกครั้งล้างทั้งตาราง</>}
        fix={<>เรียกครั้งเดียวกับทั้ง array</>}
        visual={<IndexDesk step="danger" />}
      />
      <Output
        id="60-014"
        section={INDEX}
        phase="watchout"
        title={<>ผลจริง: 1 แถว แล้ว “ไม่พบข้อมูล”</>}
        body={<>เหลือเฉพาะการ์ดทำงานจากบ้าน; คำถามลาพักร้อนจึงไม่มีข้อมูลตอบ</>}
        snippet="replaceWrong"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบางบรรทัด (…)</>}
      />

      {/* ---------------- Topic 2: search ---------------- */}
      <Topic
        id="60-015"
        section={SEARCH}
        topic="search"
        title={<>ค้นด้วยความหมาย: embed คำถาม + KNN top-k</>}
        body={<>คำถามกลายเป็นจุดบนแผนที่เดียวกับการ์ด</>}
        visual={<MatchDesk step="query" />}
      />
      <Explain
        id="60-016"
        section={SEARCH}
        phase="know"
        title={<>คำถามก็ถูก embed เหมือนการ์ด</>}
        body={<>KNN = หา k ใบที่ใกล้สุด; คำถามได้ vector 1024 เท่ากัน; ระยะน้อย = ใกล้</>}
        visual={<MatchDesk step="knn" />}
      />
      <Explain
        id="60-017"
        section={SEARCH}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการค้น</>}
        body={<>embed คำถาม, SQL MATCH + k, และการอ่าน distance</>}
        visual={<Flow steps={['1 embed', '2 search', '3 distance']} />}
      />
      <Code
        id="60-018"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 1: embed คำถามเหมือน Part 57</>}
        body={<><B>เหมือน Part 57</B>: embed คำถามก่อนค้น; ใหม่: <C>searchChunks</C> รับ vector + k แล้วคืนผลให้เลย</>}
        snippet="lesson"
        lines={[[39, 40]]}
      />
      <Explain
        id="60-019"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 2: searchChunks</>}
        body={<><B>เหมือน Part 57</B>: SQL <C>MATCH ? AND k = ? ORDER BY distance</C>; ใหม่: ซ่อนใน service <C>searchChunks(db, vector, k)</C> เราไม่เขียน SQL เอง</>}
        visual={<MatchDesk step="sql" />}
      />
      <Explain
        id="60-020"
        section={SEARCH}
        phase="parts"
        title={<>ชิ้นที่ 3: distance น้อย = ใกล้</>}
        body={<>L2 จาก Part 54; top-k คือ k ระยะที่น้อยสุด; <C>0.4927</C> ใกล้กว่า <C>0.5287</C></>}
        visual={<MatchDesk step="distance" />}
      />
      <Example
        id="60-021"
        section={SEARCH}
        phase="example"
        title={<>ค้นจริง: top-2</>}
        body={<>สองใบแรกที่ใกล้คำถามที่สุด</>}
        snippet="searchCode"
        lines={[[39, 45]]}
        notice={<>ผลรันจริงของ lesson</>}
      />
      <Explain
        id="60-022"
        section={SEARCH}
        phase="example"
        title={<>ใบที่ 2 ไม่ได้ตอบคำถาม</>}
        body={<>top-2 = ลาพักร้อน 0.4927 + ลาป่วย 0.5287; k=2 ไม่ได้แปลว่าทั้งสองใบตอบ — โมเดลต้องเลือกใบ</>}
        visual={<MatchDesk step="noise" />}
      />
      <Error
        id="60-023"
        section={SEARCH}
        phase="watchout"
        title={<>distance กลับทาง: ได้ใบไกลสุด</>}
        symptom={<>ได้ 0.5794 WFH กับ 0.6622 ประกัน → AI “ไม่พบข้อมูล”</>}
        cause={<>แบบ Part 54: เรียง L2 จากมากไปน้อยได้ตัวไกลสุด</>}
        fix={<>เรียงน้อยไปมาก เอา k ใบแรก</>}
        visual={<MatchDesk step="wrong" />}
      />
      <Output
        id="60-024"
        section={SEARCH}
        phase="watchout"
        title={<>ผลจริง: AI ตอบ “ไม่พบข้อมูล”</>}
        body={<>หยิบการ์ดที่อยู่ไกลที่สุด 2 ใบ แล้วถามลาพักร้อน</>}
        snippet="farthestWrong"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบางบรรทัด (…)</>}
      />

      {/* ---------------- Topic 3: answer ---------------- */}
      <Topic
        id="60-025"
        section={ANSWER}
        topic="answer"
        title={<>ตอบจาก context: ประกอบ prompt แล้วให้โมเดลตอบ</>}
        body={<>การ์ดที่ค้นได้ → แนบการ์ดในใบสั่ง → คำตอบ</>}
        visual={<OrderSlip step="cards" />}
      />
      <Explain
        id="60-026"
        section={ANSWER}
        phase="know"
        title={<>การ์ด 2 ใบกลายเป็น context 2 บรรทัด</>}
        body={<>ใส่เลข <C>[1]</C>, <C>[2]</C> ไว้หน้าข้อความ แล้ว join ด้วยบรรทัดใหม่; โมเดลเห็นการ์ดตามเลข</>}
        visual={<OrderSlip step="context" />}
      />
      <Explain
        id="60-027"
        section={ANSWER}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการตอบ</>}
        body={<>context, buildRagPrompt, และ llm.invoke</>}
        visual={<Flow steps={['1 context', '2 prompt', '3 invoke']} />}
      />
      <Code
        id="60-028"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 1: ประกอบ context</>}
        body={<>map แต่ละใบเป็น <C>[n] ข้อความ</C> แล้ว join ด้วยบรรทัดใหม่</>}
        snippet="lesson"
        lines={[[48, 50]]}
      />
      <Explain
        id="60-029"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 2: buildRagPrompt</>}
        body={<><B>เหมือน Part 59</B>: ใช้ <C>buildRagPrompt</C> เดิม; 3 ส่วน: คำสั่งใช้ข้อมูลนี้เท่านั้น, context, คำถาม</>}
        visual={<OrderSlip step="guard" />}
      />
      <Code
        id="60-030"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 3: invoke + answer.text</>}
        body={<>ส่ง <C>HumanMessage</C> เข้า llm แล้วอ่าน <C>answer.text</C>; ปิด <C>db.close()</C></>}
        snippet="lesson"
        lines={[[52, 56], [58, 58]]}
      />
      <Example
        id="60-031"
        section={ANSWER}
        phase="example"
        title={<>ตอบจริง: 10 วัน/15 วัน</>}
        body={<>context 2 ใบพอสำหรับคำถามนี้</>}
        snippet="answerCode"
        lines={[[48, 56]]}
        notice={<>ผลรันจริงของ lesson — แสดงเฉพาะบรรทัด AI (…)</>}
      />
      <Explain
        id="60-032"
        section={ANSWER}
        phase="watchout"
        title={<>ต่อไป: จุดที่ทำให้โมเดลตอบเอง</>}
        body={<>อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="60-033"
        section={ANSWER}
        phase="watchout"
        title={<>ค้นไม่เจอ: context ว่าง</>}
        symptom={<>ไม่มีกฎ ครัวตอบ 6 วันจากความรู้ทั่วไป (แบบ Part 59)</>}
        cause={<>ไม่มีข้อความให้ยึด และไม่มีกฎ</>}
        fix={<><C>buildRagPrompt</C> ของ Part 59 (มีกฎ "ไม่พบให้บอก")</>}
        visual={<OrderSlip step="noguard" danger />}
      />
      <Output
        id="60-034"
        section={ANSWER}
        phase="watchout"
        title={<>ผลจริง: context ว่าง + คำสั่ง → “ไม่พบข้อมูล”</>}
        body={<>นี่คือพฤติกรรมที่ถูกเมื่อค้นไม่เจอ</>}
        snippet="emptyContext"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="60-035"
        section="Closing"
        title={<>keyword กับ semantic</>}
        left={<><B>keyword</B>: จับตัวอักษร เร็ว ไม่ต้อง embed</>}
        right={<><B>semantic</B>: จับความหมาย ต้องมี vector</>}
        takeaway={<>ใช้ semantic เมื่อคำต่างกัน; Part 61 ผสมทั้งสอง</>}
      />
      <Explain
        id="60-036"
        section="Closing"
        title={<>การ์ดจริงกับแผนที่ไม่เหมือนกัน</>}
        body={<>แผนที่ 1024 มิติเป็นภาพย่อ; ใกล้ ≠ ถูกเสมอ; top-2 มีใบหลอก; ครัวอาจไม่ทำตามโน้ต — ตรวจการ์ดและคำตอบ</>}
        visual={<MatchDesk step="limit" />}
      />
      <Summary
        id="60-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>embed เอกสาร + <C>replaceChunks</C></>,
          <>embed คำถาม + <C>searchChunks</C></>,
          <>distance น้อย = ใกล้</>,
          <>context + <C>buildRagPrompt</C></>,
          <><C>answer.text</C></>,
          <>ต่อไป Part 61: hybrid</>,
        ]}
      />
      <Sources
        id="60-038"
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
