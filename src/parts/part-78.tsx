import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { OrderSheet, ThreadDrawer, ToolLane } from '../visuals/part-78';
import { listings, meta, outputs, topics } from './part-78.data';

const SCHEMA = 'ประกาศช่องของเรา: stateSchema';
const READ = 'tool อ่าน state: runtime.state';
const DRAWER = 'state ถูกจำในลิ้นชักของ thread';

export default function Part78() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="78-001"
        section="Opening"
        title={<>custom state: ให้ agent จำข้อมูลผู้ใช้</>}
        body={<>จบ Part นี้ คุณประกาศช่องของตัวเองใน state ของ thread ให้ tool เปิดอ่านได้ และรู้ว่าค่าไปเก็บที่ไหน</>}
      />
      <Explain
        id="78-002"
        section="Opening"
        title={<>แฟ้มของ thread มีช่องเดียว: messages</>}
        body={<>state ของ thread เก็บอยู่ในลิ้นชัก (Part 19) มีช่องเดียวคือ <C>messages</C> — <C>userId</C>/<C>plan</C> ไม่มีที่เก็บ ต้องพิมพ์ซ้ำทุกครั้ง</>}
        visual={<OrderSheet step="messages" highlight="messages" />}
      />
      <Explain
        id="78-003"
        section="Opening"
        title={<>Part นี้: เราเพิ่มช่องของเราเอง</>}
        body={<>ประกาศ <C>stateSchema</C> บอก agent ว่าแฟ้มใบนี้มีช่องเพิ่ม — <C>userId</C>, <C>plan</C>, <C>conversationCount</C> — แล้วค่าเหล่านี้จะถูกจำไปกับโต๊ะนั้น</>}
        visual={<OrderSheet step="added" />}
      />

      {/* ---------------- Topic 1: stateSchema ---------------- */}
      <Topic
        id="78-004"
        section={SCHEMA}
        topic="schema"
        title={<>ประกาศช่องของเรา: stateSchema</>}
        body={<>ช่องใหม่พิมพ์ด้วย zod แล้วประกาศที่ createAgent</>}
        visual={<OrderSheet step="defaults" />}
      />
      <Code
        id="78-005"
        section={SCHEMA}
        phase="know"
        title={<>ช่องใหม่ประกาศเป็น z.object</>}
        body={<>เหมือน schema ที่เขียนใน Part 35 — ชื่อช่อง ชนิด และ <C>.default()</C>; คราวนี้เอามาเป็น state ของ agent</>}
        snippet="lesson"
        lines={[[17, 21]]}
      />
      <Explain
        id="78-006"
        section={SCHEMA}
        phase="parts"
        title={<>แต่ละช่องมีชนิด และมีค่าเริ่มต้น</>}
        body={<><C>z.string()</C> ข้อความ · <C>z.enum([&quot;free&quot;,&quot;pro&quot;])</C> เลือกหนึ่ง · <C>z.number()</C> ตัวเลข; <C>.default()</C> คือค่าที่ใช้เมื่อไม่มีใครส่งมา</>}
        visual={<OrderSheet step="defaults" />}
      />
      <Code
        id="78-007"
        section={SCHEMA}
        phase="parts"
        title={<>ประกาศ stateSchema ที่ createAgent</>}
        body={<>วางไว้ที่เดียวกับ model, tools, checkpointer — agent จึงรู้ว่าแฟ้มมีช่องเหล่านี้เพิ่มจาก <C>messages</C></>}
        snippet="lesson"
        lines={[[38, 41], [43, 45]]}
        highlight={[[43, 43]]}
      />
      <Explain
        id="78-008"
        section={SCHEMA}
        phase="parts"
        title={<>invoke ครั้งแรกเขียนค่าลงช่อง</>}
        body={<>ส่ง <C>userId</C>/<C>plan</C>/<C>conversationCount</C> ไปพร้อม <C>messages</C>; ชื่อที่ไม่ได้ประกาศไว้จะถูกเมินเงียบ ๆ (Part 35)</>}
        visual={<OrderSheet step="sent" />}
      />
      <Example
        id="78-009"
        section={SCHEMA}
        phase="example"
        title={<>ผลจริง: แฟ้มมี 4 ช่อง</>}
        body={<>หลัง <C>invoke</C> ครั้งเดียว <C>getState</C> (Part 20) เปิดแฟ้มออกมาดู เห็นช่องใหม่ครบทั้งสาม</>}
        snippet="drawer"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Compare
        id="78-010"
        section={SCHEMA}
        phase="watchout"
        title={<>ชนิดต้องตรง แต่ไม่ส่งก็ได้</>}
        left={<><C>plan: &quot;gold&quot;</C> → <C>Validation failed</C> แล้วหยุดก่อนถึงครัว</>}
        right={<>ไม่ส่ง <C>plan</C> → ได้ <C>free</C> จาก <C>.default()</C></>}
        takeaway={<>ผิดชนิด = หยุด · ไม่ส่ง = ค่าเริ่มต้น</>}
      />

      {/* ---------------- Topic 2: the tool reads it ---------------- */}
      <Topic
        id="78-011"
        section={READ}
        topic="read"
        title={<>tool อ่าน state: runtime.state</>}
        body={<>ครัวไม่เห็นแฟ้ม — tool อ่านแล้วเล่าเป็นข้อความ</>}
        visual={<ToolLane step="back" />}
      />
      <Explain
        id="78-012"
        section={READ}
        phase="know"
        title={<>ครัวไม่เคยเปิดแฟ้มเอง</>}
        body={<>ครัวเห็นแค่ <C>messages</C> ที่ส่งไป ถ้าอยากให้ครัวรู้ค่าในช่อง ต้องมี tool เปิดแฟ้มแล้วคืนค่าเป็นข้อความ</>}
        visual={<ToolLane step="gap" />}
      />
      <Code
        id="78-013"
        section={READ}
        phase="know"
        title={<>ฟังก์ชันที่เปิดแฟ้ม</>}
        body={<>tool นี้ไม่รับ argument จากครัว แต่ได้ <C>runtime</C> เป็นพารามิเตอร์ตัวที่สอง ซึ่ง LangChain ใส่ให้เอง</>}
        snippet="lesson"
        lines={[[23, 30]]}
        highlight={[[24, 24]]}
      />
      <Explain
        id="78-014"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 1: runtime พร้อมชนิดของแฟ้ม</>}
        body={<><C>ToolRuntime&lt;typeof stateSchema&gt;</C> บอก TS ว่าแฟ้มมีช่องอะไร — และกล่องนี้ไม่ถูกส่งให้ครัว</>}
        visual={<ToolLane step="param" highlight="param" />}
      />
      <Explain
        id="78-015"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 2: runtime.state คือแฟ้มทั้งใบ</>}
        body={<>ในแฟ้มมี <C>messages</C> ของ thread อยู่ด้วย ไม่ใช่แค่สามช่องของเรา — อ่านทีละช่องตามชื่อ</>}
        visual={<ToolLane step="read" highlight="state" />}
      />
      <Explain
        id="78-016"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 3: คืนกลับเป็นข้อความก้อนเดียว</>}
        body={<><C>JSON.stringify</C> รวมสามช่องเป็น string ก้อนเดียว; ครัวได้แค่นี้ ไม่เคยเห็นแฟ้ม</>}
        visual={<ToolLane step="back" highlight="string" />}
      />
      <Output
        id="78-017"
        section={READ}
        phase="example"
        title={<>ผลจริง: ครัวเล่าค่าในแฟ้ม</>}
        body={<>โมเดลอ่าน JSON จาก tool แล้วตอบเป็นคำพูด ค่าเดิมทั้งสามช่อง</>}
        snippet="lessonFirst"
        notice={<>ผลจริง lesson 84 (ตัดบางบรรทัด)</>}
      />
      <Error
        id="78-018"
        section={READ}
        phase="watchout"
        title={<>ลืมประกาศ schema: tool เห็นแต่ messages</>}
        symptom={<><C>userId</C> เป็น <C>undefined</C> → ส่ง <C>{'{}'}</C> กลับ</>}
        cause={<>ช่องที่ไม่ได้ประกาศไม่มีอยู่ในแฟ้ม</>}
        fix={<>ประกาศทุกช่องที่ tool จะอ่าน</>}
        visual={<ToolLane step="read" danger />}
      />
      <Output
        id="78-019"
        section={READ}
        phase="watchout"
        title={<>ของจริงเมื่อไม่ได้ประกาศ schema</>}
        body={<>keys มีแค่ <C>messages</C> ครัวจึงตอบว่า custom state ว่างเปล่า</>}
        snippet="probeA"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดท้ายบรรทัด</>}
      />

      {/* ---------------- Topic 3: the drawer keeps it ---------------- */}
      <Topic
        id="78-020"
        section={DRAWER}
        topic="drawer"
        title={<>state ถูกจำในลิ้นชักของ thread</>}
        body={<>รอบสองไม่ต้องส่งซ้ำ — แต่ไม่มีใครนับให้</>}
        visual={<ThreadDrawer step="open" />}
      />
      <Explain
        id="78-021"
        section={DRAWER}
        phase="know"
        title={<>รอบสองไม่ต้องส่งค่าซ้ำ</>}
        body={<><C>thread_id</C> เดิม + <C>checkpointer</C> = หยิบแฟ้มใบเดิมมาใช้; ต่างจาก <C>context</C> ที่ต้องยื่นใหม่ทุกครั้ง (Part 22)</>}
        visual={<ThreadDrawer step="second" />}
      />
      <Code
        id="78-022"
        section={DRAWER}
        phase="know"
        title={<>รอบสองส่งแค่ messages</>}
        body={<>config กับ <C>thread_id</C> เดิม ไม่มี userId/plan/count ในใบสั่ง</>}
        snippet="lesson"
        lines={[[63, 66]]}
        highlight={[[64, 64]]}
      />
      <Explain
        id="78-023"
        section={DRAWER}
        phase="parts"
        title={<>ชิ้นที่ 1: checkpointer คือลิ้นชัก</>}
        body={<>ตัวเดียวกับ Part 19/41 — ไม่มีลิ้นชัก ไม่มีที่เก็บ รอบสองจึงเริ่มจากค่าเริ่มต้น <C>guest</C>/<C>free</C>/<C>0</C></>}
        visual={<ThreadDrawer step="lost" />}
      />
      <Explain
        id="78-024"
        section={DRAWER}
        phase="parts"
        title={<>ชิ้นที่ 2: thread_id คือเลขช่องของโต๊ะ</>}
        body={<><C>thread_id</C> เดิม = หยิบแฟ้มใบเดิม; <C>thread_id</C> ใหม่ = เริ่มแฟ้มใบใหม่</>}
        visual={<ThreadDrawer step="second" highlight="threadid" />}
      />
      <Explain
        id="78-025"
        section={DRAWER}
        phase="parts"
        title={<>ชิ้นที่ 3: getState เปิดดูของจริง</>}
        body={<>Part 20 — เห็นทั้ง <C>messages</C> และช่องของเรา โดยไม่เรียกครัวเลย</>}
        visual={<ThreadDrawer step="open" />}
      />
      <Output
        id="78-026"
        section={DRAWER}
        phase="example"
        title={<>ผลจริง: รอบสองได้ค่าเดิม</>}
        body={<>second ตอบค่าเดิมทั้งสาม และ state ที่บันทึกยังเป็น 1 — ไม่มีใครนับเพิ่ม</>}
        snippet="lessonSecond"
        notice={<>ผลจริง lesson 84 (ตัดบางบรรทัด)</>}
      />
      <Error
        id="78-027"
        section={DRAWER}
        phase="watchout"
        title={<>state เก็บค่า ไม่ได้นับให้</>}
        symptom={<>อ่าน <C>conversationCount</C> ได้ <C>[ 1, 1, 1 ]</C></>}
        cause={<>state เก็บค่าที่เขียนไว้ ไม่ได้คำนวณเอง</>}
        fix={<>ด่าน <C>beforeModel</C> เขียน +1 (Part 27)</>}
        visual={<ThreadDrawer step="stuck" />}
      />
      <Example
        id="78-028"
        section={DRAWER}
        phase="watchout"
        title={<>ด่านที่เขียนให้: +1 ทุกรอบ</>}
        body={<>แนบที่ <C>middleware</C> ของ <C>createAgent</C>; <C>beforeModel</C> เขียน <C>conversationCount</C> เป็นค่าเดิม + 1</>}
        snippet="counter"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="78-029"
        section="Closing"
        title={<>เก็บใน state หรือยื่นเป็น context</>}
        left={<><B>state</B> — อยู่กับ thread และไม่ต้องส่งซ้ำ</>}
        right={<><B>context</B> — อยู่กับการเรียกครั้งนี้ ต้องยื่นทุกครั้ง</>}
        takeaway={<>เลือกตามอายุของข้อมูล</>}
      />
      <Summary
        id="78-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ <C>stateSchema</C> + <C>.default()</C></>,
          <>ส่งค่าที่ <C>invoke</C> · tool อ่าน <C>runtime.state</C></>,
          <><C>checkpointer</C> จำให้ · ไม่นับให้เอง</>,
          <>ต่อไป Part 79: content blocks</>,
        ]}
      />
      <Sources
        id="78-031"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain: Agents — Agent state, Invocation, thread_id กับ context (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/short-term-memory">LangChain: Short-term memory — Customizing agent memory ด้วย stateSchema (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain: Tools — Short-term memory (State), runtime ถูกซ่อนจากโมเดล (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom">LangChain: Custom middleware — State updates จาก hook (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/persistence">LangGraph: Persistence — checkpointers เก็บ state ของ thread (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
