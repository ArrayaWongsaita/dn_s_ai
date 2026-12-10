import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { Ask, Choice, Pairs, Slip } from '../visuals/part-59';
import { listings, meta, outputs, topics } from './part-59.data';

const SCORE = 'ค้นด้วยคำ: ให้คะแนนการ์ด';
const TOPK = 'หยิบ k ใบที่คะแนนสูงสุด';
const ANSWER = 'ตอบจาก context ที่หยิบมา';

export default function Part59() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="59-001"
        section="Opening"
        title={<>ค้นเอกสารด้วยคำ แล้วให้ AI ตอบ</>}
        body={<>จบ Part นี้ คุณจะให้คะแนนการ์ดด้วยคู่ตัวอักษร หยิบสองใบที่ตรงที่สุด แล้วให้โมเดลตอบจากใบนั้น</>}
      />
      <Explain
        id="59-002"
        section="Opening"
        title={<>ครัว (LLM) ตอบได้เท่าที่อยู่ในใบสั่ง</>}
        body={
          <>
            ถาม <C>ลาพักร้อนได้กี่วัน</C> ครัวตอบ 6 วันตามกฎหมาย — แต่คู่มือร้านบอก 10 วัน เพราะครัวไม่เคยเห็นคู่มือ
          </>
        }
        visual={<Ask step="direct" />}
      />
      <Explain
        id="59-003"
        section="Opening"
        title={<>RAG: ค้นการ์ดที่ตรงก่อน แล้วแนบไปกับคำถาม</>}
        body={<>เราไม่หวังให้โมเดลจำเอกสารเรา แต่ค้นข้อความที่เกี่ยวข้องแล้วแนบไปในใบสั่ง วิธีนี้เรียกว่า <B>RAG</B></>}
        visual={<Ask step="rag" />}
      />
      <Objectives
        id="59-004"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>ให้คะแนนการ์ดด้วย bigram</>,
          <>เรียงคะแนนแล้วตัด <C>k</C> ใบ</>,
          <>ประกอบใบสั่งที่มีกฎและข้อความที่ค้นได้</>,
          <>บอกได้ว่าการค้นด้วยคำพลาดเมื่อใช้คำพ้อง</>,
        ]}
      />

      {/* ---------------- Topic 1: keyword score ---------------- */}
      <Topic
        id="59-005"
        section={SCORE}
        topic="score"
        title={<>ค้นด้วยคำ: ให้คะแนนการ์ด</>}
        body={<>การ์ดห้าใบ หนึ่งคำถาม — ใบไหนตรงที่สุด?</>}
        visual={<Choice step="cards" />}
      />
      <Explain
        id="59-006"
        section={SCORE}
        phase="know"
        title={<>ภาษาไทยไม่มีช่องว่าง: วัดด้วยคู่ตัวอักษร</>}
        body={<>bigram คือคู่ตัวอักษรที่ติดกัน ใช้แทนการตัดคำ เพราะไทยต้องมีพจนานุกรมถึงจะตัดคำได้</>}
        visual={<Pairs step="bigrams" />}
      />
      <Code
        id="59-007"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 1: normalize เหลือตัวอักษร สระ วรรณยุกต์ เลข</>}
        body={
          <>
            เก็บ <C>{'\\p{L} \\p{M} \\p{N}'}</C> — ต้องมี <C>{'\\p{M}'}</C> ไม่งั้น “ลาพักร้อน” กลายเป็น “ลาพกรอน”
          </>
        }
        snippet="bigramsCode"
        lines={[[7, 9]]}
        highlight={[[9, 9]]}
      />
      <Code
        id="59-008"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 2: bigram ที่ทับกัน</>}
        body={<>18 ตัวได้ 17 คู่ คู่ที่ i คือตัวที่ i กับ i+1 จึงทับกันทุกตัว</>}
        snippet="bigramsCode"
        lines={[[11, 14]]}
        highlight={[[13, 13]]}
      />
      <Explain
        id="59-009"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 3: Set ของการ์ด แล้วนับคู่ที่ตรง</>}
        body={
          <>
            <C>bigrams(chunk)</C> เป็น Set (ตัดคู่ซ้ำ) แล้วนับคู่ของคำถามที่การ์ดมี — ใบที่ 1 ตรง 10 จาก 17
          </>
        }
        visual={<Pairs step="match" />}
      />
      <Anatomy
        id="59-010"
        section={SCORE}
        phase="parts"
        title={<>ชิ้นที่ 4: หารด้วยคู่ของคำถาม</>}
        body={<>การ์ดที่แชร์คู่กับคำถามมาก จะได้คะแนนสูง</>}
        pieces={[{ text: '10', n: 1 }, { text: ' ÷ ' }, { text: '17', n: 2 }, { text: ' = ' }, { text: '0.59', n: 3 }]}
        items={[<>คู่ที่เจอบนการ์ดใบนี้</>, <>คู่ของคำถามทั้งหมด (17)</>, <>สัดส่วน 0–1</>]}
      />
      <Code
        id="59-011"
        section={SCORE}
        phase="parts"
        title={<>ทั้งฟังก์ชัน: keywordScore</>}
        body={<>Set ตัดคู่ซ้ำก่อนนับ แล้วหารด้วยจำนวนคู่ของคำถาม</>}
        snippet="bigramsCode"
        lines={[[18, 24]]}
        highlight={[[20, 21]]}
      />
      <Output
        id="59-012"
        section={SCORE}
        phase="example"
        title={<>ผลจริง: ใบที่ 1 ตรง 10 คู่ ใบ WFH 7 คู่</>}
        body={<>ใบ WFH 0.41 แซงใบลาป่วย 0.35 เพราะใช้คู่ “ได้” “วัน” ร่วมกัน</>}
        snippet="scores"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดใบ [2] [3] [4]</>}
      />
      <Error
        id="59-013"
        section={SCORE}
        phase="watchout"
        title={<>ตัดคำด้วยช่องว่าง: ได้ 0.00 ทุกใบ</>}
        symptom={<>คะแนน 0.00 ทั้งห้าใบ</>}
        cause={<>ไทยไม่เว้นวรรค คำถามทั้งประโยคจึงเป็น token เดียว</>}
        fix={<>ใช้ bigram แทนการตัดคำ</>}
        visual={<Choice step="space" />}
      />
      <Output
        id="59-014"
        section={SCORE}
        phase="watchout"
        title={<>ของจริง: 0.00 ทุกใบ แล้วบังเอิญถูก</>}
        body={<>ทุกใบ 0.00 การเรียงจึงไม่เลือกอะไร — สองใบแรกของไฟล์บังเอิญมีคำตอบ</>}
        snippet="spaceSplit"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดใบ [3] [4] [5]</>}
      />

      {/* ---------------- Topic 2: top-k ---------------- */}
      <Topic
        id="59-015"
        section={TOPK}
        topic="topk"
        title={<>หยิบ k ใบที่คะแนนสูงสุด</>}
        body={<>เรียงจากมากไปน้อย แล้วตัดแค่ k ใบ</>}
        visual={<Choice step="sorted" />}
      />
      <Explain
        id="59-016"
        section={TOPK}
        phase="know"
        title={<>เอาเฉพาะ k ใบแรก ที่เหลือตัดทิ้ง</>}
        body={<>k คือจำนวนใบที่ส่งต่อ — บทนี้ k = 2 สองใบแรกไปต่อ แม้ใบลาป่วย 0.35 จะยังเกี่ยวกับคำถาม</>}
        visual={<Choice step="cut" />}
      />
      <Code
        id="59-017"
        section={TOPK}
        phase="parts"
        title={<>ชิ้นที่ 1: map → sort → slice</>}
        body={
          <>
            แบบ Part 54 — การ์ดกลายเป็น <C>{'{ chunk, score }'}</C> · เรียงด้วย <C>b.score - a.score</C> · ตัดด้วย <C>slice(0, k)</C> ที่ k = 2
          </>
        }
        snippet="lessonTop"
        lines={[[21, 24]]}
        highlight={[[23, 23]]}
      />
      <Code
        id="59-018"
        section={TOPK}
        phase="parts"
        title={<>ชิ้นที่ 2: ใส่เลข [1] [2] หน้าข้อความที่หยิบมา</>}
        body={
          <>
            ข้อความสองใบนี้คือ <B>context</B> — ใส่ <C>{'[index + 1]'}</C> หน้าแต่ละใบแล้ว <C>join('\n')</C>
          </>
        }
        snippet="lessonTop"
        lines={[[31, 33]]}
        highlight={[[32, 32]]}
      />
      <Output
        id="59-019"
        section={TOPK}
        phase="example"
        title={<>ผลจริง: 0.59 การ์ดลาพักร้อน, 0.41 การ์ด WFH</>}
        body={<>สองใบที่ติด k คือใบที่ตอบได้ กับใบที่ใช้คู่ “ได้” “วัน” ร่วมกันมาก</>}
        snippet="lessonTop"
        notice={<>ผลจริงของ lesson 65</>}
      />
      <Error
        id="59-020"
        section={TOPK}
        phase="watchout"
        title={<>slice ก่อน sort: ได้สองใบแรกของไฟล์</>}
        symptom={<>ได้ 0.59 + 0.35 ไม่ใช่สองใบที่สูงสุด</>}
        cause={<>ตัดก่อนเรียง ลำดับจึงเป็นลำดับในไฟล์</>}
        fix={<>sort มากไปน้อยก่อน แล้วค่อย slice</>}
        visual={<Choice step="unsorted" />}
      />
      <Output
        id="59-021"
        section={TOPK}
        phase="watchout"
        title={<>ของจริง: เรียงกลับด้าน → ไม่พบข้อมูล</>}
        body={<>slice ก่อน sort ได้ 0.59 + 0.35 · sort กลับด้านได้ 0.24 + 0.24</>}
        snippet="unsorted"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัด AI ของ 2 ใบแรก</>}
      />
      <Error
        id="59-022"
        section={TOPK}
        phase="watchout"
        title={<>การค้นด้วยคำเห็นแค่ตัวอักษร ไม่เห็นความหมาย</>}
        symptom={<>การ์ดที่ตอบได้ไม่มาก่อน</>}
        cause={<>คะแนนมาจากคู่ตัวอักษรที่ตรงกันเท่านั้น</>}
        fix={<>ใช้ embeddings (Part 60)</>}
        visual={<Choice step="paraphrase" />}
      />
      <Output
        id="59-023"
        section={TOPK}
        phase="watchout"
        title={<>ของจริง: “หยุดพักผ่อน” → WFH 0.42 นำ 0.32</>}
        body={<>ใบที่ตอบได้ไม่มาก่อน — k = 1 ไม่ถูกหยิบ, k = 2 รอดเพราะอยู่อันดับสอง</>}
        snippet="paraphrase"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 3: the prompt ---------------- */}
      <Topic
        id="59-024"
        section={ANSWER}
        topic="answer"
        title={<>ตอบจาก context ที่หยิบมา</>}
        body={<>แนบการ์ดที่ค้นได้ + กฎ แล้วให้ครัวตอบ</>}
        visual={<Slip step="cards" />}
      />
      <Explain
        id="59-025"
        section={ANSWER}
        phase="know"
        title={<>การ์ด 2 ใบ + กฎ 2 ข้อ = ใบสั่งใบเดียว</>}
        body={<>ครัวไม่เห็นการ์ดใบอื่น เห็นแค่ที่เราแนบไป — ถ้าไม่แนบกฎ มันจะตอบจากความรู้ทั่วไป</>}
        visual={<Slip step="context" />}
      />
      <Code
        id="59-026"
        section={ANSWER}
        phase="know"
        title={<>buildRagPrompt ประกอบให้ทั้งใบ</>}
        body={<>join ด้วยบรรทัดใหม่: กฎ · กฎ · บรรทัดว่าง · context · บรรทัดว่าง · คำถาม</>}
        snippet="promptCode"
        lines={[[63, 72]]}
        highlight={[[65, 66]]}
      />
      <Explain
        id="59-027"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 1: “ใช้ข้อมูลต่อไปนี้เท่านั้น”</>}
        body={<>ประโยคนี้ประโยคเดียวที่กันครัวไม่ให้ตอบจากอย่างอื่น — ตัดความรู้ทั่วไปของโมเดลออก</>}
        visual={<Slip step="context" highlight="rule1" />}
      />
      <Explain
        id="59-028"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 2: “ถ้าไม่พบ ให้บอกว่าไม่พบข้อมูล”</>}
        body={<>ให้ครัวมีทางตอบว่าไม่มี ไม่งั้นทางเดียวที่เหลือคือเดา</>}
        visual={<Slip step="context" highlight="rule2" />}
      />
      <Explain
        id="59-029"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 3: context ที่มีเลข [1] [2]</>}
        body={<>ข้อความจากการ์ดที่หยิบมา ครัวอ้างถึงใบที่ 1 ได้เพราะเราติดเลขไว้</>}
        visual={<Slip step="context" highlight="cards" />}
      />
      <Explain
        id="59-030"
        section={ANSWER}
        phase="parts"
        title={<>ชิ้นที่ 4: บรรทัดคำถามปิดท้าย</>}
        body={<>buildRagPrompt วางคำถามไว้ท้ายสุดหลังเอกสาร — บรรทัดสุดท้ายคือสิ่งที่ครัวต้องตอบ</>}
        visual={<Slip step="context" highlight="question" />}
      />
      <Output
        id="59-031"
        section={ANSWER}
        phase="example"
        title={<>ใบสั่งที่ประกอบได้จริง</>}
        body={<>เห็นกฎสองข้อบนสุด, context สองใบมีเลขกำกับ, แล้วปิดท้ายด้วยคำถาม</>}
        snippet="prompt"
        notice={<>ผลจริงของ buildRagPrompt</>}
      />
      <Example
        id="59-032"
        section={ANSWER}
        phase="example"
        title={<>ผลจริง: คำตอบมาจากการ์ดใบที่ 1 เท่านั้น</>}
        body={<>ครัวไม่หยิบเรื่อง WFH ในใบที่ 2 มาปน เพราะกฎบอกให้ใช้ข้อมูลที่ให้มา</>}
        snippet="lessonAsk"
        lines={[[31, 39]]}
        highlight={[[36, 36]]}
        notice={<>ผลจริงของ lesson 65</>}
      />
      <Error
        id="59-033"
        section={ANSWER}
        phase="watchout"
        title={<>ไม่มีกฎ → ครัวตอบจากความรู้ทั่วไป</>}
        symptom={<>ถามว่า “ตามกฎหมายแรงงาน” ได้ 6 วัน</>}
        cause={<>ไม่มีการ์ดที่มีคำตอบ และไม่มีกฎห้าม</>}
        fix={<>ใส่ 2 กฎของ buildRagPrompt</>}
        visual={<Slip step="norules" />}
      />
      <Output
        id="59-034"
        section={ANSWER}
        phase="watchout"
        title={<>ของจริง: context เดียวกัน ต่างกันแค่กฎ</>}
        body={<>การ์ดสองใบไม่มีคำตอบ · ไม่มีกฎ → 6 วัน · มีกฎ → ไม่พบ</>}
        snippet="norule"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัด “ไม่มี context” ออก</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="59-035"
        section="Closing"
        title={<>keyword หรือ embeddings</>}
        left={<>ตรงตัวอักษร เร็ว แต่พลาดคำพ้อง (0.42 &gt; 0.32)</>}
        right={<>เทียบความหมาย ต้อง embed (Part 60)</>}
        takeaway={<>คำตรงกัน: keyword · คำพ้อง: embeddings</>}
      />
      <Summary
        id="59-036"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ให้คะแนนการ์ดด้วย bigram</>,
          <>เรียงแล้วตัด <C>k</C> ใบ</>,
          <>ประกอบใบสั่งที่มีกฎ + context</>,
          <>รู้ว่าการค้นด้วยคำพลาดที่คำพ้อง</>,
          <>ต่อไป Part 60: ค้นด้วย embeddings</>,
        ]}
      />
      <Sources
        id="59-037"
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
