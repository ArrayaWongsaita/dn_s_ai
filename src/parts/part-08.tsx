import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ClientDesk } from '../visuals/part-02';
import { Pass, ReplyTray, Stack, Waiter } from '../visuals/part-08';
import { listings, meta, outputs, topics } from './part-08.data';

const MODEL = 'ChatOpenAI: โมเดลที่ตั้งค่าไว้';
const CALL = 'messages + invoke: ส่งใบสั่งแล้วรอ';
const REPLY = 'AIMessage: อ่านจานที่ได้';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part08() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="8-001"
        section="Opening"
        title={<>เรียกโมเดลด้วย LangChain</>}
        body={<>จบ Part นี้ คุณสร้าง llm จาก config, ส่ง HumanMessage ด้วย invoke และอ่าน AIMessage ได้</>}
      />
      <Explain
        id="8-002"
        section="Opening"
        title={<>ทางเดิม: เราประกอบใบสั่งเองทุกครั้ง</>}
        body={<>ที่ผ่านมา (Part 1–7) เราเรียก <C>llmClient</C> (axios) เอง: ใส่ model, messages, header แล้วแกะ <C>response.data.choices[0]</C></>}
        visual={<ClientDesk highlight="path" />}
      />
      <Explain
        id="8-003"
        section="Opening"
        title={<>LangChain: พนักงานที่รับใบสั่งแทนเรา</>}
        body={<>LangChain ห่อ HTTP, message และ response ให้เป็น object มาตรฐาน; เราเรียกวิธีเดียวและอ่าน object เดียว</>}
        visual={<Waiter step="layer" />}
      />

      {/* ---------------- Topic 1: ChatOpenAI ---------------- */}
      <Topic id="8-004" section={MODEL} topic="chatopenai" title={<>ChatOpenAI: โมเดลที่ตั้งค่าไว้</>} body={<>สร้างครั้งเดียว ใช้ซ้ำได้</>} visual={<Waiter step="model" />} />
      <Explain
        id="8-005"
        section={MODEL}
        phase="know"
        title={<>llm คือพนักงานที่รู้ที่อยู่และถือบัตร</>}
        body={<><B>ChatOpenAI</B> คือคลาสของ LangChain ที่เก็บ model, key, ที่อยู่ และ temperature ไว้ใน object เดียว; ไม่ต้องสร้าง request เอง</>}
        visual={<Waiter step="model" highlight="waiter" />}
      />
      <Code
        id="8-006"
        section={MODEL}
        phase="know"
        title={<>สร้าง llm ครั้งเดียวใน config</>}
        body={<><C>createLlm</C> ใน <C>langchain.config.ts</C> รวมค่าทั้งสี่; <C>llm</C> คือ object ที่สร้างเสร็จแล้ว พร้อมใช้ทั้งโปรเจกต์</>}
        snippet="config"
        lines={[[13, 20], [23, 23]]}
      />
      <Explain
        id="8-007"
        section={MODEL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นใน config</>}
        body={<>เลือกเชฟ, บัตร, ที่อยู่ร้าน และความคงที่ของคำตอบ</>}
        visual={<Stack steps={['1 model', '2 apiKey', '3 baseURL', '4 temperature']} />}
      />
      <Explain
        id="8-008"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 1: model เลือกเชฟ</>}
        body={<><C>model: env.LLM_MODEL</C> บอกว่าครัวจะใช้โมเดลไหน; ChatOpenAI ส่งชื่อนี้ไปกับ request</>}
        visual={<Waiter step="model" highlight="model" />}
      />
      <Explain
        id="8-009"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 2: apiKey คือบัตรสมาชิก</>}
        body={<><C>apiKey: env.API_KEY</C>; SDK แนบ Bearer ให้เอง; ห้ามพิมพ์ค่าจริงลงโค้ดหรือสไลด์</>}
        visual={<Waiter step="model" highlight="key" />}
      />
      <Explain
        id="8-010"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 3: baseURL คือที่อยู่ร้าน</>}
        body={<><C>configuration</C> คือช่องส่งตัวเลือกให้ OpenAI SDK; <C>baseURL</C> = <C>env.BASE_URL</C>; ประตูนี้ไม่ใช่ api.openai.com</>}
        visual={<Waiter step="model" highlight="url" />}
      />
      <Explain
        id="8-011"
        section={MODEL}
        phase="parts"
        title={<>ชิ้นที่ 4: temperature ความคงที่</>}
        body={<><C>temperature: 0</C> พยายามให้คำตอบคงที่ที่สุด; <C>{'createLlm({ temperature: 1 })'}</C> สร้าง object ใหม่สำหรับงานนั้น (Part 9)</>}
        visual={<Waiter step="model" highlight="temp" />}
      />

      {/* ---------------- Topic 2: messages + invoke ---------------- */}
      <Topic id="8-012" section={CALL} topic="invoke" title={<>messages + invoke</>} body={<>ส่งใบสั่งแล้วรอ</>} visual={<Pass step="call" />} />
      <Explain
        id="8-013"
        section={CALL}
        phase="know"
        title={<>invoke คือการยื่นใบสั่งแล้วรอจาน</>}
        body={<><C>invoke</C> ส่ง messages แล้วรอคำตอบครบก้อน (ไม่ใช่ stream); กลับมาเป็น <C>AIMessage</C> (object คำตอบ)</>}
        visual={<Pass step="call" />}
      />
      <Code
        id="8-014"
        section={CALL}
        phase="know"
        title={<>โปรแกรมเล็กสุด: หนึ่งข้อความ หนึ่ง invoke</>}
        body={<><C>new HumanMessage</C> หนึ่งใบ; ใส่ใน array; <C>await llm.invoke</C></>}
        snippet="lesson"
        lines={[[16, 18]]}
      />
      <Explain
        id="8-015"
        section={CALL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการเรียก</>}
        body={<>ข้อความ, array ที่ส่ง, invoke, และการรอผล</>}
        visual={<Stack steps={['1 HumanMessage', '2 messages[]', '3 invoke', '4 await']} />}
      />
      <Explain
        id="8-016"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 1: HumanMessage คือข้อความจากคน</>}
        body={<><C>new HumanMessage("...")</C> แทน <C>{'{ role: "user", content }'}</C>; LangChain แปลงเป็น role user ให้ตอนส่ง (role อื่น Part 10)</>}
        visual={<Pass step="human" />}
      />
      <Explain
        id="8-017"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 2: ส่งเป็น array ของ messages</>}
        body={<><C>invoke</C> รับ messages array; ใบแรกถึงใบสุดท้ายคือลำดับที่ครัวอ่าน; lesson นี้มีใบเดียว</>}
        visual={<Pass step="stack" />}
      />
      <Explain
        id="8-018"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 3: invoke ส่ง messages ตรง ๆ</>}
        body={<><C>llm</C> เก็บ model, key, baseURL ไว้แล้ว; เราไม่ต้องส่ง body <C>{'{ model, messages }'}</C> ทั้งก้อน แค่ส่ง array</>}
        visual={<Pass step="invoke" />}
      />
      <Explain
        id="8-019"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 4: await รอคำตอบ</>}
        body={<><C>invoke</C> คืน Promise; <C>await</C> รอจนได้ <C>AIMessage</C>; ถ้าไม่ await จะได้ Promise ไม่ใช่คำตอบ</>}
        visual={<Pass step="await" />}
      />
      <Example
        id="8-020"
        section={CALL}
        phase="example"
        title={<>เรียกจริงและอ่านผล</>}
        body={<>import สองบรรทัด, สร้างข้อความ, invoke, พิมพ์ content; usage อยู่ในสไลด์ 8-028</>}
        notice={<>ผลจริงแสดงเฉพาะ content; ตัด usage ไว้ที่ 8-028 (…)</>}
        snippet="lessonCall"
        lines={[[1, 2], [16, 21]]}
      />
      <Explain
        id="8-021"
        section={CALL}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาดตอนเรียก</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="8-022"
        section={CALL}
        phase="watchout"
        title={<>ส่ง body เข้า invoke</>}
        symptom={<><C>TypeError: promptValue.toChatMessages is not a function</C></>}
        cause={<>invoke รับ messages array ไม่ใช่ <C>{'{ model, messages }'}</C></>}
        fix={<>ส่ง array ของ messages</>}
        visual={<Pass step="body" />}
      />
      <Output
        id="8-023"
        section={CALL}
        phase="watchout"
        title={<>ของจริง: body ทำให้ invoke พัง</>}
        body={<>ส่ง object ที่มี model กับ messages เข้าไปตรง ๆ แล้วพังก่อนถึงครัว</>}
        snippet="b"
      />
      <Error
        id="8-024"
        section={CALL}
        phase="watchout"
        title={<>ลืม await</>}
        symptom={<><C>Promise {'{ <pending> }'}</C> และ content เป็น undefined</>}
        cause={<><C>invoke</C> คืน Promise</>}
        fix={<><C>await llm.invoke(...)</C></>}
        visual={<Pass step="promise" />}
      />
      <Output
        id="8-025"
        section={CALL}
        phase="watchout"
        title={<>ของจริง: ไม่ await ได้ Promise</>}
        body={<>พิมพ์ response ได้ Promise; <C>response.content</C> เป็น undefined</>}
        snippet="d"
      />

      {/* ---------------- Topic 3: AIMessage ---------------- */}
      <Topic id="8-026" section={REPLY} topic="aimessage" title={<>AIMessage: อ่านจานที่ได้</>} body={<>คำตอบ ค่า token และรายการ tool อยู่ในก้อนเดียว</>} visual={<ReplyTray step="reply" />} />
      <Explain
        id="8-027"
        section={REPLY}
        phase="know"
        title={<>AIMessage คือจานมาตรฐาน ไม่ใช่ JSON ดิบ</>}
        body={<>ได้ object ที่มี <C>content</C> กับข้อมูลประกอบ; ไม่มี <C>response.data.choices</C> ให้แกะ</>}
        visual={<ReplyTray step="reply" />}
      />
      <Example
        id="8-028"
        section={REPLY}
        phase="know"
        title={<>อ่าน content กับ usage จากผลจริง</>}
        body={<>สองบรรทัด <C>console.log</C> อ่าน content กับใบเสร็จ token (<C>usage_metadata</C>)</>}
        notice={<>ตัดรายละเอียด token (…)</>}
        snippet="lesson"
        lines={[[20, 21]]}
      />
      <Explain
        id="8-029"
        section={REPLY}
        phase="parts"
        title={<>ต่อไป: 3 ช่องของ AIMessage</>}
        body={<>content, usage_metadata, tool_calls</>}
        visual={<Stack steps={['1 content', '2 usage_metadata', '3 tool_calls']} />}
      />
      <Explain
        id="8-030"
        section={REPLY}
        phase="parts"
        title={<>ช่องที่ 1: content</>}
        body={<>ข้อความตอบ; ในบทนี้เป็น string; อ่าน <C>response.content</C> ได้เลย</>}
        visual={<ReplyTray step="content" />}
      />
      <Explain
        id="8-031"
        section={REPLY}
        phase="parts"
        title={<>ช่องที่ 2: usage_metadata</>}
        body={<>ใบเสร็จ token มาตรฐาน: <C>input_tokens</C>, <C>output_tokens</C>, <C>total_tokens</C></>}
        visual={<ReplyTray step="usage" />}
      />
      <Explain
        id="8-032"
        section={REPLY}
        phase="parts"
        title={<>ช่องที่ 3: tool_calls</>}
        body={<><C>tool_calls</C> มี <C>name</C>, <C>args</C> (object), <C>id</C>; ว่าง <C>[]</C> เมื่อไม่ได้ประกาศ tool (Part 12)</>}
        visual={<ReplyTray step="tools" />}
      />
      <Explain
        id="8-033"
        section={REPLY}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาดตอนอ่าน</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="8-034"
        section={REPLY}
        phase="watchout"
        title={<>อ่านแบบ axios: response.data.choices</>}
        symptom={<><C>TypeError ... reading 'choices'</C></>}
        cause={<>AIMessage ไม่มี <C>data</C> หรือ <C>choices</C></>}
        fix={<>อ่าน <C>response.content</C></>}
        visual={<ReplyTray step="axios" />}
      />
      <Output
        id="8-035"
        section={REPLY}
        phase="watchout"
        title={<>ของจริง: response.data เป็น undefined</>}
        body={<>constructor <C>AIMessage</C>; data undefined; พังที่ choices</>}
        snippet="a"
      />
      <Error
        id="8-036"
        section={REPLY}
        phase="watchout"
        title={<>ใช้ชื่อ token แบบเก่า</>}
        symptom={<><C>prompt_tokens</C> / <C>completion_tokens</C> เป็น undefined</>}
        cause={<><C>usage_metadata</C> ใช้ input_tokens / output_tokens</>}
        fix={<>อ่าน <C>input_tokens</C> / <C>output_tokens</C></>}
        visual={<ReplyTray step="usageKeys" />}
      />
      <Output
        id="8-037"
        section={REPLY}
        phase="watchout"
        title={<>ของจริง: ชื่อเก่าได้ undefined</>}
        body={<>prompt_tokens undefined; input_tokens 40; output_tokens 50</>}
        snippet="c"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="8-038"
        section="Closing"
        title={<>llmClient หรือ LangChain</>}
        left={<><B>llmClient</B>: ยังต้องประกอบ body</>}
        right={<><B>LangChain</B>: invoke ครั้งเดียว</>}
        takeaway={<>LangChain สะดวกกว่า; llmClient คุม HTTP เองได้เมื่อจำเป็น</>}
        visual={<Waiter step="both" />}
      />
      <Explain
        id="8-039"
        section="Closing"
        title={<>เปรียบเทียบใช้ได้ถึงไหน</>}
        body={<>พนักงานจริงจำลูกค้าได้ แต่ llm ไม่จำ; พนักงานไม่ใช่คนทำอาหาร LangChain ไม่ได้ทำให้โมเดลเก่งขึ้น</>}
        visual={<Waiter step="limit" />}
      />
      <Summary
        id="8-040"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สร้าง llm จาก <C>createLlm</C></>,
          <>ส่ง <C>HumanMessage</C> ด้วย <C>invoke</C></>,
          <>อ่าน <C>content</C>, <C>usage_metadata</C>, <C>tool_calls</C></>,
          <>ต่อไป Part 9: ปรับ temperature</>,
        ]}
      />
      <Sources
        id="8-041"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models — invoke, model, apiKey, temperature (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain docs: Messages — HumanMessage, AIMessage, usage_metadata, tool_calls (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/openai">LangChain docs: ChatOpenAI integration — configuration.baseURL (docs.langchain.com)</A>,
          <A href="https://js.langchain.com/docs/how_to/chat_token_usage_tracking/">LangChain docs: How to track token usage — usage_metadata (js.langchain.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: Chat Completions and authentication (github.com/openai/openai-openapi)</A>,
        ]}
      />
    </Deck>
  );
}
