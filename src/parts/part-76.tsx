import { A, Anatomy, B, C, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { Channels, Drawer, Nightly, PruneList } from '../visuals/part-76';
import { listings, meta, outputs, topics } from './part-76.data';

const GROW = 'ทำไมต้องเก็บกวาด';
const KEEP = 'prune keep_latest: เก็บใบล่าสุด';
const DELETE = 'prune delete + งานประจำ';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part76() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="76-001"
        section="Opening"
        title={<>checkpoint pruning: เก็บกวาดใบเก่าในลิ้นชัก</>}
        body={<>จบ Part นี้คุณเลือกได้ว่า thread ไหนเก็บแค่ใบล่าสุด ไหนลบทั้ง thread และอะไรหายไปบ้าง</>}
      />
      <Explain
        id="76-002"
        section="Opening"
        title={<>หนึ่ง thread หนึ่งลิ้นชัก ในตู้ Postgres</>}
        body={<><C>checkpointer</C> (Part 21) เขียน state ลง Postgres ทุกก้าว; หนึ่งก้าว = ใบใหม่หนึ่งใบในลิ้นชักของ thread</>}
        visual={<Drawer state="one" />}
      />

      {/* ---------------- Topic 1: why prune ---------------- */}
      <Topic
        id="76-003"
        section={GROW}
        topic="grow"
        title={<>ทำไมต้องเก็บกวาด</>}
        body={<>ใบเพิ่มทุกก้าว และไม่มีใครลบให้</>}
        visual={<Drawer state="grow" />}
      />
      <Explain
        id="76-004"
        section={GROW}
        phase="know"
        title={<>หนึ่ง invoke เขียนสามใบ</>}
        body={<>Part 41: ใบรับ input, ใบหลังสถานี, ใบปิดงาน; สาม invoke จึงได้ 9 ใบ</>}
        visual={<Drawer state="grow" highlight="leaves" />}
      />
      <Explain
        id="76-005"
        section={GROW}
        phase="know"
        title={<>อีกสองตารางโตตามไปด้วย</>}
        body={<><C>checkpoint_blobs</C> เก็บค่าของ state ที่ใบนั้นใช้; <C>checkpoint_writes</C> เก็บงานเขียนของขั้น</>}
        visual={<Drawer state="grow" highlight="tables" />}
      />
      <Focus
        id="76-006"
        section={GROW}
        phase="know"
        title={<>ถึงเวลาเก็บกวาดใบที่ไม่มีใครใช้</>}
        body={<>ใบเก่าเปิดดูแค่ตอน replay, fork (Part 43) หรือไล่ history; thread ที่เลิกคุยแล้วก็ยังกินที่ในตู้</>}
      />
      <Output
        id="76-007"
        section={GROW}
        phase="example"
        title={<>ผลจริง: 9 / 16 / 7</>}
        body={<>ใบ 9 ใบไม่ได้อยู่คนเดียว; สองตารางข้าง ๆ โตตามทุกก้าว</>}
        notice={PROBE}
        snippet="counts"
      />

      {/* ---------------- Topic 2: keep_latest ---------------- */}
      <Topic
        id="76-008"
        section={KEEP}
        topic="keep"
        title={<>prune keep_latest: เก็บใบล่าสุด</>}
        body={<>เหลือใบล่าสุดใบเดียว ที่เหลือหาย</>}
        visual={<Drawer state="keep" />}
      />
      <Explain
        id="76-009"
        section={KEEP}
        phase="know"
        title={<>prune เก็บใบล่าสุด ที่เหลือลบ</>}
        body={<>เก็บใบล่าสุดของแต่ละช่อง (namespace) ไว้ 1 ใบ พร้อม blobs ที่ใบนั้นใช้; ใบที่เก่ากว่าถูกลบทั้งใบ</>}
        visual={<Drawer state="keep" highlight="tables" />}
      />
      <Anatomy
        id="76-010"
        section={KEEP}
        phase="parts"
        title={<>คำสั่งเดียว บอกสองอย่าง</>}
        body={<>ทำ thread ไหน และโหมดอะไร — จบในบรรทัดเดียว</>}
        pieces={[
          { text: 'await ' },
          { text: 'saver.prune(' },
          { text: '[threadId]', n: 1 },
          { text: ', { ' },
          { text: 'strategy:' },
          { text: ' "keep_latest"', n: 2 },
          { text: ' });' },
        ]}
        items={[<><C>threadId</C> ในวงเล็บเหลี่ยม: รายชื่อ thread</>, <>โหมด: <C>keep_latest</C> หรือ <C>delete</C></>]}
      />
      <Explain
        id="76-011"
        section={KEEP}
        phase="parts"
        title={<>หนึ่งช่อง หนึ่งใบ</>}
        body={<>thread หนึ่งมีได้หลายช่อง: กราฟแม่อยู่ช่อง root, กราฟลูกมีช่องของตัวเอง (Part 42)</>}
        visual={<Channels />}
      />
      <Example
        id="76-012"
        section={KEEP}
        phase="example"
        title={<>คำสั่งเดียว: 9 ใบเหลือ 1</>}
        body={<>thread นี้มีช่องเดียว จึงเหลือ 1; ใบที่เหลือคือใบที่กราฟใช้ทำงานต่อ</>}
        snippet="prune"
        highlight={[[3, 3]]}
      />
      <Output
        id="76-013"
        section={KEEP}
        phase="example"
        title={<>หลัง prune คุยต่อได้ปกติ</>}
        body={<>ใบที่เก็บไว้ยังใช้งานได้: <C>getState</C> อ่าน state ล่าสุด และ invoke ถัดไปต่อจาก count เดิม</>}
        snippet="pruneFull"
      />
      <Error
        id="76-014"
        section={KEEP}
        phase="watchout"
        title={<>prune แล้วย้อนใบเก่าไม่ได้</>}
        symptom={<>replay หรือ fork (Part 43) ต้องใช้ใบเก่า</>}
        cause={<>prune เก็บแค่ใบล่าสุด ใบอื่นหายทั้งใบ</>}
        fix={<>สำเนา thread หรือ DB ก่อน prune ถ้ายังต้องย้อน</>}
        visual={<Drawer state="keep" highlight="history" />}
      />
      <Output
        id="76-015"
        section={KEEP}
        phase="watchout"
        title={<>ผลจริง: ประวัติเหลือใบเดียว</>}
        body={<>ใบเก่าที่หายไปทำให้ <C>getState</C> และ replay ใช้ใบนั้นไม่ได้</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="history"
      />
      <Error
        id="76-016"
        section={KEEP}
        phase="watchout"
        title={<>ส่ง string แทน array</>}
        symptom={<>เรียก <C>prune</C> แล้วได้ error ทันที</>}
        cause={<>ส่ง <C>threadId</C> เดี่ยว ๆ ทั้งที่ฟังก์ชันรับเป็นรายการ</>}
        fix={<>ห่อด้วย <C>[ ]</C> ทุกครั้ง แม้มี thread เดียว</>}
      />
      <Output
        id="76-017"
        section={KEEP}
        phase="watchout"
        title={<>ผลจริง: error บอกสาเหตุตรง ๆ</>}
        body={<>ข้อความบอกว่า <C>threadIds</C> ต้องเป็น array ไม่ใช่ string</>}
        notice={PROBE}
        snippet="pruneLine"
      />

      {/* ---------------- Topic 3: delete + the routine ---------------- */}
      <Topic
        id="76-018"
        section={DELETE}
        topic="delete"
        title={<>prune delete: ลบทั้ง thread</>}
        body={<>โยนทุกใบ ไม่เก็บใบล่าสุด</>}
        visual={<Drawer state="delete" />}
      />
      <Explain
        id="76-019"
        section={DELETE}
        phase="know"
        title={<>delete ลบทั้งสามตาราง</>}
        body={<>ต่างจาก <C>keep_latest</C> ที่ยังเก็บใบล่าสุด; <C>delete</C> ลบ checkpoints, blobs และ writes ใน transaction เดียว</>}
      />
      <Compare
        id="76-020"
        section={DELETE}
        phase="parts"
        title={<>deleteThread หรือ prune delete</>}
        left={<><B>deleteThread(id)</B> ทีละ thread</>}
        right={<><B>prune([...], delete)</B> หลาย thread ในคำสั่งเดียว</>}
        takeaway={<>ผลเหมือนกัน: สามตารางหายทั้งชุด</>}
      />
      <Explain
        id="76-021"
        section={DELETE}
        phase="parts"
        title={<>prune แตะเฉพาะ thread ในรายชื่อ</>}
        body={<>thread ที่ไม่อยู่ในรายชื่อไม่ถูกแตะ; รายชื่อมาจากตารางของแอป หรือ <C>SELECT DISTINCT thread_id</C></>}
        visual={<PruneList />}
      />
      <Explain
        id="76-022"
        section={DELETE}
        phase="parts"
        title={<>ไม่มีโหมดเก็บตามเวลา</>}
        body={<>มีแค่ <C>keep_latest</C> กับ <C>delete</C>; <C>cron</C> (ตัวตั้งเวลา) รันทุกคืน แล้วโค้ดเลือกให้แต่ละ thread</>}
        visual={<Nightly />}
      />
      <Example
        id="76-023"
        section={DELETE}
        phase="example"
        title={<>คำสั่งเดียว: 0 checkpoints</>}
        body={<>หลังลบแล้วปิด client กับ saver ต่อท้าย</>}
        snippet="deleteFull"
        highlight={[[2, 2]]}
      />
      <Error
        id="76-024"
        section={DELETE}
        phase="watchout"
        title={<>ลบเองด้วย SQL: เหลือขยะ</>}
        symptom={<>checkpoints ว่าง แต่ blobs กับ writes ยังอยู่</>}
        cause={<>ลบตารางเดียว ไม่ได้ลบอีกสองตาราง</>}
        fix={<>ใช้ <C>prune</C> หรือ <C>deleteThread</C> ให้จบในคำสั่งเดียว</>}
        visual={<Drawer state="manual" highlight="leftover" />}
      />
      <Output
        id="76-025"
        section={DELETE}
        phase="watchout"
        title={<>ผลจริงหลังลบด้วย SQL</>}
        body={<>thread เริ่มใหม่จาก count 1 และ blobs โตขึ้นอีก — ขยะเก่ายังกินที่</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="manualSql"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="76-026"
        section="Closing"
        title={<>keep_latest หรือ delete</>}
        left={<><B>keep_latest</B> เก็บใบล่าสุด: คุยต่อได้ ย้อนไม่ได้</>}
        right={<><B>delete</B> ลบทั้ง thread: คืนที่ กู้ไม่ได้</>}
        takeaway={<>เลือกตามนโยบาย แล้วตั้งเวลาให้รันเอง</>}
      />
      <Summary
        id="76-027"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อ่านสามตาราง: <C>checkpoints</C>, blobs, writes</>,
          <><C>keep_latest</C>: เก็บใบล่าสุด ประวัติหาย</>,
          <><C>delete</C>/<C>deleteThread</C>: ลบทั้ง thread</>,
          <>ตั้งเวลา prune; ต่อไป Part 77</>,
        ]}
      />
      <Sources
        id="76-028"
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
