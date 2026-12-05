import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Loop, Round, Stack } from '../visuals/part-05';
import { listings, meta, outputs, topics } from './part-05.data';

const RUN = 'ใครเป็นคนรัน tool';
const REPLY = 'ส่งผลกลับด้วย role tool';
const LOOP = 'วนจนได้คำตอบ';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part05() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="5-001"
        section="Opening"
        title={<>รัน tool จริงแล้วส่งผลกลับ</>}
        body={<>จบ Part นี้ คุณต่อบทสนทนากับ tool ได้ครบวงจร: โมเดลขอ → โค้ดรัน → ส่งผลกลับ → ได้คำตอบสุดท้าย</>}
      />
      <Explain
        id="5-002"
        section="Opening"
        title={<>Part 4 จบที่ใบเบิกของครัว</>}
        body={<>รอบก่อนโมเดลตอบเป็น <C>tool_calls</C> — ชื่อ get_weather กับ arguments แต่ยังไม่มีใครไปหยิบ ผู้ใช้จึงยังไม่ได้คำตอบ</>}
        visual={<Round step="ask" />}
      />
      <Explain
        id="5-003"
        section="Opening"
        title={<>บทสนทนานี้มี 4 ใบ</>}
        body={<>user → assistant (tool_calls) → tool (ผลของ tool) → assistant (คำตอบ) ใบที่ 3 คือใบที่ Part นี้เพิ่ม</>}
        visual={<Round step="flow" />}
      />

      {/* ---------------- Topic 1: who runs ---------------- */}
      <Topic id="5-004" section={RUN} topic="run" title={<>ใครเป็นคนรัน tool</>} body={<>โมเดลขอ โค้ดเราลงมือ</>} visual={<Round step="run" />} />
      <Explain
        id="5-005"
        section={RUN}
        phase="know"
        title={<>ครัวไม่ลงไปหยิบเอง</>}
        body={<>โมเดลไม่ได้รันโค้ดของเรา มันเขียนใบเบิกมาว่าอยากได้ฟังก์ชันไหน ด้วยค่าไหน โค้ดเราจึงเป็นคนเรียกฟังก์ชัน</>}
        visual={<Round step="run" highlight="call" />}
      />
      <Code
        id="5-006"
        section={RUN}
        phase="know"
        title={<>คำขอที่ยังเป็นข้อความ</>}
        body={<>จาก Part 4: <C>arguments</C> เป็น string — <C>JSON.parse</C> แล้วให้ zod ตรวจก่อนเรียก (เหมือนเดิม)</>}
        snippet="lesson"
        lines={[[78, 82]]}
      />
      <Explain
        id="5-007"
        section={RUN}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของการรัน</>}
        body={<>จากใบเบิกหนึ่งใบ ถึงผลลัพธ์หนึ่งก้อน</>}
        visual={<Stack steps={['1 เรียก get_weather(args)', '2 ผลลัพธ์']} />}
      />
      <Explain
        id="5-008"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 1: ฟังก์ชันที่รันคือของเรา</>}
        body={<><C>getWeather</C> อยู่ใน services/ — ข้อมูลปลอม: กรุงเทพฯ 33°C, เชียงใหม่ 27°C เปลี่ยนเป็น API จริงทีหลังได้</>}
        visual={<Round step="run" highlight="run" />}
      />
      <Explain
        id="5-009"
        section={RUN}
        phase="parts"
        title={<>ชิ้นที่ 2: ผลลัพธ์เป็นของฟังก์ชันเรา</>}
        body={<>ไม่ใช่ข้อความจากโมเดล — ฟังก์ชันเราคืนอะไรก็ได้ แล้วแต่เรา (ของจริงอยู่ในผลรันสไลด์ถัดไป)</>}
        visual={<Round step="run" highlight="result" />}
      />
      <Example
        id="5-010"
        section={RUN}
        phase="example"
        title={<>ตัวอย่างจริง: รันแล้วได้ผล</>}
        body={<>สองขั้นในโค้ดจริง กับการรันหนึ่งครั้ง</>}
        snippet="call"
        lines={[[78, 83]]}
      />

      {/* ---------------- Topic 2: the delivery note ---------------- */}
      <Topic id="5-011" section={REPLY} topic="reply" title={<>ส่งผลกลับด้วย role tool</>} body={<>ใบส่งของคืนครัวต้องเขียนเลขที่ใบเบิกเดิม</>} visual={<Round step="reply" />} />
      <Explain
        id="5-012"
        section={REPLY}
        phase="know"
        title={<>ครัวต้องได้ใบส่งของคืน</>}
        body={<>ผลของ tool กลับไปเป็นข้อความหนึ่งใบใน <C>messages</C>: บอกว่าเป็นของ tool ตอบใบเบิกไหน และผลคืออะไร</>}
        visual={<Round step="reply" />}
      />
      <Output
        id="5-013"
        section={REPLY}
        phase="know"
        title={<>ผลจริง: รอบ 2 ได้คำตอบ</>}
        body={<>พอมีใบส่งของคืนใน history โมเดลก็ตอบผู้ใช้ได้ในรอบถัดไป</>}
        notice={<>ย่อผลลัพธ์ของ tool เป็น {'{ … }'}</>}
        snippet="rounds"
      />
      <Explain
        id="5-014"
        section={REPLY}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของใบส่งของคืน</>}
        body={<>สามช่องของ tool message และอีกอย่างที่ต้องอยู่ใน history ก่อนมัน</>}
        visual={<Stack steps={['1 role "tool"', '2 tool_call_id', '3 content', '4 assistant ที่ขอไว้']} />}
      />
      <Explain
        id="5-015"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 1: role "tool"</>}
        body={<>ใบนี้ไม่ใช่ user และไม่ใช่ assistant — บอกว่าเป็นคำตอบของ tool ที่เพิ่งถูกเรียก</>}
        visual={<Round step="reply" highlight="role" />}
      />
      <Explain
        id="5-016"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 2: tool_call_id คือเลขที่ใบเบิก</>}
        body={<>ต้องเป็น id เดียวกับใบเบิกที่ตอบ มีหลายใบพร้อมกันก็ยังจับคู่ถูก</>}
        visual={<Round step="reply" highlight="id" />}
      />
      <Code
        id="5-017"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 3: content เป็นข้อความ</>}
        body={<>API รับ string ไม่รับ object — เก็บของไว้ใน <C>JSON.stringify(result)</C></>}
        snippet="lesson"
        lines={[[86, 90]]}
        highlight={[[89, 89]]}
      />
      <Explain
        id="5-018"
        section={REPLY}
        phase="parts"
        title={<>ชิ้นที่ 4: เก็บใบเบิกของครัวไว้ด้วย</>}
        body={<>push assistant message ที่มี tool_calls ไว้ก่อน ใบส่งของจึงมีต้นทาง — content ของใบนั้นเป็น null ก็เก็บทั้งก้อน</>}
        visual={<Round step="forget" />}
      />
      <Example
        id="5-019"
        section={REPLY}
        phase="example"
        title={<>ตัวอย่างจริง: history ที่ส่งไป</>}
        body={<>system ขึ้นบรรทัดแรก ที่เหลือคือ 4 ใบของบทสนทนา และใบ tool มีเลขที่ใบเบิกกำกับ</>}
        notice={<>ตัดส่วนหลังของ JSON ในบรรทัด tool (…)</>}
        snippet="history"
        lines={[[94, 97]]}
      />
      <Explain
        id="5-020"
        section={REPLY}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>เรื่องเดียว อ่านแบบ อาการ → สาเหตุ → วิธีแก้ แล้วดูผลจริง</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="5-021"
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
      <Topic id="5-022" section={LOOP} topic="loop" title={<>วนจนได้คำตอบ</>} body={<>ถามซ้ำจนไม่มี tool_calls</>} visual={<Loop step="cycle" />} />
      <Explain
        id="5-023"
        section={LOOP}
        phase="know"
        title={<>รอบ 1 ยังไม่ใช่คำตอบ</>}
        body={<>โมเดลขอ tool แทนที่จะตอบ เราจึงส่งผลกลับแล้วเรียกซ้ำ ทุกครั้ง history ยาวขึ้น</>}
        visual={<Loop step="cycle" highlight="chat" />}
      />
      <Output
        id="5-024"
        section={LOOP}
        phase="know"
        title={<>ของจริง: บางคำถามใช้ 3 รอบ</>}
        body={<>ถามภูเก็ต (ไม่มีในข้อมูล) โมเดลลองอีกรอบด้วยชื่ออังกฤษ แล้วจึงยอมตอบ</>}
        notice={<>ตัดคำตอบท้ายสุดไว้ที่ … (จริง ๆ ยาวกว่านี้)</>}
        snippet="three"
      />
      <Explain
        id="5-025"
        section={LOOP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ loop</>}
        body={<>เพดานรอบ การหยุด และการต่อท้ายทีละใบ</>}
        visual={<Stack steps={['1 for + MAX_ROUNDS', '2 หยุดเมื่อไม่มี tool_calls', '3 ต่อท้ายทีละ call']} />}
      />
      <Explain
        id="5-026"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 1: MAX_ROUNDS กันวนไม่จบ</>}
        body={<>ตั้งไว้ 5 รอบ วิ่งได้ไม่เกิน 5 เที่ยว — โมเดลที่เรียกซ้ำไม่หยุดจะถูกตัด โปรแกรมไม่ค้าง</>}
        visual={<Loop step="guard" highlight="guard" />}
      />
      <Code
        id="5-027"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 2: หยุดเมื่อไม่มี tool_calls</>}
        body={<>เช็ค <C>tool_calls</C> ตรง ๆ ปลอดภัยกว่า <C>finish_reason</C> (เหตุผลที่โมเดลหยุด)</>}
        snippet="lesson"
        lines={[[60, 63]]}
      />
      <Output
        id="5-028"
        section={LOOP}
        phase="parts"
        title={<>ชิ้นที่ 3: หลายใบในรอบเดียว</>}
        body={<>รอบเดียวมี 2 call ขึ้นไป ต่อท้ายทีละใบ ใบละ tool_call_id</>}
        notice={<>ตัดท้าย arguments และตัดผลจริงของ tool ออก (…)</>}
        snippet="two"
      />
      <Code
        id="5-029"
        section={LOOP}
        phase="example"
        title={<>ตัวอย่างจริง: โครงของ loop</>}
        body={<>เรียก → เก็บใบของ assistant → เช็คแล้วหยุด ส่วนการรันอยู่หัวข้อแรก</>}
        snippet="lesson"
        lines={[[51, 55], [60, 63]]}
      />
      <Error
        id="5-030"
        section={LOOP}
        phase="watchout"
        title={<>ใน loop: อย่าพิมพ์ content ทุกรอบ</>}
        symptom={<>รอบที่ขอยัง <C>content</C> เป็น null</>}
        cause={<>พิมพ์ content ทุกรอบ</>}
        fix={<>พิมพ์เฉพาะรอบที่ไม่มี <C>tool_calls</C></>}
        blocks={[outputs.nullContent]}
        visual={<Round step="null" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="5-031"
        section="Closing"
        title={<>ต้องเป็น JSON ไหม</>}
        left={<>JSON.stringify — หลายค่าก็ครบ</>}
        right={<>ข้อความธรรมดา: "กรุงเทพฯ 33°C มีเมฆบางส่วน" ก็ใช้ได้</>}
        takeaway={<>content รับข้อความอะไรก็ได้ — JSON ดีเมื่อมีหลายค่า</>}
      />
      <Summary
        id="5-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>รัน tool เองจากใบเบิก</>,
          <>ส่งผลกลับด้วย role "tool"</>,
          <>เก็บ assistant ที่มี tool_calls</>,
          <>วนจนจบ กันด้วย MAX_ROUNDS</>,
          <>ต่อไป Part 6: streaming</>,
        ]}
      />
      <Sources
        id="5-033"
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
