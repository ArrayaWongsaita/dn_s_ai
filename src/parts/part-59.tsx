import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Objectives, Output, Sources, Steps, Summary, Topic } from '../components';
import { Counter, Pieces, Slip } from '../visuals/part-59';
import { listings, meta, outputs, topics } from './part-59.data';

const SCORE = 'ค้นด้วยคำ: keyword score';
const TOPK = 'หยิบ k ใบที่คะแนนสูงสุด';
const ANSWER = 'ตอบจาก context ที่หยิบมา';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part59() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="59-001"
        section="Opening"
        title={<>ค้นเอกสารด้วยคำ แล้วให้ AI ตอบ</>}
        body={<>จบ Part นี้ คุณหยิบการ์ดที่ตรงคำถามด้วยคำ แล้วให้โมเดลตอบจากใบนั้น พร้อมบอกได้ว่าเมื่อไรวิธีนี้พลาด</>}
      />
      <Explain
        id="59-002"
        section="Opening"
        title={<>ครัวตอบได้เท่าที่อยู่ในใบสั่ง</>}
        body={
          <>
            ถาม <C>ลาพักร้อนได้กี่วัน</C> ตรง ๆ ครัวตอบ “อย่างน้อย 6 วันตามกฎหมาย” — แต่คู่มือร้านบอก 10 วัน
          </>
        }
        visual={<Counter step="ask" />}
      />
      <Explain
        id="59-003"
        section="Opening"
        title={<>RAG: ค้นการ์ดที่ตรงก่อน แล้วแนบไปกับคำถาม</>}
        body={
          <>
            เราไม่หวังให้โมเดลรู้เอกสารเรา แต่เลือกข้อความที่เกี่ยวข้องแนบไปในใบสั่ง ให้ตอบจากข้อความนั้น — เรียกว่า{' '}
            <B>RAG</B>
          </>
        }
        visual={<Counter step="cards" />}
      />
      <Objectives
        id="59-004"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>ให้คะแนนการ์ดด้วยคู่ตัวอักษร (bigram)</>,
          <>เรียงคะแนนแล้วตัด <C>k</C> ใบ</>,
          <>ประกอบ prompt ที่มีกฎและ context</>,
          <>บอกได้ว่า keyword พลาดเมื่อใช้คำพ้อง</>,
        ]}
      />

      {/* ---------------- Topic 1: keyword score ---------------- */}
      <Topic
        id="59-005"
        section={SCORE}
        topic="score"
        title={<>ค้นด้วยคำ: keyword score</>}
        body={<>ให้คะแนนการ์ดแต่ละใบว่าตรงกับคำถามแค่ไหน</>}
        visual={<Counter step="score" />}
      />
      <Explain
        id="59-006"
        section={SCORE}
        phase="know"
        title={<>การ์ด 5 ใบ ต้องเลือกให้ถูกใบ</>}
        body={<>คำถามหนึ่งคำถาม การ์ดนโยบาย 5 ใบ งานแรกคือบอกว่าการ์ดใบไหนควรถูกหยิบไปให้ครัว — วัดด้วยคำที่ใช้</>}
        visual={<Counter step="cards" highlight="question" />}
      />
      <Explain
        id="59-007"
        section={SCORE}
        phase="know"
        title={<>ภาษาไทยไม่มีช่องว่าง: วัดด้วยคู่ตัวอักษร</>}
        body={<><B>bigram</B> = คู่ตัวอักษรที่ติดกัน ใช้แทนการตัดคำ เพราะไทยต้องมีพจนานุกรมถึงจะตัดคำได้ — ถามว่าคู่ของคำถามโผล่บนการ์ดกี่คู่</>}
        visual={<Counter step="grams" />}
      />
      <Steps
        id="59-008"
        section={SCORE}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ keywordScore</>}
        items={[<>normalize: เหลือตัวอักษร สระ วรรณยุกต์ เลข</>, <>bigram: คู่ตัวอักษรที่ติดกัน</>, <>นับคู่ของคำถามที่โผล่บนการ์ด</>, <>หารด้วยจำนวนคู่ของคำถาม</>]}
        visual={<Pieces steps={['1 normalize', '2 bigram', '3 นับคู่ที่ตรง', '4 หารด้วยคู่ของคำถาม']} />}
      />
      <Explain
        id="59-009"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 1: normalize เหลือตัวอักษร สระ วรรณยุกต์ เลข</>}
        body={
          <>
            เก็บ <C>{'\\p{L} \\p{M} \\p{N}'}</C> — ต้องมี <C>{'\\p{M}'}</C> ไม่งั้น “ลาพักร้อน” กลายเป็น “ลาพกรอน”
          </>
        }
        visual={<Counter step="grams" highlight="normalize" />}
      />
      <Code
        id="59-010"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 2: bigram ที่ทับกัน</>}
        body={<>18 ตัว → 17 คู่ คู่ที่ i คือตัวที่ i กับ i+1 จึงทับกันทุกตัว คู่สุดท้ายเริ่มที่ตัวที่ 17</>}
        snippet="bigramsCode"
        lines={[[7, 15]]}
      />
      <Explain
        id="59-011"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 3: Set ของการ์ด แล้วนับคู่ที่ตรง</>}
        body={
          <>
            <C>bigrams(chunk)</C> เป็น Set (ตัดคู่ซ้ำ) แล้ว filter เอาคู่ของคำถามที่มีบนการ์ด — ใบที่ 1 ได้ 10 จาก 17
          </>
        }
        visual={<Counter step="grams" highlight="card1" />}
      />
      <Anatomy
        id="59-012"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 4: หารด้วยคู่ของคำถาม</>}
        pieces={[{ text: '10', n: 1 }, { text: ' ÷ ' }, { text: '17', n: 2 }, { text: ' = ' }, { text: '0.59', n: 3 }]}
        items={[<>คู่ของคำถามที่โผล่บนการ์ดใบนี้</>, <>คู่ของคำถามทั้งหมด (17 คู่)</>, <>สัดส่วน 0–1; ตัวหารเป็นของคำถาม</>]}
      />
      <Output
        id="59-013"
        section={SCORE}
        phase="example"
        title={<>ผลจริง: ใบที่ 1 ตรง 10 คู่ ใบ WFH 7 คู่</>}
        body={<>ใบ WFH 0.41 แซงใบลาป่วย 0.35 เพราะใช้คู่ “ได้” “วัน” ร่วมกัน</>}
        snippet="scores"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดใบ [2] [3] [4]</>}
      />
      <Explain
        id="59-014"
        section={SCORE}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดที่สุดของภาษาไทย</>}
        body={<>อีก 2 สไลด์ ไล่ตามภาพทีละช่อง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="59-015"
        section={SCORE}
        phase="watchout"
        title={<>ตัดคำด้วยช่องว่าง: ได้ 0.00 ทุกใบ</>}
        symptom={<>คะแนน 0.00 ทั้งห้าใบ</>}
        cause={<>ไทยไม่เว้นวรรค คำถามทั้งประโยคจึงเป็น token เดียว</>}
        fix={<>ใช้ bigram แทนการตัดคำ</>}
        visual={<Counter step="space" />}
      />
      <Output
        id="59-016"
        section={SCORE}
        phase="watchout"
        title={<>ของจริง: 0.00 ทุกใบ แล้วบังเอิญตอบถูก</>}
        body={<>ทุกใบ 0.00 การเรียงจึงไม่เลือกอะไร — ได้สองใบแรกของเอกสาร</>}
        snippet="spaceSplit"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดใบ [3] [4] [5]</>}
      />

      {/* ---------------- Topic 2: top-k ---------------- */}
      <Topic
        id="59-017"
        section={TOPK}
        topic="topk"
        title={<>หยิบ k ใบที่คะแนนสูงสุด</>}
        body={<>เรียงจากมากไปน้อย แล้วตัดแค่ k ใบ</>}
        visual={<Counter step="cut" />}
      />
      <Explain
        id="59-018"
        section={TOPK}
        phase="know"
        title={<>เอาเฉพาะ k ใบแรก ที่เหลือตัดทิ้ง</>}
        body={<>k คือจำนวนใบที่ส่งต่อ — บทนี้ k = 2 สองใบแรกไปต่อ ใบที่ 3–5 ไม่ถูกส่ง แม้ใบลาป่วย 0.35 จะยังเกี่ยวกับคำถาม</>}
        visual={<Counter step="cut" highlight="cut" />}
      />
      <Steps
        id="59-019"
        section={TOPK}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ top-k</>}
        items={[<>เลือกการ์ด: map → sort → slice (แบบเดียวกับ Part 54)</>, <>ใส่เลข [1] [2] หน้า context</>]}
        visual={<Pieces steps={['1 map → sort → slice', '2 context [1] [2]']} />}
      />
      <Explain
        id="59-020"
        section={TOPK}
        phase="parts"
        title={<>top-k แบบเดียวกับ Part 54: map → sort → slice</>}
        body={
          <>
            การ์ดกลายเป็น <C>{'{ chunk, score }'}</C> · เรียงด้วย <C>b.score - a.score</C> · ตัดด้วย{' '}
            <C>slice(0, k)</C> ที่ k = 2
          </>
        }
        visual={<Counter step="topk" />}
      />
      <Explain
        id="59-021"
        section={TOPK}
        phase="parts"
        title={<>context มีเลข [1] [2] กำกับ</>}
        body={
          <>
            context = ข้อความจากการ์ดที่หยิบมา · ใส่ <C>{"`[${index + 1}] `"}</C> หน้าแต่ละใบแล้ว <C>{'join("\\n")'}</C> — ครัวจึงอ้างถึง “ใบที่ 1” ได้
          </>
        }
        visual={<Counter step="context" />}
      />
      <Example
        id="59-022"
        section={TOPK}
        phase="example"
        title={<>ผลจริง: 0.59 การ์ดลาพักร้อน, 0.41 การ์ด WFH</>}
        body={<>สองใบที่ติด k คือใบที่ตอบได้ กับใบที่ใช้คู่ “ได้” “วัน” ร่วมกันมาก</>}
        snippet="lessonTop"
        lines={[[21, 26]]}
        notice={<>ผลจริงของ lesson 65 · ตัดบรรทัด AI ออก</>}
      />
      <Explain
        id="59-023"
        section={TOPK}
        phase="watchout"
        title={<>ต่อไป: เรียงผิดลำดับ และคำพ้อง</>}
        body={<>อีก 4 สไลด์ · 2 เรื่องพลาดบ่อย</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="59-024"
        section={TOPK}
        phase="watchout"
        title={<>sort กับ slice สลับหรือกลับด้าน</>}
        symptom={<>ได้ 0.59 + 0.35 (สองใบแรก) หรือ 0.24 + 0.24 (สองใบน้อยสุด)</>}
        cause={<>ตัดก่อนเรียง หรือเรียงกลับทาง</>}
        fix={<>sort มากไปน้อยก่อน แล้วค่อย slice</>}
        visual={<Counter step="unsorted" />}
      />
      <Output
        id="59-025"
        section={TOPK}
        phase="watchout"
        title={<>ของจริง: สองใบน้อยสุด → “ไม่พบข้อมูล”</>}
        body={<>ใบที่ถูกอยู่ในกอง แต่ไม่ติดสองใบที่ส่งไป</>}
        snippet="unsorted"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัด AI ของ 2 ใบแรก</>}
      />
      <Error
        id="59-026"
        section={TOPK}
        phase="watchout"
        title={<>keyword เห็นแค่ตัวอักษร ไม่เห็นความหมาย</>}
        symptom={<>ถามด้วยคำอื่นแล้วหาไม่เจอ</>}
        cause={<>คะแนนมาจากคู่ตัวอักษรที่ตรงกันเท่านั้น</>}
        fix={<>ใช้ embeddings (Part 60)</>}
        visual={<Counter step="paraphrase" />}
      />
      <Output
        id="59-027"
        section={TOPK}
        phase="watchout"
        title={<>ของจริง: “หยุดพักผ่อน” → WFH 0.42 นำ 0.32</>}
        body={<>ใบที่ตอบได้ไม่มาก่อน ถ้า k = 1 ก็ไม่ถูกหยิบเลย</>}
        snippet="paraphrase"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: the prompt ---------------- */}
      <Topic
        id="59-028"
        section={ANSWER}
        topic="answer"
        title={<>ตอบจาก context ที่หยิบมา</>}
        body={<>แนบใบที่หยิบได้ + กฎ แล้วให้ครัวตอบ</>}
        visual={<Slip step="rules" />}
      />
      <Explain
        id="59-029"
        section={ANSWER}
        phase="know"
        title={<>การ์ด 2 ใบ + กฎ 2 ข้อ = ใบสั่งใบเดียว</>}
        body={<>ครัวไม่เห็นการ์ดใบอื่น เห็นแค่ที่เราแนบไป — ถ้าไม่แนบกฎ มันจะตอบจากความรู้ทั่วไปของมัน</>}
        visual={<Slip step="context" />}
      />
      <Code
        id="59-030"
        section={ANSWER}
        phase="know"
        title={<>buildRagPrompt ประกอบให้ทั้งใบ</>}
        body={<><C>join("\n")</C> ต่อหกบรรทัด: กฎ · กฎ · บรรทัดว่าง · context · บรรทัดว่าง · คำถาม</>}
        snippet="promptCode"
        lines={[[63, 72]]}
      />
      <Steps
        id="59-031"
        section={ANSWER}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ prompt</>}
        items={[<>กฎ: ใช้ข้อมูลนี้เท่านั้น</>, <>กฎ: ไม่พบ → บอกว่าไม่พบ</>, <>context ที่มีเลข [1] [2]</>, <>บรรทัดคำถามปิดท้าย</>]}
        visual={<Pieces steps={['1 กฎ: ใช้ข้อมูลนี้', '2 กฎ: ไม่พบ→บอก', '3 context [1] [2]', '4 คำถามปิดท้าย']} />}
      />
      <Explain
        id="59-032"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 1: “ใช้ข้อมูลต่อไปนี้เท่านั้น”</>}
        body={<>ประโยคนี้ข้อเดียวที่กั้นครัวไม่ให้ตอบจากอย่างอื่น — เป็นข้อความที่กั้นความรู้ทั่วไปของโมเดล</>}
        visual={<Slip step="rules" highlight="rule1" />}
      />
      <Explain
        id="59-033"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 2: “ถ้าไม่พบ … ให้บอกว่าไม่พบข้อมูล”</>}
        body={<>ให้ครัวมีทางตอบว่า “ไม่มี” ไม่งั้นทางเดียวที่เหลือคือเดา</>}
        visual={<Slip step="rules" highlight="rule2" />}
      />
      <Explain
        id="59-034"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 3: context ที่มีเลข [1] [2]</>}
        body={<>ข้อความจากการ์ดที่หยิบมา ครัวอ้าง “ใบที่ 1” ได้เพราะเราติดเลขไว้</>}
        visual={<Slip step="context" highlight="cards" />}
      />
      <Explain
        id="59-035"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 4: บรรทัด “คำถาม: …” ปิดท้าย</>}
        body={<>คำถามอยู่ท้ายสุดหลังเอกสาร ตามที่ <C>buildRagPrompt</C> ต่อไว้ — ไม่ใช่ต้นใบสั่ง</>}
        visual={<Slip step="context" highlight="question" />}
      />
      <Output
        id="59-036"
        section={ANSWER}
        phase="parts"
        title={<>ใบสั่งที่ประกอบได้จริง</>}
        body={<>เห็นกฎสองข้อบนสุด, context สองใบมีเลขกำกับ, แล้วปิดท้ายด้วยคำถาม</>}
        snippet="prompt"
        notice={<>ผลจริงของ buildRagPrompt</>}
      />
      <Example
        id="59-037"
        section={ANSWER}
        phase="example"
        title={<>ผลจริง: คำตอบมาจากการ์ดใบที่ 1 เท่านั้น</>}
        body={<>ครัวไม่หยิบเรื่อง WFH ในใบที่ 2 มาปน เพราะกฎบอกให้ใช้ข้อมูลที่ให้มา</>}
        snippet="lessonAsk"
        lines={[[31, 39]]}
      />
      <Explain
        id="59-038"
        section={ANSWER}
        phase="watchout"
        title={<>ต่อไป: แนบ context แต่ไม่แนบกฎ</>}
        body={<>อีก 2 สไลด์ ไล่ตามภาพทีละช่อง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="59-039"
        section={ANSWER}
        phase="watchout"
        title={<>ไม่มีกฎ → ครัวตอบจากความรู้ทั่วไป (6 วัน)</>}
        symptom={<>ถามด้วยคำว่า “ตามกฎหมายแรงงาน” ได้ 6 วัน</>}
        cause={<>ไม่มีกฎห้าม และการ์ดสองใบไม่มีคำตอบ</>}
        fix={<>ใส่ 2 กฎของ <C>buildRagPrompt</C></>}
        visual={<Slip step="norules" />}
      />
      <Output
        id="59-040"
        section={ANSWER}
        phase="watchout"
        title={<>ของจริง: context เดียวกัน ต่างกันแค่กฎ</>}
        body={<>การ์ดไม่มีคำตอบ · ไม่มีกฎ → 6 วัน · มีกฎ → ไม่พบข้อมูล</>}
        snippet="norule"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัด “ไม่มี context” ออก</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="59-041"
        section="Closing"
        title={<>keyword หรือ embeddings</>}
        left={<>ตรงตัวอักษร เร็ว แต่พลาดคำพ้อง (0.42 &gt; 0.32)</>}
        right={<>เทียบความหมาย ไม่ต้องตรงคำ ต้อง embed (Part 60)</>}
        takeaway={<>คำตรงกัน: keyword · คำพ้อง: embeddings</>}
      />
      <Summary
        id="59-042"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ให้คะแนนการ์ดด้วย bigram</>,
          <>เรียงแล้วตัด <C>k</C> ใบ</>,
          <>ประกอบ prompt ที่มีกฎ + context</>,
          <>รู้ว่า keyword พลาดที่คำพ้อง</>,
          <>ต่อไป Part 60: ค้นด้วย embeddings</>,
        ]}
      />
      <Sources
        id="59-043"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <><A href="https://arxiv.org/abs/2005.11401">Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks — arXiv</A></>,
          <><A href="https://en.wikipedia.org/wiki/Thai_script">Thai script (ไม่มีช่องว่างระหว่างคำ) — Wikipedia</A></>,
          <><A href="https://unicode-org.github.io/icu/userguide/boundaryanalysis/break-rules.html">Break Rules (ภาษาไทยใช้พจนานุกรมแบ่งคำ) — ICU User Guide</A></>,
          <><A href="https://www.unicode.org/reports/tr44/">General Category Values (Mn = Mark) — Unicode Standard Annex #44</A></>,
          <><A href="https://en.wikipedia.org/wiki/N-gram">n-gram และ bigram — Wikipedia</A></>,
          <><A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort">Array.prototype.sort</A> · <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice">Array.prototype.slice — MDN</A></>,
          <><A href="https://www.elastic.co/what-is/semantic-search">Semantic search vs keyword search — Elastic</A></>,
        ]}
      />
    </Deck>
  );
}
