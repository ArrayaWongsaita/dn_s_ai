import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Focus, Output, Sources, Summary, Topic } from '../components';
import { Call, Config, Lanes, Reply } from '../visuals/part-08';
import { listings, meta, outputs, topics } from './part-08.data';

const SETUP = 'ChatOpenAI: ตั้งค่าโมเดลครั้งเดียว';
const CALL = 'invoke: ส่งข้อความแล้วรอคำตอบ';
const REPLY = 'AIMessage: อ่านคำตอบที่ได้';

export default function Part08() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="8-001"
        section="Opening"
        title={<>เรียกโมเดลด้วย LangChain</>}
        body={<>จบ Part นี้คุณสร้าง <C>llm</C> ครั้งเดียว ส่งข้อความด้วย <C>invoke</C> แล้วอ่านคำตอบจาก <C>AIMessage</C> ได้</>}
      />
      <Explain
        id="8-002"
        section="Opening"
        title={<>ที่ผ่านมาเราเขียนชั้นนี้เอง</>}
        body={<>Part 1–7: ชั้นที่คุยกับ API เป็นโค้ดที่เราเขียนเอง — เติม baseURL, แนบ key, ส่ง body, แกะ JSON ทุกขั้นอยู่ในมือเรา</>}
        visual={<Lanes mode="ours" />}
      />
      <Explain
        id="8-003"
        section="Opening"
        title={<>LangChain คือชั้นเดียวกันที่เขียนไว้ให้แล้ว</>}
        body={<><C>llm</C> เก็บค่าตั้งของโมเดลไว้ใน object เดียว; ส่ง array ของ messages เข้าไป ได้ object คำตอบที่ชื่อ <C>AIMessage</C> กลับมา</>}
        visual={<Lanes mode="both" />}
      />

      {/* ---------------- Topic 1: ChatOpenAI ---------------- */}
      <Topic id="8-004" section={SETUP} topic="setup" title={<>{SETUP}</>} body={<>สร้างครั้งเดียว ใช้ได้ทุกไฟล์</>} visual={<Config />} />
      <Explain
        id="8-005"
        section={SETUP}
        phase="know"
        title={<>ChatOpenAI เก็บค่าตั้งของโมเดลไว้ข้างใน</>}
        body={<>คลาสจาก <C>@langchain/openai</C>; ข้างในเก็บ model, apiKey, baseURL, temperature แล้วยิง request เองเมื่อถูกเรียก</>}
        visual={<Config highlight="all" />}
      />
      <Code
        id="8-006"
        section={SETUP}
        phase="know"
        title={<>สร้าง llm ครั้งเดียวใน config</>}
        body={<><C>createLlm()</C> รวมค่าทั้งสี่; บรรทัดล่างสุดสร้าง <C>llm</C> ไว้ให้ทุก lesson import</>}
        snippet="config"
        lines={[[2, 2], [13, 20], [23, 23]]}
      />
      <Explain
        id="8-007"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 1: model เลือกเชฟ</>}
        body={<><C>env.LLM_MODEL</C> ถูกส่งไปกับทุก request; อยากเปลี่ยนโมเดลก็แก้ที่ <C>.env</C> ที่เดียว ไม่ต้องแตะ lesson</>}
        visual={<Config highlight="model" />}
      />
      <Explain
        id="8-008"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 2: apiKey คือบัตรสมาชิก</>}
        body={<><C>env.API_KEY</C> ถูกแนบเป็น header ให้เอง; ค่าจริงอยู่ใน <C>.env</C> เท่านั้น — ไม่พิมพ์ลงโค้ด ไม่พิมพ์ลงสไลด์</>}
        visual={<Config highlight="apiKey" />}
      />
      <Explain
        id="8-009"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 3: baseURL คือทางเข้า</>}
        body={<><C>configuration</C> คือช่องส่งตัวเลือกให้ OpenAI SDK ข้างใน; ค่าเริ่มต้นยิงไป api.openai.com — ที่นี่จึงต้องใส่ <C>env.BASE_URL</C></>}
        visual={<Config highlight="baseURL" />}
      />
      <Explain
        id="8-010"
        section={SETUP}
        phase="parts"
        title={<>ชิ้นที่ 4: temperature ความคงที่</>}
        body={<><C>0</C> = พยายามตอบเหมือนเดิมทุกครั้ง; <C>{'createLlm({ temperature: 1 })'}</C> สร้างตัวใหม่ที่ต่างแค่ค่านี้ (Part 9)</>}
        visual={<Config highlight="temperature" />}
      />

      {/* ---------------- Topic 2: messages + invoke ---------------- */}
      <Topic id="8-011" section={CALL} topic="call" title={<>{CALL}</>} body={<>ส่ง array ของ messages แล้วรอคำตอบครบทั้งก้อน</>} visual={<Call step="base" />} />
      <Explain
        id="8-012"
        section={CALL}
        phase="know"
        title={<>invoke คือการยื่นแล้วรอทั้งก้อน</>}
        body={<>เรียกครั้งเดียว: ส่ง messages ไป รอจนคำตอบครบ แล้วได้ <C>AIMessage</C> กลับมาหนึ่งก้อน — ไม่ใช่สตรีมแบบ Part 6</>}
        visual={<Call step="whole" />}
      />
      <Code
        id="8-013"
        section={CALL}
        phase="know"
        title={<>โปรแกรมเล็กสุด: หนึ่งข้อความ หนึ่ง invoke</>}
        body={<>สองบรรทัดแรกคือ import; อีกสามบรรทัดสร้างข้อความ ใส่ array แล้ว <C>await</C> ผล</>}
        snippet="lesson"
        lines={[[1, 2], [16, 18]]}
      />
      <Example
        id="8-014"
        section={CALL}
        phase="know"
        title={<>ผลจริง: คำตอบอยู่ใน content</>}
        body={<>รันแล้วได้ข้อความตอบกลับมาใน <C>content</C>; ข้างล่างคือสิ่งที่ <C>console.log</C> พิมพ์จริง</>}
        snippet="lessonCall"
        lines={[[16, 20]]}
      />
      <Explain
        id="8-015"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 1: HumanMessage คือข้อความจากคน</>}
        body={<><C>new HumanMessage("…")</C> ใช้แทน <C>{'{ role: "user", content: … }'}</C>; LangChain แปลงให้ตอนส่ง (role อื่นอยู่ใน Part 10)</>}
        visual={<Call step="message" />}
      />
      <Explain
        id="8-016"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 2: ส่งเป็น array ของ messages</>}
        body={<><C>invoke</C> รับ array; ลำดับใน array คือลำดับที่โมเดลอ่าน — บทนี้มีข้อความเดียว จึงเป็น array หนึ่งชิ้น</>}
        visual={<Call step="list" />}
      />
      <Explain
        id="8-017"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 3: invoke ใช้ค่าที่ llm ถืออยู่</>}
        body={<>เราไม่ต้องส่ง <C>{'{ model, messages }'}</C> ทั้งก้อนอีก; <C>llm</C> เติม model, key, baseURL ให้เอง</>}
        visual={<Call step="invoke" />}
      />
      <Explain
        id="8-018"
        section={CALL}
        phase="parts"
        title={<>ชิ้นที่ 4: await เปลี่ยน Promise เป็น AIMessage</>}
        body={<><C>invoke</C> คืน Promise; <C>await</C> รอจนเสร็จแล้วได้ <C>AIMessage</C> — ไม่ await ก็ได้ Promise ที่ยังไม่เสร็จ</>}
        visual={<Call step="await" />}
      />
      <Error
        id="8-019"
        section={CALL}
        phase="watchout"
        title={<>ส่ง body ทั้งก้อนเข้า invoke</>}
        symptom={<>TypeError: promptValue.toChatMessages is not a function</>}
        cause={<><C>invoke</C> รับ messages ไม่รับ <C>{'{ model, messages }'}</C></>}
        fix={<>ส่ง array ของ messages</>}
        visual={<Call step="body" />}
      />
      <Error
        id="8-020"
        section={CALL}
        phase="watchout"
        title={<>ลืม await แล้วได้ Promise</>}
        symptom={<><C>response</C> เป็น <C>Promise {'{ <pending> }'}</C>; <C>response.content</C> เป็น undefined</>}
        cause={<><C>invoke</C> คืน Promise ไม่ใช่ <C>AIMessage</C></>}
        fix={<><C>await llm.invoke(...)</C></>}
        visual={<Call step="promise" />}
      />
      <Output
        id="8-021"
        section={CALL}
        phase="watchout"
        title={<>ของจริง: ไม่ await ได้ Promise</>}
        body={<>พิมพ์ <C>response</C> ตรง ๆ เห็น <C>Promise {'{ <pending> }'}</C>; อ่าน <C>content</C> ได้ undefined</>}
        snippet="d"
      />

      {/* ---------------- Topic 3: AIMessage ---------------- */}
      <Topic id="8-022" section={REPLY} topic="reply" title={<>{REPLY}</>} body={<>ข้อความตอบ เลข token และ tool อยู่ในก้อนเดียว</>} visual={<Reply />} />
      <Explain
        id="8-023"
        section={REPLY}
        phase="know"
        title={<>AIMessage คือ object คำตอบ ไม่ใช่ JSON ดิบ</>}
        body={<>ได้ object ที่มี <C>content</C> กับข้อมูลประกอบ; ไม่มี <C>response.data.choices[0]</C> ให้ไล่แกะเหมือน Part 1</>}
        visual={<Reply highlight="all" />}
      />
      <Example
        id="8-024"
        section={REPLY}
        phase="know"
        title={<>อ่าน content กับ usage จากผลจริง</>}
        body={<>สองบรรทัด <C>console.log</C>: บรรทัดแรกอ่านข้อความตอบ บรรทัดที่สองอ่านเลข token ที่ใช้</>}
        snippet="lesson"
        lines={[[20, 21]]}
      />
      <Explain
        id="8-025"
        section={REPLY}
        phase="parts"
        title={<>ช่องที่ 1: content คือข้อความตอบ</>}
        body={<>บทนี้เป็น string อ่าน <C>response.content</C> ได้เลย; ถ้าโมเดลขอเรียก tool ช่องนี้มักว่าง (Part 12)</>}
        visual={<Reply highlight="content" />}
      />
      <Explain
        id="8-026"
        section={REPLY}
        phase="parts"
        title={<>ช่องที่ 2: usage_metadata คือเลข token</>}
        body={<><C>input_tokens</C> = ที่ส่งไป, <C>output_tokens</C> = ที่ได้กลับ, <C>total_tokens</C> = รวม — เอาไว้คิดค่าใช้จ่าย</>}
        visual={<Reply highlight="usage" />}
      />
      <Explain
        id="8-027"
        section={REPLY}
        phase="parts"
        title={<>ช่องที่ 3: tool_calls คือคำขอเรียก tool</>}
        body={<>บทนี้ยังไม่ประกาศ tool จึงว่าง <C>[]</C>; ประกาศแล้วจะได้ <C>name</C>, <C>args</C>, <C>id</C> (Part 12)</>}
        visual={<Reply highlight="tools" />}
      />
      <Error
        id="8-028"
        section={REPLY}
        phase="watchout"
        title={<>อ่านแบบ axios: response.data.choices</>}
        symptom={<>TypeError: Cannot read properties of undefined (reading &apos;choices&apos;)</>}
        cause={<><C>AIMessage</C> ไม่มี <C>data</C> หรือ <C>choices</C></>}
        fix={<>อ่าน <C>response.content</C></>}
        visual={<Reply wrong="axios" />}
      />
      <Output
        id="8-029"
        section={REPLY}
        phase="watchout"
        title={<>ของจริง: response.data เป็น undefined</>}
        body={<><C>constructor</C> บอกว่า object นี้คือ <C>AIMessage</C>; <C>response.data</C> เป็น undefined จึงพังที่ <C>.choices</C></>}
        snippet="a"
      />
      <Error
        id="8-030"
        section={REPLY}
        phase="watchout"
        title={<>ใช้ชื่อ token แบบเก่า</>}
        symptom={<><C>prompt_tokens</C> กับ <C>completion_tokens</C> เป็น undefined</>}
        cause={<><C>usage_metadata</C> ใช้ <C>input_tokens</C> / <C>output_tokens</C></>}
        fix={<>อ่าน <C>input_tokens</C> / <C>output_tokens</C></>}
        visual={<Reply wrong="oldKeys" />}
      />
      <Output
        id="8-031"
        section={REPLY}
        phase="watchout"
        title={<>ของจริง: ชื่อเก่าได้ undefined</>}
        body={<>สองชื่อเดิมไม่ถูกใช้แล้ว; ของจริงคือ <C>input_tokens: 40</C> และ <C>output_tokens: 50</C></>}
        snippet="c"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="8-032"
        section="Closing"
        title={<>llmClient ของเรากับ LangChain</>}
        left={<>ของเรา: คุมได้ทุกบรรทัด แต่ต้องดูแลเอง</>}
        right={<>LangChain: ต่อยอดได้อีกหลายอย่าง</>}
        takeaway={<>งานสั้นใช้ของเราได้; Part 9–14 ต่อยอดจาก LangChain</>}
      />
      <Focus
        id="8-033"
        section="Closing"
        title={<>LangChain ไม่ได้ทำให้โมเดลเก่งขึ้น</>}
        body={<>มันห่อ HTTP ให้เป็น object เท่านั้น; <C>llm</C> ไม่จำบทสนทนา — ต้องส่ง messages ไปทุกครั้ง (Part 10)</>}
      />
      <Summary
        id="8-034"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>llm</C> ครั้งเดียวจาก <C>createLlm()</C></>,
          <><C>await llm.invoke</C> ด้วย array</>,
          <>อ่าน <C>content</C> / <C>usage_metadata</C></>,
          <>ต่อไป Part 9: temperature</>,
        ]}
      />
      <Sources
        id="8-035"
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
