import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { CardSizes, CuttingDesk, Handbook } from '../visuals/part-55';
import { listings, meta, outputs, topics } from './part-55.data';

const WHY = 'ทำไมต้องแบ่งเอกสาร';
const SIZE = 'ขนาดและ overlap ของ chunk';
const CODE = 'chunkText: ตัดในโค้ด';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part55() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="55-001"
        section="Opening"
        title={<>แบ่งเอกสารยาวเป็นชิ้น</>}
        body={<>จบ Part นี้ คุณแบ่งคู่มือยาวเป็น chunk ที่ค้นเจอเรื่องที่ต้องการ พร้อมบอกได้ว่ามาจากไฟล์ไหน</>}
      />
      <Explain
        id="55-002"
        section="Opening"
        title={<>embed ทั้งเล่ม = กลิ่นทุกเรื่องปนกัน</>}
        body={<>Part 53: ข้อความ → vector; Part 54: cosine (ใกล้ 1 = คล้าย) — ทั้งเล่มเป็น vector เดียว จึงเฉลี่ยทุกเรื่องปนกัน</>}
        visual={<Handbook step="whole" highlight="blur" />}
      />
      <Explain
        id="55-003"
        section="Opening"
        title={<>ตัดเป็นการ์ดใบละเรื่อง แล้ว embed ทีละใบ</>}
        body={<>การ์ดแต่ละใบคือ chunk หนึ่งชิ้น มี vector ของตัวเอง; คำถามเรื่องลาพักร้อนจึงวิ่งไปหาใบที่พูดเรื่องนั้นตรง ๆ</>}
        visual={<Handbook step="cut" highlight="card" />}
      />

      {/* ---------------- Topic 1: why ---------------- */}
      <Topic id="55-004" section={WHY} topic="why" title={<>ทำไมต้องแบ่งเอกสาร</>} body={<>หนึ่งเรื่องต่อหนึ่งใบ เพื่อให้ค้นเจอ</>} visual={<Handbook step="cut" />} />
      <Explain
        id="55-005"
        section={WHY}
        phase="know"
        title={<>หนึ่ง vector จำได้แค่ภาพรวม</>}
        body={<>embedding ของทั้งเล่มคือค่าเฉลี่ยของทุกหัวข้อ คำถามเฉพาะเรื่องจึงไม่ใกล้ส่วนที่ตอบเป็นพิเศษ</>}
        visual={<Handbook step="whole" highlight="blur" />}
      />
      <Example
        id="55-006"
        section={WHY}
        phase="know"
        title={<>เล่มเดียวได้ 5 ใบ</>}
        body={<>เรียก <C>chunkText</C> ครั้งเดียว ได้ 5 chunk</>}
        snippet="lesson"
        lines={[[24, 26]]}
      />
      <Output
        id="55-007"
        section={WHY}
        phase="example"
        title={<>ถามจริง: ทั้งเล่มหรือใบที่ตรง</>}
        body={<>ถามเรื่องเบิกค่าเดินทาง: cosine ทั้งเล่ม 0.805, ใบที่ตรง 0.893</>}
        snippet="wholeVsChunks"
        notice={<>{EXPERIMENT} — ตัดบรรทัดที่เหลือ (…)</>}
      />

      {/* ---------------- Topic 2: size ---------------- */}
      <Topic id="55-008" section={SIZE} topic="size" title={<>ขนาดและ overlap ของ chunk</>} body={<>ใบใหญ่ไปก็เบลอ ใบเล็กไปก็ไม่มีบริบท</>} visual={<CardSizes state="three" />} />
      <Explain
        id="55-009"
        section={SIZE}
        phase="know"
        title={<>ใหญ่ไป: หลายเรื่องในใบเดียว</>}
        body={<>ใบเดียวยาว ๆ มีหลายหัวข้อ vector จึงเป็นค่าเฉลี่ยที่เบลอ และกิน token ต่อใบที่ดึงมา</>}
        visual={<CardSizes state="big" />}
      />
      <Explain
        id="55-010"
        section={SIZE}
        phase="know"
        title={<>เล็กไป: ครึ่งประโยคไม่มีบริบท</>}
        body={<>ใบสั้นจับคู่แม่นแต่ไม่มีข้อความรอบข้างให้ตอบ; ใบหัวข้อล้วนได้คะแนนสูงแต่ไม่มีคำตอบ</>}
        visual={<CardSizes state="small" />}
      />
      <Explain
        id="55-011"
        section={SIZE}
        phase="parts"
        title={<>ต่อไป: 3 อย่างที่ทำให้ใบค้นเจอ</>}
        body={<>ขนาดที่พอดี, overlap ที่รอยต่อ, และป้ายบอกที่มา</>}
        visual={<Flow steps={['ขนาด', 'overlap', 'ป้าย']} />}
      />
      <Code
        id="55-012"
        section={SIZE}
        phase="parts"
        title={<>ชิ้นที่ 1: size = 140 ตัวอักษร</>}
        body={<>ค่าเริ่มต้นของ <C>chunkText</C> คือ 140 ตัวอักษร ประมาณ 2 บรรทัดของคู่มือนี้; size นับเป็นตัวอักษร ไม่ใช่ token</>}
        snippet="service"
        lines={[[11, 15]]}
        highlight={[[14, 14]]}
      />
      <Explain
        id="55-013"
        section={SIZE}
        phase="parts"
        title={<>ชิ้นที่ 2: overlap 1 บรรทัด</>}
        body={<>ใบใหม่เริ่มด้วยบรรทัดสุดท้ายของใบก่อน เรื่องที่คร่อมรอยตัดจึงไม่หาย; 1 บรรทัดจาก 2 คือเกือบครึ่งใบ</>}
        visual={<CardSizes state="overlap" />}
      />
      <Example
        id="55-014"
        section={SIZE}
        phase="parts"
        title={<>ชิ้นที่ 3: ป้าย id + source</>}
        body={<>เก็บ <C>{'{ id, text, source }'}</C> — รู้ที่มา; เก็บแค่ text อ้างอิงไม่ได้</>}
        snippet="tag"
        lines={[[37, 41]]}
        notice={EXPERIMENT}
      />
      <Explain
        id="55-015"
        section={SIZE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>เรื่องแรก: ตัดแล้วไม่ทำ overlap ทำให้ข้อมูลตรงรอยต่อขาด</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="55-016"
        section={SIZE}
        phase="watchout"
        title={<>ไม่มี overlap: ใบที่มีตัวเลขขาดหัวข้อ</>}
        symptom={<>ใบที่ตอบเรื่องลาพักร้อนไม่มีคำว่า "ลาพักร้อน"</>}
        cause={<>หัวข้อกับตัวเลขอยู่คนละใบ</>}
        fix={<>คัดลอกบรรทัดสุดท้ายไปใบใหม่</>}
        visual={<CardSizes state="noOverlap" />}
      />
      <Output
        id="55-017"
        section={SIZE}
        phase="watchout"
        title={<>ผลจริง: cosine 0.900 → 0.859</>}
        body={<>มี overlap 0.900 และมีคำว่า "ลาพักร้อน"; ไม่มี overlap 0.859 และไม่มีคำนั้น</>}
        snippet="overlapScores"
        notice={EXPERIMENT}
      />

      {/* ---------------- Topic 3: code ---------------- */}
      <Topic id="55-018" section={CODE} topic="code" title={<>chunkText: ตัดในโค้ด</>} body={<>ตัดตามบรรทัด เติม buffer (การ์ดที่กำลังเขียน) จนครบ แล้วทับรอยต่อ</>} visual={<CuttingDesk step="cut" />} />
      <Explain
        id="55-019"
        section={CODE}
        phase="know"
        title={<>ตัดตามบรรทัด ไม่ตัดกลางประโยค</>}
        body={<><C>{'split("\\n")'}</C> แล้ว trim และตัดบรรทัดว่าง — กรรไกรจึงอยู่ระหว่างบรรทัด ไม่ผ่ากลางคำ</>}
        visual={<CuttingDesk step="lines" />}
      />
      <Anatomy
        id="55-020"
        section={CODE}
        phase="know"
        title={<>ชิ้นส่วนของ chunkText</>}
        body={<>ชื่อ, ข้อความ, ไฟล์, size และสิ่งที่คืน</>}
        pieces={[
          { text: 'export function ' },
          { text: 'chunkText', n: 1 },
          { text: '(' },
          { text: 'text: string', n: 2 },
          { text: ', ' },
          { text: 'source: string', n: 3 },
          { text: ', ' },
          { text: 'size = 140', n: 4 },
          { text: '): TextChunk[] {', n: 5 },
        ]}
        items={[<>ชื่อฟังก์ชัน</>, <>ข้อความ</>, <>ไฟล์ต้นทาง</>, <>size</>, <>array ของ <C>{'{ id, text, source }'}</C></>]}
      />
      <Explain
        id="55-021"
        section={CODE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ chunkText</>}
        body={<>ตัดบรรทัด, เติม buffer จนเกิน size, แล้วเริ่มใบใหม่ด้วยบรรทัดสุดท้าย</>}
        visual={<Flow steps={['split', 'buffer + size', 'overlap']} />}
      />
      <Code
        id="55-022"
        section={CODE}
        phase="parts"
        title={<>ชิ้นที่ 1: split แล้ว trim</>}
        body={<>แยกข้อความเป็นบรรทัด ตัดช่องว่างหัวท้าย และทิ้งบรรทัดว่าง</>}
        snippet="service"
        lines={[[16, 19]]}
      />
      <Explain
        id="55-023"
        section={CODE}
        phase="parts"
        title={<>ชิ้นที่ 2: เติม buffer จนเกิน 140</>}
        body={<>ต่อบรรทัดเข้า buffer; ถ้าความยาวรวมจะเกิน size และ buffer มีของอยู่แล้ว ปิดใบนั้น</>}
        visual={<CuttingDesk step="buffer" />}
      />
      <Explain
        id="55-024"
        section={CODE}
        phase="parts"
        title={<>ชิ้นที่ 3: เริ่มใบใหม่ด้วยบรรทัดสุดท้าย</>}
        body={<>buffer ใหม่ = บรรทัดสุดท้ายของใบก่อน + บรรทัดนี้ — นี่คือ overlap ในโค้ด</>}
        visual={<CuttingDesk step="overlap" />}
      />
      <Output
        id="55-025"
        section={CODE}
        phase="example"
        title={<>ผลจริง: 5 ใบ ซ้ำบรรทัดละหนึ่ง</>}
        body={<>ใบ 1 กับใบ 2 มีบรรทัดลาพักร้อนเหมือนกัน; หัวข้ออยู่ใบแรกใบเดียว และมีจำนวน chunks: 5</>}
        snippet="lessonChunks"
        notice={<>ผลรันจริงของ lesson — ตัดการ์ด 3–5 (…)</>}
      />
      <Explain
        id="55-026"
        section={CODE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>สองเรื่อง: ตัดด้วยตัวอักษรล้วน และคิดว่า size เป็นเพดานแข็ง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="55-027"
        section={CODE}
        phase="watchout"
        title={<>ตัดด้วยตัวอักษรล้วน: ครึ่งคำ</>}
        symptom={<>ใบ 1 จบ "และแ" ใบ 2 เริ่ม "นบใบรับรอง…"</>}
        cause={<>slice ตามตัวอักษรไม่รู้จักบรรทัด</>}
        fix={<>ตัดตามบรรทัด</>}
        visual={<CardSizes state="naive" />}
      />
      <Output
        id="55-028"
        section={CODE}
        phase="watchout"
        title={<>ผลจริง: คำ "แนบ" ถูกผ่าครึ่ง</>}
        body={<>ตัดทุก 140 ตัวอักษรได้ 3 ใบ; รอยต่อ 1→2 คือ "และแ" + "นบใบรับรอง…"</>}
        snippet="naiveSlice"
        notice={<>{EXPERIMENT} — ตัดบรรทัดที่เหลือ (…)</>}
      />
      <Error
        id="55-029"
        section={CODE}
        phase="watchout"
        title={<>size 140 ไม่ใช่เพดานแข็ง</>}
        symptom={<>ใบ 2 ยาว 146, ใบ 3 ยาว 141</>}
        cause={<>เช็กก่อนเติมบรรทัดใหม่</>}
        fix={<>วัดความยาวหลังตัด</>}
        visual={<CuttingDesk step="long" />}
      />
      <Output
        id="55-030"
        section={CODE}
        phase="watchout"
        title={<>ผลจริง: ใบยาว 146 และ 376</>}
        body={<>ใบ 2 = 146, ใบ 3 = 141; เอกสารไม่มีบรรทัดใหม่กลายเป็น 1 ใบ 376 ตัวอักษร</>}
        snippet="lengths"
        notice={<>{EXPERIMENT} — ตัดบรรทัดที่เหลือ (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="55-031"
        section="Closing"
        title={<>ใหญ่ไปหรือเล็กไป</>}
        left={<><B>ใหญ่</B>: หลายเรื่องในใบเดียว vector เบลอ</>}
        right={<><B>เล็ก</B>: ครึ่งประโยค ไม่มีบริบท</>}
        takeaway={<>เริ่ม ~2 บรรทัด/140 ตัวอักษร + overlap 1 บรรทัด แล้ววัดผล</>}
      />
      <Explain
        id="55-032"
        section="Closing"
        title={<>การ์ดจริงกับโค้ดตัดต่างกัน</>}
        body={<>คนตัดการ์ดตามหัวข้อด้วยตา; โค้ดตัดตามบรรทัดและความยาว จึงต้องตรวจใบที่ได้ (จุดที่การเปรียบเทียบใช้ไม่ได้)</>}
        visual={<CardSizes state="compare" />}
      />
      <Summary
        id="55-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ทำไมต้องแบ่งเอกสารก่อน embed</>,
          <>อ่าน <C>chunkText</C> ออกทีละส่วน</>,
          <>size 140 เป็นเป้า ไม่ใช่เพดาน</>,
          <>เก็บ <C>id</C> + <C>source</C> ทุกใบ</>,
          <>ต่อไป Part 56: sqlite-vec</>,
        ]}
      />
      <Sources
        id="55-034"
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
