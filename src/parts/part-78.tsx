import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { StateSheet, ThreadDrawer, ToolRead } from '../visuals/part-78';
import { listings, meta, outputs, topics } from './part-78.data';

const SCHEMA = 'ประกาศช่องของเรา: stateSchema';
const READ = 'tool อ่าน state: runtime.state';
const DRAWER = 'state ถูกจำในลิ้นชักของ thread';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part78() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="78-001"
        section="Opening"
        title={<>custom state: ให้ agent จำข้อมูลผู้ใช้</>}
        body={<>จบ Part นี้ คุณประกาศช่องของตัวเองใน state ให้ tool อ่าน และรู้ว่าค่าไปเก็บที่ไหน</>}
      />
      <Explain
        id="78-002"
        section="Opening"
        title={<>ลิ้นชักเก็บแฟ้มออเดอร์ของแต่ละโต๊ะไว้ทั้งใบ</>}
        body={<>agent เก็บ state ของ thread ไว้ในลิ้นชัก (Part 19) แฟ้มนั้นมีช่องเดียว: <C>messages</C> คือบทสนทนาทั้งหมด</>}
        visual={<StateSheet step="file" />}
      />
      <Explain
        id="78-003"
        section="Opening"
        title={<>เราอยากเก็บข้อมูลผู้ใช้ไปกับโต๊ะนั้นด้วย</>}
        body={<>ใครคุยอยู่ แพ็กเกจอะไร — ครัวตอบจากแฟ้มไม่ได้ เพราะในแฟ้มมีแต่ข้อความ Part นี้เพิ่มช่องพวกนั้น</>}
        visual={<StateSheet step="fields" />}
      />

      {/* ---------------- Topic 1: stateSchema ---------------- */}
      <Topic
        id="78-004"
        section={SCHEMA}
        topic="schema"
        title={<>ประกาศช่องของเรา: stateSchema</>}
        body={<>พิมพ์ช่องเพิ่มด้วย zod</>}
        visual={<StateSheet step="fields" />}
      />
      <Explain
        id="78-005"
        section={SCHEMA}
        phase="know"
        title={<>state คือแฟ้มออเดอร์ของ thread หนึ่งใบ</>}
        body={<>ลิ้นชักเก็บทั้งใบไว้ (Part 19) ช่อง <C>messages</C> ต่อท้ายให้เอง (Part 36) ช่องอื่นยังไม่มีใครเขียน</>}
        visual={<StateSheet step="fields" highlight="messages" />}
      />
      <Code
        id="78-006"
        section={SCHEMA}
        phase="know"
        title={<>พิมพ์ช่องเพิ่มด้วย zod</>}
        body={<>สามช่องของบทนี้ ชนิดต่างกัน และมีค่าเริ่มต้นทุกช่อง</>}
        snippet="lesson"
        lines={[[17, 21]]}
      />
      <Explain
        id="78-007"
        section={SCHEMA}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ stateSchema</>}
        body={<>ช่องกับ <C>.default()</C> (แบบ Part 35) · เทียบการตรวจชนิด · ประกาศที่ <C>createAgent</C> · <C>invoke</C> เขียนค่า</>}
        visual={<Flow steps={['ช่อง', 'ชนิด', 'ประกาศ', 'invoke']} />}
      />
      <Explain
        id="78-008"
        section={SCHEMA}
        phase="parts"
        title={<>แบบ Part 35: ช่อง + ชนิด + .default()</>}
        body={<><C>z.string()</C> ข้อความ · <C>z.enum([&quot;free&quot;,&quot;pro&quot;])</C> เลือกหนึ่ง · <C>z.number()</C> ตัวเลข; ไม่ส่งมาก็ได้ guest / free / 0</>}
        visual={<StateSheet step="defaults" highlight="userId" />}
      />
      <Compare
        id="78-009"
        section={SCHEMA}
        phase="parts"
        title={<>schema ตรวจชนิด ไม่บังคับมีค่า</>}
        left={<><C>plan &quot;gold&quot;</C> → <C>Validation failed</C> (แบบ Part 22)</>}
        right={<>ไม่ส่ง = ไม่ error; ไม่มี <C>.default()</C> = <C>undefined</C></>}
        takeaway={<>ผิดชนิด error · ไม่ส่งไม่ error</>}
        visual={<StateSheet step="defaults" danger />}
      />
      <Code
        id="78-010"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นใหม่ของ Part นี้: ประกาศที่ createAgent</>}
        body={<>วาง <C>stateSchema</C> ไว้ที่เดียวกับ model/tools/checkpointer — agent จึงรู้ว่าแฟ้มมีช่องพวกนี้เพิ่มจาก <C>messages</C></>}
        snippet="lesson"
        lines={[[38, 45]]}
        highlight={[[43, 43]]}
      />
      <Explain
        id="78-011"
        section={SCHEMA}
        phase="parts"
        title={<>ชิ้นที่ 4: invoke เขียนค่าลงช่อง</>}
        body={<>ส่ง userId/plan/conversationCount ไปพร้อม <C>messages</C>; ชื่อที่ไม่มีใน schema ถูกเมินเงียบ ๆ (แบบ Part 35)</>}
        visual={<StateSheet step="sent" />}
      />
      <Example
        id="78-012"
        section={SCHEMA}
        phase="example"
        title={<>ผลจริง: เปิดลิ้นชักเห็น 4 ช่อง</>}
        body={<>หลัง <C>invoke</C> ครั้งเดียว <C>getState</C> ของ agent (Part 20) เห็นช่องใหม่ครบทั้งสาม</>}
        snippet="drawer"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: the tool reads it ---------------- */}
      <Topic
        id="78-013"
        section={READ}
        topic="read"
        title={<>tool อ่าน state: runtime.state</>}
        body={<>ครัวไม่เห็นแฟ้ม — tool อ่านแล้วส่งข้อความกลับ</>}
        visual={<ToolRead step="tool" />}
      />
      <Explain
        id="78-014"
        section={READ}
        phase="know"
        title={<>tool รับกล่อง runtime เป็นพารามิเตอร์ที่สอง</>}
        body={<>Part 22 เคยใช้กล่องนี้เพื่ออ่าน <C>context</C> ของรอบนี้ ตอนนี้อ่าน state ของ thread ได้ด้วย</>}
        visual={<ToolRead step="param" />}
      />
      <Code
        id="78-015"
        section={READ}
        phase="know"
        title={<>ฟังก์ชันที่อ่านแฟ้มทั้งใบ</>}
        body={<>tool นี้ไม่ได้ argument จากครัว แต่ได้ <C>runtime</C> ซึ่ง LangChain ใส่ให้เอง</>}
        snippet="lesson"
        lines={[[23, 30]]}
        highlight={[[24, 24]]}
      />
      <Explain
        id="78-016"
        section={READ}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ tool นี้</>}
        body={<>พารามิเตอร์ <C>runtime</C> · <C>runtime.state</C> · ข้อความที่คืนกลับครัว (3 สไลด์)</>}
        visual={<Flow steps={['runtime', 'runtime.state', 'string']} />}
      />
      <Explain
        id="78-017"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 1: runtime พร้อม type ให้ TS</>}
        body={<><C>ToolRuntime&lt;typeof stateSchema&gt;</C> บอก TS ว่าแฟ้มมีช่องอะไร และพารามิเตอร์นี้ไม่ถูกส่งให้โมเดล</>}
        visual={<ToolRead step="param" highlight="param" />}
      />
      <Explain
        id="78-018"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 2: runtime.state คือแฟ้มทั้งใบ</>}
        body={<>มี <C>messages</C> ของ thread อยู่ด้วย ไม่ใช่เฉพาะสามช่องของเรา — อ่านทีละช่องตามชื่อ</>}
        visual={<ToolRead step="read" highlight="state" />}
      />
      <Explain
        id="78-019"
        section={READ}
        phase="parts"
        title={<>ชิ้นที่ 3: ค่าที่คืนเป็นข้อความชิ้นเดียว</>}
        body={<><C>JSON.stringify</C> ทำให้ครัวได้ string ก้อนเดียว ครัวเห็นแค่ข้อความนี้ ไม่เห็นแฟ้ม</>}
        visual={<ToolRead step="back" highlight="string" />}
      />
      <Output
        id="78-020"
        section={READ}
        phase="example"
        title={<>ผลจริง: ครัวเล่าเป็นคำพูดของตัวเอง</>}
        body={<>โมเดลอ่าน JSON จาก tool แล้วตอบเป็นรายการ ค่าเดิมทั้งสามช่อง</>}
        snippet="lessonFirst"
        notice={<>ผลจริง lesson 84 (ตัดบางบรรทัด)</>}
      />
      <Explain
        id="78-021"
        section={READ}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้ (2 สไลด์)</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="78-022"
        section={READ}
        phase="watchout"
        title={<>ลืมประกาศ schema: tool เห็นแต่ messages</>}
        symptom={<><C>userId</C> เป็น <C>undefined</C> จึงได้ <C>{'{}'}</C></>}
        cause={<>ช่องที่ไม่ได้ประกาศไม่มีอยู่ในแฟ้ม</>}
        fix={<>ประกาศ <C>stateSchema</C> ทุกช่องที่ tool จะอ่าน</>}
        visual={<ToolRead step="read" danger />}
      />
      <Output
        id="78-023"
        section={READ}
        phase="watchout"
        title={<>ของจริงเมื่อไม่ได้ประกาศ schema</>}
        body={<>keys มีแค่ <C>messages</C> ครัวจึงตอบว่า custom state ว่างเปล่า</>}
        snippet="probeA"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดท้ายบรรทัด</>}
      />

      {/* ---------------- Topic 3: the drawer keeps it ---------------- */}
      <Topic
        id="78-024"
        section={DRAWER}
        topic="drawer"
        title={<>state ถูกจำในลิ้นชักของ thread</>}
        body={<>รอบสองไม่ต้องส่งซ้ำ — แต่ไม่มีใครนับให้</>}
        visual={<ThreadDrawer step="drawer" />}
      />
      <Explain
        id="78-025"
        section={DRAWER}
        phase="know"
        title={<>invoke รอบสองไม่ต้องส่งค่าซ้ำ</>}
        body={<>ลิ้นชักคืนแฟ้มใบเดิม (Part 19) ต่างจาก <C>context</C> ที่ต้องยื่นการ์ดใหม่ทุกครั้ง (Part 22)</>}
        visual={<ThreadDrawer step="second" />}
      />
      <Code
        id="78-026"
        section={DRAWER}
        phase="know"
        title={<>รอบสองส่งแค่ messages</>}
        body={<>config และ <C>thread_id</C> เดิม ไม่มี userId/plan/count ในใบสั่ง</>}
        snippet="lesson"
        lines={[[63, 66]]}
        highlight={[[64, 64]]}
      />
      <Explain
        id="78-027"
        section={DRAWER}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นที่ทำให้ค่าอยู่ต่อ</>}
        body={<><C>checkpointer</C> · <C>thread_id</C> · <C>getState</C> (3 สไลด์)</>}
        visual={<Flow steps={['checkpointer', 'thread_id', 'getState']} />}
      />
      <Explain
        id="78-028"
        section={DRAWER}
        phase="parts"
        title={<>ชิ้นที่ 1: checkpointer คือลิ้นชัก</>}
        body={<>ตัวเดียวกับ Part 19/41 ลืมลิ้นชัก = รอบสองกลับไปค่าเริ่มต้น (แบบ Part 41)</>}
        visual={<ThreadDrawer step="lost" />}
      />
      <Explain
        id="78-029"
        section={DRAWER}
        phase="parts"
        title={<>ชิ้นที่ 2: thread_id คือช่องของโต๊ะ</>}
        body={<><C>thread_id</C> เดิม = หยิบแฟ้มใบเดิม <C>thread_id</C> ใหม่ = เริ่มใบใหม่</>}
        visual={<ThreadDrawer step="first" highlight="threadid" />}
      />
      <Explain
        id="78-030"
        section={DRAWER}
        phase="parts"
        title={<>ชิ้นที่ 3: getState เปิดดูของจริง</>}
        body={<>Part 20 — เห็นทั้ง <C>messages</C> และช่องของเรา โดยไม่เรียกโมเดล</>}
        visual={<ThreadDrawer step="open" />}
      />
      <Output
        id="78-031"
        section={DRAWER}
        phase="example"
        title={<>ผลจริงท้ายรัน: ค่าเดิมเป๊ะ</>}
        body={<>second ตอบค่าเดิมทั้งสาม และ state ที่บันทึกยังเป็น 1 — ไม่มีใครนับเพิ่ม</>}
        snippet="lessonSecond"
        notice={<>ผลจริง lesson 84 (ตัดบางบรรทัด)</>}
      />
      <Explain
        id="78-032"
        section={DRAWER}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>สไลด์หน้าอ่านแบบ อาการ → สาเหตุ → วิธีแก้ (2 สไลด์)</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="78-033"
        section={DRAWER}
        phase="watchout"
        title={<>ชื่อช่องไม่นับให้: conversationCount ค้างที่ 1</>}
        symptom={<>อ่าน <C>conversationCount</C> ได้ <C>[ 1, 1, 1 ]</C> สามรอบ</>}
        cause={<>state เก็บค่า ไม่ได้คำนวณให้</>}
        fix={<>มีด่าน <C>beforeModel</C> เขียน +1 (Part 27)</>}
        visual={<ThreadDrawer step="count" />}
      />
      <Example
        id="78-034"
        section={DRAWER}
        phase="watchout"
        title={<>ด่านที่เขียนให้: +1 ก่อนเรียกโมเดลทุกครั้ง</>}
        body={<><C>beforeModel</C> คืน <C>{'{ conversationCount: +1 }'}</C> ค่าจึงขยับ 1 → 2 → 3</>}
        snippet="counter"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="78-035"
        section="Closing"
        title={<>เก็บใน state หรือยื่นเป็น context</>}
        left={<><B>state</B> — อยู่กับ thread และไม่ต้องส่งซ้ำ</>}
        right={<><B>context</B> — อยู่กับการเรียกครั้งนี้และต้องยื่นทุกครั้ง</>}
        takeaway={<>เลือกตามอายุของข้อมูล</>}
        visual={<ThreadDrawer step="context" />}
      />
      <Summary
        id="78-036"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ประกาศ <C>stateSchema</C> + <C>.default()</C></>,
          <>ส่งค่าที่ <C>invoke</C> · tool อ่านด้วย <C>runtime.state</C></>,
          <><C>checkpointer</C> จำให้ · ไม่นับให้เอง</>,
          <>ต่อไป Part 79: content blocks</>,
        ]}
      />
      <Sources
        id="78-037"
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
