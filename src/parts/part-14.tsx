import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Objectives, Output, Sources, Summary, Topic } from '../components';
import { TwoLoops } from '../visuals/part-07';
import { Stack } from '../visuals/part-12';
import { ChatLoop, ToolLoop } from '../visuals/part-14';
import { listings, meta, outputs, topics } from './part-14.data';

const TOOL = 'ลูป tool: หลายใบในหนึ่งรอบ';
const CHAT = 'ลูปแชท: จำและปิดให้จบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part14() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="14-001"
        section="Opening"
        title={<>แชทในเทอร์มินัลด้วย LangChain</>}
        body={<>จบ Part นี้ คุณต่อลูป tool ของ LangChain เข้ากับ CLI chat ที่คุยหลายเทิร์นและออกได้ไม่ค้าง</>}
      />
      <Explain
        id="14-002"
        section="Opening"
        title={<>Part 7: สองลูปที่เราประกอบเอง</>}
        body={<>ลูปนอกรอคำถาม, ลูปใน chat → runTool → tool message; readline กับ messages อยู่ข้ามเทิร์น</>}
        visual={<TwoLoops />}
      />
      <Explain
        id="14-003"
        section="Opening"
        title={<>จาก Part 12: บัตรรายการ → ใบเบิก → ใบส่งของ</>}
        body={<>Part 12 ทำครบแล้ว; Part นี้ไม่สอนซ้ำ — เอามาใส่ลูปของ CLI</>}
        visual={<Stack steps={['tool(): เย็บบัตรรายการ', 'bindTools(): ยื่นบัตรให้ครัว', 'tool_calls: ใบเบิก', 'ToolMessage: ใบส่งของ']} />}
      />
      <Explain
        id="14-004"
        section="Opening"
        title={<>Part นี้: ลูปเดิม แต่ข้างในเป็น LangChain</>}
        body={<>โครงสองลูปของ Part 7 ยังอยู่; ลูปในเปลี่ยนจาก chat/runTool เป็น llmWithTools และ for tool_calls</>}
        visual={<ChatLoop step="both" />}
      />
      <Objectives
        id="14-005"
        section="Opening"
        title={<>Part นี้เพิ่มอะไร</>}
        items={[
          <>วน <C>tool_calls</C> หลายใบ</>,
          <>push AIMessage ก่อน ToolMessage</>,
          <>จำบทสนทนาข้ามเทิร์น</>,
          <>ปิด readline ให้จบ</>,
        ]}
        visual={<Stack steps={['1 หลายใบ', '2 push', '3 จำ', '4 close']} />}
      />

      {/* ---------------- Topic 1: the tool loop ---------------- */}
      <Topic id="14-006" section={TOOL} topic="tool" title={<>ลูป tool: หลายใบในหนึ่งรอบ</>} body={<>ครัวขอหลายใบ เราเดินหยิบทุกใบ</>} visual={<ToolLoop step="call" />} />
      <Explain
        id="14-007"
        section={TOOL}
        phase="know"
        title={<>Part 12 หยิบใบเดียว; ที่นี่มี array</>}
        body={<><C>response.tool_calls</C> เป็น array; หนึ่งคำถามอาจได้สองใบ; แต่ละใบมี <C>name</C>/<C>args</C>/<C>id</C> แบบ Part 4</>}
        visual={<ToolLoop step="call" highlight="array" />}
      />
      <Output
        id="14-008"
        section={TOOL}
        phase="know"
        title={<>ผลจริง: สองใบในรอบเดียว</>}
        body={<>ถาม (12+8) และ 7*6; <C>tool_calls</C> มี 2 ใบ; <C>for</C> วิ่งครบทั้งสอง</>}
        snippet="twoCalls"
      />
      <Explain
        id="14-009"
        section={TOOL}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของลูปใน</>}
        body={<>for each วิ่งทุกใบ, push ใบเบิกก่อน และวน invoke จนว่าง</>}
        visual={<Stack steps={['1  for each', '2  push', '3  invoke again']} />}
      />
      <Explain
        id="14-010"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: for (const toolCall of toolCalls)</>}
        body={<><C>toolCalls</C> อาจมี 0, 1 หรือหลายใบ; <C>for</C> วิ่งทีละใบ; ใบเดียวก็ใช้ loop นี้</>}
        visual={<ToolLoop step="for" highlight="for" />}
      />
      <Explain
        id="14-011"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2: push response ก่อน ToolMessage</>}
        body={<>AIMessage ที่มี <C>tool_calls</C> เป็นใบเบิกต้นทาง; ToolMessage ทุกใบต้องมีใบนี้อยู่ใน <C>messages</C> ก่อน</>}
        visual={<ToolLoop step="stack" highlight="assistant" />}
      />
      <Explain
        id="14-012"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 3: วน invoke จน tool_calls ว่าง</>}
        body={<>push ใบส่งของครบทุกใบแล้ว invoke อีกครั้ง; ว่างเมื่อไรพิมพ์ <C>response.text</C> แล้วออกจากลูปใน</>}
        visual={<ToolLoop step="again" highlight="invoke" />}
      />
      <Code
        id="14-013"
        section={TOOL}
        phase="example"
        title={<>ลูปใน: หยุดหรือ for ต่อ</>}
        body={<>หลัง push response: <C>tool_calls</C> ว่างพิมพ์ text แล้ว break; ไม่งั้น <C>for</C> วิ่งทุกใบแล้ว push ToolMessage</>}
        snippet="lesson"
        lines={[[50, 54], [57, 58], [60, 60]]}
        highlight={[[57, 58]]}
      />
      <Explain
        id="14-014"
        section={TOOL}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>ใช้ <C>llm</C> เปล่าในลูป — tool ไม่ติดไป</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="14-015"
        section={TOOL}
        phase="watchout"
        title={<>invoke llm เปล่า: ไม่มีใบเบิก</>}
        symptom={<>ไม่มี <C>[tool]</C> line; <C>tool_calls</C> เป็น <C>[]</C></>}
        cause={<><C>bindTools</C> คืน object ใหม่; <C>llm</C> เดิมไม่มี tool</>}
        fix={<>invoke <C>llmWithTools</C> ตัวที่ผูกแล้ว</>}
        visual={<ToolLoop step="plain" />}
      />
      <Output
        id="14-016"
        section={TOOL}
        phase="watchout"
        title={<>ของจริง: llm เปล่าตอบถูกแต่ไม่ผ่าน tool</>}
        body={<>ถาม <C>123 × 45</C>: <C>5,535</C> ถูกแต่ <C>tool_calls</C> ว่าง; ไม่เคยรัน <C>calculate</C></>}
        notice={<>ตัดบรรทัด bindTools ที่ยืนยัน object ใหม่ออก (…)</>}
        snippet="plainLlm"
      />

      {/* ---------------- Topic 2: the chat loop ---------------- */}
      <Topic id="14-017" section={CHAT} topic="chat" title={<>ลูปแชท: จำและปิดให้จบ</>} body={<>ลูปนอกของ Part 7 ยังอยู่</>} visual={<ChatLoop step="both" />} />
      <Explain
        id="14-018"
        section={CHAT}
        phase="know"
        title={<>ลูปนอก: ถาม → ลูปในจบ → ถามอีก</>}
        body={<><C>question</C> รอคำถาม; push <C>HumanMessage</C>; ลูปใน (ลูป tool ของหัวข้อแรก) ทำและพิมพ์; แล้วกลับไปรอคำถามถัดไป</>}
        visual={<ChatLoop step="outer" />}
      />
      <Explain
        id="14-019"
        section={CHAT}
        phase="know"
        title={<>messages อยู่นอกลูป จึงจำได้</>}
        body={<>ประกาศครั้งเดียว เริ่มด้วย <C>SystemMessage</C>; ทุกเทิร์น push HumanMessage กับ AIMessage; ถ้าเรียก tool เพิ่ม ToolMessage</>}
        visual={<ChatLoop step="slips" />}
      />
      <Explain
        id="14-020"
        section={CHAT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของลูปแชท</>}
        body={<>รับคำถาม, เก็บ history, ลูปใน, ปิดช่อง</>}
        visual={<Stack steps={['1  question', '2  messages', '3  inner loop', '4  close']} />}
      />
      <Code
        id="14-021"
        section={CHAT}
        phase="parts"
        title={<>ชิ้นที่ 1: question รอหนึ่งบรรทัด</>}
        body={<>ใช้ <C>rl</C> ที่เปิดไว้แล้ว: <C>await rl.question</C>; trim; ว่างข้าม; exit/quit break; try/catch แล้ว break (Ctrl+D)</>}
        snippet="lesson"
        lines={[[31, 41]]}
      />
      <Code
        id="14-022"
        section={CHAT}
        phase="parts"
        title={<>ชิ้นที่ 2: messages อยู่นอกลูป</>}
        body={<>SystemMessage ใบนอกสุด; ทุกเทิร์น push HumanMessage; คำตอบและ ToolMessage push ในลูปใน</>}
        notice={<>ตัดข้อความ system กับบรรทัดปิด array (…)</>}
        snippet="lesson"
        lines={[[23, 24], [43, 43]]}
      />
      <Explain
        id="14-023"
        section={CHAT}
        phase="parts"
        title={<>ชิ้นที่ 3: ลูปในคือลูป tool ของหัวข้อแรก</>}
        body={<>ลูปในไม่รู้จัก readline; มันทำหนึ่งคำถามให้จบ; พิมพ์แล้วคืนการควบคุมให้ลูปนอก</>}
        visual={<ChatLoop step="inner" />}
      />
      <Code
        id="14-024"
        section={CHAT}
        phase="parts"
        title={<>ชิ้นที่ 4: ปิดช่องด้วย rl.close()</>}
        body={<>ลูปจบแล้วต้องคืน stdin; ไม่ปิด โปรเซสจะยังรออยู่</>}
        snippet="lesson"
        lines={[[63, 65]]}
      />
      <Output
        id="14-025"
        section={CHAT}
        phase="example"
        title={<>ผลจริงสองเทิร์น: จำ 5,535 ได้</>}
        body={<>เทิร์น 2 "บวก 3 อีก" ไม่มีเลข; โมเดลอ่าน history แล้วใส่ <C>a: 5535</C> เอง — tool ไม่จำ</>}
        notice={<>ตัดบรรทัดว่างจากการกด Enter (…)</>}
        snippet="twoTurns"
      />
      <Explain
        id="14-026"
        section={CHAT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดตอนออก</>}
        body={<>ลืม <C>rl.close()</C> แล้วโปรแกรมไม่จบ</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="14-027"
        section={CHAT}
        phase="watchout"
        title={<>ลืม rl.close(): พิมพ์ exit แล้วค้าง</>}
        symptom={<>ลูปจบ แต่ shell ไม่กลับมา</>}
        cause={<>readline ยังถือ stdin อยู่</>}
        fix={<>เรียก <C>rl.close()</C> หลังลูป</>}
        visual={<ChatLoop step="hang" />}
      />
      <Output
        id="14-028"
        section={CHAT}
        phase="watchout"
        title={<>ของจริง: 4 วินาทีแล้วยังไม่จบ</>}
        body={<>จบลูปแล้ว แต่โปรเซสยังรอ stdin</>}
        notice={<>จากการทดลอง: ยังไม่มี shell prompt หลัง 4 วินาที</>}
        snippet="noClose"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="14-029"
        section="Closing"
        title={<>Part 7 กับ Part 14</>}
        left={<><B>axios</B>: <C>chat()</C>, <C>runTool()</C>, <C>JSON.parse</C>, role tool</>}
        right={<><B>LangChain</B>: <C>bindTools</C> + <C>invoke</C> + ToolMessage</>}
        takeaway={<>เดิม: readline, history, สองลูป, <C>rl.close()</C></>}
      />
      <Summary
        id="14-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>วน <C>tool_calls</C> หลายใบด้วย <C>for</C></>,
          <>push AIMessage ก่อน ToolMessage</>,
          <>จำบทสนทนาข้ามเทิร์น</>,
          <>ปิด readline ด้วย <C>rl.close()</C></>,
          <>ต่อไป Part 15: <C>createAgent</C> วนให้</>,
        ]}
      />
      <Sources
        id="14-031"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models, Tool calling (tool execution loop, ToolMessage) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain docs: Messages (tool_calls, ToolMessage, growing history) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools (tool(), return values) (docs.langchain.com)</A>,
          <A href="https://nodejs.org/api/readline.html">Node.js docs: Readline (rl.question, rl.close, process termination) (nodejs.org)</A>,
        ]}
      />
    </Deck>
  );
}
