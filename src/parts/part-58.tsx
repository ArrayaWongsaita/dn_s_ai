import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, P, Sources, Summary, Topic } from '../components';
import { CardColumns, FilterDesk, PartitionDrawers } from '../visuals/part-58';
import { listings, meta, outputs, topics } from './part-58.data';

const FILTER = 'กรองใน KNN query';
const COLUMNS = 'คอลัมน์สามแบบใน vec0';
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part58() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="58-001"
        section="Opening"
        title={<>ค้นให้แคบลงด้วย metadata</>}
        body={<>จบ Part นี้ คุณใส่เงื่อนไขป้ายลงใน KNN query ได้ และรู้ว่าคอลัมน์แบบไหนกรองได้ แบบไหนแค่อ่าน</>}
      />
      <Explain
        id="58-002"
        section="Opening"
        title={<>Part 57 ค้นได้ 3 ใบที่ใกล้สุด แต่ไม่สนว่าหมวดไหน</>}
        body={<>การ์ดที่ใกล้คำถามที่สุดมาก่อน ไม่ว่าป้ายจะเขียน hr หรือ finance</>}
        visual={<FilterDesk step="ask" />}
      />
      <Objectives
        id="58-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>ใส่ <C>AND category = ?</C> ลงใน KNN query</>,
          <>บอกได้ว่าทำไม <C>k = 3</C> แต่ได้ 2 แถว</>,
          <>แยกคอลัมน์ที่กรองได้ · ที่อ่านได้ · ที่แยกช่อง</>,
        ]}
      />

      {/* ---------------- Topic 1: filter ---------------- */}
      <Topic
        id="58-004"
        section={FILTER}
        topic="filter"
        title={<>กรองใน KNN query</>}
        body={<>KNN = หา k ใบที่ใกล้สุด — กรองด้วยป้ายตั้งแต่ตอนค้น</>}
        visual={<FilterDesk step="ask" />}
      />
      <Explain
        id="58-005"
        section={FILTER}
        phase="know"
        title={<>ป้ายบนการ์ด = metadata</>}
        body={<><C>source</C> กับ <C>category</C> เป็นคอลัมน์ในตารางเดียวกับ <C>embedding</C> — ป้ายไม่ได้กรองอะไรให้เอง</>}
        visual={<FilterDesk step="labels" />}
      />
      <Explain
        id="58-006"
        section={FILTER}
        phase="know"
        title={<>ตัวกรองทำงานตอนค้น ไม่ใช่หลังดึงมา</>}
        body={<>vec0 คัดการ์ดที่ป้ายตรงตอนค้น; ถ้าหยิบ k ใบก่อนแล้วค่อยกรอง จะเหลือไม่ถึง k ใบ</>}
        visual={<FilterDesk step="cond" />}
      />
      <Code
        id="58-007"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 1: ประกาศป้ายตั้งแต่สร้างตาราง</>}
        body={<>ใส่ <C>source text</C>, <C>category text</C> ไว้ข้าง <C>embedding</C>; คอลัมน์ที่ไม่มีตอนสร้าง กรองทีหลังไม่ได้</>}
        snippet="lesson"
        lines={[[26, 31]]}
        highlight={[[28, 29]]}
      />
      <Code
        id="58-008"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 2: เขียนป้ายลงไปตอน INSERT</>}
        body={<>ส่ง <C>doc.source</C> กับ <C>doc.category</C> ไปพร้อมเวกเตอร์ — ป้ายของการ์ดใบไหนมาจากข้อมูลใบนั้น</>}
        snippet="lesson"
        lines={[[36, 36], [41, 46]]}
        highlight={[[44, 45]]}
      />
      <Code
        id="58-009"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 3: เงื่อนไขอยู่ใน WHERE เดียวกับ MATCH</>}
        body={<><C>AND category = ?</C> ต่อจาก <C>k = 3</C> — vec0 จึงคัดเฉพาะการ์ดที่ป้ายตรง ตั้งแต่ตอนค้น</>}
        snippet="lesson"
        lines={[[57, 65]]}
        highlight={[[59, 61]]}
      />
      <Explain
        id="58-010"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 4: ผลที่ได้คือ 2 ใบ</>}
        body={<><C>SELECT</C> อ่าน <C>text</C>, <C>source</C>, <C>category</C>, <C>distance</C> มาพร้อมกัน; finance ไม่ติดมาเพราะป้ายไม่ตรง</>}
        visual={<FilterDesk step="result" />}
      />
      <Example
        id="58-011"
        section={FILTER}
        phase="example"
        title={<>ผลจริง: ถามเรื่องลาพักร้อน ได้ 2 ใบ</>}
        body={<>0.3873 กับ 0.5443 เป็น L2 จาก Part 57 — น้อยแปลว่าใกล้</>}
        snippet="lesson"
        lines={[[59, 61], [76, 78]]}
      />
      <Error
        id="58-012"
        section={FILTER}
        phase="watchout"
        title={<>k = 3 แต่ได้ 2 แถว</>}
        symptom={<>นึกว่าเงื่อนไขกรองพัง เพราะได้ไม่ครบ 3</>}
        cause={<><C>k</C> เป็นเพดาน ไม่ใช่สัญญาว่าจะได้ครบ — การ์ด leave มีแค่ 2 ใบ</>}
        fix={<>อยากได้ 3 ต้องมีการ์ด leave 3 ใบ</>}
        visual={<FilterDesk step="ceiling" />}
      />

      {/* ---------------- Topic 2: columns ---------------- */}
      <Topic
        id="58-013"
        section={COLUMNS}
        topic="columns"
        title={<>คอลัมน์สามแบบใน vec0</>}
        body={<>metadata กรองได้ · <C>+text</C> อ่านได้ · partition key แยกช่อง</>}
        visual={<CardColumns step="all" />}
      />
      <Output
        id="58-014"
        section={COLUMNS}
        phase="know"
        title={<>ตาราง vec_chunks มีห้าคอลัมน์</>}
        body={<>ห้าคอลัมน์ที่ประกาศไว้ — <C>+</C> มีแค่ตอน <C>CREATE</C>; ตอน <C>SELECT</C> เรียกแค่ <C>text</C></>}
        snippet="schema"
        notice={EXPERIMENT}
      />
      <Explain
        id="58-015"
        section={COLUMNS}
        phase="parts"
        title={<>metadata: ป้ายที่กรองได้</>}
        body={<>ใช้ได้แค่ <C>= != &gt; &gt;= &lt; &lt;=</C> ไม่มี <C>LIKE</C> และสูงสุด 16 คอลัมน์</>}
        visual={<CardColumns step="metadata" />}
      />
      <Explain
        id="58-016"
        section={COLUMNS}
        phase="parts"
        title={<><C>+text</C> คือข้อความแนบที่อ่านได้อย่างเดียว</>}
        body={<>vec0 ไม่ทำดัชนีให้ จึงใช้ใน <C>SELECT</C> ได้ แต่ห้ามใช้ใน <C>WHERE</C></>}
        visual={<CardColumns step="aux" />}
      />
      <Explain
        id="58-017"
        section={COLUMNS}
        phase="parts"
        title={<>partition key: ช่องแยกต่อลูกค้า</>}
        body={<>ประกาศ <C>user_id integer partition key</C>; แล้วต้องใส่ <C>AND user_id = ?</C> เอง เพื่อค้นเฉพาะช่องของคนนั้น</>}
        visual={<PartitionDrawers step="pick" />}
      />
      <Explain
        id="58-018"
        section={COLUMNS}
        phase="parts"
        title={<>เมื่อไรควรแยกช่อง</>}
        body={<>ควรมีเวกเตอร์หลักร้อยต่อค่า; partition key เกิน 4 ตัวไม่ได้ — และถ้ากลุ่มละไม่กี่ใบ แยกแล้วช้ากว่า</>}
      />
      <Error
        id="58-019"
        section={COLUMNS}
        phase="watchout"
        title={<><C>+text</C> ใน WHERE ใช้ไม่ได้</>}
        symptom={<><C>WHERE text = ?</C> โยน error ตอนรัน</>}
        cause={<>auxiliary column = คอลัมน์ที่ vec0 ไม่ได้ทำดัชนีให้</>}
        fix={<>อ่านใน <C>SELECT</C> หรือย้ายไปเป็น metadata</>}
        blocks={[outputs.auxError]}
      />
      <Error
        id="58-020"
        section={COLUMNS}
        phase="watchout"
        title={<><C>LIKE</C> ใช้กับ metadata ไม่ได้</>}
        symptom={<><C>category LIKE 'lea%'</C> โยน error</>}
        cause={<>metadata รองรับแค่ <C>= != &gt; &gt;= &lt; &lt;=</C></>}
        fix={<>ใช้ค่าเท่ากับ หรือเก็บป้ายให้ตรงตั้งแต่แรก</>}
        visual={<CardColumns step="metadata" tone="danger" badge="LIKE ✗" />}
      />
      <Output
        id="58-021"
        section={COLUMNS}
        phase="watchout"
        title={<>ของจริง: error ของ metadata</>}
        body={<><C>LIKE</C> ไม่อยู่ในรายการ — error บอกตรง ๆ ว่า metadata ใช้ไม่ได้</>}
        snippet="likeError"
        notice={<>ผลจริงจากโค้ดทดลอง · ตัดรายการ operator ที่เหลือ (…)</>}
      />
      <Error
        id="58-022"
        section={COLUMNS}
        phase="watchout"
        title={<>ไม่มีคอลัมน์ ไม่เหมือนไม่มีค่า</>}
        symptom={<><C>no such column: category</C> หรือได้ 0 แถว</>}
        cause={<>ไม่มีคอลัมน์ = error; ค่าที่ไม่มี = 0 แถว</>}
        fix={<>ประกาศตั้งแต่สร้างตาราง และตรวจค่าให้ตรง</>}
        blocks={[outputs.noColumn]}
      />
      <Error
        id="58-023"
        section={COLUMNS}
        phase="watchout"
        title={<>ไม่ใส่ <C>AND user_id = ?</C> จะเห็นของคนอื่น</>}
        symptom={<>ได้ 5 แถว มีของ user 2 ปนมา</>}
        cause={<>partition key ไม่กรองให้เอง เหมือน Part 50 ลืม namespace</>}
        fix={<>ใส่ <C>AND user_id = ?</C> ทุกครั้งที่ค้น</>}
        visual={<PartitionDrawers step="leak" />}
      />
      <Output
        id="58-024"
        section={COLUMNS}
        phase="watchout"
        title={<>ผลจริง: 5 แถวจาก 2 user</>}
        body={<>ค้นด้วย <C>k = 5</C> โดยไม่กรอง — user 1 กับ user 2 มาอยู่กองเดียวกัน</>}
        snippet="partitionLeak"
        notice={EXPERIMENT}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="58-025"
        section="Closing"
        title={<>metadata · <C>+text</C> · partition key</>}
        left={<><B>metadata</B>: กรองใน <C>WHERE</C></>}
        right={<><B>+text</B>: อ่านใน <C>SELECT</C></>}
        takeaway={<>partition key: แยกช่องเมื่อกลุ่มใหญ่ และต้องกรองเองทุกครั้ง</>}
      />
      <Explain
        id="58-026"
        section="Closing"
        title={<>ร้านจริงกับตารางของเรา</>}
        body={
          <>
            <P>พนักงานอ่านการ์ดทั้งใบและเดาคำใกล้เคียงได้</P>
            <P><C>sqlite-vec</C> เทียบป้ายตรงตัว ไม่มี LIKE และมีป้ายได้ตั้งแต่สร้างตารางเท่านั้น</P>
          </>
        }
      />
      <Summary
        id="58-027"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>AND category = ?</C> ใน KNN query</>,
          <><C>k</C> เป็นเพดาน ไม่ได้การันตีจำนวน</>,
          <>metadata กรอง · <C>+text</C> อ่าน · partition key แยกช่อง</>,
          <>ต่อไป Part 59: RAG keyword</>,
        ]}
      />
      <Sources
        id="58-028"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://alexgarcia.xyz/sqlite-vec/features/vec0.html">sqlite-vec: vec0 virtual tables — metadata, auxiliary columns, partition keys (alexgarcia.xyz)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.html">sqlite-vec: KNN queries — MATCH, k, distance (alexgarcia.xyz)</A>,
        ]}
      />
    </Deck>
  );
}
