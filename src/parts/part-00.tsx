import { A, B, C, Compare, Cover, Deck, Explain, Flow, Sources, Summary, Topic } from '../components';
import { Limits, Loop, Predict, Tally, Tokens, Training } from '../visuals/part-00';
import { listings, meta, outputs } from './part-00.data';

const LM = 'Language Model คืออะไร';
const TOKEN = 'Token';
const GEN = 'สร้างคำตอบทีละ token';
const TRAIN = 'โมเดลเรียนรู้มาอย่างไร';
const LIMIT = 'ข้อจำกัดที่ต้องรู้';

export default function Part00() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs}>
      {/* ---------------- Opening ---------------- */}
      <Cover id="0-001" section="Opening" title={<>LLM คืออะไรและทำงานอย่างไร</>} body={<>จบ Part นี้ คุณอธิบายได้ว่าคำตอบของ AI ถูกสร้างขึ้นอย่างไร และมันทำอะไรไม่ได้</>} />
      <Explain
        id="0-002"
        section="Opening"
        title={<>สามคำที่ใช้ตลอด Part</>}
        body={<><B>prompt</B> คือข้อความที่ส่งเข้าไป <B>โมเดล</B> คือโปรแกรมที่รับ prompt แล้วสร้างข้อความตอบ <B>API</B> คือช่องทางให้โค้ดของเราส่ง prompt หาโมเดล</>}
        visual={<Flow steps={['prompt', 'โมเดล', 'คำตอบ']} />}
      />

      {/* ---------------- Language Model ---------------- */}
      <Topic id="0-003" section={LM} title={<>Language Model คืออะไร</>} body={<>โมเดลที่ทำนายข้อความส่วนถัดไป</>} visual={<Predict step="whole" />} />
      <Explain
        id="0-004"
        section={LM}
        phase="know"
        title={<>รับข้อความ แล้วทำนายส่วนถัดไป</>}
        body={<><B>Language Model (LM)</B> ประเมินว่าอะไรน่าจะมาต่อ เช่นหลัง “วันนี้อากาศ” คำว่า “ดี” มาได้บ่อยกว่า “โต๊ะ” มาก ไม่ใช่การค้นคำตอบสำเร็จรูป</>}
        visual={<Predict step="guess" />}
      />
      <Explain
        id="0-005"
        section={LM}
        phase="parts"
        title={<>LLM คือ LM ขนาดใหญ่</>}
        body={<><B>LLM</B> ย่อจาก Large Language Model ข้างในมี <B>parameter</B> คือตัวเลขที่ถูกปรับตอนฝึก จำนวนมหาศาล จึงทำนายได้ดีพอจะตอบคำถาม แปลภาษา และเขียนโค้ด</>}
        visual={<Predict step="large" />}
      />

      {/* ---------------- Token ---------------- */}
      <Topic id="0-006" section={TOKEN} title={<>Token</>} body={<>หน่วยที่โมเดลอ่านและเขียน</>} visual={<Tokens mode="blocks" />} />
      <Explain
        id="0-007"
        section={TOKEN}
        phase="know"
        title={<>โมเดลไม่ได้อ่านทีละคำ</>}
        body={<>ข้อความถูกตัดเป็น <B>token</B> ก่อน token หนึ่งอาจเป็นทั้งคำ บางส่วนของคำ หรือตัวอักษรเดียว เช่น <C>unbelievable</C> ถูกตัดเป็นสามชิ้น</>}
        visual={<Tokens mode="sub" />}
      />
      <Explain
        id="0-008"
        section={TOKEN}
        phase="parts"
        title={<>แต่ละ token คือตัวเลขหนึ่งตัว</>}
        body={<><B>tokenizer</B> ตัดข้อความแล้วแปลงแต่ละ token เป็นหมายเลข และแปลงกลับตอนตอบ โมเดลแต่ละตระกูลใช้ไม่เหมือนกัน</>}
        visual={<Tokens mode="ids" />}
      />
      <Compare
        id="0-009"
        section={TOKEN}
        phase="example"
        title={<>ภาษาไทยใช้ token มากกว่า</>}
        left={<><B>อังกฤษ</B>: ตัวอย่างนี้ 1 คำ = 1 token</>}
        right={<><B>ไทย</B>: คำหนึ่งถูกตัดได้หลายชิ้น</>}
        takeaway={<>ค่าใช้จ่ายและขนาดที่โมเดลรับได้นับเป็น token (<C>o200k_base</C>)</>}
        visual={<Tokens mode="compare" />}
      />

      {/* ---------------- Generation ---------------- */}
      <Topic id="0-010" section={GEN} title={<>สร้างคำตอบทีละ token</>} body={<>ให้คะแนน เลือก ต่อท้าย แล้ววนซ้ำ</>} visual={<Loop step="all" />} />
      <Explain
        id="0-011"
        section={GEN}
        phase="know"
        title={<>คำตอบไม่ได้ออกมาทั้งก้อน</>}
        body={<>โมเดลสร้างทีละ 1 token แล้วต่อท้ายข้อความเดิม เพื่อใช้ทำนายตัวถัดไป นี่คือเหตุที่หน้าแชทแสดงคำตอบไหลออกมาเรื่อย ๆ ได้</>}
        visual={<Loop step="trace" />}
      />
      <Explain
        id="0-012"
        section={GEN}
        phase="parts"
        title={<>1. ให้คะแนน token ถัดไป</>}
        body={<>token ทุกตัวที่เป็นไปได้ได้ <B>ความน่าจะเป็น</B> ตัวที่เข้ากับข้อความข้างหน้าได้คะแนนสูง ตัวที่ไม่เข้าเลยได้เกือบศูนย์</>}
        visual={<Loop step="score" />}
      />
      <Explain
        id="0-013"
        section={GEN}
        phase="parts"
        title={<>2. เลือกมา 1 token แล้วต่อท้าย</>}
        body={<>เลือกหนึ่งตัวตามความน่าจะเป็นนั้น ต่อเข้าไปในข้อความ แล้วคำนวณคะแนนรอบใหม่จากข้อความที่ยาวขึ้น</>}
        visual={<Loop step="append" />}
      />
      <Explain
        id="0-014"
        section={GEN}
        phase="parts"
        title={<>3. หยุดเมื่อจบหรือชนเพดาน</>}
        body={<>หยุดเมื่อได้ token พิเศษที่แปลว่าจบ หรือครบเพดานที่ตั้งไว้ ซึ่งคำตอบจะขาดกลางทาง บางโมเดลใช้ token “คิด” ก่อนตอบด้วย</>}
        visual={<Loop step="stop" />}
      />
      <Explain
        id="0-015"
        section={GEN}
        phase="parts"
        title={<>temperature: กล้าเลือกแค่ไหน</>}
        body={<><B>temperature</B> เป็นค่าที่เราตั้งได้ ค่าต่ำ ตัวที่คะแนนนำถูกเลือกเกือบเสมอ ค่าสูง ตัวรอง ๆ มีโอกาสมากขึ้น ถามเหมือนเดิมจึงตอบต่างกันได้</>}
        visual={<Loop step="temp" />}
      />
      <Compare
        id="0-016"
        section={GEN}
        phase="example"
        title={<>ขอชื่อแมว 20 ครั้ง ผลจริง</>}
        left={<><B>0</B>: ได้ “ส้มจี๊ด” ทั้ง 20 ครั้ง</>}
        right={<><B>1.5</B>: ได้ 11 ชื่อ เช่น “한니발”</>}
        takeaway={<>ทดลองโดยปิดโหมดคิด ค่า 0 ไม่รับประกันว่าได้คำตอบเดิมเสมอ</>}
        visual={<Tally />}
      />

      {/* ---------------- Training ---------------- */}
      <Topic id="0-017" section={TRAIN} title={<>โมเดลเรียนรู้มาอย่างไร</>} body={<>ฝึกให้เสร็จก่อน แล้วค่อยเอามาใช้</>} visual={<Training step="all" />} />
      <Explain
        id="0-018"
        section={TRAIN}
        phase="know"
        title={<>ขั้นแรก: pretraining</>}
        body={<>ให้โมเดลทายส่วนถัดไปของข้อความจริงจำนวนมหาศาล ทายผิดก็ปรับ parameter ได้โมเดลที่เขียนต่อเก่ง แต่ยังไม่เก่งเรื่องทำตามที่เราสั่ง</>}
        visual={<Training step="pretrain" />}
      />
      <Explain
        id="0-019"
        section={TRAIN}
        phase="parts"
        title={<>ขั้นที่สอง: ฝึกให้ทำตามคำสั่ง</>}
        body={<>คนเขียนตัวอย่างคำตอบที่ดีให้โมเดลฝึกตาม แล้วคนจัดอันดับคำตอบของโมเดลเพื่อปรับต่อ ขั้นหลังนี้เรียกว่า <B>RLHF</B></>}
        visual={<Training step="instruct" />}
      />
      <Explain
        id="0-020"
        section={TRAIN}
        phase="parts"
        title={<>ตอนใช้งาน โมเดลไม่ได้เรียนเพิ่ม</>}
        body={<>การคุยไม่เปลี่ยน parameter โมเดลรู้เท่าข้อมูลฝึกถึง <B>training cutoff</B> เรื่องหลังจากนั้นต้องส่งให้ใน prompt</>}
        visual={<Training step="use" />}
      />

      {/* ---------------- Limits ---------------- */}
      <Topic id="0-021" section={LIMIT} title={<>ข้อจำกัดที่ต้องรู้</>} body={<>สี่ข้อ ที่บทต่อ ๆ ไปมาแก้</>} visual={<Limits step="all" />} />
      <Explain
        id="0-022"
        section={LIMIT}
        phase="parts"
        title={<>จำข้ามคำขอไม่ได้</>}
        body={<>แต่ละคำขอผ่าน API แยกกัน โมเดลเห็นเฉพาะสิ่งที่ส่งไปครั้งนั้น หน้าเว็บแชทจำได้เพราะส่งบทสนทนาเก่าไปด้วย เราจะทำแบบเดียวกันใน Part 2</>}
        visual={<Limits step="memory" />}
      />
      <Explain
        id="0-023"
        section={LIMIT}
        phase="parts"
        title={<>context window มีขนาดจำกัด</>}
        body={<><B>context window</B> คือ token สูงสุดต่อครั้ง นับสิ่งที่ส่งรวมกับคำตอบ เกินแล้วได้ error จึงต้องตัดหรือสรุป (Part 23)</>}
        visual={<Limits step="window" />}
      />
      <Explain
        id="0-024"
        section={LIMIT}
        phase="parts"
        title={<>ตอบผิดได้อย่างมั่นใจ</>}
        body={<>แม้ไม่มีข้อมูล โมเดลก็แต่งคำตอบที่ฟังเข้าที่ได้ เรียกว่า <B>hallucination</B> ต้องตรวจ หรือแนบข้อมูลจริงไปด้วย (RAG, Part 59)</>}
        visual={<Limits step="halluc" />}
      />
      <Explain
        id="0-025"
        section={LIMIT}
        phase="parts"
        title={<>ลงมือทำอะไรเองไม่ได้</>}
        body={<>โมเดลสร้างได้แค่ข้อความ ดูนาฬิกาหรือส่งอีเมลเองไม่ได้ ถ้าจะให้ทำ โค้ดของเราต้องทำแทนตามที่โมเดลขอ เรียกว่า <B>tool call</B> (Part 4)</>}
        visual={<Limits step="tools" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Summary
        id="0-026"
        section="Closing"
        title={<>ตอนนี้คุณอธิบายได้แล้ว</>}
        items={[
          <>LLM สร้างข้อความทีละ token</>,
          <>temperature คุมการเลือกตัวรอง</>,
          <>ฝึกก่อนใช้ ตอนใช้ไม่เรียนเพิ่ม</>,
          <>ไม่จำ มีงบ token ผิดได้ ลงมือเองไม่ได้</>,
        ]}
      />
      <Explain
        id="0-027"
        section="Closing"
        title={<>ต่อไป: ส่งคำถามจากโค้ด</>}
        body={<>Part 1 จะเปรียบ LLM เป็น <B>ครัว</B> เราส่งใบสั่ง ซึ่งก็คือ prompt แล้วครัวส่งจานกลับมา ซึ่งก็คือคำตอบ</>}
        visual={<Flow steps={['โค้ดของเรา', 'ครัว (LLM)', 'คำตอบ']} />}
      />
      <Sources
        id="0-028"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://developers.google.com/machine-learning/crash-course/llm/transformers">LLMs: What's a large language model? (Google Machine Learning Crash Course)</A>,
          <A href="https://arxiv.org/abs/2203.02155">Training language models to follow instructions with human feedback (arXiv)</A>,
          <A href="https://arxiv.org/abs/2509.04664">Why Language Models Hallucinate (arXiv)</A>,
          <A href="https://platform.claude.com/docs/en/build-with-claude/context-windows">Context windows (Claude Platform Docs)</A>,
        ]}
      />
    </Deck>
  );
}
