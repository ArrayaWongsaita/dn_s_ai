import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Cut, List, Pile, Source } from '../visuals/part-70';
import { listings, meta, outputs, topics } from './part-70.data';

const LOAD = 'อ่านรายชื่อไฟล์ในโฟลเดอร์';
const CHUNK = 'ตัดแต่ละไฟล์เป็น chunk';
const IDS = 'นับ id ให้ทั้งกอง';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

const POLICY_FILES = ['expense-policy.md', 'leave-policy.md', 'wfh-policy.md'];
const OTHER_ENTRIES = ['.DS_Store', 'archive/', 'logo.png', 'policy.md'];
const LONG = [
  { source: 'benefit-policy.md', count: 3 },
  { source: 'expense-policy.md', count: 1 },
  { source: 'leave-policy.md', count: 1 },
  { source: 'wfh-policy.md', count: 1 },
];
const SHORT = [
  { source: 'expense-policy.md', count: 1 },
  { source: 'leave-policy.md', count: 1 },
  { source: 'wfh-policy.md', count: 1 },
];

export default function Part70() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="70-001"
        section="Opening"
        title={<>โหลดเอกสารทั้งโฟลเดอร์เป็น chunk</>}
        body={<>จบ Part นี้ คุณได้ chunk ทุกไฟล์ใน <C>data/docs</C> พร้อม id ไม่ซ้ำและ <C>source</C> บอกที่มา</>}
      />
      <Explain
        id="70-002"
        section="Opening"
        title={<>นโยบาย 3 เรื่องอยู่ในโค้ด</>}
        body={<>Part 59–61 เก็บนโยบายเป็น array ชื่อ <C>policyTexts</C>; เพิ่มหรือแก้นโยบายต้องแก้โค้ดแล้วรันใหม่</>}
        visual={<Source step="code" />}
      />
      <Explain
        id="70-003"
        section="Opening"
        title={<>แยกแต่ละนโยบายออกมาเป็นไฟล์</>}
        body={<>ทั้งสามกลายเป็นไฟล์ใน <C>data/docs</C>; เพิ่มนโยบาย = วางไฟล์ใหม่ ไม่ต้องแตะโค้ด</>}
        visual={<Source step="files" />}
      />

      {/* ---------------- Topic 1: the names ---------------- */}
      <Topic
        id="70-004"
        section={LOAD}
        topic="load"
        title={<>อ่านรายชื่อไฟล์ในโฟลเดอร์</>}
        body={<>อ่านชื่อก่อน ยังไม่เปิดไฟล์</>}
        visual={<List names={POLICY_FILES} />}
      />
      <Explain
        id="70-005"
        section={LOAD}
        phase="know"
        title={<>readdirSync คืนรายชื่อ ไม่ใช่เนื้อหา</>}
        body={<>อ่านทุก entry ในโฟลเดอร์ ทั้งไฟล์และโฟลเดอร์ย่อย; ได้ชื่อ ไม่ได้ข้อความข้างใน</>}
        visual={<List names={POLICY_FILES} lit="names" />}
      />
      <Code
        id="70-006"
        section={LOAD}
        phase="know"
        title={<>loader เริ่มที่ 3 บรรทัดนี้</>}
        body={<><C>readdirSync</C> → <C>filter</C> → <C>sort</C></>}
        snippet="lesson"
        lines={[[15, 21]]}
      />
      <Example
        id="70-007"
        section={LOAD}
        phase="parts"
        title={<>filter เหลือเฉพาะ .md/.txt</>}
        body={<>โฟลเดอร์ที่มี PDF ปน: <C>readdirSync</C> ให้ 5 entry, <C>filter</C> + <C>sort</C> เหลือ 4</>}
        snippet="filter"
        lines={[[7, 12]]}
        notice={PROBE}
      />
      <Explain
        id="70-008"
        section={LOAD}
        phase="parts"
        title={<>sort เรียงชื่อก่อนนับ</>}
        body={<><C>readdirSync</C> ไม่รับประกันลำดับ; <C>sort()</C> เรียงตามตัวอักษร ลำดับจึงซ้ำเดิมทุกครั้งที่รัน</>}
        visual={<List names={POLICY_FILES} numbered />}
      />
      <Example
        id="70-009"
        section={LOAD}
        phase="example"
        title={<>ผลจริง: data/docs มี 3 ไฟล์</>}
        body={<>ทั้งสามเป็น <C>.md</C>; รายชื่อเรียงแล้วพร้อมให้เปิดทีละไฟล์</>}
        snippet="files"
        lines={[[6, 11]]}
        notice={PROBE}
      />
      <Error
        id="70-010"
        section={LOAD}
        phase="watchout"
        title={<>ไม่ filter: อ่านทุกอย่างในโฟลเดอร์</>}
        symptom={<>เจอ <C>.DS_Store</C>, <C>logo.png</C> และโฟลเดอร์ <C>archive/</C></>}
        cause={<><C>readdirSync</C> คืนทุก entry ไม่ใช่เฉพาะเอกสาร</>}
        fix={<>ใส่ <C>filter</C> ให้เหลือ .md/.txt</>}
        visual={<List names={OTHER_ENTRIES} />}
      />
      <Output
        id="70-011"
        section={LOAD}
        phase="watchout"
        title={<>ผลจริง: โฟลเดอร์ย่อยทำให้พัง</>}
        body={<>ไฟล์ขยะถูกอ่านเป็นข้อความ; เจอโฟลเดอร์ย่อย → <C>EISDIR</C> (อ่านโฟลเดอร์เป็นไฟล์ไม่ได้)</>}
        snippet="nofilter"
        notice={PROBE}
      />

      {/* ---------------- Topic 2: one file, its chunks ---------------- */}
      <Topic
        id="70-012"
        section={CHUNK}
        topic="chunk"
        title={<>ตัดแต่ละไฟล์เป็น chunk</>}
        body={<>ไฟล์เดียวยาว ๆ ได้หลายใบ</>}
        visual={<Cut step="file" />}
      />
      <Explain
        id="70-013"
        section={CHUNK}
        phase="know"
        title={<>หนึ่งไฟล์ หลาย chunk</>}
        body={<><C>chunkText</C> ตัดทีละไฟล์; ทุกใบเก็บ <C>source</C> เป็นชื่อไฟล์ที่มันมาจาก</>}
        visual={<Cut step="cards" />}
      />
      <Code
        id="70-014"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 1: readFileSync เปิดไฟล์เป็นข้อความ</>}
        body={<><C>path.join</C> ต่อโฟลเดอร์กับชื่อ; <C>utf8</C> แปลงไบต์เป็น string — ไม่ใส่จะได้ Buffer</>}
        snippet="lesson"
        lines={[[24, 28]]}
        highlight={[[26, 26]]}
      />
      <Code
        id="70-015"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 2: chunkText รับผิดชอบการตัด</>}
        body={<>ทวน Part 55: <C>size</C> 140 ตัวอักษร + overlap 1 บรรทัด; คืน <C>TextChunk[]</C></>}
        snippet="service"
        lines={[[11, 15]]}
        highlight={[[14, 14]]}
      />
      <Explain
        id="70-016"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 3: flatMap รวมเป็นการ์ดกองเดียว</>}
        body={<><C>map</C> ได้ array ซ้อน array; <C>flatMap</C> คลี่หนึ่งชั้น เหลือกองเดียวทุกไฟล์</>}
        visual={<Pile groups={LONG} />}
      />
      <Example
        id="70-017"
        section={CHUNK}
        phase="example"
        title={<>ผลจริง: 1 ไฟล์ → 3 chunk</>}
        body={<>ไฟล์ยาวไฟล์เดียวได้ 3 ใบ ยาว 113, 119 และ 108 ตัวอักษร</>}
        snippet="onefile"
        lines={[[5, 9]]}
        notice={PROBE}
      />
      <Example
        id="70-018"
        section={CHUNK}
        phase="example"
        title={<>ผลจริง: 3 ไฟล์ → 3 chunk</>}
        body={<>ไฟล์สั้นจึงได้ไฟล์ละใบ; ทั้งสามอยู่ในกองเดียวกับที่ <C>flatMap</C> คืนมา</>}
        snippet="lesson"
        lines={[[24, 31]]}
        notice={<>ผลรันจริงของ lesson; ตัดรายการ chunk ที่พิมพ์ต่อท้าย (…)</>}
      />
      <Error
        id="70-019"
        section={CHUNK}
        phase="watchout"
        title={<>ใช้ map แทน flatMap: กองซ้อน</>}
        symptom={<>ได้ 4 entry (ไฟล์) ไม่ใช่ 6 chunk; <C>.text</C> เป็น <C>undefined</C></>}
        cause={<><C>map</C> ไม่คลี่ array ของแต่ละไฟล์</>}
        fix={<>เปลี่ยนเป็น <C>flatMap</C></>}
        visual={<Pile groups={LONG} mode="nested" />}
      />
      <Output
        id="70-020"
        section={CHUNK}
        phase="watchout"
        title={<>ผลจริง: 6 chunk ซ่อนใน 4 array</>}
        body={<>กองนอกมี 4 ใบ; ข้างในมี chunk จริง 6 ใบ แต่ <C>.text</C> และ <C>.source</C> อ่านไม่ได้</>}
        snippet="map"
        notice={PROBE}
      />

      {/* ---------------- Topic 3: one running id ---------------- */}
      <Topic
        id="70-021"
        section={IDS}
        topic="ids"
        title={<>นับ id ให้ทั้งกอง</>}
        body={<>กองเดียว หนึ่งเลขวิ่ง 1..N</>}
        visual={<Pile groups={LONG} ids="pile" />}
      />
      <Explain
        id="70-022"
        section={IDS}
        phase="know"
        title={<>chunkText เริ่มนับ 1 ใหม่ทุกไฟล์</>}
        body={<>id เกิดใน <C>chunkText</C> จึงนับแยกตามไฟล์; สามไฟล์สั้นได้ id 1, 1, 1</>}
        visual={<Pile groups={SHORT} ids="same" />}
      />
      <Anatomy
        id="70-023"
        section={IDS}
        phase="parts"
        title={<>บรรทัดที่นับ id ใหม่ทั้งกอง</>}
        pieces={[
          { text: '.map((' },
          { text: 'chunk', n: 1 },
          { text: ', ' },
          { text: 'index', n: 2 },
          { text: ') => ({ ' },
          { text: '...chunk', n: 3 },
          { text: ', ' },
          { text: 'id: index + 1', n: 4 },
          { text: ' }))' },
        ]}
        items={[
          <><C>chunk</C>: การ์ดแต่ละใบ</>,
          <><C>index</C>: ลำดับในกองรวม เริ่ม 0</>,
          <><C>...chunk</C>: เก็บ <C>text</C> กับ <C>source</C> เดิม</>,
          <><C>id: index + 1</C>: id ใหม่ 1..N</>,
        ]}
      />
      <Explain
        id="70-024"
        section={IDS}
        phase="parts"
        title={<>id เดียวใช้เป็น rowid ตอนเก็บ</>}
        body={<>Part 57 เก็บ chunk ด้วย <C>rowid = id</C>; id จึงต้องไม่ซ้ำทั้งกอง ไม่ใช่แค่ในไฟล์</>}
        visual={<Pile groups={SHORT} ids="pile" lit />}
      />
      <Output
        id="70-025"
        section={IDS}
        phase="example"
        title={<>ผลจริง: 4 ไฟล์ → 6 chunk</>}
        body={<><C>benefit-policy</C> ยาว 3 ใบ; id วิ่งต่อ 1–6 ไม่เริ่มใหม่ที่ไฟล์ถัดไป</>}
        snippet="long"
        notice={PROBE}
      />
      <Error
        id="70-026"
        section={IDS}
        phase="watchout"
        title={<>ลืมนับใหม่: id ซ้ำกันทั้งกอง</>}
        symptom={<>ทุกไฟล์เริ่มที่ 1; เก็บลง vec0 ได้ใบเดียว</>}
        cause={<><C>chunkText</C> นับแยกทีละไฟล์</>}
        fix={<>ทับด้วย <C>id: index + 1</C> หลัง <C>flatMap</C></>}
        visual={<Pile groups={SHORT} ids="same" />}
      />
      <Output
        id="70-027"
        section={IDS}
        phase="watchout"
        title={<>ผลจริง: UNIQUE constraint failed</>}
        body={<>rowid 1 เก็บได้ครั้งเดียว; ใบที่สองและสามถูกปฏิเสธ</>}
        snippet="dupes"
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="70-028"
        section="Closing"
        title={<>จำนวน chunk ไม่เท่ากับจำนวนไฟล์</>}
        left={<><B>3 ไฟล์สั้น</B> → 3 chunk; id 1–3</>}
        right={<><B>เพิ่มไฟล์ยาว 1 ไฟล์</B> → 6 chunk; id 1–6</>}
        takeaway={<>กองเดียว นับต่อเนื่องทั้งกอง ไม่เริ่มใหม่ที่ไฟล์ถัดไป</>}
      />
      <Explain
        id="70-029"
        section="Closing"
        title={<>loader นี้ยังทำอะไรไม่ได้</>}
        body={<>อ่านชั้นเดียว เฉพาะ <C>.md</C>/<C>.txt</C> เรียงตามชื่อ ไม่รู้ว่าอะไรสำคัญ; PDF ต้องเพิ่ม loader เอง</>}
      />
      <Summary
        id="70-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>readdirSync</C> → <C>filter</C> → <C>sort</C></>,
          <><C>readFileSync(..., &quot;utf8&quot;)</C></>,
          <><C>chunkText</C> ทีละไฟล์ + <C>flatMap</C></>,
          <><C>id: index + 1</C> ทั้งกอง + <C>source</C></>,
          <>ต่อไป Part 71: hybrid search</>,
        ]}
      />
      <Sources
        id="70-031"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://nodejs.org/api/fs.html#fsreaddirsyncpath-options">Node.js docs: fs.readdirSync (nodejs.org)</A>,
          <A href="https://nodejs.org/api/fs.html#fsreadfilesyncpath-options">Node.js docs: fs.readFileSync (nodejs.org)</A>,
          <A href="https://nodejs.org/api/path.html#pathjoinpaths">Node.js docs: path.join (nodejs.org)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap">MDN: Array.prototype.flatMap (developer.mozilla.org)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort">MDN: Array.prototype.sort (developer.mozilla.org)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec docs: vec0 rowid (alexgarcia.xyz)</A>,
        ]}
      />
    </Deck>
  );
}
