import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { MenuMap, RankList, Rulers, SlotMath } from '../visuals/part-54';
import { listings, meta, outputs, topics } from './part-54.data';

const COSINE = 'cosine: วัดมุมระหว่างสองลูกศร';
const DOT = 'dot: คูณแล้วบวก ไม่หาร';
const L2 = 'L2: วัดระยะทางตรง';
const NORM = 'normalize: ทำให้สามสูตรให้คำตอบเดียวกัน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const EXPERIMENT = 'ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part54() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="54-001"
        section="Opening"
        title={<>วัดว่าสองข้อความใกล้กันแค่ไหน</>}
        body={<>จบ Part นี้ คุณแปลง "ใกล้กันแค่ไหน" เป็นเลขตัวเดียวได้ และรู้ว่าเลขนั้นบอกอะไรและไม่บอกอะไร</>}
      />
      <Explain
        id="54-002"
        section="Opening"
        title={<>Part 53: ข้อความกลายเป็นแถวตัวเลข</>}
        body={<>หนึ่งประโยคคือเวกเตอร์ 1,024 ตัวเลข ความหมายใกล้กันคืออยู่ใกล้กัน — แต่ยังไม่รู้ว่าใกล้แค่ไหน</>}
        visual={<MenuMap step="intro" />}
      />
      <Explain
        id="54-003"
        section="Opening"
        title={<>แต่ "ใกล้" ยังไม่มีตัวเลขให้ใช้</>}
        body={<>สองลูกศรอยู่ตรงหน้า ต้องมีสูตรที่ย่อสองลูกศรเหลือเลขตัวเดียว — มีสามสูตรที่เจอบ่อย</>}
        visual={<MenuMap step="vectors" />}
      />

      {/* ---------------- cosine ---------------- */}
      <Topic id="54-004" section={COSINE} topic="cosine" title={<>cosine: วัดมุมระหว่างสองลูกศร</>} body={<>สูตรที่คนใช้กับข้อความมากที่สุด</>} visual={<MenuMap step="angle" />} />
      <Explain
        id="54-005"
        section={COSINE}
        phase="know"
        title={<>cosine คือ cos ของมุมระหว่างลูกศร</>}
        body={<>1 = ชี้ทางเดียวกัน, 0 = ตั้งฉาก (ไม่เกี่ยวกัน), −1 = ชี้ตรงข้าม — มุมยิ่งเล็ก เลขยิ่งใกล้ 1</>}
        visual={<MenuMap step="angle" mark="value" />}
      />
      <Code
        id="54-006"
        section={COSINE}
        phase="know"
        title={<>สูตรทั้งหมดอยู่ในบรรทัดเดียว</>}
        body={<>ฟังก์ชันที่ใช้ตลอดคอร์ส วนช่องทั้ง 1,024 สองรอบ (ตัวเศษ กับความยาว) แล้วหารครั้งเดียว</>}
        snippet="service"
        lines={[[22, 34]]}
        highlight={[[33, 33]]}
      />
      <Explain
        id="54-007"
        section={COSINE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ cosine</>}
        body={<>ตัวเศษ (ผลคูณแล้วบวก), ตัวส่วน (ความยาวสองลูกศร), แล้วหารกัน</>}
        visual={<Flow steps={['dot', 'ความยาว', 'หาร']} />}
      />
      <Explain
        id="54-008"
        section={COSINE}
        phase="parts"
        title={<>ชิ้นที่ 1: คูณทีละช่องแล้วบวก</>}
        body={<><C>a[0]×b[0] + a[1]×b[1] + …</C> ครบ 1,024 ช่อง ได้เลขตัวเดียว เรียก <B>dot product</B></>}
        visual={<SlotMath />}
      />
      <Explain
        id="54-009"
        section={COSINE}
        phase="parts"
        title={<>ชิ้นที่ 2: ตัวส่วนคือความยาวของแต่ละลูกศร</>}
        body={<>norm = รากที่สองของผลบวกช่องยกกำลังสอง เวกเตอร์ของโมเดลยาว 1 อยู่แล้ว จึงหารได้เลย</>}
        visual={<MenuMap step="lengths" />}
      />
      <Anatomy
        id="54-010"
        section={COSINE}
        phase="parts"
        title={<>ชิ้นที่ 3: หารกันแล้วเหลือแต่มุม</>}
        body={<>หารด้วยความยาวทั้งสองตัดขนาดทิ้ง เหลือแค่มุม — dot เดี่ยว ๆ ยังปนความยาวอยู่</>}
        pieces={[
          { text: 'return ' },
          { text: 'dot', n: 1 },
          { text: ' / ' },
          { text: '(Math.sqrt(normA)', n: 2 },
          { text: ' * ' },
          { text: 'Math.sqrt(normB))', n: 3 },
          { text: ';' },
        ]}
        items={[<>ตัวเศษ: ผลคูณของทุกช่อง</>, <>ความยาวของ a</>, <>ความยาวของ b</>]}
      />
      <Explain
        id="54-011"
        section={COSINE}
        phase="parts"
        title={<>ของจริง: สี่คู่วิ่งอยู่แถบ 0.731–0.838</>}
        body={<>ทั้งสี่คู่วางในแถบแคบ 0.731–0.838 ไม่มีคู่ไหนแตะ 1 หรือ 0 — ตัวเลขจึงไม่ได้บอกว่าเกี่ยวกันแค่ไหน</>}
        visual={<Rulers mode="spread" />}
      />
      <Code
        id="54-012"
        section={COSINE}
        phase="example"
        title={<>ลูปเดียวจับทั้งสามสูตร</>}
        body={<>embed ครั้งเดียว แล้ววน 4 ประโยค คำนวณ cosine, dot, L2 ในลูปเดียว</>}
        snippet="lesson"
        lines={[[37, 37], [42, 46]]}
      />
      <Output
        id="54-013"
        section={COSINE}
        phase="example"
        title={<>ตารางที่ได้จากลูปนั้น</>}
        body={<>คอลัมน์ cosine คือของหัวข้อนี้ — lesson พิมพ์ dot กับ L2 แค่ 1 ตำแหน่ง</>}
        snippet="lesson"
      />
      <Explain
        id="54-014"
        section={COSINE}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดกับ cosine</>}
        body={<>อีกสองสไลด์ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="54-015"
        section={COSINE}
        phase="watchout"
        title={<>0.767 ไม่ได้แปลว่าใกล้ 77%</>}
        symptom={<>ตั้งเกณฑ์ 0.75 ยังเก็บประโยคฝนตกไว้</>}
        cause={<>cosine ไม่ใช่เปอร์เซ็นต์</>}
        fix={<>เรียงแล้วเลือก k ตัวแรกแทน</>}
        visual={<Rulers mode="threshold" />}
      />
      <Output
        id="54-016"
        section={COSINE}
        phase="watchout"
        title={<>ของจริง: เกณฑ์ 0.75 เก็บฝนตกไว้</>}
        body={<>สามประโยคผ่านเกณฑ์ รวมประโยคที่ไม่เกี่ยวกับอาหารเลย</>}
        notice={<>{EXPERIMENT}</>}
        snippet="thresholdRun"
      />

      {/* ---------------- dot ---------------- */}
      <Topic id="54-017" section={DOT} topic="dot" title={<>dot: คูณแล้วบวก ไม่หาร</>} body={<>อีกสูตรที่เจอในโค้ดและใน index</>} visual={<MenuMap step="dot" />} />
      <Explain
        id="54-018"
        section={DOT}
        phase="know"
        title={<>dot คือ cosine ที่ยังไม่หาร</>}
        body={<>คูณทีละช่องแล้วบวกเหมือนกัน แต่ไม่หารด้วยความยาว จึงโตตามทั้งมุมและความยาว ไม่มีเพดาน</>}
        visual={<MenuMap step="dot" mark="value" />}
      />
      <Example
        id="54-019"
        section={DOT}
        phase="example"
        title={<>dot จริงของ 4 ประโยค</>}
        body={<>ออกมาเท่ากับคอลัมน์ cosine เพราะเวกเตอร์ยาว 1 — ทำไมเป็นอย่างนั้นอยู่ในหัวข้อสุดท้าย</>}
        notice={<>{EXPERIMENT}</>}
        snippet="dotRun"
        lines={[[17, 17], [20, 22]]}
      />
      <Explain
        id="54-020"
        section={DOT}
        phase="watchout"
        title={<>ต่อไป: จุดที่ dot พาไปผิด</>}
        body={<>อีกสองสไลด์ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="54-021"
        section={DOT}
        phase="watchout"
        title={<>dot กับเวกเตอร์ยาวไม่เท่ากัน: ตัวยาวชนะ</>}
        symptom={<>แมวทิศเดิมแต่ยาว 4 เท่า ได้ 2.926 ชนะพิซซ่า 0.838</>}
        cause={<>dot ไม่หารด้วยความยาว</>}
        fix={<>normalize ก่อน แล้ว dot = cosine</>}
        visual={<MenuMap step="dot" mark="long" />}
      />
      <Output
        id="54-022"
        section={DOT}
        phase="watchout"
        title={<>ของจริง: เรียงด้วย dot แมวชนะ</>}
        body={<>cosine ยังบอกว่าพิซซ่าใกล้กว่า แต่ dot สวนทาง</>}
        notice={<>{EXPERIMENT}</>}
        snippet="lengthRun"
      />

      {/* ---------------- L2 ---------------- */}
      <Topic id="54-023" section={L2} topic="l2" title={<>L2: วัดระยะทางตรง</>} body={<>ลากเส้นตรงจากปลายลูกศรหนึ่งไปอีกปลาย</>} visual={<MenuMap step="l2" />} />
      <Explain
        id="54-024"
        section={L2}
        phase="know"
        title={<>L2 คือความยาวของเส้นตรงระหว่างปลายลูกศร</>}
        body={<>ผลต่างทีละช่อง ยกกำลังสอง บวกกัน แล้วถอดราก — 0 = เวกเตอร์เดียวกัน จึงอ่านว่า "น้อย = ใกล้"</>}
        visual={<MenuMap step="l2" mark="value" />}
      />
      <Explain
        id="54-025"
        section={L2}
        phase="parts"
        title={<>อ่านให้ถูกทาง: cosine มาก = ใกล้, L2 น้อย = ใกล้</>}
        body={<>cosine กับ dot เป็นคะแนนความใกล้ ส่วน L2 เป็นระยะทาง ตัวเลขชุดเดียวกันจึงต้องอ่านกลับทาง</>}
        visual={<Rulers mode="directions" />}
      />
      <Example
        id="54-026"
        section={L2}
        phase="example"
        title={<>L2 จริงของ 4 ประโยค</>}
        body={<>พิซซ่าใกล้สุด 0.568 แมวไกลสุด 0.733 — เรียงตรงกับที่ cosine บอก</>}
        notice={<>{EXPERIMENT}</>}
        snippet="l2Run"
        lines={[[20, 20], [23, 25]]}
      />
      <Explain
        id="54-027"
        section={L2}
        phase="watchout"
        title={<>ต่อไป: จุดที่ L2 พาไปผิด</>}
        body={<>อีกสองสไลด์ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="54-028"
        section={L2}
        phase="watchout"
        title={<>เรียง L2 จากมากไปน้อย ได้ตัวไกลสุด</>}
        symptom={<>โค้ดตอบ "แมว" ทั้งที่ถามเรื่องอาหาร</>}
        cause={<>L2 เป็นระยะทาง ไม่ใช่คะแนน</>}
        fix={<><C>sort((a, b) =&gt; a.l2 - b.l2)</C> สำหรับระยะ หรือกลับทางสำหรับ cosine</>}
        visual={<MenuMap step="l2" mark="flipped" />}
      />
      <Output
        id="54-029"
        section={L2}
        phase="watchout"
        title={<>ของจริง: คำตอบที่โค้ดเลือก</>}
        body={<>ไล่ L2 จากมากไปน้อยแล้วหยิบตัวแรก ได้แมว 0.7328</>}
        notice={<>{EXPERIMENT}</>}
        snippet="sortRun"
      />

      {/* ---------------- normalize ---------------- */}
      <Topic id="54-030" section={NORM} topic="normalize" title={<>normalize: ทำให้สามสูตรให้คำตอบเดียวกัน</>} body={<>ทำไมตัวเลขสามตัวเรียงได้เหมือนกัน</>} visual={<MenuMap step="unit" />} />
      <Explain
        id="54-031"
        section={NORM}
        phase="know"
        title={<>ถ้าทุกลูกศรยาว 1 สามสูตรเรียงเหมือนกัน</>}
        body={<>cosine = dot ตรง ๆ และ L2² = 2 − 2·cos → L2 ลดลงเมื่อ cos เพิ่ม ลำดับจึงเท่ากัน</>}
        visual={<MenuMap step="unit" mark="value" />}
      />
      <Output
        id="54-032"
        section={NORM}
        phase="know"
        title={<>ของจริง: norm 1.000000</>}
        body={<>ทุกเวกเตอร์ยาว 1, cos กับ dot ต่างกันไม่ถึง 3e-8, L2² = 2−2cos ทุกคู่</>}
        notice={<>{EXPERIMENT} — ตัดด้วย ⋯</>}
        snippet="normRun"
      />
      <Explain
        id="54-033"
        section={NORM}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นที่เอาไปใช้จริง</>}
        body={<>normalize กับ top-k คือสองชิ้นที่เอาไปใช้ต่อ — ตาราง sqlite-vec ใน Part 56–57 วัดระยะ L2 ให้</>}
        visual={<Flow steps={['normalize', 'top-k']} />}
      />
      <Explain
        id="54-034"
        section={NORM}
        phase="parts"
        title={<>ชิ้นที่ 1: normalize = หารด้วยความยาว</>}
        body={<>หารทุกช่องด้วยความยาว ให้ลูกศรยาว 1 — บางที่เก็บเวกเตอร์ต้องการแบบนี้ แต่ L2 ไม่ต้อง normalize ก็จัดลำดับได้</>}
        visual={<MenuMap step="normalize" />}
      />
      <Explain
        id="54-035"
        section={NORM}
        phase="parts"
        title={<>ชิ้นที่ 2: top-k — เรียงแล้วตัด k ตัว</>}
        body={<>เรียงจากมากไปน้อยแล้ว <C>slice(0, k)</C> แทนการตั้ง threshold ตายตัว</>}
        visual={<RankList />}
      />
      <Example
        id="54-036"
        section={NORM}
        phase="example"
        title={<>top-2 จริงของคำถามนี้</>}
        body={<>พิซซ่ากับร้านอาหารอิตาเลียน — สองประโยคที่ตอบคำถามนี้ตรงที่สุด</>}
        notice={<>{EXPERIMENT}</>}
        snippet="topkRun"
        lines={[[20, 21], [23, 25]]}
      />
      <Error
        id="54-037"
        section={NORM}
        phase="watchout"
        title={<>คนละมิติ: cosine ออกมาเป็น NaN</>}
        symptom={<>NaN ทุกแถว แต่โค้ดยังคืนคำตอบ</>}
        cause={<>query 1024 มิติเจอของ 768 มิติ</>}
        fix={<>ใช้มิติเดียวกับ index — sqlite-vec ไม่ยอมรับ (ใช้จริง Part 56–57)</>}
        blocks={[outputs.dimRun]}
        visual={<MenuMap step="unit" mark="nan" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="54-038"
        section="Closing"
        title={<>เลือกสูตรไหนดี</>}
        left={<><B>cosine / dot</B>: มาก = ใกล้</>}
        right={<><B>L2</B>: น้อย = ใกล้ — ตาราง sqlite-vec ใน Part 56–57 ใช้ตัวนี้ (Part 50 ตั้ง cosine)</>}
        takeaway={<>เวกเตอร์ยาว 1 แล้วให้ลำดับเดียวกัน (ใช้จริงใน Part 56–57)</>}
      />
      <Summary
        id="54-039"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>วัด cosine/dot/L2</>,
          <>อ่านทิศทางให้ถูก</>,
          <>normalize ทำให้เสมอ</>,
          <>top-k แทน threshold</>,
          <>แผนที่เมนูเป็นภาพย่อ</>,
          <>ต่อไป Part 55: ตัดเอกสารเป็นท่อน</>,
        ]}
      />
      <Sources
        id="54-040"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html">scikit-learn: cosine_similarity = dot หารด้วยความยาวสองเวกเตอร์ (scikit-learn.org)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/api-reference.html">sqlite-vec: API reference (vec_distance_L2, vec_normalize) (alexgarcia.xyz)</A>,
          <A href="https://platform.openai.com/docs/api-reference/embeddings/object">OpenAI API reference: embedding vector (ความยาวขึ้นกับโมเดล) (platform.openai.com)</A>,
        ]}
      />
    </Deck>
  );
}
