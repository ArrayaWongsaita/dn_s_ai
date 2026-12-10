import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { AddressCabinet, ItemCard, StoreActions, ThreadDrawers } from '../visuals/part-49';
import { listings, meta, outputs, topics } from './part-49.data';

const ADDRESS = 'namespace: ที่อยู่ของความจำ';
const READWRITE = 'put กับ search: เขียนแล้วอ่าน';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part49() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="49-001"
        section="Opening"
        title={<>store: ความจำข้าม thread</>}
        body={<>จบ Part นี้ คุณเก็บความจำไว้นอก thread และให้ thread อื่นอ่านต่อได้</>}
      />
      <Explain
        id="49-002"
        section="Opening"
        title={<>โต๊ะใหม่ไม่รู้เรื่องที่โต๊ะเก่าคุยกัน</>}
        body={<>checkpointer (Part 41) เก็บแฟ้มแยกตาม <C>thread_id</C> — เริ่ม thread ใหม่ก็ได้แฟ้มว่าง</>}
        visual={<ThreadDrawers step="separate" />}
      />
      <Explain
        id="49-003"
        section="Opening"
        title={<>store: ตู้กลางที่ทุก thread เปิดได้</>}
        body={<>เก็บข้อมูลที่เราเลือกไว้นอกแฟ้มออเดอร์ ใครถือที่อยู่ก็เปิดอ่านได้ — Part นี้ใช้ <C>InMemoryStore</C> ซึ่งอยู่ใน RAM</>}
        visual={<ThreadDrawers step="shared" />}
      />
      <Output
        id="49-004"
        section="Opening"
        title={<>โต๊ะ 2 อ่านความจำของโต๊ะ 1 ได้</>}
        body={<>โต๊ะ 2 ยังไม่เคยรันอะไรเลย แต่เปิดตู้แล้วเจอความจำที่โต๊ะ 1 เก็บไว้</>}
        snippet="crossThread"
        notice={PROBE}
      />

      {/* ---------------- Topic 1: the address ---------------- */}
      <Topic
        id="49-005"
        section={ADDRESS}
        topic="address"
        title={<>namespace: ที่อยู่ของความจำ</>}
        body={<>ชั้นไหน ซองอะไร</>}
        visual={<AddressCabinet step="tree" />}
      />
      <Explain
        id="49-006"
        section={ADDRESS}
        phase="know"
        title={<>ตู้เดียวมีของของทุกคน</>}
        body={<>ถ้าไม่บอกว่าซองอยู่ชั้นไหน store ก็คืนทุกซองปนกัน — ต้องมีที่อยู่ตั้งแต่แรก</>}
        visual={<AddressCabinet step="mixed" />}
      />
      <Explain
        id="49-007"
        section={ADDRESS}
        phase="know"
        title={<>ที่อยู่ของความจำมีสามชั้น</>}
        body={<><C>namespace</C> = path ของชั้น, <C>key</C> = ป้ายซอง, <C>value</C> = ของในซอง</>}
        visual={<AddressCabinet step="path" />}
      />
      <Code
        id="49-008"
        section={ADDRESS}
        phase="know"
        title={<>เขียนที่อยู่ลงโค้ด</>}
        body={<>สร้างตู้ ตั้ง <C>namespace</C> แล้ววางสองซอง — <C>put</C> ไม่พิมพ์อะไรออกมา</>}
        snippet="lesson"
        lines={[[1, 1], [12, 16]]}
        highlight={[[13, 13]]}
      />
      <Explain
        id="49-009"
        section={ADDRESS}
        phase="parts"
        title={<>namespace คือ path ของชั้น</>}
        body={<><C>array</C> ของ <C>string</C> ยาวเท่าไรก็ได้ เช่น <C>{'["user-1", "memories"]'}</C> — มักเริ่มด้วย user id</>}
        visual={<AddressCabinet step="ns" />}
      />
      <Explain
        id="49-010"
        section={ADDRESS}
        phase="parts"
        title={<>key คือป้ายซอง</>}
        body={<>ป้ายของความจำหนึ่งใบ — ตั้งให้ไม่ซ้ำใน <C>namespace</C> เดียวกัน</>}
        visual={<AddressCabinet step="key" />}
      />
      <Explain
        id="49-011"
        section={ADDRESS}
        phase="parts"
        title={<>value คือของในซอง</>}
        body={<>object JSON อะไรก็ได้ จะมีกี่ช่องก็ได้</>}
        visual={<AddressCabinet step="value" />}
      />

      {/* ---------------- Topic 2: put + search ---------------- */}
      <Topic
        id="49-012"
        section={READWRITE}
        topic="readwrite"
        title={<>put กับ search: เขียนแล้วอ่าน</>}
        body={<>หย่อนซองลงตู้ แล้วเปิดดูทั้งชั้น</>}
        visual={<StoreActions step="both" />}
      />
      <Explain
        id="49-013"
        section={READWRITE}
        phase="know"
        title={<>put เขียน, search อ่าน</>}
        body={<><C>{'put(namespace, key, value)'}</C> วางซอง; <C>{'search(namespace, { limit })'}</C> คืน array — ทั้งคู่ต้อง <C>await</C></>}
        visual={<Flow steps={['put', 'store', 'search']} />}
      />
      <Explain
        id="49-014"
        section={READWRITE}
        phase="parts"
        title={<>put เขียนหรือทับซองเดิม</>}
        body={<>คืน <C>{'Promise<void>'}</C> ไม่มีอะไรพิมพ์; <C>key</C> เดิม = เปลี่ยนของในซอง ไม่เพิ่มซอง</>}
        visual={<StoreActions step="put" />}
      />
      <Explain
        id="49-015"
        section={READWRITE}
        phase="parts"
        title={<>search เปิดดูทั้งชั้น</>}
        body={<>คืน array ของ <C>item</C> สูงสุด <C>limit</C> — เกินถูกตัดเงียบ; <C>namespace</C> เป็น prefix ชั้นใต้ก็นับด้วย</>}
        visual={<StoreActions step="search" />}
      />
      <Explain
        id="49-016"
        section={READWRITE}
        phase="parts"
        title={<>หน้าตาของ item</>}
        body={<><C>value</C>, <C>key</C>, <C>namespace</C>, <C>createdAt</C>, <C>updatedAt</C> — <C>score</C> เป็น <C>undefined</C></>}
        visual={<ItemCard />}
      />
      <Example
        id="49-017"
        section={READWRITE}
        phase="example"
        title={<>รันจริง: สองซองในตู้</>}
        body={<>put สองซองแล้ว search — <C>console.log</C> พิมพ์ item ทั้งสองใบ</>}
        snippet="run"
        lines={[[15, 20]]}
        highlight={[[18, 18]]}
        notice={<>ผลรันจริงของบทเรียน — ตัด namespace/เวลา/score (…)</>}
      />
      <Error
        id="49-018"
        section={READWRITE}
        phase="watchout"
        title={<>ทุกคนใช้ namespace เดียวกัน</>}
        symptom={<>search เห็นความจำของคนอื่น</>}
        cause={<>ไม่มี user id ใน <C>namespace</C></>}
        fix={<>ใส่ user id เป็นชั้นแรกของ <C>namespace</C></>}
      />
      <Output
        id="49-019"
        section={READWRITE}
        phase="watchout"
        title={<>ของจริง: ได้ทั้งสองคน</>}
        body={<><C>{'search(["memories"])'}</C> คืนความจำของ user-1 กับ user-2 ปนกัน</>}
        snippet="sharedNamespace"
        notice={PROBE}
      />
      <Error
        id="49-020"
        section={READWRITE}
        phase="watchout"
        title={<>query ที่ไม่มี index</>}
        symptom={<>ได้ทุกใบ ไม่ตรงความหมาย</>}
        cause={<><C>{'search({ query })'}</C> ถูกเมิน — store ไม่มี index ให้ค้น</>}
        fix={<>กรองเอง หรือทำ index ก่อน (Part 50)</>}
      />
      <Output
        id="49-021"
        section={READWRITE}
        phase="watchout"
        title={<>ของจริง: query ถูกเมิน</>}
        body={<>ถามหาอาหาร แต่ได้กาแฟมาด้วย — <C>score</C> <C>undefined</C> ทั้งคู่</>}
        snippet="queryNoIndex"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) — ตัดเวลา/namespace (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="49-022"
        section="Closing"
        title={<>checkpointer กับ store</>}
        left={<><B>checkpointer</B>: แฟ้มออเดอร์ของ thread เดียว</>}
        right={<><B>store</B>: key-value ข้าม thread</>}
        takeaway={<>ใช้คู่กัน: checkpointer จำบทสนทนา, store จำข้อเท็จจริง</>}
      />
      <Compare
        id="49-023"
        section="Closing"
        title={<>ตู้จริงกับ InMemoryStore</>}
        left={<><B>ตู้จริง</B>: ปิดร้านแล้วยังอยู่</>}
        right={<><B>InMemoryStore</B>: RAM, ปิดโปรเซสหาย</>}
        takeaway={<>ของจริงใช้ store บนดิสก์ — Part 50</>}
      />
      <Summary
        id="49-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>store เก็บข้าม thread</>,
          <>namespace + key = ที่อยู่</>,
          <>put เขียน, search อ่าน</>,
          <>ระวัง namespace ปนกัน</>,
          <>query ไม่มี index = ได้ทุกใบ</>,
        ]}
      />
      <Sources
        id="49-025"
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
