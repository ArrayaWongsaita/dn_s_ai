import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Budget, Choice, Panel, Scale } from '../visuals/part-09';
import { listings, meta, outputs, topics } from './part-09.data';

const TEMP = 'temperature: ปุ่มที่คุมการเดาคำ';
const MAX = 'maxTokens: เพดานของคำตอบ';
const REASON = 'เมื่อเพดานไม่พอ: reasoning tokens';

export default function Part09() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="9-001"
        section="Opening"
        title={<>temperature กับ maxTokens</>}
        body={<>สองค่าที่ติดไปกับทุกคำขอ: ตั้งตอนสร้างโมเดล และรู้ว่ามันคุมอะไรกับไม่คุมอะไร</>}
      />
      <Explain
        id="9-002"
        section="Opening"
        title={<>ทุกใบสั่งตั้งแต่ Part 2 มี temperature: 0</>}
        body={<>เราใส่ค่านี้ทุกครั้ง และ Part 8 ก็ตั้งไว้ใน config แต่เรายังไม่รู้ว่ามันเปลี่ยนอะไร</>}
        visual={<Panel temperature="0" maxTokens="ไม่ตั้ง" highlight="temperature" />}
      />
      <Explain
        id="9-003"
        section="Opening"
        title={<>สองค่านี้อยู่กับโมเดล ไม่ได้อยู่ใน prompt</>}
        body={<>ตั้งตอนสร้างโมเดลครั้งเดียว แล้วติดไปทุกครั้งที่ invoke; ตอน invoke เราส่งแค่ข้อความถาม</>}
        visual={<Panel temperature="0" maxTokens="ไม่ตั้ง" highlight="both" />}
      />

      {/* ---------------- Topic 1: temperature ---------------- */}
      <Topic id="9-004" section={TEMP} topic="temp" title={<>temperature: ปุ่มที่คุมการเดาคำ</>} body={<>ค่าต่ำเลือกคำที่นำบ่อย ค่าสูงเปิดให้คำอื่นมีโอกาส</>} visual={<Choice mode="sharp" />} />
      <Explain
        id="9-005"
        section={TEMP}
        phase="know"
        title={<>คำตอบทุกคำเริ่มจากการเดาคำถัดไป</>}
        body={<>โมเดลให้คะแนนคำทุกตัวที่เป็นไปได้ แล้วเลือกหนึ่งคำ temperature ปรับความกว้างของตัวเลือกนั้น</>}
        visual={<Choice mode="sharp" />}
      />
      <Explain
        id="9-006"
        section={TEMP}
        phase="know"
        title={<>ค่าต่ำเกือบทุกครั้งเลือกตัวที่นำ</>}
        body={<>ที่ 0 ตัวที่คะแนนนำถูกเลือกเกือบทุกครั้ง ที่ 1.5 ตัวรองมีโอกาส ผลจึงต่างกันบ่อยขึ้น</>}
        visual={<Choice mode="flat" />}
      />
      <Explain
        id="9-007"
        section={TEMP}
        phase="parts"
        title={<>temperature รับค่า 0–2</>}
        body={<>ถ้าไม่ส่งไปเลย ผู้ให้บริการใช้ค่าเริ่มต้น 1; config ของเราตั้งไว้ที่ 0</>}
        visual={<Scale point={0} />}
      />
      <Code
        id="9-008"
        section={TEMP}
        phase="parts"
        title={<>config ตั้ง 0 ไว้ใน createLlm</>}
        body={<>ChatOpenAI เก็บ temperature 0 ไว้กับโมเดล แล้ว <C>...overrides</C> เอาค่าที่เราส่งมาตอนสร้างทับ</>}
        snippet="config"
        lines={[[13, 21]]}
        highlight={[[18, 19]]}
      />
      <Compare
        id="9-009"
        section={TEMP}
        phase="parts"
        title={<>ตั้งตอนสร้าง ไม่ใช่ตอน invoke</>}
        left={<><B>สร้าง</B>: <C>{'createLlm({ temperature: 1.5 })'}</C></>}
        right={<><B>invoke</B>: <C>model.invoke(prompt)</C></>}
        takeaway={<>temperature อยู่กับโมเดลทุกครั้ง</>}
      />
      <Example
        id="9-010"
        section={TEMP}
        phase="example"
        title={<>ผลจริง: คำถามเดียว ที่ 0 กับ 1.5</>}
        body={<>ลูปสร้างสองโมเดลด้วย prompt เดียวกัน แล้วพิมพ์คำตอบออกมา</>}
        snippet="lesson09"
        lines={[[20, 24]]}
        highlight={[[20, 20]]}
        notice={<>รวมชื่อร้านเป็นบรรทัดเดียว และตัดช่องว่างท้ายบรรทัดออก</>}
      />
      <Error
        id="9-011"
        section={TEMP}
        phase="watchout"
        title={<>temperature 0 ไม่ได้แปลว่าได้ผลซ้ำ</>}
        symptom={<>รันคำถามเดิมซ้ำ ได้ชื่อชุดใหม่ทุกครั้ง</>}
        cause={<>0 แค่เอียงไปทางคำที่นำ ไม่ได้ล็อกคำตอบ</>}
        fix={<>อย่าพึ่งความซ้ำ ตรวจผลทุกครั้งก่อนใช้</>}
      />
      <Output
        id="9-012"
        section={TEMP}
        phase="watchout"
        title={<>5 ครั้ง ได้ 5 ชุด</>}
        body={<>คำถามเดิม temperature 0 ทุกครั้ง แต่ได้ชื่อคนละชุดทั้ง 5</>}
        notice={<>ตัดช่องว่างท้ายบรรทัดออก</>}
        snippet="probeA"
      />
      <Output
        id="9-013"
        section={TEMP}
        phase="watchout"
        title={<>seed ยังไม่ทำให้ผลซ้ำ</>}
        body={<>seed คือจุดเริ่มของการสุ่ม เอกสารบอกว่าแค่พยายามให้ซ้ำ ไม่ได้รับประกัน</>}
        notice={<>temperature 0, seed 42 ทั้งสองครั้ง</>}
        snippet="probeD"
      />
      <Error
        id="9-014"
        section={TEMP}
        phase="watchout"
        title={<>ค่านอกช่วงก็ไม่ error</>}
        symptom={<>ใส่ 3 ได้คำตอบปกติ ไม่มี error</>}
        cause={<>ผู้ให้บริการนี้ไม่ตรวจช่วง 0–2</>}
        fix={<>เช็กค่าเองในโค้ด หรือยึดช่วงตามเอกสาร</>}
        visual={<Scale point={3} />}
      />

      {/* ---------------- Topic 2: maxTokens ---------------- */}
      <Topic id="9-015" section={MAX} topic="max" title={<>maxTokens: เพดานของคำตอบ</>} body={<>นับเฉพาะ token ที่โมเดลสร้าง ไม่นับคำถาม</>} visual={<Budget step="cap" cap={100} />} />
      <Explain
        id="9-016"
        section={MAX}
        phase="know"
        title={<>maxTokens 100 คือ 100 token ไม่ใช่ 100 คำ</>}
        body={<>1 token คือชิ้นส่วนของคำ ภาษาไทยประมาณ 2–3 ตัวอักษร ภาษาอังกฤษประมาณ 4 ตัวอักษร</>}
        visual={<Budget step="cap" cap={100} header={false} label="100 token" note="ไม่ใช่ 100 คำ" />}
      />
      <Explain
        id="9-017"
        section={MAX}
        phase="know"
        title={<>input ไม่กินเพดาน แต่ยังคิดเงิน</>}
        body={<>จากรันจริง: maxTokens 100 จำกัด output ที่ 100; input 42 ยังถูกคิดเงินและรวมใน total 142</>}
        visual={<Budget step="input" cap={100} showInput />}
      />
      <Explain
        id="9-018"
        section={MAX}
        phase="parts"
        title={<>เราเขียนชื่อ maxTokens</>}
        body={<>ส่งใน <C>{'createLlm({ maxTokens })'}</C> ตอนสร้าง; LangChain เก็บค่าไว้กับโมเดล แล้วส่งไปทุกครั้ง</>}
        visual={<Panel temperature="0" maxTokens="100" highlight="maxTokens" />}
      />
      <Compare
        id="9-019"
        section={MAX}
        phase="parts"
        title={<>ใน body ชื่อคือ max_tokens</>}
        left={<><B>ในโค้ด LangChain</B>: <C>maxTokens</C></>}
        right={<><B>ใน body ที่ส่งไป API</B>: <C>max_tokens</C></>}
        takeaway={<>LangChain แปลงชื่อให้เอง เราไม่ต้องเขียน max_tokens</>}
      />
      <Example
        id="9-020"
        section={MAX}
        phase="example"
        title={<>เพดาน 2000 ไม่ได้แปลว่าใช้หมด</>}
        body={<>output ใช้ 294 token จากเพดาน 2000 — maxTokens เป็นเพดาน ไม่ใช่เป้าหมาย</>}
        notice={<>ตัดคำตอบที่ยาวและรายละเอียด usage ที่ไม่ใช้ (…)</>}
        snippet="lesson10"
        lines={[[16, 21]]}
      />
      <Error
        id="9-021"
        section={MAX}
        phase="watchout"
        title={<>เขียน max_tokens ใน LangChain ไม่มีเพดาน</>}
        symptom={<>คำตอบยาวเท่าเดิม ไม่ถูกจำกัด</>}
        cause={<>LangChain อ่านชื่อ <C>maxTokens</C>; ชื่อ <C>max_tokens</C> ถูกเมิน</>}
        fix={<>ใช้ <C>maxTokens</C> ตอนสร้างโมเดล</>}
        visual={<Budget step="off" cap={100} />}
      />
      <Output
        id="9-022"
        section={MAX}
        phase="watchout"
        title={<>ของจริง: maxTokens = undefined</>}
        body={<>ใส่ <C>max_tokens: 100</C> แต่ไม่มีเพดาน ได้ 251 token จบเอง</>}
        snippet="probeC"
      />

      {/* ---------------- Topic 3: reasoning tokens ---------------- */}
      <Topic id="9-023" section={REASON} topic="reason" title={<>เมื่อเพดานไม่พอ: reasoning</>} body={<>บางโมเดลคิดในใจก่อนตอบ และการคิดกินเพดานเดียวกับคำตอบ</>} visual={<Budget step="split" cap={100} reasoning={100} text={0} />} />
      <Explain
        id="9-024"
        section={REASON}
        phase="know"
        title={<>บางโมเดลคิดในใจก่อนตอบ</>}
        body={<>token ของความคิดไม่ถูกส่งมาให้เห็น แต่นับเป็น output และกินเพดานเดียวกับข้อความที่เราเห็น</>}
        visual={<Budget step="split" cap={100} reasoning={100} text={0} highlight="reasoning" />}
      />
      <Explain
        id="9-025"
        section={REASON}
        phase="know"
        title={<>usage_metadata แยกความคิดกับข้อความ</>}
        body={<>output 294 = reasoning 106 + ข้อความ 188; ตัวเลขอยู่ใน <C>output_token_details</C></>}
        visual={<Budget step="full" cap={2000} reasoning={106} text={188} />}
      />
      <Explain
        id="9-026"
        section={REASON}
        phase="parts"
        title={<>finish_reason บอกว่าจบเพราะอะไร</>}
        body={<>finish_reason อยู่ใน <C>response_metadata</C>; <C>stop</C> = จบเอง, <C>length</C> = ชนเพดาน ข้อความอาจขาด</>}
        visual={<Budget step="full" cap={200} reasoning={94} text={106} finish="length" />}
      />
      <Explain
        id="9-027"
        section={REASON}
        phase="parts"
        title={<>เพดานเดียวต้องพอทั้งคิดและตอบ</>}
        body={<>maxTokens 200: คิด 94 เหลือ 106 ให้ข้อความ ข้อความจึงหยุดกลางคำ</>}
        visual={<Budget step="cut" cap={200} reasoning={94} text={106} finish="length" />}
      />
      <Output
        id="9-028"
        section={REASON}
        phase="example"
        title={<>ผลจริง: เพดาน 100 ถูกใช้คิดหมด</>}
        body={<>content ว่าง — คิดใช้ 100 จาก 100 ไม่เหลือให้ตอบ</>}
        notice={<>ตัดรายละเอียด token ที่ไม่ใช้ (…)</>}
        snippet="lesson10empty"
      />
      <Example
        id="9-029"
        section={REASON}
        phase="example"
        title={<>ผลจริง: 200 แล้วขาดกลางคำ</>}
        body={<>ข้อความหยุดที่ “เมื่อคลื่น” และ finish_reason บอก length</>}
        notice={<>ตัดข้อความตรงกลางด้วย … ของจริงยาวกว่านี้</>}
        snippet="probeE"
        lines={[[7, 12]]}
      />
      <Error
        id="9-030"
        section={REASON}
        phase="watchout"
        title={<>ตั้งเพดานพอดี ลืมเผื่อความคิด</>}
        symptom={<>content ว่าง หรือข้อความขาดกลางคำ</>}
        cause={<>reasoning tokens กินเพดานเดียวกับข้อความ</>}
        fix={<>ดู reasoning ใน usage_metadata แล้วเผื่อเพดาน</>}
      />
      <Explain
        id="9-031"
        section={REASON}
        phase="watchout"
        title={<>ตั้งเผื่อเท่าไร</>}
        body={<>ไม่มีเลขตายตัว: ดู reasoning ของงานเรา แล้วตั้งให้มากกว่าคิด+ตอบ; ถ้าเจอ length ให้เพิ่ม</>}
        visual={<Budget step="full" cap={2000} reasoning={106} text={188} highlight="gap" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="9-032"
        section="Closing"
        title={<>ปรับตัวไหน เมื่อไร</>}
        left={<><B>temperature</B> เปลี่ยนการเลือกคำ: 0 แคบ สูงเปิดกว้าง</>}
        right={<><B>maxTokens</B> จำกัดความยาว: น้อยไปทำให้ข้อความขาด</>}
        takeaway={<>ตั้ง maxTokens ให้พอ แล้วอ่าน <C>finish_reason</C></>}
      />
      <Explain
        id="9-033"
        section="Closing"
        title={<>เปรียบเทียบร้านอาหารใช้ได้ถึงไหน</>}
        body={<>เชฟไม่มีปุ่ม temperature และจานเล็กก็ไม่ตัดคำให้ขาด ของจริงคือการเดาคำและ maxTokens ที่นับรวมความคิด</>}
      />
      <Summary
        id="9-034"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ตั้งสองค่าตอนสร้าง</>,
          <><C>maxTokens</C> ไม่ใช่ <C>max_tokens</C></>,
          <>temperature 0 ไม่ได้แปลว่าซ้ำ</>,
          <><C>maxTokens</C> นับ output + reasoning; อ่าน <C>finish_reason</C></>,
        ]}
      />
      <Sources
        id="9-035"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: temperature, max_tokens, finish_reason, seed (github.com/openai/openai-openapi)</A>,
          <A href="https://developers.openai.com/api/docs/concepts">OpenAI docs: Core concepts — tokens (developers.openai.com)</A>,
          <A href="https://developers.openai.com/api/docs/guides/reasoning">OpenAI docs: Reasoning models — reasoning tokens and limits (developers.openai.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/openai">LangChain JS docs: ChatOpenAI — temperature, maxTokens (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
