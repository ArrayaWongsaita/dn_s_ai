import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { TwoLoops } from '../visuals/part-07';
import { ChatLoop, ToolLoop } from '../visuals/part-14';
import { listings, meta, outputs, topics } from './part-14.data';

const TOOL = 'ลูป tool: หลายใบในหนึ่งรอบ';
const CHAT = 'ลูปแชท: จำและปิดให้จบ';

export default function Part14() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="14-001"
        section="Opening"
        title={<>แชทในเทอร์มินัลด้วย LangChain</>}
        body={<>จบ Part นี้คุณนั่งคุยในเทอร์มินัลได้หลายเทิร์น ครัวขอ tool กี่ใบก็หยิบครบ และออกได้ไม่ค้าง</>}
      />
      <Explain
        id="14-002"
        section="Opening"
        title={<>Part 7 ประกอบ CLI นี้ไว้แล้ว</>}
        body={<>ลูปนอกรอคำถาม ลูปในตอบหนึ่งคำถาม; <C>readline</C> กับ <C>messages</C> อยู่ข้ามเทิร์น</>}
        visual={<TwoLoops />}
      />
      <Explain
        id="14-003"
        section="Opening"
        title={<>Part 12 เปลี่ยนไส้ในของลูปใน</>}
        body={<><C>bindTools</C> คืน <C>llmWithTools</C> ที่ครัวเห็นบัตร; <C>tool.invoke</C> คืน <C>ToolMessage</C> — แต่ยังรันทีละคำถามและหยิบใบเดียว</>}
      />
      <Objectives
        id="14-004"
        section="Opening"
        title={<>Part นี้เพิ่มอะไร</>}
        items={[
          <>วน <C>tool_calls</C> หลายใบด้วย <C>for</C></>,
          <>push <C>AIMessage</C> ก่อน <C>ToolMessage</C></>,
          <>จำบทสนทนาข้ามเทิร์น</>,
          <>ปิด <C>readline</C> ให้โปรแกรมจบ</>,
        ]}
      />

      {/* ---------------- Topic 1: the tool loop ---------------- */}
      <Topic id="14-005" section={TOOL} topic="tool" title={<>ลูป tool: หลายใบในหนึ่งรอบ</>} body={<>ครัวเขียนใบเบิกหลายใบในรอบเดียว</>} visual={<ToolLoop step="slips" />} />
      <Explain
        id="14-006"
        section={TOOL}
        phase="know"
        title={<>หนึ่งคำถาม ขอได้หลายใบ</>}
        body={<><C>response.tool_calls</C> เป็น array; Part 12 หยิบ <C>[0]</C> ใบเดียว — ที่นี่ <C>for</C> ต้องวิ่งทุกใบ</>}
        visual={<ToolLoop step="slips" mark="slips" />}
      />
      <Output
        id="14-007"
        section={TOOL}
        phase="know"
        title={<>ผลจริง: สองใบในรอบเดียว</>}
        body={<>ถามสองอย่างในประโยคเดียว ครัวเขียนใบเบิกสองใบ แล้วลูปหยิบครบทั้งสอง</>}
        notice={<>จากโค้ดทดลองที่พิมพ์ <C>tool_calls</C> ทุกใบออกมา</>}
        snippet="twoCalls"
      />
      <Steps
        id="14-008"
        section={TOOL}
        phase="parts"
        title={<>ลูปในมีสามท่อน</>}
        items={[
          <>invoke ด้วย <C>llmWithTools</C> แล้ว push response</>,
          <>ว่างไหม: <C>tool_calls</C> เป็น <C>[]</C> แปลว่าจบ</>,
          <>ไม่ว่าง: <C>for</C> วิ่งทุกใบ</>,
        ]}
      />
      <Code
        id="14-009"
        section={TOOL}
        phase="parts"
        title={<>ท่อนที่ 1: เรียกครัวด้วย llmWithTools</>}
        body={<><C>bindTools</C> คืน object ใหม่; <C>invoke</C> ตัวนี้ครัวจึงเห็นบัตร <C>calculateTool</C></>}
        snippet="lesson"
        lines={[[19, 19], [47, 48]]}
        highlight={[[19, 19]]}
      />
      <Explain
        id="14-010"
        section={TOOL}
        phase="parts"
        title={<>ท่อนที่ 1 ต่อ: push response ก่อน ToolMessage</>}
        body={<>ทุก <C>ToolMessage</C> อ้าง <C>tool_call_id</C> ของ <C>AIMessage</C> ที่ขอ; ใบนั้นต้องอยู่ใน <C>messages</C> ก่อน</>}
        visual={<ToolLoop step="slips" mark="ai" />}
      />
      <Code
        id="14-011"
        section={TOOL}
        phase="parts"
        title={<>ท่อนที่ 2: tool_calls ว่าง แปลว่าจบ</>}
        body={<>ครัวตอบเป็นข้อความแล้ว: พิมพ์ <C>response.text</C> แล้ว <C>break</C> ออกจากลูปใน</>}
        snippet="lesson"
        lines={[[50, 54]]}
        highlight={[[51, 51]]}
      />
      <Explain
        id="14-012"
        section={TOOL}
        phase="parts"
        title={<>ท่อนที่ 3: for วิ่งทุกใบใน array</>}
        body={<><C>tool_calls</C> มี 0, 1 หรือหลายใบ; <C>for</C> หยิบทีละใบมาเรียก <C>calculateTool.invoke</C></>}
        visual={<ToolLoop step="tool" mark="tool" />}
      />
      <Code
        id="14-013"
        section={TOOL}
        phase="parts"
        title={<>แต่ละใบได้ ToolMessage หนึ่งใบ</>}
        body={<><C>invoke(toolCall)</C> คืน <C>ToolMessage</C> ที่อ้างใบเบิกเดิม แล้ว push ลง <C>messages</C></>}
        snippet="lesson"
        lines={[[57, 58], [60, 61]]}
        highlight={[[58, 58]]}
      />
      <Explain
        id="14-014"
        section={TOOL}
        phase="parts"
        title={<>แล้ววน invoke อีกครั้ง</>}
        body={<><C>messages</C> ยาวขึ้นทุกใบ ครัวอ่านใบส่งของครบแล้วจึงตอบเป็นข้อความ — รอบนั้น <C>tool_calls</C> ว่าง</>}
        visual={<ToolLoop step="again" mark="again" />}
      />
      <Error
        id="14-015"
        section={TOOL}
        phase="watchout"
        title={<>invoke llm เปล่า: ครัวไม่เคยได้บัตร</>}
        symptom={<><C>tool_calls</C> เป็น <C>[]</C> และไม่มีบรรทัด <C>[tool]</C></>}
        cause={<><C>bindTools</C> คืน object ใหม่; <C>llm</C> เดิมไม่มี tool</>}
        fix={<>invoke <C>llmWithTools</C> ทุกครั้ง</>}
        visual={<ToolLoop step="plain" />}
      />
      <Output
        id="14-016"
        section={TOOL}
        phase="watchout"
        title={<>ของจริง: ตอบถูกแต่ไม่ผ่าน tool</>}
        body={<>ถาม <C>123 × 45</C> ได้ <C>5,535</C> ถูก แต่ <C>tool_calls</C> ว่าง — <C>calculate</C> ไม่เคยรัน</>}
        notice={<>จากโค้ดทดลองที่เรียก <C>llm</C> เปล่า</>}
        snippet="plainLlm"
      />

      {/* ---------------- Topic 2: the chat loop ---------------- */}
      <Topic id="14-017" section={CHAT} topic="chat" title={<>ลูปแชท: จำและปิดให้จบ</>} body={<>ถาม ตอบ แล้วกลับไปรอคำถามถัดไป</>} visual={<ChatLoop step="inner" />} />
      <Explain
        id="14-018"
        section={CHAT}
        phase="know"
        title={<>ลูปนอก: ถามแล้วส่งต่อลูปใน</>}
        body={<><C>rl.question</C> รอหนึ่งบรรทัด; push <C>HumanMessage</C> แล้วลูปในของหัวข้อแรกก็ตอบจนจบ</>}
        visual={<ChatLoop step="inner" mark="inner" />}
      />
      <Explain
        id="14-019"
        section={CHAT}
        phase="know"
        title={<>messages อยู่นอกลูป จึงจำได้</>}
        body={<>ประกาศครั้งเดียว เริ่มด้วย <C>SystemMessage</C>; ทุกเทิร์น push <C>HumanMessage</C>, <C>AIMessage</C> และ <C>ToolMessage</C> ลง array เดิม</>}
        visual={<ChatLoop step="history" mark="history" />}
      />
      <Steps
        id="14-020"
        section={CHAT}
        phase="parts"
        title={<>ลูปแชทมีสี่ท่อน</>}
        items={[
          <>เปิด <C>rl</C> กับ <C>messages</C> ครั้งเดียวก่อนลูป</>,
          <><C>rl.question</C> รอคำถาม หรือคำว่า exit</>,
          <>ลูปในตอบคำถามนั้นให้จบ</>,
          <><C>rl.close()</C> คืน stdin</>,
        ]}
      />
      <Code
        id="14-021"
        section={CHAT}
        phase="parts"
        title={<>ท่อนที่ 1: เปิด rl กับ messages ก่อนลูป</>}
        body={<><C>readline</C> เปิดช่องอ่านครั้งเดียว; <C>messages</C> เริ่มด้วย <C>SystemMessage</C> แล้วอยู่ตลอดไป</>}
        snippet="lesson"
        lines={[[21, 24], [27, 27]]}
      />
      <Code
        id="14-022"
        section={CHAT}
        phase="parts"
        title={<>ท่อนที่ 2: rl.question รอหนึ่งบรรทัด</>}
        body={<><C>await</C> แล้วได้ข้อความที่พิมพ์; <C>try/catch</C> กัน Ctrl+D ที่ทำให้ <C>question</C> โยน error</>}
        snippet="lesson"
        lines={[[34, 38]]}
        highlight={[[35, 35]]}
      />
      <Code
        id="14-023"
        section={CHAT}
        phase="parts"
        title={<>ท่อนที่ 2 ต่อ: คำที่ใช้ได้และคำที่ออก</>}
        body={<>บรรทัดว่างข้าม; exit กับ quit ออก; ที่เหลือ push เป็น <C>HumanMessage</C></>}
        snippet="lesson"
        lines={[[40, 41], [43, 43]]}
        highlight={[[43, 43]]}
      />
      <Explain
        id="14-024"
        section={CHAT}
        phase="parts"
        title={<>ท่อนที่ 3: ลูปในไม่รู้จัก readline</>}
        body={<>มันทำคำถามหนึ่งให้จบแล้วพิมพ์คำตอบ; เสร็จแล้วคืนการควบคุมให้ลูปนอกไปรอคำถามถัดไป</>}
        visual={<ChatLoop step="history" mark="inner" />}
      />
      <Code
        id="14-025"
        section={CHAT}
        phase="parts"
        title={<>ท่อนที่ 4: rl.close() คืน stdin</>}
        body={<>ลูปจบแล้วต้องเรียก <C>rl.close()</C>; ไม่เรียก โปรเซสจะยังถือ stdin ไว้และไม่จบ</>}
        snippet="lesson"
        lines={[[63, 65]]}
      />
      <Output
        id="14-026"
        section={CHAT}
        phase="example"
        title={<>ผลจริงสองเทิร์น: จำ 5,535 ได้</>}
        body={<>เทิร์น 2 พิมพ์แค่ “บวก 3 อีก” ไม่มีเลข; โมเดลอ่าน history แล้วใส่ <C>a: 5535</C> เอง</>}
        notice={<>ตัดบรรทัดว่างจากการกด Enter (…)</>}
        snippet="twoTurns"
      />
      <Error
        id="14-027"
        section={CHAT}
        phase="watchout"
        title={<>ลืม rl.close(): พิมพ์ exit แล้วค้าง</>}
        symptom={<>ลูปจบแล้ว แต่ไม่มี prompt คืนมา</>}
        cause={<><C>readline</C> ยังเปิด stdin อยู่</>}
        fix={<>เรียก <C>rl.close()</C> หลังลูป</>}
        visual={<ChatLoop step="hang" />}
      />
      <Output
        id="14-028"
        section={CHAT}
        phase="watchout"
        title={<>ของจริง: 4 วินาทีแล้วยังไม่จบ</>}
        body={<>จบลูปแล้ว แต่โปรเซสยังรอ stdin อยู่</>}
        notice={<>จากการทดลอง: ยังไม่มี shell prompt หลัง 4 วินาที</>}
        snippet="noClose"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="14-029"
        section="Closing"
        title={<>Part 7 กับ Part 14</>}
        left={<><B>axios</B>: <C>chat()</C>, <C>runTool()</C>, <C>JSON.parse</C>, role tool</>}
        right={<><B>LangChain</B>: <C>bindTools</C>, <C>tool.invoke</C>, <C>ToolMessage</C></>}
        takeaway={<>ลูปกับ readline เดิม; เปลี่ยนแค่อะไหล่ในลูปใน</>}
      />
      <Summary
        id="14-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>วน <C>tool_calls</C> ทุกใบด้วย <C>for</C></>,
          <>push <C>AIMessage</C> ก่อน <C>ToolMessage</C></>,
          <>จำบทสนทนาข้ามเทิร์น</>,
          <>ปิด <C>readline</C>: <C>rl.close()</C></>,
          <>ต่อไป Part 15: <C>createAgent</C></>,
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
