import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { Card, Guess, Pass, Slip, Unwrap, Who } from '../visuals/part-04';
import { listings, meta, outputs, topics } from './part-04.data';

const TOOL = 'tool: บัตรที่บอกว่าโมเดลขออะไรได้';
const CALLS = 'tool_calls: คำขอที่ได้กลับมา';
const ARGS = 'arguments: ค่าที่โมเดลกรอก';
const CHOICE = 'tool_choice: ใครเลือกว่าจะเรียก';

export default function Part04() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="4-001"
        section="Opening"
        title={<>ให้โมเดลขอเรียก tool</>}
        body={<>จบ Part นี้ คุณส่งรายการ tool ไปกับ request และอ่านคำขอที่โมเดลส่งกลับมาได้</>}
      />
      <Explain
        id="4-002"
        section="Opening"
        title={<>ตอบได้ แต่ไม่รู้ว่าวันนี้เป็นยังไง</>}
        body={<>โมเดลตอบจากที่เคยอ่านมา เหมือนครัวที่ไม่มีหน้าต่างมองออกไปข้างนอก ถามอากาศวันนี้จึงได้แต่เดา</>}
        visual={<Guess />}
      />
      <Explain
        id="4-003"
        section="Opening"
        title={<>ทางออก: ให้โมเดลขอดู</>}
        body={<>เราส่งรายการ tool ไปกับ request พอต้องใช้ข้อมูลจริง โมเดลจะตอบกลับมาเป็นคำขอแทนการเดา</>}
        visual={<Pass />}
      />

      {/* ---------------- Topic 1: tool ---------------- */}
      <Topic id="4-004" section={TOOL} topic="tool" title={<>tool: บัตรที่บอกว่าโมเดลขออะไรได้</>} body={<>หนึ่งบัตร = หนึ่งฟังก์ชัน มีชื่อ คำอธิบาย และช่องที่ต้องกรอก</>} visual={<Card step="card" />} />
      <Explain
        id="4-005"
        section={TOOL}
        phase="know"
        title={<>บัตรไม่มีโค้ดอยู่ข้างใน</>}
        body={<>เราส่งแค่ชื่อ คำอธิบาย และรูปของ <C>arguments</C> โมเดลจึงไม่เคยเห็นว่า <C>getWeather</C> ทำงานอย่างไร</>}
        visual={<Card step="cut" />}
      />
      <Code
        id="4-006"
        section={TOOL}
        phase="know"
        title={<>บัตรเขียนไว้ในไฟล์เดียวกับ schema</>}
        body={<><C>weatherTool</C> ประกอบจาก <C>weatherArgsSchema</C> ด้วย <C>z.toJSONSchema</C></>}
        snippet="tool"
        lines={[[17, 24]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="4-007"
        section={TOOL}
        phase="parts"
        title={<>สามช่องของบัตร</>}
        body={<>แต่ละช่องบอกอะไรโมเดล และโมเดลใช้มันตอนตัดสินใจว่าจะขอ tool</>}
        visual={<Card step="card" numbers />}
      />
      <Explain
        id="4-008"
        section={TOOL}
        phase="parts"
        title={<>ช่องที่ 1: name</>}
        body={<>ชื่อที่โมเดลจะเขียนกลับมาในคำขอ ตั้งเป็นภาษาอังกฤษสั้น ๆ อย่าง <C>get_weather</C></>}
        visual={<Card step="card" numbers highlight="name" />}
      />
      <Explain
        id="4-009"
        section={TOOL}
        phase="parts"
        title={<>ช่องที่ 2: description</>}
        body={<>บอกว่าบัตรนี้ทำอะไร โมเดลใช้ข้อความนี้ตัดสินใจว่าจะขอเมื่อไร</>}
        visual={<Card step="card" numbers highlight="description" />}
      />
      <Explain
        id="4-010"
        section={TOOL}
        phase="parts"
        title={<>ช่องที่ 3: parameters</>}
        body={<>รูปของ <C>arguments</C> ที่ต้องส่งมา: <C>location</C> บังคับ, <C>unit</C> เลือก celsius หรือ fahrenheit</>}
        visual={<Card step="card" numbers highlight="parameters" />}
      />
      <Output
        id="4-011"
        section={TOOL}
        phase="example"
        title={<>parameters ที่โมเดลเห็นจริง</>}
        body={<><C>z.toJSONSchema</C> ใส่ <C>required: [&quot;location&quot;]</C> และ <C>additionalProperties: false</C> ให้เอง</>}
        notice={<>ตัด description ของ unit และรวมบรรทัดให้สั้น (…)</>}
        snippet="parameters"
      />

      {/* ---------------- Topic 2: tool_calls ---------------- */}
      <Topic id="4-012" section={CALLS} topic="calls" title={<>tool_calls: คำขอที่ได้กลับมา</>} body={<>โมเดลไม่ตอบเป็นข้อความ แต่บอกว่าจะเรียกฟังก์ชันไหน ด้วยค่าไหน</>} visual={<Slip />} />
      <Output
        id="4-013"
        section={CALLS}
        phase="know"
        title={<>ผลจริง: คำขอหนึ่งใบ</>}
        body={<><C>finish_reason</C> เป็น tool_calls, <C>content</C> เป็น null และ <C>tool_calls</C> มีหนึ่งใบ</>}
        notice={<>ตัดส่วนที่เหลือของใบเบิก (…)</>}
        snippet="callResult"
      />
      <Explain
        id="4-014"
        section={CALLS}
        phase="parts"
        title={<>สี่จุดบนคำขอ</>}
        body={<>อ่านจากบนลงล่าง: ไม่มีข้อความตอบ, เลขที่คำขอ, ชื่อ tool และค่าที่กรอก</>}
        visual={<Slip numbers />}
      />
      <Explain
        id="4-015"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 1: ไม่มีข้อความตอบ</>}
        body={<><C>content</C> เป็น null เพราะโมเดลเลือกขอแทนการตอบ และ <C>finish_reason</C> บอกว่าเป็น tool_calls</>}
        visual={<Slip numbers highlight="content" />}
      />
      <Explain
        id="4-016"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 2: id คือเลขที่คำขอ</>}
        body={<>เช่น <C>call_d9fd…</C> เอาไว้ผูกผลลัพธ์กลับไปหาคำขอใบนี้ตอนส่งคำตอบให้โมเดล</>}
        visual={<Slip numbers highlight="id" />}
      />
      <Explain
        id="4-017"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 3: function.name</>}
        body={<>ชื่อ tool ที่โมเดลอยากเรียก ตรงกับ <C>name</C> ในบัตร คือ <C>get_weather</C></>}
        visual={<Slip numbers highlight="name" />}
      />
      <Explain
        id="4-018"
        section={CALLS}
        phase="parts"
        title={<>จุดที่ 4: function.arguments</>}
        body={<>ค่าที่โมเดลกรอก เป็นข้อความ JSON จึงยังใช้ <C>.location</C> ไม่ได้</>}
        visual={<Slip numbers highlight="arguments" />}
      />
      <Code
        id="4-019"
        section={CALLS}
        phase="example"
        title={<>request ที่ทำให้ได้คำขอ</>}
        body={<>แนบ <C>tools</C> ไปกับ <C>messages</C> แล้วจึงมีคำขอส่งกลับมา</>}
        snippet="lesson"
        lines={[[20, 29]]}
        highlight={[[26, 26]]}
      />
      <Error
        id="4-020"
        section={CALLS}
        phase="watchout"
        title={<>อ่าน content ก่อน: ได้ null</>}
        symptom={<><C>TypeError: Cannot read properties of null</C></>}
        cause={<>โมเดลขอ tool จึงไม่มีข้อความตอบ</>}
        fix={<>เช็ก <C>tool_calls</C> ก่อนใช้ <C>content</C></>}
        visual={<Slip highlight="content" danger="content" />}
      />
      <Output
        id="4-021"
        section={CALLS}
        phase="watchout"
        title={<>ของจริง: content เป็น null</>}
        body={<><C>content === null</C> เป็น true และใช้ต่อทันทีก็พัง</>}
        snippet="probeContentNull"
      />

      {/* ---------------- Topic 3: arguments ---------------- */}
      <Topic id="4-022" section={ARGS} topic="args" title={<>arguments: ค่าที่โมเดลกรอก</>} body={<>มาเป็นข้อความ ต้องแปลงก่อนใช้</>} visual={<Unwrap step="raw" />} />
      <Explain
        id="4-023"
        section={ARGS}
        phase="know"
        title={<>เป็นสตริง ไม่ใช่ object</>}
        body={<><C>arguments</C> เป็น JSON ที่ถูกเขียนเป็นข้อความ <C>.location</C> จึงยังใช้ไม่ได้</>}
        visual={<Unwrap step="raw" wrong />}
      />
      <Output
        id="4-024"
        section={ARGS}
        phase="know"
        title={<>ของจริง: สตริงก่อน แล้วค่อยเป็น object</>}
        body={<>สองบรรทัดนี้มาจาก run เดียวกัน ต่างกันแค่ขั้น <C>JSON.parse</C></>}
        snippet="callArgs"
      />
      <Explain
        id="4-025"
        section={ARGS}
        phase="parts"
        title={<>ขั้นที่ 1: JSON.parse</>}
        body={<><C>JSON.parse(arguments)</C> คืน object ที่มี <C>location</C> และ <C>unit</C> ให้เรียกใช้</>}
        visual={<Unwrap step="parse" />}
      />
      <Explain
        id="4-026"
        section={ARGS}
        phase="parts"
        title={<>ขั้นที่ 2: ตรวจด้วย zod</>}
        body={<><C>weatherArgsSchema.parse(args)</C> ตรวจว่า <C>location</C> มา และ <C>unit</C> เป็น celsius หรือ fahrenheit</>}
        visual={<Unwrap step="check" />}
      />
      <Explain
        id="4-027"
        section={ARGS}
        phase="parts"
        title={<>ขั้นที่ 3: เก็บ id ไว้</>}
        body={<><C>tool_call_id</C> บอกว่าค่าที่ได้นี้เป็นของคำขอใบไหน Part 5 ต้องใช้ตอบกลับ</>}
        visual={<Slip highlight="id" />}
      />
      <Code
        id="4-028"
        section={ARGS}
        phase="example"
        title={<>อ่านและตรวจในโค้ดจริง</>}
        body={<>หยิบใบแรกด้วย <C>[0]</C> แล้ว <C>JSON.parse</C> + <C>weatherArgsSchema.parse</C></>}
        snippet="lesson"
        lines={[[43, 53]]}
        highlight={[[52, 52]]}
      />
      <Error
        id="4-029"
        section={ARGS}
        phase="watchout"
        title={<>ใช้ arguments เป็น object</>}
        symptom={<><C>args.location</C> เป็น undefined</>}
        cause={<><C>arguments</C> เป็นสตริง</>}
        fix={<><C>JSON.parse</C> ก่อนเสมอ</>}
        visual={<Slip highlight="arguments" danger="arguments" />}
      />
      <Output
        id="4-030"
        section={ARGS}
        phase="watchout"
        title={<>ของจริง: args.location เป็น undefined</>}
        body={<><C>typeof arguments</C> เป็น string แต่ <C>args.location</C> ไม่มีค่า</>}
        snippet="probeArgs"
      />

      {/* ---------------- Topic 4: tool_choice ---------------- */}
      <Topic id="4-031" section={CHOICE} topic="choice" title={<>tool_choice: ใครเลือกว่าจะเรียก</>} body={<>ค่าเริ่มต้นให้โมเดลเลือกเอง หรือจะบังคับก็ได้</>} visual={<Who step="auto" />} />
      <Output
        id="4-032"
        section={CHOICE}
        phase="know"
        title={<>ผลจริง: ถาม 2+2 ก็ตอบเอง</>}
        body={<><C>tools</C> ยังอยู่ใน request แต่คำถามไม่ต้องใช้ข้อมูลสด โมเดลจึงตอบเอง</>}
        snippet="plain"
      />
      <Explain
        id="4-033"
        section={CHOICE}
        phase="parts"
        title={<>สี่ค่าของ tool_choice</>}
        body={<><C>auto</C> อาจขอ, <C>none</C> ห้ามขอ, <C>required</C> ต้องขอ และค่าที่สี่บังคับชื่อ tool</>}
        visual={<Who step="all" />}
      />
      <Output
        id="4-034"
        section={CHOICE}
        phase="parts"
        title={<>ผลจริง: required กับ none</>}
        body={<><C>required</C> + 2+2 → ขอ <C>get_weather</C> ทั้งที่ไม่ได้ถามอากาศ; <C>none</C> + อากาศ → ไม่มีคำขอ</>}
        notice={<>รวมบรรทัดและตัดข้อความตอบของ none (…)</>}
        snippet="probeChoice"
      />
      <Code
        id="4-035"
        section={CHOICE}
        phase="example"
        title={<>2+2 ในโค้ดจริง</>}
        body={<><C>tools</C> เดิม แต่คำถามไม่เกี่ยวกับอากาศ จึงไม่มี <C>tool_calls</C></>}
        snippet="lesson"
        lines={[[61, 69]]}
        highlight={[[63, 63]]}
      />
      <Error
        id="4-036"
        section={CHOICE}
        phase="watchout"
        title={<>ลืมส่ง tools ไปกับ request</>}
        symptom={<>ไม่มี <C>tool_calls</C> และโมเดลบอกว่าเช็กเรียลไทม์ไม่ได้</>}
        cause={<>request ไม่มี <C>tools</C></>}
        fix={<>ใส่ <C>tools: [weatherTool]</C></>}
        visual={<Pass missing />}
      />
      <Output
        id="4-037"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริงเมื่อไม่มี tools</>}
        body={<><C>finish_reason: stop</C>, <C>tool_calls: undefined</C> และได้ข้อความขอโทษ</>}
        notice={<>ตัดข้อความตอบที่เหลือ (…)</>}
        snippet="probeNoTools"
      />
      <Error
        id="4-038"
        section={CHOICE}
        phase="watchout"
        title={<>คิดว่ามี tool_calls ทุกครั้ง</>}
        symptom={<>TypeError: Cannot read properties of undefined (reading &apos;0&apos;)</>}
        cause={<>คำตอบของ 2+2 ไม่มี <C>tool_calls</C></>}
        fix={<>เช็กก่อนแล้วค่อย <C>[0]</C></>}
      />
      <Output
        id="4-039"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริง: tool_calls เป็น undefined</>}
        body={<>อ่าน <C>tool_calls[0]</C> ทันทีโดยไม่เช็ก โปรแกรมจึงพัง</>}
        snippet="probeToolCalls"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="4-040"
        section="Closing"
        title={<>Part 4 กับ Part 5</>}
        left={<><B>Part 4</B>: โมเดลขอ (<C>tool_calls</C>)</>}
        right={<><B>Part 5</B>: เรารันฟังก์ชันแล้วส่งผลกลับ</>}
        takeaway={<>โมเดลรันโค้ดเองไม่ได้ ทำได้แค่ขอ</>}
      />
      <Summary
        id="4-041"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน tool definition</>,
          <>ส่ง <C>tools</C> + <C>tool_choice</C></>,
          <>อ่าน <C>tool_calls</C></>,
          <><C>JSON.parse</C> + ตรวจด้วย zod</>,
          <>ต่อไป Part 5: รัน tool แล้วส่งผลกลับ</>,
        ]}
      />
      <Sources
        id="4-042"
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
