import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { BigramMatch, BlindSpot, DistanceRuler, FusionTable, PointTable, RankTable, Route, TwoKs } from '../visuals/part-61';
import { listings, meta, outputs, topics } from './part-61.data';

const TWO = 'สองอันดับที่เก่งคนละเรื่อง';
const RRF = 'RRF: รวมอันดับ ไม่รวมคะแนน';
const HYBRID = 'ประกอบเป็น RAG แบบผสม';

export default function Part61() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="61-001"
        section="Opening"
        title={<>RAG แบบผสม: keyword + vector ด้วย RRF</>}
        body={<>จบ Part นี้ คุณวิ่งสองการค้น กรองคะแนน 0 แล้วรวมอันดับด้วย <C>rrf()</C> ได้ และบอกได้ว่าทำไมต้องใช้อันดับ</>}
      />
      <Explain
        id="61-002"
        section="Opening"
        title={<>keyword กับ vector เห็นคนละอย่าง</>}
        body={<>Part 59 ค้นด้วย bigram, Part 60 ค้นด้วย embedding — ถามแค่ <C>WFH</C>, keyword ได้ 0 ใบ แต่ vector ยังเจอ WFH</>}
        visual={<BlindSpot />}
      />
      <Objectives
        id="61-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[
          <>วิ่งสองการค้นแล้วรวมด้วย <C>rrf()</C></>,
          <>บอกได้ว่าทำไมต้องใช้อันดับ ไม่ใช่คะแนน</>,
          <>แยก <C>k</C> = 60 ของ RRF กับ <C>k</C> = 5 ของ KNN</>,
        ]}
      />

      {/* ---------------- Topic 1: two rankings ---------------- */}
      <Topic
        id="61-004"
        section={TWO}
        topic="twolists"
        title={<>สองอันดับที่เก่งคนละเรื่อง</>}
        body={<>คำถามเดียวกัน สองวิธีเรียงคนละลำดับ</>}
        visual={<RankTable mode="cards" />}
      />
      <Explain
        id="61-005"
        section={TWO}
        phase="know"
        title={<>การ์ดใบเดียวมีสองคะแนน</>}
        body={<>WFH ได้ keyword 0.4545 และ distance 0.5339 — ตัวเลข distance ขยับที่ทศนิยมท้าย ๆ ระหว่างรัน</>}
        visual={<RankTable mode="scores" highlight={0} />}
      />
      <Explain
        id="61-006"
        section={TWO}
        phase="parts"
        title={<>keyword: 5 ใน 11 คู่ตรง</>}
        body={<>bigram ของคำถาม 11 คู่ มี 5 คู่ที่โผล่บนการ์ด WFH — 5/11 = 0.4545; การ์ดที่ไม่ตรงเลยได้ 0</>}
        visual={<BigramMatch />}
      />
      <Explain
        id="61-007"
        section={TWO}
        phase="parts"
        title={<>vector: distance น้อย = ใกล้</>}
        body={<>embed คำถามแล้วขอ 5 ใบที่ distance น้อยสุด — WFH 0.5339 ใกล้, ประกัน 0.6854 ไกลกว่า</>}
        visual={<DistanceRuler />}
      />
      <Explain
        id="61-008"
        section={TWO}
        phase="parts"
        title={<>อันดับ 3 กับ 4 สลับกัน</>}
        body={<>สองลิสต์วาง WFH กับลาป่วยตรงกัน แต่ keyword วางค่าเดินทางที่ 3, vector วางลาพักร้อนที่ 3</>}
        visual={<RankTable mode="swap" />}
      />
      <Code
        id="61-009"
        section={TWO}
        phase="parts"
        title={<>สองลิสต์สร้างจากสองที่</>}
        body={<>ฝั่ง vector: <C>searchChunks(...).map(text)</C> บรรทัดเดียว; ฝั่ง keyword: <C>map → filter → sort → slice → map</C> ห้าขั้น</>}
        snippet="lessonLists"
        lines={[[40, 40], [43, 48]]}
      />
      <Output
        id="61-010"
        section={TWO}
        phase="example"
        title={<>ผลจริง: หัวลิสต์ทั้งสอง</>}
        body={<>ทั้งคู่วาง WFH ที่ 1 — vector 0.5335, keyword 0.4545; ตัวเลขคนละสเกล จึงเอามาบวกกันไม่ได้</>}
        snippet="rankings"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Topic 2: RRF ---------------- */}
      <Topic
        id="61-011"
        section={RRF}
        topic="rrf"
        title={<>RRF: รวมอันดับ ไม่รวมคะแนน</>}
        body={<>ให้แต้มตามอันดับที่การ์ดอยู่ — Reciprocal Rank Fusion</>}
        visual={<FusionTable step="preview" />}
      />
      <Explain
        id="61-012"
        section={RRF}
        phase="know"
        title={<>แต้มมาจากอันดับ ไม่ใช่จากคะแนน</>}
        body={<>อันดับ 1 ได้ <C>1/61</C> = 0.0164, อันดับ 2 ได้ <C>1/62</C> = 0.0161 — การ์ดที่อยู่ทั้งสองลิสต์ได้สองครั้ง</>}
        visual={<PointTable />}
      />
      <Explain
        id="61-013"
        section={RRF}
        phase="know"
        title={<>k สองตัวคนละเรื่อง</>}
        body={<>k ในสูตร RRF คือ 60 ค่าคงที่จากงานวิจัย; k ของ KNN คือ 5 จำนวนใบที่ขอ — ชื่อซ้ำ แต่คนละตัว</>}
        visual={<TwoKs />}
      />
      <Code
        id="61-014"
        section={RRF}
        phase="know"
        title={<>rrf() ทั้งฟังก์ชัน</>}
        body={<>วนทุกลิสต์ วนทุกใบ บวก <C>1/(k + index + 1)</C> ลง <C>Map</C> — key คือการ์ด, value คือแต้ม — แล้วเรียงมากไปน้อย</>}
        snippet="rrfFunction"
        lines={[[31, 41]]}
      />
      <Anatomy
        id="61-015"
        section={RRF}
        phase="parts"
        title={<>บรรทัดที่บวกสะสม</>}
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
        id="61-016"
        section={RRF}
        phase="parts"
        title={<>อันดับรวมของห้าใบ</>}
        body={<>WFH 1+1 = 0.0328, ลาป่วย 2+2 = 0.0323; ลาพักร้อนกับค่าเดินทางสลับที่กัน จึงได้ 0.0315 เท่ากัน</>}
        visual={<FusionTable step="merged" />}
      />
      <Explain
        id="61-017"
        section={RRF}
        phase="parts"
        title={<>rrf() คืนทุกใบ เราเป็นคนตัด</>}
        body={<><C>rrf()</C> เรียงทุกใบที่เจอแล้ว; <C>.slice(0, 2)</C> เป็นการเลือกของเรา — 2 ใบนี้คือทั้งหมดที่โมเดลจะเห็น</>}
        visual={<FusionTable step="cut" />}
      />
      <Example
        id="61-018"
        section={RRF}
        phase="example"
        title={<>ผลจริง: 0.0328 กับ 0.0323</>}
        body={<>การ์ดที่ทั้งสองลิสต์วางที่ 1 ได้ <C>1/61 + 1/61</C>; ที่ 2 ทั้งคู่ได้ <C>1/62 + 1/62</C></>}
        snippet="lessonFuse"
        lines={[[51, 51], [55, 58]]}
      />
      <Error
        id="61-019"
        section={RRF}
        phase="watchout"
        title={<>บวกคะแนนดิบแทนที่จะใช้อันดับ</>}
        symptom={<>WFH ที่ควรอยู่อันดับ 1 ตกไปท้ายสุด</>}
        cause={<>distance น้อย = ดี แต่ keyword มาก = ดี — บวกกันตรง ๆ จึงผิด</>}
        fix={<>รวมด้วย <C>rrf()</C> ที่ดูแค่อันดับ</>}
        blocks={[outputs.rawSum]}
      />

      {/* ---------------- Topic 3: the hybrid pipeline ---------------- */}
      <Topic
        id="61-020"
        section={HYBRID}
        topic="hybrid"
        title={<>ประกอบเป็น RAG แบบผสม</>}
        body={<>สองลิสต์ → <C>rrf()</C> → สองใบ → context → คำตอบ</>}
        visual={<Route step="all" />}
      />
      <Explain
        id="61-021"
        section={HYBRID}
        phase="know"
        title={<>เส้นทางของคำถามหนึ่งข้อ</>}
        body={<>วิ่งสองการค้น → <C>rrf()</C> รวมอันดับ → หยิบ 2 ใบ → ใส่ context <C>[1] [2]</C> → <C>buildRagPrompt</C> → โมเดลตอบ</>}
        visual={<Route step="trace" />}
      />
      <Explain
        id="61-022"
        section={HYBRID}
        phase="parts"
        title={<>slice(0, 2) คือการเลือกของเรา</>}
        body={<>2 ใบนี้คือทั้งหมดที่โมเดลเห็น; มากขึ้น = context มากขึ้นแต่ prompt ยาวขึ้น — lesson เลือก 2</>}
        visual={<Route step="cut" />}
      />
      <Code
        id="61-023"
        section={HYBRID}
        phase="parts"
        title={<>จาก top 2 ใบ ถึง context [1] [2]</>}
        body={<><C>top</C> ถูกตัดเหลือ 2 ใบ; context ใส่เลข <C>[1] [2]</C> ตามอันดับของ <C>top</C> ไม่ใช่ตามลิสต์ใดลิสต์หนึ่ง</>}
        snippet="lessonContext"
        lines={[[51, 51], [60, 62]]}
      />
      <Explain
        id="61-024"
        section={HYBRID}
        phase="parts"
        title={<>context สองใบคือทั้งหมดที่โมเดลเห็น</>}
        body={<>Part 60 สอน <C>buildRagPrompt</C>; context สองใบถูกวางต่อท้ายคำถาม — ใบแรกได้ [1], ใบที่สองได้ [2]</>}
        visual={<Route step="context" />}
      />
      <Example
        id="61-025"
        section={HYBRID}
        phase="example"
        title={<>ผลจริง: โมเดลตอบจาก context</>}
        body={<>context สองใบ + prompt จาก Part 60 → โมเดลตอบจากใบแรก: WFH ได้ 2 วันต่อสัปดาห์</>}
        snippet="lessonContext"
        lines={[[64, 66], [68, 68]]}
        notice={<>ผลจริงจาก lesson 67</>}
      />
      <Error
        id="61-026"
        section={HYBRID}
        phase="watchout"
        title={<>ลิสต์หนึ่งเป็น object อีกอันเป็น string</>}
        symptom={<>top-2 เป็นการ์ดใบเดิมซ้ำสองครั้ง</>}
        cause={<>Map ถือ object คนละก้อนเป็นคนละใบ แม้ข้อความข้างในเท่ากัน</>}
        fix={<><C>.map(m =&gt; m.text)</C> ทั้งสองฝั่ง</>}
      />
      <Output
        id="61-027"
        section={HYBRID}
        phase="watchout"
        title={<>ของจริง: 0.0164 สองครั้ง</>}
        body={<>object กับ string ไม่เคยเจอกันใน <C>Map</C> — หลัง map เป็น text จึงได้ 0.0328 กับ 0.0323</>}
        snippet="mismatch"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Error
        id="61-028"
        section={HYBRID}
        phase="watchout"
        title={<>ไม่กรองคะแนน 0 ออก</>}
        symptom={<>ถาม WFH แล้วลาป่วยขึ้นเป็นที่ 1</>}
        cause={<>keyword ให้คะแนน 0 ทุกใบ แต่ลำดับในไฟล์ยังพาไปได้อันดับ</>}
        fix={<><C>.filter(m =&gt; m.score &gt; 0)</C> ก่อน sort</>}
      />
      <Output
        id="61-029"
        section={HYBRID}
        phase="watchout"
        title={<>ของจริง: ไม่กรองแล้วลาป่วยนำ</>}
        body={<>กรองแล้ว keyword เหลือ 0 ใบ — WFH 0.0164; ไม่กรอง ลาป่วยได้ 0.0323</>}
        snippet="noFilter"
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="61-030"
        section="Closing"
        title={<>ค้นทางเดียว หรือสองทาง</>}
        left={<><B>keyword</B> เห็นแค่คู่ตัวอักษร; <B>vector</B> เห็นแค่ความหมาย</>}
        right={<>สองทาง: keyword จับคำ, vector จับความหมาย</>}
        takeaway={<><C>rrf()</C> ดูแค่อันดับ ไม่ต้องเทียบสเกล</>}
      />
      <Compare
        id="61-031"
        section="Closing"
        title={<>ร้านจริง กับ rrf()</>}
        left={<>ร้านจริงฟังคนที่เก่งกว่าน้ำหนักมากกว่า</>}
        right={<><C>rrf()</C> ให้สองลิสต์เท่ากัน และเห็นแค่อันดับ</>}
        takeaway={<><C>rrf()</C> ช่วยได้ แต่ไม่ได้แก้ลิสต์ที่แย่ครึ่งหนึ่ง</>}
      />
      <Summary
        id="61-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>สองลิสต์ชนิดเดียวกัน + กรอง <C>score &gt; 0</C></>,
          <>รวมด้วย <C>rrf()</C> (k = 60)</>,
          <><C>slice(0, 2)</C> → context → <C>buildRagPrompt</C></>,
          <>ต่อ Part 62: system prompt</>,
        ]}
      />
      <Sources
        id="61-033"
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
