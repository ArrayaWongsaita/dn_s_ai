import { A, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { NamespaceSlots, PruneCabinet, RetentionDesk, Stack, StrategySwitch, ThreadBoard } from '../visuals/part-76';
import { listings, meta, outputs, topics } from './part-76.data';

const GROW = 'ทำไมต้องเก็บกวาด';
const KEEP = 'prune keep_latest: เก็บใบล่าสุด';
const DELETE = 'prune delete + งานประจำ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part76() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="76-001"
        section="Opening"
        title={<>checkpoint pruning: เก็บกวาดลิ้นชักเก่า</>}
        body={<>จบ Part นี้ คุณเลือกได้ว่า thread ไหนเก็บแค่ใบล่าสุด ไหนลบทั้งช่อง และอะไรหายไปบ้าง</>}
      />
      <Explain
        id="76-002"
        section="Opening"
        title={<>ลิ้นชักที่ Part 21/41 ใช้อยู่</>}
        body={<><C>checkpointer</C> คือลิ้นชักที่เก็บ state ต่อ thread; <C>Postgres</C> คือตู้หลังร้าน; เปิด thread เดิมได้ทุกครั้ง แต่ทุกก้าวเขียนใบใหม่</>}
        visual={<PruneCabinet mode="before" />}
      />

      {/* ---------------- Topic 1: why prune ---------------- */}
      <Topic id="76-003" section={GROW} topic="grow" title={<>ทำไมต้องเก็บกวาด</>} body={<>โตทุกก้าว — และไม่ได้มีแค่ตาราง checkpoints</>} visual={<PruneCabinet mode="grow" />} />
      <Explain
        id="76-004"
        section={GROW}
        phase="know"
        title={<>Part 41: 1 invoke = 3 ใบ</>}
        body={<>1 ใบรับ input, 1 ใบเริ่มวิ่ง, 1 ใบจบ; 3 invoke = 9 ใบ — ที่ยังไม่นับคือ <C>blobs</C> (ค่า state) และ <C>writes</C> (งานเขียน)</>}
        visual={<PruneCabinet mode="grow" highlight="checkpoints" />}
      />
      <Output
        id="76-005"
        section={GROW}
        phase="example"
        title={<>ของจริง: 9 checkpoints, 16 blobs, 7 writes</>}
        body={<>Part 21 บอกว่ามี 4 ตาราง; การเก็บกวาดแตะ 3 ตารางนี้ ไม่ใช่แค่แถวใน checkpoints</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="counts"
      />

      {/* ---------------- Topic 2: keep_latest ---------------- */}
      <Topic id="76-006" section={KEEP} topic="keep" title={<>prune keep_latest: เก็บใบล่าสุด</>} body={<>เหลือหัวเดียวต่อช่อง แต่ประวัติหาย</>} visual={<PruneCabinet mode="keep" />} />
      <Explain
        id="76-007"
        section={KEEP}
        phase="know"
        title={<>prune = เก็บหัวแล้วโยนที่เก่า</>}
        body={<>เก็บ checkpoint ล่าสุดของแต่ละช่อง ไว้ 1 ใบ พร้อม <C>pending writes</C> (งานค้าง) ถ้ามี และ <C>blobs</C> ที่มันใช้</>}
        visual={<PruneCabinet mode="keep" highlight="head" />}
      />
      <Example
        id="76-008"
        section={KEEP}
        phase="know"
        title={<>คำสั่งเดียว: 9 ใบเหลือ 1</>}
        body={<>เรียกครั้งเดียว; thread นี้มีช่องเดียว จึงเหลือ 1 และ state ยังอ่านได้</>}
        snippet="prune"
      />
      <Explain
        id="76-009"
        section={KEEP}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ prune</>}
        body={<>รายชื่อ thread, โหมด, ช่องย่อย และของที่เก็บ–ลบ</>}
        visual={<Stack steps={['1 [threadId]', '2 strategy', '3 ช่องย่อย', '4 เก็บ/ลบ']} />}
      />
      <Example
        id="76-010"
        section={KEEP}
        phase="parts"
        title={<>ชิ้นที่ 1: รายชื่อ thread ต้องเป็น array</>}
        body={<>แม้มี thread เดียวก็ส่ง <C>[threadId]</C>; ส่ง string ได้ <C>TypeError</C></>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="pruneLine"
      />
      <Explain
        id="76-011"
        section={KEEP}
        phase="parts"
        title={<>ชิ้นที่ 2: strategy เลือกโหมด</>}
        body={<><C>keep_latest</C> เก็บหัว (ค่าเริ่มต้น); <C>delete</C> ลบทั้ง thread — ไม่มีโหมดเก็บ N ใบ</>}
        visual={<StrategySwitch />}
      />
      <Explain
        id="76-012"
        section={KEEP}
        phase="parts"
        title={<>ชิ้นที่ 3: หนึ่ง namespace หนึ่งหัว</>}
        body={<><C>checkpoint_ns</C> คือช่องย่อย; root คือกราฟแม่; กราฟลูก <C>checkpointer: true</C> มีช่องของตัวเอง — 1 ใบต่อช่อง</>}
        visual={<NamespaceSlots />}
      />
      <Explain
        id="76-013"
        section={KEEP}
        phase="parts"
        title={<>ชิ้นที่ 4: เก็บหัว + blobs ลบที่เหลือ</>}
        body={<>เก็บหัว + <C>blobs</C> ที่หัวใช้ + <C>pending writes</C> ของหัว (ถ้ามี); ที่เหลือถูกลบ: จริง 9→1, 16→3, 7→0</>}
        visual={<PruneCabinet mode="keep" highlight="tables" />}
      />
      <Output
        id="76-014"
        section={KEEP}
        phase="example"
        title={<>ของจริงทั้งช่วง: 9 → 1 แล้วคุยต่อได้</>}
        body={<><C>checkpoint</C> เก็บ state เต็ม ณ จุดนั้น; หลัง prune count 3 และ invoke ถัดไปได้ count 4</>}
        snippet="pruneFull"
      />
      <Explain
        id="76-015"
        section={KEEP}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>1 เรื่อง: ประวัติที่หายไป — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="76-016"
        section={KEEP}
        phase="watchout"
        title={<>prune แล้ว replay/fork ใบเก่าไม่ได้</>}
        symptom={<>replay/fork แบบ Part 43 ต้องใช้ใบเก่า — prune ลบไปแล้ว</>}
        cause={<>เก็บแค่หัวใบเดียว</>}
        fix={<>สำเนา thread หรือ DB ก่อน prune</>}
        visual={<PruneCabinet mode="keep" highlight="history" />}
      />
      <Output
        id="76-017"
        section={KEEP}
        phase="watchout"
        title={<>ผลจริง: ประวัติ 9 ใบเหลือ 1</>}
        body={<>ใบเก่าที่ถูกลบทำให้ <C>getState</C> คืน <C>{'{}'}</C> และ replay พัง — ไม่ throw</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="history"
      />

      {/* ---------------- Topic 3: delete + routine ---------------- */}
      <Topic id="76-018" section={DELETE} topic="delete" title={<>prune delete: โยนทั้ง thread</>} body={<>ลบ checkpoint, writes และ blobs ของ thread ที่ระบุ</>} visual={<PruneCabinet mode="delete" />} />
      <Explain
        id="76-019"
        section={DELETE}
        phase="know"
        title={<>delete = ลบทุกอย่างของ thread</>}
        body={<>ต่างจาก <C>keep_latest</C>: ไม่เก็บหัวไว้; ลบ 3 ตารางใน transaction เดียว</>}
        visual={<PruneCabinet mode="delete" highlight="empty" />}
      />
      <Example
        id="76-020"
        section={DELETE}
        phase="know"
        title={<>คำสั่งเดียว: 0 checkpoints</>}
        body={<>เรียกแล้ว thread ว่าง</>}
        snippet="deleteLine"
      />
      <Explain
        id="76-021"
        section={DELETE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของงานประจำ</>}
        body={<>เลือกโหมด, เลือก thread, ตั้งเวลา</>}
        visual={<Stack steps={['1 delete/keep', '2 รายชื่อ thread', '3 ตั้งเวลา']} />}
      />
      <Compare
        id="76-022"
        section={DELETE}
        phase="parts"
        title={<>ชิ้นที่ 1: deleteThread หรือ prune delete</>}
        left={<><B>deleteThread(id)</B>: ทีละ thread</>}
        right={<><B>prune([...], delete)</B>: หลาย thread ในคำสั่งเดียว</>}
        takeaway={<>ผลเหมือนกัน — ลบ 3 ตาราง</>}
      />
      <Explain
        id="76-023"
        section={DELETE}
        phase="parts"
        title={<>ชิ้นที่ 2: prune แตะเฉพาะ thread ในรายชื่อ</>}
        body={<>A 6→1, B 6 ไม่ถูกแตะ; รายชื่อมาจากตารางแอปหรือ <C>SELECT DISTINCT thread_id FROM checkpoints</C></>}
        visual={<ThreadBoard />}
      />
      <Explain
        id="76-024"
        section={DELETE}
        phase="parts"
        title={<>ชิ้นที่ 3: ไม่มีโหมดเก็บตามเวลา</>}
        body={<>มีแค่ <C>keep_latest</C>/<C>delete</C>; ตั้งเวลา (cron) แล้วเลือกเอง: ยังใช้ → <C>keep_latest</C>, เงียบ &gt; N วัน → <C>delete</C></>}
        visual={<RetentionDesk />}
      />
      <Example
        id="76-025"
        section={DELETE}
        phase="example"
        title={<>ของจริง: ลบทั้ง thread</>}
        body={<>หลัง delete แล้วปิด client และ saver</>}
        snippet="deleteFull"
      />
      <Explain
        id="76-026"
        section={DELETE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดตอนลบเอง</>}
        body={<>1 เรื่อง: ลบตารางเดียว — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="76-027"
        section={DELETE}
        phase="watchout"
        title={<>ลบเองด้วย SQL: เหลือขยะ</>}
        symptom={<>checkpoints 0 แต่ blobs 16, writes 7 ยังอยู่</>}
        cause={<>ลบตารางเดียว</>}
        fix={<>ใช้ prune หรือ deleteThread</>}
        visual={<PruneCabinet mode="manual" highlight="leftover" />}
      />
      <Output
        id="76-028"
        section={DELETE}
        phase="watchout"
        title={<>ผลจริงหลัง DELETE FROM checkpoints</>}
        body={<><C>getState</C> ได้ <C>{'{}'}</C>; invoke เริ่ม count 1 ใหม่ และ blobs เพิ่มเป็น 21</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="manualSql"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="76-029"
        section="Closing"
        title={<>keep_latest หรือ delete</>}
        left={<><B>keep_latest</B>: คุยต่อได้ ย้อนไม่ได้</>}
        right={<><B>delete</B>: คืนพื้นที่ กู้ไม่ได้</>}
        takeaway={<>เลือกตามนโยบาย + ตั้งเวลา prune</>}
      />
      <Summary
        id="76-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อ่าน 3 ตาราง: <C>checkpoints</C>, <C>blobs</C>, <C>writes</C></>,
          <>เรียก <C>prune keep_latest</C>; ประวัติหาย</>,
          <>ลบทั้ง thread ด้วย <C>delete</C></>,
          <>ตั้งเวลา prune; ต่อไป Part 77: HTTP API</>,
        ]}
      />
      <Sources
        id="76-031"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/python/langgraph/checkpointers">LangGraph docs: Checkpointers (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/python/langgraph/persistence">LangGraph docs: Persistence (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/python/langgraph/use-time-travel">LangGraph docs: Use time-travel (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/python/langgraph.checkpoint.postgres/PostgresSaver/prune">LangGraph API reference: PostgresSaver.prune (reference.langchain.com)</A>,
          <A href="https://github.com/langchain-ai/langgraphjs/blob/main/libs/checkpoint-postgres/src/index.ts">langgraphjs source: checkpoint-postgres (github.com/langchain-ai/langgraphjs)</A>,
        ]}
      />
    </Deck>
  );
}
