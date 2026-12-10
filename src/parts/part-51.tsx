import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { BossDesk, ExpertBox, WrapCard } from '../visuals/part-51';
import { listings, meta, outputs, topics } from './part-51.data';

const EXPERT = 'ผู้เชี่ยวชาญ: งานเดียว';
const WRAP = 'ห่อผู้เชี่ยวชาญเป็นบัตร';
const BOSS = 'หัวหน้า: บัตรคือผู้เชี่ยวชาญ';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part51() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="51-001"
        section="Opening"
        title={<>หัวหน้าส่งงานให้ผู้เชี่ยวชาญ</>}
        body={
          <>
            ผู้เชี่ยวชาญคือ agent ที่ทำงานเดียว จบ Part นี้คุณแยกงานให้พวกเขา ห่อแต่ละคนไว้ในบัตร
            แล้วให้หัวหน้าเลือกเองว่าใครทำ
          </>
        }
      />
      <Explain
        id="51-002"
        section="Opening"
        title={<>Part 16: agent ตัวเดียวถือบัตรสองใบ</>}
        body={<>อากาศกับคำนวณอยู่ใน agent คนเดียว ทุกคำสั่งอยู่ใน systemPrompt ก้อนเดียว — งานไม่กี่บัตรยังไหว</>}
        visual={<BossDesk step="solo" />}
      />
      <Explain
        id="51-003"
        section="Opening"
        title={<>งานหลายด้าน: หนึ่งคนต่อหนึ่งงาน</>}
        body={<>ให้แต่ละงานมี agent ของตัวเองถือบัตรชุดเดียวและคำสั่งสั้น ๆ แล้วมีหัวหน้าเป็น agent อีกตัวที่ถือบัตรของพวกเขา</>}
        visual={<BossDesk step="split" />}
      />

      {/* ---------------- Topic 1: the expert ---------------- */}
      <Topic
        id="51-004"
        section={EXPERT}
        topic="expert"
        title={<>{EXPERT}</>}
        body={<>agent ตัวเล็กที่ถือบัตรชุดเดียว</>}
        visual={<ExpertBox step="alone" />}
      />
      <Explain
        id="51-005"
        section={EXPERT}
        phase="know"
        title={<>ผู้เชี่ยวชาญคือ agent ที่ทำงานเดียว</>}
        body={<>เขาวนกับครัวได้หลายรอบจนจบงาน แล้วคืนคำตอบของงานนั้นงานเดียว — ต่างจาก tool ที่รันฟังก์ชันครั้งเดียว</>}
        visual={<ExpertBox step="alone" mark="ask" />}
      />
      <Code
        id="51-006"
        section={EXPERT}
        phase="know"
        title={<>สร้างผู้เชี่ยวชาญอากาศ</>}
        body={<>เหมือน agent ทุกตัวตั้งแต่ Part 15 — ต่างที่มีบัตรใบเดียวและคำสั่งงานเดียว</>}
        snippet="expertOnly"
        lines={[[20, 24]]}
      />
      <Steps
        id="51-007"
        section={EXPERT}
        phase="parts"
        title={<>3 ชิ้นของผู้เชี่ยวชาญ</>}
        items={[<>tools: บัตรที่เขาถือ</>, <>systemPrompt: งานเดียวของเขา</>, <>ไม่มีความจำของตัวเอง</>]}
      />
      <Explain
        id="51-008"
        section={EXPERT}
        phase="parts"
        title={<>ชิ้นที่ 1: tools คือบัตรที่เขาถือ</>}
        body={<>บัตรที่เขาเรียกได้เอง เขามีใบเดียวจึงไม่ต้องเดาว่าหยิบใบไหน — ไม่มี tools เขาทำอะไรไม่ได้</>}
        visual={<ExpertBox step="tools" />}
      />
      <Explain
        id="51-009"
        section={EXPERT}
        phase="parts"
        title={<>ชิ้นที่ 2: systemPrompt บอกงานเดียว</>}
        body={<>คำสั่งสั้น ๆ ว่าเขาทำอะไรและตอบแค่ไหน เช่น “ตอบสั้น ๆ โดยใช้ get_weather”</>}
        visual={<ExpertBox step="note" />}
      />
      <Explain
        id="51-010"
        section={EXPERT}
        phase="parts"
        title={<>ชิ้นที่ 3: ไม่มีลิ้นชักของตัวเอง</>}
        body={<>ทุกครั้งที่ถูกเรียก เขาเริ่มจาก HumanMessage ใบเดียว ไม่มีลิ้นชักของตัวเอง — บทสนทนาข้างในหายไป เหลือแค่บรรทัดสุดท้าย</>}
        visual={<ExpertBox step="nodrawer" />}
      />
      <Output
        id="51-011"
        section={EXPERT}
        phase="example"
        title={<>ผลจริง: หนึ่งคำถาม เขาวนเองจนจบ</>}
        body={<>human → ai ขอ get_weather → tool คืน JSON → ai ตอบ 33°C — สี่ใบนี้อยู่ข้างในผู้เชี่ยวชาญ</>}
        notice={PROBE}
        snippet="expertOnly"
      />
      <Error
        id="51-012"
        section={EXPERT}
        phase="watchout"
        title={<>ลืม tools: เขาตอบว่าทำไม่ได้</>}
        symptom={<>ผู้เชี่ยวชาญตอบ “ทำไม่ได้ครับ”</>}
        cause={<>เขาไม่มีบัตรให้หยิบ</>}
        fix={<>ใส่ <C>tools</C> ตอนสร้าง</>}
        visual={<ExpertBox step="nomouth" />}
      />
      <Output
        id="51-013"
        section={EXPERT}
        phase="watchout"
        title={<>ของจริง: “ทำไม่ได้” ถูกส่งต่อทั้งดุ้น</>}
        body={<>ไม่มี error — หัวหน้าอ่านคำตอบของผู้เชี่ยวชาญแล้วสรุปต่อให้ผู้ใช้</>}
        notice={PROBE}
        snippet="forgotTools"
      />

      {/* ---------------- Topic 2: wrap the agent as a card ---------------- */}
      <Topic
        id="51-014"
        section={WRAP}
        topic="wrap"
        title={<>{WRAP}</>}
        body={<>ให้หัวหน้าเรียกได้</>}
        visual={<WrapCard step="raw" />}
      />
      <Explain
        id="51-015"
        section={WRAP}
        phase="know"
        title={<>agent ต้องถูกห่อเป็นบัตรก่อน</>}
        body={
          <>
            tools รับได้แค่บัตร — <C>tool()</C> ใส่ agent ไว้ข้างใน แล้วให้บัตรมี name, description และ schema ช่อง question
          </>
        }
        visual={<WrapCard step="closed" />}
      />
      <Code
        id="51-016"
        section={WRAP}
        phase="know"
        title={<>agentAsTool: ฟังก์ชันเดียวจบ</>}
        body={<><C>tool()</C> ตัวเดียวกับ Part 12 — ข้างในไม่ใช่สูตรคำนวณ แต่เป็น agent ทั้งตัว</>}
        snippet="agentAsTool"
        lines={[[38, 47]]}
      />
      <Steps
        id="51-017"
        section={WRAP}
        phase="parts"
        title={<>3 ชิ้นของ agentAsTool</>}
        items={[<>ฟังก์ชัน async ที่เรียก agent</>, <>name กับ description</>, <>schema ช่อง question</>]}
      />
      <Code
        id="51-018"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 1: ข้างในคืนบรรทัดสุดท้าย</>}
        body={<>เรียกผู้เชี่ยวชาญด้วยคำถามเดียว แล้วคืน <C>result.messages.at(-1)?.text</C> — บทสนทนาข้างในทิ้งทั้งหมด</>}
        snippet="innerReturn"
        lines={[[39, 45]]}
        highlight={[[43, 43]]}
      />
      <Explain
        id="51-019"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 2: schema มีช่องเดียว question</>}
        body={<>หัวหน้าเติมได้แค่คำถาม ไม่มีช่องส่งประวัติหรือคำสั่งเพิ่ม — ผู้เชี่ยวชาญเริ่มใหม่ทุกครั้ง</>}
        visual={<WrapCard step="slot" />}
      />
      <Explain
        id="51-020"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 3: name กับ description คือป้ายบัตร</>}
        body={<>หัวหน้าอ่านสองอย่างนี้ก่อนเลือกส่ง เหมือนบัตรใน Part 16 — แต่บัตรนี้คือคนทั้งคน</>}
        visual={<WrapCard step="label" />}
      />
      <Code
        id="51-021"
        section={WRAP}
        phase="example"
        title={<>บัตรสองใบจากฟังก์ชันเดียว</>}
        body={<>ฟังก์ชันเดิมใช้ได้ทั้งสองคน — เปลี่ยน agent กับ name/description ก็ได้บัตรของอีกคน</>}
        snippet="twoCards"
        lines={[[49, 58]]}
      />
      <Error
        id="51-022"
        section={WRAP}
        phase="watchout"
        title={<>คืน state ทั้งก้อน: 3,066 ตัวอักษร</>}
        symptom={<>ToolMessage ยาว 3,066 ตัวอักษร</>}
        cause={<>คืน <C>result</C> แทนข้อความสุดท้าย</>}
        fix={<>คืน <C>{'result.messages.at(-1)?.text'}</C></>}
        visual={<WrapCard step="toobig" />}
      />
      <Output
        id="51-023"
        section={WRAP}
        phase="watchout"
        title={<>ของจริง: ใบส่งของที่หัวหน้าต้องอ่าน</>}
        body={<>ผลจริงขึ้นต้นด้วย JSON ของ state ทั้งก้อน 3,066 ตัวอักษร — ไม่ใช่ข้อความคำตอบ</>}
        notice={PROBE}
        snippet="returnState"
      />
      <Error
        id="51-024"
        section={WRAP}
        phase="watchout"
        title={<>เอา agent ใส่ tools ตรง ๆ</>}
        symptom={<>ไม่มี error แต่หัวหน้าตอบเอง</>}
        cause={<>agent ไม่มี name/description/schema</>}
        fix={<>ห่อด้วย <C>tool()</C> ก่อน</>}
        blocks={[outputs.agentInTools]}
      />

      {/* ---------------- Topic 3: the head ---------------- */}
      <Topic
        id="51-025"
        section={BOSS}
        topic="boss"
        title={<>{BOSS}</>}
        body={<>เลือกเองว่าใครทำ</>}
        visual={<BossDesk step="boss" />}
      />
      <Explain
        id="51-026"
        section={BOSS}
        phase="know"
        title={<>หัวหน้าก็คือ agent ธรรมดา</>}
        body={<>สร้างด้วย createAgent เหมือน Part 15 — ต่างที่ tools ของเขาคือบัตรผู้เชี่ยวชาญ ไม่มีโค้ด if/else เลือกคน</>}
        visual={<BossDesk step="boss" mark="head" />}
      />
      <Code
        id="51-027"
        section={BOSS}
        phase="know"
        title={<>supervisor: tools คือบัตรสองใบ</>}
        body={<>llm ตัวเดิม และ tools ที่เป็นบัตรผู้เชี่ยวชาญ — ที่เหลือคือลูปของ Part 15</>}
        snippet="supervisor"
        lines={[[60, 69]]}
        highlight={[[62, 62]]}
      />
      <Steps
        id="51-028"
        section={BOSS}
        phase="parts"
        title={<>4 เรื่องของวงจรหัวหน้า</>}
        items={[<>วงจรซ้อนวงจร</>, <>ใบเบิกสองใบในรอบเดียว</>, <>สิ่งที่หัวหน้าเห็น</>, <>ราคาที่ต้องจ่าย</>]}
      />
      <Explain
        id="51-029"
        section={BOSS}
        phase="parts"
        title={<>วงจรซ้อน: ใบเบิกหนึ่งใบมีลูปของตัวเอง</>}
        body={<>หัวหน้าเขียนใบเบิก → ผู้เชี่ยวชาญวนกับครัวจนจบ → คืนบรรทัดเดียว → หัวหน้าอ่านต่อ</>}
        visual={<BossDesk step="trace" />}
      />
      <Output
        id="51-030"
        section={BOSS}
        phase="parts"
        title={<>ผลจริง: ใบเบิก 2 ใบในรอบเดียว</>}
        body={<>ai ใบเดียวขอสองใบเบิก ครัวเรียกสองครั้งในรอบเดียว แล้วได้ ToolMessage 2 ใบสั้น ๆ</>}
        notice={PROBE}
        snippet="bossBox"
      />
      <Explain
        id="51-031"
        section={BOSS}
        phase="parts"
        title={<>สิ่งที่หัวหน้าเห็นมีแค่นี้</>}
        body={<>state ของหัวหน้ามี 5 ใบ ส่วนบทสนทนาข้างในผู้เชี่ยวชาญอีก 4 ใบเขาไม่เห็น และ getState ก็ไม่เห็น</>}
        visual={<BossDesk step="hidden" />}
      />
      <Explain
        id="51-032"
        section={BOSS}
        phase="parts"
        title={<>ราคา: ทุกใบเบิกจ่ายสองชั้น</>}
        body={<>หนึ่งใบเบิก = เที่ยวของหัวหน้า + ลูปของผู้เชี่ยวชาญ ถามซ้ำก็เริ่มใหม่และจ่ายเท่าเดิม</>}
        visual={<BossDesk step="cost" />}
      />
      <Example
        id="51-033"
        section={BOSS}
        phase="example"
        title={<>ทั้งโปรแกรม: ถามครั้งเดียว ได้สองเรื่อง</>}
        body={<>คำถามเดียวขอสองเรื่อง สองคนทำงานคนละใบเบิก แล้วหัวหน้ารวมเป็นคำตอบเดียว (… = ตัดบรรทัด)</>}
        snippet="runLesson"
        lines={[[71, 77], [79, 79]]}
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="51-034"
        section="Closing"
        title={<>ใช้ไม่ได้ตรงไหน</>}
        body={<>ผู้เชี่ยวชาญคุยกับผู้ใช้เองไม่ได้และจำงานเก่าไม่ได้ — ทุกอย่างผ่านหัวหน้า และเขาเริ่มใหม่ทุกใบเบิก</>}
        visual={<BossDesk step="break" />}
      />
      <Compare
        id="51-035"
        section="Closing"
        title={<>agent เดียว หรือหัวหน้าทีม</>}
        left={<><B>งานเดียว ไม่กี่บัตร</B>: agent เดียวพอ (Part 16)</>}
        right={<><B>หลายด้าน คำสั่งยาว</B>: หัวหน้า + ผู้เชี่ยวชาญ</>}
        takeaway={<>แยกเมื่อคำสั่งปนกัน แต่จ่ายเพิ่มทุกใบเบิก</>}
      />
      <Summary
        id="51-036"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ผู้เชี่ยวชาญถือบัตรชุดเดียว</>,
          <>ห่อเป็นบัตรด้วย <C>tool()</C></>,
          <>หัวหน้าเลือกจาก name/description</>,
          <>เห็นแค่บรรทัดสุดท้าย จ่ายเพิ่ม</>,
          <>ต่อไป Part 52: ทนพัง</>,
        ]}
      />
      <Sources
        id="51-037"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/multi-agent">LangChain docs: Multi-agent — patterns, why multi-agent, performance comparison (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents">LangChain docs: Subagents — subagents as tools, key characteristics, tool patterns (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools — creating a tool with name, description and schema (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
