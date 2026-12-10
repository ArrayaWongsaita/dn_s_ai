import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { FillSlip, LoopTray } from '../visuals/part-17';
import { listings, meta, outputs, topics } from './part-17.data';

const CONTRACT = 'responseFormat: คำตอบต้องมีช่องอะไร';
const RESULT = 'structuredResponse: อ่านถาดจาก result';
const FILL = 'ถาดถูกกรอกด้วยใบเบิกใบสุดท้าย';

export default function Part17() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="17-001"
        section="Opening"
        title={<>ให้ agent ตอบเป็น object</>}
        body={<>จบ Part นี้คุณใส่ schema ให้ agent ตั้งแต่สร้าง แล้วอ่าน object ที่ zod ตรวจแล้วได้ — ไม่ต้อง parse ข้อความอีก</>}
      />
      <Explain
        id="17-002"
        section="Opening"
        title={<>ลูปที่จบด้วยข้อความ</>}
        body={<>Part 15–16: agent วนเรียก tool จนจบ แล้วตอบเป็นข้อความยาว ๆ — โค้ดเราต้องเดาเองว่าข้างในมีอะไร</>}
        visual={<LoopTray step="text" />}
      />
      <Explain
        id="17-003"
        section="Opening"
        title={<>เราอยากได้คำตอบที่มีช่อง</>}
        body={<>ถาดไม่ใช่ของใหม่ (Part 3, Part 11) — ที่ใหม่คือใส่ schema ให้ agent ตั้งแต่สร้าง แล้วให้ agent กรอกตอนจบ</>}
        visual={<LoopTray step="tray" />}
      />

      {/* ---------------- Topic 1: responseFormat ---------------- */}
      <Topic
        id="17-004"
        section={CONTRACT}
        topic="contract"
        title={<>responseFormat: คำตอบต้องมีช่องอะไร</>}
        body={<>บอก agent ตั้งแต่ต้นว่าคำตอบสุดท้ายต้องเป็นถาดแบบไหน</>}
        visual={<LoopTray step="contract" />}
      />
      <Explain
        id="17-005"
        section={CONTRACT}
        phase="know"
        title={<>เพิ่มช่องเดียวใน createAgent</>}
        body={<><C>responseFormat</C> รับ schema ของคำตอบ; <C>tools</C> กับลูปเหมือนเดิมทุกอย่าง — เปลี่ยนแค่คำตอบสุดท้ายที่ต้องเป็นถาด</>}
        visual={<LoopTray step="contract" highlight="schema" />}
      />
      <Code
        id="17-006"
        section={CONTRACT}
        phase="know"
        title={<>ถาดของ lesson 19 มีสามช่อง</>}
        body={<>expression กับ explanation เป็นข้อความ result เป็นตัวเลข — zod ตรวจชนิดให้ตอนกรอก</>}
        snippet="lesson"
        lines={[[17, 21]]}
      />
      <Anatomy
        id="17-007"
        section={CONTRACT}
        phase="parts"
        title={<>ชิ้นที่ 1: .describe() คือโน้ตของช่อง</>}
        body={<>โน้ตสั้น ๆ ที่โมเดลอ่านตอนกรอกถาด — Part 11 ก็ใช้ตัวนี้</>}
        pieces={[
          { text: 'result: ' },
          { text: 'z.number()', n: 1 },
          { text: '.describe(', n: 2 },
          { text: '"ผลลัพธ์"', n: 3 },
          { text: '),' },
        ]}
        items={[<>ชนิดของช่อง: ตัวเลข</>, <>โน้ตของช่องนี้</>, <>ข้อความที่โมเดลอ่าน</>]}
      />
      <Code
        id="17-008"
        section={CONTRACT}
        phase="parts"
        title={<>ชิ้นที่ 2: อยู่ที่ createAgent ไม่ใช่ invoke</>}
        body={<>ประกาศครั้งเดียวตอน <C>createAgent</C> — schema ไม่ได้ถูกส่งไปกับ <C>invoke</C></>}
        snippet="lesson"
        lines={[[23, 25], [28, 29]]}
        highlight={[[28, 28]]}
      />
      <Example
        id="17-009"
        section={CONTRACT}
        phase="example"
        title={<>โปรแกรมที่เล็กที่สุด</>}
        body={<>createAgent กับ responseFormat แล้วพิมพ์ถาดออกมา — โค้ดทดลอง</>}
        snippet="probeF"
        lines={[[14, 18], [24, 24]]}
      />
      <Error
        id="17-010"
        section={CONTRACT}
        phase="watchout"
        title={<>ลืม responseFormat: ไม่มีถาดให้อ่าน</>}
        symptom={<>อ่าน <C>structuredResponse</C> ได้ <C>undefined</C></>}
        cause={<>ไม่ได้บอกว่า agent ต้องกรอกถาดแบบไหน</>}
        fix={<>ใส่ <C>responseFormat</C> ใน <C>createAgent</C></>}
        visual={<LoopTray step="tray" fails="no-tray" />}
      />
      <Output
        id="17-011"
        section={CONTRACT}
        phase="watchout"
        title={<>ผลจริง: agent ตอบได้ แต่ถาดหาย</>}
        body={<>agent ยังตอบเป็นข้อความได้ แต่ไม่มีถาดให้อ่าน — <C>structuredResponse</C> จึงเป็น <C>undefined</C></>}
        snippet="probeB"
      />

      {/* ---------------- Topic 2: structuredResponse ---------------- */}
      <Topic
        id="17-012"
        section={RESULT}
        topic="result"
        title={<>structuredResponse: อ่านถาดจาก result</>}
        body={<>ผลของ invoke มีสองช่อง: ประวัติกับถาด</>}
        visual={<LoopTray step="result" />}
      />
      <Explain
        id="17-013"
        section={RESULT}
        phase="know"
        title={<>result มีสองช่อง ไม่ใช่ข้อความ</>}
        body={<><C>messages</C> เก็บทุกใบเหมือน Part 15; <C>structuredResponse</C> คือช่องใหม่ที่เก็บถาดที่ตรวจแล้ว</>}
        visual={<LoopTray step="result" highlight="result" />}
      />
      <Output
        id="17-014"
        section={RESULT}
        phase="know"
        title={<>ถาดที่ได้จริงจาก lesson 19</>}
        body={<>object สามช่องตรงตาม schema — เรียก <C>structuredResponse.result</C> ได้เลย ไม่ต้อง parse</>}
        snippet="structured"
      />
      <Explain
        id="17-015"
        section={RESULT}
        phase="parts"
        title={<>ชิ้นที่ 1: messages ยังอยู่ครบ</>}
        body={<>human, ai ที่ขอ tool, ใบส่งของ, ai ใบสุดท้าย — เหมือน Part 15–16 ไม่มีอะไรหาย</>}
        visual={<LoopTray step="result" highlight="messages" />}
      />
      <Explain
        id="17-016"
        section={RESULT}
        phase="parts"
        title={<>ชิ้นที่ 2: structuredResponse ตรวจแล้ว</>}
        body={<>zod ตรวจรูปร่างให้แล้ว ไม่ต้อง <C>JSON.parse</C>; <C>.result</C> เป็น number ตาม schema</>}
        visual={<LoopTray step="result" highlight="tray" />}
      />
      <Example
        id="17-017"
        section={RESULT}
        phase="example"
        title={<>อ่านสองช่องจาก result เดียวกัน</>}
        body={<>พิมพ์ถาดกับข้อความสุดท้ายเทียบกัน — ข้อความมี JSON ต่อท้ายแต่ไม่ใช่ของที่เราอ่าน</>}
        snippet="lesson"
        lines={[[35, 36]]}
      />
      <Error
        id="17-018"
        section={RESULT}
        phase="watchout"
        title={<>อ่าน .text แล้ว JSON.parse: พังที่ตัว R</>}
        symptom={<><C>SyntaxError</C></>}
        cause={<>ข้อความสุดท้ายเป็นประโยค <C>{'"Returning structured response: …"'}</C> ไม่ใช่ JSON</>}
        fix={<>อ่าน <C>result.structuredResponse</C></>}
        visual={<LoopTray step="result" fails="parse" />}
      />
      <Output
        id="17-019"
        section={RESULT}
        phase="watchout"
        title={<>ผลจริง: typeof เป็น string แต่ parse ไม่ได้</>}
        body={<>ขึ้นต้นด้วย <C>{'"Returning "'}</C> — ค่าที่ถูกคือ <C>structuredResponse.result = 5535</C></>}
        snippet="probeC"
      />

      {/* ---------------- Topic 3: the last slip ---------------- */}
      <Topic
        id="17-020"
        section={FILL}
        topic="fill"
        title={<>ถาดถูกกรอกด้วยใบเบิกใบสุดท้าย</>}
        body={<>ถาดถูกกรอกในลูป ไม่ใช่หลังลูป</>}
        visual={<LoopTray step="fill" />}
      />
      <Explain
        id="17-021"
        section={FILL}
        phase="know"
        title={<>ใบเบิกใบสุดท้ายคือการกรอกถาด</>}
        body={<>โมเดลไม่ได้ตอบเป็นข้อความ แต่เรียก tool ที่ LangChain สร้างชื่อ <C>extract-1</C>, <C>extract-2</C>, … แล้วใส่ค่าลง <C>args</C> ตาม schema</>}
        visual={<FillSlip highlight="keys" />}
      />
      <Output
        id="17-022"
        section={FILL}
        phase="know"
        title={<>ผลจริง: ใบที่ 4 คือ extract-2</>}
        body={<>ผลรันนับจาก 0 จึงเป็น <C>#3</C> — ใบนี้ไม่ใช่คำตอบ แต่คือการกรอกถาด</>}
        snippet="probeA"
        notice={<>โค้ดทดลอง; ผลรันตัดข้อความยาว (…)</>}
      />
      <Explain
        id="17-023"
        section={FILL}
        phase="parts"
        title={<>ทางที่ 1: schema กลายเป็น tool</>}
        body={<>LangChain สร้าง tool ชื่อ <C>extract-1</C>, <C>extract-2</C>, … จาก schema ให้โมเดลเรียก — ทางนี้เรียกว่า <C>toolStrategy</C></>}
        visual={<LoopTray step="fill" highlight="extra" />}
      />
      <Explain
        id="17-024"
        section={FILL}
        phase="parts"
        title={<>ทางที่ 2: ผู้ให้บริการบังคับ schema เอง</>}
        body={<>ถ้าโมเดลรองรับ JSON schema ผู้ให้บริการกรอกให้เลย ไม่มี extract — ทางนี้เรียกว่า <C>providerStrategy</C></>}
        visual={<LoopTray step="fill" provider highlight="tray" />}
      />
      <Explain
        id="17-025"
        section={FILL}
        phase="parts"
        title={<>ปกติ LangChain เลือกทางให้จาก profile</>}
        body={<><C>profile</C> = ข้อมูลว่าโมเดลรองรับอะไร; LangChain เลือกให้ — บังคับเองได้ด้วย <C>toolStrategy</C> หรือ <C>providerStrategy</C></>}
      />
      <Output
        id="17-026"
        section={FILL}
        phase="example"
        title={<>ผลจริง: หนึ่ง invoke ยิง 2 request</>}
        body={<>2 POST, ใบ ai ที่มี <C>tool_calls</C> 2 ใบ, ไม่มี request เพิ่มหลังลูป</>}
        snippet="probeG"
      />
      <Error
        id="17-027"
        section={FILL}
        phase="watchout"
        title={<>schema บังคับช่องที่ไม่มีข้อมูล: ได้ 0</>}
        symptom={<><C>result</C> เป็น 0</>}
        cause={<>tool คืน <C>{'{ expression, error }'}</C> แต่ schema บังคับ <C>result</C> เป็น number</>}
        fix={<>ให้ช่องนั้น optional หรือรับ error ได้</>}
        visual={<LoopTray step="fill" fails="zero" />}
      />
      <Output
        id="17-028"
        section={FILL}
        phase="watchout"
        title={<>ผลจริง: 0 ที่โมเดลอธิบายเองว่าไม่ใช่คำตอบ</>}
        body={<>10 / 0 ได้ <C>result: 0</C> — ตัวเลขในถาดไม่ใช่หลักประกันว่าถูก</>}
        snippet="probeD"
        notice={<>โค้ดทดลอง; ตัดกลาง explanation (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="17-029"
        section="Closing"
        title={<>withStructuredOutput หรือ responseFormat</>}
        left={<><B>Part 11</B>: โมเดลตรง ๆ ได้ object ไม่มีลูป</>}
        right={<><B>Part 17</B>: agent ทำงานก่อน แล้วได้ object</>}
        takeaway={<>มี tool ต้องใช้ agent + responseFormat</>}
      />
      <Explain
        id="17-030"
        section="Closing"
        title={<>เปรียบเทียบร้านอาหารใช้ได้ถึงไหน</>}
        body={<>ถาดคือใบเบิกใบสุดท้ายของพนักงานคนเดิม ไม่ใช่ใบใหม่หลังลูป — และครัวจริงไม่ต้องกรอกช่องที่ไม่มีข้อมูลให้ครบ</>}
        visual={<LoopTray step="fill" highlight="extra" />}
      />
      <Summary
        id="17-031"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>responseFormat</C> ให้ agent</>,
          <>อ่าน <C>structuredResponse</C></>,
          <>ข้อความสุดท้ายไม่ใช่คำตอบ</>,
          <>ถาดถูกกรอกในลูปด้วย <C>extract-N</C></>,
          <>ต่อไป Part 18: สตรีมจาก agent</>,
        ]}
      />
      <Sources
        id="17-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/structured-output">LangChain docs: Structured output — responseFormat, toolStrategy, providerStrategy (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents — createAgent, result.structuredResponse (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/models">LangChain docs: Models — model profiles (docs.langchain.com)</A>,
          <A href="https://github.com/langchain-ai/langchainjs/blob/main/langchain/src/agents/nodes/AgentNode.ts">langchain source: agents/nodes/AgentNode.ts — the last turn and the synthetic message (github.com/langchain-ai/langchainjs)</A>,
        ]}
      />
    </Deck>
  );
}
