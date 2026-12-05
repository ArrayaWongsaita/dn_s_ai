import { A, B, C, Code, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ClientDesk, Slip, type Row } from '../visuals/part-02';
import { listings, meta, outputs, topics } from './part-02.data';

const CLIENT = 'llmClient: พนักงานประจำ';
const SYSTEM = 'system: โน้ตถึงเชฟ';
const SHOT = 'assistant: ตัวอย่างคำตอบ';
const HISTORY = 'history: จดบทสนทนาไว้ส่งทุกครั้ง';

// The slips the Part draws, built from the code's own messages.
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
  { role: 'assistant', text: '{"positive", …}' },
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
        body={<>จบ Part นี้ คุณกำหนดบุคลิกให้ AI ให้ตัวอย่างคำตอบ และคุยต่อเนื่องหลายรอบได้</>}
      />
      <Explain
        id="2-002"
        section="Opening"
        title={<>Part ที่แล้ว ใบสั่งมีบรรทัดเดียว</>}
        body={<><C>messages</C> มีแค่ <C>{'{ role: "user" }'}</C> ถามหนึ่งคำถาม ได้หนึ่งคำตอบ</>}
        visual={<Slip rows={ONE_LINE} />}
      />
      <Explain
        id="2-003"
        section="Opening"
        title={<>วันนี้ใบสั่งมีหลายบรรทัด แต่ละบรรทัดบอกว่าใครพูด</>}
        body={<><C>system</C> = เจ้าของร้านสั่งเชฟ, <C>user</C> = ลูกค้า, <C>assistant</C> = สิ่งที่เชฟเคยตอบ</>}
        visual={<Slip rows={OVERVIEW} />}
      />

      {/* ---------------- Topic 1: llmClient ---------------- */}
      <Topic id="2-004" section={CLIENT} topic="client" title={<>llmClient: พนักงานประจำ</>} body={<>ตั้งค่าครั้งเดียว ใช้ทุก lesson</>} visual={<ClientDesk />} />
      <Explain
        id="2-005"
        section={CLIENT}
        phase="know"
        title={<>ส่งแค่ใบสั่ง ที่เหลือพนักงานจัดให้</>}
        body={<>ตั้งแต่ lesson 02 เราเรียกผ่าน <C>llmClient</C> มันรู้ที่อยู่และแนบบัตรให้ทุกครั้ง เราส่งแค่ <C>/chat/completions</C> กับใบสั่ง</>}
        visual={<ClientDesk highlight="path" />}
      />
      <Code
        id="2-006"
        section={CLIENT}
        phase="know"
        title={<>หน้าตา llmClient ใน axios.config.ts</>}
        body={<>สร้างด้วย <C>axios.create</C> แล้วติดตัวดัก (interceptor) ไว้</>}
        snippet="config"
        lines={[[13, 24]]}
      />
      <Explain
        id="2-007"
        section={CLIENT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ llmClient</>}
        body={<>baseURL, ตัวดักขาไป, ตัวดักขากลับ และฟังก์ชัน <C>chat()</C> ที่เรียกมัน ตามเลขในภาพ</>}
        visual={<ClientDesk numbers />}
      />
      <Explain
        id="2-008"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 1: baseURL และ timeout</>}
        body={<>ตั้งที่อยู่ครั้งเดียว แล้วเรียกแค่ <C>"/chat/completions"</C> axios ต่อให้เอง <C>timeout</C> 120 วินาทีกันรอนานเกิน</>}
        visual={<ClientDesk highlight="base" />}
      />
      <Explain
        id="2-009"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 2: ตัวดักขาไป แนบบัตร</>}
        body={<>interceptor คือด่านที่ทุก request ผ่านก่อนออกไป ตัวนี้เติม <C>Authorization: Bearer</C> ให้ทุกครั้ง</>}
        visual={<ClientDesk highlight="request" />}
      />
      <Explain
        id="2-010"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 3: ตัวดักขากลับ อ่าน error ให้</>}
        body={<>ถ้า server ตอบ error มันพิมพ์ <C>[llmClient] สถานะ: ข้อความ</C> แล้วโยน error ต่อให้โค้ดเรา</>}
        visual={<ClientDesk highlight="response" />}
      />
      <Code
        id="2-011"
        section={CLIENT}
        phase="parts"
        title={<>ชิ้นที่ 4: ฟังก์ชัน chat(messages)</>}
        body={<>ห่อการเรียกไว้ในฟังก์ชันเดียว <C>temperature: 0</C> ให้ตอบนิ่งที่สุด (ลงลึกทีหลัง)</>}
        snippet="roles"
        lines={[[25, 33]]}
      />
      <Example
        id="2-012"
        section={CLIENT}
        phase="example"
        title={<>ลองใช้ key ผิด: ตัวดักขากลับทำงาน</>}
        body={<>error ถูกพิมพ์ให้อ่านง่ายก่อน แล้วโค้ดเราจับได้ต่อ</>}
        notice={<>รันด้วย <C>API_KEY=wrong-key</C></>}
        snippet="badKey"
        lines={[[4, 11]]}
      />

      {/* ---------------- Topic 2: system ---------------- */}
      <Topic id="2-013" section={SYSTEM} topic="system" title={<>system: โน้ตถึงเชฟ</>} body={<>กำหนดบุคลิกและกฎทั้งบทสนทนา</>} visual={<Slip rows={PIRATE} />} />
      <Explain
        id="2-014"
        section={SYSTEM}
        phase="know"
        title={<>system คือโน้ตที่เราเขียนถึงเชฟ</>}
        body={<>เราเขียนในฐานะคนทำโปรแกรม บอกบทบาทหรือกฎไว้บรรทัดแรก โมเดลทำตามทุกคำตอบในบทสนทนานั้น</>}
        visual={<Slip rows={PIRATE} highlight={[0]} />}
      />
      <Example
        id="2-015"
        section={SYSTEM}
        phase="know"
        title={<>ให้ตอบแบบโจรสลัด</>}
        body={<>system หนึ่งบรรทัด + คำถาม ได้น้ำเสียงโจรสลัดจริง</>}
        snippet="pirate"
        lines={[[39, 42], [49, 49]]}
        highlight={[[40, 40]]}
      />
      <Output
        id="2-016"
        section={SYSTEM}
        phase="example"
        title={<>คำถามเดียวกัน คนละ system</>}
        body={<>เปลี่ยนแค่ system จากโจรสลัดเป็นครูประถม คำตอบเปลี่ยนทั้งน้ำเสียงและเนื้อหา</>}
        snippet="pirateTeacher"
      />
      <Explain
        id="2-017"
        section={SYSTEM}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>สไลด์ระวังอ่านแบบนี้: เห็นอาการอะไร เกิดจากอะไร แก้ยังไง</>}
        visual={<Flow steps={['อาการ', 'สาเหตุ', 'วิธีแก้']} />}
      />
      <Error
        id="2-018"
        section={SYSTEM}
        phase="watchout"
        title={<>ไม่ใส่ system: โมเดลเลือกเอง</>}
        symptom={<>ตอบยาว และอ้างวันที่ที่ไม่ใช่วันนี้</>}
        cause={<>ไม่มีใครบอกบทบาทและความยาว</>}
        fix={<>ใส่ system บอกบทบาทและความยาวที่ต้องการ</>}
        visual={<Slip rows={NO_SYSTEM} />}
      />
      <Output
        id="2-019"
        section={SYSTEM}
        phase="watchout"
        title={<>คำตอบจริงเมื่อไม่มี system</>}
        body={<>ถามคำเดิม ได้คำตอบยาว และเดาวันที่เอง</>}
        notice={<>ตัดย่อหน้าท้ายออก (…)</>}
        snippet="noSystem"
      />

      {/* ---------------- Topic 3: assistant / few-shot ---------------- */}
      <Topic id="2-020" section={SHOT} topic="fewshot" title={<>assistant: ตัวอย่างคำตอบ</>} body={<>ให้ดูก่อนว่าอยากได้แบบไหน</>} visual={<Slip rows={FEW_SHOT} />} />
      <Explain
        id="2-021"
        section={SHOT}
        phase="know"
        title={<>assistant คือสิ่งที่เชฟเคยตอบ</>}
        body={<>ปกติมาจากโมเดล แต่เราเขียนเองได้ เป็นคู่ถาม-ตอบตัวอย่าง วิธีนี้เรียกว่า <B>few-shot</B></>}
        visual={<Slip rows={FEW_SHOT} highlight={[1, 2]} />}
      />
      <Example
        id="2-022"
        section={SHOT}
        phase="know"
        title={<>few-shot ในโค้ดจริง</>}
        body={<>ให้ดูหนึ่งคู่ แล้วถามประโยคใหม่ ได้ JSON รูปแบบเดียวกัน</>}
        snippet="fewShot"
        lines={[[55, 63], [65, 65]]}
        highlight={[[60, 61]]}
      />
      <Explain
        id="2-023"
        section={SHOT}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ few-shot</>}
        body={<>คู่ตัวอย่าง และคำถามจริงที่อยู่ท้ายสุด ตามเลขในภาพ</>}
        visual={<Slip rows={FEW_SHOT} numbers={[{ row: 1, n: 1 }, { row: 3, n: 2 }]} />}
      />
      <Explain
        id="2-024"
        section={SHOT}
        phase="parts"
        title={<>ชิ้นที่ 1: คู่ตัวอย่าง user → assistant</>}
        body={<>user ตัวอย่างตามด้วย assistant ที่ตอบแบบที่เราอยากได้ โมเดลเห็นเหมือนตัวเองเคยตอบแบบนี้มาก่อน</>}
        visual={<Slip rows={FEW_SHOT} highlight={[1, 2]} />}
      />
      <Explain
        id="2-025"
        section={SHOT}
        phase="parts"
        title={<>ชิ้นที่ 2: คำถามจริงอยู่บรรทัดสุดท้าย</>}
        body={<>โมเดลตอบบรรทัด user สุดท้าย บรรทัดก่อนหน้าทั้งหมดคือบริบท</>}
        visual={<Slip rows={FEW_SHOT} highlight={[3]} />}
      />
      <Output
        id="2-026"
        section={SHOT}
        phase="example"
        title={<>งานนี้ ไม่มีตัวอย่างก็ได้ผลเท่ากัน</>}
        body={<>ตัดคู่ตัวอย่างออก โมเดลนี้ยังตอบ JSON เดิมทุกตัวอักษร ลองแบบไม่มีตัวอย่างก่อน ค่อยเพิ่มเมื่อโมเดลตอบผิดรูปแบบ</>}
        snippet="zeroShot"
      />

      {/* ---------------- Topic 4: history ---------------- */}
      <Topic id="2-027" section={HISTORY} topic="history" title={<>history: จดบทสนทนาไว้ส่งทุกครั้ง</>} body={<>API ไม่จำ เราจำแทน</>} visual={<Slip rows={TURN_2} />} />
      <Explain
        id="2-028"
        section={HISTORY}
        phase="know"
        title={<>เชฟจำไม่ได้ เราจึงแนบบทสนทนาเก่าไปด้วย</>}
        body={<>ใบสั่งรอบสองมีทุกบรรทัดของรอบแรก บวกคำถามใหม่ โมเดลอ่านทั้งหมดแล้วรู้ว่าเราชื่ออะไร</>}
        visual={<Slip rows={TURN_2} highlight={[1, 2]} />}
      />
      <Output
        id="2-029"
        section={HISTORY}
        phase="know"
        title={<>ผลจริง: โมเดลตอบชื่อได้</>}
        body={<>รอบแรกบอกชื่อ รอบสองถามชื่อ ได้คำตอบถูก</>}
        snippet="history"
      />
      <Explain
        id="2-030"
        section={HISTORY}
        phase="parts"
        title={<>ต่อไป: ใบสั่งโตขึ้นทีละบรรทัด</>}
        body={<>4 สไลด์ถัดไป: เริ่ม array, push คำตอบ, push คำถามใหม่, ส่งทั้งก้อน</>}
        visual={<Slip rows={TURN_2} numbers={[{ row: 0, n: 1 }, { row: 2, n: 2 }, { row: 3, n: 3 }]} arrowBadge={4} />}
      />
      <Explain
        id="2-031"
        section={HISTORY}
        phase="parts"
        title={<>ชิ้นที่ 1: เริ่มด้วย array เดียว</>}
        body={<>สร้าง <C>messages</C> ไว้นอกฟังก์ชัน มี system กับ user แรก แล้วส่งรอบแรก</>}
        visual={<Slip rows={TURN_1} highlight={[0, 1]} />}
      />
      <Explain
        id="2-032"
        section={HISTORY}
        phase="parts"
        title={<>ชิ้นที่ 2: push คำตอบของโมเดล</>}
        body={<>เอาคำตอบรอบแรกใส่เป็น <C>role: "assistant"</C> ต่อท้าย array เดิม ถ้าลืมบรรทัดนี้ บทสนทนาจะขาดตอน</>}
        visual={<Slip rows={TURN_1_REPLY} highlight={[2]} />}
      />
      <Explain
        id="2-033"
        section={HISTORY}
        phase="parts"
        title={<>ชิ้นที่ 3: push คำถามใหม่</>}
        body={<>ใส่ user คำถามใหม่ต่อท้าย ตอนนี้ใบสั่งจดบทสนทนาครบทุกบรรทัด</>}
        visual={<Slip rows={TURN_2} highlight={[3]} />}
      />
      <Explain
        id="2-034"
        section={HISTORY}
        phase="parts"
        title={<>ชิ้นที่ 4: ส่งทั้งก้อนอีกครั้ง</>}
        body={<>เรียก <C>chat(messages)</C> ด้วย array เดิมทั้งก้อน ไม่ใช่แค่คำถามใหม่</>}
        visual={<Slip rows={TURN_2} send />}
      />
      <Code
        id="2-035"
        section={HISTORY}
        phase="example"
        title={<>history ในโค้ดจริง</>}
        body={<>สองรอบในไฟล์ <C>02-chat-roles.ts</C></>}
        snippet="roles"
        lines={[[70, 75], [79, 82]]}
        highlight={[[79, 80]]}
      />
      <Error
        id="2-036"
        section={HISTORY}
        phase="watchout"
        title={<>ส่งแค่คำถามใหม่: โมเดลลืมชื่อ</>}
        symptom={<>โมเดลตอบว่าไม่รู้ชื่อ</>}
        cause={<>สร้าง array ใหม่ทุกครั้ง บรรทัดรอบแรกหายไป</>}
        fix={<>push ลง array เดิม แล้วส่งทั้งก้อน</>}
        visual={<Slip rows={FORGOT} />}
      />
      <Output
        id="2-037"
        section={HISTORY}
        phase="watchout"
        title={<>คำตอบจริงเมื่อไม่ส่ง history</>}
        body={<>รอบสองส่งไปแค่ system กับคำถามใหม่</>}
        snippet="noHistory"
      />

      {/* ---------------- Closing ---------------- */}
      <Summary
        id="2-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เรียกผ่าน <C>llmClient</C></>,
          <><C>system</C> กำหนดบทบาท</>,
          <>คู่ user/assistant เป็นตัวอย่าง</>,
          <>push แล้วส่ง history ทั้งก้อน</>,
          <>ต่อไป Part 3: บังคับให้ตอบเป็น JSON</>,
        ]}
      />
      <Sources
        id="2-039"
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
