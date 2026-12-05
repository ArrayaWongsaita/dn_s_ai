import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Objectives, Output, Sources, Summary, Topic } from '../components';
import { FuseDesk, HybridDesk, Stack, TwoKs, TwoSearches } from '../visuals/part-61';
import { listings, meta, outputs, topics } from './part-61.data';

const TWO = 'สองอันดับที่เก่งคนละเรื่อง';
const RRF = 'RRF: รวมอันดับ ไม่รวมคะแนน';
const HYBRID = 'ประกอบเป็น RAG แบบผสม';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part61() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="61-001"
        section="Opening"
        title={<>RAG แบบผสม: keyword + vector ด้วย RRF</>}
        body={<>จบ Part นี้ คุณวิ่งสองการค้นแล้วรวมอันดับด้วย <C>rrf()</C> ได้ และบอกได้ว่าทำไมต้องใช้อันดับ ไม่ใช่คะแนน</>}
      />
      <Explain
        id="61-002"
        section="Opening"
        title={<>Part 59–60 ค้นคนละทาง</>}
        body={<>keyword เรียงการ์ดจาก bigram ที่ตรง, vector เรียงจาก distance — ทั้งสองตอบได้ แต่ไม่มีใครเห็นสิ่งที่อีกคนเห็น</>}
        visual={<TwoSearches step="split" />}
      />
      <Objectives
        id="61-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>วิ่งสองการค้นแล้วรวมด้วย <C>rrf()</C></>,
          <>อธิบายได้ว่าทำไม RRF ใช้อันดับ ไม่ใช่คะแนนดิบ</>,
          <>แยก <C>k</C> ของ RRF (60) กับ <C>k</C> ของ KNN ได้</>,
        ]}
      />

      {/* ---------------- Topic 1: two rankings ---------------- */}
      <Topic id="61-004" section={TWO} topic="twolists" title={<>สองอันดับที่เก่งคนละเรื่อง</>} body={<>คำถามเดียวกัน สองวิธีเห็นคนละใบ</>} visual={<TwoSearches step="split" note="คนละวิธี คนละใบ" />} />
      <Explain
        id="61-005"
        section={TWO}
        phase="know"
        title={<>ถามสั้น ๆ แล้วสองวิธีตอบคนละใบ</>}
        body={<><C>WFH กี่วัน</C> (ไม่มีคำว่า “ได้”) → keyword #1 = การ์ดลาป่วย, vector #1 = การ์ด WFH; วิธีหนึ่งนับตัวอักษร อีกวิธีวัดความหมาย</>}
        visual={<TwoSearches step="disagree" />}
      />
      <Code
        id="61-006"
        section={TWO}
        phase="know"
        title={<>สองลิสต์สร้างจากสองที่</>}
        body={<>ซ้าย <C>searchChunks(...).map(text)</C> บรรทัดเดียว; ขวา map → filter → sort → slice → map ห้าบรรทัด — ฝั่ง keyword เราประกอบเองทุกขั้น</>}
        snippet="lessonLists"
        lines={[[40, 40], [43, 48]]}
      />
      <Explain
        id="61-007"
        section={TWO}
        phase="parts"
        title={<>ต่อไป: 3 สไลด์ของสองอันดับ</>}
        body={<>คะแนน keyword, ระยะ vector, และจุดที่สองอันดับไม่ตรงกัน</>}
        visual={<Stack steps={['1 คะแนน keyword', '2 ระยะ vector', '3 จุดที่ไม่ตรงกัน']} />}
      />
      <Explain
        id="61-008"
        section={TWO}
        phase="parts"
        title={<>ชิ้นที่ 1: คะแนนจาก Part 59</>}
        body={<>bigram ที่ตรงเป็นสัดส่วน 0–1; <C>ใบรับรองแพทย์</C> ตรงครบได้ 1.0000 (ไม่ใช่ความมั่นใจ); ใบที่ไม่ตรงเลยถูกตัดด้วย <C>score &gt; 0</C></>}
        visual={<TwoSearches step="keyword" />}
      />
      <Explain
        id="61-009"
        section={TWO}
        phase="parts"
        title={<>ชิ้นที่ 2: ระยะ vector (Part 57/60)</>}
        body={<>embed คำถามแล้วขอ 5 ใบที่ distance น้อยสุด: <C>0.5651</C> (WFH) … <C>0.6978</C> (ประกัน) — รอบอื่นขยับที่ทศนิยม 3–4</>}
        visual={<TwoSearches step="vector" />}
      />
      <Explain
        id="61-010"
        section={TWO}
        phase="parts"
        title={<>ชิ้นที่ 3: ทำไมไม่ตรงกัน</>}
        body={<><C>WFH กี่วัน</C> ไม่มี bigram ของ WFH; keyword จึงเสมอ 0.3750 สามใบ แล้วตัดสินด้วยลำดับในไฟล์ — 0.3750 คือตรงบางส่วน ไม่ใช่ใกล้หมด</>}
        visual={<TwoSearches step="tie" />}
      />
      <Output
        id="61-011"
        section={TWO}
        phase="example"
        title={<>ผลจริง: อันดับเต็มของ “WFH ได้กี่วัน”</>}
        body={<>vector 0.5335–0.6853, keyword 0.4545–0.1818; ทั้งคู่วาง WFH ที่ 1</>}
        snippet="rankings"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด (…)</>}
      />

      {/* ---------------- Topic 2: RRF ---------------- */}
      <Topic id="61-012" section={RRF} topic="rrf" title={<>RRF: รวมอันดับ ไม่รวมคะแนน</>} body={<>ให้แต้มจากการ์ดอยู่ลำดับไหน — Reciprocal Rank Fusion</>} visual={<FuseDesk step="ranks" />} />
      <Explain
        id="61-013"
        section={RRF}
        phase="know"
        title={<>แต้มมาจากลำดับ ไม่ใช่จากคะแนน</>}
        body={<>อันดับ 1 ของแต่ละลิสต์ได้ <C>1/61</C> = 0.0164, อันดับ 2 ได้ <C>1/62</C> … การ์ดที่อยู่ทั้งสองลิสต์ได้แต้มสองครั้ง</>}
        visual={<FuseDesk step="formula" />}
      />
      <Code
        id="61-014"
        section={RRF}
        phase="know"
        title={<>rrf() ทั้งฟังก์ชัน</>}
        body={<>วนทุกลิสต์ วนทุกใบ บวก <C>1 / (k + index + 1)</C> ลง Map — ถุง key → แต้ม — แล้วเรียงมาก→น้อย</>}
        snippet="rrfFunction"
        lines={[[31, 41]]}
      />
      <Explain
        id="61-015"
        section={RRF}
        phase="parts"
        title={<>ต่อไป: 4 สไลด์ของสูตร</>}
        body={<>แต้มของอันดับ → บวกสะสม → เรียงแล้วตัด → กองที่รวมแล้ว</>}
        visual={<Stack steps={['1 แต้มของอันดับ', '2 บวกสะสม', '3 เรียงแล้วตัด', '4 กองที่รวมแล้ว']} />}
      />
      <Explain
        id="61-016"
        section={RRF}
        phase="parts"
        title={<>ชิ้นที่ 1: 1/(k + rank) กับ k = 60</>}
        body={<>อันดับเริ่มที่ 1 (โค้ดใช้ <C>index + 1</C>); k = 60 ค่าคงที่จากงานวิจัย ไม่ใช่ k ของ KNN (5); 60 ใหญ่ทำให้แต้มที่ 1 กับ 2 ใกล้กัน</>}
        visual={<TwoKs />}
      />
      <Anatomy
        id="61-017"
        section={RRF}
        phase="parts"
        title={<>ชิ้นที่ 2: บรรทัดที่บวกสะสม</>}
        pieces={[
          { text: 'scores.set(' },
          { text: 'item', n: 1 },
          { text: ', (' },
          { text: 'scores.get(item) ?? 0', n: 2 },
          { text: ') + ' },
          { text: '1 / (k + index + 1)', n: 3 },
          { text: ');' },
        ]}
        items={[<>การ์ดใบเดียวกัน — key ของ Map</>, <>แต้มเดิม (ยังไม่มี = 0)</>, <>แต้มของอันดับนี้ = <C>1/(60 + rank)</C></>]}
        body={<>อ่านแต้มเดิม บวกแต้มของอันดับนี้ แล้วเขียนกลับ</>}
      />
      <Explain
        id="61-018"
        section={RRF}
        phase="parts"
        title={<>ชิ้นที่ 3: เรียงแล้วตัดเอง</>}
        body={<><C>rrf()</C> คืนทุกใบที่เจอ เรียงมาก→น้อยแล้ว; <C>.slice(0, 2)</C> เป็นการเลือกของเรา</>}
        visual={<FuseDesk step="cut" />}
      />
      <Explain
        id="61-019"
        section={RRF}
        phase="parts"
        title={<>ชิ้นที่ 4: กองที่รวมแล้วของทั้งห้าใบ</>}
        body={<>การ์ดที่อยู่อันดับ 2 ทั้งสองกอง (0.0323) ชนะใบ 3 กับ 4 (0.0315) — แต้มมาจากสองอันดับ; สองลิสต์มีใบชุดเดียวกัน, เพดาน 2/61</>}
        visual={<FuseDesk step="merged" />}
      />
      <Example
        id="61-020"
        section={RRF}
        phase="example"
        title={<>ผลจริง: 0.0328 กับ 0.0323</>}
        body={<>การ์ดที่ทั้งสองลิสต์วางที่ 1 ได้ <C>1/61 + 1/61 = 0.0328</C>; ที่ 2 ทั้งคู่ได้ <C>1/62 + 1/62 = 0.0323</C></>}
        snippet="lessonFuse"
        lines={[[51, 51], [55, 58]]}
        notice={<>ตัดสองบรรทัดแรกของผลรันกับบรรทัด AI (…)</>}
      />
      <Explain
        id="61-021"
        section={RRF}
        phase="watchout"
        title={<>ต่อไป: 1 เรื่อง (2 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้ · เรื่องนี้: บวกคะแนนดิบแทนอันดับ</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="61-022"
        section={RRF}
        phase="watchout"
        title={<>บวกคะแนนดิบแทนที่จะใช้อันดับ</>}
        symptom={<>การ์ด WFH ตกไปอันดับ 5</>}
        cause={<>distance น้อย=ดี (0.5–0.7) แต่ keyword มาก=ดี (0–1) — คนละสเกล</>}
        fix={<>รวมด้วย <C>rrf()</C> ที่ดูแค่อันดับ</>}
        visual={<FuseDesk step="wrong-sum" />}
      />
      <Output
        id="61-023"
        section={RRF}
        phase="watchout"
        title={<>ของจริง: บวกแล้วคำตอบถูกตกอันดับ</>}
        body={<>WFH 0.9885 อยู่ท้ายสุด, ลาพักร้อน 0.8148 ขึ้นที่ 1 — ไม่มี error</>}
        snippet="rawSum"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด (…)</>}
      />

      {/* ---------------- Topic 3: the pipeline ---------------- */}
      <Topic id="61-024" section={HYBRID} topic="hybrid" title={<>ประกอบเป็น RAG แบบผสม</>} body={<>สองกอง → อันดับเดียว → สองใบ → คำตอบ</>} visual={<HybridDesk step="pipeline" />} />
      <Explain
        id="61-025"
        section={HYBRID}
        phase="know"
        title={<>เส้นทางของคำถามหนึ่งข้อ</>}
        body={<>วิ่งสองการค้น → <C>rrf()</C> จัดอันดับ → หยิบ 2 ใบ → context <C>[1] … [2] …</C> → prompt → ครัวตอบ</>}
        visual={<HybridDesk step="trace" />}
      />
      <Code
        id="61-026"
        section={HYBRID}
        phase="know"
        title={<>ที่เหลือ: context มีเลขกำกับ</>}
        body={<>context จาก <C>top</C> = สองใบที่รวมแล้ว เรียง [1] [2] ตามอันดับ</>}
        snippet="lessonContext"
        lines={[[51, 51], [60, 62]]}
      />
      <Explain
        id="61-027"
        section={HYBRID}
        phase="parts"
        title={<>ต่อไป: 3 สไลด์ของเส้นทาง</>}
        body={<>ลิสต์ชนิดเดียวกัน → slice(0, 2) → context จากกองที่รวมแล้ว</>}
        visual={<Stack steps={['1 ลิสต์ชนิดเดียวกัน', '2 slice(0, 2)', '3 context จากกองที่รวม']} />}
      />
      <Explain
        id="61-028"
        section={HYBRID}
        phase="parts"
        title={<>ชิ้นที่ 1: สองลิสต์ต้องเป็นของชนิดเดียวกัน</>}
        body={<>ทั้งสองฝั่งปิดท้ายด้วย <C>.map(m =&gt; m.text)</C> — rrf() ใช้ของที่ใส่เป็น key; object สองก้อนไม่เท่ากัน</>}
        visual={<HybridDesk step="lists-ready" />}
      />
      <Explain
        id="61-029"
        section={HYBRID}
        phase="parts"
        title={<>ชิ้นที่ 2: slice(0, 2) คือการตัดสินใจของเรา</>}
        body={<>2 ใบนี้คือทั้งหมดที่โมเดลเห็น; มากขึ้น = ข้อมูลมากขึ้นแต่ prompt ยาวขึ้น; lesson เลือก 2</>}
        visual={<HybridDesk step="cut" />}
      />
      <Explain
        id="61-030"
        section={HYBRID}
        phase="parts"
        title={<>ชิ้นที่ 3: context มาจากกองที่รวมแล้ว</>}
        body={<>Part 60 สอน <C>buildRagPrompt</C> แล้ว; ที่ต่างคือ context เรียง [1] [2] ตามอันดับที่ <C>rrf</C> ให้ ไม่ใช่ตามอันดับของลิสต์ใดลิสต์หนึ่ง</>}
        visual={<HybridDesk step="context" />}
      />
      <Example
        id="61-031"
        section={HYBRID}
        phase="example"
        title={<>ผลจริง: ตอบ WFH ได้ 2 วันต่อสัปดาห์</>}
        body={<>context สองใบที่รวมแล้ว + prompt สั่งให้ตอบจากข้อมูล → โมเดลตอบจากใบแรก</>}
        snippet="lessonContext"
        lines={[[64, 66], [68, 68]]}
        notice={<>ตัดส่วนบนของผลรันที่อยู่สไลด์ก่อน (…)</>}
      />
      <Explain
        id="61-032"
        section={HYBRID}
        phase="watchout"
        title={<>ต่อไป: 2 เรื่อง (4 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้ · เรื่องที่ 1 ลิสต์คนละชนิด, เรื่องที่ 2 ไม่กรอง 0</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="61-033"
        section={HYBRID}
        phase="watchout"
        title={<>ลิสต์หนึ่งเป็น object อีกอันเป็น string</>}
        symptom={<>top-2 เป็นประโยคซ้ำ</>}
        cause={<>Map ถือ object คนละก้อนเป็นคนละใบ แม้ข้อความข้างในเท่ากัน</>}
        fix={<><C>.map(m =&gt; m.text)</C> ทั้งคู่</>}
        visual={<HybridDesk step="duplicate" />}
      />
      <Output
        id="61-034"
        section={HYBRID}
        phase="watchout"
        title={<>ของจริง: 10 รายการ และ top-2 ซ้ำ</>}
        body={<>0.0164 object / 0.0164 string — คะแนนถูกแบ่งครึ่ง</>}
        snippet="mismatch"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด (…)</>}
      />
      <Error
        id="61-035"
        section={HYBRID}
        phase="watchout"
        title={<>ไม่กรองคะแนน 0 ออก</>}
        symptom={<>ถาม <C>WFH</C> แล้วลืมกรอง → ลาป่วยเป็นที่ 1</>}
        cause={<>คะแนน 0 ทุกใบก็ยังได้อันดับจากลำดับในไฟล์</>}
        fix={<><C>.filter(m =&gt; m.score &gt; 0)</C></>}
        visual={<HybridDesk step="rank-noise" />}
      />
      <Output
        id="61-036"
        section={HYBRID}
        phase="watchout"
        title={<>ของจริง: ไม่กรองแล้ว WFH ตกอันดับ 3</>}
        body={<>กรองแล้ว keyword เหลือ 0 ใบ — WFH 0.0164; ไม่กรอง 0.0323 ลาป่วย</>}
        snippet="noFilter"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดบางบรรทัด (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="61-037"
        section="Closing"
        title={<>ค้นทางเดียว กับ สองทางแล้วรวม</>}
        left={<><B>keyword</B>: พอเมื่อคำถามมีคำที่เอกสารเขียนไว้</>}
        right={<><B>สองทาง</B>: คำถามที่เอกสารไม่ได้เขียนคำนั้นก็ยังได้</>}
        takeaway={<>ใช้คู่ได้ เพราะ <C>rrf()</C> ไม่ต้องเทียบสเกล</>}
      />
      <Compare
        id="61-038"
        section="Closing"
        title={<>ร้านจริง กับ rrf()</>}
        left={<>ร้านจริงฟังคนที่เก่งกว่าน้ำหนักมากกว่า</>}
        right={<><C>rrf()</C> ให้สองลิสต์เท่ากัน และเห็นแค่อันดับ</>}
        takeaway={<>rrf() ช่วยได้ แต่ไม่ได้แก้ลิสต์ที่แย่ครึ่งหนึ่ง</>}
      />
      <Summary
        id="61-039"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>วิ่งสองการค้น พร้อมลิสต์ชนิดเดียวกัน</>,
          <>กรอง <C>score &gt; 0</C> แล้วรวมด้วย <C>rrf()</C></>,
          <><C>slice(0, 2)</C> → context → <C>buildRagPrompt</C></>,
          <>ต่อไป Part 62: system prompt ตามคน</>,
        ]}
      />
      <Sources
        id="61-040"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf">Cormack, Clarke, Buettcher. Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods (SIGIR 2009) (plg.uwaterloo.ca)</A>,
          <A href="https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion">Elasticsearch: Reciprocal rank fusion (rank_constant, rank_window_size) (elastic.co)</A>,
          <A href="https://alexgarcia.xyz/sqlite-vec/features/knn.md">sqlite-vec: KNN queries (k, distance) (alexgarcia.xyz)</A>,
        ]}
      />
    </Deck>
  );
}
