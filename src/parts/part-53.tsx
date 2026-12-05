import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { EmbedDesk, MenuMap, VectorShelf } from '../visuals/part-53';
import { listings, meta, outputs, topics } from './part-53.data';

const CONCEPT = 'embedding: ข้อความกลายเป็นพิกัด';
const API = 'เรียก embedding จาก API';
const REUSE = 'embed ครั้งเดียว เก็บไว้ใช้ซ้ำ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part53() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="53-001"
        section="Opening"
        title={<>Embedding: ข้อความเป็นตัวเลข</>}
        body={<>จบ Part นี้ คุณเรียก embedding ของข้อความได้ และบอกได้ว่าผลลัพธ์ใช้ทำอะไร</>}
      />
      <Explain
        id="53-002"
        section="Opening"
        title={<>ค้นด้วยคำตรงตัว พลาดเมื่อใช้คำต่าง</>}
        body={<>วันนี้หาเมนูด้วย <C>includes("พิซซ่า")</C> ลูกค้าถามว่า “ของกินแป้งกับชีส” ก็ไม่เจอ ทั้งที่หมายถึงจานเดียวกัน</>}
        visual={<MenuMap step="keyword" />}
      />
      <Explain
        id="53-003"
        section="Opening"
        title={<>embedding: ความหมายกลายเป็นพิกัด</>}
        body={<>โมเดล embedding อ่านข้อความแล้วให้พิกัดหนึ่งชุด ความหมายใกล้กัน = พิกัดอยู่ใกล้กัน ค้นด้วยความหมายจึงเจอ</>}
        visual={<MenuMap step="map" />}
      />

      {/* ---------------- Topic 1: concept ---------------- */}
      <Topic id="53-004" section={CONCEPT} topic="concept" title={<>embedding: ข้อความกลายเป็นพิกัด</>} body={<>หนึ่งข้อความ = หนึ่งพิกัด</>} visual={<MenuMap step="map" />} />
      <Explain
        id="53-005"
        section={CONCEPT}
        phase="know"
        title={<>หนึ่งข้อความ ได้พิกัดหนึ่งชุด</>}
        body={<>ข้อความหนึ่งผ่านโมเดล ได้ <C>array</C> ของตัวเลข เรียกว่า <B>vector</B> — แต่ละตัวคือพิกัดบนแกนหนึ่ง; Part 50 ใช้ผ่าน ๆ — ที่นี่เปิดดูข้างใน</>}
        visual={<MenuMap step="point" />}
      />
      <Code
        id="53-006"
        section={CONCEPT}
        phase="know"
        title={<>เรียก embed ครั้งเดียว</>}
        body={<><C>embed()</C> คือฟังก์ชันที่ส่งข้อความไปเอา vector — ส่งสองข้อความพร้อมกัน ได้กลับมาคนละชุด</>}
        snippet="lesson"
        lines={[[13, 14]]}
      />
      <Explain
        id="53-007"
        section={CONCEPT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ embedding</>}
        body={<>หนึ่งข้อความ → หนึ่ง vector, ความยาวคงที่, ตัวเลขคือพิกัด, ใกล้ = ความหมายคล้าย</>}
        visual={<Flow steps={['ข้อความ', 'vector', 'พิกัด', 'ใกล้']} />}
      />
      <Explain
        id="53-008"
        section={CONCEPT}
        phase="parts"
        title={<>ชิ้นที่ 1: หนึ่งข้อความ หนึ่ง vector</>}
        body={<>ทั้งประโยคกลายเป็น vector เดียว ไม่ใช่คำละ vector — ประโยคยาวแค่ไหนก็ยังได้หนึ่งชุด</>}
        visual={<MenuMap step="one" />}
      />
      <Explain
        id="53-009"
        section={CONCEPT}
        phase="parts"
        title={<>ชิ้นที่ 2: ความยาวคงที่ 1024</>}
        body={<>ความยาว vector (จำนวนมิติ) กำหนดโดยโมเดล ไม่ใช่ความยาวข้อความ — mistral-embed ให้ 1024 ตัวทุกครั้ง</>}
        visual={<MenuMap step="dims" />}
      />
      <Explain
        id="53-010"
        section={CONCEPT}
        phase="parts"
        title={<>ชิ้นที่ 3: ตัวเลขแต่ละตัวคือพิกัด</>}
        body={<>ไม่ใช่คำ ไม่ใช่ความน่าจะเป็น และไม่มีความหมายเดี่ยว ๆ — ต้องอ่านทั้งชุดเป็นตำแหน่งเดียว</>}
        visual={<MenuMap step="coords" />}
      />
      <Explain
        id="53-011"
        section={CONCEPT}
        phase="parts"
        title={<>ชิ้นที่ 4: ใกล้ = ความหมายคล้าย</>}
        body={<>โมเดลวางข้อความที่ความหมายใกล้กันไว้ใกล้กัน — วัดระยะอย่างไรค่อยว่ากัน Part 54</>}
        visual={<MenuMap step="near" />}
      />
      <Example
        id="53-012"
        section={CONCEPT}
        phase="example"
        title={<>ตัวอย่างจริง: สองข้อความจากบทเรียน</>}
        body={<>embed ครั้งเดียวส่งสองข้อความ ได้ vector คนละ 1024 ตัว</>}
        snippet="lesson"
        lines={[[13, 17]]}
        notice={<>ผลรันจริง — ตัดผลลัพธ์ส่วนที่เหลือ (…)</>}
      />
      <Explain
        id="53-013"
        section={CONCEPT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>1 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="53-014"
        section={CONCEPT}
        phase="watchout"
        title={<>ข้อความยาวขึ้น vector ยาวขึ้นไหม</>}
        symptom={<>คิดว่า vector จะยาวตามข้อความ</>}
        cause={<>สับสนขนาดข้อความกับจำนวนมิติ</>}
        fix={<>จำนวนมิติมาจากโมเดล (1024) คงที่ทุกข้อความ</>}
        visual={<MenuMap step="wronglength" />}
      />
      <Output
        id="53-015"
        section={CONCEPT}
        phase="watchout"
        title={<>ของจริง: 15 กับ 105 ตัวอักษร ก็ยัง 1024</>}
        body={<>ข้อความสั้นกับยาวได้ vector 1024 เท่ากัน</>}
        snippet="lengths"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบรรทัดที่เหลือ (…)</>}
      />

      {/* ---------------- Topic 2: API ---------------- */}
      <Topic id="53-016" section={API} topic="api" title={<>เรียก embedding จาก API</>} body={<>ส่งข้อความไป /embeddings รับ vector กลับมา</>} visual={<EmbedDesk step="call" />} />
      <Explain
        id="53-017"
        section={API}
        phase="know"
        title={<>ครัวแผนที่รสชาติ: ส่งข้อความ ได้พิกัด</>}
        body={<>เรา POST ข้อความไปที่ <C>/embeddings</C> พร้อมชื่อโมเดล ได้ vector ของทุกข้อความในคำขอเดียว</>}
        visual={<EmbedDesk step="trace" />}
      />
      <Code
        id="53-018"
        section={API}
        phase="know"
        title={<>คำขอที่ส่งไป</>}
        body={<><C>embed()</C> เก็บ <C>model</C> กับ <C>input</C> ไว้ในที่เดียว — input เป็น array ของข้อความ</>}
        snippet="service"
        lines={[[10, 14]]}
      />
      <Explain
        id="53-019"
        section={API}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของคำขอ</>}
        body={<>model, input และทางอ่านคำตอบ</>}
        visual={<Flow steps={['model', 'input', 'data[].embedding']} />}
      />
      <Explain
        id="53-020"
        section={API}
        phase="parts"
        title={<>ชิ้นที่ 1: model = โมเดล embedding</>}
        body={<>คนละตัวกับโมเดลแชต — mistral-embed ให้ 1024 มิติ; เปลี่ยนโมเดล = เปลี่ยนแผนที่ อย่าเทียบข้ามโมเดล</>}
        visual={<EmbedDesk step="model" />}
      />
      <Explain
        id="53-021"
        section={API}
        phase="parts"
        title={<>ชิ้นที่ 2: input = array ของข้อความ</>}
        body={<>ส่งหลายข้อความในคำขอเดียวได้ — ได้ vector หนึ่งใบต่อข้อความ ตามลำดับ input</>}
        visual={<EmbedDesk step="batch" />}
      />
      <Explain
        id="53-022"
        section={API}
        phase="parts"
        title={<>ชิ้นที่ 3: response.data[].embedding</>}
        body={<>data เป็น array ของ object; ตัวเลขอยู่ใน <C>.embedding</C> — ลืมชั้นนี้จะได้ object ไม่ใช่ array</>}
        visual={<EmbedDesk step="response" />}
      />
      <Output
        id="53-023"
        section={API}
        phase="example"
        title={<>ตัวอย่างจริง: คำตอบดิบจาก /embeddings</>}
        body={<>data เป็น array ของ object; แต่ละใบมี index/object/embedding</>}
        snippet="raw"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบรรทัดอื่น (…)</>}
      />
      <Explain
        id="53-024"
        section={API}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>2 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="53-025"
        section={API}
        phase="watchout"
        title={<>อ่านแบบแชต: choices ไม่มี</>}
        symptom={<>choices เป็น undefined แล้วพัง</>}
        cause={<>embeddings ไม่มี choices</>}
        fix={<>อ่าน data[].embedding</>}
        visual={<EmbedDesk step="wrongpath" />}
      />
      <Error
        id="53-026"
        section={API}
        phase="watchout"
        title={<>ลืมชั้น .embedding</>}
        symptom={<><C>vectors[0].length</C> เป็น undefined</>}
        cause={<>data[i] เป็น object ไม่ใช่ array ตัวเลข</>}
        fix={<>map(item =&gt; item.embedding) ก่อนใช้</>}
        visual={<EmbedDesk step="missing" />}
      />
      <Output
        id="53-027"
        section={API}
        phase="watchout"
        title={<>ของจริง: ได้ object ไม่ใช่ตัวเลข</>}
        body={<>typeof เป็น object, length เป็น undefined — ตัวเลขอยู่ใน .embedding</>}
        snippet="shape"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบรรทัดอื่น (…)</>}
      />

      {/* ---------------- Topic 3: reuse ---------------- */}
      <Topic id="53-028" section={REUSE} topic="reuse" title={<>embed ครั้งเดียว เก็บไว้ใช้ซ้ำ</>} body={<>จ่ายครั้งเดียว ใช้ได้นาน</>} visual={<VectorShelf step="shelf" />} />
      <Explain
        id="53-029"
        section={REUSE}
        phase="know"
        title={<>embedding คิดเงินตามข้อความขาเข้า</>}
        body={<>ทุกครั้งที่เรียก <C>/embeddings</C> เสีย token ของ input และเวลา — เอกสารเดิมที่ embed ซ้ำทุกครั้งคือจ่ายซ้ำ</>}
        visual={<VectorShelf step="cost" />}
      />
      <Explain
        id="53-030"
        section={REUSE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการเก็บ</>}
        body={<>เก็บอะไร, ข้อความเดิมได้อะไร, เมื่อไรต้อง embed ใหม่</>}
        visual={<Flow steps={['เก็บ', 'ใช้ซ้ำ', 'embed ใหม่']} />}
      />
      <Explain
        id="53-031"
        section={REUSE}
        phase="parts"
        title={<>ชิ้นที่ 1: เก็บทั้งข้อความและ vector</>}
        body={<>เก็บคู่กัน: ข้อความไว้แสดง/อ้างอิง, vector ไว้ค้น — เก็บแต่ vector แล้วจำไม่ได้ว่ามาจากไหน</>}
        visual={<VectorShelf step="store" />}
      />
      <Explain
        id="53-032"
        section={REUSE}
        phase="parts"
        title={<>ชิ้นที่ 2: ข้อความเดิมได้ค่าใกล้เดิม</>}
        body={<>วัดจริงผลต่างของ vector ~0.000012 — ไม่รับประกันว่าเท่ากันเป๊ะ จึงเก็บตัวที่ได้ไว้ใช้เลย</>}
        visual={<VectorShelf step="same" />}
      />
      <Explain
        id="53-033"
        section={REUSE}
        phase="parts"
        title={<>ชิ้นที่ 3: embed ใหม่เมื่ออะไรเปลี่ยน</>}
        body={<>เอกสารใหม่หรือถูกแก้ = embed ใหม่; คำถามใหม่ทุกครั้ง = embed คำถามใหม่ — เอกสารเดิมใช้ของเก่า</>}
        visual={<VectorShelf step="when" />}
      />
      <Output
        id="53-034"
        section={REUSE}
        phase="example"
        title={<>ตัวอย่างจริง: embed ซ้ำแล้วต่างกันแค่ไหน</>}
        body={<>embed ข้อความเดิมซ้ำ ผลต่างของ vector ~0.000012 — เก็บไว้ใช้เลย</>}
        snippet="repeat"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบรรทัดอื่น (…)</>}
      />
      <Explain
        id="53-035"
        section={REUSE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>2 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="53-036"
        section={REUSE}
        phase="watchout"
        title={<>embed เอกสารเดิมทุกครั้งที่ค้น</>}
        symptom={<>ค่าใช้จ่ายและเวลาโตทุกครั้งที่ถาม</>}
        cause={<>ไม่เก็บ vector ไว้ เรียกใหม่ทั้งกอง</>}
        fix={<>embed ครั้งเดียว เก็บไว้ค้น (Part 56)</>}
        visual={<VectorShelf step="wrong" />}
      />
      <Error
        id="53-037"
        section={REUSE}
        phase="watchout"
        title={<>เอา embedding ไปใช้ผิดทาง</>}
        symptom={<>ได้ 400 สองทาง</>}
        cause={<>ใช้โมเดลแชตกับ /embeddings หรือส่ง vector เป็น content</>}
        fix={<>ใช้โมเดล embedding และเทียบด้วยโค้ด</>}
        visual={<VectorShelf step="chat" />}
      />
      <Output
        id="53-038"
        section={REUSE}
        phase="watchout"
        title={<>ของจริง: สองทางที่ถูกปฏิเสธ</>}
        body={<>โมเดลแชตกับ /embeddings และ vector ใน content ต่างได้ 400</>}
        snippet="wrongUse"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดบรรทัด [llmClient] (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="53-039"
        section="Closing"
        title={<>ค้นด้วยคำ กับค้นด้วยความหมาย</>}
        left={<><B>คำ</B>: ตรงตัว เร็ว แต่พลาดคำพ้อง</>}
        right={<><B>ความหมาย</B>: ต้อง embed ก่อน แต่เจอแม้ใช้คำต่าง</>}
        takeaway={<>เลือกตามงาน — ค้นเอกสารใช้ความหมาย</>}
        visual={<MenuMap step="map" />}
      />
      <Compare
        id="53-040"
        section="Closing"
        title={<>แผนที่รสชาติ กับ vector จริง</>}
        left={<><B>ภาพวาด</B>: 2 มิติ อ่านออกด้วยตา</>}
        right={<><B>vector</B>: 1024 มิติ อ่านตัวเดียวไม่ได้</>}
        takeaway={<>ภาพเป็นแค่ภาพย่อ — ระยะจริงต้องคำนวณ (Part 54)</>}
        visual={<MenuMap step="coords" />}
      />
      <Summary
        id="53-041"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เรียก <C>embed()</C> และอ่าน vector</>,
          <>อธิบายได้ว่า 1024 ตัวคือพิกัด</>,
          <>อ่าน <C>response.data[].embedding</C></>,
          <>เก็บ vector ไว้ใช้ซ้ำ</>,
          <>ต่อไป Part 54: วัดความใกล้</>,
        ]}
      />
      <Sources
        id="53-042"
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
