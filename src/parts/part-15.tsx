import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, I, Output, Sources, Summary, Topic } from '../components';
import { AgentCard, AgentDesk, Ceiling, SlipTrace } from '../visuals/part-15';
import { listings, meta, outputs, topics } from './part-15.data';

const CONFIG = 'createAgent: สามค่าที่ต้องบอก';
const INVOKE = 'agent.invoke: เรียกครั้งเดียว';

export default function Part15() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="15-001"
        section="Opening"
        title={<>สร้าง agent ตัวแรก</>}
        body={<>จบ Part นี้ คุณสร้าง agent จากสามค่า เรียกครั้งเดียว และอ่านทุกใบที่ลูปของมันเก็บไว้ได้</>}
      />
      <Explain
        id="15-002"
        section="Opening"
        title={<>ทางเดิม: ลูปในเป็นโค้ดเรา</>}
        body={<>Part 14: ลูปในเป็นของเรา — invoke → tool_calls → calculateTool.invoke → ต่อ ToolMessage → invoke อีก จน tool_calls ว่าง</>}
        visual={<AgentDesk step="manual" />}
      />
      <Explain
        id="15-003"
        section="Opening"
        title={<>agent คือพนักงานที่ถือลูปใน</>}
        body={<>รวม llm, บัตร tool และลูปไว้ใน object เดียว; โมเดลเลือกเองว่าจะขอ tool อะไร กี่ครั้ง แล้ววนจนจบ</>}
        visual={<AgentDesk step="agent" />}
      />
      <Explain
        id="15-004"
        section="Opening"
        title={<>ลูปหยุดเมื่อครัวไม่ขอ tool</>}
        body={<>ทุกเที่ยว agent ส่ง messages ไปครัว; ถ้าครัวตอบด้วย tool_calls มันรัน tool แล้ววนใหม่ จนได้ AIMessage ที่ไม่ขออีก</>}
        visual={<AgentDesk step="loop" />}
      />

      {/* ---------------- Topic 1: createAgent ---------------- */}
      <Topic
        id="15-005"
        section={CONFIG}
        topic="createagent"
        title={<>{CONFIG}</>}
        body={<>พนักงานใหม่หนึ่งคนต้องรู้สามอย่าง</>}
        visual={<AgentCard />}
      />
      <Explain
        id="15-006"
        section={CONFIG}
        phase="know"
        title={<>ประกอบ agent จากสามค่า</>}
        body={<>คุยกับใคร (model), เบิกอะไรได้ (tools), กฎประจำตัว (systemPrompt) — createAgent เอาสามค่านี้ไปตั้งลูปให้</>}
        visual={<AgentCard highlight="labels" />}
      />
      <Explain
        id="15-007"
        section={CONFIG}
        phase="parts"
        title={<>ชิ้นที่ 1: model — คุยกับใคร</>}
        body={<><C>llm</C> คือ ChatOpenAI ที่ต่อ BASE_URL ไว้แล้วจาก Part 8; agent ใช้ตัวนี้คิดทุกเที่ยวที่วน</>}
        visual={<AgentCard highlight="model" />}
      />
      <Explain
        id="15-008"
        section={CONFIG}
        phase="parts"
        title={<>ชิ้นที่ 2: tools — เบิกอะไรได้</>}
        body={<>array ของ tool ที่ห่อด้วย <C>tool()</C> มาจาก Part 12 — createAgent ผูกบัตรให้โมเดลเอง ไม่ต้อง <C>bindTools</C></>}
        visual={<AgentCard highlight="tools" />}
      />
      <Explain
        id="15-009"
        section={CONFIG}
        phase="parts"
        title={<>ชิ้นที่ 3: systemPrompt — กฎประจำตัว</>}
        body={<>string บทบาท + กฎ เช่น <I>&quot;ถ้ามีการคำนวณเลขให้เรียก tool calculate เสมอ&quot;</I> — โมเดลอ่านทุกเที่ยว</>}
        visual={<AgentCard highlight="prompt" />}
      />
      <Code
        id="15-010"
        section={CONFIG}
        phase="example"
        title={<>สร้าง agent ครั้งเดียว</>}
        body={<>ประกาศครั้งเดียวตอนต้นไฟล์; ตัวแปร agent เก็บกรอบที่พร้อมรับงาน</>}
        snippet="lesson"
        lines={[[18, 23]]}
      />

      {/* ---------------- Topic 2: agent.invoke ---------------- */}
      <Topic
        id="15-011"
        section={INVOKE}
        topic="invoke"
        title={<>{INVOKE}</>}
        body={<>ยื่นใบเดียว ได้ทุกใบของลูป</>}
        visual={<SlipTrace step="trace" />}
      />
      <Explain
        id="15-012"
        section={INVOKE}
        phase="know"
        title={<>ส่ง object ไป ได้ state กลับมา</>}
        body={<><C>invoke</C> รับ object ที่มี key <C>messages</C> แล้วคืน state ซึ่งเป็นกล่องเก็บทุกใบของงาน — ไม่มี <C>.content</C> เหมือน AIMessage</>}
        visual={<SlipTrace step="flow" />}
      />
      <Explain
        id="15-013"
        section={INVOKE}
        phase="parts"
        title={<>ชิ้นที่ 1: result.messages เก็บทุกใบ</>}
        body={<>สี่ใบเรียงตามที่เกิด: คำถาม, ใบขอ tool, ผล tool, คำตอบ — ทั้งหมดอยู่ใน <C>result.messages</C></>}
        visual={<SlipTrace step="trace" />}
      />
      <Explain
        id="15-014"
        section={INVOKE}
        phase="parts"
        title={<>ชิ้นที่ 2: ใบขอ tool มี text ว่าง</>}
        body={<>AIMessage ใบที่สอง (type ai) พก <C>tool_calls</C> แต่ <C>text</C> เป็น <C>&apos;&apos;</C> — ลูปที่พิมพ์ทุกใบจึงเห็น [ai] เปล่า ๆ</>}
        visual={<SlipTrace step="trace" highlight={1} />}
      />
      <Explain
        id="15-015"
        section={INVOKE}
        phase="parts"
        title={<>ชิ้นที่ 3: คำตอบอยู่ใบสุดท้าย</>}
        body={<>อ่าน <C>result.messages.at(-1)?.text</C>; ใบแรก <C>messages[0]</C> คือคำถามของเรา ไม่ใช่คำตอบ</>}
        visual={<SlipTrace step="final" />}
      />
      <Example
        id="15-016"
        section={INVOKE}
        phase="example"
        title={<>โปรแกรมเต็ม: invoke แล้วพิมพ์ทุกใบ</>}
        body={<>ลูป <C>for</C> พิมพ์ type กับ text ของทุกใบ — สังเกต [ai] ของใบขอ tool: text ว่าง</>}
        snippet="lessonTrace"
        lines={[[25, 32]]}
      />
      <Error
        id="15-017"
        section={INVOKE}
        phase="watchout"
        title={<>อ่าน result.content เหมือน llm.invoke</>}
        symptom={<>ได้ <C>undefined</C></>}
        cause={<>result เป็น state <C>{'{ messages }'}</C> ไม่ใช่ AIMessage</>}
        fix={<>อ่าน <C>result.messages.at(-1).text</C></>}
        visual={<SlipTrace step="wrongContent" />}
      />
      <Output
        id="15-018"
        section={INVOKE}
        phase="watchout"
        title={<>ของจริง: result มีแต่ key messages</>}
        body={<>Object.keys(result) มี key เดียว และ <C>result.content</C> เป็น undefined</>}
        snippet="probeA"
      />
      <Error
        id="15-019"
        section={INVOKE}
        phase="watchout"
        title={<>หยิบ messages[0] มาเป็นคำตอบ</>}
        symptom={<>ได้คำถามของตัวเอง</>}
        cause={<>ใบแรกคือ human; คำตอบคือ AIMessage ใบสุดท้าย</>}
        fix={<>ใช้ <C>messages.at(-1)</C></>}
        visual={<SlipTrace step="wrongFirst" />}
      />
      <Output
        id="15-020"
        section={INVOKE}
        phase="watchout"
        title={<>ของจริง: ใบแรกกับใบสุดท้าย</>}
        body={<><C>messages[0]</C> เป็น human; <C>at(-1)</C> เป็น AIMessage พร้อมคำตอบ</>}
        snippet="probeD"
        notice={<>ผลจริงอีกรอบ; โมเดลใส่ ** ครอบคำตอบเอง</>}
      />
      <Error
        id="15-021"
        section={INVOKE}
        phase="watchout"
        title={<>ส่ง string เข้า agent.invoke</>}
        symptom={<>InvalidUpdateError</>}
        cause={<>ตัวรัน agent ต้องการ object ที่มี key <C>messages</C></>}
        fix={<><C>invoke({'{ messages: [...] }'})</C></>}
        visual={<SlipTrace step="wrongInput" />}
      />
      <Output
        id="15-022"
        section={INVOKE}
        phase="watchout"
        title={<>ของจริง: string ใช้ไม่ได้</>}
        body={<>ขึ้นต้นด้วย <C>InvalidUpdateError</C>; ฝั่งเริ่มต้นได้ string</>}
        snippet="probeC"
        notice={<>ตัด URL ด้วย …; __start__ กับ Command เป็นชื่อภายในของตัวรัน agent</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="15-023"
        section="Closing"
        title={<>เขียนลูปเอง หรือให้ agent วน</>}
        left={<><B>Part 14</B>: while, invoke, tool.invoke, push เอง</>}
        right={<><B>Part 15</B>: createAgent + invoke ครั้งเดียว</>}
        takeaway={<>โค้ดสั้นลง แต่ยังเป็น llm ตัวเดิม</>}
      />
      <Explain
        id="15-024"
        section="Closing"
        title={<>เพดานการวน: MAX_ROUNDS กับ recursionLimit</>}
        body={<>Part 5 เราใส่ <C>MAX_ROUNDS = 5</C> เอง; agent มี <C>recursionLimit</C> 25 ขั้น: เรียกโมเดลหรือรัน tool นับครั้งละขั้น</>}
        visual={<Ceiling />}
      />
      <Output
        id="15-025"
        section="Closing"
        title={<>เพดานการวน: recursionLimit</>}
        body={<>ใส่ <C>{'{ recursionLimit: 2 }'}</C> เป็น argument ที่สองของ <C>invoke</C>: ครบ 2 ขั้นยังไม่จบ จึงได้ GraphRecursionError</>}
        snippet="probeG"
        notice={<>ตัด URL ท้าย error ด้วย …</>}
      />
      <Summary
        id="15-026"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้าง agent ด้วย 3 ค่า</>,
          <>เรียกด้วย <C>invoke({'{ messages }'})</C></>,
          <>อ่าน <C>result.messages</C> ทุกใบ</>,
          <>คำตอบอยู่ที่ <C>at(-1)</C></>,
          <>ต่อไป Part 16: หลาย tool</>,
        ]}
      />
      <Sources
        id="15-027"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents — createAgent, model/tools/systemPrompt, AgentState (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/quickstart">LangChain docs: Quickstart — invoke with messages, read the result (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langgraph/graph-api">LangGraph docs: Graph API — recursion limit, GraphRecursionError (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
