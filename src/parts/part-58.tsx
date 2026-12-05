import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { CardColumns, FilterDesk } from '../visuals/part-58';
import { listings, meta, outputs, topics } from './part-58.data';

const FILTER = 'กรองใน KNN query';
const COLUMNS = 'column สามแบบใน vec0';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part58() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="58-001"
        section="Opening"
        title={<>ค้นให้แคบลงด้วย metadata</>}
        body={<>จบ Part นี้ คุณใส่เงื่อนไขป้าย (metadata) ลงใน KNN query ได้ และรู้ว่า column แบบไหนกรองได้ แบบไหนแค่อ่าน</>}
      />
      <Explain
        id="58-002"
        section="Opening"
        title={<>Part 57: ค้นด้วย MATCH + k</>}
        body={<>ทวนของเดิม: 4 เอกสารใน <C>vec_chunks</C>, embed คำถาม, <C>MATCH ? AND k = 3</C> คืนใบที่ใกล้สุดพร้อม distance (L2)</>}
        visual={<FilterDesk step="search" />}
      />
      <Explain
        id="58-003"
        section="Opening"
        title={<>คำถามเดียว แต่อยากได้เฉพาะใบ hr/leave</>}
        body={<>ค้นทั้งชั้นได้ทั้ง hr และ finance; ป้ายบอกว่าใบไหนควรหยิบ — ใส่ป้ายเป็นเงื่อนไขตั้งแต่ตอนค้น</>}
        visual={<FilterDesk step="sieve" />}
      />

      {/* ---------------- Topic 1: filter ---------------- */}
      <Topic id="58-004" section={FILTER} topic="filter" title={<>กรองใน KNN query</>} body={<>KNN = หา k ใบที่ใกล้สุด; ใส่ป้ายเป็นเงื่อนไขตั้งแต่ตอนค้น</>} visual={<FilterDesk step="filter" />} />
      <Explain
        id="58-005"
        section={FILTER}
        phase="know"
        title={<>ป้าย metadata = เงื่อนไขที่กรองได้</>}
        body={<><C>source</C> กับ <C>category</C> อยู่ติดกับ vector ในตารางเดียวกัน; ป้ายไม่กรองให้เอง — ต้องใส่ใน query</>}
        visual={<FilterDesk step="filter" highlight="label" />}
      />
      <Output
        id="58-006"
        section={FILTER}
        phase="know"
        title={<>ผลจริง: กรอง category = leave</>}
        body={<><C>k = 3</C> แต่มี leave 2 ใบ จึงได้ 2 แถว; finance ไม่โผล่; distance เป็น L2 (น้อย = ใกล้ ไม่ใช่ cosine)</>}
        snippet="lesson"
      />
      <Explain
        id="58-007"
        section={FILTER}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ query กรอง</>}
        body={<>ป้ายในตาราง, เงื่อนไขใน WHERE และผลลัพธ์ k ใบ</>}
        visual={<Flow steps={['1 ป้าย', '2 WHERE', '3 ผล k']} />}
      />
      <Code
        id="58-008"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 1: ป้ายถูกเขียนตอนสร้างและตอนใส่</>}
        body={<>ประกาศ <C>source text</C>, <C>category text</C> ใน CREATE; ตอน INSERT ส่ง <C>doc.source</C>, <C>doc.category</C> ลงไปด้วย</>}
        snippet="lesson"
        lines={[[26, 31], [41, 45]]}
        highlight={[[28, 29], [44, 45]]}
      />
      <Code
        id="58-009"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 2: เงื่อนไขอยู่ใน WHERE เดียวกับ MATCH</>}
        body={<><C>WHERE</C> = เงื่อนไขของ SQL; <C>AND category = ?</C> อยู่ข้าง <C>MATCH</C> และ <C>k</C> — ตัวกรองเกิดตอนค้น ไม่ใช่หลังดึงมา</>}
        snippet="lesson"
        lines={[[54, 65]]}
        highlight={[[61, 61]]}
      />
      <Explain
        id="58-010"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 3: อ่านผลที่มีป้ายติดมาด้วย</>}
        body={<><C>SELECT</C> เลือกคอลัมน์ที่จะอ่าน: <C>text</C>, <C>source</C>, <C>category</C>, <C>distance</C> — distance น้อย = ใกล้ (L2 จาก Part 57)</>}
        visual={<FilterDesk step="result" />}
      />
      <Code
        id="58-011"
        section={FILTER}
        phase="example"
        title={<>query เต็มใน lesson</>}
        body={<>ประกอบกลับ: embed คำถาม → query มี MATCH, k, category → วนพิมพ์ผล</>}
        snippet="lesson"
        lines={[[51, 52], [59, 61], [76, 78]]}
      />
      <Explain
        id="58-012"
        section={FILTER}
        phase="watchout"
        title={<>ต่อไป: k ไม่ใช่สัญญา</>}
        body={<>1 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="58-013"
        section={FILTER}
        phase="watchout"
        title={<>k = 3 แต่ได้ 2 แถว</>}
        symptom={<>คิดว่า filter พัง เพราะได้ไม่ครบ 3</>}
        cause={<><C>category = leave</C> มีแค่ 2 ใบ; k เป็นเพดาน</>}
        fix={<>เช็กจำนวนแถวที่ตรง; ถ้าอยากได้มากกว่านี้ต้องผ่อนเงื่อนไข</>}
        visual={<FilterDesk step="ceiling" />}
      />

      {/* ---------------- Topic 2: columns ---------------- */}
      <Topic id="58-014" section={COLUMNS} topic="columns" title={<>column สามแบบใน vec0</>} body={<>ป้ายกรองได้ ข้อความแนบอ่านได้ กลุ่มใหญ่แยกช่อง</>} visual={<CardColumns />} />
      <Explain
        id="58-015"
        section={COLUMNS}
        phase="know"
        title={<>การ์ดหนึ่งใบ มีที่เก็บสามแบบ</>}
        body={<>Part 56 มี metadata กับ <C>+text</C> แล้ว; บทนี้เพิ่ม partition key — เริ่มจากป้าย metadata ที่กรองได้</>}
        visual={<CardColumns highlight="metadata" />}
      />
      <Explain
        id="58-016"
        section={COLUMNS}
        phase="parts"
        title={<>ต่อไป: 3 แบบของ column</>}
        body={<>metadata, <C>+text</C> และ partition key</>}
        visual={<Flow steps={['metadata', '+text', 'partition key']} />}
      />
      <Explain
        id="58-017"
        section={COLUMNS}
        phase="parts"
        title={<>แบบที่ 1: metadata กรองได้</>}
        body={<>Part 56 ประกาศ <C>source</C>/<C>category</C> ไว้แล้ว; ของใหม่: กรองได้แค่ <C>= != &gt; &gt;= &lt; &lt;=</C>, ไม่มี <C>LIKE</C>, สูงสุด 16 คอลัมน์</>}
        visual={<CardColumns highlight="metadata" badge="= != > >= < <=" />}
      />
      <Code
        id="58-018"
        section={COLUMNS}
        phase="parts"
        title={<>แบบที่ 2: ข้อความแนบ +text</>}
        body={<>Part 56 ประกาศ <C>+text</C> ไว้แล้ว; ข้อความแนบไม่ถูกทำดัชนี จึงใช้ใน SELECT และห้ามใน WHERE — ถ้าต้องกรองด้วยค่าเท่ากับให้ทำเป็น metadata</>}
        snippet="lesson"
        lines={[[26, 31], [57, 58]]}
        highlight={[[30, 30], [57, 57]]}
      />
      <Explain
        id="58-019"
        section={COLUMNS}
        phase="parts"
        title={<>แบบที่ 3: partition key = ช่องแยกต่อลูกค้า</>}
        body={<>ใน CREATE ใส่ <C>user_id integer partition key</C>; query ใส่ <C>user_id = ?</C> เพื่อค้นเฉพาะช่องของ user</>}
        visual={<CardColumns highlight="partition" />}
      />
      <Explain
        id="58-020"
        section={COLUMNS}
        phase="parts"
        title={<>เมื่อไรควรใช้ partition key</>}
        body={<>ควรมีเวกเตอร์หลักร้อยต่อค่า; สูงสุด 4 คอลัมน์; ถ้ากลุ่มละไม่กี่ใบ การแยกจะช้ากว่า</>}
        visual={<CardColumns highlight="partition" note="100s ต่อค่า" />}
      />
      <Output
        id="58-021"
        section={COLUMNS}
        phase="example"
        title={<>ตารางจริงมีทั้งป้ายและข้อความแนบ</>}
        body={<>ตารางเดียวเก็บ vector, ป้าย <C>source</C>/<C>category</C>, ข้อความเต็ม — <C>text</C> = <C>+text</C></>}
        snippet="schema"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="58-022"
        section={COLUMNS}
        phase="watchout"
        title={<>ต่อไป: จุดที่ทำให้ query พัง</>}
        body={<>4 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="58-023"
        section={COLUMNS}
        phase="watchout"
        title={<>เอา +text ไปกรอง: illegal constraint</>}
        symptom={<><C>WHERE text = ?</C> โยน error</>}
        cause={<>auxiliary = คอลัมน์เสริมที่ไม่มีดัชนี จึงใช้ใน WHERE ไม่ได้</>}
        fix={<>กรองด้วย metadata หรือ <C>SELECT text</C></>}
        visual={<CardColumns highlight="aux" danger />}
      />
      <Output
        id="58-024"
        section={COLUMNS}
        phase="watchout"
        title={<>error จริงจาก +text ใน WHERE</>}
        body={<>auxiliary column = คอลัมน์เสริม; error บอกตรง ๆ ว่ามันใช้ใน WHERE ไม่ได้</>}
        snippet="auxError"
        notice={EXPERIMENT}
      />
      <Error
        id="58-025"
        section={COLUMNS}
        phase="watchout"
        title={<>LIKE ใช้ไม่ได้กับ metadata</>}
        symptom={<><C>category LIKE 'lea%'</C> โยน error</>}
        cause={<>รองรับแค่ <C>= != &gt; &gt;= &lt; &lt;=</C></>}
        fix={<>ใช้ค่าเท่ากับ หรือเก็บป้ายให้ตรงตั้งแต่แรก</>}
        visual={<CardColumns highlight="metadata" danger />}
      />
      <Output
        id="58-026"
        section={COLUMNS}
        phase="watchout"
        title={<>error จริงจาก LIKE</>}
        body={<>error บอกว่าอนุญาตเฉพาะ EQUALS, NOT_EQUALS, GREATER/LESS</>}
        snippet="likeError"
        notice={<>{EXPERIMENT} — ตัดรายการ operator ที่เหลือ (…)</>}
      />
      <Error
        id="58-027"
        section={COLUMNS}
        phase="watchout"
        title={<>ไม่มีป้ายในตาราง: no such column</>}
        symptom={<><C>no such column: category</C></>}
        cause={<>เก็บ category ใน <C>+text</C> หรือลืมประกาศ</>}
        fix={<>ประกาศ metadata ตั้งแต่สร้างตาราง</>}
        visual={<CardColumns highlight="missing" />}
      />
      <Output
        id="58-028"
        section={COLUMNS}
        phase="watchout"
        title={<>ผลจริง: ไม่มีคอลัมน์ กับค่าที่ไม่มี</>}
        body={<>ไม่มีคอลัมน์ = error; ค่าที่พิมพ์ผิดไม่ error — ได้ 0 แถวเงียบ ๆ</>}
        snippet="noColumn"
        notice={EXPERIMENT}
      />
      <Error
        id="58-029"
        section={COLUMNS}
        phase="watchout"
        title={<>ไม่ใส่ user_id: เห็นคนอื่น</>}
        symptom={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · เหมือน Part 50 ลืม namespace; 5 แถวรวม user 2</>}
        cause={<>partition key ไม่กรองให้เอง</>}
        fix={<>ใส่ <C>AND user_id = ?</C></>}
        blocks={[outputs.partitionLeak]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="58-030"
        section="Closing"
        title={<>metadata / +text / partition key</>}
        left={<><B>metadata</B>: กรองใน <C>WHERE</C></>}
        right={<><B>+text</B>: อ่านใน <C>SELECT</C></>}
        takeaway={<>partition key = ช่องแยกเมื่อกลุ่มใหญ่ ต้องกรองทุกครั้ง</>}
      />
      <Explain
        id="58-031"
        section="Closing"
        title={<>ร้านจริงกับตารางของเรา</>}
        body={<>พนักงานร้านอ่านการ์ดทั้งใบและเดาคำใกล้เคียงได้; sqlite-vec เปรียบเทียบป้ายแบบตรงตัว (ไม่มี LIKE) และต้องมีป้ายตั้งแต่สร้างตาราง</>}
        visual={<CardColumns />}
      />
      <Summary
        id="58-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>AND category = ?</C></>,
          <><C>k</C> เป็นเพดาน</>,
          <>metadata / ข้อความแนบ / partition</>,
          <>ระวัง +text ใน WHERE, LIKE, <C>user_id</C></>,
          <>ต่อไป Part 59: RAG keyword</>,
        ]}
      />
      <Sources
        id="58-033"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec docs: vec0 virtual tables — metadata, partition keys, auxiliary columns (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.html">sqlite-vec docs: KNN queries — MATCH, k, distance (alexgarcia.xyz)</A>,
        ]}
      />
    </Deck>
  );
}
