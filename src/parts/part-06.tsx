import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Bowl, Service, Stack, Stop, Wire } from '../visuals/part-06';
import { listings, meta, outputs, topics } from './part-06.data';

const STREAM = 'stream: true — เสิร์ฟทีละคำ';
const WIRE = 'อ่านสาย SSE: ทีละบรรทัด';
const DELTA = 'delta.content — ท่อนที่เพิ่ม';
const STOP = 'AbortController: หยุดกลางทาง';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part06() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="6-001"
        section="Opening"
        title={<>คำตอบไหลมาทีละท่อน</>}
        body={<>จบ Part นี้ คุณเปิดสตรีมให้โมเดลตอบทีละท่อน อ่านและต่อท่อนนั้น และกดหยุดกลางทางได้</>}
      />
      <Explain
        id="6-002"
        section="Opening"
        title={<>ทุกครั้งที่ผ่านมา: รอจานครบ</>}
        body={<>เรา await ทุกครั้ง ได้คำตอบเป็นก้อนเดียวตอนจบ ระหว่างนั้นไม่มีอะไรขึ้นจอ เหมือนครัวทำเสร็จแล้วยกมาทีเดียว</>}
        visual={<Service step="wait" />}
      />
      <Explain
        id="6-003"
        section="Opening"
        title={<>สตรีม: ครัวเสิร์ฟทีละคำ</>}
        body={<>สตรีมคือสายข้อมูลที่ไหลมาทีละท่อน เราเห็นคำแรกได้ก่อนคำตอบจบ เหมือนครัวตักเสิร์ฟขณะยังทำอยู่</>}
        visual={<Service step="stream" receipt={false} />}
      />

      {/* ---------------- Topic 1: stream ---------------- */}
      <Topic id="6-004" section={STREAM} topic="stream" title={<>stream: true — เสิร์ฟทีละคำ</>} body={<>เปิดสตรีม แล้วดูผลที่ได้</>} visual={<Service step="stream" />} />
      <Explain
        id="6-005"
        section={STREAM}
        phase="know"
        title={<>ท่อนละนิด ระหว่างที่ยังพิมพ์</>}
        body={<>โมเดลสร้างข้อความไปเรื่อย ๆ พอได้ท่อนใหม่ (ก้อนข้อมูลหนึ่งครั้ง) ก็ส่งมาทันที ไม่รอครบทั้งคำตอบ</>}
        visual={<Service step="piece" highlight="piece" />}
      />
      <Code
        id="6-006"
        section={STREAM}
        phase="know"
        title={<>เปิดสตรีมในใบสั่ง</>}
        body={<><C>stream: true</C> เปิดสตรีม; <C>stream_options</C> ขอจำนวน token มาด้วยตอนจบ</>}
        snippet="lesson"
        lines={[[42, 50]]}
        highlight={[[47, 48]]}
      />
      <Explain
        id="6-007"
        section={STREAM}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของใบสั่งสตรีม</>}
        body={<>สวิตช์เปิดสตรีม และการขอจำนวน token ซึ่งมาเป็นท่อนสุดท้าย</>}
        visual={<Flow steps={['stream: true', 'stream_options']} />}
      />
      <Explain
        id="6-008"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 1: stream: true</>}
        body={<>บอกว่าอยากได้คำตอบเป็นสาย ไม่ใช่ JSON ก้อนเดียว ข้อความจะไหลมาทีละท่อน</>}
        visual={<Service step="stream" highlight="switch" />}
      />
      <Example
        id="6-009"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 2: ขอ usage ด้วย</>}
        body={<>ปกติสตรีมไม่ส่ง usage (จำนวน token); ใส่ <C>include_usage: true</C> แล้วได้ท่อนสุดท้ายที่ choices ว่าง</>}
        notice={<>ตัดรายละเอียด token และ cost (…)</>}
        snippet="usage"
        lines={[[48, 48], [76, 76]]}
      />
      <Example
        id="6-010"
        section={STREAM}
        phase="example"
        title={<>เรียกแล้วดูผล</>}
        body={<>เรียก <C>streamChat</C> (ฟังก์ชันที่ห่อ request ไว้) แล้วพิมพ์คำตอบกับจำนวนตัวอักษร</>}
        notice={<>ตัดคำตอบที่เหลือและ usage (…)</>}
        snippet="run"
        lines={[[84, 86]]}
      />

      {/* ---------------- Topic 2: wire ---------------- */}
      <Topic id="6-011" section={WIRE} topic="wire" title={<>อ่านสาย SSE: ทีละบรรทัด</>} body={<>axios ส่งสายมา เราแบ่งอ่านทีละ event</>} visual={<Wire step="full" />} />
      <Explain
        id="6-012"
        section={WIRE}
        phase="know"
        title={<>สายที่ได้ไม่ใช่ JSON ก้อนเดียว</>}
        body={<><C>response.data</C> เป็นสายข้อมูลข้อความแบบ SSE (Server-Sent Events): แต่ละ event คั่นด้วยบรรทัดว่าง ขึ้นต้น <C>data:</C> แล้วเป็น JSON</>}
        visual={<Wire step="lines" />}
      />
      <Output
        id="6-013"
        section={WIRE}
        phase="know"
        title={<>ของจริงบนสาย</>}
        body={<>หนึ่งบรรทัด = หนึ่ง event; <C>delta.content</C> คือข้อความของท่อนนี้; จบด้วย <C>[DONE]</C></>}
        notice={<>ตัด id, extra_fields และฟิลด์อื่น (…)</>}
        snippet="raw"
      />
      <Explain
        id="6-014"
        section={WIRE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นที่ทำให้อ่านสายได้</>}
        body={<>แปลงสายเป็น stream, รวมบรรทัดที่ถูกตัด, แล้วตัด <C>data:</C> ออกก่อน parse</>}
        visual={<Stack steps={['1 responseType', '2 readline', '3 data: + parse']} />}
      />
      <Explain
        id="6-015"
        section={WIRE}
        phase="parts"
        title={<>ชิ้นที่ 1: responseType</>}
        body={<>บอก axios ว่าไม่ต้องรอเก็บทั้งก้อน ให้คืนสายข้อมูล (Readable stream) มาให้อ่านทีละส่วน</>}
        visual={<Wire step="tap" />}
      />
      <Explain
        id="6-016"
        section={WIRE}
        phase="parts"
        title={<>ชิ้นที่ 2: readline รวมบรรทัด</>}
        body={<>ข้อมูลมาถึงเป็นก้อน อาจตัดกลางบรรทัด; readline รอจนได้บรรทัดครบแล้วส่งให้ทีละบรรทัด</>}
        visual={<Wire step="cut" />}
      />
      <Explain
        id="6-017"
        section={WIRE}
        phase="parts"
        title={<>ชิ้นที่ 3: ตัด data: แล้ว parse</>}
        body={<>แต่ละบรรทัดขึ้นต้น <C>data:</C>; ตัด prefix ออกแล้ว <C>JSON.parse</C> ที่เหลือ</>}
        visual={<Wire step="data" />}
      />
      <Code
        id="6-018"
        section={WIRE}
        phase="example"
        title={<>ลูปอ่านสาย</>}
        body={<><C>for await</C> ทีละบรรทัด; ข้ามที่ไม่ใช่ <C>data:</C>; หยุดที่ <C>[DONE]</C> ก่อน parse</>}
        snippet="lesson"
        lines={[[58, 58], [61, 68]]}
      />
      <Explain
        id="6-019"
        section={WIRE}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="6-020"
        section={WIRE}
        phase="watchout"
        title={<>ลืม responseType: stream</>}
        symptom={<><C>input.on is not a function</C></>}
        cause={<>axios รอทั้ง body เป็น string</>}
        fix={<>ใส่ <C>responseType: "stream"</C></>}
        visual={<Wire step="buffered" />}
      />
      <Output
        id="6-021"
        section={WIRE}
        phase="watchout"
        title={<>ของจริง: รอจนจบแล้วพัง</>}
        body={<>รอ 2.5 วินาที ได้ string แล้ว <C>readline</C> ใช้ไม่ได้</>}
        snippet="d"
      />
      <Error
        id="6-022"
        section={WIRE}
        phase="watchout"
        title={<>ไม่หยุดที่ [DONE]</>}
        symptom={<><C>SyntaxError</C></>}
        cause={<><C>[DONE]</C> เป็นข้อความปิดสาย ไม่ใช่ JSON</>}
        fix={<>break ก่อน <C>JSON.parse</C></>}
        visual={<Wire step="done" />}
      />
      <Output
        id="6-023"
        section={WIRE}
        phase="watchout"
        title={<>ของจริง: [DONE] ทำให้ parse พัง</>}
        body={<>อ่านข้อความได้จนจบ แล้วพังที่บรรทัด <C>[DONE]</C></>}
        snippet="c"
      />

      {/* ---------------- Topic 3: delta ---------------- */}
      <Topic id="6-024" section={DELTA} topic="delta" title={<>delta.content — ท่อนที่เพิ่ม</>} body={<>ท่อนละส่วน ต่อกันเป็นคำตอบเต็ม</>} visual={<Bowl step="fill" />} />
      <Explain
        id="6-025"
        section={DELTA}
        phase="know"
        title={<>delta คือส่วนที่เพิ่ม ไม่ใช่ทั้งข้อความ</>}
        body={<>แต่ละท่อนส่งมาแค่ส่วนใหม่ของประโยค; ต่อทุกส่วนตามลำดับจึงได้คำตอบเต็ม</>}
        visual={<Bowl step="delta" highlight="piece" />}
      />
      <Explain
        id="6-026"
        section={DELTA}
        phase="parts"
        title={<>ต่อไป: 2 ขั้นของการต่อข้อความ</>}
        body={<>อ่านส่วนใหม่จาก delta แล้วสะสมลง answer</>}
        visual={<Flow steps={['delta.content', 'answer += delta']} />}
      />
      <Explain
        id="6-027"
        section={DELTA}
        phase="parts"
        title={<>ขั้นที่ 1: อ่าน delta.content</>}
        body={<><C>choices[0].delta.content</C> เป็นข้อความส่วนใหม่; content อาจว่างในบางท่อน จึงเช็ก <C>if (delta)</C> ก่อน</>}
        visual={<Bowl step="delta" highlight="content" />}
      />
      <Explain
        id="6-028"
        section={DELTA}
        phase="parts"
        title={<>ขั้นที่ 2: ต่อด้วย +=</>}
        body={<><C>answer += delta</C> สะสมทุกท่อน; ถ้าใช้ <C>=</C> จะทับของเดิม เหลือแค่ท่อนสุดท้าย</>}
        visual={<Bowl step="sum" highlight="plus" />}
      />
      <Explain
        id="6-029"
        section={DELTA}
        phase="example"
        title={<>ต่อไป: โค้ดต่อข้อความและผลจริง</>}
        body={<>2 สไลด์: ลูปที่ต่อข้อความ กับผลจริงที่ได้</>}
        visual={<Flow steps={['delta', 'answer +=', 'answer']} />}
      />
      <Code
        id="6-030"
        section={DELTA}
        phase="example"
        title={<>ต่อข้อความในลูปจริง</>}
        body={<>เขียน delta ออกจอทันที และเก็บสะสมไว้ใน answer</>}
        snippet="lesson"
        lines={[[68, 73], [86, 86]]}
      />
      <Output
        id="6-031"
        section={DELTA}
        phase="example"
        title={<>ผลจริง: 28 ท่อนต่อกัน</>}
        body={<>แต่ละท่อนเป็นเพียงส่วนเล็ก ๆ; ต่อกันได้เรื่องตลกเต็ม</>}
        notice={<>ตัดบางท่อนและข้อความที่เหลือ (…)</>}
        snippet="fragments"
      />
      <Explain
        id="6-032"
        section={DELTA}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่มักพลาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="6-033"
        section={DELTA}
        phase="watchout"
        title={<>อ่าน message.content ในท่อน</>}
        symptom={<>TypeError reading 'content'</>}
        cause={<>ท่อนมี <C>delta</C> ไม่มี <C>message</C></>}
        fix={<>อ่าน <C>delta.content</C></>}
        visual={<Bowl step="delta" wrong="message" />}
      />
      <Output
        id="6-034"
        section={DELTA}
        phase="watchout"
        title={<>ของจริง: ท่อนไม่มี message</>}
        body={<><C>choices[0]</C> มี <C>delta</C> ไม่มี <C>message</C>; อ่าน <C>message.content</C> จึงพัง</>}
        snippet="a"
      />
      <Error
        id="6-035"
        section={DELTA}
        phase="watchout"
        title={<>ใช้ = แทน +=</>}
        symptom={<>คำตอบเหลือแค่ท่อนสุดท้าย</>}
        cause={<>เขียนทับทุกท่อน</>}
        fix={<><C>answer += delta</C></>}
        visual={<Bowl step="last" />}
      />
      <Output
        id="6-036"
        section={DELTA}
        phase="watchout"
        title={<>ของจริง: เหลือ 4 ตัวอักษร</>}
        body={<>ได้ 4 ท่อน แต่ <C>answer</C> เหลือ <C>{'" มาก"'}</C> เพราะทับของเดิม</>}
        snippet="b"
      />

      {/* ---------------- Topic 4: abort ---------------- */}
      <Topic id="6-037" section={STOP} topic="abort" title={<>AbortController: หยุดกลางทาง</>} body={<>ผู้ใช้กดหยุดได้ ไม่ต้องรอจนจบ</>} visual={<Stop step="signal" />} />
      <Explain
        id="6-038"
        section={STOP}
        phase="know"
        title={<>หยุดกลางสายได้</>}
        body={<>ระหว่างที่ข้อความยังไหลอยู่ ผู้ใช้อาจเปลี่ยนใจ; เราส่งสัญญาณยกเลิกไปที่ request ได้</>}
        visual={<Stop step="stop" />}
      />
      <Explain
        id="6-039"
        section={STOP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการยกเลิก</>}
        body={<>controller, signal ที่ส่งไปกับ request, และการสั่ง abort</>}
        visual={<Stack steps={['1 AbortController', '2 signal', '3 abort()']} />}
      />
      <Explain
        id="6-040"
        section={STOP}
        phase="parts"
        title={<>ชิ้นที่ 1: AbortController</>}
        body={<>สร้าง controller หนึ่งตัว; มันถือ <C>signal</C> ที่บอกว่ายกเลิกแล้วหรือยัง</>}
        visual={<Stop step="signal" highlight="controller" />}
      />
      <Explain
        id="6-041"
        section={STOP}
        phase="parts"
        title={<>ชิ้นที่ 2: ส่ง signal ไปกับ request</>}
        body={<>ใส่ <C>signal</C> ใน config ของ axios; request นั้นจะถูกยกเลิกเมื่อ signal ถูกสั่ง</>}
        visual={<Stop step="signal" highlight="wire" />}
      />
      <Explain
        id="6-042"
        section={STOP}
        phase="parts"
        title={<>ชิ้นที่ 3: abort()</>}
        body={<>เรียก <C>controller.abort()</C> เมื่อผู้ใช้กด stop หรือครบเวลา; การอ่านสายจะหยุดทันที</>}
        visual={<Stop step="abort" highlight="button" />}
      />
      <Explain
        id="6-043"
        section={STOP}
        phase="example"
        title={<>ต่อไป: โค้ดยกเลิกและดัก error</>}
        body={<>2 สไลด์: ตั้งเวลาแล้ว abort, แล้วดัก error ที่ได้</>}
        visual={<Flow steps={['ตั้ง timer', 'abort', 'catch']} />}
      />
      <Code
        id="6-044"
        section={STOP}
        phase="example"
        title={<>ตั้งเวลาแล้วส่ง signal</>}
        body={<>ตั้ง timer ให้ abort หลัง 3 วินาที แล้วส่ง <C>controller.signal</C> เข้าไป</>}
        snippet="lesson"
        lines={[[90, 98]]}
      />
      <Code
        id="6-045"
        section={STOP}
        phase="example"
        title={<>ดัก error ของการยกเลิก</>}
        body={<>ถ้า <C>axios.isCancel</C> หรือชื่อ <C>AbortError</C> ถือว่าหยุดปกติ; ไม่ใช่ก็ throw ต่อ</>}
        snippet="lesson"
        lines={[[99, 108]]}
      />
      <Output
        id="6-046"
        section={STOP}
        phase="example"
        title={<>ผลจริง: [aborted]</>}
        body={<>request ถูกยกเลิก แล้ว catch พิมพ์ข้อความแทนการ throw</>}
        snippet="abort3"
      />
      <Output
        id="6-047"
        section={STOP}
        phase="example"
        title={<>ของจริง: ข้อความที่มาแล้วยังอยู่</>}
        body={<>abort 10 วินาที: ได้ 3 ประโยคตัดกลางคำ, เก็บได้ 156 ตัวอักษร</>}
        notice={<>probe โค้ดเดียวกับ lesson แต่ abort ที่ 10 วินาที (…)</>}
        snippet="abort10"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="6-048"
        section="Closing"
        title={<>สตรีมหรือรอทั้งก้อน</>}
        left={<>รอทั้งก้อน: ได้ JSON ทีเดียว ใช้ต่อง่าย แต่รอจนจบ</>}
        right={<>สตรีม: เห็นข้อความเร็ว แต่ต้องอ่านสายและต่อท่อน</>}
        takeaway={<>แชทใช้สตรีม งานเบื้องหลังรอทั้งก้อนพอ</>}
      />
      <Explain
        id="6-049"
        section="Closing"
        title={<>เปรียบเทียบใช้ได้ถึงไหน</>}
        body={<>ร้านจริงไม่เสิร์ฟจานเดียวทีละคำ และของที่เสิร์ฟแล้วเอากลับไม่ได้; API ตัดข้อความเป็นท่อน และข้อความที่พิมพ์แล้วยังอยู่</>}
        visual={<Service step="limit" />}
      />
      <Summary
        id="6-050"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิดสตรีมและขอ usage</>,
          <>อ่าน SSE ด้วย <C>responseType</C> + <C>readline</C></>,
          <>ต่อ delta ด้วย <C>+=</C></>,
          <>ยกเลิกด้วย <C>AbortController</C></>,
          <>ต่อไป Part 7: CLI chat</>,
        ]}
      />
      <Sources
        id="6-051"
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
