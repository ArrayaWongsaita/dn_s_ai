import { A, Anatomy, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { EnvNote, Restaurant, Unwrap } from '../visuals/part-01';
import { listings, meta, outputs, topics } from './part-01.data';

const ENV = 'เตรียมเครื่อง: .env';
const REQ = 'ส่งใบสั่ง: request';
const RES = 'แกะจาน: response';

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
        title={<>ที่ผ่านมา คุณถาม AI ผ่านหน้าเว็บ</>}
        body={<>พิมพ์ในกล่องแชท กดส่ง รอสักพักคำตอบก็มา หน้าเว็บทำงานเบื้องหลังแทนเราหมด</>}
        visual={<Restaurant step="web" />}
      />
      <Explain
        id="1-003"
        section="Opening"
        title={<>วันนี้ให้โค้ดสั่งแทนเรา เหมือนสั่งอาหาร</>}
        body={<>โค้ดเราคือลูกค้า LLM คือครัว จะสั่งได้ต้องรู้ 3 อย่าง: <B>ร้านอยู่ไหน</B> มี<B>บัตรสมาชิก</B> และจะให้<B>เชฟคนไหน</B>ทำ</>}
        visual={<Restaurant step="scene" />}
      />

      {/* ---------------- Topic 1: .env ---------------- */}
      <Topic id="1-004" section={ENV} topic="env" title={<>เตรียมเครื่อง: .env</>} body={<>ที่เก็บของ 3 อย่างก่อนสั่ง</>} visual={<EnvNote step="keys" />} />
      <Explain
        id="1-005"
        section={ENV}
        phase="know"
        title={<>.env คือโน้ตข้างเครื่อง ไม่ใช่โค้ด</>}
        body={<>ไฟล์ <C>.env</C> เก็บค่าที่โค้ดต้องใช้ บรรทัดละ <C>ชื่อ=ค่า</C> โค้ดอ่านค่าจากไฟล์นี้ เราจึงไม่ต้องเขียน key ลงในโค้ดตรง ๆ</>}
        visual={<EnvNote step="read" highlight="API_KEY" />}
      />
      <Explain
        id="1-006"
        section={ENV}
        phase="parts"
        title={<>ต่อไป: 3 ค่าที่ lesson นี้ใช้</>}
        body={<>3 สไลด์ถัดไปพูดทีละบรรทัด ตามเลข 1 2 3</>}
        visual={<EnvNote step="keys" numbers />}
      />
      <Explain
        id="1-007"
        section={ENV}
        phase="parts"
        title={<>API_KEY = บัตรสมาชิก</>}
        body={<>รหัสที่บอกผู้ให้บริการว่าเราเป็นใคร ใครได้ไปก็ใช้โควตาของเราได้ จึงต้องเก็บเป็นความลับ</>}
        visual={<EnvNote step="keys" highlight="API_KEY" />}
      />
      <Explain
        id="1-008"
        section={ENV}
        phase="parts"
        title={<>BASE_URL = ที่อยู่ร้าน</>}
        body={<>ที่อยู่ของผู้ให้บริการ เช่น <C>https://…/v1</C> ร้านที่เป็น OpenAI-compatible คือร้านที่รับใบสั่งหน้าตาเดียวกับ OpenAI</>}
        visual={<EnvNote step="keys" highlight="BASE_URL" />}
      />
      <Explain
        id="1-009"
        section={ENV}
        phase="parts"
        title={<>LLM_MODEL = เลือกเชฟ</>}
        body={<>ชื่อโมเดลที่จะตอบ ร้านเดียวมีหลายเชฟ ชื่อต้องสะกดตรงกับที่ร้านมี</>}
        visual={<EnvNote step="keys" highlight="LLM_MODEL" />}
      />
      <Explain
        id="1-010"
        section={ENV}
        phase="parts"
        title={<>โค้ดอ่าน .env ผ่านตัวแปร env</>}
        body={<><C>env.config.ts</C> โหลด .env ตรวจว่ามีครบ แล้วส่งออกเป็น <C>env</C> เราจึงเขียน <C>env.API_KEY</C> ได้เลย</>}
        visual={<EnvNote step="config" />}
      />
      <Example
        id="1-011"
        section={ENV}
        phase="example"
        title={<>เช็คความพร้อมด้วย pnpm run 00</>}
        body={<>รันครั้งเดียวก่อนเริ่ม ทุกบรรทัดควรเป็น ✅</>}
        notice={<>ตัดรายการที่เหลือออก (…) ของจริงเช็ค 6 ค่าและ 15 package</>}
        snippet="setup"
      />
      <Explain
        id="1-012"
        section={ENV}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>สไลด์ระวังอ่านแบบนี้: เห็นอาการอะไร เกิดจากอะไร แก้ยังไง หัวข้อนี้มี 2 เรื่อง</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />
      <Error
        id="1-013"
        section={ENV}
        phase="watchout"
        title={<>ลืมใส่ค่าใน .env</>}
        symptom={<>โปรแกรมหยุดทันที ยังไม่ทันยิง request</>}
        cause={<><C>env.config</C> หา <C>API_KEY</C> ไม่เจอ</>}
        fix={<><C>cp .env.example .env</C> แล้วใส่ค่าให้ครบ</>}
        visual={<EnvNote step="config" missing />}
      />
      <Output
        id="1-014"
        section={ENV}
        phase="watchout"
        title={<>ข้อความที่จะเห็นเมื่อขาด API_KEY</>}
        body={<>zod บอกชื่อค่าที่ขาดมาให้เลย ดูบรรทัด <C>→ at</C></>}
        snippet="missingKey"
      />
      <Error
        id="1-015"
        section={ENV}
        phase="watchout"
        title={<>อย่า commit .env ขึ้น git</>}
        symptom={<>key ไปโผล่บน GitHub</>}
        cause={<>เพิ่มไฟล์ .env เข้า git</>}
        fix={<>ให้ <C>.gitignore</C> กันไว้ (repo มีให้แล้ว) ถ้าหลุดไปแล้ว ให้ยกเลิก key แล้วออกใหม่</>}
        visual={<EnvNote step="git" />}
      />

      {/* ---------------- Topic 2: request ---------------- */}
      <Topic id="1-016" section={REQ} topic="request" title={<>ส่งใบสั่ง: request</>} body={<>ประกอบคำขอหนึ่งครั้งทีละชิ้น</>} visual={<Restaurant step="full" />} />
      <Explain
        id="1-017"
        section={REQ}
        phase="know"
        title={<>request หนึ่งครั้ง = ใบสั่งหนึ่งใบ</>}
        body={<>เขียนใบสั่ง แนบบัตร ส่งไปที่ร้าน แล้วรอ ครัวทำเสร็จก็ส่งจานกลับ ทั้งหมดนี้คือ <B>HTTP POST หนึ่งครั้ง</B></>}
        visual={<Restaurant step="full" highlight="slip" />}
      />
      <Output
        id="1-018"
        section={REQ}
        phase="know"
        title={<>ลองดูของจริงก่อน: pnpm run 01</>}
        body={<>ถาม "ทำไมท้องฟ้าถึงสีฟ้า" แล้วโมเดลตอบภาษาไทยกลับมา ต่อไปจะดูว่าโค้ดทำได้ยังไง</>}
        notice={<>คำตอบจริงยาวหลายย่อหน้า ตัดไว้ที่ …</>}
        snippet="run"
      />
      <Explain
        id="1-019"
        section={REQ}
        phase="parts"
        title={<>ต่อไป: แยกใบสั่งทีละชิ้น</>}
        body={<>6 สไลด์ถัดไป: ช่องของ <C>axios.post</C> แล้วชิ้นที่ 1–5 ตามเลขในภาพ</>}
        visual={<Restaurant step="full" numbers />}
      />
      <Anatomy
        id="1-020"
        section={REQ}
        phase="parts"
        title={<>axios.post รับ 3 ช่อง</>}
        pieces={[
          { text: 'axios.post(' },
          { text: 'url', n: 1 },
          { text: ', ' },
          { text: 'body', n: 2 },
          { text: ', ' },
          { text: '{ headers }', n: 3 },
          { text: ')' },
        ]}
        items={[<>ส่งไปที่ไหน (ที่อยู่ร้าน)</>, <>ใบสั่ง: model และ messages</>, <>ของที่แนบไป เช่นบัตร</>]}
      />
      <Explain
        id="1-021"
        section={REQ}
        phase="parts"
        title={<>ช่องที่ 1: ส่งไปที่ไหน</>}
        body={<>เอา <C>BASE_URL</C> ต่อด้วย <C>/chat/completions</C> ได้ที่อยู่ของเคาน์เตอร์สั่งแชท</>}
        visual={<Restaurant step="full" highlight="url" />}
      />
      <Explain
        id="1-022"
        section={REQ}
        phase="parts"
        title={<>ในใบสั่ง: model</>}
        body={<>บอกว่าจะให้โมเดลไหนตอบ ค่ามาจาก <C>env.LLM_MODEL</C></>}
        visual={<Restaurant step="full" highlight="model" />}
      />
      <Explain
        id="1-023"
        section={REQ}
        phase="parts"
        title={<>ในใบสั่ง: messages</>}
        body={<>เป็น array ของ <C>{'{ role, content }'}</C> ไม่ใช่ข้อความเดียว ตอนนี้มีอันเดียว <C>role: "user"</C> แปลว่าเราเป็นคนพูด</>}
        visual={<Restaurant step="full" highlight="messages" />}
      />
      <Explain
        id="1-024"
        section={REQ}
        phase="parts"
        title={<>แนบบัตร: Authorization header</>}
        body={<>header คือป้ายที่แนบไปกับ request เขียน <C>Bearer</C> เว้นวรรค ตามด้วย API_KEY แปลว่า "ผู้ถือบัตรนี้"</>}
        visual={<Restaurant step="full" highlight="card" />}
      />
      <Explain
        id="1-025"
        section={REQ}
        phase="parts"
        title={<>รอจานด้วย await</>}
        body={<><C>axios.post</C> คืน Promise เหมือนบัตรคิว ต้อง <C>await</C> จึงได้ response จริง ครัวใช้เวลาหลายวินาที</>}
        visual={<Restaurant step="full" highlight="wait" />}
      />
      <Code
        id="1-026"
        section={REQ}
        phase="example"
        title={<>ใบสั่งทั้งใบในโค้ดจริง</>}
        body={<>ทุกชิ้นรวมกันเป็นคำสั่งเดียวใน <C>01-axios-call.ts</C></>}
        snippet="call"
        lines={[[9, 20]]}
      />
      <Error
        id="1-027"
        section={REQ}
        phase="watchout"
        title={<>ลืมแนบบัตร: 401</>}
        symptom={<><C>Request failed with status code 401</C></>}
        cause={<>ไม่มี header <C>Authorization</C></>}
        fix={<>ใส่ <C>Bearer</C> ตามด้วย <C>env.API_KEY</C></>}
        visual={<Restaurant step="full" highlight="card" wrong />}
      />
      <Error
        id="1-028"
        section={REQ}
        phase="watchout"
        title={<>สะกดชื่อเชฟผิด: 400</>}
        symptom={<><C>Request failed with status code 400</C></>}
        cause={<>ร้านไม่รู้จักโมเดลชื่อนี้</>}
        fix={<>ใช้ <C>env.LLM_MODEL</C> ที่ตรงกับชื่อที่ร้านมี</>}
        visual={<Restaurant step="full" highlight="model" wrong />}
      />
      <Error
        id="1-029"
        section={REQ}
        phase="watchout"
        title={<>ลืม await: ได้บัตรคิว ไม่ได้จาน</>}
        symptom={<><C>console.log</C> พิมพ์ <C>{'Promise { <pending> }'}</C></>}
        cause={<>ไม่ได้รอให้ครัวทำเสร็จ</>}
        fix={<>ใส่ <C>await</C> หน้า <C>axios.post</C></>}
        visual={<Restaurant step="full" highlight="wait" wrong />}
      />

      {/* ---------------- Topic 3: response ---------------- */}
      <Topic id="1-030" section={RES} topic="response" title={<>แกะจาน: response</>} body={<>คำตอบอยู่ในกล่องซ้อนกล่อง</>} visual={<Unwrap />} />
      <Explain
        id="1-031"
        section={RES}
        phase="know"
        title={<>คำตอบซ่อนอยู่ชั้นในสุด</>}
        body={<>ของที่ได้กลับมาเป็นกล่องซ้อนกัน (จานจริงไม่ซ้อนแบบนี้) ข้อความที่เราอยากอ่านอยู่ชั้นในสุด เราจะเปิดทีละชั้น</>}
        visual={<Unwrap path />}
      />
      <Output
        id="1-032"
        section={RES}
        phase="know"
        title={<>หน้าตาจริงของ response.data</>}
        body={<>นี่คือสิ่งที่ server ส่งมาจริง หา <C>content</C> ให้เจอ</>}
        notice={<>ตัดบาง field ที่ gateway เติมมาออก (…)</>}
        snippet="responseData"
      />
      <Explain
        id="1-033"
        section={RES}
        phase="parts"
        title={<>ต่อไป: เปิดทีละชั้น</>}
        body={<>3 สไลด์ถัดไป: <C>data</C>, <C>choices[0]</C>, <C>message.content</C> ตามเลขในภาพ</>}
        visual={<Unwrap numbers />}
      />
      <Explain
        id="1-034"
        section={RES}
        phase="parts"
        title={<>ชั้นที่ 1: response.data</>}
        body={<>axios ห่อสิ่งที่ server ส่งมาไว้ใน <C>data</C> ข้าง ๆ มี <C>status</C> และ <C>headers</C> ที่ axios ใส่ไว้ให้</>}
        visual={<Unwrap highlight="data" />}
      />
      <Explain
        id="1-035"
        section={RES}
        phase="parts"
        title={<>ชั้นที่ 2: choices[0]</>}
        body={<><C>choices</C> เป็น array เพราะขอหลายคำตอบพร้อมกันได้ ปกติมีอันเดียว จึงหยิบตัวแรกด้วย <C>[0]</C></>}
        visual={<Unwrap highlight="choices" />}
      />
      <Explain
        id="1-036"
        section={RES}
        phase="parts"
        title={<>ชั้นที่ 3: message.content</>}
        body={<><C>message</C> คือข้อความที่ AI ตอบ (<C>role: "assistant"</C>) ส่วน <C>content</C> คือตัวหนังสือที่เราจะพิมพ์</>}
        visual={<Unwrap highlight="content" />}
      />
      <Example
        id="1-037"
        section={RES}
        phase="example"
        title={<>ประกอบครบ: พิมพ์คำตอบออกมา</>}
        body={<>บรรทัดสุดท้ายของไฟล์เปิดสามชั้นในครั้งเดียว</>}
        notice={<>คำตอบจริงยาวกว่านี้ ตัดไว้ที่ …</>}
        snippet="call"
        lines={[[9, 9], [22, 22]]}
        highlight={[[22, 22]]}
      />
      <Error
        id="1-038"
        section={RES}
        phase="watchout"
        title={<>ลืม [0]: อ่าน content ไม่ได้</>}
        symptom={<><C>TypeError: Cannot read properties of undefined (reading 'content')</C></>}
        cause={<><C>choices</C> เป็น array ไม่มี <C>.message</C> ตรง ๆ</>}
        fix={<>เขียน <C>choices[0].message</C></>}
        visual={<Unwrap highlight="choices" wrong />}
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="1-039"
        section="Closing"
        title={<>ร้านจริงจำเราได้ แต่ API ไม่จำ</>}
        body={<>ทุก request เริ่มใหม่หมด ถ้าอยากคุยต่อ ต้องส่งบทสนทนาเก่าไปด้วยทุกครั้ง Part 2 จะสอนวิธีนี้</>}
        visual={<Restaurant step="forget" />}
      />
      <Summary
        id="1-040"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เก็บ key ที่อยู่ และชื่อโมเดลใน <C>.env</C></>,
          <>ส่ง <C>axios.post</C> พร้อมใบสั่งและบัตร</>,
          <><C>await</C> แล้วอ่าน <C>choices[0].message.content</C></>,
          <>ฝึกที่ไฟล์ <C>01-axios-call.ts</C></>,
        ]}
      />
      <Sources
        id="1-041"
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
