import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ChunkStack, LoadDesk } from '../visuals/part-70';
import { listings, meta, outputs, topics } from './part-70.data';

const LOAD = 'อ่านรายชื่อไฟล์ในโฟลเดอร์';
const CHUNK = 'ตัดแต่ละไฟล์เป็น chunk';
const IDS = 'นับ id ให้ทั้งกอง';
const FAIL = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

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
        title={<>นโยบาย 3 เรื่องยังอยู่ในโค้ด</>}
        body={<>Part 59–61 ใช้ <C>policyTexts</C> เป็น array ในโค้ด; แก้หรือเพิ่มนโยบายต้องแก้โค้ดแล้วรันใหม่</>}
        visual={<LoadDesk step="code" />}
      />
      <Explain
        id="70-003"
        section="Opening"
        title={<>แยกแต่ละนโยบายออกเป็นไฟล์</>}
        body={<>มี 3 ไฟล์: <C>expense-policy.md</C>, <C>leave-policy.md</C>, <C>wfh-policy.md</C>; โค้ดอ่านเอง</>}
        visual={<LoadDesk step="folder" />}
      />

      {/* ---------------- Topic 1: load ---------------- */}
      <Topic id="70-004" section={LOAD} topic="load" title={<>อ่านรายชื่อไฟล์ในโฟลเดอร์</>} body={<>loader = โค้ดที่พาไฟล์จากดิสก์เข้ามา</>} visual={<LoadDesk step="list" />} />
      <Explain
        id="70-005"
        section={LOAD}
        phase="know"
        title={<>readdirSync คืนรายชื่อ ไม่ใช่เนื้อหา</>}
        body={<>อ่านทุก entry ใน <C>data/docs</C> ทั้งไฟล์และโฟลเดอร์; ยังไม่เปิดไฟล์ ต้องเปิดทีละชื่อ</>}
        visual={<LoadDesk step="list" highlight="names" />}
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
      <Explain
        id="70-007"
        section={LOAD}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของขั้นโหลด</>}
        body={<>อ่านชื่อ, คัดนามสกุล, แล้วเรียงลำดับ</>}
        visual={<Flow steps={['readdirSync', 'filter', 'sort']} />}
      />
      <Explain
        id="70-008"
        section={LOAD}
        phase="parts"
        title={<>ชิ้นที่ 1: readdirSync อ่านชั้นเดียว</>}
        body={<>คืนชื่อ entry เป็น string; path อ้างจากโฟลเดอร์ที่รัน; ไม่ลงโฟลเดอร์ย่อย</>}
        visual={<LoadDesk step="list" highlight="readdir" />}
      />
      <Example
        id="70-009"
        section={LOAD}
        phase="parts"
        title={<>ชิ้นที่ 2: filter เหลือแต่ .md/.txt</>}
        body={<>ชื่อที่ท้ายไม่ใช่ md/txt ถูกข้าม; โฟลเดอร์ย่อยก็ไม่ผ่าน</>}
        snippet="filter"
        lines={[[7, 11]]}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · รวมบรรทัด array</>}
      />
      <Explain
        id="70-010"
        section={LOAD}
        phase="parts"
        title={<>ชิ้นที่ 3: sort เรียงชื่อก่อนนับ</>}
        body={<><C>sort()</C> เรียงตามตัวอักษร ลำดับจึงซ้ำเดิมทุกครั้ง; id จะได้ไม่สลับ</>}
        visual={<LoadDesk step="sort" highlight="sort" />}
      />
      <Example
        id="70-011"
        section={LOAD}
        phase="example"
        title={<>ผลจริง: เจอ 3 ไฟล์</>}
        body={<>ทั้งสามเป็น <C>.md</C>; ได้รายชื่อเรียงแล้วพร้อมนับต่อ</>}
        snippet="files"
        lines={[[7, 11]]}
        notice={PROBE}
      />
      <Explain
        id="70-012"
        section={LOAD}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={FAIL} />}
      />
      <Error
        id="70-013"
        section={LOAD}
        phase="watchout"
        title={<>ไม่ filter: อ่านทุกอย่างในโฟลเดอร์</>}
        symptom={<>เจอ <C>.DS_Store</C>, <C>logo.png</C> และโฟลเดอร์ <C>archive/</C></>}
        cause={<><C>readdirSync</C> คืนทุก entry ไม่ใช่เฉพาะเอกสาร</>}
        fix={<>ใส่ filter ให้เหลือเฉพาะ .md/.txt</>}
        visual={<LoadDesk step="filter" danger="noFilter" />}
      />
      <Output
        id="70-014"
        section={LOAD}
        phase="watchout"
        title={<>ผลจริง: โฟลเดอร์ย่อยทำให้พัง</>}
        body={<>ไฟล์ขยะถูกอ่านเป็นข้อความ; เจอโฟลเดอร์ย่อย → EISDIR (อ่านโฟลเดอร์เป็นไฟล์ไม่ได้)</>}
        notice={PROBE}
        snippet="nofilter"
      />

      {/* ---------------- Topic 2: chunk ---------------- */}
      <Topic id="70-015" section={CHUNK} topic="chunk" title={<>ตัดแต่ละไฟล์เป็น chunk</>} body={<>เปิดไฟล์แล้วแบ่งเป็นการ์ด</>} visual={<ChunkStack step="chunks" />} />
      <Explain
        id="70-016"
        section={CHUNK}
        phase="know"
        title={<>แต่ละไฟล์ถูกเปิดแล้วตัดเป็นการ์ด</>}
        body={<><C>chunkText</C> ทำงานทีละไฟล์; การ์ดทุกใบมี <C>source</C> บอกชื่อไฟล์</>}
        visual={<ChunkStack step="chunks" highlight="chunk" />}
      />
      <Example
        id="70-017"
        section={CHUNK}
        phase="know"
        title={<>ไฟล์ยาว 1 ไฟล์ → 3 การ์ด</>}
        body={<><C>text</C> คือข้อความที่อ่านจากไฟล์; <C>chunkText</C> คืน id 1, 2, 3 ภายในไฟล์นี้</>}
        snippet="onefile"
        lines={[[5, 5], [8, 9]]}
        notice={PROBE}
      />
      <Explain
        id="70-018"
        section={CHUNK}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการตัด</>}
        body={<>เปิดไฟล์, ตัดเป็นการ์ด, แล้วรวมกอง</>}
        visual={<Flow steps={['readFileSync', 'chunkText', 'flatMap']} />}
      />
      <Explain
        id="70-019"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 1: readFileSync เปิดไฟล์เป็นข้อความ</>}
        body={<><C>path.join</C> ต่อโฟลเดอร์กับชื่อ; <C>&quot;utf8&quot;</C> แปลงไบต์เป็น string ไม่ใส่จะได้ Buffer (ไบต์ดิบ)</>}
        visual={<ChunkStack step="chunks" highlight="read" />}
      />
      <Code
        id="70-020"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 2: chunkText ตัดตามบรรทัด</>}
        body={<>ทวน Part 55: <C>chunkText</C> size 140 + overlap 1 บรรทัด; id เริ่ม 1 ทุกครั้งที่เรียก</>}
        snippet="service"
        lines={[[37, 41]]}
        highlight={[[38, 38]]}
      />
      <Explain
        id="70-021"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 3: flatMap คลี่หนึ่งชั้น</>}
        body={<><C>map</C> ได้ array ซ้อน array; <C>flatMap</C> รวมการ์ดทุกไฟล์เป็นกองเดียว</>}
        visual={<ChunkStack step="flat" highlight="flat" />}
      />
      <Example
        id="70-022"
        section={CHUNK}
        phase="example"
        title={<>ผลจริง: 3 ไฟล์ → 3 chunks</>}
        body={<>กองเดียว มีการ์ดจากทั้งสามไฟล์; ไฟล์สั้นจึงได้ไฟล์ละใบ</>}
        snippet="lesson"
        lines={[[24, 31]]}
        notice={<>แสดงเฉพาะบรรทัดสรุป; ตัดรายการ chunk ที่พิมพ์ต่อท้าย (…)</>}
      />
      <Explain
        id="70-023"
        section={CHUNK}
        phase="watchout"
        title={<>ต่อไป: อีกจุดที่มักพลาด</>}
        body={<>ตัวอย่างใช้ 4 ไฟล์ (เพิ่ม <C>benefit-policy</C> ยาว); อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={FAIL} />}
      />
      <Error
        id="70-024"
        section={CHUNK}
        phase="watchout"
        title={<>ใช้ map แทน flatMap: กองซ้อน</>}
        symptom={<>ได้ 4 entry (ไฟล์) ไม่ใช่ 6 chunks; <C>.source</C> เป็น undefined</>}
        cause={<><C>map</C> ไม่คลี่ array ของแต่ละไฟล์</>}
        fix={<>เปลี่ยนเป็น <C>flatMap</C></>}
        visual={<ChunkStack step="flat" danger="nested" />}
      />
      <Output
        id="70-025"
        section={CHUNK}
        phase="watchout"
        title={<>ผลจริง: 6 chunks ซ่อนใน 4 array</>}
        body={<>กองนอกมี 4 ใบ; ข้างในมี chunk จริง 6 ใบ แต่ <C>.text</C>/<C>.source</C> อ่านไม่ได้</>}
        notice={PROBE}
        snippet="map"
      />

      {/* ---------------- Topic 3: ids ---------------- */}
      <Topic id="70-026" section={IDS} topic="ids" title={<>นับ id ให้ทั้งกอง</>} body={<>หนึ่งกอง หนึ่งเลขวิ่ง</>} visual={<ChunkStack step="ids" />} />
      <Explain
        id="70-027"
        section={IDS}
        phase="know"
        title={<>id ต้องไม่ซ้ำทั้งกอง</>}
        body={<><C>chunkText</C> เริ่ม 1 ใหม่ทุกไฟล์; สามไฟล์สั้นจะได้ 1, 1, 1</>}
        visual={<ChunkStack step="ids" highlight="id" />}
      />
      <Anatomy
        id="70-028"
        section={IDS}
        phase="know"
        title={<>บรรทัดที่นับใหม่ทั้งกอง</>}
        body={<><C>index</C> คือลำดับการ์ดในกองรวม เริ่มที่ 0</>}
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
        items={[<>การ์ดแต่ละใบ</>, <>ลำดับในกองรวม เริ่ม 0</>, <>คัดลอก text/source เดิม</>, <>id ใหม่ 1..N</>]}
      />
      <Explain
        id="70-029"
        section={IDS}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นที่ทำให้ id ใช้ได้</>}
        body={<>เลขจากกองรวม และ id ที่ไม่ซ้ำตอนเก็บ</>}
        visual={<Flow steps={['index', 'id ใหม่', 'rowid']} />}
      />
      <Explain
        id="70-030"
        section={IDS}
        phase="parts"
        title={<>ชิ้นที่ 1: index ของกองรวม</>}
        body={<><C>map</C> วิ่งทั้ง array หลัง <C>flatMap</C>; index 0..N-1 → id 1..N</>}
        visual={<ChunkStack step="ids" highlight="index" />}
      />
      <Explain
        id="70-031"
        section={IDS}
        phase="parts"
        title={<>ชิ้นที่ 2: id เดียวใช้เป็น rowid</>}
        body={<>Part 57 เก็บ chunk ด้วย <C>rowid = id</C>; id ซ้ำจึงเก็บแถวที่สองไม่ได้</>}
        visual={<ChunkStack step="ids" highlight="rowid" />}
      />
      <Output
        id="70-032"
        section={IDS}
        phase="example"
        title={<>ผลจริง: 4 ไฟล์ → 6 chunks</>}
        body={<><C>benefit-policy</C> ยาว 3 ใบ; id วิ่งต่อ 1–6 ไม่เริ่มใหม่ที่ไฟล์ถัดไป</>}
        notice={PROBE}
        snippet="long"
      />
      <Explain
        id="70-033"
        section={IDS}
        phase="watchout"
        title={<>ต่อไป: id ที่ซ้ำ</>}
        body={<>อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={FAIL} />}
      />
      <Error
        id="70-034"
        section={IDS}
        phase="watchout"
        title={<>ลืมนับใหม่: id ซ้ำ 1, 1, 1</>}
        symptom={<>ทุกไฟล์เริ่มที่ 1, เก็บลง vec0 ไม่ได้</>}
        cause={<><C>chunkText</C> นับแยกไฟล์</>}
        fix={<><C>map</C> ทับด้วย <C>id: index + 1</C> หลัง <C>flatMap</C></>}
        visual={<ChunkStack step="ids" danger="duplicate" />}
      />
      <Output
        id="70-035"
        section={IDS}
        phase="watchout"
        title={<>ผลจริง: UNIQUE constraint failed</>}
        body={<>rowid 1 เก็บได้ครั้งเดียว; ใบที่สองและสามถูกปฏิเสธ</>}
        notice={PROBE}
        snippet="dupes"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="70-036"
        section="Closing"
        title={<>3 ไฟล์สั้น vs 1 ไฟล์ยาว</>}
        left={<><B>3 ไฟล์สั้น</B> → 3 chunks; id 1–3</>}
        right={<><B>เพิ่มไฟล์ยาว 1 ไฟล์</B> → 3 chunks; id 1–3 เฉพาะในไฟล์</>}
        takeaway={<>รวม 4 ไฟล์: จำนวน chunk ≠ จำนวนไฟล์; id ต้องวิ่งทั้งกอง</>}
      />
      <Explain
        id="70-037"
        section="Closing"
        title={<>จุดที่ชั้นแฟ้มเทียบไม่ได้</>}
        body={<>พนักงานเปิด PDF และกล่องซ้อนได้; โค้ดอ่านชั้นเดียว เฉพาะ .md/.txt และเรียงตามชื่อ ไม่รู้ว่าอะไรสำคัญ</>}
        visual={<LoadDesk step="filter" danger="realWorld" />}
      />
      <Summary
        id="70-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>readdirSync</C> → <C>filter</C> → <C>sort</C></>,
          <><C>readFileSync(..., &quot;utf8&quot;)</C></>,
          <><C>chunkText</C> + <C>flatMap</C></>,
          <>id 1..N + <C>source</C></>,
          <>ต่อไป Part 71: hybrid search</>,
        ]}
      />
      <Sources
        id="70-039"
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
