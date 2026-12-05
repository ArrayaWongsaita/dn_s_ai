import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { CallSlip, Choice, ToolCard } from '../visuals/part-04';
import { listings, meta, outputs, topics } from './part-04.data';

const TOOL = 'tool: รายการที่ครัวขอเบิกได้';
const CALLS = 'tool_calls: ใบเบิกที่ได้กลับมา';
const ARGS = 'arguments: อ่านใบเบิกให้ถูก';
const CHOICE = 'tool_choice: ให้ครัวเลือกหรือบังคับ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part04() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="4-001"
        section="Opening"
        title={<>ให้โมเดลขอเรียก tool</>}
        body={<>จบ Part นี้ คุณส่งรายการ tool ให้โมเดล แล้วอ่านใบเบิกที่มันส่งกลับมาได้ โดยไม่ต้องส่งโค้ดฟังก์ชันให้มัน</>}
      />
      <Explain
        id="4-002"
        section="Opening"
        title={<>ตอบได้ แต่ไม่รู้ข้อมูลสด</>}
        body={<>โมเดลตอบจากสิ่งที่เรียนรู้มา ถามอากาศวันนี้มันจึงตอบไม่ได้ เหมือนครัวที่ไม่มีหน้าต่างมองออกไปข้างนอก</>}
        visual={<CallSlip step="ask" />}
      />
      <Explain
        id="4-003"
        section="Opening"
        title={<>ให้ครัวเขียนใบเบิกแทนการเดา</>}
        body={<>เราให้รายการของที่ครัวขอได้ พอต้องใช้ข้อมูลสด มันจะเขียนใบเบิกส่งกลับมา เราเอาไปหยิบของให้</>}
        visual={<CallSlip step="idea" />}
      />

      {/* ---------------- Topic 1: tool ---------------- */}
      <Topic id="4-004" section={TOOL} topic="tool" title={<>tool: รายการที่ครัวขอเบิกได้</>} body={<>บอกโมเดลว่าขออะไรได้ และต้องบอกอะไรมาบ้าง</>} visual={<ToolCard step="card" />} />
      <Explain
        id="4-005"
        section={TOOL}
        phase="know"
        title={<>tool คือบัตรรายการหนึ่งใบ ไม่ใช่โค้ด</>}
        body={<>บัตรบอกชื่อของ คำอธิบาย และช่องที่ต้องกรอก ครัวเอาไว้ตัดสินใจว่าจะขออะไร ไม่เห็นโค้ดข้างใน</>}
        visual={<ToolCard step="read" highlight="description" />}
      />
      <Code
        id="4-006"
        section={TOOL}
        phase="know"
        title={<>เขียนบัตรด้วย zod แล้วแปลงให้โมเดลอ่าน</>}
        body={<><C>parameters</C> มาจาก <C>z.toJSONSchema</C>; ห่อด้วย <C>type: "function"</C> และ <C>function: {'{ name, description, parameters }'}</C></>}
        snippet="tool"
        lines={[[17, 24]]}
      />
      <Explain
        id="4-007"
        section={TOOL}
        phase="parts"
        title={<>ต่อไป: 3 ช่องของบัตร</>}
        body={<>3 สไลด์ถัดไป: ชื่อ, คำอธิบาย, และรายละเอียดที่ต้องส่งมา ตามเลขในภาพ</>}
        visual={<ToolCard step="card" numbers />}
      />
      <Explain
        id="4-008"
        section={TOOL}
        phase="parts"
        title={<>ช่องที่ 1: name</>}
        body={<>ชื่อที่โมเดลจะส่งกลับมาในใบเบิก ตั้งเป็นภาษาอังกฤษสั้น ๆ เช่น <C>get_weather</C></>}
        visual={<ToolCard step="card" highlight="name" />}
      />
      <Explain
        id="4-009"
        section={TOOL}
        phase="parts"
        title={<>ช่องที่ 2: description</>}
        body={<>บอกว่าของนี้ทำอะไร โมเดลใช้คำอธิบายนี้ตัดสินใจว่าจะขอเมื่อไร</>}
        visual={<ToolCard step="card" highlight="description" />}
      />
      <Explain
        id="4-010"
        section={TOOL}
        phase="parts"
        title={<>ช่องที่ 3: parameters</>}
        body={<>JSON Schema ของ arguments (ค่าที่ต้องส่ง): <C>location</C> ต้องเป็นข้อความและบังคับ, <C>unit</C> เลือก celsius หรือ fahrenheit</>}
        visual={<ToolCard step="card" highlight="parameters" />}
      />
      <Output
        id="4-011"
        section={TOOL}
        phase="example"
        title={<>parameters ที่โมเดลเห็นจริง</>}
        body={<><C>z.toJSONSchema</C> ให้ type object, required location และ additionalProperties false</>}
        notice={<>รวมบรรทัดให้สั้นและตัด description ของ unit (…)</>}
        snippet="parameters"
      />

      {/* ---------------- Topic 2: tool_calls ---------------- */}
      <Topic id="4-012" section={CALLS} topic="calls" title={<>tool_calls: ใบเบิกที่ได้กลับมา</>} body={<>โมเดลไม่ได้ตอบเป็นข้อความ แต่เขียนใบเบิก</>} visual={<CallSlip step="back" />} />
      <Explain
        id="4-013"
        section={CALLS}
        phase="know"
        title={<>แนบ tools ไปกับใบสั่ง</>}
        body={<>ใส่ <C>tools: [weatherTool]</C> กับ <C>tool_choice: "auto"</C> ครัวเลือกเองว่าจะทำจานหรือเขียนใบเบิก</>}
        visual={<CallSlip step="send" />}
      />
      <Output
        id="4-014"
        section={CALLS}
        phase="know"
        title={<>ผลจริง: ครัวเขียนใบเบิก</>}
        body={<><C>finish_reason</C> เป็น tool_calls, <C>content</C> เป็น null (หรือ ""), และ <C>tool_calls</C> เป็น array มีใบเบิกหนึ่งใบ</>}
        notice={<>ตัดส่วนที่เหลือของใบเบิก (…)</>}
        snippet="callResult"
      />
      <Explain
        id="4-015"
        section={CALLS}
        phase="parts"
        title={<>ต่อไป: 4 จุดของใบเบิก</>}
        body={<>4 สไลด์ถัดไป: สถานะ, เลขที่, ชื่อ tool, และ arguments ตามเลขในภาพ</>}
        visual={<CallSlip step="read" numbers />}
      />
      <Explain
        id="4-016"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 1: finish_reason กับ content</>}
        body={<><C>finish_reason: "tool_calls"</C> บอกว่าโมเดลเลือกขอ tool; <C>content</C> เป็น null (หรือ "") ไม่มีข้อความตอบ</>}
        visual={<CallSlip step="back" highlight="content" />}
      />
      <Explain
        id="4-017"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 2: id เลขที่ใบเบิก</>}
        body={<>เลขที่เช่น <C>call_…</C> ใช้ผูกผลลัพธ์ตอนส่งของคืนครัวใน Part 5</>}
        visual={<CallSlip step="back" highlight="id" />}
      />
      <Explain
        id="4-018"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 3: function.name</>}
        body={<>ชื่อ tool ที่โมเดลอยากเรียก ตรงกับ <C>name</C> ในบัตรรายการ <C>get_weather</C></>}
        visual={<CallSlip step="back" highlight="name" />}
      />
      <Explain
        id="4-019"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 4: function.arguments</>}
        body={<>รายละเอียดที่ครัวกรอก เป็น JSON string หน้าตาเหมือน object แต่ยังเป็นข้อความ</>}
        visual={<CallSlip step="back" highlight="arguments" />}
      />
      <Code
        id="4-020"
        section={CALLS}
        phase="example"
        title={<>request ที่ทำให้เกิดใบเบิก</>}
        body={<>ส่ง tools ไปกับ messages แล้วอ่าน <C>choices[0].message</C></>}
        snippet="lesson"
        lines={[[20, 33]]}
      />
      <Explain
        id="4-021"
        section={CALLS}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>สไลด์ระวังอ่านแบบนี้: เห็นอาการอะไร เกิดจากอะไร แก้ยังไง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="4-022"
        section={CALLS}
        phase="watchout"
        title={<>อ่าน content ก่อน: ได้ null</>}
        symptom={<>TypeError reading &apos;trim&apos;</>}
        cause={<>โมเดลเขียนใบเบิก content เป็น null หรือ ""</>}
        fix={<>เช็ก <C>tool_calls</C> ก่อน</>}
        visual={<CallSlip step="back" danger="content" />}
      />
      <Output
        id="4-023"
        section={CALLS}
        phase="watchout"
        title={<>ของจริง: content เป็น null</>}
        body={<><C>content === null: true</C> และใช้ content ต่อทันทีก็พัง</>}
        snippet="probeContentNull"
      />

      {/* ---------------- Topic 3: arguments ---------------- */}
      <Topic id="4-024" section={ARGS} topic="args" title={<>arguments: อ่านใบเบิกให้ถูก</>} body={<>รายละเอียดบนใบเบิกเป็นข้อความ ไม่ใช่ object</>} visual={<CallSlip step="parse" />} />
      <Explain
        id="4-025"
        section={ARGS}
        phase="know"
        title={<>รายละเอียดถูกเขียนเป็น string</>}
        body={<><C>arguments</C> เป็น JSON ที่ถูกเขียนเป็นข้อความ ใช้ <C>.location</C> ตรง ๆ ไม่ได้ ต้องอ่านก่อน</>}
        visual={<CallSlip step="raw" />}
      />
      <Output
        id="4-026"
        section={ARGS}
        phase="know"
        title={<>ของจริง: string ก่อน แล้วค่อยเป็น object</>}
        body={<>บรรทัด raw string กับหลัง parse ต่างกันแค่ขั้นเดียว</>}
        notice={<>ตัดผลลัพธ์ส่วนบนของ run เดียวกัน (…)</>}
        snippet="callArgs"
      />
      <Explain
        id="4-027"
        section={ARGS}
        phase="parts"
        title={<>ต่อไป: 3 ขั้นก่อนใช้ arguments</>}
        body={<>3 สไลด์ถัดไป: แปลงเป็น object, ตรวจด้วย zod, เก็บ id ไว้ตอบกลับ</>}
        visual={<Flow steps={['JSON.parse', 'zod ตรวจ', 'เก็บ id']} />}
      />
      <Explain
        id="4-028"
        section={ARGS}
        phase="parts"
        title={<>ขั้นที่ 1: JSON.parse</>}
        body={<><C>JSON.parse</C> เปลี่ยน arguments จาก string เป็น object</>}
        visual={<CallSlip step="parse" />}
      />
      <Explain
        id="4-029"
        section={ARGS}
        phase="parts"
        title={<>ขั้นที่ 2: ตรวจด้วย zod</>}
        body={<><C>weatherArgsSchema.parse(args)</C> ตรวจว่า location มาและ unit เป็น celsius/fahrenheit; ช่องเกิน zod ตัดทิ้ง</>}
        visual={<CallSlip step="check" />}
      />
      <Explain
        id="4-030"
        section={ARGS}
        phase="parts"
        title={<>ขั้นที่ 3: เก็บ id ไว้ตอบกลับ</>}
        body={<><C>tool_call_id</C> บอกว่าใบเบิกใบไหน ผลลัพธ์นี้เป็นของใบนั้น Part 5 ต้องใช้</>}
        visual={<CallSlip step="back" highlight="id" />}
      />
      <Code
        id="4-031"
        section={ARGS}
        phase="example"
        title={<>อ่านและตรวจในโค้ดจริง</>}
        body={<>หยิบใบแรกด้วย <C>[0]</C>, parse แล้ว <C>weatherArgsSchema.parse</C></>}
        snippet="lesson"
        lines={[[43, 53]]}
      />
      <Error
        id="4-032"
        section={ARGS}
        phase="watchout"
        title={<>ใช้ arguments เป็น object</>}
        symptom={<><C>args.location</C> เป็น undefined</>}
        cause={<>arguments เป็น string</>}
        fix={<>JSON.parse ก่อน</>}
        visual={<CallSlip step="raw" danger="arguments" />}
      />
      <Output
        id="4-033"
        section={ARGS}
        phase="watchout"
        title={<>ของจริง: args.location เป็น undefined</>}
        body={<><C>typeof arguments: string</C> แต่ <C>args.location</C> ไม่มีค่า</>}
        snippet="probeArgs"
      />

      {/* ---------------- Topic 4: tool_choice ---------------- */}
      <Topic id="4-034" section={CHOICE} topic="choice" title={<>tool_choice: ใครเลือก</>} body={<>กฎว่าครัวเลือกเองหรือต้องเขียนใบเบิก</>} visual={<Choice step="board" />} />
      <Explain
        id="4-035"
        section={CHOICE}
        phase="know"
        title={<>auto: ให้ครัวเลือกเอง</>}
        body={<>เมื่อมี tools และไม่ใส่ tool_choice ค่าเริ่มต้นคือ auto ครัวจะทำจานเองหรือเขียนใบเบิกก็ได้</>}
        visual={<Choice step="auto" />}
      />
      <Output
        id="4-036"
        section={CHOICE}
        phase="know"
        title={<>ผลจริง: ถาม 2+2 ไม่มีใบเบิก</>}
        body={<><C>tool_choice: "auto"</C> แต่คำถามไม่ต้องใช้ข้อมูลสด โมเดลจึงตอบเอง</>}
        snippet="plain"
      />
      <Explain
        id="4-037"
        section={CHOICE}
        phase="parts"
        title={<>4 ค่าของ tool_choice</>}
        body={<><C>auto</C> = อาจเรียก, <C>none</C> = ห้ามเรียก, <C>required</C> = ต้องเรียก, <C>named</C> = เรียกเฉพาะตัวที่ระบุ</>}
        visual={<Choice step="all" />}
      />
      <Output
        id="4-038"
        section={CHOICE}
        phase="parts"
        title={<>ผลจริง: required กับ none</>}
        body={<><C>required</C> + 2+2 → ใบเบิก (content ว่าง) เดา location เอง; <C>none</C> + อากาศ → ไม่มีใบเบิก</>}
        notice={<>รวมบรรทัดและตัดข้อความตอบของ none (…)</>}
        snippet="probeChoice"
      />
      <Code
        id="4-039"
        section={CHOICE}
        phase="example"
        title={<>2+2 ในโค้ดจริง</>}
        body={<>tool list เดิม แต่คำถามไม่เกี่ยวกับอากาศ จึงไม่มี <C>tool_calls</C></>}
        snippet="lesson"
        lines={[[61, 69]]}
      />
      <Explain
        id="4-040"
        section={CHOICE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>2 เรื่อง: ลืม tools และคิดว่าทุกครั้งต้องมี tool_calls</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="4-041"
        section={CHOICE}
        phase="watchout"
        title={<>ลืม tools: โมเดลตอบเอง</>}
        symptom={<>ไม่มี <C>tool_calls</C> และบอกว่าเช็กเรียลไทม์ไม่ได้</>}
        cause={<>ไม่ได้ส่ง tools ใน request</>}
        fix={<>ใส่ <C>tools</C> ใน request</>}
        visual={<CallSlip step="ask" noTools danger="tools" />}
      />
      <Output
        id="4-042"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริงเมื่อไม่มี tools</>}
        body={<><C>finish_reason: stop</C>, <C>tool_calls: undefined</C> และได้ข้อความขอโทษแทน</>}
        notice={<>ตัดข้อความตอบที่เหลือ (…)</>}
        snippet="probeNoTools"
      />
      <Error
        id="4-043"
        section={CHOICE}
        phase="watchout"
        title={<>คิดว่ามี tool_calls ทุกครั้ง</>}
        symptom={<>TypeError reading &apos;0&apos;</>}
        cause={<>คำตอบ 2+2 ไม่มี <C>tool_calls</C></>}
        fix={<>เช็กก่อนแล้วค่อย <C>[0]</C></>}
        visual={<CallSlip step="none" />}
      />
      <Output
        id="4-044"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริง: tool_calls เป็น undefined</>}
        body={<>ถาม 2+2 แล้วอ่าน <C>tool_calls[0]</C> ทันที: ไม่มีใบเบิกให้อ่าน โปรแกรมจึงพัง</>}
        snippet="probeToolCalls"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="4-045"
        section="Closing"
        title={<>Part 4 กับ Part 5</>}
        left={<><B>Part 4</B>: โมเดลขอ (<C>tool_calls</C>)</>}
        right={<><B>Part 5</B>: เรารันฟังก์ชันแล้วส่งผลกลับด้วย role <C>tool</C></>}
        takeaway={<>ครัวจริงหยิบของเองได้ แต่โมเดลทำได้แค่เขียนใบเบิก</>}
      />
      <Summary
        id="4-046"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน tool definition</>,
          <>ส่ง <C>tools</C> + <C>tool_choice</C></>,
          <>อ่าน <C>tool_calls</C></>,
          <><C>JSON.parse</C> + ตรวจ arguments ด้วย zod</>,
          <>ต่อไป Part 5: รัน tool แล้วส่งผลกลับ</>,
        ]}
      />
      <Sources
        id="4-047"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://platform.openai.com/docs/guides/function-calling">OpenAI function calling guide: tools, tool calls, tool choice (platform.openai.com)</A>,
          <A href="https://github.com/openai/openai-cookbook/blob/main/examples/How_to_call_functions_with_chat_models.ipynb">OpenAI cookbook: How to call functions with chat models (github.com/openai/openai-cookbook)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: tools, tool_calls, arguments, tool_choice (github.com/openai/openai-openapi)</A>,
          <A href="https://zod.dev/basics">Zod docs: Parsing (parse) (zod.dev)</A>,
        ]}
      />
    </Deck>
  );
}
