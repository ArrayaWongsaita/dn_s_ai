import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Sources, Summary, Topic } from '../components';
import { Gate, Retry, Signal, Slips, Tries } from '../visuals/part-24';
import { listings, meta, outputs, topics } from './part-24.data';

const RETRY = 'retry เกิดตรงไหน';
const TIMING = 'กี่ครั้ง และรอนานแค่ไหน';
const FILTER = 'error ไหนควรลองใหม่';
const PROBE = 'โค้ดทดลอง (ไม่อยู่ใน repo) · ผลจริง';

export default function Part24() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="24-001"
        section="Opening"
        title={<>ให้ tool ที่ล้มเหลวลองใหม่เอง</>}
        body={<>จบ Part นี้ คุณให้ด่านลองเรียก tool ที่ล้มเหลวชั่วคราวซ้ำได้ และตั้งได้ว่าลองกี่ครั้ง รอนานแค่ไหน</>}
      />
      <Explain
        id="24-002"
        section="Opening"
        title={<>tool ที่เรียก API ข้างนอกล้มเหลวชั่วคราวได้</>}
        body={<>เน็ตสะดุดหรือปลายทางตอบช้า tool ก็โยน error ออกมา พลาดครั้งเดียว งานทั้งงานก็หยุด</>}
        visual={<Retry step="today" />}
      />
      <Compare
        id="24-003"
        section="Opening"
        title={<>ทางเดิม กับทางของ Part นี้</>}
        left={<><B>วันนี้</B>: ครัวได้ error แล้วเขียนใบเบิกใหม่เอง</>}
        right={<><B>Part นี้</B>: ด่านลองใบเดิม ครัวได้ใบเดียว</>}
        takeaway={<>ล้มเหลวชั่วคราว → ให้ด่านลอง</>}
      />

      {/* ---------------- Topic 1: where the retry happens ---------------- */}
      <Topic id="24-004" section={RETRY} topic="retry" title={<>{RETRY}</>} body={<>ลองใหม่ที่ฝั่ง tool ไม่ใช่ที่ฝั่งครัว</>} visual={<Retry step="band" />} />
      <Explain
        id="24-005"
        section={RETRY}
        phase="know"
        title={<>ด่านห่อการเรียก tool หนึ่งครั้ง</>}
        body={<>ล้มเหลวแล้วด่านเรียกฟังก์ชันเดิมซ้ำด้วย arguments เดิม ครัวไม่เห็นสองครั้งที่พัง</>}
        visual={<Retry step="same" />}
      />
      <Example
        id="24-006"
        section={RETRY}
        phase="know"
        title={<>โปรแกรมที่เล็กที่สุดที่ retry ทำงาน</>}
        body={<>ตั้ง 3 ค่าใน <C>toolRetryMiddleware</C> ใส่ใน <C>middleware</C> แล้ว invoke ตามปกติ — <C>flaky_lookup</C> ล้มเหลว 2 ครั้งแรกตั้งใจ</>}
        snippet="lesson"
        lines={[[34, 38], [51, 52]]}
      />
      <Code
        id="24-007"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 1: middleware รับ array ของด่าน</>}
        body={<>Part 23 ใช้ช่องนี้แล้ว วันนี้ใส่ <C>toolRetryMiddleware</C> เข้าไป หลายด่านเรียงตามลำดับที่เขียน</>}
        snippet="lesson"
        lines={[[40, 45]]}
        highlight={[[44, 44]]}
      />
      <Explain
        id="24-008"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 2: wrapToolCall คือ hook ที่ห่อการเรียก</>}
        body={<>ด่านยืนตรงจุดที่โค้ดรัน tool จึงเรียกซ้ำได้เอง ก่อนผลจะกลับถึงครัว</>}
        visual={<Retry step="hook" />}
      />
      <Explain
        id="24-009"
        section={RETRY}
        phase="parts"
        title={<>ชิ้นที่ 3: ล้มเหลวคือ throw เท่านั้น</>}
        body={<>ค่าที่ tool <C>return</C> ออกมาถือว่าสำเร็จเสมอ อยากให้ด่านลองใหม่ tool ต้องโยน error ออกมา</>}
        visual={<Signal step="throw" />}
      />
      <Example
        id="24-010"
        section={RETRY}
        phase="example"
        title={<>tool ถูกเรียก 3 ครั้ง แต่ครัวได้ใบเดียว</>}
        body={<>3 ครั้งที่ tool ถูกเรียก แต่ <C>ToolMessage</C> 1 ใบ, ai 2 ใบ — ครัวไม่รู้ว่าสองครั้งแรกพัง</>}
        snippet="probeC"
        lines={[[29, 29], [43, 45]]}
        notice={PROBE}
      />
      <Error
        id="24-011"
        section={RETRY}
        phase="watchout"
        title={<>tool กลืน error: retry ไม่ทำงาน</>}
        symptom={<>ใส่ <C>maxRetries: 3</C> แต่ถูกเรียกครั้งเดียว</>}
        cause={<>ด่านเห็นแค่ error ที่ throw</>}
        fix={<>อย่า catch ใน tool — ปล่อยให้ throw</>}
        visual={<Signal step="return" />}
      />
      <Example
        id="24-012"
        section={RETRY}
        phase="watchout"
        title={<>ของจริง: ตั้ง 3 แต่ถูกเรียกครั้งเดียว</>}
        body={<>tool คืน <C>{'{ ok: false }'}</C> แทนการ throw ด่านจึงถือว่าสำเร็จ ไม่มีการลองใหม่</>}
        snippet="probeB"
        lines={[[16, 17], [30, 30], [37, 38]]}
        highlight={[[17, 17]]}
        notice={PROBE}
      />

      {/* ---------------- Topic 2: how many, and how long ---------------- */}
      <Topic id="24-013" section={TIMING} topic="timing" title={<>{TIMING}</>} body={<>maxRetries นับครั้งที่ลองใหม่ เวลารอเพิ่มขึ้นทีละเท่า</>} visual={<Tries step="whole" />} />
      <Explain
        id="24-014"
        section={TIMING}
        phase="know"
        title={<>maxRetries นับครั้งที่ลองใหม่ ไม่นับครั้งแรก</>}
        body={<><C>maxRetries: 2</C> = ครั้งแรก 1 + ลองใหม่ 2 = 3 ครั้ง; ค่าเริ่มต้น 2, ใส่ 0 = ไม่ลองเลย</>}
        visual={<Tries step="count" />}
      />
      <Example
        id="24-015"
        section={TIMING}
        phase="know"
        title={<>หมดสิทธิ์แล้วครัวได้อะไร</>}
        body={<>ได้ <C>ToolMessage</C> ที่ status error พร้อมชื่อ tool และจำนวนครั้ง ครัวจึงรู้ว่าล้มเหลว</>}
        snippet="probeC1End"
        lines={[[42, 42], [46, 47]]}
        notice={PROBE}
      />
      <Explain
        id="24-016"
        section={TIMING}
        phase="parts"
        title={<>initialDelayMs: รอกี่ ms ก่อนลองใหม่ครั้งแรก</>}
        body={<>ค่าเริ่มต้น 1000 ms — lesson ตั้ง 50 ms เพื่อให้เห็นผลเร็ว</>}
        visual={<Tries step="first" />}
      />
      <Explain
        id="24-017"
        section={TIMING}
        phase="parts"
        title={<>backoffFactor: รอเพิ่มขึ้นทีละเท่า</>}
        body={<><C>delay = initialDelayMs × backoffFactor^n</C> (n เริ่มที่ 0): 50 → 100 → 200 ms — exponential backoff</>}
        visual={<Tries step="backoff" />}
      />
      <Explain
        id="24-018"
        section={TIMING}
        phase="parts"
        title={<>maxDelayMs: เพดานกันรอจนเกิน</>}
        body={<>ค่าเริ่มต้น 60000 ms เวลารอโตเท่าไรก็ไม่เกินเพดานนี้</>}
        visual={<Tries step="cap" />}
      />
      <Explain
        id="24-019"
        section={TIMING}
        phase="parts"
        title={<>jitter: สุ่ม ±25% กันยิงชนกัน</>}
        body={<>ค่าเริ่มต้น true — กัน client หลายตัวที่ลองใหม่พร้อมกัน (thundering herd); lesson ปิดไว้ให้ตัวเลขนิ่ง</>}
        visual={<Tries step="jitter" />}
      />
      <Code
        id="24-020"
        section={TIMING}
        phase="example"
        title={<>ค่าที่ lesson 27 ใช้</>}
        body={<><C>maxRetries: 3</C>, <C>initialDelayMs: 50</C>, <C>jitter: false</C> → รอ 50 ms แล้ว 100 ms และสำเร็จครั้งที่ 3</>}
        snippet="lesson"
        lines={[[34, 38]]}
      />
      <Error
        id="24-021"
        section={TIMING}
        phase="watchout"
        title={<>maxRetries นับต่อใบเบิก</>}
        symptom={<>ตั้ง 2 แต่ถูกเรียก 9 ครั้ง</>}
        cause={<>ครัวขอ tool ใหม่เองหลังได้ error จึงนับใหม่ทุกใบ</>}
        fix={<>สั่งใน system prompt ว่าถ้าล้มเหลวให้รายงานผู้ใช้</>}
        visual={<Slips />}
      />
      <Example
        id="24-022"
        section={TIMING}
        phase="watchout"
        title={<>ของจริง: 9 ครั้งจาก maxRetries 2</>}
        body={<>3 ครั้งต่อใบเบิก × 3 ใบที่ครัวเขียนเอง = 9 ครั้ง</>}
        snippet="probeC2"
        lines={[[56, 58], [61, 62]]}
        highlight={[[57, 57]]}
        notice={PROBE}
      />

      {/* ---------------- Topic 3: which errors to retry ---------------- */}
      <Topic id="24-023" section={FILTER} topic="filter" title={<>{FILTER}</>} body={<>ไม่ใช่ทุก error ที่ลองใหม่แล้วจะผ่าน</>} visual={<Gate step="whole" />} />
      <Explain
        id="24-024"
        section={FILTER}
        phase="know"
        title={<>ไม่ใช่ทุก error ที่ลองใหม่แล้วจะผ่าน</>}
        body={<>เน็ตสะดุดลองใหม่ได้ แต่ API key ผิดลองกี่ครั้งก็ผิด — <C>retryOn</C> คือประตูที่คัดให้</>}
        visual={<Gate step="gate" />}
      />
      <Example
        id="24-025"
        section={FILTER}
        phase="know"
        title={<>กรองให้เหลือแต่ error ที่มีโอกาสผ่าน</>}
        body={<><C>retryOn</C> รับฟังก์ชันหรือ array ของ constructor — กรองแล้ว <C>AuthError</C> ล้มเลิกทันที</>}
        snippet="probeD2"
        lines={[[57, 62], [66, 66]]}
        highlight={[[61, 61]]}
        notice={PROBE}
      />
      <Explain
        id="24-026"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 1: retryOn รับฟังก์ชันหรือ array</>}
        body={<>ฟังก์ชันได้ error แล้วคืน true/false; array ของ constructor เทียบด้วย <C>instanceof</C></>}
        visual={<Gate step="fn" />}
      />
      <Explain
        id="24-027"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 2: tools จำกัดแค่บาง tool</>}
        body={<>ใส่ชื่อ tool หรือตัว tool; ไม่ใส่ = ทุก tool ใน agent</>}
        visual={<Gate step="tools" />}
      />
      <Explain
        id="24-028"
        section={FILTER}
        phase="parts"
        title={<>ชิ้นที่ 3: onFailure เมื่อหมดสิทธิ์</>}
        body={<><C>continue</C> (ค่าเริ่มต้น) คืน <C>ToolMessage</C>, <C>error</C> โยนออกมา, หรือฟังก์ชันคืนข้อความเอง</>}
        visual={<Gate step="after" />}
      />
      <Example
        id="24-029"
        section={FILTER}
        phase="example"
        title={<>onFailure: &quot;error&quot; ทำให้ invoke พังทันที</>}
        body={<>ไม่มี <C>ToolMessage</C> กลับถึงครัว error โยนออกมาที่ <C>invoke</C> ต้อง try/catch เอง</>}
        snippet="probeD3"
        lines={[[76, 78], [84, 85]]}
        highlight={[[77, 77]]}
        notice={PROBE}
      />
      <Error
        id="24-030"
        section={FILTER}
        phase="watchout"
        title={<>error ถาวรก็ถูกลอง: เสียเวลาฟรี</>}
        symptom={<>AuthError ถูกเรียก 3 ครั้ง</>}
        cause={<>error ที่เราสร้างเองไม่ถูกทำเครื่องหมายว่าถาวร <C>retryOn</C> ค่าเริ่มต้นจึงลองให้</>}
        fix={<>กรองด้วย <C>retryOn</C></>}
        visual={<Gate step="wrong" />}
      />
      <Example
        id="24-031"
        section={FILTER}
        phase="watchout"
        title={<>ของจริง: ไม่กรอง = 3 ครั้ง</>}
        body={<>tool ตัวเดียวกับสไลด์ที่แล้ว ไม่กรองถูกเรียก 3 ครั้ง กรองแล้ว 1 ครั้ง</>}
        snippet="probeD1"
        lines={[[43, 43], [46, 46]]}
        notice={PROBE}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="24-032"
        section="Closing"
        title={<>retry ที่โค้ด หรือที่ครัว</>}
        left={<><B>โค้ด</B>: หยุดที่ <C>maxRetries</C> ไม่เพิ่มเที่ยวครัว</>}
        right={<><B>ครัว</B>: ไม่มีเพดาน แต่จ่ายเที่ยวครัวเพิ่ม</>}
        takeaway={<>ล้มเหลวชั่วคราว → ให้ด่านลองเอง</>}
      />
      <Summary
        id="24-033"
        section="Closing"
        title={<>คุณทำได้แล้ว</>}
        items={[
          <>ใส่ <C>toolRetryMiddleware</C> ใน <C>middleware</C></>,
          <>อ่าน <C>maxRetries</C> กับเวลารอ</>,
          <>กรอง error ด้วย <C>retryOn</C></>,
          <><C>onFailure</C> ตอนหมดสิทธิ์</>,
          <>ต่อไป Part 25: จำกัดเที่ยวครัว</>,
        ]}
      />
      <Sources
        id="24-034"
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
