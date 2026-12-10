import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Ask, Desk, ToolCard, Trace } from '../visuals/part-16';
import { listings, meta, outputs, topics } from './part-16.data';

const CHOICE = 'สองบัตร: ใครเป็นคนเลือก';
const TRACE = 'อ่านร่องรอย: result.messages';

export default function Part16() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="16-001"
        section="Opening"
        title={<>หลาย tool ให้ agent เลือกเอง</>}
        body={<>จบ Part นี้ agent ตอบสองเรื่องในคำถามเดียว และคุณเปิดดูได้ว่ามันเรียก tool อะไรไปบ้าง</>}
      />
      <Explain
        id="16-002"
        section="Opening"
        title={<>Part 15: บัตรใบเดียว</>}
        body={<>ครัว (โมเดล) มีบัตรให้เบิกใบเดียวคือ <C>calculate</C> พอถามสองเรื่องในประโยคเดียว เรื่องอากาศจึงไม่มีบัตรให้เบิก</>}
        visual={<Ask />}
      />

      {/* ---------------- Topic 1: who picks ---------------- */}
      <Topic
        id="16-003"
        section={CHOICE}
        topic="choice"
        title={<>สองบัตร: ใครเป็นคนเลือก</>}
        body={<>เพิ่มบัตรอีกใบ แล้วปล่อยให้ครัวเลือกเอง</>}
        visual={<Desk step="two" />}
      />
      <Explain
        id="16-004"
        section={CHOICE}
        phase="know"
        title={<>ครัวอ่านป้ายแล้วเลือกเอง</>}
        body={<>เราแค่ยื่นบัตรให้ครบ ครัวอ่าน <C>name</C> กับ <C>description</C> ของทุกใบแล้วเขียนใบเบิกเอง ไม่มี if/else ของเรา</>}
        visual={<Desk step="pick" />}
      />
      <Explain
        id="16-005"
        section={CHOICE}
        phase="parts"
        title={<>บัตรหนึ่งใบ บอกครัวสามอย่าง</>}
        body={<><C>name</C> คือชื่อที่ครัวเขียนในใบเบิก · <C>description</C> บอกว่าเมื่อไรควรหยิบ · <C>schema</C> บอกว่าต้องส่งอะไรมาด้วย</>}
        visual={<ToolCard />}
      />
      <Code
        id="16-006"
        section={CHOICE}
        phase="parts"
        title={<>บัตรใบที่สอง: ห่อ getWeather ด้วย tool()</>}
        body={<>แบบเดียวกับ <C>calculate</C> ใน Part 12 — <C>getWeather</C> กับ <C>weatherArgsSchema</C> ของเดิม ถูกห่อเป็นบัตรใบเดียว</>}
        snippet="weatherLangchain"
        lines={[[11, 15]]}
      />
      <Code
        id="16-007"
        section={CHOICE}
        phase="parts"
        title={<>ใส่ทั้งสองใบใน tools</>}
        body={<><C>tools</C> เป็น array ของบัตร ใส่กี่ใบก็ได้ ลำดับไม่สำคัญ และลูปของ agent ไม่ต้องแก้สักบรรทัด</>}
        snippet="lesson"
        lines={[[18, 26]]}
        highlight={[[20, 20]]}
      />
      <Explain
        id="16-008"
        section={CHOICE}
        phase="parts"
        title={<>systemPrompt เป็นแค่คำใบ้</>}
        body={<>เขียน "ใช้ get_weather เมื่อถามอากาศ" ไว้ได้ แต่ตัวเลือกจริงคือบัตรใน <C>tools</C> — ไม่มีบัตร ข้อความก็เรียกไม่ได้</>}
        visual={<Desk step="hint" />}
      />
      <Output
        id="16-009"
        section={CHOICE}
        phase="example"
        title={<>ของจริง: สองใบเบิกในรอบเดียว</>}
        body={<>ถามสองเรื่องในประโยคเดียว ครัวเขียนสองใบในเที่ยวเดียว ใบละ tool พร้อม args ของมัน</>}
        snippet="toolCalls"
      />
      <Error
        id="16-010"
        section={CHOICE}
        phase="watchout"
        title={<>ชื่อ tool ซ้ำ: ใบใหม่หายเงียบ</>}
        symptom={<>ได้คำตอบจากบัตรใบแรก ไม่มี error</>}
        cause={<>ก๊อปบัตรเดิมมาเป็นใบใหม่ ไม่ได้เปลี่ยน <C>name</C> — ตัวแรกชนะ</>}
        fix={<>ให้ <C>name</C> ต่างกันทุกใบ</>}
        visual={<Desk step="dupe" />}
      />
      <Output
        id="16-011"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริง: ไม่มี error สักบรรทัด</>}
        body={<>ถามอากาศ ได้ 33°C จากบัตรใบแรก บัตรใบที่สองที่ชื่อซ้ำไม่ถูกเรียกเลย</>}
        snippet="dupe"
      />
      <Error
        id="16-012"
        section={CHOICE}
        phase="watchout"
        title={<>ใส่บัตรดิบจาก Part 4</>}
        symptom={<>Error: get_weather is not a valid tool</>}
        cause={<><C>weather.tool.ts</C> เป็นบัตรดิบ ไม่ใช่ StructuredTool</>}
        fix={<>ใช้ <C>weatherTool</C> จาก <C>weather.langchain.ts</C></>}
        visual={<Desk step="raw" />}
      />
      <Output
        id="16-013"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริง: ใบส่งของที่เป็น error</>}
        body={<>agent ไม่ crash — ครัวอ่าน error แล้วตอบว่าไม่มีข้อมูลอากาศ พร้อมขอโทษ</>}
        snippet="rawTool"
      />

      {/* ---------------- Topic 2: reading the trace ---------------- */}
      <Topic
        id="16-014"
        section={TRACE}
        topic="trace"
        title={<>อ่านร่องรอย: result.messages</>}
        body={<>ทุกใบของรอบอยู่ในมือ ไม่ต้องเดาว่า agent ทำอะไร</>}
        visual={<Trace />}
      />
      <Explain
        id="16-015"
        section={TRACE}
        phase="know"
        title={<>หนึ่งรอบมีห้าใบ</>}
        body={<>human → ai ที่เขียนสองใบเบิก → tool สองใบ → ai ที่รวมเป็นคำตอบ: สอง tool ในเที่ยวเดียว</>}
        visual={<Trace highlight="calls" />}
      />
      <Explain
        id="16-016"
        section={TRACE}
        phase="know"
        title={<>ai ที่ขอ tool ยังไม่มีข้อความ</>}
        body={<>ใบนั้นมีแต่ <C>tool_calls</C> — <C>text</C> จึงว่าง พิมพ์ออกมาเป็นบรรทัดว่าง ไม่ใช่บั๊ก</>}
        visual={<Trace highlight="empty" />}
      />
      <Explain
        id="16-017"
        section={TRACE}
        phase="parts"
        title={<>ทุกใบมี type บอกว่าเป็นของใคร</>}
        body={<>รอบนี้มีสามค่า: human, ai, tool — อยากรู้ว่าเบิกอะไร ให้เลือกใบ ai แล้วอ่าน <C>tool_calls</C></>}
        visual={<Trace highlight="type" />}
      />
      <Code
        id="16-018"
        section={TRACE}
        phase="parts"
        title={<>เช็กก่อนอ่าน tool_calls</>}
        body={<><C>AIMessage.isInstance</C> ถามว่าใบนี้เป็น ai ไหม แล้วจึงอ่าน <C>tool_calls?.length</C> — ใบ human กับ tool ไม่มีช่องนี้</>}
        snippet="lesson"
        lines={[[37, 45]]}
        highlight={[[38, 38]]}
      />
      <Example
        id="16-019"
        section={TRACE}
        phase="example"
        title={<>ร่องรอยของจริงทั้งห้าใบ</>}
        body={<>ลูปเดียวพิมพ์ <C>type</C> กับ <C>text</C> ของทุกใบ: ใบ ai ว่าง ใบ tool เป็น JSON</>}
        snippet="trace"
        lines={[[37, 38], [48, 48]]}
        notice={<>ผลรันจริง: บรรทัด tool calls: อยู่สไลด์ก่อน และตัดท้าย JSON (…)</>}
      />
      <Error
        id="16-020"
        section={TRACE}
        phase="watchout"
        title={<>อ่าน tool_calls จากใบสุดท้าย</>}
        symptom={<>ได้ <C>[]</C> ว่างเปล่า</>}
        cause={<>ใบสุดท้ายคือคำตอบ ไม่มี <C>tool_calls</C></>}
        fix={<>วนทุกใบใน <C>result.messages</C></>}
        visual={<Trace highlight="last" />}
      />
      <Output
        id="16-021"
        section={TRACE}
        phase="watchout"
        title={<>ของจริง: ใบสุดท้ายว่าง</>}
        body={<>รอบนี้มีสองใบเบิก แต่ <C>tool_calls</C> ของใบสุดท้ายได้ <C>[]</C> เพราะใบสุดท้ายคือคำตอบ</>}
        snippet="readTrace"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="16-022"
        section="Closing"
        title={<>ใครเขียนอะไร</>}
        left={<><B>เราเขียน</B>: <C>model</C>, <C>tools</C>, <C>systemPrompt</C></>}
        right={<><B>ครัวเลือก</B>: จะเบิกใบไหน กี่ใบ</>}
        takeaway={<>ป้ายบนบัตรชัด และ <C>name</C> ไม่ซ้ำ ครัวจึงเลือกถูก</>}
      />
      <Summary
        id="16-023"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>tools</C> หลายใบใน agent ตัวเดียว</>,
          <>อ่าน <C>result.messages</C> ว่าเรียก tool อะไรไปบ้าง</>,
          <>ต่อไป Part 17: ให้ agent ตอบเป็น object ตาม schema</>,
        ]}
      />
      <Sources
        id="16-024"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools — name, description, schema ที่โมเดลอ่าน (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents — createAgent และ agent state (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models — tool calling (docs.langchain.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: parallel_tool_calls (github.com/openai/openai-openapi)</A>,
        ]}
      />
    </Deck>
  );
}
