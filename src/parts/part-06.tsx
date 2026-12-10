import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Bowl, Pass, Stack, Stop, Wire } from '../visuals/part-06';
import { listings, meta, outputs, topics } from './part-06.data';

const STREAM = 'stream: true — เสิร์ฟทีละคำ';
const WIRE = 'อ่านสาย SSE: ทีละบรรทัด';
const DELTA = 'delta.content — ท่อนที่เพิ่ม';
const STOP = 'AbortController: หยุดกลางทาง';

export default function Part06() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="6-001"
        section="Opening"
        title={<>คำตอบไหลมาทีละท่อน</>}
        body={<>จบ Part นี้ คุณขอคำตอบแบบสตรีม อ่านทีละท่อน ต่อเป็นข้อความเต็ม และสั่งหยุดกลางทางได้</>}
      />
      <Explain
        id="6-002"
        section="Opening"
        title={<>ทุก Part ที่ผ่านมา: รอจานครบ</>}
        body={<>เรา await ทุกครั้งแล้วได้คำตอบเป็นก้อนเดียวตอนจบ ระหว่างที่โมเดลพิมพ์อยู่ จอว่าง</>}
        visual={<Pass step="wait" />}
      />
      <Explain
        id="6-003"
        section="Opening"
        title={<>สตรีม: คำตอบไหลมาทีละท่อน</>}
        body={<>ไม่ต้องรอให้จบ ท่อนแรกมาถึงแล้วเอาไปแสดงได้เลย เหมือนครัวตักเสิร์ฟระหว่างที่ยังทำอยู่</>}
        visual={<Pass step="stream" />}
      />

      {/* ---------------- Topic 1: stream ---------------- */}
      <Topic id="6-004" section={STREAM} topic="stream" title={<>{STREAM}</>} body={<>บอกใบสั่งว่าอยากได้คำตอบเป็นสาย ไม่ใช่ JSON ก้อนเดียว</>} visual={<Pass step="full" />} />
      <Explain
        id="6-005"
        section={STREAM}
        phase="know"
        title={<>ได้ท่อนแรกก่อนคำตอบจบ</>}
        body={<>โมเดลพิมพ์ไปเรื่อย ๆ พอได้ท่อนใหม่ก็ส่งมาทันที ไม่ต้องรอครบทั้งคำตอบ</>}
        visual={<Pass step="piece" highlight="piece" />}
      />
      <Code
        id="6-006"
        section={STREAM}
        phase="know"
        title={<>สวิตช์อยู่ในใบสั่ง</>}
        body={<><C>stream: true</C> อยู่ใน body ก้อนเดียวกับ <C>model</C> และ <C>messages</C></>}
        snippet="lesson"
        lines={[[42, 50]]}
        highlight={[[47, 47]]}
      />
      <Explain
        id="6-007"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 1: เปิดสตรีม</>}
        body={<>ไม่ใส่ ก็ยังได้ JSON ก้อนเดียวเหมือน Part 1–5; ใส่แล้วได้สายที่ต้องอ่านเองทีละท่อน</>}
        visual={<Pass step="full" highlight="switch" />}
      />
      <Example
        id="6-008"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 2: ขอ usage มาด้วย</>}
        body={<>สตรีมไม่ส่ง usage (จำนวน token ที่ใช้) มาให้; <C>include_usage: true</C> เพิ่มบรรทัดสุดท้ายที่มี <C>usage</C></>}
        snippet="usage"
        lines={[[48, 48], [76, 76]]}
        highlight={[[48, 48]]}
      />
      <Code
        id="6-009"
        section={STREAM}
        phase="example"
        title={<>เรียก streamChat หนึ่งครั้ง</>}
        body={<>เรียกฟังก์ชันที่ห่อ request ไว้ แล้วพิมพ์คำตอบกับจำนวนตัวอักษรที่เก็บได้</>}
        snippet="lesson"
        lines={[[83, 86]]}
      />

      {/* ---------------- Topic 2: wire ---------------- */}
      <Topic id="6-010" section={WIRE} topic="wire" title={<>{WIRE}</>} body={<><C>response.data</C> เป็นสายข้อความ ไม่ใช่ JSON ก้อนเดียว</>} visual={<Wire step="full" />} />
      <Output
        id="6-011"
        section={WIRE}
        phase="know"
        title={<>หนึ่งบรรทัด หนึ่ง event</>}
        body={<>แต่ละบรรทัดขึ้นต้นด้วย <C>data:</C> แล้วตามด้วย JSON; บรรทัดสุดท้ายคือ <C>[DONE]</C></>}
        snippet="raw"
      />
      <Explain
        id="6-012"
        section={WIRE}
        phase="know"
        title={<>ข้อมูลมาถึงเป็นก้อน ตัดกลางบรรทัดได้</>}
        body={<>เราไม่ได้ทั้งบรรทัดในครั้งเดียว จึงต้องมีตัวรอต่อให้ครบก่อน แล้วค่อยอ่านทีละบรรทัด</>}
        visual={<Wire step="split" />}
      />
      <Explain
        id="6-013"
        section={WIRE}
        phase="parts"
        title={<>สามชิ้นที่ทำให้อ่านสายได้</>}
        body={<>ขอสายจาก axios, รวมให้เป็นบรรทัด, แล้วตัด <C>data:</C> ออกก่อน parse</>}
        visual={<Stack steps={['1 responseType', '2 readline', '3 data: + JSON.parse']} />}
      />
      <Code
        id="6-014"
        section={WIRE}
        phase="parts"
        title={<>ชิ้นที่ 1: responseType</>}
        body={<>บอก axios ว่าให้คืนสายข้อมูล ไม่ต้องรอเก็บทั้ง body เป็น string</>}
        snippet="lesson"
        lines={[[51, 54]]}
        highlight={[[52, 52]]}
      />
      <Code
        id="6-015"
        section={WIRE}
        phase="parts"
        title={<>ชิ้นที่ 2: readline รวมบรรทัด</>}
        body={<><C>readline.createInterface</C> รับสายเข้าไป แล้วส่งบรรทัดที่ครบแล้วให้เราทีละบรรทัด</>}
        snippet="lesson"
        lines={[[57, 58]]}
        highlight={[[58, 58]]}
      />
      <Explain
        id="6-016"
        section={WIRE}
        phase="parts"
        title={<>ชิ้นที่ 3: ตัด data: ก่อน parse</>}
        body={<><C>line.slice("data:".length)</C> ตัด prefix ออก เหลือ JSON ที่ <C>JSON.parse</C> อ่านได้</>}
        visual={<Flow steps={['"data: {…}"', 'JSON.parse', 'object']} highlight={1} />}
      />
      <Code
        id="6-017"
        section={WIRE}
        phase="example"
        title={<>ลูปอ่านสาย</>}
        body={<><C>for await</C> ทีละบรรทัด ข้ามที่ไม่ขึ้นต้น <C>data:</C> แล้ว <C>JSON.parse</C> ที่เหลือเป็น <C>chunk</C></>}
        snippet="lesson"
        lines={[[61, 67]]}
      />
      <Error
        id="6-018"
        section={WIRE}
        phase="watchout"
        title={<>ลืม responseType: stream</>}
        symptom={<><C>input.on is not a function</C></>}
        cause={<>axios รอทั้ง body แล้วคืนมาเป็น string</>}
        fix={<>ใส่ <C>responseType: "stream"</C></>}
        visual={<Wire step="buffered" />}
      />
      <Output
        id="6-019"
        section={WIRE}
        phase="watchout"
        title={<>ของจริง: รอจนจบแล้วพัง</>}
        body={<>รอ 2.5 วินาที ได้ string ทั้งก้อน แล้ว <C>readline</C> ใช้ไม่ได้</>}
        snippet="d"
      />
      <Error
        id="6-020"
        section={WIRE}
        phase="watchout"
        title={<>ไม่หยุดที่ [DONE]</>}
        symptom={<><C>SyntaxError</C></>}
        cause={<><C>[DONE]</C> เป็นข้อความปิดสาย ไม่ใช่ JSON</>}
        fix={<>break ก่อน <C>JSON.parse</C></>}
        visual={<Wire step="done" />}
      />
      <Output
        id="6-021"
        section={WIRE}
        phase="watchout"
        title={<>ของจริง: พังที่บรรทัด [DONE]</>}
        body={<>อ่านข้อความได้จนจบ แล้วพังตอน parse บรรทัด <C>[DONE]</C></>}
        snippet="c"
      />

      {/* ---------------- Topic 3: delta ---------------- */}
      <Topic id="6-022" section={DELTA} topic="delta" title={<>{DELTA}</>} body={<>ท่อนละส่วน ต่อกันเป็นคำตอบเต็ม</>} visual={<Bowl step="fill" />} />
      <Explain
        id="6-023"
        section={DELTA}
        phase="know"
        title={<>delta คือส่วนที่เพิ่ม ไม่ใช่ทั้งข้อความ</>}
        body={<>แต่ละท่อนพกมาแค่ส่วนใหม่ของประโยค; ต่อทุกส่วนตามลำดับจึงได้คำตอบเต็ม</>}
        visual={<Bowl step="delta" highlight="piece" />}
      />
      <Output
        id="6-024"
        section={DELTA}
        phase="know"
        title={<>ของจริง: 28 ท่อนต่อกัน</>}
        body={<>ท่อนละคำหรือสองคำ ต่อกันได้เรื่องตลกเต็มเรื่อง</>}
        notice={<>ตัดบางท่อนและข้อความที่เหลือ (…)</>}
        snippet="fragments"
      />
      <Code
        id="6-025"
        section={DELTA}
        phase="parts"
        title={<>ขั้นที่ 1: อ่าน delta.content</>}
        body={<><C>choices[0].delta.content</C> คือส่วนใหม่; ท่อนที่ไม่มีข้อความให้ข้าม</>}
        snippet="lesson"
        lines={[[67, 68]]}
        highlight={[[68, 68]]}
      />
      <Code
        id="6-026"
        section={DELTA}
        phase="parts"
        title={<>ขั้นที่ 2: ต่อด้วย +=</>}
        body={<><C>answer += delta</C> เก็บทุกท่อน; เขียนออกจอทันทีด้วย <C>process.stdout.write</C></>}
        snippet="lesson"
        lines={[[70, 73]]}
        highlight={[[72, 72]]}
      />
      <Code
        id="6-027"
        section={DELTA}
        phase="example"
        title={<>ลูปที่ต่อคำตอบ</>}
        body={<>เปิดสายด้วย <C>readline</C> แล้วต่อ delta ลง <C>answer</C> ทุกท่อน</>}
        snippet="lesson"
        lines={[[58, 58], [68, 68], [70, 73]]}
        highlight={[[72, 72]]}
      />
      <Output
        id="6-028"
        section={DELTA}
        phase="example"
        title={<>ผลจริง: 140 ตัวอักษร</>}
        body={<>ต่อครบทุกท่อนแล้วได้เรื่องตลกเต็มเรื่อง พร้อมจำนวนตัวอักษรที่นับได้</>}
        snippet="run"
      />
      <Error
        id="6-029"
        section={DELTA}
        phase="watchout"
        title={<>อ่าน message.content ในท่อน</>}
        symptom={<><C>TypeError</C> reading &lsquo;content&rsquo;</>}
        cause={<>ท่อนมี <C>delta</C> ไม่มี <C>message</C></>}
        fix={<>อ่าน <C>delta.content</C></>}
        visual={<Bowl step="wrong" />}
      />
      <Output
        id="6-030"
        section={DELTA}
        phase="watchout"
        title={<>ของจริง: choices[0] ไม่มี message</>}
        body={<>ในท่อนมี index, finish_reason, logprobs, delta — ไม่มี <C>message</C></>}
        snippet="a"
      />
      <Error
        id="6-031"
        section={DELTA}
        phase="watchout"
        title={<>ใช้ = แทน +=</>}
        symptom={<>คำตอบเหลือแค่ท่อนสุดท้าย</>}
        cause={<>เขียนทับของเดิมทุกท่อน</>}
        fix={<><C>answer += delta</C></>}
        visual={<Bowl step="last" />}
      />
      <Output
        id="6-032"
        section={DELTA}
        phase="watchout"
        title={<>ของจริง: เหลือ 4 ตัวอักษร</>}
        body={<>ได้ 4 ท่อน แต่ <C>answer</C> เหลือแค่ <C>{'" มาก"'}</C> เพราะทับของเดิม</>}
        snippet="b"
      />

      {/* ---------------- Topic 4: abort ---------------- */}
      <Topic id="6-033" section={STOP} topic="abort" title={<>{STOP}</>} body={<>ผู้ใช้กดหยุดได้ ไม่ต้องรอจนจบ</>} visual={<Stop step="signal" />} />
      <Explain
        id="6-034"
        section={STOP}
        phase="know"
        title={<>ระหว่างที่ยังพิมพ์ ผู้ใช้เปลี่ยนใจได้</>}
        body={<>เราส่งสัญญาณยกเลิกไปกับ request; การอ่านสายหยุดทันที และข้อความที่มาแล้วยังอยู่</>}
        visual={<Stop step="abort" />}
      />
      <Explain
        id="6-035"
        section={STOP}
        phase="parts"
        title={<>สามชิ้นของการยกเลิก</>}
        body={<>controller, signal ที่แนบไปกับ request, และการสั่ง abort</>}
        visual={<Stack steps={['1 AbortController', '2 signal', '3 abort()']} />}
      />
      <Explain
        id="6-036"
        section={STOP}
        phase="parts"
        title={<>ชิ้นที่ 1: AbortController</>}
        body={<>สร้าง controller หนึ่งตัว; มันถือ <C>signal</C> ที่บอกว่ายกเลิกแล้วหรือยัง</>}
        visual={<Stop step="signal" highlight="controller" />}
      />
      <Explain
        id="6-037"
        section={STOP}
        phase="parts"
        title={<>ชิ้นที่ 2: ส่ง signal ไปกับ request</>}
        body={<>ใส่ <C>signal</C> ใน config ของ <C>post</C>; request นั้นจะถูกยกเลิกเมื่อ signal ถูกสั่ง</>}
        visual={<Stop step="signal" highlight="wire" />}
      />
      <Code
        id="6-038"
        section={STOP}
        phase="parts"
        title={<>ชิ้นที่ 3: ตั้งเวลาแล้ว abort()</>}
        body={<><C>new AbortController()</C> สร้างตัวถือ; <C>controller.abort()</C> สั่งยกเลิก</>}
        snippet="lesson"
        lines={[[91, 92]]}
        highlight={[[92, 92]]}
      />
      <Code
        id="6-039"
        section={STOP}
        phase="example"
        title={<>ดัก error ของการยกเลิก</>}
        body={<>ถ้าเป็น error ของการยกเลิก (<C>axios.isCancel</C> หรือชื่อ <C>AbortError</C>) ให้จบอย่างสุภาพ; ไม่ใช่ก็ throw ต่อ</>}
        snippet="lesson"
        lines={[[99, 106]]}
        highlight={[[101, 102]]}
      />
      <Output
        id="6-040"
        section={STOP}
        phase="example"
        title={<>ผลจริง: [aborted]</>}
        body={<>request ถูกยกเลิก แล้ว catch พิมพ์ข้อความแทนการ throw</>}
        snippet="abort3"
      />
      <Output
        id="6-041"
        section={STOP}
        phase="example"
        title={<>ของจริง: ข้อความที่มาแล้วยังอยู่</>}
        body={<>ครัวจริงเอากลับไม่ได้ แต่ข้อความที่พิมพ์แล้วยังอยู่ใน <C>answer</C></>}
        notice={<>โค้ดเดียวกัน แต่ abort ที่ 10 วินาที (…)</>}
        snippet="abort10"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="6-042"
        section="Closing"
        title={<>สตรีมหรือรอทั้งก้อน</>}
        left={<>รอทั้งก้อน: ได้ JSON ทีเดียว ใช้ต่อง่าย แต่รอจนจบ</>}
        right={<>สตรีม: เห็นคำแรกเร็ว แต่ต้องอ่านสายและต่อท่อนเอง</>}
        takeaway={<>แชทใช้สตรีม งานเบื้องหลังรอทั้งก้อนพอ</>}
      />
      <Summary
        id="6-043"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิดสตรีมด้วย <C>stream: true</C></>,
          <>อ่าน SSE ด้วย <C>responseType</C> + <C>readline</C></>,
          <>ต่อ <C>delta.content</C> ด้วย <C>+=</C></>,
          <>ยกเลิกด้วย <C>AbortController</C></>,
          <>ต่อไป Part 7: CLI chat</>,
        ]}
      />
      <Sources
        id="6-044"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://platform.openai.com/docs/guides/streaming-responses">OpenAI: Streaming API responses (platform.openai.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: stream, stream_options, chat completion chunk (github.com/openai/openai-openapi)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events">MDN: Using server-sent events (developer.mozilla.org)</A>,
          <A href="https://nodejs.org/api/readline.html">Node.js: readline (nodejs.org)</A>,
          <A href="https://axios-http.com/docs/req_config">Axios: request config, responseType (axios-http.com)</A>,
          <A href="https://axios-http.com/docs/cancellation">Axios: cancellation with AbortController (axios-http.com)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController">MDN: AbortController (developer.mozilla.org)</A>,
        ]}
      />
    </Deck>
  );
}
