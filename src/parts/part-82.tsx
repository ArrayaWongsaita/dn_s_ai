import { A, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { FallbackLadder, ToolCatch } from '../visuals/part-82';
import { listings, meta, outputs, topics } from './part-82.data';

const TOOL = 'error ของ tool: ใครเขียนใบส่งของ';
const FALLBACK = 'ครัวสำรอง: ใบสั่งเดินไปครัวถัดไป';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const EXPERIMENT = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;
const LESSON_RUN = <>ผลจริงของ lesson 88 (ตัดบางบรรทัด)</>;

export default function Part82() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="82-001"
        section="Opening"
        title={<>tool พัง โมเดลล่ม ก็ยังตอบได้</>}
        body={<>จบ Part นี้คุณทำให้ tool ที่พังและโมเดลที่เรียกไม่ได้ยังจบด้วยคำตอบ และรู้ว่าข้อความไหนไม่ควรหลุดถึงผู้ใช้</>}
      />
      <Explain
        id="82-002"
        section="Opening"
        title={<>Part 30: tool โยน error แต่ CLI ไม่ตาย</>}
        body={<>พนักงานวิ่งไปห้องเก็บของแล้วกลับมาเปล่า ครัวอ่านใบส่งของที่บอกว่าหยิบไม่ได้ แล้วตอบลูกค้าต่อ</>}
        visual={<ToolCatch step="path" />}
      />
      <Explain
        id="82-003"
        section="Opening"
        title={<>Part 65: ครัวที่เลือกอาจไม่รับใบสั่ง</>}
        body={<>เราเคยส่งใบสั่งไปครัวใหญ่หรือครัวเล็กตาม tier แต่ไม่เคยมีทางไปต่อเมื่อครัวนั้นไม่รับเลย</>}
        visual={<FallbackLadder step="primary" />}
      />

      {/* ---------------- Topic 1: tool error ---------------- */}
      <Topic id="82-004" section={TOOL} topic="toolerror" title={<>error ของ tool: ใครเขียนใบส่งของ</>} body={<>ครัวอ่านใบส่งของ ไม่ใช่ของจริง</>} visual={<ToolCatch step="path" />} />
      <Explain
        id="82-005"
        section={TOOL}
        phase="know"
        title={<>ค่าเริ่มต้น: ใบส่งของมี error ดิบ</>}
        body={<>LangChain ไม่ปล่อยให้ run ตาย แต่แปลง error เป็นใบส่งของ <C>status error</C> ที่ข้อความยังเป็น error ดิบของเรา</>}
        visual={<ToolCatch step="default" highlight="raw" />}
      />
      <Output
        id="82-006"
        section={TOOL}
        phase="know"
        title={<>ผลจริง: ครัวอ่าน error ดิบแล้วพูดต่อ</>}
        body={<>ไม่ใส่ด่าน ครัวจึงยก <C>Error: upstream 503</C> ขึ้นมาตอบผู้ใช้</>}
        notice={EXPERIMENT}
        snippet="defaultTrace"
      />
      <Explain
        id="82-007"
        section={TOOL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของด่านนี้</>}
        body={<>onError (ตัดสินข้อความ) · request (ใบเบิกที่พัง) · tools (ดูเฉพาะบางบัตร) · ใบส่งของ (ผลที่ได้กลับเข้าครัว)</>}
        visual={<Flow steps={['onError', 'request', 'tools', 'ใบส่งของ']} />}
      />
      <Explain
        id="82-008"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: onError คืนหรือไม่คืน</>}
        body={<>ได้ error กับ request มาคิด แล้วคืนข้อความที่จะส่งครัว; ไม่คืน = ปล่อยผ่าน (interrupt ของ Part 46 ไม่มาที่นี่)</>}
        visual={<ToolCatch step="catch" highlight="onError" />}
      />
      <Explain
        id="82-009"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2: request บอกว่าใบเบิกใบไหนพัง</>}
        body={<><C>request.toolCall</C> มี name, args และ id ของใบนั้น — lesson ใช้ name เขียนลงใบส่งของ</>}
        visual={<ToolCatch step="catch" highlight="slip" />}
      />
      <Explain
        id="82-010"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 3: tools เลือกได้ว่าดูบัตรไหน</>}
        body={<>ไม่ใส่ = ดูทุกบัตร; ใส่ชื่อบัตร = บัตรอื่นเดินทางปกติ ไม่ผ่านด่านนี้</>}
        visual={<ToolCatch step="filter" highlight="filter" />}
      />
      <Explain
        id="82-011"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 4: ใบส่งของที่ได้</>}
        body={<>content ที่เราคืน + <C>status: error</C> + <C>tool_call_id</C> เดิม + name; แต่ request ไปครัวมีแค่ content — status อยู่ฝั่งเรา</>}
        visual={<ToolCatch step="catch" highlight="toolMessage" />}
      />
      <Example
        id="82-012"
        section={TOOL}
        phase="example"
        title={<>ด่านนี้ในโค้ดจริง</>}
        body={<>log ของจริงไว้ฝั่งเรา ส่งครัวแค่ชนิดของปัญหา</>}
        snippet="lesson"
        lines={[[30, 31], [33, 33], [37, 37]]}
        notice={LESSON_RUN}
      />
      <Explain
        id="82-013"
        section={TOOL}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่พลาดง่าย</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="82-014"
        section={TOOL}
        phase="watchout"
        title={<>onError ไม่คืนค่า: ทั้ง run ตาย</>}
        symptom={<>invoke โยน upstream 503 ออกมา</>}
        cause={<>ไม่คืน = ปล่อย error ต่อ และของ middleware ไม่ถูกแปลงเป็นใบส่งของ</>}
        fix={<>คืนข้อความทุกครั้ง</>}
        visual={<ToolCatch step="catch" highlight="onError" danger missing />}
      />
      <Output
        id="82-015"
        section={TOOL}
        phase="watchout"
        title={<>ผลจริง: log ขึ้น แต่ run ตาย</>}
        body={<>onError ถูกเรียกจริง (มี log) แล้ว invoke โยน error ออกมา</>}
        notice={EXPERIMENT}
        snippet="throwTrace"
      />
      <Error
        id="82-016"
        section={TOOL}
        phase="watchout"
        title={<>คืน error.message: ของในบ้านหลุด</>}
        symptom={<>ผู้ใช้เห็น IP ชื่อ service และ tenant</>}
        cause={<>ข้อความ error มี path/host/ข้อมูลภายใน</>}
        fix={<>คืนชนิดของปัญหา log ของจริงไว้ฝั่งเรา</>}
        visual={<ToolCatch step="default" highlight="raw" danger slipText="ECONNREFUSED 10.4.2.11" />}
      />
      <Output
        id="82-017"
        section={TOOL}
        phase="watchout"
        title={<>ผลจริง: ผู้ใช้เห็น 10.4.2.11 กับ tenant</>}
        body={<>ครัวเล่า IP, service และพอร์ตให้ผู้ใช้ฟัง — ค่าเหล่านี้เป็นข้อมูลสมมติในโค้ดทดลอง</>}
        notice={EXPERIMENT}
        snippet="leakTrace"
      />

      {/* ---------------- Topic 2: model fallback ---------------- */}
      <Topic id="82-018" section={FALLBACK} topic="fallback" title={<>ครัวสำรอง: ใบสั่งเดินไปครัวถัดไป</>} body={<>ครัวหลักไม่รับ ก็มีครัวอื่น</>} visual={<FallbackLadder step="primary" />} />
      <Explain
        id="82-019"
        section={FALLBACK}
        phase="know"
        title={<>ครัวหลักเรียกไม่ได้: ไม่มีคำตอบเลย</>}
        body={<>ชื่อโมเดลผิดหรือผู้ให้บริการล่ม invoke โยน error ออกมาทั้งก้อน ไม่มี AIMessage ให้อ่าน</>}
        visual={<FallbackLadder step="primary" highlight="primary" />}
      />
      <Output
        id="82-020"
        section={FALLBACK}
        phase="know"
        title={<>ผลจริง: 400 ตอนไม่มีครัวสำรอง</>}
        body={<>ข้อความมาจากผู้ให้บริการ บอกแค่ว่า resolve provider ให้ไม่ได้</>}
        notice={EXPERIMENT}
        snippet="error400"
      />
      <Explain
        id="82-021"
        section={FALLBACK}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของครัวสำรอง</>}
        body={<>ครัวหลัก · รายชื่อครัวสำรองตามลำดับ · ทางออกเมื่อหมดรายชื่อ</>}
        visual={<Flow steps={['ครัวหลัก', 'รายชื่อสำรอง', 'ทางออก']} />}
      />
      <Explain
        id="82-022"
        section={FALLBACK}
        phase="parts"
        title={<>ชิ้นที่ 1: ครัวหลักประกาศที่ model:</>}
        body={<>รายการที่ส่งให้ <C>modelFallbackMiddleware</C> คือครัวสำรอง ไม่รวมครัวหลัก</>}
        visual={<FallbackLadder step="ladder" highlight="primary" />}
      />
      <Explain
        id="82-023"
        section={FALLBACK}
        phase="parts"
        title={<>ชิ้นที่ 2: รายชื่อเรียงตามลำดับ</>}
        body={<>ลองใบสั่งเดิมกับครัวแรกในรายชื่อ ถ้ายังไม่ได้ก็ครัวถัดไป จนมีตัวที่ตอบได้</>}
        visual={<FallbackLadder step="ladder" highlight="queue" />}
      />
      <Explain
        id="82-024"
        section={FALLBACK}
        phase="parts"
        title={<>ชิ้นที่ 3: หมดรายชื่อ = โยน error</>}
        body={<>error ที่ได้คือของครัวสุดท้าย; ไม่ใส่รายชื่อเลย = error เดิมของครัวหลัก</>}
        visual={<FallbackLadder step="exhausted" highlight="exit" />}
      />
      <Explain
        id="82-025"
        section={FALLBACK}
        phase="parts"
        title={<>ส่งครัวสำรองเป็นชื่อ หรือเป็น object</>}
        body={<>ชื่อ <C>"provider:model"</C> ให้ LangChain สร้างให้ (ต้องมีแพ็กเกจและกุญแจของรายนั้น) หรือส่ง object อย่าง <C>llm</C> ของเรา</>}
        visual={<FallbackLadder step="ladder" highlight="queue" />}
      />
      <Compare
        id="82-026"
        section={FALLBACK}
        phase="parts"
        title={<>fallback กับ retry ต่างกันตรงไหน</>}
        left={<><B>retry</B> (Part 24, 52): งานเดิม ลองซ้ำที่เดิม</>}
        right={<><B>fallback</B>: ใบสั่งเดิม ส่งไปครัวถัดไป</>}
        takeaway={<>retry = ลองใหม่ · fallback = เปลี่ยนคน</>}
      />
      <Example
        id="82-027"
        section={FALLBACK}
        phase="example"
        title={<>ครัวสำรองในโค้ดจริง</>}
        body={<>ครัวหลักคือโมเดลที่ใช้ไม่ได้ ครัวสำรองคือ <C>llm</C> ของเรา และ try/catch กันเหนียว</>}
        snippet="fallback"
        lines={[[56, 56], [58, 58], [61, 61], [64, 64], [72, 72]]}
        notice={LESSON_RUN}
      />
      <Explain
        id="82-028"
        section={FALLBACK}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่พลาดง่าย</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="82-029"
        section={FALLBACK}
        phase="watchout"
        title={<>สำรองเป็นครัวที่พังตัวเดิม</>}
        symptom={<>ยังได้ 400 เหมือนเดิม</>}
        cause={<>fallback ไม่ซ่อมโมเดล แค่ลองตัวถัดไป</>}
        fix={<>ใส่ครัวที่ใช้ได้จริงและเรียงตามที่อยากให้ลอง</>}
        visual={<FallbackLadder step="exhausted" highlight="queue" danger />}
      />
      <Output
        id="82-030"
        section={FALLBACK}
        phase="watchout"
        title={<>ผลจริง: สองครั้งก็ 400 เดิม</>}
        body={<>ครัวหลัก 400 แล้วครัวสำรองตัวเดิมก็ 400 อีกครั้ง</>}
        notice={EXPERIMENT}
        snippet="error400again"
      />
      <Error
        id="82-031"
        section={FALLBACK}
        phase="watchout"
        title={<>ครัวสำรองไม่ใช่ครัวเดิม</>}
        symptom={<>คำตอบสั้นลง คนละสไตล์ และยังผิดได้</>}
        cause={<>คนละโมเดล ไม่ได้อ่านคุณภาพคำตอบ</>}
        fix={<>เลือกครัวสำรองที่รับได้ และคุมคุณภาพด้วย eval (Part 74)</>}
        visual={<FallbackLadder step="ladder" highlight="backup" danger />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="82-032"
        section="Closing"
        title={<>สองด่าน สองจังหวะ</>}
        left={<><B>toolErrorMiddleware</B>: รอบรัน tool ทุกใบ</>}
        right={<><B>modelFallbackMiddleware</B>: รอบเรียกโมเดล</>}
        takeaway={<>ทั้งคู่คือ middleware ใน <C>middleware: []</C> ต่างที่จับคนละจังหวะ</>}
      />
      <Summary
        id="82-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>error ของ tool ไม่ทำให้ run ตาย</>,
          <><C>onError</C> ต้องคืนข้อความ</>,
          <>ครัวสำรองตามรายชื่อ</>,
          <>ต่อไป Part 83: อัปเดต index แค่ที่เปลี่ยน</>,
        ]}
      />
      <Sources
        id="82-034"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware">LangChain: Middleware overview — hooks before and after each step (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#model-fallback">LangChain: Prebuilt middleware — Model fallback (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/toolErrorMiddleware">LangChain API: toolErrorMiddleware — onError must return content (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/ToolErrorMiddlewareConfig">LangChain API: ToolErrorMiddlewareConfig — onError, tools (reference.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/modelFallbackMiddleware">LangChain API: modelFallbackMiddleware — models tried in order (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
