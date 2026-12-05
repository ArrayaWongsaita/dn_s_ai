import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, I, Output, Sources, Summary, Topic } from '../components';
import { AgentDesk, SlipTrace, Stack } from '../visuals/part-15';
import { listings, meta, outputs, topics } from './part-15.data';

const CONFIG = 'createAgent: สามชิ้นที่ต้องบอก';
const INVOKE = 'agent.invoke: เรียกครั้งเดียว';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part15() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="15-001"
        section="Opening"
        title={<>สร้าง agent ตัวแรก</>}
        body={<>จบ Part นี้ คุณสร้าง agent จากสามค่า เรียกครั้งเดียว และอ่านทุกใบในลูปที่มันวิ่งให้ได้</>}
      />
      <Explain
        id="15-002"
        section="Opening"
        title={<>ทางเดิม: สองลูปใน CLI</>}
        body={<>Part 14: ลูปนอกถามคำถาม; ลูปใน <C>invoke</C> → <C>tool_calls</C> → <C>calculateTool.invoke</C> → push ToolMessage → invoke อีก จน <C>tool_calls</C> ว่าง</>}
        visual={<AgentDesk step="manual" />}
      />
      <Explain
        id="15-003"
        section="Opening"
        title={<>createAgent ย้ายลูปในไปไว้ข้างใน</>}
        body={<>ให้ <C>model</C>, <C>tools</C>, <C>systemPrompt</C> แล้วเรียกครั้งเดียว — agent วนลูปในเดิมให้เอง</>}
        visual={<AgentDesk step="agent" />}
      />
      <Explain
        id="15-004"
        section="Opening"
        title={<>agent คือโมเดลที่เรียก tool ซ้ำจนจบ</>}
        body={<>โมเดลเลือกเองว่าจะเรียก tool อะไร กี่ครั้ง ลูปหยุดเมื่อโมเดลตอบโดยไม่ขอ tool แล้ว</>}
        visual={<AgentDesk step="loop" />}
      />

      {/* ---------------- Topic 1: createAgent ---------------- */}
      <Topic id="15-005" section={CONFIG} topic="createagent" title={<>createAgent: สามชิ้นที่ต้องบอก</>} body={<>จ้างพนักงานหนึ่งคน</>} visual={<AgentDesk step="config" />} />
      <Explain
        id="15-006"
        section={CONFIG}
        phase="know"
        title={<>ประกอบพนักงานจากสามค่า</>}
        body={<>คุยกับใคร (<C>model</C>), เบิกอะไรได้ (<C>tools</C>), กฎประจำตัว (<C>systemPrompt</C>) — createAgent จาก <C>langchain</C> เอาสามค่านี้ไปตั้งลูปให้</>}
        visual={<AgentDesk step="config" highlight="labels" />}
      />
      <Explain
        id="15-007"
        section={CONFIG}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ createAgent</>}
        body={<>model, tools, systemPrompt — ขาดชิ้นไหน agent ก็ทำงานนี้ไม่ได้</>}
        visual={<Stack steps={['1 model', '2 tools', '3 systemPrompt']} />}
      />
      <Explain
        id="15-008"
        section={CONFIG}
        phase="parts"
        title={<>ชิ้นที่ 1: model</>}
        body={<><C>model: llm</C> — llm คือ ChatOpenAI ที่ต่อ BASE_URL ไว้แล้วจาก Part 8; agent ใช้ตัวนี้คิดทุกครั้งที่วน</>}
        visual={<AgentDesk step="config" highlight="model" />}
      />
      <Explain
        id="15-009"
        section={CONFIG}
        phase="parts"
        title={<>ชิ้นที่ 2: tools</>}
        body={<><C>tools: [calculateTool]</C> — array ของ tool ที่ห่อด้วย <C>tool()</C> แล้วจาก Part 12; ไม่ต้อง <C>bindTools</C> เอง (ใส่หลายใบได้)</>}
        visual={<AgentDesk step="config" highlight="tools" />}
      />
      <Explain
        id="15-010"
        section={CONFIG}
        phase="parts"
        title={<>ชิ้นที่ 3: systemPrompt</>}
        body={<>string คำสั่งประจำตัว: บทบาท + กฎ <I>"ถ้ามีการคำนวณเลขให้เรียก calculate เสมอ"</I></>}
        visual={<AgentDesk step="config" highlight="prompt" />}
      />
      <Code
        id="15-011"
        section={CONFIG}
        phase="example"
        title={<>สร้างครั้งเดียว เรียกครั้งเดียว</>}
        body={<>ลูปที่ Part 14 เขียนเองหายไป เหลือแค่ประกาศ agent แล้ว invoke</>}
        snippet="lesson"
        lines={[[18, 27]]}
      />

      {/* ---------------- Topic 2: agent.invoke ---------------- */}
      <Topic id="15-012" section={INVOKE} topic="invoke" title={<>agent.invoke: เรียกครั้งเดียว</>} body={<>ยื่นใบเดียว ได้ทุกใบของลูป</>} visual={<SlipTrace step="trace" />} />
      <Explain
        id="15-013"
        section={INVOKE}
        phase="know"
        title={<>ผลที่ได้คือ state ไม่ใช่ AIMessage</>}
        body={<>state คือกล่องเก็บค่าของงาน; invoke คืน <C>{'{ messages }'}</C> ที่เก็บทุกใบ — ตัว state ไม่มี <C>.content</C> เหมือน <C>llm.invoke</C></>}
        visual={<SlipTrace step="state" />}
      />
      <Explain
        id="15-014"
        section={INVOKE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ agent.invoke</>}
        body={<>ใบที่ส่งเข้า, ทุกใบที่ได้กลับ และใบสุดท้าย</>}
        visual={<Stack steps={['1 messages ที่ส่งเข้า', '2 result.messages', '3 at(-1).text']} />}
      />
      <Explain
        id="15-015"
        section={INVOKE}
        phase="parts"
        title={<>ชิ้นที่ 1: messages ที่ส่งเข้า</>}
        body={<><C>agent.invoke({'{ messages: [...] }'})</C> — object ที่มี key <C>messages</C>; string ใช้ไม่ได้</>}
        visual={<SlipTrace step="order" />}
      />
      <Explain
        id="15-016"
        section={INVOKE}
        phase="parts"
        title={<>ชิ้นที่ 2: result.messages เก็บทุกใบ</>}
        body={<>human → AIMessage (ใบเบิก <C>tool_calls</C>, text ว่าง) → ToolMessage (ใบส่งของ) → AIMessage (จานมาตรฐาน)</>}
        visual={<SlipTrace step="trace" />}
      />
      <Explain
        id="15-017"
        section={INVOKE}
        phase="parts"
        title={<>ชิ้นที่ 3: คำตอบอยู่ใบสุดท้าย</>}
        body={<>อ่าน <C>result.messages.at(-1)?.text</C>; ใบแรก <C>messages[0]</C> คือคำถามของเรา ไม่ใช่คำตอบ</>}
        visual={<SlipTrace step="final" />}
      />
      <Example
        id="15-018"
        section={INVOKE}
        phase="example"
        title={<>โปรแกรมเต็ม: invoke แล้วพิมพ์ทุกใบ</>}
        body={<>ลูป <C>for</C> พิมพ์ type กับ text ของทุกใบ; สังเกตใบ AIMessage ที่ขอ tool มี text ว่าง</>}
        snippet="lessonTrace"
        lines={[[25, 32]]}
      />
      <Explain
        id="15-019"
        section={INVOKE}
        phase="watchout"
        title={<>ต่อไป: 3 จุดที่อ่านผลผิด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="15-020"
        section={INVOKE}
        phase="watchout"
        title={<>อ่าน result.content เหมือน llm.invoke</>}
        symptom={<>ได้ <C>undefined</C></>}
        cause={<>result เป็น state <C>{'{ messages }'}</C> ไม่ใช่ AIMessage</>}
        fix={<>อ่าน <C>result.messages.at(-1).text</C></>}
        visual={<SlipTrace step="wrongContent" />}
      />
      <Output
        id="15-021"
        section={INVOKE}
        phase="watchout"
        title={<>ของจริง: result มีแต่ messages</>}
        body={<>Object.keys(result) มี key เดียว และ <C>result.content</C> เป็น undefined</>}
        snippet="probeA"
      />
      <Error
        id="15-022"
        section={INVOKE}
        phase="watchout"
        title={<>หยิบ messages[0] เป็นคำตอบ</>}
        symptom={<>ได้คำถามของตัวเอง</>}
        cause={<>ใบแรกคือ human ส่วนคำตอบคือ AIMessage ใบสุดท้าย</>}
        fix={<>ใช้ <C>messages.at(-1)</C></>}
        visual={<SlipTrace step="wrongFirst" />}
      />
      <Output
        id="15-023"
        section={INVOKE}
        phase="watchout"
        title={<>ของจริง: ใบแรกกับใบสุดท้าย</>}
        body={<><C>messages[0]</C> เป็น human; <C>at(-1)</C> เป็น AIMessage พร้อมคำตอบ</>}
        snippet="probeD"
        notice={<>ผลจริงอีกรอบ; โมเดลใส่ ** ครอบคำตอบเอง</>}
      />
      <Error
        id="15-024"
        section={INVOKE}
        phase="watchout"
        title={<>ส่ง string เข้า agent.invoke</>}
        symptom={<>InvalidUpdateError</>}
        cause={<>ตัวรัน agent (LangGraph) ต้องการ state object ที่มี <C>messages</C></>}
        fix={<><C>invoke({'{ messages: [...] }'})</C></>}
        visual={<SlipTrace step="wrongInput" />}
      />
      <Output
        id="15-025"
        section={INVOKE}
        phase="watchout"
        title={<>ของจริง: string ใช้ไม่ได้</>}
        body={<>ขึ้นต้นด้วย <C>InvalidUpdateError</C> และบอกว่าฝั่งเริ่มต้นได้ string</>}
        snippet="probeC"
        notice={<>ตัด URL ท้าย error ด้วย …; คำว่า Command เป็นข้อความภายในของ LangGraph</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="15-026"
        section="Closing"
        title={<>เขียนลูปเอง หรือให้ agent วน</>}
        left={<><B>Part 14</B>: while, invoke, tool.invoke, push เอง</>}
        right={<><B>Part 15</B>: createAgent + invoke ครั้งเดียว</>}
        takeaway={<>โค้ดสั้นลง แต่ยังเป็น llm ตัวเดิม</>}
      />
      <Explain
        id="15-027"
        section="Closing"
        title={<>เพดานการวน: MAX_ROUNDS กับ recursionLimit</>}
        body={<>Part 5 เราใส่ <C>MAX_ROUNDS = 5</C> เอง; agent มี <C>recursionLimit</C> 25 ขั้น: เรียกโมเดลหรือรัน tool นับครั้งละขั้น</>}
        visual={<AgentDesk step="limit" />}
      />
      <Output
        id="15-028"
        section="Closing"
        title={<>เพดานการวน: recursionLimit</>}
        body={<>โค้ดทดลองใส่ <C>{'{ recursionLimit: 2 }'}</C> ตอน invoke: ครบ 2 ขั้นแล้วยังไม่จบ จึงได้ GraphRecursionError</>}
        snippet="probeG"
        notice={<>ตัด URL ท้าย error ด้วย …</>}
      />
      <Summary
        id="15-029"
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
        id="15-030"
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
