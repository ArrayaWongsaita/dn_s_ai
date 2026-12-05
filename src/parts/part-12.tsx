import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Binding, Return, Stack, ToolBench } from '../visuals/part-12';
import { listings, meta, outputs, topics } from './part-12.data';

const TOOL = 'tool(): ห่อฟังก์ชันเป็นบัตร';
const BIND = 'bindTools(): ยื่นบัตรให้ครัว';
const RUN = 'tool.invoke: วิ่งไปหยิบของ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part12() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="12-001"
        section="Opening"
        title={<>ให้โมเดลเรียก tool ด้วย LangChain</>}
        body={<>จบ Part นี้ คุณห่อฟังก์ชันเป็น tool, ผูกให้โมเดลเห็น, รันตาม tool_calls และส่ง ToolMessage กลับจนได้คำตอบ</>}
      />
      <Explain
        id="12-002"
        section="Opening"
        title={<>ทางเดิม: เราประกอบทุกชิ้นเอง</>}
        body={<>Part 4–5: บัตรรายการกับฟังก์ชันแยกกัน เรา <C>JSON.parse</C> args, สร้าง tool message เอง แล้ววิ่งครบสองรอบ</>}
        visual={<ToolBench step="split" />}
      />
      <Explain
        id="12-003"
        section="Opening"
        title={<>LangChain ห่อสามจุดให้</>}
        body={<><C>tool()</C> เย็บบัตร, <C>bindTools()</C> ยื่นบัตร, <C>tool.invoke()</C> วิ่งหยิบของ; flow เดิมไม่เปลี่ยน</>}
        visual={<Stack steps={['1  tool(): เย็บบัตร', '2  bindTools(): ยื่นบัตร', '3  tool.invoke(): หยิบของ', '4  invoke: ส่งใบส่งของกลับ']} />}
      />

      {/* ---------------- Topic 1: tool() ---------------- */}
      <Topic id="12-004" section={TOOL} topic="tool" title={<>tool(): ห่อฟังก์ชันเป็นบัตร</>} body={<>บัตรใบเดียวที่ทั้งครัวและเราใช้</>} visual={<ToolBench step="split" />} />
      <Explain
        id="12-005"
        section={TOOL}
        phase="know"
        title={<>บัตรสองครึ่งที่ต้องตรงกันเอง</>}
        body={<>Part 4: <C>calculatorTool</C> (สิ่งที่ครัวเห็น) กับ <C>calculate()</C> (สิ่งที่เรารัน) อยู่คนละที่; ชื่อและช่องต้องตรงกันด้วยมือ</>}
        visual={<ToolBench step="split" highlight="gap" />}
      />
      <Code
        id="12-006"
        section={TOOL}
        phase="know"
        title={<>tool() เย็บสองครึ่งเป็นใบเดียว</>}
        body={<>รับฟังก์ชันจริง + <C>name</C> + <C>description</C> + <C>schema</C> แล้วคืน StructuredTool — object tool หนึ่งตัวของ LangChain</>}
        snippet="calcLang"
        lines={[[1, 4], [11, 15]]}
      />
      <Explain
        id="12-007"
        section={TOOL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของบัตร</>}
        body={<>ฟังก์ชันจริง, ชื่อ, คำอธิบาย และแบบฟอร์ม zod</>}
        visual={<Stack steps={['1 ฟังก์ชันจริง', '2 name', '3 description', '4 schema']} />}
      />
      <Explain
        id="12-008"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: ฟังก์ชันจริง</>}
        body={<><C>calculate</C> เดิมใน service; tool() ไม่ได้เขียนสูตรใหม่ แค่ห่อให้เรียกผ่าน <C>.invoke</C> ได้</>}
        visual={<ToolBench step="card" highlight="fn" />}
      />
      <Explain
        id="12-009"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2 + 3: name กับ description</>}
        body={<>สิ่งที่โมเดลเห็น; <C>name</C> ใช้เขียนใน tool_calls, <C>description</C> บอกว่าเมื่อไรควรเรียก</>}
        visual={<ToolBench step="card" highlight="head" />}
      />
      <Explain
        id="12-010"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 4: schema คือแบบฟอร์ม</>}
        body={<><C>calculatorArgsSchema</C> เดิม: a, b เป็น number, operator เป็น + - * /; tool() แปลงให้โมเดลและใช้ตรวจ args</>}
        visual={<ToolBench step="card" highlight="schema" />}
      />
      <Output
        id="12-011"
        section={TOOL}
        phase="parts"
        title={<>เรียก tool ตรง ๆ ก็ได้ผล</>}
        body={<><C>calculateTool.invoke({'{ a: 123, b: 45, operator: "*" }'})</C> คืน object ตามที่ calculate เขียนไว้</>}
        snippet="toolDirect"
      />

      {/* ---------------- Topic 2: bindTools() ---------------- */}
      <Topic id="12-012" section={BIND} topic="bindtools" title={<>bindTools(): ยื่นบัตรให้ครัว</>} body={<>ครัวรู้ว่ามีอะไรให้เบิก</>} visual={<Binding step="llm" />} />
      <Explain
        id="12-013"
        section={BIND}
        phase="know"
        title={<>llm ยังไม่รู้จัก tool จนเราผูกให้</>}
        body={<><C>bindTools([calculateTool])</C> คืนโมเดลตัวใหม่ที่พกบัตรไปทุกใบสั่ง; <C>llm</C> เดิมไม่เปลี่ยน</>}
        visual={<Binding step="bound" />}
      />
      <Example
        id="12-014"
        section={BIND}
        phase="know"
        title={<>โปรแกรมเล็กสุด: ผูกแล้วถาม</>}
        body={<>ผลรอบแรกไม่ใช่คำตอบ: <C>content</C> ว่าง มีแต่ใบเบิก <C>tool_calls</C></>}
        snippet="lessonCalls"
        lines={[[16, 16], [23, 24]]}
        notice={<>ย่อ array และตัด <C>type</C> กับ <C>id</C> ด้วย …</>}
      />
      <Explain
        id="12-015"
        section={BIND}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการผูก</>}
        body={<>array ของ tools, โมเดลที่ผูกแล้ว และ tool_calls ที่ได้กลับมา</>}
        visual={<Stack steps={['1 tools array', '2 llmWithTools', '3 tool_calls']} />}
      />
      <Explain
        id="12-016"
        section={BIND}
        phase="parts"
        title={<>ชิ้นที่ 1: array ของ tools</>}
        body={<>ใส่กี่ใบก็ได้ ครัวเห็นทุกใบ; ที่นี่ใบเดียวคือ <C>calculateTool</C></>}
        visual={<Binding step="deck" highlight="tools" />}
      />
      <Explain
        id="12-017"
        section={BIND}
        phase="parts"
        title={<>ชิ้นที่ 2: ใช้ llmWithTools ตอน invoke</>}
        body={<>ต้องเรียกตัวที่ผูกแล้ว; ตอน invoke ไม่ต้องส่ง tools ซ้ำ — เรียก <C>llm</C> เดิม tools จะไม่ติดไป</>}
        visual={<Binding step="bound" highlight="model" />}
      />
      <Explain
        id="12-018"
        section={BIND}
        phase="parts"
        title={<>ชิ้นที่ 3: tool_calls รูปแบบ LangChain</>}
        body={<><C>name</C>, <C>args</C>, <C>id</C>, <C>type</C> อยู่ชั้นบน; <C>args</C> เป็น object พร้อมใช้ ไม่มี <C>function.</C> ครอบ</>}
        visual={<Binding step="slip" highlight="args" />}
      />
      <Explain
        id="12-019"
        section={BIND}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาดตอนผูก</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="12-020"
        section={BIND}
        phase="watchout"
        title={<>ผูกแล้วคิดว่าโมเดลรัน tool ให้</>}
        symptom={<>ได้ <C>content</C> เป็น <C>""</C> ไม่มีคำตอบ</>}
        cause={<>bindTools แค่ประกาศ; ครัวเขียนได้แค่ใบเบิก</>}
        fix={<>อ่าน <C>tool_calls</C> แล้วรันต่อเอง</>}
        visual={<Binding step="call" wrong="auto" />}
      />
      <Output
        id="12-021"
        section={BIND}
        phase="watchout"
        title={<>ของจริง: รอบแรก content ว่าง</>}
        body={<>เอารอบแรกมาเป็นคำตอบสุดท้าย ได้ string ว่าง ทั้งที่มี tool_calls รออยู่</>}
        snippet="a"
      />
      <Error
        id="12-022"
        section={BIND}
        phase="watchout"
        title={<>อ่าน tool_calls แบบ raw API</>}
        symptom={<>TypeError ... reading <C>'name'</C></>}
        cause={<>LangChain ยก <C>name</C>/<C>args</C> ขึ้นชั้นบน</>}
        fix={<><C>toolCall.name</C> / <C>toolCall.args</C></>}
        visual={<Binding step="slip" wrong="function" />}
      />
      <Output
        id="12-023"
        section={BIND}
        phase="watchout"
        title={<>ของจริง: function.name ไม่มี</>}
        body={<>อ่านแบบ Part 4 พังทันที; ของจริง <C>name</C> กับ <C>args</C> อยู่ชั้นบน</>}
        snippet="b"
      />

      {/* ---------------- Topic 3: tool.invoke ---------------- */}
      <Topic id="12-024" section={RUN} topic="invoke" title={<>tool.invoke: วิ่งไปหยิบของ</>} body={<>ได้ ToolMessage ที่พร้อมส่งกลับ</>} visual={<Return step="slip" />} />
      <Explain
        id="12-025"
        section={RUN}
        phase="know"
        title={<>ส่งใบเบิกทั้งใบ ไม่ใช่แค่รายละเอียด</>}
        body={<><C>tool.invoke</C> อ่าน args, ตรวจ schema, รัน calculate แล้วห่อผลเป็น ToolMessage พร้อมเลขใบเดิม</>}
        visual={<Return step="invoke" />}
      />
      <Example
        id="12-026"
        section={RUN}
        phase="know"
        title={<>สองบรรทัด: รันแล้วได้ ToolMessage</>}
        body={<>ไม่ต้อง <C>JSON.stringify</C> ไม่ต้องสร้าง object <C>role tool</C> เอง</>}
        snippet="lessonMessage"
        lines={[[34, 35]]}
        notice={<>ตัด <C>additional_kwargs</C> กับ <C>response_metadata</C> ที่ว่างอยู่ออก (…)</>}
      />
      <Explain
        id="12-027"
        section={RUN}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ tool.invoke</>}
        body={<>toolCall ทั้งก้อน, ตรวจ schema, รัน calculate, ToolMessage</>}
        visual={<Stack steps={['1 toolCall ทั้งก้อน', '2 ตรวจ schema', '3 รัน calculate', '4 ToolMessage']} />}
      />
      <Explain
        id="12-028"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 1: toolCall ทั้งก้อน</>}
        body={<>args + name + id; ส่งทั้งก้อนเพราะ LangChain ต้องใช้ <C>id</C> ทำ ToolMessage</>}
        visual={<Return step="slip" mark="id" />}
      />
      <Explain
        id="12-029"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 2: ตรวจ schema ก่อนรัน</>}
        body={<>zod ตรวจ args; ผิดรูป throw ก่อนถึง <C>calculate</C> — เราไม่ต้อง parse เอง</>}
        visual={<Return step="check" />}
      />
      <Explain
        id="12-030"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 3: รันแล้วแปลงผลเป็นข้อความ</>}
        body={<><C>calculate</C> คืน object; LangChain serialize เป็น string ใส่ <C>content</C> ให้ครัวอ่าน</>}
        visual={<Return step="run" />}
      />
      <Explain
        id="12-031"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 4: ToolMessage คือใบส่งของ</>}
        body={<><C>content</C> (string), <C>name</C> (ชื่อ tool), <C>tool_call_id</C> (เลขใบเบิกเดิม) — push ต่อจาก AIMessage รอบแรก</>}
        visual={<Return step="message" />}
      />
      <Example
        id="12-032"
        section={RUN}
        phase="example"
        title={<>ปิดรอบ: push สองใบแล้วถามอีกครั้ง</>}
        body={<>push <C>first</C> (AIMessage ที่มี tool_calls, Part 10) ก่อน แล้วตามด้วย ToolMessage; invoke อีกครั้ง</>}
        snippet="lessonFinal"
        lines={[[37, 42]]}
      />
      <Explain
        id="12-033"
        section={RUN}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาดตอนรัน</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="12-034"
        section={RUN}
        phase="watchout"
        title={<>JSON.parse args อีกครั้ง</>}
        symptom={<>SyntaxError <C>"[object Object]" is not valid JSON</C></>}
        cause={<>args เป็น object อยู่แล้ว ไม่ใช่ string</>}
        fix={<>ใช้ <C>toolCall.args</C> ตรง ๆ</>}
        visual={<Return step="args" />}
      />
      <Output
        id="12-035"
        section={RUN}
        phase="watchout"
        title={<>ของจริง: parse object ไม่ได้</>}
        body={<>args เป็น object; เอา <C>JSON.parse</C> ครอบจึงพังทั้งที่ข้อมูลถูก</>}
        snippet="c"
      />
      <Error
        id="12-036"
        section={RUN}
        phase="watchout"
        title={<>ส่งแค่ args เข้า tool.invoke</>}
        symptom={<>ได้ object ธรรมดา ไม่มี <C>tool_call_id</C></>}
        cause={<>ส่งกลับให้โมเดลต้องได้ ToolCall ทั้งก้อน เพราะต้องใช้ id ตอบกลับ</>}
        fix={<><C>calculateTool.invoke(toolCall)</C></>}
        visual={<Return step="argsOnly" />}
      />
      <Output
        id="12-037"
        section={RUN}
        phase="watchout"
        title={<>ของจริง: push ผลดิบแล้วพัง</>}
        body={<><C>tool.invoke(args)</C> คืน object; push เข้า messages ไม่ได้ เพราะไม่ใช่ message</>}
        snippet="d"
        notice={<>ตัดรายละเอียด error กลางบรรทัด (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="12-038"
        section="Closing"
        title={<>เขียนเอง หรือ LangChain ห่อ</>}
        left={<><B>Part 4–5</B>: เขียน object, parse args, สร้าง ToolMessage เอง</>}
        right={<><B>Part 12</B>: <C>tool()</C>, <C>bindTools()</C>, <C>tool.invoke()</C></>}
        takeaway={<>flow เดิม แต่ยังไม่วนลูป</>}
      />
      <Explain
        id="12-039"
        section="Closing"
        title={<>เปรียบเทียบใช้ได้ถึงไหน</>}
        body={<>พนักงาน LangChain วิ่งได้ทีละใบ; เรายังต้องส่งใบส่งของกลับและ invoke เอง; Part 15 agent จะวนให้</>}
        visual={<Return step="limit" />}
      />
      <Summary
        id="12-040"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ห่อฟังก์ชันด้วย <C>tool()</C></>,
          <>ผูกด้วย <C>bindTools()</C></>,
          <>รันด้วย <C>tool.invoke(toolCall)</C></>,
          <>ส่ง ToolMessage กลับจนจบ</>,
          <>ต่อไป Part 13: streaming</>,
        ]}
      />
      <Sources
        id="12-041"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools (tool(), schema, return values) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models, Tool calling (bindTools, tool execution loop) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain docs: Messages (tool_calls, ToolMessage) (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain-core/tools/tool">LangChain reference: tool(), StructuredTool, bindTools (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
