import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { Gate, Retry, StepStack, Timeline } from '../visuals/part-24';
import { listings, meta, outputs, topics } from './part-24.data';

const RETRY = 'retry เกิดตรงไหน';
const TIMING = 'กี่ครั้ง และรอนานแค่ไหน';
const FILTER = 'error ไหนควรลองใหม่';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE = 'โค้ดทดลอง (ไม่อยู่ใน repo)';

export default function Part24() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="24-001"
        section="Opening"
        title={<>ให้ tool ที่ล้มเหลวลองใหม่เอง</>}
        body={<>จบ Part นี้ คุณใส่ retry ให้ tool ที่ล้มเหลวชั่วคราวได้ และรู้ว่าเมื่อไรไม่ควรลองใหม่</>}
      />
      <Explain
        id="24-002"
        section="Opening"
        title={<>วันนี้: ครัวเป็นคนเขียนใบเบิกใหม่เอง</>}
        body={<>tool โยน error → ได้ใบส่งของ (<C>ToolMessage</C>) ที่ <C>status: "error"</C> → ครัว (โมเดล) เขียนใบเบิกใหม่เอง</>}
        visual={<Retry step="today" />}
      />
      <Explain
        id="24-003"
        section="Opening"
        title={<>Part 23: middleware คือด่านที่แทรกในลูปของ agent</>}
        body={<>ด่านตัวนี้ตั้งตรงขั้นรัน tool: ล้มเหลวแล้วลองเรียกซ้ำให้เอง ก่อนส่งผลกลับให้ครัว</>}
        visual={<Retry step="middleware" />}
      />

      {/* ---------------- Topic 1: where the retry happens ---------------- */}
      <Topic id="24-004" section={RETRY} topic="retry" title={<>retry เกิดตรงไหน</>} body={<>ลองใหม่ที่ฝั่ง tool ไม่ใช่ที่ฝั่งครัว</>} visual={<Retry step="loop" />} />
      <Explain
        id="24-005"
        section={RETRY}
        phase="know"
        title={<>ใบเบิกใบเดิม วิ่งซ้ำที่เดิม</>}
        body={<><C>wrapToolCall</C> ห่อการเรียก tool หนึ่งครั้ง ล้มเหลวแล้วเรียกฟังก์ชันเดิมซ้ำด้วย arguments เดิม — ไม่มีใบเบิกใหม่จากครัว</>}
        visual={<Retry step="same-slip" />}
      />
      <Example
        id="24-006"
        section={RETRY}
        phase="know"
        title={<>โปรแกรมที่เล็กที่สุดที่ retry ทำงาน</>}
        body={<>ตั้ง middleware สำเร็จรูป <C>toolRetryMiddleware</C> ตัวเดียวแล้ว invoke ตามปกติ — <C>flaky_lookup</C> ล้มเหลว 2 ครั้งแรกตั้งใจ</>}
        snippet="lesson"
        lines={[[34, 38], [51, 52]]}
      />
      <Explain
        id="24-007"
        section={RETRY}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นที่ทำให้ retry ทำงาน</>}
        body={<>ช่องที่ใส่ middleware, hook ที่ครอบการเรียก tool, และเงื่อนไขว่าอะไรคือ "ล้มเหลว"</>}
        visual={<StepStack steps={['1 middleware: [...]', '2 wrapToolCall', '3 throw']} />}
      />
      <Explain
        id="24-008"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 1: middleware เป็น array ใน createAgent</>}
        body={<><C>middleware</C> รับ array ใส่ได้หลายตัว และทำงานตามลำดับที่เขียนไว้</>}
        visual={<Retry step="slot" />}
      />
      <Explain
        id="24-009"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 2: wrapToolCall ครอบการเรียก tool</>}
        body={<>hook นี้ห่อ "รอบการเรียก tool" หนึ่งครั้ง ด่านจึงลองซ้ำได้เองโดยไม่ต้องผ่านครัว</>}
        visual={<Retry step="hook" />}
      />
      <Explain
        id="24-010"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 3: ล้มเหลวคือ throw</>}
        body={<>tool ต้องโยน error ออกมา ค่าที่ <C>return</C> ถือว่าสำเร็จเสมอ แม้ข้างในจะเขียนว่า error</>}
        visual={<Retry step="swallow" />}
      />
      <Example
        id="24-011"
        section={RETRY}
        phase="example"
        title={<>ผลจริง: 3 ครั้งที่ tool แต่ 1 ใบส่งของ</>}
        body={<>tool รัน 3 ครั้ง แต่ <C>ToolMessage</C> ใบเดียว — ครัวถูกเรียก 2 ครั้งเท่าเดิม (เขียนใบเบิก, สรุปผล)</>}
        snippet="probeC"
        lines={[[39, 40], [43, 45]]}
        notice={PROBE}
      />
      <Explain
        id="24-012"
        section={RETRY}
        phase="watchout"
        title={<>ต่อไป: จุดที่ retry ไม่ทำงาน</>}
        body={<>เรื่องที่เจอบ่อยที่สุด อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="24-013"
        section={RETRY}
        phase="watchout"
        title={<>tool กลืน error แล้วคืน object: ไม่มี retry</>}
        symptom={<>ใส่ <C>maxRetries: 3</C> แต่ถูกเรียกครั้งเดียว</>}
        cause={<>ด่านเห็นแค่ error ที่ throw</>}
        fix={<>อย่า catch ใน tool — ปล่อยให้ throw</>}
        visual={<Retry step="swallow" />}
      />
      <Example
        id="24-014"
        section={RETRY}
        phase="watchout"
        title={<>ผลจริง: maxRetries 3 แต่ถูกเรียกครั้งเดียว</>}
        body={<>tool คืน <C>{'{ ok: false }'}</C> แทนการ throw — ด่านถือว่าสำเร็จ</>}
        snippet="probeB"
        lines={[[16, 17], [30, 30], [37, 38]]}
        notice={PROBE}
      />

      {/* ---------------- Topic 2: how many, and how long ---------------- */}
      <Topic id="24-015" section={TIMING} topic="timing" title={<>กี่ครั้ง และรอนานแค่ไหน</>} body={<>maxRetries นับครั้งที่ลองใหม่ เวลารอเพิ่มทีละเท่า</>} visual={<Timeline step="count" />} />
      <Explain
        id="24-016"
        section={TIMING}
        phase="know"
        title={<>maxRetries นับครั้งที่ลองใหม่ ไม่นับครั้งแรก</>}
        body={<><C>maxRetries: 2</C> = ครั้งแรก + ลองใหม่ 2 = 3 ครั้ง; ค่าเริ่มต้น 2 · ใส่ 0 = ไม่ลองเลย</>}
        visual={<Timeline step="count" />}
      />
      <Example
        id="24-017"
        section={TIMING}
        phase="know"
        title={<>ผลจริง: หมดสิทธิ์แล้วได้อะไร</>}
        body={<>ได้ <C>ToolMessage</C> ที่ status error — บอกชื่อ tool กับจำนวนครั้ง (<C>maxRetries: 2</C> → 3) ครัวจึงรู้ว่าล้มเหลว</>}
        snippet="probeC1End"
        lines={[[42, 42], [46, 47]]}
        notice={PROBE}
      />
      <Explain
        id="24-018"
        section={TIMING}
        phase="parts"
        title={<>ต่อไป: 4 ปุ่มของเวลา</>}
        body={<>รอกี่ ms ก่อนครั้งแรก เพิ่มทีละเท่าแค่ไหน เพดานเท่าไร และสุ่มบวกลบไหม</>}
        visual={<StepStack steps={['1 initialDelayMs', '2 backoffFactor', '3 maxDelayMs', '4 jitter']} />}
      />
      <Explain
        id="24-019"
        section={TIMING}
        phase="parts"
        title={<>initialDelayMs: รอกี่ ms ก่อนลองใหม่ครั้งแรก</>}
        body={<>ค่าเริ่มต้น 1000 ms — lesson ตั้ง 50 ms เพื่อให้เห็นผลเร็ว</>}
        visual={<Timeline step="first" />}
      />
      <Explain
        id="24-020"
        section={TIMING}
        phase="parts"
        title={<>backoffFactor: เวลารอเพิ่มทีละเท่า</>}
        body={<><C>delay = initialDelayMs × backoffFactor^ครั้งที่ลอง</C> (ครั้งแรกนับเป็น 0) 50 → 100 → 200 ms (exponential backoff)</>}
        visual={<Timeline step="backoff" />}
      />
      <Explain
        id="24-021"
        section={TIMING}
        phase="parts"
        title={<>maxDelayMs: เพดานกันรอจนเกิน</>}
        body={<>ค่าเริ่มต้น 60000 ms เวลารอโตเท่าไรก็ไม่เกินเพดานนี้</>}
        visual={<Timeline step="cap" />}
      />
      <Explain
        id="24-022"
        section={TIMING}
        phase="parts"
        title={<>jitter: สุ่ม ±25% กันวิ่งชนกัน</>}
        body={<>ค่าเริ่มต้น true — กัน client หลายตัวที่ลองใหม่พร้อมกันยิงชนกัน (thundering herd); lesson ปิดไว้ให้ตัวเลขนิ่ง</>}
        visual={<Timeline step="jitter" />}
      />
      <Code
        id="24-023"
        section={TIMING}
        phase="example"
        title={<>ค่าที่ lesson 27 ใช้</>}
        body={<><C>maxRetries: 3</C>, <C>initialDelayMs: 50</C>, <C>jitter: false</C> → รอ 50 ms (50×2⁰) แล้ว 100 ms (50×2¹) และสำเร็จครั้งที่ 3</>}
        snippet="lesson"
        lines={[[34, 38]]}
      />
      <Error
        id="24-024"
        section={TIMING}
        phase="watchout"
        title={<>maxRetries นับต่อใบเบิก</>}
        symptom={<>ตั้ง 2 แต่ถูกเรียก 9 ครั้ง</>}
        cause={<>ครัวเขียนใบเบิกใหม่เองหลังได้ error</>}
        fix={<>บอกใน system prompt ให้รายงานผู้ใช้ถ้าล้มเหลว</>}
        visual={<Timeline step="again" />}
      />
      <Example
        id="24-025"
        section={TIMING}
        phase="watchout"
        title={<>ผลจริง: 9 ครั้งจาก maxRetries 2</>}
        body={<>3 ครั้งต่อใบเบิก × 3 ใบที่ครัวเขียน = 9 ครั้ง</>}
        snippet="probeC2"
        lines={[[56, 58], [61, 62]]}
        notice={PROBE}
      />

      {/* ---------------- Topic 3: which errors to retry ---------------- */}
      <Topic id="24-026" section={FILTER} topic="filter" title={<>error ไหนควรลองใหม่</>} body={<>แล้วถ้าลองจนหมด จะเกิดอะไรขึ้น</>} visual={<Gate step="whole" />} />
      <Explain
        id="24-027"
        section={FILTER}
        phase="know"
        title={<>retryOn: ประตูคัด error</>}
        body={<><C>maxRetries</C> คุมจำนวนครั้ง — <C>retryOn</C> คุมว่า error ไหนควรลอง; ค่าเริ่มต้น: ลองทุก error ที่ผู้ให้บริการไม่ได้ทำเครื่องหมายว่าถาวร</>}
        visual={<Gate step="gate" />}
      />
      <Example
        id="24-028"
        section={FILTER}
        phase="know"
        title={<>กรองให้เหลือแต่ error ที่ลองแล้วมีโอกาสผ่าน</>}
        body={<><C>retryOn</C> รับฟังก์ชันหรือ array ของ constructor; กรองแล้ว AuthError ล้มเลิกทันที</>}
        snippet="probeD2"
        lines={[[57, 62], [66, 66]]}
        notice={PROBE}
      />
      <Explain
        id="24-029"
        section={FILTER}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการคัด error</>}
        body={<>ประตูคัด, จำกัดเฉพาะบาง tool, และทางออกเมื่อหมดสิทธิ์</>}
        visual={<StepStack steps={['1 retryOn', '2 tools', '3 onFailure']} />}
      />
      <Explain
        id="24-030"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 1: retryOn รับฟังก์ชันหรือ array</>}
        body={<>ฟังก์ชันได้ error คืน true/false; array ของ constructor เทียบด้วย <C>instanceof</C></>}
        visual={<Gate step="fn" />}
      />
      <Explain
        id="24-031"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 2: tools จำกัดเฉพาะบาง tool</>}
        body={<>ใส่ชื่อ tool หรือตัว tool; ไม่ใส่ = ทุก tool ใน agent</>}
        visual={<Gate step="tools" />}
      />
      <Explain
        id="24-032"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 3: onFailure ตอนหมดสิทธิ์</>}
        body={<><C>continue</C> (ค่าเริ่มต้น) คืน <C>ToolMessage</C>, <C>error</C> โยนออกมา, หรือฟังก์ชันคืนข้อความเอง</>}
        visual={<Gate step="after" />}
      />
      <Example
        id="24-033"
        section={FILTER}
        phase="example"
        title={<>onFailure: "error" ทำให้โปรแกรมพังทันที</>}
        body={<>ไม่มี <C>ToolMessage</C> กลับไปที่ครัว — error โยนออกมาที่ <C>invoke</C></>}
        snippet="probeD3"
        lines={[[76, 78], [83, 85]]}
        notice={PROBE}
      />
      <Error
        id="24-034"
        section={FILTER}
        phase="watchout"
        title={<>error ถาวรก็ถูกลอง: เสียเวลาฟรี</>}
        symptom={<>AuthError ถูกเรียก 3 ครั้ง</>}
        cause={<>AuthError ที่เราสร้างเองไม่ถูกทำเครื่องหมาย — retryOn จึงลองให้</>}
        fix={<>กรองด้วย retryOn</>}
        visual={<Gate step="wrong" />}
      />
      <Example
        id="24-035"
        section={FILTER}
        phase="watchout"
        title={<>ผลจริง: ไม่กรอง = 3 ครั้ง</>}
        body={<>tool ตัวเดียวกัน กรองแล้วเหลือ 1 ครั้ง (สไลด์ 24-028) ไม่กรอง 3 ครั้ง</>}
        snippet="probeD1"
        lines={[[38, 38], [43, 43], [46, 46]]}
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="24-036"
        section="Closing"
        title={<>retry ในโค้ด หรือปล่อยให้ครัวลองเอง</>}
        left={<><B>โค้ด</B>: ลองซ้ำ หยุดที่ <C>maxRetries</C> ไม่เพิ่ม model call</>}
        right={<><B>ครัว</B>: ไม่มีเพดานตายตัว args เปลี่ยนได้</>}
        takeaway={<>ล้มเหลวชั่วคราว → ใช้ middleware</>}
        visual={<Retry step="compare" />}
      />
      <Summary
        id="24-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>toolRetryMiddleware</C> ใน <C>middleware</C></>,
          <>อ่าน <C>maxRetries</C> กับเวลารอออก</>,
          <>กรอง error ด้วย <C>retryOn</C></>,
          <>เลือก <C>onFailure</C> เมื่อหมดสิทธิ์</>,
        ]}
      />
      <Summary
        id="24-038"
        section="Closing"
        title={<>ต่อจากนี้</>}
        items={[
          <>retry ทำให้ agent "ลองอีก" ได้</>,
          <>Part 25: <C>modelCallLimitMiddleware</C> ทำให้ agent "พอแล้ว" เมื่อวนเกิน</>,
        ]}
      />
      <Sources
        id="24-039"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/overview">LangChain docs: Middleware overview — hooks and createAgent (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/built-in#tool-retry">LangChain docs: Prebuilt middleware — Tool retry (maxRetries, backoff, onFailure) (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom#hook-types">LangChain docs: Custom middleware — wrapToolCall (docs.langchain.com)</A>,
          <A href="https://reference.langchain.com/javascript/langchain/index/toolRetryMiddleware">LangChain JS API reference: toolRetryMiddleware (reference.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
