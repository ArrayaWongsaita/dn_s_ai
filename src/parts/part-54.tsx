import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { DimRows, DotBars, MenuMap, RankList, Rulers as RuleMarks, Slots, UnitCircle } from '../visuals/part-54';
import { listings, meta, outputs, topics } from './part-54.data';

const COSINE = 'cosine: วัดมุมระหว่างสอง vector';
const DOT = 'dot: คูณแล้วบวก ไม่หาร';
const L2 = 'L2: วัดระยะทางตรง';
const NORM = 'normalize: ทำให้สามสูตรเรียงเหมือนกัน';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part54() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="54-001"
        section="Opening"
        title={<>วัดว่าสองข้อความใกล้กันแค่ไหน</>}
        body={<>จบ Part นี้ คุณจะวัดความใกล้ของสองข้อความเป็นเลขตัวเดียวได้ และรู้ว่าเลขนั้นควรอ่านยังไง</>}
      />
      <Explain
        id="54-002"
        section="Opening"
        title={<>Part 53: หนึ่งประโยคกลายเป็น vector</>}
        body={<>ข้อความหนึ่งผ่านโมเดลได้ตัวเลข 1,024 ตัว เรียกว่า vector — ความหมายใกล้กัน แปลว่า vector อยู่ใกล้กัน</>}
        visual={<MenuMap step="intro" />}
      />
      <Explain
        id="54-003"
        section="Opening"
        title={<>แต่ "ใกล้" ยังไม่มีตัวเลขให้ใช้</>}
        body={<>สอง vector อยู่ตรงหน้า ต้องย่อให้เหลือเลขตัวเดียวเพื่อเรียงลำดับ — บทนี้ใช้สามสูตรที่เจอในโค้ด</>}
        visual={<MenuMap step="vectors" />}
      />

      {/* ---------------- cosine ---------------- */}
      <Topic id="54-004" section={COSINE} topic="cosine" title={<>cosine: วัดมุมระหว่างสอง vector</>} body={<>สูตรที่ใช้กับข้อความมากที่สุด</>} visual={<MenuMap step="angle" />} />
      <Explain
        id="54-005"
        section={COSINE}
        phase="know"
        title={<>cosine คือ cos ของมุมระหว่างสอง vector</>}
        body={<>cos ให้ค่าตามมุม: 0°&nbsp;=&nbsp;1 (ทางเดียวกัน), 90°&nbsp;=&nbsp;0 (ตั้งฉาก), 180°&nbsp;=&nbsp;−1 (ตรงข้าม)</>}
        visual={<MenuMap step="angle" mark="value" />}
      />
      <Code
        id="54-006"
        section={COSINE}
        phase="know"
        title={<>สูตรที่คำนวณได้โดยไม่ต้องรู้มุม</>}
        body={<><C>cosineSimilarity</C> ไม่ได้หามุม: มันคูณทีละช่องแล้วบวก (dot) แล้วหารด้วยความยาวสอง vector</>}
        snippet="service"
        lines={[[22, 33]]}
        highlight={[[33, 33]]}
      />
      <Explain
        id="54-007"
        section={COSINE}
        phase="parts"
        title={<>ชิ้นที่ 1: คูณทีละช่องแล้วบวก</>}
        body={<><C>a[0]×b[0] + a[1]×b[1] + …</C> ครบ 1,024 ช่อง ได้เลขตัวเดียว เรียก <B>dot</B></>}
        visual={<Slots />}
      />
      <Explain
        id="54-008"
        section={COSINE}
        phase="parts"
        title={<>ชิ้นที่ 2: หารด้วยความยาวของสอง vector</>}
        body={<>ความยาว (norm) = รากที่สองของผลบวกช่องยกกำลังสอง — vector ของ mistral-embed ยาว 1 อยู่แล้ว ตัวหารจึงเป็น 1</>}
        visual={<UnitCircle />}
      />
      <Anatomy
        id="54-009"
        section={COSINE}
        phase="parts"
        title={<>ชิ้นที่ 3: หารแล้วขนาดหาย เหลือแต่มุม</>}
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
      <Code
        id="54-010"
        section={COSINE}
        phase="example"
        title={<>หนึ่งลูป ได้ครบสามคอลัมน์</>}
        body={<>embed ครั้งเดียว แล้ววน 4 ประโยค: cosine, dot และ L2 คำนวณในลูปเดียว</>}
        snippet="lesson"
        lines={[[37, 37], [42, 50]]}
        highlight={[[44, 44]]}
      />
      <Output
        id="54-011"
        section={COSINE}
        phase="example"
        title={<>ตารางที่ลูปนั้นพิมพ์ออกมา</>}
        body={<>คอลัมน์ cosine คือของหัวข้อนี้ — อีกสองคอลัมน์มีหัวข้อของตัวเอง</>}
        snippet="lesson"
      />
      <Explain
        id="54-012"
        section={COSINE}
        phase="example"
        title={<>ทั้งสี่คู่อยู่ในแถบแคบ 0.731–0.838</>}
        body={<>ไม่มีคู่ไหนเข้าใกล้ 1 หรือ 0 เลย — cosine จึงใช้เรียงลำดับ ไม่ได้บอกเป็นเปอร์เซ็นต์</>}
        visual={<RuleMarks mode="spread" />}
      />
      <Error
        id="54-013"
        section={COSINE}
        phase="watchout"
        title={<>0.767 ไม่ได้แปลว่าใกล้ 77%</>}
        symptom={<>ตั้งเกณฑ์ 0.75 ไว้ ฝนตกก็ยังผ่าน</>}
        cause={<>cosine ไม่ใช่เปอร์เซ็นต์</>}
        fix={<>อ่านเป็นอันดับ: เรียงแล้วหยิบตัวบน ๆ</>}
        visual={<RuleMarks mode="threshold" />}
      />
      <Output
        id="54-014"
        section={COSINE}
        phase="watchout"
        title={<>ของจริง: เกณฑ์ 0.75 เก็บ 3 จาก 4</>}
        body={<>สามประโยคที่ผ่าน มีฝนตกที่ไม่เกี่ยวกับอาหารอยู่ด้วย</>}
        notice={PROBE}
        snippet="thresholdRun"
      />

      {/* ---------------- dot ---------------- */}
      <Topic id="54-015" section={DOT} topic="dot" title={<>dot: คูณแล้วบวก ไม่หาร</>} body={<>ตัวเศษของ cosine ที่ใช้เดี่ยว ๆ ได้เมื่อทุก vector ยาวเท่ากัน</>} visual={<MenuMap step="dot" />} />
      <Explain
        id="54-016"
        section={DOT}
        phase="know"
        title={<>dot คือ cosine ที่ยังไม่หาร</>}
        body={<>คูณทีละช่องแล้วบวกเหมือนกัน แต่ไม่หารด้วยความยาว — ค่าจึงขึ้นกับทั้งความยาวและมุม ไม่มีเพดาน</>}
        visual={<MenuMap step="dot" mark="value" />}
      />
      <Example
        id="54-017"
        section={DOT}
        phase="example"
        title={<>dot ออกมาเท่าคอลัมน์ cosine</>}
        body={<>เพราะเวกเตอร์ของโมเดลยาว 1 ตัวหารจึงเป็น 1 — หัวข้อ normalize อธิบายว่าทำไม</>}
        notice={PROBE}
        snippet="dotRun"
        lines={[[17, 17], [20, 22]]}
      />
      <Error
        id="54-018"
        section={DOT}
        phase="watchout"
        title={<>dot กับ vector ยาวไม่เท่ากัน: ตัวยาวชนะ</>}
        symptom={<>แมวทิศเดิม แต่ยาวขึ้น 4 เท่า ได้ 2.926 ชนะ 0.838</>}
        cause={<>dot ไม่หารด้วยความยาว</>}
        fix={<>ใช้ cosine ถ้าความยาวไม่เท่ากัน</>}
        visual={<DotBars />}
      />
      <Output
        id="54-019"
        section={DOT}
        phase="watchout"
        title={<>ของจริง: cosine เลือกพิซซ่า dot เลือกแมว</>}
        body={<>ข้อมูลชุดเดียวกัน สองสูตรให้คำตอบคนละตัว</>}
        notice={PROBE}
        snippet="lengthRun"
      />

      {/* ---------------- L2 ---------------- */}
      <Topic id="54-020" section={L2} topic="l2" title={<>L2: วัดระยะทางตรง</>} body={<>ลากเส้นตรงจากปลาย vector หนึ่งไปอีกปลาย</>} visual={<MenuMap step="l2" />} />
      <Explain
        id="54-021"
        section={L2}
        phase="know"
        title={<>L2 คือความยาวของเส้นตรงระหว่างปลาย vector</>}
        body={<>ผลต่างทีละช่อง ยกกำลังสอง บวกกัน แล้วถอดราก — 0 = จุดเดียวกัน</>}
        visual={<MenuMap step="l2" mark="value" />}
      />
      <Code
        id="54-022"
        section={L2}
        phase="know"
        title={<>สูตร L2 ในโค้ด: ลบก่อน แล้วยกกำลังสอง</>}
        body={<>ต่างจาก cosine ตรงที่เอา vector มาลบกันก่อน แล้วค่อยยกกำลังสองผลต่าง</>}
        snippet="lesson"
        lines={[[20, 27]]}
        highlight={[[26, 26]]}
      />
      <Explain
        id="54-023"
        section={L2}
        phase="parts"
        title={<>cosine มาก = ใกล้, L2 น้อย = ใกล้</>}
        body={<>cosine กับ dot เป็นคะแนนความใกล้ ส่วน L2 เป็นระยะทาง — สองอย่างนี้จึงต้องอ่านกลับทาง</>}
        visual={<RuleMarks mode="directions" />}
      />
      <Example
        id="54-024"
        section={L2}
        phase="example"
        title={<>L2 ของ 4 ประโยค เรียงตรงกับ cosine</>}
        body={<>พิซซ่า 0.568 ใกล้สุด แมว 0.733 ไกลสุด</>}
        notice={PROBE}
        snippet="l2Run"
        lines={[[20, 20], [23, 25]]}
      />
      <Error
        id="54-025"
        section={L2}
        phase="watchout"
        title={<>เรียง L2 จากมากไปน้อย ได้ตัวไกลสุด</>}
        symptom={<>โค้ดตอบ "แมว" ทั้งที่ถามเรื่องอาหาร</>}
        cause={<>L2 เป็นระยะทาง ไม่ใช่คะแนน</>}
        fix={<>เรียงจากน้อยไปมากเมื่อใช้ L2</>}
        visual={<RuleMarks mode="l2sorted" />}
      />
      <Output
        id="54-026"
        section={L2}
        phase="watchout"
        title={<>ของจริง: คำตอบที่โค้ดเลือกคือแมว 0.7328</>}
        body={<>เรียง L2 จากมากไปน้อยแล้วหยิบตัวแรก</>}
        notice={PROBE}
        snippet="sortRun"
      />

      {/* ---------------- normalize ---------------- */}
      <Topic id="54-027" section={NORM} topic="normalize" title={<>normalize: ทำให้สามสูตรเรียงเหมือนกัน</>} body={<>ทำไม cosine, dot และ L2 ให้คำตอบชุดเดียวกัน</>} visual={<UnitCircle />} />
      <Explain
        id="54-028"
        section={NORM}
        phase="know"
        title={<>ถ้า vector ยาว 1 ทั้งคู่ ตัวหารเป็น 1</>}
        body={<>cosine = dot ตรง ๆ และ L2² = 2 − 2·cos — ลำดับของทั้งสามสูตรจึงเท่ากัน</>}
        visual={<UnitCircle mark />}
      />
      <Output
        id="54-029"
        section={NORM}
        phase="know"
        title={<>ของจริง: norm 1.000000 ทุก vector</>}
        body={<>cos กับ dot ต่างกันไม่ถึง 3e-8 และ L2² เท่ากับ 2−2cos ทุกคู่</>}
        notice={<>ผลจริงจากโค้ดทดลอง — ตัดด้วย ⋯</>}
        snippet="normRun"
      />
      <Anatomy
        id="54-030"
        section={NORM}
        phase="parts"
        title={<>ทำไม L2 ถึงเรียงตรงกับ cosine</>}
        body={<>cos มากขึ้น 2−2·cos จึงน้อยลง — ตัวที่ cosine ชอบคือตัวที่ L2 ใกล้</>}
        pieces={[{ text: 'L2² = ' }, { text: '|a|² + |b|²', n: 1 }, { text: ' − 2·' }, { text: 'a·b', n: 2 }, { text: ' = 2 − 2·cos' }]}
        items={[<>ยาว 1 ทั้งคู่ → 1 + 1</>, <>a·b คือ dot = cos เพราะยาว 1</>]}
      />
      <Explain
        id="54-031"
        section={NORM}
        phase="parts"
        title={<>normalize = หารทุกช่องด้วยความยาว</>}
        body={<>vector ยาวเท่าไรก็พาไปอยู่บนวงกลมรัศมี 1 — cosine กับ dot จะเท่ากัน และ L2 เรียงตรงกัน</>}
        visual={<UnitCircle mode="normalize" />}
      />
      <Explain
        id="54-032"
        section={NORM}
        phase="parts"
        title={<>top-k: เรียงแล้วตัด k ตัวแรก</>}
        body={<>เก็บเฉพาะ k ตัวที่คะแนนสูงสุด ไม่ต้องตั้งเกณฑ์ตายตัว — เกณฑ์เดียวใช้ไม่ได้กับทุกชุดข้อมูล</>}
        visual={<RankList />}
      />
      <Example
        id="54-033"
        section={NORM}
        phase="example"
        title={<>top-2 ของคำถามนี้</>}
        body={<>พิซซ่ากับร้านอาหารอิตาเลียน — สองประโยคที่ตรงคำถามที่สุด</>}
        notice={PROBE}
        snippet="topkRun"
        lines={[[20, 21], [23, 25]]}
      />
      <Error
        id="54-034"
        section={NORM}
        phase="watchout"
        title={<>คนละมิติ: cosine ออกมาเป็น NaN</>}
        symptom={<>NaN ทุกแถว แต่โค้ดยังคืนคำตอบ</>}
        cause={<>คำถาม 1,024 มิติ เจอของที่เก็บไว้ 768 มิติ</>}
        fix={<>ใช้โมเดลเดียวกับตอน index ให้มิติเท่ากัน</>}
        visual={<DimRows />}
      />
      <Output
        id="54-035"
        section={NORM}
        phase="watchout"
        title={<>ของจริง: NaN ทุกแถว top-1 ยังออกมาได้</>}
        body={<>โค้ดไม่ throw — มันเรียง NaN ตามเดิมแล้วหยิบตัวแรก</>}
        notice={PROBE}
        snippet="dimRun"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="54-036"
        section="Closing"
        title={<>เลือกสูตรไหนดี</>}
        left={<>cosine หรือ dot: มาก = ใกล้</>}
        right={<>L2: น้อย = ใกล้ — Part 56–57 ใช้ตัวนี้</>}
        takeaway={<>ถ้ายาว 1 ทั้งสามสูตรให้ลำดับเดียวกัน — จะวัดด้วยตัวไหนก็ได้</>}
      />
      <Summary
        id="54-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>วัด cosine, dot และ L2</>,
          <>normalize ให้ vector ยาว 1</>,
          <>ใช้ top-k แทนเกณฑ์ตายตัว</>,
          <>ต่อไป Part 55: ตัดเอกสารเป็นท่อน</>,
        ]}
      />
      <Sources
        id="54-038"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html">scikit-learn: cosine_similarity = dot หารด้วยความยาวสอง vector (scikit-learn.org)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/api-reference.html">sqlite-vec: API reference (vec_distance_L2, vec_normalize) (alexgarcia.xyz)</A>,
          <A href="https://platform.openai.com/docs/api-reference/embeddings/object">OpenAI API reference: embedding vector (ความยาวขึ้นกับโมเดล) (platform.openai.com)</A>,
        ]}
      />
    </Deck>
  );
}
