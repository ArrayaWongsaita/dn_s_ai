import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Bind, Fetch, Sew, Slip } from '../visuals/part-12';
import { listings, meta, outputs, topics } from './part-12.data';

const TOOL = 'tool(): ห่อฟังก์ชันเป็นบัตร';
const BIND = 'bindTools(): ยื่นบัตรให้ครัว';
const RUN = 'tool.invoke(): วิ่งไปหยิบของ';

export default function Part12() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="12-001"
        section="Opening"
        title={<>ให้โมเดลเรียก tool ด้วย LangChain</>}
        body={<>จบ Part นี้ คุณห่อฟังก์ชันเป็น tool, ผูกให้ครัวเห็น และรันตาม <C>tool_calls</C> จนได้คำตอบ</>}
      />
      <Explain
        id="12-002"
        section="Opening"
        title={<>ทางเดิม: บัตรกับฟังก์ชันอยู่คนละที่</>}
        body={<>Part 4–5 เราเขียนบัตรรายการให้ครัวอ่านไว้ที่หนึ่ง และเขียนฟังก์ชันที่เรารันไว้อีกที่ — ชื่อกับช่องต้องตรงกันเอง</>}
        visual={<Sew step="split" highlight="gap" />}
      />
      <Explain
        id="12-003"
        section="Opening"
        title={<>ทางใหม่: tool() เย็บสองครึ่งเป็นใบเดียว</>}
        body={<>Part นี้มีสามคำสั่ง: <C>tool()</C> เย็บใบ, <C>bindTools()</C> ยื่นให้ครัว, <C>tool.invoke()</C> วิ่งไปหยิบของ — flow เดิมไม่เปลี่ยน</>}
        visual={<Sew step="one" />}
      />

      {/* ---------------- Topic 1: tool() ---------------- */}
      <Topic id="12-004" section={TOOL} topic="tool" title={<>tool(): ห่อฟังก์ชันเป็นบัตร</>} body={<>บัตรใบเดียวที่ครัวอ่าน และเราเรียกได้เอง</>} visual={<Sew step="one" />} />
      <Explain
        id="12-005"
        section={TOOL}
        phase="know"
        title={<>เรียก tool() ครั้งเดียว ได้ใบเดียวครบสี่ช่อง</>}
        body={<>เรียกใช้เองได้ผ่าน <C>.invoke</C>; ครัวก็อ่านบัตรจาก object เดียวกัน — ไม่เหลือสำเนาสองชุดให้ต้องคอยให้ตรงกัน</>}
        visual={<Sew step="one" />}
      />
      <Code
        id="12-006"
        section={TOOL}
        phase="parts"
        title={<>ของจริง: ห่อ calculate เป็น calculateTool</>}
        body={<>ฟังก์ชันเดิมกับ zod schema เดิม ไม่ได้เขียนสูตรใหม่</>}
        snippet="calcLang"
        lines={[[1, 1], [11, 15]]}
      />
      <Explain
        id="12-007"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: ฟังก์ชันจริงที่ครัวจะได้รัน</>}
        body={<><C>calculate</C> เดิมใน service; <C>tool()</C> ไม่ได้แก้ข้างใน แค่ห่อให้เราเรียกผ่าน <C>.invoke</C> ได้</>}
        visual={<Sew step="one" highlight="fn" />}
      />
      <Explain
        id="12-008"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2–3: name กับ description</>}
        body={<>สองข้อความที่ครัวอ่าน: <C>name</C> คือชื่อที่จะไปอยู่ใน <C>tool_calls</C>, <C>description</C> บอกว่าเมื่อไรควรเรียก</>}
        visual={<Sew step="one" highlight="head" />}
      />
      <Explain
        id="12-009"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 4: schema คือแบบฟอร์มของ args</>}
        body={<><C>calculatorArgsSchema</C> เดิม (Part 4 เรียกช่องนี้ว่า <C>parameters</C>): <C>a</C>, <C>b</C> เป็น number, <C>operator</C> เป็น + - * /</>}
        visual={<Sew step="one" highlight="schema" />}
      />
      <Output
        id="12-010"
        section={TOOL}
        phase="example"
        title={<>เรียกเองก็ได้ ไม่ต้องผ่านครัว</>}
        body={<>ส่ง args ตรง ๆ เข้า <C>.invoke</C> ได้ object ของ <C>calculate</C> กลับมา — <C>expression</C> กับ <C>result</C> ไม่มีอะไรห่อเพิ่ม</>}
        snippet="toolDirect"
      />

      {/* ---------------- Topic 2: bindTools() ---------------- */}
      <Topic id="12-011" section={BIND} topic="bindtools" title={<>bindTools(): ยื่นบัตรให้ครัว</>} body={<>ครัวรู้ว่ามีอะไรให้เบิก</>} visual={<Bind />} />
      <Explain
        id="12-012"
        section={BIND}
        phase="know"
        title={<>bindTools() คืนโมเดลอีกตัว</>}
        body={<><C>llm</C> เดิมไม่เปลี่ยน; ตัวที่ได้คืนมาพกบัตรไปทุกใบสั่ง — ตอน <C>invoke</C> ต้องใช้ตัวใหม่นี้</>}
        visual={<Bind highlight="card" />}
      />
      <Code
        id="12-013"
        section={BIND}
        phase="parts"
        title={<>ชิ้นแรก: ผูกบัตรแล้วถามหนึ่งรอบ</>}
        body={<>ช่องแรกของ <C>bindTools</C> รับ array — ใส่ได้หลายใบ (Part 16 ใช้สองใบ); ตอน <C>invoke</C> ไม่ต้องส่ง tools ซ้ำ</>}
        snippet="lesson"
        lines={[[16, 20], [22, 24]]}
      />
      <Explain
        id="12-014"
        section={BIND}
        phase="parts"
        title={<>ใบเบิกมีสี่ช่องอยู่ชั้นบน</>}
        body={<><C>name</C>, <C>args</C>, <C>id</C>, <C>type</C> — <C>args</C> เป็น object พร้อมใช้ ไม่มี <C>function.</C> ครอบเหมือน Part 4</>}
        visual={<Slip />}
      />
      <Example
        id="12-015"
        section={BIND}
        phase="example"
        title={<>รอบแรกได้ใบเบิก ไม่ใช่คำตอบ</>}
        body={<><C>invoke</C> แล้วอ่าน <C>first.tool_calls</C>; <C>content</C> ว่างเพราะครัวยังไม่ได้ผลของ tool</>}
        snippet="lessonCalls"
        lines={[[23, 24]]}
        notice={<>ตัด <C>id</C> กับ <C>type</C> ของใบเบิกออกด้วย …</>}
      />
      <Error
        id="12-016"
        section={BIND}
        phase="watchout"
        title={<>อ่าน tool_calls แบบ Part 4</>}
        blocks={[outputs.b]}
        cause={<>LangChain ยก <C>name</C> กับ <C>args</C> ขึ้นชั้นบน — ไม่มี <C>function.</C> ให้อ่าน</>}
        fix={<><C>toolCall.name</C> / <C>toolCall.args</C></>}
      />
      <Error
        id="12-017"
        section={BIND}
        phase="watchout"
        title={<>ผูกแล้วคิดว่าโมเดลรัน tool ให้</>}
        blocks={[outputs.a]}
        cause={<>bindTools แค่ยื่นบัตร — ครัวเขียนได้แค่ใบเบิก</>}
        fix={<>อ่าน <C>tool_calls</C> แล้วรันเอง (หัวข้อถัดไป)</>}
      />

      {/* ---------------- Topic 3: tool.invoke() ---------------- */}
      <Topic id="12-018" section={RUN} topic="invoke" title={<>tool.invoke(): วิ่งไปหยิบของ</>} body={<>ได้ ToolMessage ที่พร้อมส่งกลับ</>} visual={<Fetch />} />
      <Explain
        id="12-019"
        section={RUN}
        phase="know"
        title={<>tool.invoke ทำสามอย่างให้ในบรรทัดเดียว</>}
        body={<>อ่าน <C>args</C> จากใบเบิก ตรวจ schema ด้วย zod รัน <C>calculate</C> แล้วห่อผลเป็น <C>ToolMessage</C></>}
        visual={<Fetch />}
      />
      <Explain
        id="12-020"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 1: ส่งใบเบิกทั้งใบ</>}
        body={<>LangChain ต้องใช้ <C>id</C> ในใบเบิกไปใส่ <C>ToolMessage</C>; ส่งแค่ <C>args</C> จะไม่มี <C>id</C> ให้ตอบกลับ</>}
        visual={<Fetch focus="slip" mark="id" />}
      />
      <Explain
        id="12-021"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 2: ตรวจ schema ก่อนถึง calculate</>}
        body={<>zod ตรวจ <C>args</C> ให้ ผิดรูปก็ throw ก่อน — เราไม่ต้อง <C>JSON.parse</C> แล้ว <C>safeParse</C> เองอีก</>}
        visual={<Fetch focus="check" />}
      />
      <Explain
        id="12-022"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 3: ToolMessage มีสามช่อง</>}
        body={<><C>content</C> เป็น string ของผล, <C>name</C> คือชื่อ tool, <C>tool_call_id</C> คือเลขใบเบิกเดิม</>}
        visual={<Fetch focus="message" />}
      />
      <Example
        id="12-023"
        section={RUN}
        phase="example"
        title={<>สองบรรทัด แทนที่จะปั้นเอง</>}
        body={<>ไม่ต้อง <C>JSON.stringify</C> ไม่ต้องสร้าง object <C>role tool</C> เอง</>}
        snippet="lessonMessage"
        lines={[[34, 35]]}
        notice={<>ตัดฟิลด์ที่ว่างอยู่ออก (…)</>}
      />
      <Example
        id="12-024"
        section={RUN}
        phase="example"
        title={<>ปิดรอบ: push สองใบแล้วถามอีกครั้ง</>}
        body={<>push <C>first</C> (AIMessage ที่มี <C>tool_calls</C>) ก่อน แล้วตามด้วย <C>ToolMessage</C>; <C>invoke</C> อีกครั้งได้คำตอบ</>}
        snippet="lessonFinal"
        lines={[[37, 42]]}
        highlight={[[38, 39]]}
      />
      <Error
        id="12-025"
        section={RUN}
        phase="watchout"
        title={<>JSON.parse args อีกครั้ง</>}
        blocks={[outputs.c]}
        cause={<><C>args</C> เป็น object อยู่แล้ว ไม่ใช่ string แบบ <C>function.arguments</C></>}
        fix={<>ใช้ <C>toolCall.args</C> ตรง ๆ</>}
      />
      <Error
        id="12-026"
        section={RUN}
        phase="watchout"
        title={<>ส่งแค่ args เข้า tool.invoke</>}
        blocks={[outputs.d]}
        cause={<><C>tool.invoke(args)</C> คืน object ธรรมดา — ไม่มี <C>tool_call_id</C> ให้ตอบกลับ</>}
        fix={<>ส่งทั้งใบ: <C>calculateTool.invoke(toolCall)</C></>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="12-027"
        section="Closing"
        title={<>เขียนเอง หรือให้ LangChain ห่อ</>}
        left={<><B>Part 4–5</B>: เขียนบัตร, parse args เอง</>}
        right={<><B>Part 12</B>: <C>tool()</C>, <C>bindTools()</C>, <C>tool.invoke()</C></>}
        takeaway={<>flow เดิม ไม่สั้นลง — ลูปยังเป็นของเรา (Part 15)</>}
      />
      <Summary
        id="12-028"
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
        id="12-029"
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
