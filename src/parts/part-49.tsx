import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { PartsMap, StoreCabinet, TableDrawers } from '../visuals/part-49';
import { listings, meta, outputs, topics } from './part-49.data';

const ADDRESS = 'namespace: ที่อยู่ของความจำ';
const READ = 'put กับ search: เขียนแล้วอ่าน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part49() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="49-001"
        section="Opening"
        title={<>store: ความจำข้าม thread</>}
        body={<>จบ Part นี้ คุณเก็บความจำไว้นอก thread และดึงกลับมาได้</>}
      />
      <Explain
        id="49-002"
        section="Opening"
        title={<>Part 19–20, 41: ลิ้นชักแยกตามเลขโต๊ะ</>}
        body={<>checkpointer ผูกกับ <C>thread_id</C> (เลขโต๊ะ) และติดกับกราฟตอน <C>compile</C> — โต๊ะใหม่ได้ลิ้นชักว่าง</>}
        visual={<TableDrawers step="separate" />}
      />
      <Explain
        id="49-003"
        section="Opening"
        title={<>store: ตู้กลางที่ทุกโต๊ะเปิดได้</>}
        body={<>store เก็บข้อมูลที่เราเลือกไว้นอกแฟ้มออเดอร์ — โต๊ะไหนก็อ่านได้ถ้ารู้ที่อยู่ของความจำ; <C>InMemoryStore</C> อยู่ใน RAM</>}
        visual={<TableDrawers step="shared" />}
      />
      <Output
        id="49-004"
        section="Opening"
        title={<>ของจริง: โต๊ะใหม่ก็อ่านความจำเดิม</>}
        body={<>โต๊ะ 2 ยังไม่มีแฟ้มออเดอร์ แต่เปิดตู้แล้วเจอความจำที่โต๊ะ 1 เก็บไว้</>}
        snippet="crossThread"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 1: namespace ---------------- */}
      <Topic id="49-005" section={ADDRESS} title={<>namespace: ที่อยู่ของความจำ</>} body={<>ชั้นไหน ซองอะไร</>} visual={<StoreCabinet step="tree" />} />
      <Explain
        id="49-006"
        section={ADDRESS}
        phase="know"
        title={<>ความจำหนึ่งใบมีที่อยู่สามชั้น</>}
        body={<>namespace = path ของชั้น, key = ป้ายซอง, value = ของในซอง</>}
        visual={<StoreCabinet step="path" />}
      />
      <Code
        id="49-007"
        section={ADDRESS}
        phase="know"
        title={<>เขียนที่อยู่ลงโค้ด</>}
        body={<>สร้างตู้ แล้ววางสองซองใน namespace เดียวกัน — put ไม่พิมพ์อะไรออกมา</>}
        snippet="lesson"
        lines={[[1, 1], [12, 16]]}
        highlight={[[15, 16]]}
      />
      <Explain
        id="49-008"
        section={ADDRESS}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของที่อยู่</>}
        body={<>namespace, key และ value — แยกให้เห็นทีละชั้น</>}
        visual={<PartsMap steps={['1 namespace: path ของชั้น', '2 key: ป้ายซอง', '3 value: ของในซอง']} />}
      />
      <Explain
        id="49-009"
        section={ADDRESS}
        phase="parts"
        title={<>ชิ้นที่ 1: namespace คือ path</>}
        body={<><C>array</C> ของ <C>string</C> ยาวเท่าไรก็ได้ เช่น <C>{'["user-1","memories"]'}</C> — มักเริ่มด้วย user id</>}
        visual={<StoreCabinet step="ns" />}
      />
      <Explain
        id="49-010"
        section={ADDRESS}
        phase="parts"
        title={<>ชิ้นที่ 2: key คือป้ายซอง</>}
        body={<>ไม่ซ้ำภายใน namespace เดียวกัน — put key เดิมซ้ำคือเปลี่ยนป้ายซองเดิม ไม่ใช่เพิ่มซองใหม่</>}
        visual={<StoreCabinet step="key" />}
      />
      <Explain
        id="49-011"
        section={ADDRESS}
        phase="parts"
        title={<>ชิ้นที่ 3: value คือของในซอง</>}
        body={<>object JSON อะไรก็ได้ เช่น <C>{'{ food: … }'}</C> — จะมีกี่ช่องก็ได้</>}
        visual={<StoreCabinet step="value" />}
      />

      {/* ---------------- Topic 2: put + search ---------------- */}
      <Topic id="49-012" section={READ} title={<>put กับ search: เขียนแล้วอ่าน</>} body={<>หย่อนซองลงตู้ แล้วเปิดดูทั้งชั้น</>} visual={<StoreCabinet step="write" />} />
      <Explain
        id="49-013"
        section={READ}
        phase="know"
        title={<>put เขียน, search อ่าน</>}
        body={<><C>put(namespace, key, value)</C> วางซอง; <C>search(namespace, {'{ limit }'})</C> คืนรายการซอง — ทั้งคู่ต้อง await</>}
        visual={<StoreCabinet step="trace" />}
      />
      <Explain
        id="49-014"
        section={READ}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ put/search</>}
        body={<>put, search และรูปร่างของสิ่งที่ได้กลับมา</>}
        visual={<PartsMap steps={['1 put: เขียน/ทับซอง', '2 search: เปิดดูทั้งชั้น', '3 ของที่ได้กลับมา']} />}
      />
      <Explain
        id="49-015"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 1: put เขียนหรือทับ</>}
        body={<>คืน <C>{'Promise<void>'}</C> ไม่มีอะไรพิมพ์; key เดิม = เปลี่ยนของในซองเดิม ไม่เพิ่มซอง</>}
        visual={<StoreCabinet step="put" />}
      />
      <Explain
        id="49-016"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 2: search เปิดดูทั้งชั้น</>}
        body={<>คืน array ของ item สูงสุด <C>limit</C> — เกินถูกตัดเงียบ; namespace ครอบชั้นใต้มัน (prefix)</>}
        visual={<StoreCabinet step="search" />}
      />
      <Explain
        id="49-017"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 3: หน้าตาของ item</>}
        body={<><C>value</C>, <C>key</C>, <C>namespace</C>, <C>createdAt</C>, <C>updatedAt</C> — <C>score</C> เป็น undefined</>}
        visual={<StoreCabinet step="item" />}
      />
      <Example
        id="49-018"
        section={READ}
        phase="example"
        title={<>ตัวอย่างจริง: สองซองในตู้</>}
        body={<>ต่อจากที่สร้าง store: put สองซองแล้ว search — console.log พิมพ์ item ทั้งสองใบ</>}
        snippet="run"
        lines={[[15, 20]]}
        highlight={[[18, 18]]}
        notice={<>ผลรันจริงจากบทเรียน — ตัด namespace/เวลา/score (…)</>}
      />
      <Explain
        id="49-019"
        section={READ}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดง่าย</>}
        body={<>2 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="49-020"
        section={READ}
        phase="watchout"
        title={<>ทุกคนใช้ namespace เดียวกัน</>}
        symptom={<>search เห็นความจำของคนอื่น</>}
        cause={<>ไม่มี user id ใน namespace</>}
        fix={<>ใส่ user id เป็นชั้นแรกของ namespace</>}
        visual={<StoreCabinet step="mixed" />}
      />
      <Output
        id="49-021"
        section={READ}
        phase="watchout"
        title={<>ของจริง: ได้ทั้งสองคน</>}
        body={<><C>{'search(["memories"])'}</C> คืนความจำของ user-1 กับ user-2 ปนกัน</>}
        snippet="sharedNamespace"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="49-022"
        section={READ}
        phase="watchout"
        title={<>search({'{ query }'}) โดยไม่มี index</>}
        symptom={<>ได้ทุกใบ ไม่ตรงความหมาย</>}
        cause={<>ไม่มี index (ตัวช่วยค้น) — query ถูกเมิน</>}
        fix={<>กรองเอง หรือทำ index ก่อน (Part 50)</>}
        visual={<StoreCabinet step="query" />}
      />
      <Output
        id="49-023"
        section={READ}
        phase="watchout"
        title={<>ของจริง: query ถูกเมิน</>}
        body={<>ถามหาอาหาร แต่ได้กาแฟมาด้วย — score undefined ทั้งคู่</>}
        snippet="queryNoIndex"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดเวลา/namespace (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="49-024"
        section="Closing"
        title={<>checkpointer กับ store</>}
        left={<><B>checkpointer</B>: แฟ้มออเดอร์ของ thread เดียว</>}
        right={<><B>store</B>: key-value ข้าม thread</>}
        takeaway={<>ใช้คู่กัน: checkpointer จำบทสนทนา, store จำข้อเท็จจริง</>}
      />
      <Compare
        id="49-025"
        section="Closing"
        title={<>ตู้จริงกับ InMemoryStore</>}
        left={<><B>ตู้จริง</B>: ปิดร้านแล้วยังอยู่</>}
        right={<><B>InMemoryStore</B>: RAM, ปิดโปรเซสหาย</>}
        takeaway={<>ของจริงใช้ store บนดิสก์ — Part 50</>}
      />
      <Summary
        id="49-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เก็บความจำข้าม thread ด้วย store</>,
          <>namespace + key บอกที่อยู่; put/search</>,
          <>ระวัง namespace ปนกัน, query ไม่มี index</>,
          <>ต่อไป Part 50: sqlite-vec</>,
        ]}
      />
      <Sources
        id="49-027"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph docs: Persistence — checkpointer vs store (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/stores">LangGraph docs: Stores — namespace, put, search, item, InMemoryStore (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/web/InMemoryStore">LangGraph API reference: InMemoryStore — put, search, get (reference.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/long-term-memory">LangChain docs: Long-term memory — namespace like a folder, key like a file name (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
