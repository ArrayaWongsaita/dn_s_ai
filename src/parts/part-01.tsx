import { A, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { EnvFile, Forget, Kitchen, Pending, RequestSlip, ResponseStack } from '../visuals/part-01';
import { listings, meta, outputs, topics } from './part-01.data';

const ENV = 'เตรียมค่า: .env';
const REQ = 'request: ส่งใบสั่ง';
const RES = 'response: แกะจาน';

export default function Part01() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="1-001"
        section="Opening"
        title={<>เรียก LLM ครั้งแรกด้วย axios</>}
        body={<>จบ Part นี้ คุณส่งคำถามจากโค้ด TypeScript ไปหา LLM แล้วอ่านคำตอบออกมาได้เอง</>}
      />
      <Explain
        id="1-002"
        section="Opening"
        title={<>ที่ผ่านมา หน้าเว็บทำงานแทนเรา</>}
        body={<>คุณพิมพ์คำถามในกล่องแชท หน้าเว็บส่ง request ไปให้ LLM แล้วเอาคำตอบมาแสดง</>}
        visual={<Kitchen mode="web" />}
      />
      <Explain
        id="1-003"
        section="Opening"
        title={<>API คือเคาน์เตอร์ตัวเดียวกับที่หน้าเว็บใช้</>}
        body={<>โค้ดเรียก API ได้เหมือนกัน ต่างแค่เราเป็นคนเขียน request เอง ไม่มีหน้าเว็บทำให้</>}
        visual={<Kitchen mode="api" />}
      />
      <Explain
        id="1-004"
        section="Opening"
        title={<>ก่อนสั่ง ต้องรู้ 3 อย่าง</>}
        body={<>ที่อยู่ร้าน บัตรสมาชิก และชื่อเชฟ ทั้งสามอย่างจะเก็บไว้ในไฟล์เดียว</>}
        visual={<Kitchen mode="questions" />}
      />

      {/* ---------------- Topic 1: .env ---------------- */}
      <Topic id="1-005" section={ENV} topic="env" title={<>เตรียมค่า: .env</>} body={<>ที่เก็บ 3 ค่าที่ต้องใช้ก่อนสั่ง</>} visual={<EnvFile step="file" />} />
      <Explain
        id="1-006"
        section={ENV}
        phase="know"
        title={<>เก็บค่าลับใน .env ไม่ใช่ในโค้ด</>}
        body={<>ไฟล์ .env อยู่ข้างเครื่อง โค้ดอ่านค่าจากไฟล์นี้ตอนรัน จึงไม่มี key ฝังอยู่ในโค้ด</>}
        visual={<EnvFile step="read" />}
      />
      <Explain
        id="1-007"
        section={ENV}
        phase="parts"
        title={<>3 ค่าใน .env ของ lesson นี้</>}
        body={<>หนึ่งบรรทัดต่อหนึ่งค่า เขียนเป็น ชื่อ=ค่า ตามเลขในภาพ</>}
        visual={<EnvFile step="values" numbers />}
      />
      <Explain
        id="1-008"
        section={ENV}
        phase="parts"
        title={<>BASE_URL = ที่อยู่ร้าน</>}
        body={<>ที่อยู่ของผู้ให้บริการ เช่น https://…/v1 แล้วต่อท้ายด้วย /chat/completions ตอนส่ง request</>}
        visual={<EnvFile step="values" highlight="BASE_URL" />}
      />
      <Explain
        id="1-009"
        section={ENV}
        phase="parts"
        title={<>API_KEY = บัตรสมาชิก</>}
        body={<>รหัสที่บอกผู้ให้บริการว่าเราเป็นใคร ใครได้ไปก็ใช้โควตาเราได้ จึงต้องเก็บเป็นความลับ</>}
        visual={<EnvFile step="values" highlight="API_KEY" />}
      />
      <Explain
        id="1-010"
        section={ENV}
        phase="parts"
        title={<>LLM_MODEL = ชื่อเชฟ</>}
        body={<>ชื่อโมเดลที่จะตอบ ร้านเดียวมีหลายโมเดล ชื่อต้องตรงกับที่ร้านมี</>}
        visual={<EnvFile step="values" highlight="LLM_MODEL" />}
      />
      <Explain
        id="1-011"
        section={ENV}
        phase="parts"
        title={<>env.config อ่าน .env ให้เป็น object</>}
        body={<>dotenv โหลดไฟล์ แล้วตรวจว่ามีครบทั้งสามค่า โค้ดจึงเขียน env.API_KEY ได้เลย</>}
        visual={<EnvFile step="config" />}
      />
      <Example
        id="1-012"
        section={ENV}
        phase="example"
        title={<>เช็คความพร้อมด้วย pnpm run 00</>}
        body={<>รันครั้งเดียวก่อนเริ่ม ทุกบรรทัดควรเป็น ✅</>}
        notice={<>ตัดรายการที่เหลือออก (…) ของจริงเช็ค 6 ค่าและ 15 package</>}
        snippet="setup"
      />
      <Error
        id="1-013"
        section={ENV}
        phase="watchout"
        title={<>ลืมใส่ค่าใน .env</>}
        symptom={<>โปรแกรมหยุดทันที ยังไม่ทันส่ง request</>}
        cause={<>env.config หา API_KEY ไม่เจอ</>}
        fix={<>cp .env.example .env แล้วใส่ค่าให้ครบ</>}
        visual={<EnvFile step="config" missing />}
      />
      <Output
        id="1-014"
        section={ENV}
        phase="watchout"
        title={<>ข้อความจริงเมื่อขาด API_KEY</>}
        body={<>ตัวตรวจบอกชื่อค่าที่ขาดมาให้เลย</>}
        snippet="missingKey"
      />
      <Error
        id="1-015"
        section={ENV}
        phase="watchout"
        title={<>อย่า commit .env ขึ้น git</>}
        symptom={<>key ไปโผล่บน GitHub</>}
        cause={<>เพิ่มไฟล์ .env เข้า git</>}
        fix={<><C>.gitignore</C> กันไว้แล้วใน repo ถ้าหลุดไปแล้ว ให้ยกเลิก key แล้วออกใหม่</>}
        visual={<EnvFile step="git" />}
      />

      {/* ---------------- Topic 2: request ---------------- */}
      <Topic id="1-016" section={REQ} topic="request" title={<>request: ส่งใบสั่ง</>} body={<>หนึ่ง request = ใบสั่งหนึ่งใบ</>} visual={<Kitchen mode="code" />} />
      <Explain
        id="1-017"
        section={REQ}
        phase="know"
        title={<>request คือข้อความที่โค้ดส่งไปขอคำตอบ</>}
        body={<>เราประกอบใบสั่งเอง แล้วส่งไปที่ร้าน ครัวทำเสร็จก็ส่งจานกลับมา</>}
        visual={<Kitchen mode="code" highlight="request" />}
      />
      <Output
        id="1-018"
        section={REQ}
        phase="know"
        title={<>ผลที่ได้จาก pnpm run 01</>}
        body={<>ถามว่าท้องฟ้าทำไมสีฟ้า โมเดลตอบภาษาไทยกลับมา</>}
        notice={<>คำตอบจริงยาวหลายย่อหน้า ตัดไว้ที่ …</>}
        snippet="run"
      />
      <Explain
        id="1-019"
        section={REQ}
        phase="parts"
        title={<>5 ชิ้นของ request</>}
        body={<>url, model, messages, Authorization และ await ตามเลขในภาพ</>}
        visual={<RequestSlip numbers />}
      />
      <Explain
        id="1-020"
        section={REQ}
        phase="parts"
        title={<>ชิ้นที่ 1: url = ที่อยู่ของเคาน์เตอร์</>}
        body={<>เอา BASE_URL ต่อด้วย /chat/completions เป็นที่อยู่ที่รับคำขอแชท</>}
        visual={<RequestSlip highlight="url" />}
      />
      <Explain
        id="1-021"
        section={REQ}
        phase="parts"
        title={<>ชิ้นที่ 2: model = เลือกเชฟ</>}
        body={<>ค่ามาจาก env.LLM_MODEL บอกว่าจะให้โมเดลไหนตอบ</>}
        visual={<RequestSlip highlight="model" />}
      />
      <Explain
        id="1-022"
        section={REQ}
        phase="parts"
        title={<>ชิ้นที่ 3: messages = รายการข้อความ</>}
        body={<>เป็น array ของ {'{ role, content }'} ตอนนี้มีชิ้นเดียว role: "user" แปลว่าเราถาม</>}
        visual={<RequestSlip highlight="messages" />}
      />
      <Explain
        id="1-023"
        section={REQ}
        phase="parts"
        title={<>ชิ้นที่ 4: Authorization = แนบบัตร</>}
        body={<>header คือป้ายที่แนบไปกับ request เขียน Bearer เว้นวรรค ตามด้วย API_KEY</>}
        visual={<RequestSlip highlight="card" />}
      />
      <Explain
        id="1-024"
        section={REQ}
        phase="parts"
        title={<>ชิ้นที่ 5: await = รอจาน</>}
        body={<>axios.post คืน Promise เหมือนบัตรคิว ต้อง await จึงได้ response จริง</>}
        visual={<Pending />}
      />
      <Code
        id="1-025"
        section={REQ}
        phase="example"
        title={<>รวมทุกชิ้นในใบสั่งจริง</>}
        body={<>ไฟล์ 01-axios-call.ts เรียก axios.post ครั้งเดียว</>}
        snippet="call"
        lines={[[7, 7], [9, 20]]}
      />
      <Error
        id="1-026"
        section={REQ}
        phase="watchout"
        title={<>ลืมแนบบัตร: 401</>}
        symptom={<>Request failed with status code 401</>}
        cause={<>ไม่มี header Authorization</>}
        fix={<>ใส่ Authorization: Bearer {'${env.API_KEY}'}</>}
        visual={<RequestSlip highlight="card" wrong />}
      />
      <Error
        id="1-027"
        section={REQ}
        phase="watchout"
        title={<>ชื่อโมเดลผิด: 400</>}
        symptom={<>Request failed with status code 400</>}
        cause={<>ร้านไม่รู้จัก model ชื่อนี้</>}
        fix={<>ใช้ env.LLM_MODEL ที่ตรงกับชื่อที่ร้านมี</>}
        visual={<RequestSlip highlight="model" wrong />}
      />
      <Error
        id="1-028"
        section={REQ}
        phase="watchout"
        title={<>ลืม await: ได้บัตรคิว ไม่ได้จาน</>}
        symptom={<>console.log พิมพ์ Promise {'{ <pending> }'}</>}
        cause={<>ไม่ได้รอให้ครัวทำเสร็จ</>}
        fix={<>ใส่ await หน้า axios.post</>}
        visual={<Pending wrong />}
      />

      {/* ---------------- Topic 3: response ---------------- */}
      <Topic id="1-029" section={RES} topic="response" title={<>response: แกะจาน</>} body={<>คำตอบอยู่ในกล่องซ้อนกล่อง</>} visual={<ResponseStack />} />
      <Explain
        id="1-030"
        section={RES}
        phase="know"
        title={<>response คือกล่องที่ axios คืนมา</>}
        body={<>ข้างในมีข้อมูลที่ server ส่งมา ซ้อนกันหลายชั้น ข้อความที่เราต้องการอยู่ชั้นในสุด</>}
        visual={<ResponseStack highlight="content" />}
      />
      <Output
        id="1-031"
        section={RES}
        phase="know"
        title={<>หน้าตาจริงของ response.data</>}
        body={<>นี่คือ object ที่ server ส่งมา หา content ให้เจอ</>}
        notice={<>ตัดบาง field ที่ gateway เติมมาออก (…)</>}
        snippet="responseData"
      />
      <Explain
        id="1-032"
        section={RES}
        phase="parts"
        title={<>เปิดทีละชั้น: 3 ชั้น</>}
        body={<>data, choices[0] และ message.content ตามเลขในภาพ</>}
        visual={<ResponseStack numbers />}
      />
      <Explain
        id="1-033"
        section={RES}
        phase="parts"
        title={<>ชั้นที่ 1: response.data</>}
        body={<>axios ห่อของที่ server ส่งมาไว้ใน data ข้าง ๆ มี status และ headers</>}
        visual={<ResponseStack highlight="data" />}
      />
      <Explain
        id="1-034"
        section={RES}
        phase="parts"
        title={<>ชั้นที่ 2: choices[0]</>}
        body={<>choices เป็น array เพราะขอหลายคำตอบได้ ปกติมีตัวเดียว จึงหยิบตัวแรกด้วย [0]</>}
        visual={<ResponseStack highlight="choices" />}
      />
      <Explain
        id="1-035"
        section={RES}
        phase="parts"
        title={<>ชั้นที่ 3: message.content</>}
        body={<>message คือข้อความที่ AI ตอบ ส่วน content คือตัวหนังสือที่เราจะพิมพ์</>}
        visual={<ResponseStack highlight="content" />}
      />
      <Example
        id="1-036"
        section={RES}
        phase="example"
        title={<>เปิดสามชั้นในบรรทัดเดียว</>}
        body={<>บรรทัดสุดท้ายของไฟล์พิมพ์ข้อความคำตอบออกมา</>}
        notice={<>คำตอบจริงยาวกว่านี้ ตัดไว้ที่ …</>}
        snippet="call"
        lines={[[22, 22]]}
      />
      <Error
        id="1-037"
        section={RES}
        phase="watchout"
        title={<>ลืม [0] แล้วอ่าน content</>}
        symptom={<>TypeError: Cannot read properties of undefined (reading 'content')</>}
        cause={<>choices เป็น array ไม่มี .message</>}
        fix={<>เขียน choices[0].message</>}
        visual={<ResponseStack wrong />}
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="1-038"
        section="Closing"
        title={<>API ไม่จำบทสนทนา</>}
        body={<>ทุก request เริ่มใหม่หมด ถ้าอยากคุยต่อ ต้องส่งบทสนทนาเก่าไปด้วย Part 2 จะสอนวิธีนี้</>}
        visual={<Forget />}
      />
      <Summary
        id="1-039"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เก็บ 3 ค่าใน <C>.env</C></>,
          <>ส่ง <C>axios.post</C> พร้อม url, body และ headers</>,
          <><C>await</C> แล้วอ่าน <C>choices[0].message.content</C></>,
          <>ฝึกที่ <C>01-axios-call.ts</C></>,
        ]}
      />
      <Sources
        id="1-040"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/axios/axios#axiosposturl-data-config">axios README: axios.post, Response schema, Handling Errors (github.com/axios/axios)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization">Authorization header (MDN Web Docs)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: /chat/completions และ CreateChatCompletionResponse (github.com/openai/openai-openapi)</A>,
          <A href="https://github.com/motdotla/dotenv">dotenv README (github.com/motdotla/dotenv)</A>,
        ]}
      />
    </Deck>
  );
}
