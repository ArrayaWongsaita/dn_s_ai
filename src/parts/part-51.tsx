import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { BossDesk, BossFlow, ExpertBox } from '../visuals/part-51';
import { listings, meta, outputs, topics } from './part-51.data';

const EXPERT = 'ผู้เชี่ยวชาญ: งานเดียว';
const WRAP = 'ห่อผู้เชี่ยวชาญเป็นบัตร';
const BOSS = 'หัวหน้า: บัตรคือผู้เชี่ยวชาญ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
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
            จบ Part นี้ คุณแยกงานให้ผู้เชี่ยวชาญหลายคน มีหัวหน้าเลือกเองว่าใครทำ และรู้ว่ามันได้อะไร เสียอะไร
          </>
        }
      />
      <Explain
        id="51-002"
        section="Opening"
        title={<>Part 16: agent เดียวถือบัตรสองใบ</>}
        body={<>ครัวอ่านชื่อกับคำอธิบายของทุกบัตรแล้วเลือกเอง ทุกงานยังอยู่ในคำสั่งก้อนเดียว</>}
        visual={<BossDesk step="solo" />}
      />
      <Explain
        id="51-003"
        section="Opening"
        title={<>งานหลายด้าน: พนักงานเฉพาะทาง</>}
        body={
          <>
            แต่ละคนถือบัตรของตัวเองและมีคำสั่งงานสั้น ๆ เห็นแค่ใบงานตัวเอง แล้วหัวหน้าเลือกเองว่าใครทำ
          </>
        }
        visual={<BossDesk step="split" />}
      />

      {/* ---------------- Topic 1: the expert ---------------- */}
      <Topic id="51-004" section={EXPERT} topic="expert" title={<>{EXPERT}</>} body={<>agent ตัวเล็กที่ถือบัตรชุดเดียว</>} visual={<ExpertBox step="alone" />} />
      <Explain
        id="51-005"
        section={EXPERT}
        phase="know"
        title={<>ผู้เชี่ยวชาญ = agent ที่มีบัตรของตัวเอง</>}
        body={<>ต่างจาก tool ตรงที่ข้างในเขาวนกับครัวได้หลายรอบ แล้วคืนคำตอบของงานนั้นงานเดียว</>}
        visual={<ExpertBox step="alone" mark="ask" />}
      />
      <Example
        id="51-006"
        section={EXPERT}
        phase="know"
        title={<>โค้ดของผู้เชี่ยวชาญอากาศ</>}
        body={<>สร้างเหมือน agent ทุกตัว ต่างที่มีบัตรใบเดียวกับคำสั่งงานเดียว</>}
        notice={PROBE}
        snippet="expertOnly"
        lines={[[20, 24]]}
      />
      <Explain
        id="51-007"
        section={EXPERT}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของผู้เชี่ยวชาญ</>}
        body={<>บัตร คำสั่งงาน และความจำที่ไม่มี — สามอย่างที่ต่างจาก tool ธรรมดา</>}
        visual={<BossFlow steps={['1 tools', '2 systemPrompt', '3 ไม่มีลิ้นชัก']} />}
      />
      <Explain
        id="51-008"
        section={EXPERT}
        phase="parts"
        title={<>ชิ้นที่ 1: tools คือบัตรที่เขาถือ</>}
        body={<>บัตรที่เขาเรียกได้เอง เขาถืออยู่ใบเดียวจึงไม่ต้องเดาว่าหยิบอะไร</>}
        visual={<ExpertBox step="tools" />}
      />
      <Explain
        id="51-009"
        section={EXPERT}
        phase="parts"
        title={<>ชิ้นที่ 2: systemPrompt งานเดียว</>}
        body={<>คำสั่งสั้น ๆ ว่าให้ทำงานอะไรและตอบแค่ไหน</>}
        visual={<ExpertBox step="note" />}
      />
      <Explain
        id="51-010"
        section={EXPERT}
        phase="parts"
        title={<>ชิ้นที่ 3: ไม่มีความจำของตัวเอง</>}
        body={<>ทุกครั้งเริ่มจาก HumanMessage ใบเดียว ลิ้นชักของ Part 19 อยู่ที่หัวหน้า ไม่ใช่ที่เขา</>}
        visual={<ExpertBox step="nodrawer" />}
      />
      <Explain
        id="51-011"
        section={EXPERT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดกับผู้เชี่ยวชาญ</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="51-012"
        section={EXPERT}
        phase="watchout"
        title={<>ลืมใส่ tools ให้ผู้เชี่ยวชาญ</>}
        symptom={<>เขาตอบว่า “ทำไม่ได้ครับ”</>}
        cause={<>เขาไม่ถือบัตรเลย</>}
        fix={<>ใส่ <C>tools</C> ตอนสร้าง</>}
        visual={<ExpertBox step="nomouth" />}
      />
      <Output
        id="51-013"
        section={EXPERT}
        phase="watchout"
        title={<>ของจริง: คำว่า “ทำไม่ได้” ถูกส่งต่อทั้งดุ้น</>}
        body={<>ผู้เชี่ยวชาญไม่มีมือ คำตอบของเขาจึงมีแต่การบอกว่าทำไม่ได้</>}
        notice={PROBE}
        snippet="forgotTools"
      />

      {/* ---------------- Topic 2: wrap the agent as a card ---------------- */}
      <Topic id="51-014" section={WRAP} topic="wrap" title={<>{WRAP}</>} body={<>ให้หัวหน้าเรียกได้</>} visual={<BossDesk step="wrap" />} />
      <Explain
        id="51-015"
        section={WRAP}
        phase="know"
        title={<>หน้าต่างช่องเดียว: คำถามเข้า คำตอบออก</>}
        body={<>หัวหน้าเขียนได้บรรทัดเดียว ได้กลับมาบรรทัดเดียว ถ้าคืนแค่ข้อความสุดท้าย งานข้างในไม่กลับมาด้วย</>}
        visual={<BossDesk step="wrap" mark="window" />}
      />
      <Code
        id="51-016"
        section={WRAP}
        phase="know"
        title={<>agentAsTool: ฟังก์ชันเดียวจบ</>}
        body={<><C>tool()</C> ตัวเดียวกับ Part 12 ต่างที่ฟังก์ชันข้างในเป็น agent ทั้งตัว</>}
        snippet="agentAsTool"
        lines={[[33, 45]]}
      />
      <Explain
        id="51-017"
        section={WRAP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ agentAsTool</>}
        body={<>ฟังก์ชันข้างใน ชื่อกับคำอธิบาย และ schema</>}
        visual={<BossFlow steps={['1 ฟังก์ชัน async', '2 name / description', '3 schema question']} />}
      />
      <Code
        id="51-018"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 1: ข้างใน invoke แล้วคืนบรรทัดสุดท้าย</>}
        body={<>เรียกผู้เชี่ยวชาญด้วยคำถามเดียว แล้วคืนแค่ข้อความสุดท้ายของเขา</>}
        snippet="innerReturn"
        lines={[[39, 45]]}
        highlight={[[43, 43]]}
      />
      <Explain
        id="51-019"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 2: schema มีช่องเดียว question</>}
        body={<>เขียนได้แค่คำถาม ไม่มีช่องอื่นให้กรอก</>}
        visual={<BossDesk step="wrap" mark="slip" />}
      />
      <Explain
        id="51-020"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 3: name กับ description</>}
        body={<>หัวหน้าอ่านสองอย่างนี้ก่อนเลือกส่งใคร เหมือน Part 16 แต่บัตรนี้คือคนทั้งคน</>}
        visual={<BossDesk step="wrap" mark="card" />}
      />
      <Code
        id="51-021"
        section={WRAP}
        phase="example"
        title={<>บัตรสองใบจากฟังก์ชันเดียว</>}
        body={<>ผู้เชี่ยวชาญคนที่สอง (คำนวณ) ใช้ฟังก์ชันเดิม เปลี่ยนแค่ชื่อกับคำอธิบาย</>}
        snippet="twoCards"
        lines={[[49, 58]]}
      />
      <Explain
        id="51-022"
        section={WRAP}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดตอนห่อ</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="51-023"
        section={WRAP}
        phase="watchout"
        title={<>คืน state ทั้งก้อน</>}
        symptom={<>tool คืนมา 3,066 ตัวอักษร หัวหน้าตอบเพี้ยน</>}
        cause={<>คืน <C>result</C> แทนข้อความ</>}
        fix={<>คืน <C>result.messages.at(-1)?.text</C></>}
        visual={<BossDesk step="wrap" mark="toobig" />}
      />
      <Output
        id="51-024"
        section={WRAP}
        phase="watchout"
        title={<>ของจริง: ใบส่งของที่หัวหน้าต้องอ่าน</>}
        body={<>ขึ้นต้นด้วย <C>{'{"messages":[{"lc":1,…'}</C> — state ทั้งก้อน ไม่ใช่คำตอบ</>}
        notice={PROBE}
        snippet="returnState"
      />
      <Error
        id="51-025"
        section={WRAP}
        phase="watchout"
        title={<>เอา agent ใส่ tools ตรง ๆ</>}
        symptom={<>ไม่มี error แต่ไม่มีใครรับงาน — {PROBE}</>}
        cause={<>agent ไม่ใช่บัตร: ไม่มีชื่อ ไม่มีคำอธิบาย</>}
        fix={<>ห่อด้วย <C>tool()</C> ก่อน</>}
        blocks={[outputs.agentInTools]}
      />

      {/* ---------------- Topic 3: the head ---------------- */}
      <Topic id="51-026" section={BOSS} topic="boss" title={<>{BOSS}</>} body={<>เลือกเองว่าใครทำ</>} visual={<BossDesk step="boss" />} />
      <Explain
        id="51-027"
        section={BOSS}
        phase="know"
        title={<>หัวหน้าเป็น agent ธรรมดา</>}
        body={<>สร้างเหมือน Part 15 ใช้ llm ตัวเดียวกับผู้เชี่ยวชาญ ต่างแค่ถือบัตรที่ห่อมาแล้วสองใบ</>}
        visual={<BossDesk step="boss" mark="left" />}
      />
      <Code
        id="51-028"
        section={BOSS}
        phase="know"
        title={<>supervisor: tools คือบัตรสองใบ</>}
        body={<>ไม่มีการเรียกผู้เชี่ยวชาญในโค้ดนี้ — หัวหน้าเลือกเองตอนรัน ด้วยลูปเดิมของ Part 15</>}
        snippet="supervisor"
        lines={[[60, 69]]}
      />
      <Explain
        id="51-029"
        section={BOSS}
        phase="parts"
        title={<>ต่อไป: 4 เรื่องของวงจรหัวหน้า</>}
        body={<>วงจรซ้อน สองใบในรอบเดียว สิ่งที่หัวหน้าเห็น และราคา</>}
        visual={<BossFlow steps={['1 วงจรซ้อน', '2 สองใบในรอบเดียว', '3 สิ่งที่เห็น', '4 ราคา']} />}
      />
      <Explain
        id="51-030"
        section={BOSS}
        phase="parts"
        title={<>วงจรซ้อนวงจร</>}
        body={<>ใบเบิก 1 ใบ → ผู้เชี่ยวชาญวนจนจบ → คืนบรรทัดเดียว → หัวหน้าอ่านต่อ</>}
        visual={<BossDesk step="trace" />}
      />
      <Output
        id="51-031"
        section={BOSS}
        phase="parts"
        title={<>ผลจริง: ใบเบิก 2 ใบในรอบเดียว</>}
        body={<>ai ใบเดียวมี <C>tool_calls</C> สองใบ — ครัวเรียกสองครั้งในรอบเดียว แล้วได้ tool 2 ใบสั้น ๆ</>}
        notice={PROBE}
        snippet="bossBox"
      />
      <Explain
        id="51-032"
        section={BOSS}
        phase="parts"
        title={<>สิ่งที่หัวหน้าเห็น มีแค่นี้</>}
        body={<>กล่องของหัวหน้า 5 ใบ ข้างในผู้เชี่ยวชาญมีอีก 4 ใบที่เขาไม่เห็น และ getState ก็ไม่เห็น</>}
        visual={<BossDesk step="hidden" />}
      />
      <Explain
        id="51-033"
        section={BOSS}
        phase="parts"
        title={<>ราคาที่ต้องจ่าย</>}
        body={<>ทุกใบเบิก = เที่ยวของหัวหน้า + ลูปของผู้เชี่ยวชาญเอง ถามซ้ำก็แพงเท่าเดิม</>}
        visual={<BossDesk step="cost" />}
      />
      <Example
        id="51-034"
        section={BOSS}
        phase="example"
        title={<>ทั้งโปรแกรม: ถามครั้งเดียว ได้สองเรื่อง</>}
        body={<>1 invoke จบในตัว — สองคำตอบนี้หัวหน้าเขียนเอง</>}
        notice={<>ตัดบางบรรทัดของผลจริง (…)</>}
        snippet="runLesson"
        lines={[[71, 77]]}
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="51-035"
        section="Closing"
        title={<>ใช้ไม่ได้ตรงไหน</>}
        body={<>พนักงานจริงคุยกับลูกค้าเองได้และจำงานเก่าได้ แต่ผู้เชี่ยวชาญต้องผ่านหัวหน้าและเริ่มใหม่ทุกครั้ง</>}
        visual={<BossDesk step="break" />}
      />
      <Compare
        id="51-036"
        section="Closing"
        title={<>agent เดียว หรือหัวหน้าทีม</>}
        left={<><B>งานเดียว ไม่กี่บัตร</B>: agent เดียวพอ (Part 16)</>}
        right={<><B>หลายด้าน คำสั่งยาว</B>: หัวหน้า + ผู้เชี่ยวชาญ</>}
        takeaway={<>แยกเมื่อคำสั่งปนกัน แต่จ่ายเพิ่มทุกครั้ง</>}
      />
      <Summary
        id="51-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้างผู้เชี่ยวชาญถือบัตรชุดเดียว</>,
          <>ห่อเป็นบัตรด้วย <C>tool()</C></>,
          <>หัวหน้าเลือกเองว่าใครทำ</>,
          <>เห็นแค่บรรทัดสุดท้าย จ่ายเพิ่มทุกใบเบิก</>,
          <>ต่อไป Part 52: ทนพัง</>,
        ]}
      />
      <Sources
        id="51-038"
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
