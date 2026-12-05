import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Budget, Chain, Heat } from '../visuals/part-09';
import { listings, meta, outputs, topics } from './part-09.data';

const TEMP = 'temperature: ปุ่มที่คุมการเดาคำ';
const MAX = 'maxTokens: เพดานที่นับเป็น token';
const REASON = 'เมื่อเพดานไม่พอ: reasoning tokens';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const THREE = ['maxTokens', 'max_tokens', 'body'];

export default function Part09() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="9-001"
        section="Opening"
        title={<>temperature กับ maxTokens</>}
        body={<>สองปุ่มที่คุมคำตอบ: จบ Part นี้คุณตั้งสองค่านี้ได้ และรู้ว่ามันคุมอะไรกับไม่ได้คุมอะไร</>}
      />
      <Explain
        id="9-002"
        section="Opening"
        title={<>ทุกใบสั่งที่ผ่านมา มี temperature: 0 ติดไป</>}
        body={<>เราใส่ค่านี้ทุกครั้งตั้งแต่ Part 2 และ Part 8 ก็ยังใส่มันใน config แต่ไม่เคยรู้ว่ามันเปลี่ยนอะไร</>}
        visual={<Heat step="cold" />}
      />

      {/* ---------------- Topic 1: temperature ---------------- */}
      <Topic id="9-003" section={TEMP} topic="temp" title={<>temperature: ปุ่มที่คุมการเดาคำ</>} body={<>0 = เอียงไปทางคำที่น่าจะเป็นที่สุด, สูง = เปิดให้คำอื่น</>} visual={<Heat step="dial" />} />
      <Explain
        id="9-004"
        section={TEMP}
        phase="know"
        title={<>คำตอบทุกคำคือการเดาคำถัดไป</>}
        body={<>โมเดลให้คะแนนคำทุกตัวที่เป็นไปได้ แล้วเลือกจากกองนั้น <B>temperature</B> ปรับว่ากองนั้นแคบหรือกว้าง</>}
        visual={<Heat step="dial" highlight="bars" />}
      />
      <Explain
        id="9-005"
        section={TEMP}
        phase="know"
        title={<>เลขต่ำ = เลือกตัวที่นำเกือบทุกครั้ง</>}
        body={<>ที่ 0 กองแคบ คำที่นำจึงถูกเลือกบ่อย ที่ 1.5 คำอื่นมีสิทธิ์ ผลจึงต่างกันบ่อยขึ้น</>}
        visual={<Heat step="hot" highlight="needle" />}
      />
      <Explain
        id="9-006"
        section={TEMP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ temperature</>}
        body={<>ช่วงของค่า, ค่าที่ config ของเราตั้ง และที่ที่ต้องตั้ง</>}
        visual={<Chain steps={['ช่วง 0–2', 'ค่าของเรา 0', 'ตอนสร้างโมเดล']} />}
      />
      <Explain
        id="9-007"
        section={TEMP}
        phase="parts"
        title={<>ชิ้นที่ 1: ช่วง 0 ถึง 2 ค่าเริ่มต้น 1</>}
        body={<>เอกสารของ OpenAI ให้ช่วง 0–2 และถ้าไม่ส่งไปเลย ผู้ให้บริการใช้ 1</>}
        visual={<Heat step="dial" highlight="scale" />}
      />
      <Code
        id="9-008"
        section={TEMP}
        phase="parts"
        title={<>ชิ้นที่ 2: ค่าของเราตั้งไว้ที่ createLlm</>}
        body={<>config ตั้ง 0 ไว้ในพนักงานประจำครัว (<C>ChatOpenAI</C>) แล้ว <C>...overrides</C> เอาค่าที่เราส่งมาทับ</>}
        snippet="config"
        lines={[[13, 21]]}
        highlight={[[18, 19]]}
      />
      <Explain
        id="9-009"
        section={TEMP}
        phase="parts"
        title={<>ชิ้นที่ 3: ตั้งตอนสร้างพนักงาน</>}
        body={<>ส่งใน <C>createLlm({'{...}'})</C> ตอนสร้าง ไม่ใช่ตอน <C>invoke</C> (ยื่นใบสั่ง) ค่าจึงติดไปทุกครั้งที่เรียก</>}
        visual={<Heat step="cold" highlight="slip" />}
      />
      <Example
        id="9-010"
        section={TEMP}
        phase="example"
        title={<>ผลจริง: 0 กับ 1.5 จากคำถามเดียวกัน</>}
        body={<>ลูปสร้างสองโมเดลด้วย prompt เดียวกัน แล้วพิมพ์คำตอบออกมา</>}
        snippet="lesson09"
        lines={[[20, 24]]}
        notice={<>รวมชื่อร้านเป็นบรรทัดเดียว และตัดช่องว่างท้ายบรรทัดออก</>}
      />
      <Explain
        id="9-011"
        section={TEMP}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาด</>}
        body={<>สองจุด: ผลไม่ซ้ำ และค่านอกช่วง — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="9-012"
        section={TEMP}
        phase="watchout"
        title={<>temperature 0 ไม่ได้แปลว่าได้ผลซ้ำ</>}
        symptom={<>รันซ้ำได้ชื่อชุดใหม่ทุกครั้ง</>}
        cause={<>0 แค่เอียงไปทางคำที่นำ ไม่ได้ล็อกคำตอบ</>}
        fix={<>อย่าพึ่งความซ้ำ — ตรวจผลทุกครั้งก่อนใช้</>}
        visual={<Heat step="many" />}
      />
      <Output
        id="9-013"
        section={TEMP}
        phase="watchout"
        title={<>5 ครั้ง ได้ 5 ชุด</>}
        body={<>คำถามเดิม temperature 0 ทุกครั้ง แต่ได้ชื่อคนละชุดทั้ง 5</>}
        notice={<>ตัดช่องว่างท้ายบรรทัดออก</>}
        snippet="probeA"
      />
      <Output
        id="9-014"
        section={TEMP}
        phase="watchout"
        title={<>ใส่ seed เดียวกันก็ยังไม่ซ้ำ</>}
        body={<>ทางที่คิดว่าจะช่วยคือ seed (จุดเริ่มของการสุ่ม) — เอกสารบอก best effort รันสองครั้งได้คนละชุด</>}
        notice={<>temp 0, seed 42 ทั้งสองครั้ง</>}
        snippet="probeD"
      />
      <Error
        id="9-015"
        section={TEMP}
        phase="watchout"
        title={<>ใส่ 3 หรือ -1 ก็ไม่ error</>}
        symptom={<>ได้คำตอบปกติ ไม่มี error</>}
        cause={<>ผู้ให้บริการนี้ไม่ตรวจช่วง 0–2</>}
        fix={<>เช็กค่าเองในโค้ด หรือยึดเอกสาร</>}
        visual={<Heat step="out" />}
      />

      {/* ---------------- Topic 2: maxTokens ---------------- */}
      <Topic id="9-016" section={MAX} topic="max" title={<>maxTokens: เพดานของคำตอบ</>} body={<>นับเฉพาะ token ที่โมเดลสร้าง ไม่นับคำถาม</>} visual={<Budget step="out" cap={100} />} />
      <Explain
        id="9-017"
        section={MAX}
        phase="know"
        title={<>เพดานนับเป็น token ไม่ใช่คำ</>}
        body={<>1 token คือชิ้นส่วนของคำ ไทยประมาณ 2–3 ตัวอักษร (รันจริง 2.34) อังกฤษประมาณ 4</>}
        visual={<Budget step="cap" cap={100} highlight="tokens" />}
      />
      <Explain
        id="9-018"
        section={MAX}
        phase="know"
        title={<>นับเฉพาะคำตอบ ไม่นับคำถาม</>}
        body={<>input ยังคิดเงินแต่ไม่กินเพดาน: <C>maxTokens 100</C> ได้ output 100 + input 42 = 142</>}
        visual={<Budget step="out" cap={100} highlight="input" />}
      />
      <Explain
        id="9-019"
        section={MAX}
        phase="parts"
        title={<>ต่อไป: 2 ชื่อของเพดานนี้</>}
        body={<>ชื่อที่เราเขียนใน LangChain กับชื่อที่มันส่งไปใน body</>}
        visual={<Flow steps={THREE} />}
      />
      <Explain
        id="9-020"
        section={MAX}
        phase="parts"
        title={<>ชิ้นที่ 1: เราเขียน maxTokens</>}
        body={<>เขียนใน <C>createLlm({'{ maxTokens }'})</C> แล้ว LangChain แปลงชื่อให้เอง</>}
        visual={<Flow steps={THREE} highlight={0} />}
      />
      <Explain
        id="9-021"
        section={MAX}
        phase="parts"
        title={<>ชิ้นที่ 2: ชื่อใน body คือ max_tokens</>}
        body={<>เรายังเขียน <C>maxTokens</C> ส่วนที่ส่งไปใน body คือชื่อนี้ — อีกชื่อ <C>max_completion_tokens</C> สำหรับโมเดลที่คิดก่อนตอบ</>}
        visual={<Flow steps={THREE} highlight={1} />}
      />
      <Example
        id="9-022"
        section={MAX}
        phase="example"
        title={<>ผลจริง: เพดาน 2000 ไม่ถูกใช้หมด</>}
        body={<>ข้อความจบเอง — ใช้ไป 294 จาก 2000 token</>}
        notice={<>ตัดคำตอบที่ยาวและรายละเอียด usage ที่ไม่ใช้ (…)</>}
        snippet="lesson10"
        lines={[[16, 21]]}
      />
      <Explain
        id="9-023"
        section={MAX}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดกับ maxTokens</>}
        body={<>จุดที่พลาดบ่อยคือชื่อ (<C>max_tokens</C>) — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="9-024"
        section={MAX}
        phase="watchout"
        title={<>เขียน max_tokens แทน maxTokens: ไม่มีเพดาน</>}
        symptom={<>คำตอบยาวเท่าเดิม ไม่ถูกจำกัด</>}
        cause={<>LangChain อ่านชื่อ <C>maxTokens</C> ชื่ออื่นถูกเมิน</>}
        fix={<>ใช้ <C>maxTokens</C></>}
        visual={<Budget step="off" cap={100} />}
      />
      <Output
        id="9-025"
        section={MAX}
        phase="watchout"
        title={<>ของจริง: maxTokens = undefined</>}
        body={<>ใส่ <C>max_tokens 100</C> แต่ไม่มีเพดาน ได้ 251 token จบเอง</>}
        snippet="probeC"
      />

      {/* ---------------- Topic 3: reasoning tokens ---------------- */}
      <Topic id="9-026" section={REASON} topic="reason" title={<>เมื่อเพดานไม่พอ: reasoning</>} body={<>บางโมเดลคิดในใจก่อนตอบ และการคิดกินเพดานเดียวกับคำตอบ</>} visual={<Budget step="split" cap={100} reasoning={100} text={0} />} />
      <Explain
        id="9-027"
        section={REASON}
        phase="know"
        title={<>บางโมเดลคิดในใจก่อนตอบ</>}
        body={<>token ของความคิดไม่ถูกส่งมาให้เห็น แต่นับรวมเป็น output และกินเพดานเดียวกับคำตอบ</>}
        visual={<Budget step="split" cap={100} reasoning={100} text={0} highlight="reasoning" />}
      />
      <Output
        id="9-028"
        section={REASON}
        phase="know"
        title={<>ผลจริง: เพดาน 100 ถูกใช้คิดหมด</>}
        body={<>content ว่าง — คิดใช้ 100 จาก 100 ไม่เหลือให้ตอบ</>}
        notice={<>ตัดรายละเอียด token ที่ไม่ใช้ (…)</>}
        snippet="lesson10empty"
      />
      <Explain
        id="9-029"
        section={REASON}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของเรื่องนี้</>}
        body={<>reasoning ใน usage, finish_reason, เพดานเดียวรวมสองอย่าง และตั้งเผื่อเท่าไร</>}
        visual={<Chain steps={['reasoning', 'finish_reason', 'เพดานเดียวรวมสองอย่าง', 'ตั้งเผื่อเท่าไร']} />}
      />
      <Explain
        id="9-030"
        section={REASON}
        phase="parts"
        title={<>ชิ้นที่ 1: reasoning ใน usage</>}
        body={<>output 294 แยกเป็นคิดในใจ 106 กับข้อความ 188 — ใน <C>output_token_details</C></>}
        visual={<Budget step="full" cap={2000} reasoning={106} text={188} />}
      />
      <Explain
        id="9-031"
        section={REASON}
        phase="parts"
        title={<>ชิ้นที่ 2: finish_reason บอกว่าจบเพราะอะไร</>}
        body={<>stop = จบเอง, length = ชนเพดาน ข้อความอาจขาด</>}
        visual={<Budget step="tags" cap={200} reasoning={94} text={106} />}
      />
      <Explain
        id="9-032"
        section={REASON}
        phase="parts"
        title={<>ชิ้นที่ 3: เพดานเดียวต้องพอทั้งคิดและตอบ</>}
        body={<>maxTokens 200: คิด 94 เหลือ 106 ให้ข้อความ ได้ครึ่งประโยค</>}
        visual={<Budget step="cut" cap={200} reasoning={94} text={106} />}
      />
      <Explain
        id="9-033"
        section={REASON}
        phase="parts"
        title={<>ชิ้นที่ 4: ตั้งเผื่อเท่าไร</>}
        body={<>ไม่มีเลขตายตัว — ดู reasoning ของงานเราแล้วตั้งให้มากกว่าคิด+ตอบ ถ้าได้ length ก็เพิ่ม</>}
        visual={<Budget step="full" cap={2000} reasoning={106} text={188} highlight="gap" />}
      />
      <Example
        id="9-034"
        section={REASON}
        phase="example"
        title={<>ผลจริง: 200 แล้วขาดกลางคำ</>}
        body={<>ข้อความหยุดที่ "เมื่อคลื่น" และ <C>finish_reason</C> บอก length</>}
        notice={<>ตัดข้อความตรงกลางด้วย … ของจริงยาวกว่านี้</>}
        snippet="probeE"
        lines={[[7, 12]]}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="9-035"
        section="Closing"
        title={<>ปรับตัวไหน เมื่อไร</>}
        left={<><B>temperature</B> เปลี่ยนการเลือกคำ: 0 แคบ สูงเปิดกว้าง</>}
        right={<><B>maxTokens</B> จำกัดความยาว: น้อยไปได้ข้อความขาด</>}
        takeaway={<>ตั้ง maxTokens ให้พอ แล้วอ่าน <C>finish_reason</C></>}
      />
      <Explain
        id="9-036"
        section="Closing"
        title={<>เปรียบเทียบร้านอาหารใช้ได้ถึงไหน</>}
        body={<>เชฟจริงไม่มีปุ่มความกล้า และจานที่จำกัดขนาดไม่ตัดกลางคำของเรา ของจริงคือการเดาคำและเพดานที่นับรวมการคิดในใจ</>}
        visual={<Heat step="limit" />}
      />
      <Summary
        id="9-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ตั้งสองค่านี้ตอนสร้างโมเดล</>,
          <>0 ไม่ได้สัญญาว่าผลจะซ้ำ</>,
          <>maxTokens นับเฉพาะ output และ reasoning กินด้วย</>,
          <>อ่าน <C>finish_reason</C> และต่อไป Part 10: messages</>,
        ]}
      />
      <Sources
        id="9-038"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: temperature, max_tokens, max_completion_tokens, finish_reason, seed (github.com/openai/openai-openapi)</A>,
          <A href="https://developers.openai.com/api/docs/concepts">OpenAI docs: Core concepts — tokens (developers.openai.com)</A>,
          <A href="https://developers.openai.com/api/docs/guides/reasoning">OpenAI docs: Reasoning models — reasoning tokens and limits (developers.openai.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/openai">LangChain JS docs: ChatOpenAI — temperature, maxTokens (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
