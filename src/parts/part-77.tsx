import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Steps, Summary, Topic } from '../components';
import { BeforeShop, Cut, EventCard, Gates, HeaderCard, JsonLetter, ReplyCards, RouteBoard, ShopMap, Wire } from '../visuals/part-77';
import { listings, meta, outputs, topics } from './part-77.data';

const STORE = 'เปิดร้าน HTTP API';
const SSE = 'ส่งคำตอบแบบ SSE';
const DOOR = 'ด่านหน้าประตู: ใครเข้าได้';
const CUT = 'ตัดสายเมื่อไม่มีใครรอ';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part77() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="77-001"
        section="Opening"
        title={<>HTTP API: เปิดร้านแชตของเราเอง</>}
        body={<>จบ Part นี้คุณเปิดเซิร์ฟเวอร์รับแชตจากแอปอื่น ส่งคำตอบแบบสตรีม และใส่ด่านป้องกันพื้นฐานได้</>}
      />
      <Explain
        id="77-002"
        section="Opening"
        title={<>ที่ผ่านมา: โค้ดเราเป็นคนส่ง request</>}
        body={<>ทุก Part ที่ผ่านมา โค้ดเราส่ง request ไปสั่งครัว <B>llm</B> แล้วรอ response — Part 6 เราอ่านคำตอบที่ไหลมาเป็น stream</>}
        visual={<BeforeShop />}
      />
      <Explain
        id="77-003"
        section="Opening"
        title={<>Part นี้: เราเป็นคนรับ request</>}
        body={<>แอปอื่นจะส่ง request มาที่ URL ของเรา; เซิร์ฟเวอร์เราไปสั่งครัวให้ แล้วส่ง response กลับ — เราเป็นคนกลาง</>}
        visual={<ShopMap highlight="server" />}
      />

      {/* ---------------- Topic 1: store ---------------- */}
      <Topic
        id="77-004"
        section={STORE}
        topic="store"
        title={<>เปิดร้าน HTTP API</>}
        body={<>แอปอื่นอยากใช้แชตของเรา แต่ยังไม่มีประตูให้เรียก</>}
        visual={<ShopMap />}
      />
      <Explain
        id="77-005"
        section={STORE}
        phase="know"
        title={<>HTTP API คือหน้าร้านที่โปรแกรมคุยกัน</>}
        body={<>แอปอื่นส่ง request มาเป็น method + path; เรารับที่ URL ของเรา แล้วตอบด้วย status + body — ไม่มีคนกดรับ แต่โปรแกรมคุยกันเอง</>}
        visual={<ShopMap highlight="request" />}
      />
      <Explain
        id="77-006"
        section={STORE}
        phase="parts"
        title={<>เริ่มจากสร้างแอปแล้วเปิดพอร์ต</>}
        body={<><C>express()</C> จากไลบรารี Express สร้างแอป; <C>app.listen</C> เปิดพอร์ตและรอ request — พอร์ตคือช่องทางที่แอปอื่นใช้เรียกเรา</>}
        visual={<ShopMap highlight="server" listen />}
      />
      <Explain
        id="77-007"
        section={STORE}
        phase="parts"
        title={<>สองประตูของเซิร์ฟเวอร์</>}
        body={<><C>POST /chat</C> รับข้อความใหม่; <C>GET /health</C> ไว้เช็กว่าเปิดอยู่ — Express เรียกประตูหนึ่งว่า route</>}
        visual={<RouteBoard highlight="both" />}
      />
      <Explain
        id="77-008"
        section={STORE}
        phase="parts"
        title={<>route ผูกกับ handler</>}
        body={<><C>{"app.post('/chat', handler)"}</C> ทำงานเมื่อมี POST /chat; handler คือฟังก์ชันที่รับ request แล้วตอบ</>}
        visual={<RouteBoard highlight="chat" />}
      />
      <Explain
        id="77-009"
        section={STORE}
        phase="parts"
        title={<>JSON ต้องถูกแปลงก่อนเป็น req.body</>}
        body={<><C>express.json()</C> อ่าน body ที่เป็น JSON แล้วใส่ใน <C>req.body</C>; ถ้าไม่มี <C>Content-Type: application/json</C> ค่าจะเป็น <C>undefined</C></>}
        visual={<JsonLetter />}
      />
      <Explain
        id="77-010"
        section={STORE}
        phase="parts"
        title={<>เราเป็นคนเลือก status ของ response</>}
        body={<><C>{'res.json({ok:true})'}</C> ตอบ 200; <C>{'res.status(400).json({error})'}</C> ตอบ 400 — status ที่ Part 1 เราเคยอ่าน ตอนนี้เราตั้งเอง</>}
        visual={<ReplyCards />}
      />
      <Code
        id="77-011"
        section={STORE}
        phase="parts"
        title={<>รับ message แล้วตรวจก่อนใช้</>}
        body={<>อ่าน <C>req.body?.message</C>; ถ้าไม่ใช่ string หรือว่าง ตอบ 400 แล้ว <C>return</C> — ถ้าผ่าน จึงไปเรียกครัว</>}
        snippet="lesson"
        lines={[[69, 75]]}
        highlight={[[72, 74]]}
      />
      <Example
        id="77-012"
        section={STORE}
        phase="example"
        title={<>เปิดเซิร์ฟเวอร์แล้วยิง /health</>}
        body={<>ประกาศ route <C>/health</C> ให้ระบบภายนอกเช็ก; รันแล้วได้บรรทัดนี้ — พอร์ต 0 ให้ระบบเลือกเลขสุ่มให้</>}
        notice={<>พอร์ตสุ่ม เปลี่ยนทุกครั้ง</>}
        snippet="listen"
        lines={[[65, 67], [113, 113], [117, 117]]}
      />

      {/* ---------------- Topic 2: SSE ---------------- */}
      <Topic
        id="77-013"
        section={SSE}
        topic="sse"
        title={<>ส่งคำตอบแบบ SSE</>}
        body={<>ครัวผลิตคำตอบทีละท่อน; ถ้ารอให้ครบจาน คำตอบก็มาช้า</>}
        visual={<Wire step="stream" />}
      />
      <Explain
        id="77-014"
        section={SSE}
        phase="know"
        title={<>SSE คือสายที่ส่ง event ได้หลายครั้ง</>}
        body={<>Part 6 เราอ่านสายนี้ฝั่ง client; ตอนนี้เราเป็นคนเขียน — ครัวให้ท่อนไหน เราเขียนท่อนนั้นลงสายทันที</>}
        visual={<Wire step="stream" highlight="stream" />}
      />
      <Explain
        id="77-015"
        section={SSE}
        phase="parts"
        title={<>บอกก่อนว่าสายนี้เป็น event stream</>}
        body={<><C>Content-Type: text/event-stream</C>; <C>Cache-Control: no-cache</C> กัน cache; <C>flushHeaders()</C> ส่งหัวออกก่อน</>}
        visual={<HeaderCard />}
      />
      <Explain
        id="77-016"
        section={SSE}
        phase="parts"
        title={<>หนึ่ง event คือ data: + JSON + บรรทัดว่าง</>}
        body={<><C>data:</C> นำหน้าค่า JSON จาก <C>JSON.stringify</C>; บรรทัดว่าง (<C>{'\\n\\n'}</C>) จบ event — ไม่มีมัน client จะยังไม่เห็น event นั้น</>}
        visual={<EventCard />}
      />
      <Code
        id="77-017"
        section={SSE}
        phase="parts"
        title={<>เขียนทีละท่อนลงสาย</>}
        body={<><C>for await</C> อ่าน <C>llm.stream</C>; เขียนเฉพาะ <C>chunk.text</C> ที่ไม่ว่าง — ก้อนว่างคือความคิดหรือใบเสร็จ (Part 13)</>}
        snippet="lesson"
        lines={[[89, 96]]}
        highlight={[[93, 95]]}
      />
      <Explain
        id="77-018"
        section={SSE}
        phase="parts"
        title={<>[DONE] คือป้ายสุดท้ายที่เราตั้งเอง</>}
        body={<><C>{"res.write('data: [DONE]\\n\\n')"}</C> บอก client ว่าจบแล้ว; <C>res.end()</C> ปิดสายจริง — client หยุดอ่านเมื่อเจอป้ายนี้</>}
        visual={<Wire step="done" highlight="done" />}
      />
      <Output
        id="77-019"
        section={SSE}
        phase="example"
        title={<>ผลจริง: event ต่อกันแล้ว [DONE]</>}
        body={<>แต่ละ event มี <C>data:</C> + JSON + บรรทัดว่าง; ปิดท้ายด้วย <C>[DONE]</C> — client อ่านไปเรื่อย ๆ จนเจอ</>}
        notice={<>ตัด event กลางออก (…)</>}
        snippet="stream"
      />
      <Error
        id="77-020"
        section={SSE}
        phase="watchout"
        title={<>ลืมบรรทัดว่างปิด event</>}
        symptom={<>client เห็นข้อมูล 3 event เป็น event เดียว, <C>JSON.parse</C> พัง</>}
        cause={<>เขียน <C>{'\\n'}</C> เดียว</>}
        fix={<>จบทุก event ด้วย <C>{'\\n\\n'}</C></>}
        visual={<EventCard wrong />}
      />
      <Output
        id="77-021"
        section={SSE}
        phase="watchout"
        title={<>ผลจริง: 4 event กลายเป็น 1</>}
        body={<>ฝั่งถูกได้ 4 event, parse 3; ฝั่งผิดได้ 1 event และ <C>JSON.parse</C> พังที่ position 17</>}
        notice={PROBE}
        snippet="frames"
      />

      {/* ---------------- Topic 3: door ---------------- */}
      <Topic
        id="77-022"
        section={DOOR}
        topic="door"
        title={<>ด่านหน้าประตู: ใครเข้าได้</>}
        body={<>เปิดพอร์ตแล้วใครก็ยิงเข้ามา; ก่อนถึงครัวต้องผ่านด่านตรวจ</>}
        visual={<Gates />}
      />
      <Explain
        id="77-023"
        section={DOOR}
        phase="know"
        title={<>สามด่านก่อนถึงเคาน์เตอร์</>}
        body={<>สามด่านนี้คือ middleware ของ Express; ไม่ผ่านด่านไหนตอบทันที ไม่ต้องเรียกครัว — คนละชั้นกับ middleware ของ agent (Part 27)</>}
        visual={<Gates highlight="flow" />}
      />
      <Explain
        id="77-024"
        section={DOOR}
        phase="parts"
        title={<>ด่านที่ 1: จำกัดขนาด body</>}
        body={<><C>{"express.json({limit:'16kb'})"}</C> รับ body ได้ไม่เกิน 16kb; เกิน → 413 — ค่าเริ่มต้นของ express.json คือ 100kb</>}
        visual={<Gates highlight="body" />}
      />
      <Code
        id="77-025"
        section={DOOR}
        phase="parts"
        title={<>ด่านที่ 2: ตรวจ token ใน header</>}
        body={<>Part 2 เราแนบ token (กุญแจ) กับ <C>Authorization: Bearer …</C>; ตอนนี้ตัด <C>Bearer</C> แล้วเทียบ — ไม่ตรงตอบ 401, <C>/health</C> ยกเว้น</>}
        snippet="lesson"
        lines={[[29, 40]]}
        highlight={[[32, 37]]}
      />
      <Explain
        id="77-026"
        section={DOOR}
        phase="parts"
        title={<>ด่านที่ 3: จำกัด rate limit (โควตา)</>}
        body={<>IP คือเลขที่อยู่ของเครื่อง; Map ใน memory เก็บ <C>count</C> + <C>resetAt</C> ต่อ <C>req.ip</C>; ใช้ได้ 1 ครั้งใน 60 วิ, ครั้งถัดไป → 429</>}
        visual={<Gates highlight="rate" />}
      />
      <Code
        id="77-027"
        section={DOOR}
        phase="parts"
        title={<>ถึงเพดานหรือยัง</>}
        body={<>Map เก็บ <C>entry</C> ต่อ IP; ถ้าครบเพดานตอบ 429 แล้ว <C>return</C>; ถ้ายังไม่ครบ บวก <C>count</C> แล้ว <C>next</C></>}
        snippet="lesson"
        lines={[[43, 43], [46, 48], [56, 58], [61, 62]]}
        highlight={[[56, 58]]}
      />
      <Compare
        id="77-028"
        section={DOOR}
        phase="parts"
        title={<>middleware ต้องจบทางใดทางหนึ่ง</>}
        left={<>ผ่าน: เรียก <C>next()</C> ไป handler ถัดไป</>}
        right={<>หยุด: ตอบแล้ว <C>return</C> ทันที</>}
        takeaway={<>ลืมอย่างใดอย่างหนึ่ง คำขอค้างหรือไหลต่อ</>}
      />
      <Output
        id="77-029"
        section={DOOR}
        phase="example"
        title={<>ผลจริง: ไม่มี token 401, เรียกซ้ำ 429</>}
        body={<>request แรกไม่มี <C>Authorization</C> → 401; request ที่สามมี token แต่เกินโควตา → 429</>}
        notice={<>ตัด stream กลางทาง (…)</>}
        snippet="statuses"
      />
      <Error
        id="77-030"
        section={DOOR}
        phase="watchout"
        title={<>ตอบ 401 แล้วไม่ return</>}
        symptom={<>client ได้ 401 แต่ <C>/chat</C> ยังทำงานและเรียกครัว</>}
        cause={<>ลืม <C>return</C> หลังตอบ</>}
        fix={<><C>return</C> ทันทีหลังตอบ</>}
        visual={<Gates wrong />}
      />
      <Output
        id="77-031"
        section={DOOR}
        phase="watchout"
        title={<>ผลจริง: ครัวถูกเรียก 1 ครั้ง</>}
        body={<>ไม่มี return: ครัวถูกเรียก 1 ครั้ง + <C>Cannot set headers after they are sent</C>; มี return: 0 ครั้ง</>}
        notice={PROBE}
        snippet="auth"
      />

      {/* ---------------- Topic 4: cut ---------------- */}
      <Topic
        id="77-032"
        section={CUT}
        topic="cut"
        title={<>ตัดสายเมื่อไม่มีใครรอ</>}
        body={<>คำขออาจค้าง 30 วิ หรือคนปิดหน้าไปแล้ว; ถ้าไม่หยุด ครัวผลิตต่อ</>}
        visual={<Cut step="why" />}
      />
      <Explain
        id="77-033"
        section={CUT}
        phase="know"
        title={<>งานที่ไม่มีคนรอ ไม่ควรทำต่อ</>}
        body={<>สองเหตุที่ต้องหยุด: ครบเวลา และ client ตัดสาย; ถ้าปล่อยไว้ ครัวผลิตต่อและผู้ให้บริการอาจคิดเงินส่วนนั้น</>}
        visual={<Cut step="why" producing />}
      />
      <Explain
        id="77-034"
        section={CUT}
        phase="parts"
        title={<>AbortController คือสวิตช์หยุด</>}
        body={<><C>new AbortController()</C> สร้างสวิตช์; <C>controller.abort()</C> โยกมัน; ส่ง <C>signal</C> ไปกับ <C>llm.stream</C> เพื่อให้ครัวหยุด</>}
        visual={<Cut step="switch" />}
      />
      <Code
        id="77-035"
        section={CUT}
        phase="parts"
        title={<>ตั้งนาฬิกา 30 วินาที</>}
        body={<><C>setTimeout</C> เรียก <C>abort()</C> เมื่อครบ <C>REQUEST_TIMEOUT_MS</C>; เก็บ timer ไว้ให้ <C>finally</C> clear</>}
        snippet="lesson"
        lines={[[82, 83]]}
        highlight={[[83, 83]]}
      />
      <Code
        id="77-036"
        section={CUT}
        phase="parts"
        title={<>รู้ว่าลูกค้าปิดหน้าไปแล้ว</>}
        body={<><C>res.on('close')</C> เกิดทั้งตอนจบปกติและตอนตัดสาย; เช็ก <C>!res.writableEnded</C> ก่อน abort เพื่อไม่ตัดสายที่จบแล้ว</>}
        snippet="lesson"
        lines={[[85, 87]]}
        highlight={[[86, 86]]}
      />
      <Code
        id="77-037"
        section={CUT}
        phase="parts"
        title={<>เขียน error event แล้วปิดใน finally</>}
        body={<>status 200 ออกไปแล้ว จึงส่ง error กลับมาเป็น <C>data:</C>; <C>finally</C> ทำ <C>clearTimeout</C> + <C>res.end()</C> ให้ทุกทาง</>}
        snippet="lesson"
        lines={[[99, 110]]}
        highlight={[[107, 109]]}
      />
      <Error
        id="77-038"
        section={CUT}
        phase="watchout"
        title={<>ลืม finally: สายค้าง + โปรเซสออกช้า</>}
        symptom={<><C>[DONE]</C> แล้ว แต่สายยังเปิด; โปรเซสออกช้า</>}
        cause={<>ไม่มี <C>clearTimeout</C> + <C>res.end()</C></>}
        fix={<>ใส่ทั้งคู่ใน <C>finally</C></>}
        visual={<Cut step="error" wrong />}
      />
      <Output
        id="77-039"
        section={CUT}
        phase="watchout"
        title={<>ผลจริง: ยังเปิดหลัง [DONE] 700 ms</>}
        body={<>server ปิดที่ 940 ms แต่โปรเซสออกที่ 3020 ms — timer 3 วิไม่ถูก clear</>}
        notice={<>ผลจริงจากโค้ดทดลอง · ย่อ timeout จาก 30 วิเป็น 3 วิ</>}
        snippet="finally"
      />
      <Error
        id="77-040"
        section={CUT}
        phase="watchout"
        title={<>ลูกค้าตัดสายแล้วครัวผลิตต่อ</>}
        symptom={<>client ปิดหลัง 3 ก้อน แต่ครัวผลิตครบ 20</>}
        cause={<>ไม่มี <C>close</C> + <C>abort</C></>}
        fix={<>ดัก <C>close</C> แล้ว abort เมื่อยังไม่จบ</>}
        visual={<Cut step="close" wrong />}
      />
      <Output
        id="77-041"
        section={CUT}
        phase="watchout"
        title={<>ผลจริง: 20/20 กับ 3/20</>}
        body={<>ไม่มี close handler ผลิตครบ 20 ท่อน; มี close handler หยุดที่ 3 ท่อน</>}
        notice={PROBE}
        snippet="gone"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="77-042"
        section="Closing"
        title={<>ร้านจริง vs API นี้</>}
        left={<>เห็นหน้าลูกค้า · โควตากลางร้าน · หยุดครัวทันที</>}
        right={<>เห็นแค่ IP · โควตาใน memory · abort แล้วยังคิดเงิน</>}
        takeaway={<>เทียบได้ถึงเคาน์เตอร์; เลยจากนั้นคิดแบบโค้ด</>}
      />
      <Steps
        id="77-043"
        section="Closing"
        title={<>ก่อนเปิดร้านจริง</>}
        items={[
          <>HTTPS: ปิดเส้นทางดักฟังระหว่างทาง</>,
          <>trust proxy: ให้ <C>req.ip</C> เป็น IP ลูกค้าจริงเมื่อเราอยู่หลัง proxy</>,
          <>Redis: เก็บโควตาไว้ที่เดียวเมื่อมีหลายเครื่อง</>,
        ]}
      />
      <Summary
        id="77-044"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิดเซิร์ฟเวอร์ Express + route</>,
          <>ส่งคำตอบแบบ SSE</>,
          <>ด่าน body / token / โควตา</>,
          <>หยุดด้วย timeout + close</>,
          <>ต่อไป Part 78: state ของ agent</>,
        ]}
      />
      <Sources
        id="77-045"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://expressjs.com/en/guide/using-middleware.html">Express guide: Using middleware (expressjs.com)</A>,
          <A href="https://expressjs.com/en/5x/api/express.html">Express 5 API: express.json, limit (expressjs.com)</A>,
          <A href="https://expressjs.com/en/resources/middleware/body-parser.html">Express body-parser: limit, entity too large (expressjs.com)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events">MDN: Using server-sent events (developer.mozilla.org)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization">MDN: Authorization header (developer.mozilla.org)</A>,
          <A href="https://nodejs.org/api/http.html">Node.js: http.ServerResponse close, end, flushHeaders (nodejs.org)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController">MDN: AbortController (developer.mozilla.org)</A>,
        ]}
      />
    </Deck>
  );
}
