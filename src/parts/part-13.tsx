import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Wire } from '../visuals/part-06';
import { Chunk, Relay } from '../visuals/part-13';
import { listings, meta, outputs, topics } from './part-13.data';

const STREAM = 'llm.stream(): สายท่อนแทนการรอ';
const CHUNK = 'chunk.text: ข้อความของก้อนนี้';
const EMPTY = 'ก้อนที่ไม่มีข้อความ: ความคิดและใบเสร็จ';

export default function Part13() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="13-001"
        section="Opening"
        title={<>สตรีมด้วย LangChain: ไม่ต้องแกะสายเอง</>}
        body={<>จบ Part นี้คุณสตรีมด้วย <C>llm.stream()</C> อ่านทีละก้อน และรู้ว่าก้อนที่ไม่มีข้อความคืออะไร</>}
      />
      <Explain
        id="13-002"
        section="Opening"
        title={<>Part 6: สาย SSE ที่เราอ่านเอง</>}
        body={<>บรรทัด <C>{'data: {…}'}</C> หลายบรรทัด ปิดด้วย <C>[DONE]</C>; เราเขียน <C>readline</C> กับ <C>JSON.parse</C> เองทุกขั้น</>}
        visual={<Wire step="full" />}
      />
      <Explain
        id="13-003"
        section="Opening"
        title={<>LangChain ยกก้อนมาให้ ไม่ต้องแกะสาย</>}
        body={<><C>llm.stream()</C> คืน <C>AIMessageChunk</C> — <C>AIMessage</C> ที่ยังมาไม่ครบ; อ่านข้อความด้วย <C>chunk.text</C></>}
        visual={<Relay step="stream" />}
      />

      {/* ---------------- Topic 1: llm.stream() ---------------- */}
      <Topic id="13-004" section={STREAM} topic="stream" title={<>llm.stream(): สายท่อนแทนการรอ</>} body={<>เรียกแบบเดียวกับ invoke แต่ได้ก้อนระหว่างที่โมเดลยังทำอยู่</>} visual={<Relay step="both" />} />
      <Explain
        id="13-005"
        section={STREAM}
        phase="know"
        title={<>invoke รอจานครบ stream ได้ทีละก้อน</>}
        body={<><C>llm</C> ตัวเดิม ข้อความเดิม: <C>invoke</C> คืน <C>AIMessage</C> ตอนจบ; <C>stream</C> คืนก้อนระหว่างที่โมเดลยังทำอยู่</>}
        visual={<Relay step="both" mark="stream" />}
      />
      <Code
        id="13-006"
        section={STREAM}
        phase="know"
        title={<>ส่งข้อความเดียวกัน แต่ขอเป็นสาย</>}
        body={<>ส่ง string ได้เท่ากับหนึ่ง <C>HumanMessage</C>; array ของ messages ก็ได้เหมือน <C>invoke</C></>}
        snippet="lesson"
        lines={[[13, 17]]}
        highlight={[[13, 13]]}
      />
      <Explain
        id="13-007"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 1: await รอแค่การเปิดสาย</>}
        body={<><C>stream()</C> คืน Promise ของสาย; <C>await</C> แล้วได้สายที่ยังว่าง คำตอบจะไหลเข้ามาในลูป</>}
        visual={<Relay step="open" highlight="call" />}
      />
      <Explain
        id="13-008"
        section={STREAM}
        phase="parts"
        title={<>ชิ้นที่ 2: for await ดึงทีละก้อน</>}
        body={<>ลูปขอทีละก้อนและรอเองถ้าก้อนยังไม่มา; ลูปแบบ array (<C>for</C>) ใช้กับสายไม่ได้</>}
        visual={<Relay step="open" highlight="loop" />}
      />
      <Error
        id="13-009"
        section={STREAM}
        phase="watchout"
        title={<>ใช้ for แทน for await</>}
        symptom={<><C>TypeError: stream is not iterable</C></>}
        cause={<>สายเป็น async iterable ไม่ใช่ array</>}
        fix={<><C>{'for await (const chunk of stream)'}</C></>}
        visual={<Relay step="open" danger />}
      />
      <Output
        id="13-010"
        section={STREAM}
        phase="watchout"
        title={<>ของจริง: for พังที่บรรทัดลูป</>}
        body={<>พังก่อนได้ก้อนแรก ไม่มีคำตอบออกมาเลย</>}
        notice={<>ตัด path เต็มและ stack trace ที่เหลือ (…)</>}
        snippet="probeB"
      />

      {/* ---------------- Topic 2: chunk.text ---------------- */}
      <Topic id="13-011" section={CHUNK} topic="chunk" title={<>chunk.text: ข้อความของก้อนนี้</>} body={<>หนึ่งก้อนคือส่วนหนึ่งของคำตอบ</>} visual={<Chunk step="text" />} />
      <Explain
        id="13-012"
        section={CHUNK}
        phase="know"
        title={<>หนึ่งก้อนไม่ใช่ทั้งคำตอบ</>}
        body={<>แต่ละรอบลูปได้ <C>AIMessageChunk</C> หนึ่งก้อน; ต่อข้อความของทุกก้อนตามลำดับจึงเป็นคำตอบเต็ม</>}
        visual={<Chunk step="text" highlight="text" />}
      />
      <Code
        id="13-013"
        section={CHUNK}
        phase="know"
        title={<>ลูปอ่าน text ของแต่ละก้อน</>}
        body={<>หัวลูป <C>for await</C>, อ่าน <C>chunk.text</C>, ข้ามก้อนที่ไม่มีข้อความ</>}
        snippet="lesson"
        lines={[[17, 19], [23, 23]]}
        highlight={[[18, 18]]}
      />
      <Explain
        id="13-014"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 1: text รวมข้อความให้แล้ว</>}
        body={<><C>content</C> เป็น string หรือบล็อกก็ได้; <C>text</C> รวมเฉพาะบล็อกข้อความให้เป็น string — เหมือน <C>.text</C> ของ Part 10</>}
        visual={<Chunk step="source" />}
      />
      <Code
        id="13-015"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 2: ใช้ท่อนนั้นสองทาง</>}
        body={<>พิมพ์ออกจอทันที (<C>process.stdout.write</C>) และต่อลง <C>answer</C> (ไม่ใช่ <C>=</C>)</>}
        snippet="lesson"
        lines={[[21, 22]]}
        highlight={[[22, 22]]}
      />
      <Explain
        id="13-016"
        section={CHUNK}
        phase="parts"
        title={<>ชิ้นที่ 3: หนึ่งก้อนไม่ใช่หนึ่งคำ</>}
        body={<>ผู้ให้บริการตัดก้อนเองตาม token; หนึ่งก้อนจึงมีได้หลายคำหรือแค่ท่อนเดียว</>}
        visual={<Chunk step="count" />}
      />
      <Example
        id="13-017"
        section={CHUNK}
        phase="example"
        title={<>ผลจริง: เรื่องตลกขึ้นทีละก้อน</>}
        body={<>ข้อความขึ้นระหว่างที่โมเดลยังพิมพ์; จบแล้วพิมพ์จำนวนตัวอักษร</>}
        snippet="lesson"
        lines={[[17, 25]]}
      />
      <Error
        id="13-018"
        section={CHUNK}
        phase="watchout"
        title={<>อ่านแบบ Part 6: choices[0].delta</>}
        symptom={<>ไม่มี error แต่ <C>answer</C> ว่าง</>}
        cause={<>ก้อนของ LangChain ไม่มี <C>choices</C></>}
        fix={<>อ่าน <C>chunk.text</C></>}
        visual={<Chunk step="wrong" />}
      />
      <Output
        id="13-019"
        section={CHUNK}
        phase="watchout"
        title={<>ของจริง: choices เป็น undefined</>}
        body={<>ลูปวิ่งครบทุกก้อน แต่ได้ <C>answer</C> เป็น <C>&quot;&quot;</C></>}
        snippet="probeD"
      />

      {/* ---------------- Topic 3: the chunks without text ---------------- */}
      <Topic id="13-020" section={EMPTY} topic="empty" title={<>ก้อนที่ไม่มีข้อความ: ความคิดและใบเสร็จ</>} body={<>text ว่างไม่ได้แปลว่าพัง</>} visual={<Chunk step="empty" />} />
      <Explain
        id="13-021"
        section={EMPTY}
        phase="know"
        title={<>ก้อนที่ text ว่างมีสองแบบ</>}
        body={<>ก้อนว่างส่วนใหญ่มีความคิดใน <C>reasoning_content</C> — ที่เหลือคือก้อนแรกกับก้อนปิดท้าย; ก้อนปิดท้ายพกใบเสร็จมาแทน</>}
        visual={<Chunk step="strip" />}
      />
      <Output
        id="13-022"
        section={EMPTY}
        phase="know"
        title={<>ผลจริง: 99 จาก 120 ก้อนไม่มีข้อความ</>}
        body={<>ก้อน 1 ว่าง, ก้อน 2 มี <C>reasoning_content</C>, ก้อน 98 คือก้อนแรกที่มีข้อความ</>}
        notice={<>ตัดก้อน 119–120 และฟิลด์อื่น (…)</>}
        snippet="probeA"
      />
      <Explain
        id="13-023"
        section={EMPTY}
        phase="parts"
        title={<>ชิ้นที่ 1: ความคิดของโมเดล</>}
        body={<><C>text</C> มีแต่ข้อความที่ตอบ; ความคิดที่คิดในใจมาใน <C>additional_kwargs.reasoning_content</C> และกิน token (Part 9)</>}
        visual={<Chunk step="reasoning" />}
      />
      <Explain
        id="13-024"
        section={EMPTY}
        phase="parts"
        title={<>ชิ้นที่ 2: ก้อนสุดท้ายคือใบเสร็จ</>}
        body={<><C>usage_metadata</C> ของทั้งครั้งนี้อยู่บนก้อนสุดท้ายที่ไม่มีข้อความ: input, output, reasoning</>}
        visual={<Chunk step="usage" />}
      />
      <Compare
        id="13-025"
        section={EMPTY}
        phase="parts"
        title={<>ใครขอใบเสร็จ</>}
        left={<>Part 6: เราใส่ <C>stream_options.include_usage</C> เอง</>}
        right={<>Part 13: ChatOpenAI เติมให้เอง; <C>streamUsage: false</C> ปิด</>}
        takeaway={<>ใบเสร็จมากับก้อนสุดท้าย</>}
      />
      <Code
        id="13-026"
        section={EMPTY}
        phase="example"
        title={<>อ่านใบเสร็จก่อน continue</>}
        body={<>ก้อนใบเสร็จไม่มีข้อความ จึงต้องอ่าน <C>usage_metadata</C> ก่อนบรรทัด <C>continue</C></>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeH"
        lines={[[10, 14], [19, 20]]}
        highlight={[[11, 11]]}
      />
      <Output
        id="13-027"
        section={EMPTY}
        phase="example"
        title={<>ผลจริง: ใบเสร็จไม่หาย</>}
        body={<>อ่าน <C>usage_metadata</C> ก่อน <C>continue</C> แล้วลูปเก็บได้ครบทั้ง <C>answer</C> และ usage</>}
        notice={<>ตัดฟิลด์อื่นใน usage (…)</>}
        snippet="probeH"
      />
      <Error
        id="13-028"
        section={EMPTY}
        phase="watchout"
        title={<>continue ก่อนอ่านใบเสร็จ</>}
        symptom={<>usage ที่ลูปเก็บได้เป็น <C>undefined</C></>}
        cause={<>ก้อนใบเสร็จไม่มีข้อความ จึงถูก <C>continue</C> ข้าม</>}
        fix={<>อ่าน <C>usage_metadata</C> ก่อน <C>continue</C></>}
        visual={<Chunk step="skip" />}
      />
      <Output
        id="13-029"
        section={EMPTY}
        phase="watchout"
        title={<>ของจริง: ลูปแบบบทเรียนไม่เห็นใบเสร็จ</>}
        body={<>ลูปเก็บได้ <C>undefined</C>; ก้อนสุดท้ายมีใบเสร็จครบ</>}
        notice={<>คนละรอบกับผล 120 ก้อน; ตัด token ที่ไม่ใช้ (…)</>}
        snippet="probeF"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="13-030"
        section="Closing"
        title={<>invoke หรือ stream</>}
        left={<><B>invoke</B>: ได้คำตอบครบ ใช้ต่อทันที</>}
        right={<><B>stream</B>: เห็นข้อความเร็ว แต่ต้องต่อเอง</>}
        takeaway={<>แชทใช้ stream, งานที่ต้องได้คำตอบครบใช้ invoke</>}
      />
      <Explain
        id="13-031"
        section="Closing"
        title={<>เปรียบเทียบร้านอาหารใช้ได้ถึงไหน</>}
        body={<>ก้อนไม่ใช่คำหรือช้อน: ก้อนหนึ่งมีได้หลายคำ และใบเสร็จมากับก้อนสุดท้ายที่ว่างเปล่า</>}
        visual={<Relay step="limit" />}
      />
      <Summary
        id="13-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เปิดสตรีม <C>llm.stream()</C></>,
          <>ลูป <C>for await</C> ต่อ <C>chunk.text</C></>,
          <>ก้อนว่าง = ความคิด/ใบเสร็จ; อ่าน <C>usage_metadata</C> ก่อน <C>continue</C></>,
          <>ต่อไป Part 14</>,
        ]}
      />
      <Sources
        id="13-033"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models — stream(), invoke(), AIMessageChunk (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain docs: Messages — AIMessageChunk, usage_metadata, text (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/integrations/chat/openai">LangChain docs: ChatOpenAI integration — streamUsage (docs.langchain.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: stream_options.include_usage (github.com/openai/openai-openapi)</A>,
        ]}
      />
    </Deck>
  );
}
