import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { CutLine, DoorGates, HttpShop, SseWire, Stack } from '../visuals/part-77';
import { listings, meta, outputs, topics } from './part-77.data';

const STORE = 'เปิดร้าน HTTP API';
const SSE = 'ส่งคำตอบแบบ SSE';
const DOOR = 'ด่านหน้าประตู: ใครเข้าได้';
const CUT = 'ตัดสายเมื่อไม่มีใครรอ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part77() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="77-001"
        section="Opening"
        title={<>HTTP API: เปิดร้านแชตของเราเอง</>}
        body={<>จบ Part นี้ คุณเปิดเซิร์ฟเวอร์ Express ที่รับแชตจากแอปอื่น ส่งคำตอบแบบสตรีม และใส่ด่านป้องกันพื้นฐานได้</>}
      />
      <Explain
        id="77-002"
        section="Opening"
        title={<>ที่ผ่านมา: โค้ดเราเป็นลูกค้า</>}
        body={<>ทุก Part ที่ผ่านมา โค้ดเราสร้าง request ไปสั่งครัว <B>llm</B> แล้วรอคำตอบ — Part 6 อ่านสาย SSE ฝั่ง client</>}
        visual={<HttpShop step="before" />}
      />
      <Explain
        id="77-003"
        section="Opening"
        title={<>Part นี้: เราเป็นคนรับออร์เดอร์</>}
        body={<>แอปอื่นส่งข้อความมาที่ <C>/chat</C>; เซิร์ฟเวอร์เราไปสั่งครัวให้แล้วยกคำตอบกลับไป — เราเป็นคนกลาง</>}
        visual={<HttpShop step="counter" />}
      />

      {/* ---------------- Topic 1: store ---------------- */}
      <Topic
        id="77-004"
        section={STORE}
        topic="store"
        title={<>เปิดร้าน HTTP API</>}
        body={<>แอปอื่นเรียกเราเป็น URL</>}
        visual={<HttpShop step="counter" />}
      />
      <Explain
        id="77-005"
        section={STORE}
        phase="know"
        title={<>HTTP API คือหน้าร้านที่โปรแกรมคุยกัน</>}
        body={<>แอปอื่นส่ง method + path + header + body มา; เราตอบด้วย status code + body — ต่างจากตอนที่เราเป็นคนเรียก</>}
        visual={<HttpShop step="counter" highlight="request" />}
      />
      <Explain
        id="77-006"
        section={STORE}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของหน้าร้าน</>}
        body={<>แอป, เส้นทาง, ของที่ส่งมา และของที่ส่งกลับ</>}
        visual={<Stack steps={['1 app + listen', '2 route', '3 req.body', '4 res + status']} />}
      />
      <Explain
        id="77-007"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 1: app กับ listen</>}
        body={<><C>express()</C> สร้างแอป; <C>app.disable</C> ปิดป้าย X-Powered-By; <C>app.listen</C> เปิดพอร์ตและรอคำขอ</>}
        visual={<HttpShop step="counter" highlight="server" />}
      />
      <Explain
        id="77-008"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 2: route = method + path</>}
        body={<><C>app.post('/chat', handler)</C> ทำงานเมื่อมี POST /chat; <C>app.get('/health')</C> เป็นอีกประตูหนึ่ง</>}
        visual={<HttpShop step="route" highlight="route" />}
      />
      <Explain
        id="77-009"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 3: req.body จาก JSON</>}
        body={<><C>express.json()</C> แปลง JSON; ต้องมี <C>Content-Type</C>; ไม่ใส่ → <C>req.body</C> undefined; เช็ก message ก่อนใช้</>}
        visual={<Flow steps={['JSON body', 'express.json()', 'req.body']} highlight={1} />}
      />
      <Explain
        id="77-010"
        section={STORE}
        phase="parts"
        title={<>ชิ้นที่ 4: res เลือก status เอง</>}
        body={<><C>{'res.json({ok:true})'}</C> = 200; <C>{'res.status(400).json({error})'}</C> = 400; status ที่เคยอ่านตอนเรียก ตอนนี้เราเป็นคนเลือก</>}
        visual={<HttpShop step="status" highlight="response" />}
      />
      <Example
        id="77-011"
        section={STORE}
        phase="example"
        title={<>เซิร์ฟเวอร์ที่รันได้จริง</>}
        body={<>เปิดพอร์ต, ประกาศ <C>/health</C> ให้ระบบภายนอกเช็ก — รันแล้วได้บรรทัดนี้</>}
        notice={<>พอร์ตสุ่ม เปลี่ยนทุกครั้ง</>}
        snippet="listen"
        lines={[[65, 67], [113, 113], [117, 117]]}
      />

      {/* ---------------- Topic 2: SSE ---------------- */}
      <Topic
        id="77-012"
        section={SSE}
        topic="sse"
        title={<>ส่งคำตอบแบบ SSE</>}
        body={<>ทีละท่อน ไม่รอจานครบ</>}
        visual={<SseWire step="stream" />}
      />
      <Explain
        id="77-013"
        section={SSE}
        phase="know"
        title={<>SSE คือส่งข้อความทีละก้อนบนสายเดียว</>}
        body={<>รูปเดียวกับที่ Part 6 อ่าน — ตอนนี้เราเป็นคนเขียน: ครัวผลิตท่อนไหน ส่งท่อนนั้นทันที client เห็นคำค่อย ๆ ขึ้น</>}
        visual={<SseWire step="stream" highlight="stream" />}
      />
      <Explain
        id="77-014"
        section={SSE}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของสาย SSE</>}
        body={<>หัวสาย, หนึ่ง event, ลูปเขียน และการปิดสาย</>}
        visual={<Stack steps={['1 headers', '2 frame', '3 loop', '4 DONE + end']} />}
      />
      <Explain
        id="77-015"
        section={SSE}
        phase="parts"
        title={<>ชิ้นที่ 1: headers ของสาย event</>}
        body={<><C>Content-Type: text/event-stream</C>; <C>Cache-Control: no-cache</C>; <C>Connection: keep-alive</C>; <C>flushHeaders()</C> ส่งหัวก่อน</>}
        visual={<SseWire step="headers" highlight="headers" />}
      />
      <Explain
        id="77-016"
        section={SSE}
        phase="parts"
        title={<>ชิ้นที่ 2: หนึ่ง event</>}
        body={<>รูปเดียวกับที่ Part 6 อ่าน — ตอนนี้เราเป็นคนเขียน: <C>data:</C> + ค่า + บรรทัดว่าง; ค่าคือ JSON จาก <C>JSON.stringify</C>; <C>{'\\n\\n'}</C> จบ event</>}
        visual={<SseWire step="frame" highlight="frame" />}
      />
      <Code
        id="77-017"
        section={SSE}
        phase="parts"
        title={<>ชิ้นที่ 3: ลูปเขียนทีละ chunk</>}
        body={<><C>for await</C> อ่าน <C>llm.stream</C>; เขียนเฉพาะ <C>chunk.text</C> ที่ไม่ว่าง — ก้อนว่างคือความคิด/ใบเสร็จ (Part 13); <C>signal</C> มาจากหัวข้อ 4</>}
        snippet="lesson"
        lines={[[89, 96]]}
      />
      <Explain
        id="77-018"
        section={SSE}
        phase="parts"
        title={<>ชิ้นที่ 4: [DONE] แล้วปิดสาย</>}
        body={<>รูปเดียวกับที่ Part 6 อ่าน — ตอนนี้เราเป็นคนเขียน: <C>{'res.write(\'data: [DONE]\\n\\n\')'}</C> เป็นป้ายที่เราตั้ง; <C>res.end()</C> ปิดจริง</>}
        visual={<SseWire step="done" highlight="done" />}
      />
      <Output
        id="77-019"
        section={SSE}
        phase="example"
        title={<>ผลจริง: เฟรมต่อกันแล้ว [DONE]</>}
        body={<>เฟรมข้อความมี <C>data:</C> + JSON + บรรทัดว่าง; ปิดท้ายด้วย <C>[DONE]</C> — client อ่านไปเรื่อย ๆ จนเจอ</>}
        notice={<>ตัดเฟรมกลางออก (…)</>}
        snippet="stream"
      />
      <Explain
        id="77-020"
        section={SSE}
        phase="watchout"
        title={<>ต่อไป: 1 เรื่อง (2 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้: รูป event ที่ผิด</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="77-021"
        section={SSE}
        phase="watchout"
        title={<>ลืมบรรทัดว่างปิด event</>}
        symptom={<>client เห็น 3 เฟรมเป็น event เดียว, <C>JSON.parse</C> พัง</>}
        cause={<>เขียน <C>{'\\n'}</C> เดียว</>}
        fix={<>จบทุก event ด้วย <C>{'\\n\\n'}</C></>}
        visual={<SseWire step="frame" wrong />}
      />
      <Output
        id="77-022"
        section={SSE}
        phase="watchout"
        title={<>ผลจริง: 3 เฟรมกลายเป็น 1 event</>}
        body={<>ฝั่งถูก parse ได้ 3; ฝั่งผิด parse ไม่ได้และขึ้น position 17</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="frames"
      />

      {/* ---------------- Topic 3: door ---------------- */}
      <Topic
        id="77-023"
        section={DOOR}
        topic="door"
        title={<>ด่านหน้าประตู: ใครเข้าได้</>}
        body={<>กุญแจ โควตา และขนาดกระเป๋า</>}
        visual={<DoorGates step="all" />}
      />
      <Explain
        id="77-024"
        section={DOOR}
        phase="know"
        title={<>สามด่านก่อนถึงเคาน์เตอร์</>}
        body={<>ด่าน HTTP 3 จุด: body → กุญแจ → โควตา; ไม่ผ่านตอบทันที — middleware ที่นี่คนละชั้นกับของ agent (Part 27)</>}
        visual={<DoorGates step="all" highlight="flow" />}
      />
      <Explain
        id="77-025"
        section={DOOR}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของด่าน</>}
        body={<>ขนาด body, กุญแจ, โควตา และการผ่านด่าน</>}
        visual={<Stack steps={['1 body limit', '2 กุญแจ', '3 rate limit', '4 next/return']} />}
      />
      <Explain
        id="77-026"
        section={DOOR}
        phase="parts"
        title={<>ชิ้นที่ 1: เพดานขนาด body</>}
        body={<><C>{'express.json({limit:\'16kb\'})'}</C>; เกิน → 413; ค่าเริ่มต้น 100kb; ตัวแปลงอ่าน body ก่อนด่านอื่น</>}
        visual={<DoorGates step="body" highlight="body" />}
      />
      <Code
        id="77-027"
        section={DOOR}
        phase="parts"
        title={<>ชิ้นที่ 2: กุญแจ (token) ในโค้ด</>}
        body={<>Part 2 เราแนบ <C>Bearer</C> — ตอนนี้เราตรวจ: ตัด scheme, เทียบ token; <C>dev-token</C> เดโม; ไม่ตรง 401; <C>/health</C> ยกเว้น</>}
        snippet="lesson"
        lines={[[19, 19], [29, 40]]}
      />
      <Explain
        id="77-028"
        section={DOOR}
        phase="parts"
        title={<>ชิ้นที่ 3: โควตาต่อเครื่อง (IP)</>}
        body={<>Map ใน memory เก็บ count + เวลารีเซ็ต ต่อ <C>req.ip</C> (ที่อยู่เครื่อง); หน้าต่าง 60 วิ; เกิน → 429</>}
        visual={<DoorGates step="rate" highlight="rate" />}
      />
      <Explain
        id="77-029"
        section={DOOR}
        phase="parts"
        title={<>ชิ้นที่ 4: ผ่านด้วย next หรือหยุดด้วย return</>}
        body={<>middleware ต้องเรียก <C>next()</C> เพื่อผ่าน หรือตอบแล้ว <C>return</C>; ลืมอย่างใดอย่างหนึ่ง คำขอค้างหรือไหลต่อ</>}
        visual={<DoorGates step="next" highlight="next" />}
      />
      <Output
        id="77-030"
        section={DOOR}
        phase="example"
        title={<>ผลจริง: ไม่มีกุญแจ 401, เรียกซ้ำ 429</>}
        body={<>คำขอแรกไม่มี <C>Authorization</C> → 401; คำขอที่สามมีกุญแจแต่เกินโควตา → 429</>}
        notice={<>ตัดสตรีมกลางทาง (…)</>}
        snippet="statuses"
      />
      <Explain
        id="77-031"
        section={DOOR}
        phase="watchout"
        title={<>ต่อไป: 1 เรื่อง (2 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้: ตอบ 401 แล้วไม่ return</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="77-032"
        section={DOOR}
        phase="watchout"
        title={<>ตอบ 401 แล้วไม่ return</>}
        symptom={<>client ได้ 401 แต่ <C>/chat</C> ยังทำงานและเรียกครัว</>}
        cause={<>ลืม <C>return</C></>}
        fix={<><C>return</C> ทันทีหลังตอบ</>}
        visual={<DoorGates step="next" wrong />}
      />
      <Output
        id="77-033"
        section={DOOR}
        phase="watchout"
        title={<>ผลจริง: ครัวถูกเรียก 1 ครั้ง</>}
        body={<>ไม่มี return: kitchen 1 ครั้ง + <C>ERR_HTTP_HEADERS_SENT</C>; มี return: 0 ครั้ง</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="auth"
      />

      {/* ---------------- Topic 4: cut ---------------- */}
      <Topic
        id="77-034"
        section={CUT}
        topic="cut"
        title={<>ตัดสายเมื่อไม่มีใครรอ</>}
        body={<>หมดเวลา · ลูกค้าจากไป · เก็บกวาด</>}
        visual={<CutLine step="close" />}
      />
      <Explain
        id="77-035"
        section={CUT}
        phase="know"
        title={<>งานที่ไม่มีคนรอ ไม่ควรทำต่อ</>}
        body={<>คำขออาจรอเกิน 30 วิ หรือลูกค้าปิดหน้าไปแล้ว; ถ้าไม่หยุด ครัวผลิตต่อ — ผู้ให้บริการอาจยังคิดเงินส่วนที่ผลิตไปแล้ว</>}
        visual={<CutLine step="why" />}
      />
      <Explain
        id="77-036"
        section={CUT}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของการตัดสาย</>}
        body={<>สวิตช์หยุด, นาฬิกา, สัญญาณลูกค้าจากไป และการเก็บกวาด</>}
        visual={<Stack steps={['1 AbortController', '2 timeout', '3 client close', '4 error frame + end']} />}
      />
      <Explain
        id="77-037"
        section={CUT}
        phase="parts"
        title={<>ชิ้นที่ 1: AbortController + signal</>}
        body={<><C>new AbortController()</C> สร้างสวิตช์; <C>controller.abort()</C> โยก; ส่ง <C>signal</C> ไปกับ <C>llm.stream</C> เพื่อให้ครัวหยุด</>}
        visual={<CutLine step="switch" highlight="switch" />}
      />
      <Explain
        id="77-038"
        section={CUT}
        phase="parts"
        title={<>ชิ้นที่ 2: นาฬิกา 30 วินาที</>}
        body={<><C>{'setTimeout(() => controller.abort(), 30_000)'}</C>; ครบเวลา → abort; ต้อง <C>clearTimeout</C> ใน <C>finally</C></>}
        visual={<CutLine step="timer" highlight="timer" />}
      />
      <Explain
        id="77-039"
        section={CUT}
        phase="parts"
        title={<>ชิ้นที่ 3: รู้ว่าลูกค้าตัดสาย</>}
        body={<><C>res.on('close')</C> เกิดทั้งตอนจบปกติและตอนตัดสาย; เช็ก <C>!res.writableEnded</C> (สายยังไม่จบ) ก่อน abort</>}
        visual={<CutLine step="close" highlight="close" />}
      />
      <Code
        id="77-040"
        section={CUT}
        phase="parts"
        title={<>ชิ้นที่ 4: error frame + finally ในโค้ด</>}
        body={<>หลังสตรีม status 200 ออกแล้ว; error เป็น <C>data:</C>; <C>finally</C> ทำ <C>clearTimeout</C> + <C>res.end()</C></>}
        snippet="lesson"
        lines={[[99, 110]]}
      />
      <Explain
        id="77-041"
        section={CUT}
        phase="watchout"
        title={<>ต่อไป: 2 เรื่อง (4 สไลด์)</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้: ลืม finally และลืม abort เมื่อลูกค้าจากไป</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="77-042"
        section={CUT}
        phase="watchout"
        title={<>ลืม finally: สายค้าง + โปรเซสออกช้า</>}
        symptom={<><C>[DONE]</C> แล้วค้าง, โปรเซสออกช้า</>}
        cause={<>ไม่มี <C>clearTimeout</C> + <C>res.end()</C></>}
        fix={<>ใส่ทั้งคู่ใน <C>finally</C></>}
        visual={<CutLine step="error" wrong />}
      />
      <Output
        id="77-043"
        section={CUT}
        phase="watchout"
        title={<>ผลจริง: ยังเปิดหลัง [DONE] 700 ms</>}
        body={<>server ปิดที่ 940 ms แต่โปรเซสออกที่ 3020 ms — timer 3 วิไม่ถูก clear</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ย่อ timeout จาก 30 วินาทีเป็น 3 วินาที</>}
        snippet="finally"
      />
      <Error
        id="77-044"
        section={CUT}
        phase="watchout"
        title={<>ลูกค้าตัดสายแล้วผลิตต่อ</>}
        symptom={<>client ปิดหลัง 3 ก้อน, ครัวผลิตครบ 20</>}
        cause={<>ไม่มี <C>close</C> + <C>abort</C></>}
        fix={<>ดัก <C>close</C> แล้ว abort เมื่อยังไม่จบ</>}
        visual={<CutLine step="close" wrong />}
      />
      <Output
        id="77-045"
        section={CUT}
        phase="watchout"
        title={<>ผลจริง: 20/20 กับ 3/20</>}
        body={<>ไม่มี close handler ผลิตครบ 20 ท่อน; มี close handler หยุดที่ 3 ท่อน</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="gone"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="77-046"
        section="Closing"
        title={<>ร้านจริง vs API นี้</>}
        left={<>เห็นหน้า · โควตากลางสาขา · หยุดครัวทันที</>}
        right={<>เห็นแค่ IP · โควตาใน memory · abort ไม่ได้แปลว่าไม่คิดเงิน</>}
        takeaway={<>เทียบกับร้านได้ถึงเคาน์เตอร์ เลยจากนั้นต้องคิดแบบโค้ด</>}
      />
      <Summary
        id="77-047"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>server + SSE</>,
          <>ด่าน body / กุญแจ / โควตา</>,
          <>หยุดด้วย timeout + close</>,
          <>จริง: HTTPS + trust proxy + Redis</>,
          <>ต่อไป Part 78: state schema</>,
        ]}
      />
      <Sources
        id="77-048"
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
