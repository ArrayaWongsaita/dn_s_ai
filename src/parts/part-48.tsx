import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { DebugLog, ModeBoard, ModeLanes, WriterDesk } from '../visuals/part-48';
import { listings, meta, outputs, topics } from './part-48.data';

const CUSTOM = 'custom: สถานีส่งความคืบหน้าเอง';
const MODES = 'หลายโหมดพร้อมกัน';
const DEBUG = 'debug: เห็นทุกเหตุการณ์ในกราฟ';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;
const LESSON = <>ผลรันจริง lesson 54</>;

export default function Part48() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="48-001"
        section="Opening"
        title={<>สตรีมเองด้วย custom และ debug</>}
        body={<>จบ Part นี้ คุณให้สถานีส่งความคืบหน้าออกมาเองได้ ขอหลายโหมดในลูปเดียว และเปิดดูทุก event ของกราฟได้</>}
      />
      <Explain
        id="48-002"
        section="Opening"
        title={<>ระหว่างสถานีทำงาน เราไม่เห็นอะไรเลย</>}
        body={<><C>updates</C> ออกตอนสถานีคืนค่าแล้ว — สถานีที่ทำงานนานจึงเงียบทั้งช่วง และเราไม่รู้ว่ามันไปถึงไหน</>}
        visual={<WriterDesk step="silent" />}
      />
      <Explain
        id="48-003"
        section="Opening"
        title={<>สองโหมดใหม่ใน streamMode</>}
        body={<><C>values</C> <C>updates</C> <C>messages</C> คือของที่กราฟมีอยู่แล้ว (Part 47) — Part นี้เพิ่ม <C>custom</C> ที่สถานีเขียนเอง กับ <C>debug</C> ที่เห็นทุก event</>}
        visual={<ModeBoard />}
      />

      {/* ---------------- Topic 1: custom ---------------- */}
      <Topic id="48-004" section={CUSTOM} topic="custom" title={<>{CUSTOM}</>} body={<>สถานีกดส่งข้อมูลที่มันรู้เองออกมาทีละก้อน</>} visual={<WriterDesk step="base" />} />
      <Explain
        id="48-005"
        section={CUSTOM}
        phase="know"
        title={<>custom คือช่องที่สถานีเขียนใส่เอง</>}
        body={<>กราฟไม่รู้ว่าอะไรคืบหน้า — สถานีเรียก <C>config.writer(data)</C> แล้วกราฟพาก้อนนั้นออกมาถึงลูปของเรา</>}
        visual={<WriterDesk step="base" mark="station" />}
      />
      <Code
        id="48-006"
        section={CUSTOM}
        phase="know"
        title={<>สถานี step1 รับ config แล้วเรียก writer</>}
        body={<><C>config</C> เป็นพารามิเตอร์ตัวที่สอง และ <C>config.writer?.(...)</C> คือบรรทัดที่ส่งก้อนออกไป</>}
        snippet="lesson"
        lines={[[18, 26]]}
        highlight={[[20, 23]]}
      />
      <Explain
        id="48-007"
        section={CUSTOM}
        phase="parts"
        title={<>ชิ้นที่ 1: config พา writer มาให้</>}
        body={<>ชนิด <C>LangGraphRunnableConfig</C> — <C>writer</C> เป็นช่องที่อาจไม่มี จึงต้องมี <C>?.</C> ก่อนเรียก</>}
        visual={<WriterDesk step="base" mark="writer" />}
      />
      <Explain
        id="48-008"
        section={CUSTOM}
        phase="parts"
        title={<>ชิ้นที่ 2: หนึ่งครั้ง = หนึ่งก้อน</>}
        body={<>ส่งอะไรก็ได้ที่ JSON เก็บได้ และเรียกกี่ครั้งก็ได้ — สองสถานีเขียน 33 แล้ว 66 จึงได้สองก้อนตามลำดับ</>}
        visual={<WriterDesk step="on" mark="chunks" />}
      />
      <Explain
        id="48-009"
        section={CUSTOM}
        phase="parts"
        title={<>ชิ้นที่ 3: streamMode &quot;custom&quot; คือสวิตช์</>}
        body={<>ไม่เปิดสวิตช์นี้ <C>writer</C> ยังถูกเรียก แต่ก้อนไม่ออกมาถึงลูปของเราเลย</>}
        visual={<WriterDesk step="base" mark="switch" />}
      />
      <Example
        id="48-010"
        section={CUSTOM}
        phase="example"
        title={<>รันจริง: สองก้อน 33 แล้ว 66</>}
        body={<>ลูปเดียวกับ Part 47 เปลี่ยนแค่โหมด: พิมพ์ทุกก้อนที่ <C>custom</C> ส่งมา</>}
        snippet="customRun"
        lines={[[40, 46]]}
        notice={LESSON}
      />
      <Error
        id="48-011"
        section={CUSTOM}
        phase="watchout"
        title={<>ลืมเปิด custom: progress หายหมด</>}
        symptom={<>เห็นแต่ <C>updates</C> ไม่มี progress สักก้อน</>}
        cause={<><C>streamMode</C> ยังเป็น <C>&quot;updates&quot;</C></>}
        fix={<>ใส่ <C>&quot;custom&quot;</C> หรือ <C>{'["updates", "custom"]'}</C></>}
        visual={<WriterDesk step="off" />}
      />
      <Output
        id="48-012"
        section={CUSTOM}
        phase="watchout"
        title={<>ของจริง: writer ถูกเรียก แต่ไม่มีอะไรออก</>}
        body={<>เห็นแค่ <C>updates</C> สองก้อน และ <C>written progress lines</C> เป็น 0</>}
        snippet="noCustom"
        notice={<>{PROBE} · ตัดท่อนท้ายด้วย …</>}
      />
      <Error
        id="48-013"
        section={CUSTOM}
        phase="watchout"
        title={<>เปิด custom แล้ว แต่ไม่มีใครเรียก writer</>}
        symptom={<>ลูปได้ 0 ก้อน ไม่มี error</>}
        cause={<>ไม่มีสถานีไหนเรียก <C>config.writer</C></>}
        fix={<>เรียก <C>writer</C> ในสถานีที่อยากรายงาน</>}
        visual={<WriterDesk step="drop" />}
      />
      <Output
        id="48-014"
        section={CUSTOM}
        phase="watchout"
        title={<>ของจริง: 0 ก้อน แต่กราฟยังรันจบ</>}
        body={<><C>custom</C> ไม่ได้สร้างข้อมูลให้เอง — มันเปิดทางให้ <C>writer</C> เท่านั้น</>}
        snippet="noWriter"
        notice={PROBE}
      />

      {/* ---------------- Topic 2: many modes ---------------- */}
      <Topic id="48-015" section={MODES} topic="modes" title={<>{MODES}</>} body={<>ขอ custom กับ updates ในสตรีมเดียว แต่ละก้อนมีป้ายบอกโหมด</>} visual={<ModeLanes step="two" />} />
      <Explain
        id="48-016"
        section={MODES}
        phase="know"
        title={<>array ให้คู่ [mode, chunk]</>}
        body={<>รูปเดิมจาก Part 47; ที่ต้องรู้เพิ่มคือ <C>custom</C> ของ step1 มาก่อน <C>updates</C> ของ step1</>}
        visual={<ModeLanes step="pair" />}
      />
      <Code
        id="48-017"
        section={MODES}
        phase="parts"
        title={<>ขอสองโหมดในลูปเดียว</>}
        body={<>ใส่ชื่อโหมดใน array แล้ว destructure เป็น <C>[mode, chunk]</C></>}
        snippet="lesson"
        lines={[[48, 54]]}
        highlight={[[51, 51]]}
      />
      <Example
        id="48-018"
        section={MODES}
        phase="example"
        title={<>รันจริง: สี่ก้อนสลับ custom/updates</>}
        body={<><C>custom</C> ของ step1 มาก่อน <C>updates</C> ของ step1 เพราะ <C>writer</C> ถูกเรียกก่อนสถานีคืนค่า</>}
        snippet="multiRun"
        lines={[[49, 53]]}
        notice={LESSON}
      />
      <Error
        id="48-019"
        section={MODES}
        phase="watchout"
        title={<>array แม้ตัวเดียว: chunk กลายเป็นคู่</>}
        symptom={<><C>chunk.progress</C> เป็น undefined</>}
        cause={<><C>&quot;custom&quot;</C> ใน array ยังคืน <C>[mode, chunk]</C></>}
        fix={<>อ่าน <C>[mode, chunk]</C> หรือส่งเป็น <C>&quot;custom&quot;</C> เดี่ยว ๆ</>}
        visual={<ModeLanes step="one" />}
      />
      <Output
        id="48-020"
        section={MODES}
        phase="watchout"
        title={<>ของจริง: string กับ array ให้คนละรูป</>}
        body={<>string เดี่ยวได้ก้อนตรง ๆ; array แม้ตัวเดียวได้คู่</>}
        snippet="arrayOne"
        notice={PROBE}
      />

      {/* ---------------- Topic 3: debug ---------------- */}
      <Topic id="48-021" section={DEBUG} topic="debug" title={<>{DEBUG}</>} body={<>ทุก task ที่เริ่มและจบ พร้อมของเข้าและของออก</>} visual={<DebugLog step="events" />} />
      <Explain
        id="48-022"
        section={DEBUG}
        phase="know"
        title={<>updates บอกผลลัพธ์ debug บอกทุกเหตุการณ์</>}
        body={<><C>updates</C> = ใบที่สถานีคืน; <C>debug</C> = <C>task</C> ตอนเริ่ม และ <C>task_result</C> ตอนจบ ของทุกสถานี</>}
        visual={<DebugLog step="events" />}
      />
      <Example
        id="48-023"
        section={DEBUG}
        phase="know"
        title={<>เปลี่ยนโหมดเป็น debug แล้วนับก้อน</>}
        body={<>กราฟเดิมสองสถานี นับได้ 4 event — ไม่ใช่ 2</>}
        snippet="debugCount"
        lines={[[56, 61]]}
        notice={LESSON}
      />
      <Explain
        id="48-024"
        section={DEBUG}
        phase="parts"
        title={<>ชิ้นที่ 1: type บอกตอนเริ่มหรือตอนจบ</>}
        body={<><C>task</C> = สถานีเริ่มทำงาน; <C>task_result</C> = สถานีจบ พร้อม result หรือ error</>}
        visual={<DebugLog step="types" />}
      />
      <Explain
        id="48-025"
        section={DEBUG}
        phase="parts"
        title={<>ชิ้นที่ 2: step บอกว่าอยู่ก้าวไหน</>}
        body={<><C>step</C> คือลำดับก้าวของกราฟ สอง event ของสถานีเดียวกันจึงมี <C>step</C> เดียวกัน</>}
        visual={<DebugLog step="step" />}
      />
      <Explain
        id="48-026"
        section={DEBUG}
        phase="parts"
        title={<>ชิ้นที่ 3: payload มีของเข้าและของออก</>}
        body={<><C>task</C> มี <C>input</C>/<C>triggers</C>; <C>task_result</C> มี <C>result</C>/<C>interrupts</C>/<C>error</C></>}
        visual={<DebugLog step="payload" />}
      />
      <Output
        id="48-027"
        section={DEBUG}
        phase="example"
        title={<>ของจริง: สี่ event ของสองสถานี</>}
        body={<><C>task</C> แล้ว <C>task_result</C> ของ step1 (ก้าวที่ 1) จากนั้น step2 (ก้าวที่ 2)</>}
        snippet="debugEvents"
        notice={PROBE}
      />
      <Error
        id="48-028"
        section={DEBUG}
        phase="watchout"
        title={<>นับ event เป็นขั้น: สองสถานีได้สี่</>}
        symptom={<>ได้ 4 ทั้งที่กราฟมี 2 สถานี</>}
        cause={<>หนึ่งสถานีมี <C>task</C> + <C>task_result</C></>}
        fix={<>นับจาก <C>step</C> หรือกรอง <C>type === &quot;task&quot;</C></>}
        visual={<DebugLog step="count" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="48-029"
        section="Closing"
        title={<>custom กับ debug ใช้คนละเวลา</>}
        left={<><B>custom</B>: ให้ผู้ใช้เห็นความคืบหน้า</>}
        right={<><B>debug</B>: ข้อมูลภายใน ใช้ตอนตามบั๊ก</>}
        takeaway={<>ผู้ใช้ดู custom — debug เปิดตอนพัฒนา</>}
      />
      <Summary
        id="48-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>config.writer</C> ส่งก้อนเองจากสถานี</>,
          <>เปิดด้วย <C>streamMode: &quot;custom&quot;</C></>,
          <>หลายโหมด → <C>[mode, chunk]</C></>,
          <><C>debug</C>: <C>task</C> <C>task_result</C> <C>step</C></>,
          <>ต่อไป Part 49: store-memory</>,
        ]}
      />
      <Sources
        id="48-031"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langgraph/streaming">LangGraph docs: Streaming — custom, multiple modes, debug (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/CompiledStateGraph/stream">LangGraph API reference: CompiledStateGraph.stream (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-langgraph/index/LangGraphRunnableConfig">LangGraph API reference: LangGraphRunnableConfig (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
