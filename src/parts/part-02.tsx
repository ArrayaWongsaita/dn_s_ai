import { A, B, C, Code, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { ClientDesk, Slip, type Row } from '../visuals/part-02';
import { listings, meta, outputs, topics } from './part-02.data';

const CLIENT = 'llmClient: พนักงานประจำ';
const SYSTEM = 'system: โน้ตถึงเชฟ';
const SHOT = 'assistant: ตัวอย่างคำตอบ';
const HISTORY = 'history: ส่งบทสนทนาเดิมทุกครั้ง';

// The slips this Part draws, built from the messages the code sends.
const ONE_LINE: Row[] = [{ role: 'user', text: 'ทำไมท้องฟ้าสีฟ้า' }];
const OVERVIEW: Row[] = [
  { role: 'system', text: 'กฎของร้าน' },
  { role: 'user', text: 'คำถาม' },
  { role: 'assistant', text: 'คำตอบเดิม' },
  { role: 'user', text: 'คำถามใหม่' },
];
const PIRATE: Row[] = [
  { role: 'system', text: 'เป็นโจรสลัด' },
  { role: 'user', text: 'มีอะไรน่าสนใจ' },
];
const NO_SYSTEM: Row[] = [
  { role: 'system', text: '(ไม่มี system)', missing: true },
  { role: 'user', text: 'มีอะไรน่าสนใจ' },
];
const FEW_SHOT: Row[] = [
  { role: 'system', text: 'ตอบเป็น JSON' },
  { role: 'user', text: 'ชอบข้าวผัดมาก' },
  { role: 'assistant', text: '{"sentiment"…}' },
  { role: 'user', text: 'ฝนตกน่าเบื่อ' },
];
const TURN_1: Row[] = [
  { role: 'system', text: 'ตอบสั้น ๆ' },
  { role: 'user', text: 'ฉันชื่อนนท์' },
];
const TURN_1_REPLY: Row[] = [...TURN_1, { role: 'assistant', text: 'ยินดีที่ได้รู้จัก' }];
const TURN_2: Row[] = [...TURN_1_REPLY, { role: 'user', text: 'ฉันชื่ออะไร' }];
const FORGOT: Row[] = [
  { role: 'system', text: 'ตอบสั้น ๆ' },
  { role: 'user', text: '(รอบแรกหายไป)', missing: true },
  { role: 'user', text: 'ฉันชื่ออะไร' },
];

export default function Part02() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="2-001"
        section="Opening"
        title={<>role ใน messages: ใครพูดอะไร</>}
        body={<>จบ Part นี้ คุณกำหนดบุคลิกให้ AI ให้ตัวอย่างคำตอบ และพาโมเดลคุยต่อเนื่องได้</>}
      />
      <Explain
        id="2-002"
        section="Opening"
        title={<>Part ที่แล้ว messages มีบรรทัดเดียว</>}
        body={<>มีแค่ <C>{'{ role: "user" }'}</C> ถามหนึ่งคำถาม ได้หนึ่งคำตอบ ไม่มีที่ให้บอกว่าโมเดลต้องพูดแบบไหน</>}
        visual={<Slip rows={ONE_LINE} kitchen={false} />}
      />
      <Explain
        id="2-003"
        section="Opening"
        title={<>ทุกบรรทัดบอกว่าใครพูด</>}
        body={<><C>system</C> คือกฎที่เราเขียนไว้บนสุด <C>user</C> คือคำถาม <C>assistant</C> คือคำตอบ โมเดลอ่านครบทุกบรรทัดแล้วตอบบรรทัดสุดท้าย</>}
        visual={<Slip rows={OVERVIEW} />}
      />

      {/* ---------------- Topic 1: llmClient ---------------- */}
      <Topic id="2-004" section={CLIENT} topic="client" title={<>llmClient: พนักงานประจำ</>} body={<>ตั้งค่าครั้งเดียว ใช้ทุก lesson</>} visual={<ClientDesk />} />
      <Explain
        id="2-005"
        section={CLIENT}
        phase="know"
        title={<>ไม่ต้องพิมพ์ url กับ header อีก</>}
        body={<>llmClient ถือ BASE_URL กับบัตรไว้ให้ เราเรียกแค่ <C>"/chat/completions"</C> กับ <C>messages</C></>}
        visual={<ClientDesk highlight="path" />}
      />
      <Code
        id="2-006"
        section={CLIENT}
        phase="know"
        title={<>สร้าง llmClient ครั้งเดียว</>}
        body={<><C>axios.create</C> สร้าง axios ตัวใหม่ที่จำ baseURL กับ timeout ไว้ แล้วใช้ตัวนี้ทุกครั้ง</>}
        snippet="config"
        lines={[[13, 16]]}
      />
      <Explain
        id="2-007"
        section={CLIENT}
        phase="parts"
        title={<>4 ชิ้นของ llmClient</>}
        body={<><C>baseURL</C>, แนบบัตรขาไป, อ่าน error ขากลับ และ <C>chat()</C> ตามเลขในภาพ</>}
        visual={<ClientDesk numbers />}
      />
      <Explain
        id="2-008"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 1: baseURL คือที่อยู่ร้าน</>}
        body={<>ตั้งครั้งเดียว แล้วเรียกแค่ <C>"/chat/completions"</C> axios ต่อให้เอง timeout 120 วินาทีกันรอค้าง</>}
        visual={<ClientDesk highlight="base" />}
      />
      <Code
        id="2-009"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 2: ขาไปแนบบัตรให้ทุก request</>}
        body={<>interceptor คือด่านที่ทุก request ผ่านก่อนออกไป ตัวนี้เติม <C>Authorization</C> ให้เอง</>}
        snippet="config"
        lines={[[21, 24]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="2-010"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 3: ขากลับอ่าน error ให้</>}
        body={<>ถ้า server ตอบ error มันพิมพ์ <C>[llmClient] สถานะ: ข้อความ</C> ให้อ่าน แล้วโยน error ต่อให้โค้ดเรา</>}
        visual={<ClientDesk highlight="response" />}
      />
      <Code
        id="2-011"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 4: chat(messages)</>}
        body={<>ฟังก์ชันเดียวที่ทุก lesson เรียก รับ <C>messages</C> ทั้งก้อน ใส่ <C>temperature: 0</C> ให้ตอบนิ่ง</>}
        snippet="roles"
        lines={[[25, 33]]}
      />
      <Example
        id="2-012"
        section={CLIENT}
        phase="example"
        title={<>key ผิด: ตัวดักขากลับทำงาน</>}
        body={<>รันด้วย <C>API_KEY=wrong-key</C> แล้ว catch ของเรายังจับ error ได้</>}
        snippet="badKey"
        lines={[[4, 11]]}
      />

      {/* ---------------- Topic 2: system ---------------- */}
      <Topic id="2-013" section={SYSTEM} topic="system" title={<>system: โน้ตถึงเชฟ</>} body={<>กำหนดบุคลิกและกฎของทั้งบทสนทนา</>} visual={<Slip rows={PIRATE} />} />
      <Explain
        id="2-014"
        section={SYSTEM}
        phase="know"
        title={<>system คือบรรทัดที่เราสั่งงาน</>}
        body={<>เราเขียนเอง วางไว้บนสุด บอกว่าโมเดลต้องเป็นใคร พูดแบบไหน มีผลทุกคำตอบในบทสนทนานั้น</>}
        visual={<Slip rows={PIRATE} highlight={[0]} />}
      />
      <Example
        id="2-015"
        section={SYSTEM}
        phase="know"
        title={<>ให้ตอบแบบโจรสลัด</>}
        body={<>system บรรทัดเดียว คำถามเดิม ได้น้ำเสียงโจรสลัดจริง</>}
        snippet="pirate"
        lines={[[37, 37], [39, 42], [49, 49]]}
        highlight={[[40, 40]]}
      />
      <Output
        id="2-016"
        section={SYSTEM}
        phase="example"
        title={<>คำถามเดียวกัน เปลี่ยน system เป็นครูประถม</>}
        body={<>เปลี่ยนแค่บรรทัด system น้ำเสียงและเนื้อหาเปลี่ยนตาม</>}
        snippet="pirateTeacher"
      />
      <Error
        id="2-017"
        section={SYSTEM}
        phase="watchout"
        title={<>ไม่ใส่ system: โมเดลเลือกเอง</>}
        symptom={<>ตอบยาว และเดาวันที่เอง</>}
        cause={<>ไม่มีใครบอกบทบาทและความยาว</>}
        fix={<>ใส่ system บอกบทบาทและความยาวที่ต้องการ</>}
        visual={<Slip rows={NO_SYSTEM} />}
      />
      <Output
        id="2-018"
        section={SYSTEM}
        phase="watchout"
        title={<>คำตอบจริงเมื่อไม่มี system</>}
        body={<>ถามคำเดิม แต่ไม่มี system นำทาง</>}
        notice={<>ตัดย่อหน้าท้ายออก (…)</>}
        snippet="noSystem"
      />

      {/* ---------------- Topic 3: assistant / few-shot ---------------- */}
      <Topic id="2-019" section={SHOT} topic="fewshot" title={<>assistant: ตัวอย่างคำตอบ</>} body={<>ให้ดูก่อนว่าอยากได้แบบไหน</>} visual={<Slip rows={FEW_SHOT} />} />
      <Explain
        id="2-020"
        section={SHOT}
        phase="know"
        title={<>assistant คือบรรทัดที่โมเดลพูด</>}
        body={<>ปกติ assistant คือคำตอบของโมเดล แต่เราเขียนเองได้ คู่ user → assistant บอกว่า "อยากได้คำตอบแบบนี้" เรียกว่า <B>few-shot</B></>}
        visual={<Slip rows={FEW_SHOT} highlight={[1, 2]} />}
      />
      <Explain
        id="2-021"
        section={SHOT}
        phase="know"
        title={<>โมเดลตอบบรรทัด user สุดท้าย</>}
        body={<>ทุกบรรทัดก่อนหน้าคือบริบทให้อ่าน ไม่ใช่คำถามที่ต้องตอบ</>}
        visual={<Slip rows={FEW_SHOT} highlight={[3]} />}
      />
      <Example
        id="2-022"
        section={SHOT}
        phase="example"
        title={<>few-shot ในโค้ดจริง</>}
        body={<>ให้ดูหนึ่งคู่ แล้วถามประโยคใหม่</>}
        snippet="fewShot"
        lines={[[55, 55], [58, 58], [60, 62], [65, 65]]}
        highlight={[[60, 61]]}
      />
      <Output
        id="2-023"
        section={SHOT}
        phase="example"
        title={<>ไม่มีตัวอย่างก็ได้ผลเท่ากัน</>}
        body={<>ตัดคู่ตัวอย่างออก โมเดลนี้ยังตอบ JSON เดิมทุกตัวอักษร ลองแบบไม่มีตัวอย่างก่อน ค่อยเพิ่มเมื่อผิดรูปแบบ</>}
        snippet="zeroShot"
      />

      {/* ---------------- Topic 4: history ---------------- */}
      <Topic id="2-024" section={HISTORY} topic="history" title={<>history: ส่งบทสนทนาเดิมทุกครั้ง</>} body={<>API ไม่จำ เราจำแทน</>} visual={<Slip rows={TURN_2} />} />
      <Explain
        id="2-025"
        section={HISTORY}
        phase="know"
        title={<>รอบสองต้องแนบของรอบแรกไปด้วย</>}
        body={<>โมเดลไม่เห็น request ก่อนหน้าเลย ใบสั่งรอบสองจึงต้องมีทั้งสี่บรรทัด</>}
        visual={<Slip rows={TURN_2} highlight={[1, 2]} />}
      />
      <Output
        id="2-026"
        section={HISTORY}
        phase="know"
        title={<>ผลจริง: โมเดลตอบชื่อได้</>}
        body={<>รอบแรกบอกชื่อ รอบสองถามชื่อ ได้คำตอบที่ถูก</>}
        snippet="history"
      />
      <Explain
        id="2-027"
        section={HISTORY}
        phase="parts"
        title={<>4 ก้าวในการจดบทสนทนา</>}
        body={<>เริ่ม array, push คำตอบ, push คำถามใหม่, ส่งทั้งก้อน ตามเลขในภาพ</>}
        visual={<Slip rows={TURN_2} numbers={[{ row: 0, n: 1 }, { row: 2, n: 2 }, { row: 3, n: 3 }]} arrowBadge={4} />}
      />
      <Explain
        id="2-028"
        section={HISTORY}
        phase="parts"
        title={<>ก้าวที่ 1: เริ่มด้วย array เดียว</>}
        body={<>สร้าง <C>messages</C> ครั้งเดียวนอกฟังก์ชัน มี system กับ user แรก ถ้าสร้างใหม่ทุกรอบ ประวัติหาย</>}
        visual={<Slip rows={TURN_1} highlight={[0, 1]} />}
      />
      <Explain
        id="2-029"
        section={HISTORY}
        phase="parts"
        title={<>ก้าวที่ 2: push คำตอบของโมเดล</>}
        body={<><C>firstReply</C> ต้องกลายเป็นบรรทัด assistant ถ้าลืม โมเดลไม่เห็นว่าตัวเองเคยตอบอะไร</>}
        visual={<Slip rows={TURN_1_REPLY} highlight={[2]} />}
      />
      <Explain
        id="2-030"
        section={HISTORY}
        phase="parts"
        title={<>ก้าวที่ 3: push คำถามใหม่</>}
        body={<>ใส่ user คำถามใหม่ต่อท้าย ตอนนี้ <C>messages</C> มีบทสนทนาครบทุกบรรทัด</>}
        visual={<Slip rows={TURN_2} highlight={[3]} />}
      />
      <Explain
        id="2-031"
        section={HISTORY}
        phase="parts"
        title={<>ก้าวที่ 4: ส่งทั้งก้อนอีกครั้ง</>}
        body={<>เรียก <C>chat(messages)</C> ด้วย array เดิมทั้งก้อน ไม่ใช่ส่งแค่คำถามใหม่</>}
        visual={<Slip rows={TURN_2} send />}
      />
      <Code
        id="2-032"
        section={HISTORY}
        phase="example"
        title={<>history ในโค้ดจริง</>}
        body={<>สองรอบในไฟล์ <C>02-chat-roles.ts</C></>}
        snippet="roles"
        lines={[[70, 75], [79, 82]]}
        highlight={[[79, 80]]}
      />
      <Error
        id="2-033"
        section={HISTORY}
        phase="watchout"
        title={<>สร้าง array ใหม่ทุกครั้ง: โมเดลลืมชื่อ</>}
        symptom={<>ตอบว่าไม่รู้ชื่อ</>}
        cause={<>บรรทัดของรอบแรกไม่ถูกส่งไป</>}
        fix={<>push ลง array เดิม แล้วส่งทั้งก้อน</>}
        visual={<Slip rows={FORGOT} />}
      />
      <Output
        id="2-034"
        section={HISTORY}
        phase="watchout"
        title={<>คำตอบจริงเมื่อไม่ส่ง history</>}
        body={<>รอบสองส่งแค่ system กับคำถามใหม่</>}
        snippet="noHistory"
      />

      {/* ---------------- Closing ---------------- */}
      <Summary
        id="2-035"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เรียกผ่าน <C>llmClient</C></>,
          <><C>system</C> กำหนดบทบาท</>,
          <>คู่ user/assistant เป็นตัวอย่าง</>,
          <>ส่ง history ทั้งก้อน</>,
          <>ต่อไป Part 3: ตอบเป็น JSON</>,
        ]}
      />
      <Sources
        id="2-036"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/axios/axios#creating-an-instance">axios README: Creating an instance, Interceptors (github.com/axios/axios)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: system, user, assistant messages (github.com/openai/openai-openapi)</A>,
        ]}
      />
    </Deck>
  );
}
