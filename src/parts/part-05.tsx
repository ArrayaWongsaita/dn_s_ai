import { A, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { Loop, Round, Runner, Stack } from '../visuals/part-05';
import { listings, meta, outputs, topics } from './part-05.data';

const RUN = 'รัน tool: โค้ดเราลงมือ';
const REPLY = 'role tool: ใบส่งของคืนครัว';
const LOOP = 'loop: วนจนได้คำตอบ';

export default function Part05() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="5-001"
        section="Opening"
        title={<>รัน tool จริงแล้วส่งผลกลับ</>}
        body={<>จบ Part นี้ คุณต่อบทสนทนากับ tool ได้ครบวงจร: โมเดลขอ โค้ดรัน ส่งผลกลับ แล้วได้คำตอบ</>}
      />
      <Explain
        id="5-002"
        section="Opening"
        title={<>Part 4 จบที่ใบเบิกของครัว</>}
        body={<>Part ที่แล้วโมเดลเขียน <C>tool_calls</C> มาขอ get_weather แต่ยังไม่มีใครหยิบ ผู้ใช้จึงยังไม่ได้คำตอบ</>}
        visual={<Round step="ask" />}
      />
      <Explain
        id="5-003"
        section="Opening"
        title={<>บทสนทนานี้มี 4 ใบ</>}
        body={<>user → assistant (tool_calls) → tool (ผลจากการรัน) → assistant (คำตอบ) ใบที่ 3 คือใบที่ Part นี้เพิ่ม</>}
        visual={<Round step="flow" />}
      />

      {/* ---------------- Topic 1: who runs ---------------- */}
      <Topic id="5-004" section={RUN} topic="run" title={<>รัน tool: โค้ดเราลงมือ</>} body={<>โมเดลขอ โค้ดเราลงมือ</>} visual={<Runner />} />
      <Explain
        id="5-005"
        section={RUN}
        phase="know"
        title={<>ครัวไม่ลงไปหยิบเอง</>}
        body={<>โมเดลไม่ได้รันโค้ดของเรา: มันเขียนใบเบิกมาว่าอยากได้ฟังก์ชันไหน ค่าไหน โค้ดเราจึงเป็นคนเรียกจริง</>}
        visual={<Runner highlight="args" />}
      />
      <Explain
        id="5-006"
        section={RUN}
        phase="know"
        title={<>arguments เป็นข้อความ ต้องแปลงก่อน</>}
        body={<>บนใบเบิก <C>arguments</C> เป็น JSON string: <C>JSON.parse</C> เป็น object แล้ว zod ตรวจ (Part 4) ก่อนส่งเข้า <C>getWeather</C></>}
        visual={<Runner highlight="check" />}
      />
      <Explain
        id="5-007"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 1: getWeather เป็นฟังก์ชันของเรา</>}
        body={<>อยู่ใน <C>services/</C> — ข้อมูลปลอม: กรุงเทพฯ 33°C, เชียงใหม่ 27°C เปลี่ยนเป็น API จริงทีหลังได้</>}
        visual={<Runner highlight="call" />}
      />
      <Explain
        id="5-008"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 2: ผลลัพธ์เป็นของฟังก์ชันเรา</>}
        body={<>ไม่ใช่ข้อความจากโมเดล ฟังก์ชันเราคืนอะไรก็ได้ เราเลือกเอง — ของจริงอยู่ในสไลด์ถัดไป</>}
        visual={<Runner highlight="result" />}
      />
      <Example
        id="5-009"
        section={RUN}
        phase="example"
        title={<>ตัวอย่างจริง: เรียกแล้วได้ผล</>}
        body={<>บรรทัดที่แปลง arguments แล้วเรียก getWeather และผลที่พิมพ์ออกมา</>}
        snippet="call"
        lines={[[79, 79], [82, 83]]}
      />

      {/* ---------------- Topic 2: the delivery note ---------------- */}
      <Topic id="5-010" section={REPLY} topic="reply" title={<>role tool: ใบส่งของคืนครัว</>} body={<>ใบส่งของคืนต้องเขียนเลขที่ใบเบิกเดิม</>} visual={<Round step="reply" />} />
      <Explain
        id="5-011"
        section={REPLY}
        phase="know"
        title={<>ครัวไม่เห็นผลจนเราส่งกลับ</>}
        body={<>ผลของ tool กลับไปเป็นข้อความหนึ่งใบใน <C>messages</C>: บอกว่าเป็นของ tool ตอบใบเบิกไหน และผลคืออะไร</>}
        visual={<Round step="reply" highlight="role" />}
      />
      <Output
        id="5-012"
        section={REPLY}
        phase="know"
        title={<>ผลจริง: รอบ 2 ได้คำตอบ</>}
        body={<>พอมีใบส่งของคืนใน history โมเดลก็ตอบผู้ใช้ในรอบถัดไป</>}
        notice={<>ย่อผลลัพธ์ของ tool เป็น {'{ … }'}</>}
        snippet="rounds"
      />
      <Explain
        id="5-013"
        section={REPLY}
        phase="parts"
        title={<>ใบส่งของคืน: 4 ชิ้นที่ต้องมี</>}
        body={<>อย่างแรกต้องมี assistant ที่ขอ tool อยู่ใน history ก่อน แล้วจึงเป็นสามช่องของ tool message</>}
        visual={<Stack steps={['1 assistant ที่ขอ tool', '2 role "tool"', '3 tool_call_id', '4 content']} />}
      />
      <Explain
        id="5-014"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 1: เก็บใบเบิกของครัวไว้ก่อน</>}
        body={<>push assistant message ที่มี <C>tool_calls</C> ก่อน ใบส่งของคืนจึงมีต้นทาง — <C>content</C> ของใบนั้นเป็น null ก็เก็บทั้งก้อน</>}
        visual={<Round step="reply" highlight="assistant" />}
      />
      <Explain
        id="5-015"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 2: role "tool"</>}
        body={<>ใบนี้ไม่ใช่ user และไม่ใช่ assistant — บอกว่าเป็นคำตอบของ tool ที่เพิ่งถูกเรียก</>}
        visual={<Round step="reply" highlight="role" />}
      />
      <Explain
        id="5-016"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 3: tool_call_id คือเลขที่ใบเบิก</>}
        body={<>ต้องเป็น id เดียวกับใบเบิกที่ตอบ มีหลายใบพร้อมกันก็ยังจับคู่ถูก</>}
        visual={<Round step="reply" highlight="id" />}
      />
      <Code
        id="5-017"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 4: content เป็น string</>}
        body={<>API รับ string ไม่รับ object — ห่อของด้วย <C>JSON.stringify(result)</C></>}
        snippet="lesson"
        lines={[[86, 90]]}
        highlight={[[89, 89]]}
      />
      <Compare
        id="5-018"
        section={REPLY}
        phase="example"
        title={<>content ต้องเป็น JSON ไหม</>}
        left={<><C>JSON.stringify</C> — หลายค่าก็ครบ</>}
        right={<>ข้อความล้วน — &quot;33°C มีเมฆบางส่วน&quot; ก็ได้</>}
        takeaway={<>API รับ string อะไรก็ได้; JSON ดีเมื่อมีหลายค่า</>}
      />
      <Output
        id="5-019"
        section={REPLY}
        phase="example"
        title={<>history ที่ส่งไปรอบสุดท้าย</>}
        body={<>เริ่มด้วย system แล้วตามด้วย 4 ใบของบทสนทนา ใบ tool มีเลขที่ใบเบิกกำกับ</>}
        notice={<>ตัด JSON ท้ายบรรทัด tool (…)</>}
        snippet="history"
      />
      <Error
        id="5-020"
        section={REPLY}
        phase="watchout"
        title={<>content เป็น object: 400 ทันที</>}
        symptom={<>HTTP 400 — API ไม่รับ</>}
        cause={<>ใส่ <C>result</C> ลง content โดยไม่ stringify</>}
        fix={<><C>JSON.stringify(result)</C></>}
        blocks={[outputs.badContent]}
        visual={<Round step="reply" highlight="content" wrong />}
      />

      {/* ---------------- Topic 3: the loop ---------------- */}
      <Topic id="5-021" section={LOOP} topic="loop" title={<>loop: วนจนได้คำตอบ</>} body={<>ถามซ้ำจนไม่มี tool_calls</>} visual={<Loop step="cycle" />} />
      <Explain
        id="5-022"
        section={LOOP}
        phase="know"
        title={<>รอบ 1 ยังไม่ใช่คำตอบ</>}
        body={<>หนึ่งรอบคือเรียกโมเดลหนึ่งครั้ง: โมเดลขอ tool แทนที่จะตอบ เราจึงส่งผลกลับแล้วเรียกซ้ำ</>}
        visual={<Loop step="cycle" highlight="chat" />}
      />
      <Output
        id="5-023"
        section={LOOP}
        phase="know"
        title={<>ของจริง: บางคำถามใช้ 3 รอบ</>}
        body={<>ถามภูเก็ต (ไม่มีในข้อมูล) โมเดลลองอีกรอบด้วยชื่ออังกฤษ แล้วจึงยอมตอบ</>}
        notice={<>ตัดคำตอบท้ายสุดไว้ที่ … (จริง ๆ ยาวกว่านี้)</>}
        snippet="three"
      />
      <Explain
        id="5-024"
        section={LOOP}
        phase="parts"
        title={<>3 ชิ้นของ loop</>}
        body={<>เพดานรอบ การหยุด และการต่อท้ายทีละใบ</>}
        visual={<Stack steps={['1 for + MAX_ROUNDS', '2 หยุดเมื่อไม่มี tool_calls', '3 ต่อท้ายทีละ call']} />}
      />
      <Explain
        id="5-025"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 1: MAX_ROUNDS กันวนไม่จบ</>}
        body={<>ตั้งไว้ 5 รอบ วิ่งได้ไม่เกิน 5 เที่ยว — โมเดลที่เรียกซ้ำไม่หยุดจะถูกตัด โปรแกรมไม่ค้าง</>}
        visual={<Loop step="guard" highlight="guard" />}
      />
      <Code
        id="5-026"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 2: หยุดเมื่อไม่มี tool_calls</>}
        body={<>เช็ก <C>tool_calls</C> ตรง ๆ ไม่ใช้ <C>finish_reason</C>: บางผู้ให้บริการส่ง stop มาทั้งที่ยังมี tool_calls</>}
        snippet="lesson"
        lines={[[60, 63]]}
      />
      <Output
        id="5-027"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 3: หลายใบในรอบเดียว</>}
        body={<>รอบเดียวมี 2 call ขึ้นไป ต่อท้ายทีละใบ ใบละ <C>tool_call_id</C></>}
        notice={<>ตัดท้าย arguments และผลจริงของ tool ออก (…)</>}
        snippet="two"
      />
      <Code
        id="5-028"
        section={LOOP}
        phase="example"
        title={<>ตัวอย่างจริง: โครงของ loop</>}
        body={<>เรียก → push ใบของ assistant → เช็คแล้วหยุด ส่วนการรันอยู่ในหัวข้อแรก</>}
        snippet="lesson"
        lines={[[51, 55], [60, 63]]}
      />
      <Error
        id="5-029"
        section={LOOP}
        phase="watchout"
        title={<>ใน loop: อย่าพิมพ์ content ทุกรอบ</>}
        symptom={<>รอบที่ขอยัง <C>content</C> เป็น null</>}
        cause={<>พิมพ์ <C>content</C> ทุกรอบ</>}
        fix={<>พิมพ์เฉพาะรอบที่ไม่มี <C>tool_calls</C></>}
        blocks={[outputs.nullContent]}
        visual={<Round step="null" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="5-030"
        section="Closing"
        title={<>ทั้ง Part ในภาพเดียว</>}
        body={<>ครบวงจร: ขอ → รัน → ส่งผล → ตอบ หนึ่งคำถามอาจใช้หลายรอบกว่าจะได้คำตอบ</>}
        visual={<Round step="reply" />}
      />
      <Summary
        id="5-031"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>รัน tool จากใบเบิก</>,
          <>ส่งผลกลับด้วย role tool</>,
          <>เก็บ assistant ที่ขอ tool</>,
          <>วนจนจบด้วย <C>MAX_ROUNDS</C></>,
          <>ต่อไป Part 6: streaming</>,
        ]}
      />
      <Sources
        id="5-032"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://platform.openai.com/docs/guides/function-calling">OpenAI function calling guide: the tool calling flow, execute the function, tool_call_id (platform.openai.com)</A>,
          <A href="https://github.com/openai/openai-openapi">OpenAI OpenAPI spec: ChatCompletionRequestToolMessage, tool_calls, arguments (github.com/openai/openai-openapi)</A>,
          <A href="https://zod.dev/basics">Zod docs: Basic usage (.parse throws ZodError) (zod.dev)</A>,
        ]}
      />
    </Deck>
  );
}
