import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Stack } from '../visuals/part-03';
import { AgentTray, FillSlip } from '../visuals/part-17';
import { listings, meta, outputs, topics } from './part-17.data';

const CONTRACT = 'responseFormat: สัญญาของคำตอบสุดท้าย';
const RESULT = 'structuredResponse: ถาดอยู่ใน result';
const FILL = 'ใบเบิกใบสุดท้าย: การกรอกถาด';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part17() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="17-001"
        section="Opening"
        title={<>ให้ agent ตอบเป็น object</>}
        body={<>จบ Part นี้คุณใส่ schema ให้ agent แล้วอ่าน object ที่ผ่าน zod ได้ และรู้ว่าข้อความสุดท้ายไม่ใช่คำตอบให้อ่าน</>}
      />
      <Explain
        id="17-002"
        section="Opening"
        title={<>ลูปที่จบด้วยข้อความ</>}
        body={<>Part 15–16: พนักงานวนเรียก tool เองจนได้คำตอบ แต่คำตอบเป็นข้อความยาว ๆ ที่โค้ดต้องเดาเอง</>}
        visual={<AgentTray step="loop" />}
      />
      <Explain
        id="17-003"
        section="Opening"
        title={<>อยากได้ลูปที่จบด้วยถาด</>}
        body={<>ถาดไม่ใช่ของใหม่ (Part 3, Part 11) ที่ใหม่คือถาดถูกกรอกด้วยใบเบิกใบสุดท้ายที่โมเดลส่งมา ไม่ใช่ใบใหม่หลังลูป</>}
        visual={<AgentTray step="promise" />}
      />

      {/* ---------------- Topic 1: responseFormat ---------------- */}
      <Topic
        id="17-004"
        section={CONTRACT}
        topic="contract"
        title={<>responseFormat: สัญญาของคำตอบสุดท้าย</>}
        body={<>บอกล่วงหน้าว่าคำตอบสุดท้ายต้องมีช่องอะไร</>}
        visual={<AgentTray step="promise" />}
      />
      <Explain
        id="17-005"
        section={CONTRACT}
        phase="know"
        title={<>ลูปเดิม แต่ทางออกมีถาด</>}
        body={<>ใส่ schema ตัวเดียวใน <C>createAgent</C> ที่เหลือเหมือนเดิม — พนักงานยังเรียก tool เองจนจบ แล้วค่อยกรอกถาด</>}
        visual={<AgentTray step="contract" highlight="schema" />}
      />
      <Example
        id="17-006"
        section={CONTRACT}
        phase="know"
        title={<>โปรแกรมที่เล็กที่สุด</>}
        body={<>โปรแกรมสั้น ๆ: <C>createAgent</C> + <C>responseFormat</C> แล้วพิมพ์ผลออกมา (โค้ดทดลอง)</>}
        snippet="probeF"
        lines={[[14, 18], [24, 24]]}
      />
      <Explain
        id="17-007"
        section={CONTRACT}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของสัญญา</>}
        body={<>ช่องและชนิด, โน้ต <C>.describe</C>, และที่วาง <C>responseFormat</C></>}
        visual={<Stack steps={['1 schema', '2 .describe', '3 responseFormat']} />}
      />
      <Code
        id="17-008"
        section={CONTRACT}
        phase="parts"
        title={<>ชิ้นที่ 1: ช่องและชนิดของคำตอบ</>}
        body={<>สามช่องที่อยากได้ expression result explanation — schema ของ tool มีแค่ a b operator</>}
        snippet="lesson"
        lines={[[17, 21]]}
      />
      <Explain
        id="17-009"
        section={CONTRACT}
        phase="parts"
        title={<>ชิ้นที่ 2: .describe() คือโน้ตของช่อง</>}
        body={<>ข้อความสั้น ๆ ที่โมเดลอ่านตอนกรอกถาด (Part 11) เขียนให้ตรงกับสิ่งที่อยากได้</>}
        visual={<AgentTray step="contract" highlight="note" />}
      />
      <Explain
        id="17-010"
        section={CONTRACT}
        phase="parts"
        title={<>ชิ้นที่ 3: อยู่ที่ createAgent ไม่ใช่ invoke</>}
        body={<>schema ของคำตอบประกาศครั้งเดียวตอน <C>createAgent</C> ไม่ได้ส่งไปกับ <C>invoke</C></>}
        visual={<AgentTray step="contract" highlight="loop" />}
      />
      <Code
        id="17-011"
        section={CONTRACT}
        phase="example"
        title={<>ใน lesson 19 จริง</>}
        body={<><C>createAgent</C> ตัวเดิม เพิ่ม <C>responseFormat</C> บรรทัดเดียว systemPrompt ยังสั่งให้ใช้ tool</>}
        snippet="lesson"
        lines={[[23, 29]]}
        highlight={[[28, 28]]}
      />
      <Explain
        id="17-012"
        section={CONTRACT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>3 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="17-013"
        section={CONTRACT}
        phase="watchout"
        title={<>ลืม responseFormat: ไม่มีถาดให้อ่าน</>}
        symptom={<>ได้ <C>undefined</C> ตอนอ่าน <C>structuredResponse</C></>}
        cause={<>ไม่ได้บอกว่าคำตอบสุดท้ายต้องมีช่องอะไร</>}
        fix={<>ใส่ <C>responseFormat</C> ใน <C>createAgent</C></>}
        visual={<AgentTray step="promise" fails="no-tray" />}
      />
      <Output
        id="17-014"
        section={CONTRACT}
        phase="watchout"
        title={<>ผลจริง: TS เตือนก่อน แล้วรันได้ undefined</>}
        body={<>TS เตือนว่า <C>Property 'structuredResponse' does not exist</C> ตั้งแต่ยังไม่รัน</>}
        snippet="probeB"
        notice={<>โค้ดทดลอง; ท้ายข้อความยาว ตัดไว้ (…)</>}
      />

      {/* ---------------- Topic 2: structuredResponse ---------------- */}
      <Topic
        id="17-015"
        section={RESULT}
        topic="result"
        title={<>structuredResponse: ถาดอยู่ใน result</>}
        body={<>ผลของ invoke คือก้อนเดียว มีสองช่อง ไม่ใช่ message</>}
        visual={<AgentTray step="result" />}
      />
      <Explain
        id="17-016"
        section={RESULT}
        phase="know"
        title={<>result มีสองช่อง ไม่ใช่ข้อความ</>}
        body={<><C>messages</C> เก็บทุกใบ (Part 15) <C>structuredResponse</C> คือช่องใหม่ที่เก็บถาด ทั้งคู่มาในก้อนเดียว</>}
        visual={<AgentTray step="result" highlight="tray" />}
      />
      <Output
        id="17-017"
        section={RESULT}
        phase="know"
        title={<>ถาดที่ได้จริงจาก lesson 19</>}
        body={<>object สามช่องตรงตาม schema เรียก <C>.result</C> ได้เลย ไม่ต้อง parse</>}
        snippet="structured"
      />
      <Explain
        id="17-018"
        section={RESULT}
        phase="parts"
        title={<>ต่อไป: 2 ช่องของ result</>}
        body={<>ช่องหนึ่งเก็บประวัติ อีกช่องเก็บถาด</>}
        visual={<Stack steps={['1 messages', '2 structuredResponse']} />}
      />
      <Explain
        id="17-019"
        section={RESULT}
        phase="parts"
        title={<>ชิ้นที่ 1: messages ที่รู้จักแล้ว</>}
        body={<>จาก Part 15–16: ทุกใบยังอยู่ครบ human, ai ที่ขอ tool, ใบส่งของ, ai อีกใบ — ใบเดียวขอได้หลาย tool</>}
        visual={<AgentTray step="result" highlight="messages" />}
      />
      <Explain
        id="17-020"
        section={RESULT}
        phase="parts"
        title={<>ชิ้นที่ 2: structuredResponse คือถาดที่ตรวจแล้ว</>}
        body={<>zod ตรวจรูปร่างให้แล้ว ไม่ต้อง parse เอง และ <C>.result</C> เป็น number ตาม schema</>}
        visual={<AgentTray step="result" highlight="slot" />}
      />
      <Example
        id="17-021"
        section={RESULT}
        phase="example"
        title={<>โค้ดที่เรียกและสองบรรทัดที่พิมพ์ออกมา</>}
        body={<><C>invoke</C> ครั้งเดียว แล้วพิมพ์ทั้งถาดและข้อความสุดท้าย (ท้ายข้อความตัดไว้ …)</>}
        snippet="lesson"
        lines={[[31, 31], [35, 36]]}
      />
      <Explain
        id="17-022"
        section={RESULT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาดตอนอ่านผล</>}
        body={<>ข้อความสุดท้ายขึ้นต้นด้วยข้อความ แล้วตามด้วย JSON — parse ทั้งก้อนจึงไม่ผ่าน</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="17-023"
        section={RESULT}
        phase="watchout"
        title={<>อ่าน .text แล้ว JSON.parse: พังที่ตัว R</>}
        symptom={<><C>SyntaxError</C></>}
        cause={<>ข้อความสุดท้ายเป็นประโยคที่ LangChain ต่อให้ ไม่ใช่ JSON</>}
        fix={<>อ่าน <C>structuredResponse</C></>}
        visual={<AgentTray step="result" fails="parse" />}
      />
      <Output
        id="17-024"
        section={RESULT}
        phase="watchout"
        title={<>ผลจริง: typeof เป็น string แต่ parse ไม่ได้</>}
        body={<>ขึ้นต้นด้วย <C>"Returning "</C> ค่าที่ถูกคือ <C>structuredResponse.result</C> = 5535</>}
        snippet="probeC"
        notice={<>โค้ดทดลอง; ตัดกลางข้อความยาว (…)</>}
      />

      {/* ---------------- Topic 3: the last slip ---------------- */}
      <Topic
        id="17-025"
        section={FILL}
        topic="fill"
        title={<>ใบเบิกใบสุดท้าย: การกรอกถาด</>}
        body={<>ถาดถูกกรอกในลูป ไม่ใช่หลังลูป</>}
        visual={<AgentTray step="fill" />}
      />
      <Explain
        id="17-026"
        section={FILL}
        phase="know"
        title={<>ใบสุดท้ายที่โมเดลส่งมาคือการกรอกถาด</>}
        body={<>ไม่ได้ตอบเป็นข้อความ แต่เรียก tool ที่ซ่อนอยู่ (<C>extract-N</C>) แล้วใส่ค่าตาม schema ใน args</>}
        visual={<FillSlip highlight="keys" />}
      />
      <Explain
        id="17-027"
        section={FILL}
        phase="parts"
        title={<>ต่อไป: 3 ทางที่ถาดถูกกรอก</>}
        body={<>tool strategy, provider strategy, และการเลือกเอง</>}
        visual={<Stack steps={['1 tool strategy', '2 provider strategy', '3 เลือกเอง']} />}
      />
      <Explain
        id="17-028"
        section={FILL}
        phase="parts"
        title={<>ทางที่ 1: schema กลายเป็น tool</>}
        body={<>LangChain สร้าง tool ชื่อ <C>extract-1</C> <C>extract-2</C>… ให้โมเดลเรียก — ทางนี้ใช้ได้กับทุกโมเดลที่เรียก tool ได้</>}
        visual={<AgentTray step="fill" highlight="extra" />}
      />
      <Explain
        id="17-029"
        section={FILL}
        phase="parts"
        title={<>ทางที่ 2: ผู้ให้บริการบังคับ schema เอง</>}
        body={<>ผู้ให้บริการที่รองรับ JSON schema บังคับรูปให้เลย ไม่มี tool call เร็วและแน่นกว่าเมื่อมี</>}
        visual={<AgentTray step="fill" provider highlight="tray" />}
      />
      <Explain
        id="17-030"
        section={FILL}
        phase="parts"
        title={<>ทางที่ 3: บังคับเองได้ แต่ปกติไม่ต้อง</>}
        body={<><C>profile</C> = ข้อมูลว่าโมเดลรองรับอะไร LangChain ดูตรงนี้ก่อนเลือกทาง บังคับเองได้ด้วย <C>providerStrategy</C></>}
        visual={<Flow steps={['schema', 'profile', 'strategy']} />}
      />
      <Output
        id="17-031"
        section={FILL}
        phase="example"
        title={<>ผลจริง: หกใบ มี extract-2 เป็นใบที่สี่</>}
        body={<>ใบที่ 4 ไม่ใช่คำตอบ แต่คือการกรอกถาด — args มีสามช่องตาม schema</>}
        snippet="probeA"
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo); ตัดท้ายบรรทัดยาว (…)</>}
      />
      <Output
        id="17-032"
        section={FILL}
        phase="example"
        title={<>ผลจริง: ทั้ง invoke ยิง 2 request</>}
        body={<>นับที่ fetch: 2 POST และใบของ ai ที่มี tool_calls ก็ 2 ใบ — ไม่มี request เพิ่มหลังลูป</>}
        snippet="probeG"
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="17-033"
        section={FILL}
        phase="watchout"
        title={<>ต่อไป: จุดที่ schema บังคับมากเกินไป</>}
        body={<>ถามหารด้วยศูนย์ คำตอบที่ถูกคือ error แต่ถาดต้องมี result เป็น number</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="17-034"
        section={FILL}
        phase="watchout"
        title={<>บังคับช่องที่ไม่มีข้อมูล: ได้ 0 ที่แต่งขึ้น</>}
        symptom={<><C>result</C> เป็น 0</>}
        cause={<>tool คืน <C>{'{ expression, error }'}</C> แต่ schema บังคับ number</>}
        fix={<>ให้ช่องนั้น optional หรือรับ error ได้</>}
        visual={<AgentTray step="fill" fails="zero" />}
      />
      <Output
        id="17-035"
        section={FILL}
        phase="watchout"
        title={<>ผลจริง: 0 ที่โมเดลอธิบายเองว่าไม่ใช่คำตอบ</>}
        body={<>10 / 0 สองรอบได้ <C>result: 0</C> — ตัวเลขในถาดไม่ใช่หลักประกันว่าถูก</>}
        snippet="probeD"
        notice={<>โค้ดทดลอง; ตัดกลาง explanation (…)</>}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="17-036"
        section="Closing"
        title={<>withStructuredOutput หรือ responseFormat</>}
        left={<><B>Part 11</B>: โมเดลตรง ๆ ได้ object ไม่มีลูป</>}
        right={<><B>Part 17</B>: พนักงานทำงานก่อน แล้วได้ object</>}
        takeaway={<>มี tool ให้ใช้ agent + responseFormat</>}
      />
      <Explain
        id="17-037"
        section="Closing"
        title={<>เปรียบเทียบร้านอาหารใช้ได้ถึงไหน</>}
        body={<>ถาดคือใบเบิกใบสุดท้ายของพนักงานคนเดิม ไม่ใช่ใบใหม่หลังลูป — และครัวจริงไม่ต้องกรอกช่องที่ไม่มีข้อมูลให้ครบ</>}
        visual={<AgentTray step="fill" />}
      />
      <Summary
        id="17-038"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <><C>schema</C> = <C>responseFormat</C></>,
          <>อ่าน <C>result.structuredResponse</C></>,
          <>ข้อความสุดท้ายไม่ใช่คำตอบ</>,
          <>ใบเบิกใบสุดท้ายของลูปกรอกถาด</>,
          <>ต่อไป Part 18: สตรีมจาก agent</>,
        ]}
      />
      <Sources
        id="17-039"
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
