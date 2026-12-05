import { A, Anatomy, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Focus, Output, Sources, Summary } from '../components';
import { PartStack, RouteDesk } from '../visuals/part-65';
import { listings, meta, outputs } from './part-65.data';

const ROUTE = 'เลือกครัวตามระดับงาน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const NOT_REPO = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;
const CALL_HANDLER = 'handler({ ...request, model })';

export default function Part65() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="65-001"
        section="Opening"
        title={<>เลือกโมเดลให้ตรงกับงาน</>}
        body={<>จบ Part นี้ คุณกำหนดได้ว่างานแบบไหนควรได้โมเดลแบบไหน และรู้ทันเมื่อคำตอบถูกตัดเพราะเพดาน</>}
      />
      <Explain
        id="65-002"
        section="Opening"
        title={<>ทุกงานที่ผ่านมาเข้าครัวเดียวกัน</>}
        body={<><C>model: llm</C> อยู่ใน <C>createAgent</C> ทุกตัว ถามสั้นแค่ไหนก็รอครัวใหญ่ — ยังไม่มีใครเลือกครัวตามงาน</>}
        visual={<RouteDesk step="single" />}
      />

      {/* ---------------- The idea: route by tier ---------------- */}
      <Explain
        id="65-003"
        section={ROUTE}
        phase="know"
        title={<>งานไม่เท่ากัน ทางจึงไม่ควรเท่ากัน</>}
        body={<>งานเบา → โมเดลเล็กที่ถูกและเร็ว, งานหนัก → โมเดลใหญ่: การแยกงานแบบนี้เรียกว่า routing</>}
        visual={<RouteDesk step="two" highlight="slip" />}
      />
      <Explain
        id="65-004"
        section={ROUTE}
        phase="parts"
        title={<>ต่อไป: 5 ชิ้นของ router</>}
        body={<>ครัวเล็กของเดโม, ป้าย tier, ด่าน, ช่องที่ต้องเปลี่ยน และบรรทัดที่ส่งต่อ</>}
        visual={<PartStack steps={['ครัวเล็กของเดโม', 'ป้าย tier', 'ด่าน (middleware)', 'model', 'handler']} />}
      />
      <Explain
        id="65-005"
        section={ROUTE}
        phase="parts"
        title={<>ชิ้นที่ 1: ครัวเล็กของเดโมยังเป็นครัวเดิม</>}
        body={<>ครัวเล็กของเดโมคือ <C>cheapModel</C> — <C>maxTokens</C> 200 แต่โมเดลเดียวกับครัวใหญ่</>}
        visual={<RouteDesk step="two" highlight="kitchens" bigNote="llm" smallNote="maxTokens 200" />}
      />
      <Code
        id="65-006"
        section={ROUTE}
        phase="parts"
        title={<>ชิ้นที่ 2: ป้าย tier ส่งทาง context</>}
        body={<>แบบ Part 22/63: <C>z.enum</C> สองค่า แล้วส่ง <C>{'{ context: { tier } }'}</C> — ครัวไม่เห็นค่านี้ มันจึงไม่ใช่คำสั่งใน prompt</>}
        snippet="lesson"
        lines={[[20, 22], [45, 45], [47, 47]]}
      />
      <Explain
        id="65-007"
        section={ROUTE}
        phase="parts"
        title={<>ชิ้นที่ 3: ด่านแบบ Part 27 ที่ส่ง handler</>}
        body={<><C>wrapModelCall</C> ได้ <C>request</C> ครบ (model, messages, tools); เสียบใน <C>middleware: [...]</C> ไม่งั้นเงียบ</>}
        visual={<RouteDesk step="gate" highlight="gate" />}
      />
      <Code
        id="65-008"
        section={ROUTE}
        phase="parts"
        title={<>ชิ้นที่ 4: ช่องที่ต้องเปลี่ยนคือ model</>}
        body={<>บรรทัด 28 อ่านป้ายจาก <C>request.runtime.context</C> (แบบ Part 63) บรรทัด 29 เลือกครัว — ตอน <C>invoke</C> ไม่มีช่องให้เปลี่ยนครัว</>}
        snippet="lesson"
        lines={[[28, 29]]}
        highlight={[[29, 29]]}
      />
      <Anatomy
        id="65-009"
        section={ROUTE}
        phase="parts"
        title={<>ชิ้นที่ 5: ส่งใบสั่งเดิมพร้อมครัวใหม่</>}
        body={<>spread เก็บ messages, systemMessage, tools ไว้ครบ</>}
        pieces={[
          { text: 'return ' },
          { text: 'handler(', n: 1 },
          { text: '{ ...request, ', n: 2 },
          { text: 'model', n: 3 },
          { text: ' });' },
        ]}
        items={[<>เรียกครัวจริง</>, <>ของเดิมทั้งหมด</>, <>ครัวที่เลือก</>]}
      />
      <Code
        id="65-010"
        section={ROUTE}
        phase="example"
        title={<>เรียกสองครั้งด้วยระดับต่างกัน</>}
        body={<>คำถามเดียวกัน ส่งต่างกันแค่ <C>context</C>: ครั้งแรก budget ครั้งที่สอง premium</>}
        snippet="lesson"
        lines={[[45, 45], [47, 48], [50, 50], [52, 53]]}
      />
      <Output
        id="65-011"
        section={ROUTE}
        phase="example"
        title={<>คำตอบจริงของสองระดับ</>}
        body={<><C>cheap</C>/<C>premium</C> ใน log เป็นชื่อที่โค้ดตั้งเอง — สองคำตอบมาจากครัวเดียวกัน</>}
        notice={<>ตัดคำตอบด้วย …</>}
        snippet="invoke"
      />

      {/* ---------------- Watchout: the ceiling ---------------- */}
      <Explain
        id="65-012"
        section={ROUTE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>หนึ่งเรื่อง สองสไลด์ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="65-013"
        section={ROUTE}
        phase="watchout"
        title={<>เพดานของครัวเล็กตัดคำตอบได้</>}
        symptom={<><C>finish_reason: length</C> และข้อความว่าง</>}
        cause={<>40 token ถูกใช้คิดในใจก่อนตอบ (Part 9)</>}
        fix={<>ตั้งเพดานให้พอ และเช็ก <C>finish_reason</C></>}
        visual={<RouteDesk step="ceiling" />}
      />
      <Output
        id="65-014"
        section={ROUTE}
        phase="watchout"
        title={<>ผลจริง: เพดาน 40 / 200 / ไม่ตั้ง</>}
        body={<>tiny = เพดาน 40, budget = 200, premium = ไม่ตั้ง — ครัวเดียวกันหมด</>}
        notice={NOT_REPO}
        snippet="ceiling"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="65-015"
        section="Closing"
        title={<>ลดเพดาน ≠ เปลี่ยนโมเดล</>}
        left={<><C>maxTokens</C> ต่ำ: ตอบสั้นลงหรือว่าง ถูกลงเพราะได้น้อยลง</>}
        right={<>เปลี่ยน <C>model</C> เล็ก: ถูกลงทุก token แต่ต้องลองว่ายังตอบได้</>}
        takeaway={<>เดโมทางแรก ของจริงทางที่สอง</>}
      />
      <Focus
        id="65-016"
        section="Closing"
        title={<>ถ้าครัวหลักล่ม มีครัวสำรอง</>}
        body={<><C>modelFallbackMiddleware(...)</C> ลองครัวถัดไปให้เองเมื่อครัวแรก error — ยังไม่ต้องใช้ แค่รู้ว่ามี</>}
        visual={<RouteDesk step="fallback" />}
      />
      <Summary
        id="65-017"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>แยกครัวตามระดับงาน</>,
          <>อ่าน tier จาก <C>context</C></>,
          <>ส่ง <C>{CALL_HANDLER}</C></>,
          <>เพดานตัดคำตอบได้</>,
          <>ต่อไป Part 66: วัดผลคำตอบ</>,
        ]}
      />
      <Sources
        id="65-018"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.anthropic.com/engineering/building-effective-agents">Anthropic: Building effective agents — routing (anthropic.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom">LangChain docs: Custom middleware — dynamic model selection (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in">LangChain docs: Prebuilt middleware — model fallback (docs.langchain.com)</A>,
          <A href="https://github.com/openai/openai-openapi/blob/master/openapi.yaml">OpenAI OpenAPI spec — ChatCompletion finish_reason (github.com/openai)</A>,
        ]}
      />
    </Deck>
  );
}
