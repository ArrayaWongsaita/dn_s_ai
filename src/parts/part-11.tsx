import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { Fold, Routes } from '../visuals/part-11';
import { listings, meta, outputs, topics } from './part-11.data';

const STRUCT = 'withStructuredOutput: บรรทัดเดียวได้ object';
const METHODS = 'ข้างในกล่อง: สามวิธีส่ง schema';
const RAW = 'includeRaw: อยากได้ทั้ง object และ AIMessage';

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
        title={<>ทางเดิม: สามขั้นที่ต้องเขียนเอง</>}
        body={<>Part 3: สั่ง JSON, <C>JSON.parse</C>, แล้วตรวจด้วย <C>safeParse</C>; schema ต้องพกไปทุกครั้ง — ลืมขั้นใดขั้นหนึ่งก็พัง</>}
        visual={<Fold step="hand" />}
      />
      <Explain
        id="11-003"
        section="Opening"
        title={<>ทางใหม่: ยื่นถาดให้เคาน์เตอร์เดียว</>}
        body={<><C>withStructuredOutput(schema)</C> รับ schema ไว้ แล้ว <C>invoke</C> คืน object ที่ผ่าน zod แล้ว — ไม่ต้อง parse ไม่ต้องตรวจเอง</>}
        visual={<Fold step="one" highlight="wrapper" />}
      />

      {/* ---------------- Topic 1: withStructuredOutput ---------------- */}
      <Topic
        id="11-004"
        section={STRUCT}
        topic="structured"
        title={<>withStructuredOutput: บรรทัดเดียวได้ object</>}
        body={<>ยื่นแบบถาด แล้วรับถาดที่ใส่ของครบ</>}
        visual={<Fold step="one" highlight="result" />}
      />
      <Explain
        id="11-005"
        section={STRUCT}
        phase="know"
        title={<>เรียกครั้งเดียว ได้ object กลับมา</>}
        body={<><C>withStructuredOutput</C> คืนตัวห่อที่จำ schema ไว้ แล้วทำสามขั้นเดิมใน <C>invoke</C> — แต่ schema ยังเป็นของเรา ต้องเขียนเองทุกช่อง</>}
      />
      <Code
        id="11-006"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 1: schema พร้อม .describe</>}
        body={<><C>.describe()</C> คือโน้ตของแต่ละช่อง; ข้อความนี้ถูกส่งไปเป็น description ให้โมเดลอ่าน</>}
        snippet="lesson"
        lines={[[14, 19]]}
        highlight={[[15, 15]]}
      />
      <Code
        id="11-007"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 2: withStructuredOutput ห่อให้</>}
        body={<>สร้างตัวห่อครั้งเดียว เก็บใส่ตัวแปร; บรรทัดนี้ยังไม่มีการเรียกโมเดล</>}
        snippet="lesson"
        lines={[[19, 22]]}
        highlight={[[21, 21]]}
      />
      <Code
        id="11-008"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 3: invoke คือตอนที่เรียกโมเดล</>}
        body={<>รับข้อความ ต้อง <C>await</C>; ผลที่ได้เป็น object ไม่ใช่ AIMessage</>}
        snippet="lesson"
        lines={[[23, 25]]}
      />
      <Output
        id="11-009"
        section={STRUCT}
        phase="parts"
        title={<>ชิ้นที่ 4: object ตาม schema</>}
        body={<>อ่าน <C>student.name</C> ได้เลย; type ตรงกับ schema และไม่มี <C>.content</C></>}
        notice={<>ตัดรายวิชาตรงกลางออก (…)</>}
        snippet="lesson"
      />
      <Error
        id="11-010"
        section={STRUCT}
        phase="watchout"
        title={<>อ่าน .content: ได้ undefined</>}
        symptom={<><C>student.content</C> เป็น undefined</>}
        cause={<>ผลที่ได้คือ object ตาม schema ไม่ใช่ AIMessage</>}
        fix={<>อ่าน <C>student.name</C> ตรง ๆ จาก object</>}
        visual={<Fold step="one" fails />}
      />
      <Output
        id="11-011"
        section={STRUCT}
        phase="watchout"
        title={<>ของจริง: undefined สองบรรทัด</>}
        body={<>typeof เป็น object แต่ <C>.content</C> กับ <C>.text</C> ไม่มีอยู่จริง — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="readContent"
      />

      {/* ---------------- Topic 2: the three methods ---------------- */}
      <Topic
        id="11-012"
        section={METHODS}
        topic="methods"
        title={<>ข้างในกล่อง: สามวิธีส่ง schema</>}
        body={<>LangChain ไม่ได้คิดวิธีใหม่ — หยิบของที่เราเคยทำมือมาใช้</>}
        visual={<Routes step="names" />}
      />
      <Explain
        id="11-013"
        section={METHODS}
        phase="know"
        title={<>สามวิธี ไม่ใช่วิธีที่สี่</>}
        body={<>ทั้งสามคือของเดิม: <C>json_schema</C> กับ json mode (Part 3), tool (Part 4) — ผ่าน zod แล้วเป็น object เหมือนกัน</>}
        visual={<Routes />}
      />
      <Output
        id="11-014"
        section={METHODS}
        phase="parts"
        title={<>วิธีที่ 1: json_schema = ส่งแม่พิมพ์</>}
        body={<>schema ไปกับ <C>response_format</C> แบบ strict; เวอร์ชันนี้เลือกให้เอง — request ไม่มี <C>tools</C></>}
        notice={<>ตัดบางส่วนและจัดบรรทัดใหม่ (…)</>}
        snippet="wire"
      />
      <Code
        id="11-015"
        section={METHODS}
        phase="parts"
        title={<>วิธีที่ 2: functionCalling = ใบเบิก</>}
        body={<>schema กลายเป็น tool ชื่อ <C>extract</C> แล้วบังคับ <C>tool_choice</C> (Part 4); เปิด <C>includeRaw</C> ไว้ดูข้างใน</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="method"
        lines={[[16, 19]]}
        highlight={[[17, 17]]}
      />
      <Output
        id="11-016"
        section={METHODS}
        phase="parts"
        title={<>ของจริง: parsed คือ object</>}
        body={<><C>tool_calls</C> มีใบ extract; <C>finish_reason</C>: <C>tool_calls</C></>}
        notice={<>จัดบรรทัดใหม่ให้สั้นลง (…); โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="method"
      />
      <Explain
        id="11-017"
        section={METHODS}
        phase="parts"
        title={<>วิธีที่ 3: jsonMode = ไม่ส่ง schema</>}
        body={<>ส่งแค่ <C>{'{ type: "json_object" }'}</C> โมเดลจึงตั้งชื่อช่องเอง — ไม่มีใครบังคับรูปให้</>}
        visual={<Routes highlight="bare" />}
      />
      <Error
        id="11-018"
        section={METHODS}
        phase="watchout"
        title={<>jsonMode: ช่องชื่ออื่น</>}
        symptom={<>throw <C>Failed to parse</C></>}
        cause={<>บอกแค่ให้ตอบ JSON; โมเดลตั้งชื่อช่องเอง</>}
        fix={<>ใช้ <C>json_schema</C> หรือ <C>functionCalling</C></>}
        visual={<Routes highlight="bare" fails />}
      />
      <Output
        id="11-019"
        section={METHODS}
        phase="watchout"
        title={<>ของจริง: zod บอกช่องที่หาย</>}
        body={<>JSON parse ได้ แต่ไม่มี <C>name</C> <C>age</C> <C>grade</C> <C>subjects</C> ที่ชั้นบนสุด — โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        notice={<>ตัดข้อความยาว ๆ ใน Text (…)</>}
        snippet="parseFail"
      />

      {/* ---------------- Topic 3: includeRaw ---------------- */}
      <Topic
        id="11-020"
        section={RAW}
        topic="raw"
        title={<>includeRaw: อยากได้ทั้ง object และ AIMessage</>}
        body={<>ตอนที่ต้องอ่าน usage หรือ finish_reason ด้วย</>}
        visual={<Fold step="raw" />}
      />
      <Explain
        id="11-021"
        section={RAW}
        phase="know"
        title={<>บางที object อย่างเดียวไม่พอ</>}
        body={<><C>usage_metadata</C> กับ <C>finish_reason</C> อยู่ใน AIMessage ซึ่งหายไปเมื่อผลเป็น object</>}
        visual={<Fold step="raw" highlight="raw" />}
      />
      <Explain
        id="11-022"
        section={RAW}
        phase="parts"
        title={<>ชิ้นเดียว: เปิด includeRaw</>}
        body={<>ใส่ <C>{'{ includeRaw: true }'}</C> ได้ <C>{'{ raw, parsed }'}</C>: raw คือ AIMessage, parsed คือ object</>}
        visual={<Fold step="raw" highlight="both" />}
      />
      <Code
        id="11-023"
        section={RAW}
        phase="example"
        title={<>includeRaw ในโค้ดจริง</>}
        body={<>ใส่ในตัวเลือกของ <C>withStructuredOutput</C> แล้วอ่านทั้งสองช่อง</>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="raw"
        lines={[[12, 14], [20, 23]]}
        highlight={[[12, 13]]}
      />
      <Output
        id="11-024"
        section={RAW}
        phase="example"
        title={<>ของจริง: keys มีสองตัว</>}
        body={<><C>parsed.name</C> ใช้ได้, <C>finish_reason</C> เป็น stop, <C>total_tokens</C> 1358</>}
        snippet="raw"
      />
      <Error
        id="11-025"
        section={RAW}
        phase="watchout"
        title={<>includeRaw กลืน error: parsed null</>}
        symptom={<><C>parsed</C> เป็น null ไม่มี error</>}
        cause={<>เปิด <C>includeRaw</C> แล้ว LangChain ไม่ throw เมื่อ zod ไม่ผ่าน</>}
        fix={<>เช็ก <C>parsed === null</C> ก่อนใช้</>}
        visual={<Fold step="raw" fails />}
      />
      <Output
        id="11-026"
        section={RAW}
        phase="watchout"
        title={<>ของจริง: parsed null ทั้งที่ผิดรูป</>}
        body={<>JSON parse ได้ แต่ชื่อช่องคนละชุด zod จึงไม่ผ่าน — เงียบ ๆ (โค้ดทดลอง)</>}
        notice={<>ตัดคำตอบจริงที่ยาวมาก (…)</>}
        snippet="nullParsed"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="11-027"
        section="Closing"
        title={<>เขียนเองหรือให้ LangChain ทำ</>}
        left={<><B>Part 3</B>: สั่ง JSON, parse, ตรวจเอง</>}
        right={<><B>Part 11</B>: <C>withStructuredOutput</C> บรรทัดเดียว</>}
        takeaway={<>LangChain ไม่ได้เก่งกว่า แค่ห่อขั้นเดิม</>}
      />
      <Summary
        id="11-028"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>schema + <C>.describe</C></>,
          <><C>withStructuredOutput</C> + <C>invoke</C></>,
          <>สามวิธีส่ง schema</>,
          <><C>includeRaw</C> กับ <C>{'{ raw, parsed }'}</C></>,
          <>ต่อไป Part 12: tool</>,
        ]}
      />
      <Sources
        id="11-029"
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
