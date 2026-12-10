import { A, Anatomy, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Objectives, Output, Sources, Summary, Topic } from '../components';
import { RouteDesk } from '../visuals/part-65';
import { listings, meta, outputs, topics } from './part-65.data';

const ROUTE = 'เลือกโมเดลตามระดับงาน';
const CEILING = 'เพดานของครัวเล็ก';
const CONTEXT_OBJ = '{ context: { tier } }';
const CALL_HANDLER = 'handler({ ...request, model })';
const NOT_REPO = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part65() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="65-001"
        section="Opening"
        title={<>เลือกโมเดลให้ตรงกับงาน</>}
        body={<>จบ Part นี้ คุณเลือกโมเดลตามระดับงานด้วย <C>context</C> ได้ และรู้ทันเมื่อคำตอบถูกตัดเพราะเพดาน <C>maxTokens</C></>}
      />
      <Explain
        id="65-002"
        section="Opening"
        title={<>ทุกงานที่ผ่านมาเข้าครัวเดียวกัน</>}
        body={<><C>createAgent</C> ทุกตัวใช้ <C>model: llm</C> — งานเบาและงานหนักจึงถูกส่งไปโมเดลเดียวกัน</>}
        visual={<RouteDesk step="single" />}
      />
      <Objectives
        id="65-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>เลือกโมเดลตามระดับงานใน <C>context</C></>,
          <>เขียน middleware เปลี่ยน <C>model</C> ก่อนถึงครัว</>,
          <>อธิบายได้ว่า <C>maxTokens</C> ต่ำทำให้คำตอบว่าง</>,
        ]}
      />

      {/* ---------------- Topic 1: route by tier ---------------- */}
      <Topic
        id="65-004"
        section={ROUTE}
        topic="route"
        title={<>เลือกโมเดลตามระดับงาน</>}
        body={<>งานเบา → โมเดลเล็ก · งานหนัก → โมเดลใหญ่</>}
        visual={<RouteDesk step="two" />}
      />
      <Compare
        id="65-005"
        section={ROUTE}
        phase="know"
        title={<>งานเบากับงานหนักไม่ควรได้โมเดลเดียวกัน</>}
        left={<>งานเบา: ทักทาย สรุปสั้น — โมเดลเล็กถูกและเร็วกว่า</>}
        right={<>งานหนัก: วิเคราะห์ยาว — โมเดลใหญ่เก่งกว่า</>}
        takeaway={<>เรียกการเลือกแบบนี้ว่า routing</>}
      />
      <Explain
        id="65-006"
        section={ROUTE}
        phase="know"
        title={<>เลือกโมเดลใหม่ได้ทุกใบสั่ง</>}
        body={<><C>createAgent</C> ตั้ง <C>model</C> เริ่มต้นไว้; ก่อนใบสั่งถึงครัว โค้ดเราเปลี่ยน <C>model</C> ได้ — agent ตัวเดียวจึงส่งงานไปหลายโมเดล</>}
        visual={<Flow steps={['ใบสั่ง', 'เลือก model', 'ครัว']} />}
      />
      <Code
        id="65-007"
        section={ROUTE}
        phase="parts"
        title={<>ครัวเล็กของเดโม</>}
        body={<><C>cheapModel</C> คือโมเดลของงานเบา — เดโมใช้ <C>llm</C> ตัวเดิมแต่จำกัด <C>maxTokens</C> 200; ของจริงใช้โมเดลเล็ก</>}
        snippet="lesson"
        lines={[[17, 18]]}
        highlight={[[18, 18]]}
      />
      <Explain
        id="65-008"
        section={ROUTE}
        phase="parts"
        title={<>ป้าย tier ไปกับ context</>}
        body={<><C>contextSchema</C> ประกาศ <C>tier</C> สองค่า <C>budget</C>/<C>premium</C>; ตอนเรียกส่ง <C>{CONTEXT_OBJ}</C> ในการ์ด context — โมเดลไม่เห็นค่านี้ (Part 22)</>}
        visual={<RouteDesk step="tag" highlight="tag" />}
      />
      <Code
        id="65-009"
        section={ROUTE}
        phase="parts"
        title={<>ประกาศ tier แล้วแนบตอนเรียก</>}
        body={<>ประกาศสองค่าใน schema แล้วแนบป้ายไปกับการเรียก — context ไม่อยู่ใน <C>messages</C></>}
        snippet="lesson"
        lines={[[20, 22], [45, 47]]}
        highlight={[[21, 21], [47, 47]]}
      />
      <Explain
        id="65-010"
        section={ROUTE}
        phase="parts"
        title={<>ด่านที่ได้ใบสั่งก่อนครัว</>}
        body={<><C>wrapModelCall</C> ถูกเรียกก่อนโมเดลทุกครั้ง: ได้ <C>request</C> มาอ่าน และได้ <C>handler</C> ไว้เรียกโมเดลจริง</>}
        visual={<RouteDesk step="gate" highlight="gate" />}
      />
      <Code
        id="65-011"
        section={ROUTE}
        phase="parts"
        title={<>สร้างด่าน</>}
        body={<><C>createMiddleware</C> ตั้งชื่อด่านและบอก schema; <C>wrapModelCall</C> คือฟังก์ชันที่ห่อการเรียกโมเดล</>}
        snippet="lesson"
        lines={[[24, 27]]}
        highlight={[[27, 27]]}
      />
      <Code
        id="65-012"
        section={ROUTE}
        phase="parts"
        title={<>เสียบด่านให้ agent</>}
        body={<>ด่านต้องอยู่ใน <C>middleware: [router]</C> — ถ้าลืมเสียบ ด่านไม่ถูกเรียกและไม่มี error (Part 27)</>}
        snippet="lesson"
        lines={[[37, 43]]}
        highlight={[[42, 42]]}
      />
      <Code
        id="65-013"
        section={ROUTE}
        phase="parts"
        title={<>อ่านป้ายแล้วเลือกโมเดล</>}
        body={<>บรรทัด 28 อ่าน <C>tier</C> จาก <C>request.runtime.context</C>; บรรทัด 29 เลือกโมเดลตามค่านั้น</>}
        snippet="lesson"
        lines={[[28, 29]]}
        highlight={[[29, 29]]}
      />
      <Anatomy
        id="65-014"
        section={ROUTE}
        phase="parts"
        title={<>ส่งใบสั่งเดิมพร้อมครัวใหม่</>}
        body={<>spread เก็บของเดิมไว้ครบ — เปลี่ยนแค่ <C>model</C></>}
        pieces={[
          { text: 'return ' },
          { text: 'handler(', n: 1 },
          { text: '{ ...request, ', n: 2 },
          { text: 'model', n: 3 },
          { text: ' });' },
        ]}
        items={[
          <>ตัวเรียกโมเดลจริง</>,
          <>ของเดิมทุกช่อง</>,
          <>โมเดลที่เลือก</>,
        ]}
      />
      <Code
        id="65-015"
        section={ROUTE}
        phase="example"
        title={<>เรียกสองครั้งด้วยระดับต่างกัน</>}
        body={<>คำถามเดียวกัน ส่งต่างกันแค่ <C>context</C>: ครั้งแรก <C>budget</C> ครั้งที่สอง <C>premium</C></>}
        snippet="lesson"
        lines={[[45, 48], [50, 53]]}
      />
      <Output
        id="65-016"
        section={ROUTE}
        phase="example"
        title={<>ผลจริง: สองระดับ สองคำตอบ</>}
        body={<>โมเดลเดียวกันในเดโมจึงตอบคล้ายกัน; <C>cheap</C>/<C>premium</C> ใน log เป็นชื่อที่โค้ดเราตั้งเอง</>}
        notice={<>ตัดคำตอบด้วย …</>}
        snippet="invoke"
      />

      {/* ---------------- Topic 2: the ceiling ---------------- */}
      <Topic
        id="65-017"
        section={CEILING}
        topic="ceiling"
        title={<>เพดานของครัวเล็ก</>}
        body={<>ตั้ง <C>maxTokens</C> ต่ำเพื่อให้ถูกลง แต่อาจได้คำตอบว่าง</>}
        visual={<RouteDesk step="ceiling" smallNote="maxTokens 40" />}
      />
      <Explain
        id="65-018"
        section={CEILING}
        phase="know"
        title={<><C>maxTokens</C> นับ token ขาออก</>}
        body={<>เพดานนี้ตัดที่คำตอบ ไม่ใช่ input; token ที่โมเดลใช้คิดในใจก็กินเพดานเดียวกัน (Part 9)</>}
        visual={<RouteDesk step="ceiling" highlight="small" smallNote="maxTokens 40" />}
      />
      <Error
        id="65-019"
        section={CEILING}
        phase="watchout"
        title={<>เพดาน 40 ทำให้คำตอบว่าง</>}
        symptom={<><C>finish_reason: length</C> · 0 ตัวอักษร</>}
        cause={<>token ที่ใช้คิดในใจกินเพดานหมดก่อนตอบ (Part 9)</>}
        fix={<>เพิ่มเพดาน และเช็ก <C>finish_reason</C> ทุกครั้ง</>}
        visual={<RouteDesk step="ceiling" highlight="small" smallNote="maxTokens 40" badge="0 ตัวอักษร" />}
      />
      <Output
        id="65-020"
        section={CEILING}
        phase="watchout"
        title={<>ผลจริง: เพดาน 40 / 200 / ไม่ตั้ง</>}
        body={<>tiny = ตั้งเพดาน 40, budget = 200, premium = ไม่ตั้ง — โมเดลเดียวกันทั้งหมด</>}
        notice={NOT_REPO}
        snippet="ceiling"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="65-021"
        section="Closing"
        title={<>ลดเพดาน ≠ เปลี่ยนโมเดล</>}
        left={<><C>maxTokens</C> ต่ำ: ตอบสั้นลงหรือว่าง</>}
        right={<>เปลี่ยน <C>model</C> เล็ก: ถูกลงทุก token แต่ต้องลอง</>}
        takeaway={<>เดโมใช้ทางแรก ของจริงใช้ทางที่สอง</>}
      />
      <Summary
        id="65-022"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เลือกโมเดลตามระดับงานด้วย <C>tier</C></>,
          <>เปลี่ยน <C>model</C> ด้วย <C>{CALL_HANDLER}</C></>,
          <><C>maxTokens</C> ต่ำเกิน → คำตอบว่าง</>,
          <>ต่อไป Part 66: วัดผลคำตอบ</>,
        ]}
      />
      <Sources
        id="65-023"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.anthropic.com/engineering/building-effective-agents">Anthropic: Building effective agents — routing (anthropic.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom">LangChain docs: Custom middleware — dynamic model selection (docs.langchain.com)</A>,
          <A href="https://github.com/openai/openai-openapi/blob/master/openapi.yaml">OpenAI OpenAPI spec — ChatCompletion finish_reason (github.com/openai)</A>,
        ]}
      />
    </Deck>
  );
}
