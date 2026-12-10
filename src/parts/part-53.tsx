import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { EmbedDesk, FlavourMap, MenuSearch, SameLength, VectorCard, VectorShelf } from '../visuals/part-53';
import { listings, meta, outputs, topics } from './part-53.data';

const CONCEPT = 'embedding: ข้อความกลายเป็นพิกัด';
const API = 'เรียก embedding จาก API';
const REUSE = 'embed ครั้งเดียว เก็บไว้ใช้ซ้ำ';
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบรรทัดอื่น (…)</>;

export default function Part53() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="53-001"
        section="Opening"
        title={<>Embedding: ข้อความเป็นตัวเลข</>}
        body={<>จบ Part นี้ คุณเรียก embedding ของข้อความได้ และบอกได้ว่าผลลัพธ์เอาไปทำอะไรต่อ</>}
      />
      <Explain
        id="53-002"
        section="Opening"
        title={<>ค้นด้วยคำตรงตัว พลาดเมื่อใช้คำต่าง</>}
        body={<>ลองค้นเมนูด้วย <C>includes("พิซซ่า")</C> ลูกค้าถามว่า “ของกินแป้งกับชีส” ก็ไม่เจอ ทั้งที่หมายถึงจานเดียวกัน</>}
        visual={<MenuSearch />}
      />
      <Explain
        id="53-003"
        section="Opening"
        title={<>embedding: ความหมายกลายเป็นพิกัด</>}
        body={<>embedding คือการแทนข้อความด้วยพิกัดหนึ่งชุด เรียกว่า <B>vector</B> — โมเดลวางข้อความที่ความหมายใกล้กันไว้ใกล้กัน คำต่างจึงค้นเจอ</>}
        visual={<FlavourMap step="idea" />}
      />
      <Objectives
        id="53-004"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>เรียก <C>embed()</C> แล้วอ่าน vector ของข้อความ</>,
          <>บอกได้ว่า 1,024 ตัวคืออะไร และไม่ขึ้นกับความยาว</>,
          <>อ่าน <C>data[].embedding</C> และเก็บไว้ใช้ซ้ำ</>,
        ]}
      />

      {/* ---------------- Topic 1: concept ---------------- */}
      <Topic id="53-005" section={CONCEPT} topic="concept" title={<>embedding: ข้อความกลายเป็นพิกัด</>} body={<>หนึ่งข้อความ = หนึ่งจุดบนแผนที่รสชาติ</>} visual={<FlavourMap step="idea" />} />
      <Explain
        id="53-006"
        section={CONCEPT}
        phase="know"
        title={<>ข้อความหนึ่ง ได้ vector หนึ่งชุด</>}
        body={<>โมเดลอ่านทั้งประโยคแล้วคืน <C>array</C> ของตัวเลข เรียกว่า <B>vector</B> — Part 50 ใช้ผ่าน ๆ; ที่นี่เปิดดูข้างใน</>}
        visual={<VectorCard step="whole" />}
      />
      <Code
        id="53-007"
        section={CONCEPT}
        phase="know"
        title={<>เรียก embed ครั้งเดียว</>}
        body={<><C>embed(texts)</C> รับ array ของข้อความ แล้วคืน array ของ vector — ลำดับเดียวกัน: <C>vectors[0]</C> คือของ <C>texts[0]</C></>}
        snippet="lesson"
        lines={[[13, 14]]}
      />
      <Compare
        id="53-008"
        section={CONCEPT}
        phase="parts"
        title={<>ทั้งประโยค กับ คำละคำ</>}
        left={<><B>ทั้งประโยค</B>: ได้ 1 vector ที่เก็บความหมายครบ</>}
        right={<><B>คำละคำ</B>: ได้หลาย vector แต่ไม่มีประโยค</>}
        takeaway={<>embed ที่ข้อความ ไม่ใช่ที่คำ</>}
      />
      <Explain
        id="53-009"
        section={CONCEPT}
        phase="parts"
        title={<>ยาว 1,024 ช่อง เท่ากันทุกข้อความ</>}
        body={<>จำนวนช่องนี้เรียกว่า <B>มิติ</B> ซึ่งกำหนดโดยโมเดล ไม่เกี่ยวกับความยาวข้อความ — ทุกข้อความจึงได้ 1,024 มิติเท่ากัน</>}
        visual={<SameLength />}
      />
      <Explain
        id="53-010"
        section={CONCEPT}
        phase="parts"
        title={<>หนึ่งตัวเลข คือพิกัดหนึ่งแกน</>}
        body={<>ค่า −0.0145 เดี่ยว ๆ ไม่บอกอะไร ต้องอ่านทั้ง 1,024 ตัวเป็นตำแหน่งเดียว — เหมือนพิกัด x, y ที่ต้องมีทั้งคู่</>}
        visual={<VectorCard step="coords" />}
      />
      <Explain
        id="53-011"
        section={CONCEPT}
        phase="parts"
        title={<>ใกล้ = ความหมายคล้าย</>}
        body={<>โมเดลวางข้อความที่ความหมายใกล้กันไว้ใกล้กัน — พิซซ่ากับพาสต้าอยู่ติดกัน ฝนตกอยู่ไกล วิธีวัดระยะอยู่ใน Part 54</>}
        visual={<FlavourMap step="near" />}
      />
      <Example
        id="53-012"
        section={CONCEPT}
        phase="example"
        title={<>ตัวอย่างจริง: สองข้อความจากบทเรียน</>}
        body={<>embed ครั้งเดียวส่งสองข้อความ ได้ vector คนละ 1,024 ตัว</>}
        snippet="lesson"
        lines={[[13, 17]]}
        notice={<>ผลรันจริง — ตัดผลลัพธ์ส่วนที่เหลือ (…)</>}
      />
      <Error
        id="53-013"
        section={CONCEPT}
        phase="watchout"
        title={<>ข้อความยาวขึ้น vector ยาวขึ้นไหม</>}
        symptom={<>คิดว่า vector จะยาวตามข้อความ</>}
        cause={<>สับสนความยาวข้อความกับจำนวนมิติ</>}
        fix={<>จำนวนมิติมาจากโมเดล (1,024) คงที่ทุกข้อความ</>}
      />
      <Output
        id="53-014"
        section={CONCEPT}
        phase="watchout"
        title={<>ของจริง: 15 กับ 105 ตัวอักษร ก็ยัง 1,024</>}
        body={<>ข้อความสั้นกับยาวได้ vector 1,024 เท่ากัน</>}
        snippet="lengths"
        notice={EXPERIMENT}
      />

      {/* ---------------- Topic 2: API ---------------- */}
      <Topic id="53-015" section={API} topic="api" title={<>เรียก embedding จาก API</>} body={<>ส่งอะไรไป แล้วอ่านอะไรกลับมา</>} visual={<EmbedDesk step="call" />} />
      <Explain
        id="53-016"
        section={API}
        phase="know"
        title={<>embed() ซ่อน HTTP ไว้ข้างใน</>}
        body={<>เราเรียก <C>embed()</C> ฟังก์ชันเดียว ข้างในมัน POST ข้อความไปที่ <C>/embeddings</C> พร้อมชื่อโมเดล แล้วคืนเฉพาะตัวเลข</>}
        visual={<EmbedDesk step="trace" />}
      />
      <Code
        id="53-017"
        section={API}
        phase="know"
        title={<>คำขอที่ส่งไป</>}
        body={<><C>model</C> กับ <C>input</C> อยู่ใน body ก้อนเดียว — <C>input</C> เป็น array ของข้อความ ส่งหลายข้อความได้ในคำขอเดียว</>}
        snippet="service"
        lines={[[10, 14]]}
      />
      <Explain
        id="53-018"
        section={API}
        phase="parts"
        title={<>model: โมเดล embedding</>}
        body={<>คนละตัวกับโมเดลแชต — mistral-embed ให้ 1,024 มิติ; เปลี่ยนโมเดล = เปลี่ยนแผนที่ ห้ามเอา vector ข้ามโมเดลมาเทียบกัน</>}
        visual={<EmbedDesk step="model" />}
      />
      <Explain
        id="53-019"
        section={API}
        phase="parts"
        title={<>input: array ของข้อความ</>}
        body={<>ส่งได้หลายข้อความในคำขอเดียว ได้ vector หนึ่งชุดต่อข้อความ ตามลำดับของ input — ส่ง 3 ได้ 3</>}
        visual={<EmbedDesk step="input" />}
      />
      <Explain
        id="53-020"
        section={API}
        phase="parts"
        title={<>ตัวเลขอยู่ใน .embedding</>}
        body={<>ใน <C>response.data.data[]</C> แต่ละรายการเป็น object มี index, object และ embedding — ตัวเลข 1,024 ตัวอยู่ใน <C>.embedding</C></>}
        visual={<EmbedDesk step="response" />}
      />
      <Code
        id="53-021"
        section={API}
        phase="example"
        title={<>คืนเฉพาะตัวเลข</>}
        body={<>map เปิด object ทีละรายการแล้วหยิบ <C>.embedding</C> — ได้ array ของ vector พร้อมใช้ ไม่ต้องจำชื่อ object</>}
        snippet="service"
        lines={[[16, 18]]}
      />
      <Output
        id="53-022"
        section={API}
        phase="example"
        title={<>ตัวอย่างจริง: คำตอบดิบจาก API</>}
        body={<>data เป็น array ของ object; แต่ละรายการมี embedding — usage = token ขาเข้า</>}
        snippet="raw"
        notice={EXPERIMENT}
      />
      <Error
        id="53-023"
        section={API}
        phase="watchout"
        title={<>อ่านแบบแชต: choices ไม่มี</>}
        symptom={<>choices เป็น undefined แล้วพัง</>}
        cause={<>embeddings ไม่มี choices — นั่นคือรูปของ /chat</>}
        fix={<>อ่าน data[].embedding</>}
        visual={<EmbedDesk step="wrongpath" />}
      />
      <Error
        id="53-024"
        section={API}
        phase="watchout"
        title={<>ลืมชั้น .embedding</>}
        symptom={<>vectors[0].length เป็น undefined</>}
        cause={<>data[i] เป็น object ไม่ใช่ array ตัวเลข</>}
        fix={<>map(item =&gt; item.embedding) ก่อนใช้</>}
        visual={<EmbedDesk step="missing" />}
      />
      <Output
        id="53-025"
        section={API}
        phase="watchout"
        title={<>ของจริง: ได้ object ไม่ใช่ตัวเลข</>}
        body={<>typeof เป็น object, length เป็น undefined — ตัวเลขอยู่ใน .embedding</>}
        snippet="shape"
        notice={EXPERIMENT}
      />

      {/* ---------------- Topic 3: reuse ---------------- */}
      <Topic id="53-026" section={REUSE} topic="reuse" title={<>embed ครั้งเดียว เก็บไว้ใช้ซ้ำ</>} body={<>จ่ายครั้งเดียว ใช้ได้นาน</>} visual={<VectorShelf step="shelf" />} />
      <Explain
        id="53-027"
        section={REUSE}
        phase="know"
        title={<>ทุกครั้งที่ embed = จ่าย token ขาเข้า</>}
        body={<>เอกสารเดิมที่ embed ใหม่ทุกครั้งที่ค้น คือจ่ายซ้ำทั้ง token และเวลา — ทั้งที่ vector ที่ได้แทบไม่ต่าง</>}
        visual={<VectorShelf step="cost" />}
      />
      <Explain
        id="53-028"
        section={REUSE}
        phase="parts"
        title={<>เก็บทั้งข้อความและ vector</>}
        body={<>เก็บคู่กัน: ข้อความไว้แสดงหรืออ้างอิง, vector ไว้ค้น — เก็บแต่ vector แล้วจำไม่ได้ว่ามาจากข้อความไหน</>}
        visual={<VectorShelf step="store" />}
      />
      <Explain
        id="53-029"
        section={REUSE}
        phase="parts"
        title={<>ข้อความเดิมได้ vector ใกล้เดิม</>}
        body={<>embed ซ้ำวัดได้ผลต่างสูงสุด ~0.000012 — ไม่รับประกันว่าเท่ากันเป๊ะ จึงเก็บตัวที่ได้ไว้ใช้เลย</>}
        visual={<VectorShelf step="same" />}
      />
      <Explain
        id="53-030"
        section={REUSE}
        phase="parts"
        title={<>embed ใหม่เมื่อเอกสารเปลี่ยน</>}
        body={<>เอกสารใหม่หรือถูกแก้ = embed ใหม่; เอกสารเดิมใช้ของเก่า; คำถามใหม่ทุกครั้ง = embed คำถามใหม่</>}
        visual={<VectorShelf step="when" />}
      />
      <Output
        id="53-031"
        section={REUSE}
        phase="example"
        title={<>ตัวอย่างจริง: embed ซ้ำแล้วต่างกันแค่ไหน</>}
        body={<>embed ข้อความเดิมซ้ำ ผลต่างสูงสุด ~0.000012</>}
        snippet="repeat"
        notice={EXPERIMENT}
      />
      <Error
        id="53-032"
        section={REUSE}
        phase="watchout"
        title={<>embed เอกสารเดิมทุกครั้งที่ค้น</>}
        symptom={<>ค่าใช้จ่ายและเวลาโตทุกครั้งที่ถาม</>}
        cause={<>ไม่เก็บ vector ไว้ เรียกใหม่ทั้งกอง</>}
        fix={<>embed ครั้งเดียว เก็บไว้ค้น (Part 56)</>}
        visual={<VectorShelf step="wrong" />}
      />
      <Error
        id="53-033"
        section={REUSE}
        phase="watchout"
        title={<>เอา embedding ไปใช้ผิดทาง</>}
        symptom={<>ได้ 400 สองทาง</>}
        cause={<>ใช้โมเดลแชตกับ /embeddings หรือส่ง vector เป็น content</>}
        fix={<>ใช้โมเดล embedding และเทียบด้วยโค้ด</>}
        visual={<VectorShelf step="chat" />}
      />
      <Output
        id="53-034"
        section={REUSE}
        phase="watchout"
        title={<>ของจริง: สองทางที่ถูกปฏิเสธ</>}
        body={<>โมเดลแชตกับ /embeddings และ vector ใน content ต่างได้ 400</>}
        snippet="wrongUse"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="53-035"
        section="Closing"
        title={<>ค้นด้วยคำ กับค้นด้วยความหมาย</>}
        left={<><B>คำ</B>: ตรงตัว เร็ว แต่พลาดเมื่อใช้คำต่าง</>}
        right={<><B>ความหมาย</B>: ต้อง embed ก่อน แต่เจอแม้ใช้คำต่าง</>}
        takeaway={<>เลือกตามงาน — ค้นเอกสารใช้ความหมาย</>}
      />
      <Compare
        id="53-036"
        section="Closing"
        title={<>แผนที่รสชาติ กับ vector จริง</>}
        left={<><B>ภาพวาด</B>: 2 มิติ อ่านออกด้วยตา</>}
        right={<><B>vector</B>: 1,024 มิติ อ่านตัวเดียวไม่ได้</>}
        takeaway={<>ภาพเป็นแค่ภาพย่อ — ระยะจริงต้องคำนวณ (Part 54)</>}
      />
      <Summary
        id="53-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เรียก <C>embed()</C> และอ่าน vector</>,
          <>อธิบายได้ว่า 1,024 ตัวคือพิกัด</>,
          <>อ่าน <C>data[].embedding</C></>,
          <>เก็บ vector ไว้ใช้ซ้ำ</>,
          <>ต่อไป Part 54: วัดความใกล้</>,
        ]}
      />
      <Sources
        id="53-038"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.mistral.ai/inference/embeddings/text-embeddings">Mistral docs: Text Embeddings — mistral-embed, 1024 มิติ, ระยะระหว่าง vector (docs.mistral.ai)</A>,
          <A href="https://platform.openai.com/docs/guides/embeddings">OpenAI docs: Vector embeddings — embedding คืออะไร, ระยะ, การคิดเงิน (platform.openai.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: /embeddings — request, Embedding, response (github.com/openai/openai-openapi)</A>,
        ]}
      />
    </Deck>
  );
}
