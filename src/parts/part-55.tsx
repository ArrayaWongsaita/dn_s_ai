import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { CardSize, CuttingDesk, Handbook, NaiveCut, Seam, SizeCap } from '../visuals/part-55';
import { listings, meta, outputs, topics } from './part-55.data';

const WHY = 'ทำไมต้องแบ่งเอกสาร';
const SIZE = 'ขนาดและ overlap ของ chunk';
const CODE = 'chunkText: ตัดในโค้ด';
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part55() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="55-001"
        section="Opening"
        title={<>แบ่งเอกสารยาวเป็นชิ้น</>}
        body={<>จบ Part นี้ คุณแบ่งคู่มือยาวเป็นชิ้นที่ค้นเจอเรื่องที่ต้องการ และบอกได้ว่าคำตอบมาจากไฟล์ไหน</>}
      />
      <Focus
        id="55-002"
        section="Opening"
        title={<>คำถามเดียว ต้องการหนึ่งย่อหน้า</>}
        body={<>คู่มือหกบรรทัดมีห้าเรื่อง ถามเรื่องเบิกค่าเดินทาง เราอยากได้บรรทัดที่ตอบ — แต่ตอนนี้ทั้งเล่มถูก embed เป็น vector เดียว</>}
        visual={<Handbook step="question" />}
      />

      {/* ---------------- Topic 1: why ---------------- */}
      <Topic id="55-003" section={WHY} topic="why" title={<>ทำไมต้องแบ่งเอกสาร</>} body={<>หนึ่ง vector จำได้แค่ภาพรวมของทั้งเล่ม</>} visual={<Handbook step="whole" />} />
      <Explain
        id="55-004"
        section={WHY}
        phase="know"
        title={<>หนึ่ง vector เฉลี่ยทุกเรื่อง</>}
        body={<>embed ทั้งเล่มได้ vector เดียวที่เป็นค่าเฉลี่ยของห้าเรื่อง คำถามเฉพาะเรื่องจึงไม่ชี้ไปที่ย่อหน้าที่ตอบ — cosine เพียง 0.805</>}
        visual={<Handbook step="whole" highlight="average" />}
      />
      <Explain
        id="55-005"
        section={WHY}
        phase="know"
        title={<>ตัดเป็นการ์ดใบละเรื่อง</>}
        body={<>แต่ละใบคือ <B>chunk</B> มี vector ของตัวเอง คำถามเดิมใกล้ใบเดินทางถึง 0.893 และยกข้อความใบนั้นไปตอบได้</>}
        visual={<Handbook step="cut" highlight="match" />}
      />
      <Output
        id="55-006"
        section={WHY}
        phase="example"
        title={<>ถามจริง: 0.805 กับ 0.893</>}
        body={<>ทั้งเล่ม 376 ตัวอักษรได้ 1 vector; ตัดเป็น 5 chunk แล้วใบที่ตรงได้ 0.893 — ใกล้ที่สุดคือ [5]</>}
        snippet="wholeVsChunks"
        notice={EXPERIMENT}
      />
      <Code
        id="55-007"
        section={WHY}
        phase="example"
        title={<>เอกสารที่เราจะตัด</>}
        body={<>คู่มือ 6 บรรทัด: 1 หัวข้อ + 5 นโยบาย อย่างละหนึ่งบรรทัด</>}
        snippet="lesson"
        lines={[[15, 22]]}
      />
      <Example
        id="55-008"
        section={WHY}
        phase="example"
        title={<>เรียกครั้งเดียว ได้ 5 chunk</>}
        body={<>ส่งคู่มือทั้งหน้าและชื่อไฟล์เข้า <C>chunkText</C> ครั้งเดียว — ได้ 5 ใบ</>}
        snippet="lesson"
        lines={[[24, 26]]}
      />

      {/* ---------------- Topic 2: size and overlap ---------------- */}
      <Topic
        id="55-009"
        section={SIZE}
        topic="size"
        title={<>ขนาดและ overlap ของ chunk</>}
        body={<>ใบใหญ่ไปก็เบลอ ใบเล็กไปก็ไม่มีบริบท — overlap คือการทับกันที่รอยต่อ</>}
        visual={<CardSize state="three" />}
      />
      <Explain
        id="55-010"
        section={SIZE}
        phase="know"
        title={<>ใหญ่ไป: หลายเรื่องในใบเดียว</>}
        body={<>ใบเดียวยาว ๆ รวมหลายหัวข้อ vector จึงเป็นค่าเฉลี่ยที่เบลอ และกิน token ต่อการค้นมากเกินจำเป็น</>}
        visual={<CardSize state="big" />}
      />
      <Explain
        id="55-011"
        section={SIZE}
        phase="know"
        title={<>เล็กไป: ครึ่งประโยคไม่มีบริบท</>}
        body={<>ใบสั้นจับคู่กับคำถามได้แม่นแต่ไม่มีข้อความรอบข้างให้ตอบ; หัวข้อกับตัวเลขอยู่คนละใบ ใบที่มีตัวเลขก็ไม่รู้ว่าพูดเรื่องอะไร</>}
        visual={<CardSize state="small" />}
      />
      <Code
        id="55-012"
        section={SIZE}
        phase="parts"
        title={<>ขนาด: size = 140 ตัวอักษร</>}
        body={<>size เป็นตัวเลือกสุดท้าย ค่าเริ่มต้น 140 ตัวอักษร — ประมาณ 2 บรรทัดของคู่มือ; นับเป็นตัวอักษร ไม่ใช่ token</>}
        snippet="service"
        lines={[[14, 14]]}
      />
      <Explain
        id="55-013"
        section={SIZE}
        phase="parts"
        title={<>overlap: คัดลอกบรรทัดสุดท้ายไปใบใหม่</>}
        body={<>ใบใหม่เริ่มด้วยบรรทัดสุดท้ายของใบก่อน เรื่องที่คร่อมรอยตัดจึงไม่หาย; ใบละประมาณ 2 บรรทัด จึงซ้ำเกือบครึ่งใบ</>}
        visual={<Seam state="with" />}
      />
      <Output
        id="55-014"
        section={SIZE}
        phase="example"
        title={<>ผลจริง: 0.900 กับ 0.859</>}
        body={<>ถามลาพักร้อน: ใบที่มีคำว่า ลาพักร้อน ได้ 0.900; ใบที่ไม่มีได้ 0.859 — overlap ทำให้คำติดไปกับตัวเลข</>}
        snippet="overlapScores"
        notice={EXPERIMENT}
      />
      <Output
        id="55-015"
        section={SIZE}
        phase="example"
        title={<>ผลจริง: 5 ใบยาว 98 ถึง 146</>}
        body={<>สองใบเกิน 140 เล็กน้อย; เอกสารที่ไม่มีบรรทัดใหม่กลายเป็น 1 ใบ 376 ตัวอักษร</>}
        snippet="lengths"
        notice={EXPERIMENT}
      />
      <Error
        id="55-016"
        section={SIZE}
        phase="watchout"
        title={<>ไม่มี overlap: ตัวเลขขาดหัวข้อ</>}
        symptom={<>ใบที่ตอบมีแต่ “พนักงานใหม่มีสิทธิ 10 วัน”</>}
        cause={<>หัวข้ออยู่ใบก่อน ตัวเลขอยู่ใบถัดไป</>}
        fix={<>คัดลอกบรรทัดสุดท้ายไปใบใหม่</>}
        visual={<Seam state="without" />}
      />
      <Error
        id="55-017"
        section={SIZE}
        phase="watchout"
        title={<>size 140 ไม่ใช่เพดาน</>}
        symptom={<>ใบ 2 ยาว 146, ใบ 3 ยาว 141</>}
        cause={<>เปิดใบใหม่ด้วย overlap แล้วไม่วัดซ้ำ</>}
        fix={<>ใช้ 140 เป็นเป้า ตรวจความยาวใบจริง</>}
        visual={<SizeCap />}
      />

      {/* ---------------- Topic 3: the code ---------------- */}
      <Topic
        id="55-018"
        section={CODE}
        topic="code"
        title={<>chunkText: ตัดในโค้ด</>}
        body={<>ตัดตามบรรทัด เติมทีละบรรทัดจนครบ แล้วทับรอยต่อ</>}
        visual={<CuttingDesk step="page" />}
      />
      <Code
        id="55-019"
        section={CODE}
        phase="know"
        title={<>chunkText รับอะไร คืนอะไร</>}
        body={<>รับข้อความทั้งเอกสาร ชื่อไฟล์ และ size; คืน array ของ <C>TextChunk</C> — การ์ดทีละใบ</>}
        snippet="service"
        lines={[[11, 15]]}
      />
      <Explain
        id="55-020"
        section={CODE}
        phase="know"
        title={<>ตัดตามบรรทัด ไม่ตัดกลางคำ</>}
        body={<><C>{'split("\\n")'}</C> แยกข้อความเป็นบรรทัด แล้ว trim และทิ้งบรรทัดว่าง — กรรไกรอยู่ระหว่างบรรทัด ไม่ผ่ากลางคำ</>}
        visual={<CuttingDesk step="split" />}
      />
      <Explain
        id="55-021"
        section={CODE}
        phase="know"
        title={<>buffer: ใบที่กำลังเขียน</>}
        body={<>โค้ดไม่ได้ตัดทีละใบในครั้งเดียว: มันเปิด <B>buffer</B> หนึ่งใบ แล้วเติมบรรทัดลงไปจนกว่าจะเต็ม</>}
        visual={<CuttingDesk step="buffer" />}
      />
      <Code
        id="55-022"
        section={CODE}
        phase="parts"
        title={<>ชิ้นที่ 1: split แล้ว trim</>}
        body={<>แยกข้อความเป็นบรรทัด ตัดช่องว่างหัวท้าย และทิ้งบรรทัดว่าง — คู่มือนี้เหลือ 6 บรรทัด</>}
        snippet="service"
        lines={[[16, 19]]}
      />
      <Code
        id="55-023"
        section={CODE}
        phase="parts"
        title={<>ชิ้นที่ 2: เกิน size แล้วปิดใบ</>}
        body={<>วัด <C>candidate</C> ก่อนเติม: ถ้าเกิน size และ buffer ไม่ว่าง ปิดใบเดิม แล้วเริ่มใบใหม่ด้วยบรรทัดสุดท้าย + บรรทัดนี้</>}
        snippet="service"
        lines={[[24, 29]]}
        highlight={[[29, 29]]}
      />
      <Code
        id="55-024"
        section={CODE}
        phase="parts"
        title={<>ชิ้นที่ 3: เศษ buffer ปิดเป็นใบสุดท้าย</>}
        body={<>จบ loop แล้ว buffer อาจยังมีบรรทัดค้าง — push เป็นใบสุดท้าย ไม่งั้นใบสุดท้ายหาย</>}
        snippet="service"
        lines={[[30, 35]]}
        highlight={[[35, 35]]}
      />
      <Example
        id="55-025"
        section={CODE}
        phase="parts"
        title={<>ทุกใบได้ id, text, source</>}
        body={<>map ปิดท้าย: <C>id</C> ไว้ชี้ใบ, <C>text</C> ไว้ตอบ, <C>source</C> ไว้บอกไฟล์ — เก็บแค่ text อ้างอิงกลับไม่ได้</>}
        snippet="tag"
        lines={[[37, 41]]}
        notice={EXPERIMENT}
      />
      <Output
        id="55-026"
        section={CODE}
        phase="example"
        title={<>ผลจริง: 5 ใบ และบรรทัดที่ซ้ำ</>}
        body={<>ใบ 1 จบด้วยบรรทัดลาพักร้อน ใบ 2 เริ่มด้วยบรรทัดเดิมแล้วต่อด้วยลาป่วย — overlap ทำงาน</>}
        snippet="lessonChunks"
        notice={<>ผลรันจริงของ lesson — ตัดการ์ด 3–5 (…)</>}
      />
      <Error
        id="55-027"
        section={CODE}
        phase="watchout"
        title={<>ตัดด้วยตัวอักษรล้วน: ครึ่งคำ</>}
        symptom={<>ใบ 1 จบ “และแ” ใบ 2 เริ่ม “นบใบรับรอง…”</>}
        cause={<>slice ตามตัวอักษรไม่รู้จักบรรทัด</>}
        fix={<>ตัดตามบรรทัด</>}
        visual={<NaiveCut />}
      />
      <Output
        id="55-028"
        section={CODE}
        phase="watchout"
        title={<>ผลจริง: คำ “แนบ” ถูกผ่าครึ่ง</>}
        body={<>ตัดทุก 140 ตัวอักษร: รอยต่อ 1→2 คือ “และแ” + “นบใบรับรอง…”</>}
        snippet="naiveSlice"
        notice={EXPERIMENT}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="55-029"
        section="Closing"
        title={<>ใหญ่ไปหรือเล็กไป</>}
        left={<><B>ใหญ่</B>: หลายเรื่องในใบเดียว vector เบลอ</>}
        right={<><B>เล็ก</B>: ครึ่งประโยค ไม่มีบริบท</>}
        takeaway={<>เริ่มที่ 140 ตัวอักษร + overlap 1 บรรทัด แล้ววัดผล</>}
      />
      <Compare
        id="55-030"
        section="Closing"
        title={<>คนตัดกับโค้ดตัด</>}
        left={<><B>คน</B>: แบ่งตามหัวข้อด้วยตา</>}
        right={<><B>โค้ด</B>: แบ่งตามบรรทัดและ 140 ตัวอักษร</>}
        takeaway={<>โค้ดไม่รู้จักหัวข้อ — เปิดใบที่ได้ตรวจเสมอ</>}
      />
      <Summary
        id="55-031"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แบ่งเอกสารยาวเป็น chunk ก่อน embed</>,
          <>size 140 เป็นเป้า ไม่ใช่เพดาน</>,
          <>overlap 1 บรรทัดที่รอยต่อ</>,
          <>เก็บ <C>id</C> + <C>source</C> ทุกใบ</>,
          <>ต่อไป Part 56: sqlite-vec</>,
        ]}
      />
      <Sources
        id="55-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/python/langchain/chunking">LangChain docs: Chunk documents for retrieval — chunk size, overlap, metadata (docs.langchain.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: /embeddings — input limit, dimensions (github.com/openai/openai-openapi)</A>,
          <A href="https://docs.mistral.ai/inference/embeddings/text-embeddings">Mistral docs: Text Embeddings — mistral-embed, 1024 มิติ (docs.mistral.ai)</A>,
        ]}
      />
    </Deck>
  );
}
