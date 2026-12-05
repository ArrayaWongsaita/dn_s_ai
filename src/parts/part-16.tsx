import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { AgentDesk, Stack, ToolCard, Trace } from '../visuals/part-16';
import { listings, meta, outputs, topics } from './part-16.data';

const CHOICE = 'สองบัตร: ใครเป็นคนเลือก';
const TRACE = 'อ่านร่องรอย: result.messages';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part16() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="16-001"
        section="Opening"
        title={<>หลาย tool ให้ agent เลือกเอง</>}
        body={<>จบ Part นี้ agent ตอบคำถามสองเรื่องในครั้งเดียว และคุณดูย้อนได้ว่า agent เรียก tool อะไรไปบ้าง</>}
      />
      <Explain
        id="16-002"
        section="Opening"
        title={<>Part 15: พนักงานถือบัตรใบเดียว</>}
        body={<><C>tools</C> มี <C>calculate</C> ใบเดียว agent จึงทำได้อย่างเดียว ครัวเขียนใบเบิกแล้วพนักงานส่งคำตอบ</>}
        visual={<AgentDesk step="one" />}
      />
      <Explain
        id="16-003"
        section="Opening"
        title={<>คำถามเดียว สองเรื่อง</>}
        body={<>ถามอากาศกรุงเทพฯ กับ 123 × 45 ในประโยคเดียว ต้องมีบัตรใบที่สองที่ครัวยังไม่เคยเห็น</>}
        visual={<AgentDesk step="two" />}
      />

      {/* ---------------- Topic 1: the choice ---------------- */}
      <Topic id="16-004" section={CHOICE} topic="choice" title={<>สองบัตร: ใครเป็นคนเลือก</>} body={<>ครัวอ่านป้ายบนบัตรรายการแล้วเลือกเอง</>} visual={<AgentDesk step="two" />} />
      <Explain
        id="16-005"
        section={CHOICE}
        phase="know"
        title={<>ครัวเลือกเอง ไม่ใช่ if/else ของเรา</>}
        body={<>เราแค่ยื่นบัตรให้ครบ ครัวอ่าน <C>name</C> กับ <C>description</C> แล้วเขียนใบเบิกเอง ไม่มีโค้ดเราสั่งว่าหยิบใบไหน</>}
        visual={<AgentDesk step="choose" />}
      />
      <Code
        id="16-006"
        section={CHOICE}
        phase="know"
        title={<>เพิ่มบัตรใบที่สองใน tools</>}
        body={<>tools รับ array — เพิ่มอีกชิ้นในลิสต์ ไม่ต้องแก้ลูปของ agent</>}
        snippet="lesson"
        lines={[[18, 26]]}
        highlight={[[20, 20]]}
      />
      <Explain
        id="16-007"
        section={CHOICE}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการให้เลือก</>}
        body={<>รายการบัตร สามอย่างบนบัตร โค้ดของมัน และคำใบ้ที่เราเขียนได้</>}
        visual={<Stack steps={['1 รายการ tools', '2 สามอย่างบนบัตร', '3 โค้ดของบัตร', '4 คำใบ้']} />}
      />
      <Explain
        id="16-008"
        section={CHOICE}
        phase="parts"
        title={<>ชิ้นที่ 1: tools คือรายการบัตร</>}
        body={<>array ของบัตรที่ได้จาก <C>tool()</C> (LangChain เรียก StructuredTool) ลำดับไม่สำคัญ ใส่กี่ตัวก็ได้</>}
        visual={<AgentDesk step="list" />}
      />
      <Explain
        id="16-009"
        section={CHOICE}
        phase="parts"
        title={<>ชิ้นที่ 2: บัตรหนึ่งใบบอกสามอย่าง</>}
        body={<><C>name</C> ให้ครัวเรียก <C>description</C> บอกว่าเมื่อไรควรใช้ <C>schema</C> บอกว่าต้องส่งอะไร สามอย่างนี้คือสิ่งที่โมเดลอ่าน</>}
        visual={<ToolCard />}
      />
      <Code
        id="16-010"
        section={CHOICE}
        phase="parts"
        title={<>ชิ้นที่ 3: สามอย่างนั้นอยู่ในโค้ด</>}
        body={<><C>{'tool(getWeather, { … })'}</C> หนึ่งบัตร หนึ่งก้อน</>}
        snippet="weatherLangchain"
        lines={[[11, 15]]}
      />
      <Explain
        id="16-011"
        section={CHOICE}
        phase="parts"
        title={<>ชิ้นที่ 4: systemPrompt เป็นคำใบ้</>}
        body={<>เราเขียน "ใช้ get_weather เมื่อถามอากาศ" ได้ แต่ตัวเลือกจริงคือบัตรใน <C>tools</C> ไม่ใช่ข้อความใน prompt</>}
        visual={<AgentDesk step="hint" />}
      />
      <Output
        id="16-012"
        section={CHOICE}
        phase="example"
        title={<>ผลจริง: สองใบเบิกในรอบเดียว</>}
        body={<>ถามสองเรื่อง ครัวเขียนสองใบ ใบละ tool พร้อม args ของมัน</>}
        notice={<>ผลรันจริง รวมบรรทัดให้สั้นลง (…)</>}
        snippet="toolCalls"
      />
      <Explain
        id="16-013"
        section={CHOICE}
        phase="watchout"
        title={<>ต่อไป: บัตรที่ทำให้ tool ไม่ทำงาน</>}
        body={<>สองจุด: ตั้งชื่อซ้ำ กับหยิบบัตรดิบมาใส่ — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="16-014"
        section={CHOICE}
        phase="watchout"
        title={<>ชื่อ tool ซ้ำ: ใบใหม่หายเงียบ ๆ</>}
        symptom={<>ได้ค่าเดิมจากบัตรใบเก่า ไม่มี error</>}
        cause={<>ก๊อปบัตรเดิมมาเป็นใบใหม่แล้วไม่เปลี่ยนชื่อ ตัวแรกชนะ</>}
        fix={<>ตั้งชื่อให้ต่างกัน</>}
        visual={<AgentDesk step="dupe" />}
      />
      <Output
        id="16-015"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริง: บัตรใบใหม่สั่ง 99 ได้ 33</>}
        body={<>ไม่มี error ให้เห็น ใบส่งของตอบค่าเดิมจากบัตรใบแรก</>}
        snippet="dupe"
      />
      <Error
        id="16-016"
        section={CHOICE}
        phase="watchout"
        title={<>บัตรแบบดิบ (รูปแบบ Part 4)</>}
        symptom={<><C>[tool] Error: … is not a valid tool</C></>}
        cause={<><C>weather.tool.ts</C> เป็นบัตรดิบ ไม่ใช่ StructuredTool</>}
        fix={<>import จาก <C>src/tools/weather.langchain.ts</C></>}
        visual={<AgentDesk step="raw" />}
      />
      <Output
        id="16-017"
        section={CHOICE}
        phase="watchout"
        title={<>ของจริง: ใบส่งของที่เป็น error</>}
        body={<>agent ไม่ crash แต่ตอบว่าไม่มีข้อมูลอากาศ แล้วขอโทษ</>}
        notice={<>ตัดท้ายคำตอบออก (…)</>}
        snippet="rawTool"
      />

      {/* ---------------- Topic 2: the trace ---------------- */}
      <Topic id="16-018" section={TRACE} topic="trace" title={<>อ่านร่องรอย: result.messages</>} body={<>พนักงานเก็บทุกใบของรอบไว้ให้ดู</>} visual={<Trace step="answer" />} />
      <Explain
        id="16-019"
        section={TRACE}
        phase="know"
        title={<>หนึ่งรอบ มีหลายใบ</>}
        body={<>ai ใบเดียวถือ tool_calls สองใบ ครัวจึงสั่งสองอย่างในเที่ยวเดียว</>}
        visual={<Trace step="answer" highlight="calls" />}
      />
      <Explain
        id="16-020"
        section={TRACE}
        phase="know"
        title={<>แล้วครัวก็ตอบกลับมาสองใบ</>}
        body={<>ใบส่งของสองใบตามลำดับของใบเบิก แล้ว ai ใบสุดท้ายรวมผลเป็นคำตอบเดียว</>}
        visual={<Trace step="answer" highlight="result" />}
      />
      <Explain
        id="16-021"
        section={TRACE}
        phase="parts"
        title={<>ต่อไป: 3 อย่างที่ต้องอ่านให้ออก</>}
        body={<><C>result.messages</C> ที่รู้จาก Part 15, <C>message.text</C> ที่ว่าง และการเช็กก่อนอ่าน <C>tool_calls</C></>}
        visual={<Stack steps={['1 result.messages', '2 message.text', '3 เช็กก่อนอ่าน']} />}
      />
      <Explain
        id="16-022"
        section={TRACE}
        phase="parts"
        title={<>ชิ้นที่ 1: จาก Part 15 ทุกใบอยู่ใน result.messages</>}
        body={<><C>type</C> บอกว่าของใคร คำตอบคือใบสุดท้าย ที่ใหม่คือหนึ่งรอบมีสอง <C>tool_calls</C></>}
        visual={<Trace step="answer" highlight="all" />}
      />
      <Explain
        id="16-023"
        section={TRACE}
        phase="parts"
        title={<>ชิ้นที่ 2: ai ที่ขอ tool ไม่มีข้อความ</>}
        body={<>ใบนั้นยังไม่ใช่คำตอบ มีแต่ tool_calls จึงพิมพ์ออกมาเป็นบรรทัดว่าง ไม่ใช่บั๊ก</>}
        visual={<Trace step="answer" highlight="empty" />}
      />
      <Code
        id="16-024"
        section={TRACE}
        phase="parts"
        title={<>ชิ้นที่ 3: เช็กก่อนอ่าน tool_calls</>}
        body={<><C>AIMessage.isInstance(message)</C> ถามว่าใบนี้เป็น ai ไหม แล้วจึงอ่าน <C>tool_calls?.length</C> ไม่ใช่ทุกใบมี</>}
        snippet="lesson"
        lines={[[37, 45]]}
        highlight={[[38, 38]]}
      />
      <Example
        id="16-025"
        section={TRACE}
        phase="example"
        title={<>ร่องรอยของจริงทั้ง 5 ใบ</>}
        body={<>ลูปเดียวพิมพ์ทุกใบ: ประเภท แล้วข้อความ</>}
        snippet="trace"
        lines={[[37, 38], [48, 48]]}
        notice={<>ตัด final: กับบางส่วนของ JSON (…)</>}
      />
      <Explain
        id="16-026"
        section={TRACE}
        phase="watchout"
        title={<>ต่อไป: จุดที่อ่านร่องรอยพลาด</>}
        body={<>จุดเดียว: อ่าน tool_calls จากใบสุดท้าย — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="16-027"
        section={TRACE}
        phase="watchout"
        title={<>อ่าน tool_calls จากใบสุดท้าย: ว่าง</>}
        symptom={<>ได้ <C>[]</C> ว่างเปล่า</>}
        cause={<>ใบสุดท้ายคือคำตอบ ไม่ใช่ใบเบิก</>}
        fix={<>วนทุกใบใน <C>result.messages</C></>}
        visual={<Trace step="answer" highlight="last" />}
      />
      <Output
        id="16-028"
        section={TRACE}
        phase="watchout"
        title={<>ของจริง: ใบสุดท้ายไม่มี tool_calls</>}
        body={<>อ่าน <C>tool_calls</C> จากใบสุดท้าย ได้ <C>[]</C> ทั้งที่รอบนี้มีสองใบเบิก</>}
        snippet="readTrace"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="16-029"
        section="Closing"
        title={<>ใครเขียนอะไร</>}
        left={<><B>เราเขียน</B>: <C>model</C>, <C>tools</C>, <C>systemPrompt</C></>}
        right={<><B>โมเดลเลือก</B>: ใบเบิกกี่ใบ ใบไหน</>}
        takeaway={<>ป้ายชัด และชื่อไม่ซ้ำ โมเดลเลือกถูก</>}
      />
      <Summary
        id="16-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ tools หลายตัวใน agent ตัวเดียว</>,
          <>บอกได้ว่าครัวเลือกจาก <C>name</C>, <C>description</C>, <C>schema</C></>,
          <>อ่าน <C>result.messages</C> แล้วบอกว่า agent เรียก tool อะไรไปบ้าง</>,
        ]}
      />
      <Summary
        id="16-031"
        section="Closing"
        title={<>ต่อจากนี้</>}
        items={[
          <>รู้ว่าทำไม tool ไม่ถูกเรียก: ชื่อซ้ำ หรือบัตรดิบ</>,
          <>ใบสุดท้ายคือคำตอบ ไม่มี tool_calls</>,
          <>ต่อไป Part 17: ให้ agent ตอบเป็น object ตาม schema</>,
        ]}
      />
      <Sources
        id="16-032"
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
