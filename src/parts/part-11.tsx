import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Stack } from '../visuals/part-03';
import { Machine, Switchboard } from '../visuals/part-11';
import { listings, meta, outputs, topics } from './part-11.data';

const STRUCT = 'withStructuredOutput: บรรทัดเดียวได้ object';
const METHODS = 'ข้างในกล่อง: สามวิธีส่ง schema';
const RAW = 'includeRaw: อยากได้ทั้ง object และ AIMessage';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part11() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="11-001"
        section="Opening"
        title={<>ได้ object ตาม schema ในบรรทัดเดียว</>}
        body={<>จบ Part นี้ คุณขอ object ตาม zod schema ได้ด้วยการเรียกครั้งเดียว และรู้ว่าข้างใน LangChain ทำอะไรให้</>}
      />
      <Explain
        id="11-002"
        section="Opening"
        title={<>ทางเดิม: เราเขียนเองทุกขั้น</>}
        body={<>Part 3 เราขอ JSON, <C>JSON.parse</C>, <C>safeParse</C> เอง; แบบถาด (schema) คือของที่ต้องถือไปทุกครั้ง</>}
        visual={<Machine step="hand" />}
      />
      <Explain
        id="11-003"
        section="Opening"
        title={<>ทางใหม่: ยื่นแบบถาดให้เคาน์เตอร์เดียว</>}
        body={<><C>withStructuredOutput(schema)</C> รับ schema ไว้ แล้วคืนสิ่งที่ <C>invoke</C> แล้วได้ object กลับมาตรง ๆ</>}
        visual={<Machine step="line" />}
      />

      {/* ---------------- Topic 1: withStructuredOutput ---------------- */}
      <Topic id="11-004" section={STRUCT} topic="structured" title={<>withStructuredOutput: บรรทัดเดียวได้ object</>} body={<>ยื่นแบบถาด แล้วรับถาดที่ใส่ของครบ</>} visual={<Machine step="line" />} />
      <Explain
        id="11-005"
        section={STRUCT}
        phase="know"
        title={<>เรียกครั้งเดียว ได้ object กลับมา</>}
        body={<>เราไม่ต้องขอ JSON ไม่ต้อง parse ไม่ต้องตรวจเอง — แต่ยังเขียน schema เองเหมือนเดิม</>}
        visual={<Machine step="line" highlight="wrapper" />}
      />
      <Code
        id="11-006"
        section={STRUCT}
        phase="know"
        title={<>สร้างครั้งเดียว เรียกได้หลายครั้ง</>}
        body={<><C>withStructuredOutput</C> คืนเครื่องมือที่ห่อ schema ไว้; <C>invoke</C> คือตัวที่คุยกับโมเดล</>}
        snippet="lesson"
        lines={[[21, 25]]}
        highlight={[[21, 21]]}
      />
      <Explain
        id="11-007"
        section={STRUCT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการเรียกครั้งนี้</>}
        body={<>schema กับ <C>.describe</C>, ตัวห่อ, <C>invoke</C> และผลที่ได้ — ทีละชิ้น</>}
        visual={<Stack steps={['1 schema + .describe', '2 withStructuredOutput', '3 invoke', '4 object']} />}
      />
      <Explain
        id="11-008"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 1: schema ยังเป็นของเรา</>}
        body={<>zod schema เดิมจาก Part 3 คือแบบถาดที่เราถือไปยื่น LangChain ไม่ได้สร้าง schema ให้</>}
        visual={<Machine step="line" highlight="schema" />}
      />
      <Explain
        id="11-009"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 2: .describe() คือโน้ตบนแบบถาด</>}
        body={<>ข้อความใน <C>.describe()</C> ถูกส่งไปเป็น description ของช่องนั้น โมเดลจึงรู้ว่าช่องนี้คืออะไร</>}
        visual={<Machine step="line" highlight="note" />}
      />
      <Explain
        id="11-010"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 3: ยังไม่มีการเรียกโมเดล</>}
        body={<><C>withStructuredOutput</C> แค่ห่อ llm กับ schema ไว้ด้วยกัน ยังไม่มี request จนกว่าจะ <C>invoke</C></>}
        visual={<Machine step="line" highlight="wrapper" />}
      />
      <Explain
        id="11-011"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 4: invoke ยังเหมือนเดิม</>}
        body={<>รับข้อความหรือ messages, ต้อง <C>await</C> แต่ได้ object กลับมาแทนจานมาตรฐาน (AIMessage)</>}
        visual={<Machine step="line" highlight="invoke" />}
      />
      <Explain
        id="11-012"
        section={STRUCT}
        phase="parts"
        title={<>ผลที่ได้: object ธรรมดาตาม schema</>}
        body={<>ไม่มี <C>.content</C> ให้อ่าน ใช้ <C>student.name</C> ได้เลย และ type ตรงกับ schema</>}
        visual={<Machine step="line" highlight="result" />}
      />
      <Code
        id="11-013"
        section={STRUCT}
        phase="example"
        title={<>ห้าบรรทัดที่เหลือของ lesson 13</>}
        body={<>lesson 13: invoke ครั้งเดียว ไม่มี <C>JSON.parse</C> ไม่มี <C>safeParse</C></>}
        snippet="lesson"
        lines={[[21, 28]]}
        highlight={[[21, 21]]}
      />
      <Output
        id="11-014"
        section={STRUCT}
        phase="example"
        title={<>ผลที่ได้: object ตาม schema</>}
        body={<>invoke ครั้งเดียว ได้ object ที่ผ่าน zod แล้ว</>}
        notice={<>ตัดรายวิชาตรงกลางของ subjects ออก (…)</>}
        snippet="lesson"
      />
      <Explain
        id="11-015"
        section={STRUCT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>1 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="11-016"
        section={STRUCT}
        phase="watchout"
        title={<>อ่าน .content: ได้ undefined</>}
        symptom={<><C>student.content</C> เป็น undefined</>}
        cause={<>ผลที่ได้คือ object ตาม schema ไม่ใช่ AIMessage</>}
        fix={<>อ่าน <C>student.name</C> ตรง ๆ จาก object ที่ได้</>}
        visual={<Machine step="line" highlight="result" fails />}
      />
      <Output
        id="11-017"
        section={STRUCT}
        phase="watchout"
        title={<>ผลจริง: undefined สองบรรทัด</>}
        body={<>typeof เป็น object แต่ <C>.content</C> กับ <C>.text</C> ไม่มีอยู่จริง — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="readContent"
      />

      {/* ---------------- Topic 2: the three methods ---------------- */}
      <Topic id="11-018" section={METHODS} topic="methods" title={<>ข้างในกล่อง: สามวิธีส่ง schema</>} body={<>LangChain ไม่ได้คิดวิธีใหม่ — หยิบของที่เรารู้จักมาใช้</>} visual={<Switchboard step="map" />} />
      <Explain
        id="11-019"
        section={METHODS}
        phase="know"
        title={<>สามวิธี ไม่ใช่วิธีที่สี่</>}
        body={<>ทั้งสามคือของที่เราเคยทำมือ: <C>json_schema</C> กับ json mode (Part 3), tool (Part 4) — ผ่าน zod แล้วได้ object เหมือนกัน; ปกติไม่ต้องเลือก</>}
        visual={<Switchboard step="full" />}
      />
      <Explain
        id="11-020"
        section={METHODS}
        phase="parts"
        title={<>ต่อไป: 3 วิธีในกล่อง</>}
        body={<><C>json_schema</C>, <C>functionCalling</C>, <C>jsonMode</C> — และเวอร์ชันนี้เลือกอะไรให้</>}
        visual={<Stack steps={['1 json_schema', '2 functionCalling', '3 jsonMode']} />}
      />
      <Explain
        id="11-021"
        section={METHODS}
        phase="parts"
        title={<>วิธีที่ 1: json_schema = ส่งแม่พิมพ์</>}
        body={<>schema ไปกับ <C>response_format</C> แบบ strict (Part 3) — ขอให้ผู้ให้บริการบังคับรูปให้; เวอร์ชันนี้เลือกให้เอง</>}
        visual={<Switchboard step="full" highlight="mould" />}
      />
      <Output
        id="11-022"
        section={METHODS}
        phase="parts"
        title={<>ของจริงที่ส่งไป: response_format</>}
        body={<>โค้ดทดลอง (ไม่อยู่ใน repo) — schema พร้อม description และ <C>strict: true</C></>}
        notice={<>ตัดบางส่วนและจัดบรรทัดใหม่ (…)</>}
        snippet="wire"
      />
      <Explain
        id="11-023"
        section={METHODS}
        phase="parts"
        title={<>วิธีที่ 2: functionCalling = ใบเบิก</>}
        body={<>schema กลายเป็น tool ชื่อ <C>extract</C> (ตั้งเองได้) แล้วบังคับ <C>tool_choice</C> (Part 4) ให้เรียกตัวนี้</>}
        visual={<Switchboard step="full" highlight="slip" />}
      />
      <Explain
        id="11-024"
        section={METHODS}
        phase="parts"
        title={<>วิธีที่ 3: jsonMode = แค่บอกให้ใส่ถาด</>}
        body={<>ส่งแค่ <C>{'{ type: "json_object" }'}</C> ไม่ได้ส่ง schema เลย โมเดลจึงตั้งชื่อช่องเอง</>}
        visual={<Switchboard step="full" highlight="bare" />}
      />
      <Code
        id="11-025"
        section={METHODS}
        phase="example"
        title={<>เลือกเองได้ด้วย method</>}
        body={<>ผลที่ได้ยังเป็น object (<C>parsed</C>) — ที่เห็น tool_calls เพราะเปิด includeRaw ไว้ดู</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="method"
        lines={[[16, 19], [25, 26], [28, 28]]}
      />
      <Output
        id="11-026"
        section={METHODS}
        phase="example"
        title={<>ของจริง: ผลจาก functionCalling</>}
        body={<>ที่เห็น tool_calls เพราะเปิด includeRaw ไว้ดู — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        notice={<>จัดบรรทัดใหม่ให้สั้นลง (…)</>}
        snippet="method"
      />
      <Explain
        id="11-027"
        section={METHODS}
        phase="watchout"
        title={<>ต่อไป: วิธีที่สามที่พลาดง่าย</>}
        body={<>jsonMode ทำให้โมเดลไม่เห็นแบบถาด แล้ว zod ก็ไม่ผ่าน</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="11-028"
        section={METHODS}
        phase="watchout"
        title={<>jsonMode ไม่ได้ส่ง schema: ช่องชื่ออื่น</>}
        symptom={<>throw <C>Failed to parse</C></>}
        cause={<>บอกแค่ว่าให้ตอบ JSON โมเดลจึงตั้งชื่อช่องเอง</>}
        fix={<>ใช้วิธีที่ส่ง schema (<C>json_schema</C> หรือ functionCalling)</>}
        visual={<Switchboard step="full" highlight="bare" fails />}
      />
      <Output
        id="11-029"
        section={METHODS}
        phase="watchout"
        title={<>ของจริง: zod บอกครบทุกช่องที่หาย</>}
        body={<>JSON parse ได้ แต่ไม่มี name age grade subjects ที่ชั้นบนสุด — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        notice={<>ตัดข้อความ JSON ยาว ๆ ใน Text (…)</>}
        snippet="parseFail"
      />

      {/* ---------------- Topic 3: includeRaw ---------------- */}
      <Topic id="11-030" section={RAW} topic="raw" title={<>includeRaw: อยากได้ทั้ง object และ AIMessage</>} body={<>ตอนที่ต้องอ่าน usage หรือ finish_reason ด้วย</>} visual={<Machine step="raw" />} />
      <Explain
        id="11-031"
        section={RAW}
        phase="know"
        title={<>บางที object อย่างเดียวไม่พอ</>}
        body={<><C>usage_metadata</C> กับ <C>finish_reason</C> อยู่ใน AIMessage ซึ่งหายไปเมื่อผลเป็น object</>}
        visual={<Machine step="raw" highlight="pipe" />}
      />
      <Explain
        id="11-032"
        section={RAW}
        phase="parts"
        title={<>ชิ้นเดียว: เปิด includeRaw</>}
        body={<>ใส่ <C>{'{ includeRaw: true }'}</C> ได้ <C>{'{ raw, parsed }'}</C>: raw คือ AIMessage, parsed คือ object</>}
        visual={<Machine step="raw" highlight="two" />}
      />
      <Code
        id="11-033"
        section={RAW}
        phase="example"
        title={<>includeRaw ในโค้ดจริง</>}
        body={<>ใส่ <C>includeRaw</C> ในตัวเลือกของ <C>withStructuredOutput</C> แล้วอ่านทั้งสองช่อง</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="raw"
        lines={[[12, 14], [20, 23]]}
      />
      <Output
        id="11-034"
        section={RAW}
        phase="example"
        title={<>ของจริง: keys มีสองตัว</>}
        body={<><C>parsed.name</C> ใช้ได้, <C>finish_reason</C> คือ stop, total_tokens 1358</>}
        snippet="raw"
      />
      <Explain
        id="11-035"
        section={RAW}
        phase="watchout"
        title={<>ต่อไป: จุดที่ includeRaw กลืน error</>}
        body={<>คำตอบผิดรูปเหมือนกัน แต่ครั้งนี้เงียบ ไม่มี error</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="11-036"
        section={RAW}
        phase="watchout"
        title={<>includeRaw กลืน error: parsed null</>}
        symptom={<><C>parsed</C> เป็น null ไม่มี error</>}
        cause={<>เปิด includeRaw แล้ว LangChain ไม่ throw คืน null แทน</>}
        fix={<>เช็ก <C>parsed === null</C> ก่อนใช้</>}
        visual={<Machine step="raw" fails />}
      />
      <Output
        id="11-037"
        section={RAW}
        phase="watchout"
        title={<>ของจริง: parsed null ทั้งที่ผิดรูป</>}
        body={<>JSON parse ได้ แต่ชื่อช่องคนละชุด zod จึงไม่ผ่าน — เงียบ ๆ (โค้ดทดลอง)</>}
        notice={<>ตัดคำตอบจริงที่ยาวมาก (…)</>}
        snippet="nullParsed"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="11-038"
        section="Closing"
        title={<>เขียนเองหรือให้ LangChain ทำ</>}
        left={<><B>Part 3</B>: เขียน 4 ขั้นเอง</>}
        right={<><B>Part 11</B>: withStructuredOutput บรรทัดเดียว</>}
        takeaway={<>LangChain ไม่ได้เก่งกว่า แค่ห่อขั้นเดิม</>}
      />
      <Summary
        id="11-039"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียน schema พร้อม <C>.describe</C></>,
          <><C>withStructuredOutput</C> + <C>invoke</C></>,
          <>สามวิธีส่ง schema</>,
          <><C>includeRaw</C> เมื่ออยากได้ AIMessage</>,
          <>ต่อไป Part 12: tool ด้วย LangChain</>,
        ]}
      />
      <Sources
        id="11-040"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models — structured output, includeRaw (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/openai">LangChain docs: ChatOpenAI integration — strict: true (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/errors/OUTPUT_PARSING_FAILURE/">LangChain docs: OUTPUT_PARSING_FAILURE (docs.langchain.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec — response_format, tool_choice (github.com/openai/openai-openapi)</A>,
          <A href="https://zod.dev/metadata">Zod docs: Metadata — .describe (zod.dev)</A>,
        ]}
      />
    </Deck>
  );
}
