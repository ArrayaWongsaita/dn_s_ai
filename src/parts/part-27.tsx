import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Nested, Output, Sources, Summary, Topic } from '../components';
import { GateDesk, HookBoard } from '../visuals/part-27';
import { listings, meta, outputs, topics } from './part-27.data';

const GATE = 'createMiddleware: ด่านที่เราเขียนเอง';
const WRAP = 'wrapModelCall: ห่อการเรียกโมเดล';
const POINT = 'hook แบบจุด: 4 จังหวะ';
const ORDER = 'หลายด่านซ้อนกัน';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const PROBE = <>โค้ดทดลอง (ไม่อยู่ใน repo)</>;
const VERSION = <>langchain 1.6.9 · เวอร์ชันอื่นอาจเขียนต่าง</>;

export default function Part27() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="27-001"
        section="Opening"
        title={<>เขียน middleware ของเราเอง</>}
        body={<>จบ Part นี้ คุณเขียนด่านของตัวเองได้ 1 ตัว เลือกได้ว่าแทรกจังหวะไหน และเห็นทั้งใบสั่งที่ส่งเข้ากับคำตอบที่ออกมา</>}
      />
      <Explain
        id="27-002"
        section="Opening"
        title={<>จนถึงตอนนี้ ด่านในลูปเป็นของคนอื่นเขียน</>}
        body={<>Part 23–26 มีด่านสำเร็จรูปให้เลือก: ย่อประวัติ ลองใหม่ จำกัดจำนวน ขออนุมัติ ด่านที่ไม่มีในกล่องคือด่านที่ต้องเขียนเอง</>}
        visual={<GateDesk step="given" />}
      />

      {/* ---------------- Topic 1: createMiddleware ---------------- */}
      <Topic id="27-003" section={GATE} topic="gate" title={<>createMiddleware: ด่านที่เราเขียนเอง</>} body={<>โค้ดข้างในด่านเป็นของเรา</>} visual={<GateDesk step="gate" />} />
      <Explain
        id="27-004"
        section={GATE}
        phase="know"
        title={<>ไล่สลิปใบหนึ่งผ่านด่านของเรา</>}
        body={<>สลิปวิ่งจากโต๊ะเข้าด่าน ด่านจดหนึ่งบรรทัดในสมุดแล้วเปิดให้เข้าครัว งานของด่านจบแค่นั้น</>}
        visual={<GateDesk step="gate" highlight="slip" />}
      />
      <Code
        id="27-005"
        section={GATE}
        phase="know"
        title={<>ด่านที่สั้นที่สุด</>}
        body={<>ตั้งชื่อด่าน แล้วเขียน hook เดียว — hook คือช่องที่โค้ดเราจะถูกเรียก: จดจำนวนใบแล้วส่งต่อ</>}
        snippet="lesson"
        lines={[[17, 25]]}
      />
      <Explain
        id="27-006"
        section={GATE}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ createMiddleware</>}
        body={<>ชื่อของด่าน, จังหวะที่จะแทรก, แล้วก็ที่เสียบมันเข้า agent — 3 สไลด์</>}
        visual={<Flow steps={['name', 'hook', 'middleware array']} />}
      />
      <Explain
        id="27-007"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 1: name คือชื่อด่าน</>}
        body={<>ตั้งให้อ่านออกว่าด่านไหนพัง เพราะชื่อนี้ไปอยู่ในข้อความ error ของระบบ</>}
        visual={<GateDesk step="gate" highlight="name" />}
      />
      <Explain
        id="27-008"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 2: hook คือจังหวะที่จะแทรก</>}
        body={<>hook คือฟังก์ชันของเรา มี 6 ช่อง: ห่อ 2 (หัวข้อถัดไป) จุด 4 (หัวข้อที่ 3)</>}
        visual={<HookBoard />}
      />
      <Code
        id="27-009"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 3: เสียบในช่อง middleware</>}
        body={<>ใส่ใน array เหมือน middleware ของแพ็กเกจ <C>createAgent</C> เป็นคนเรียกด่านให้เอง</>}
        snippet="lesson"
        lines={[[27, 32]]}
      />
      <Example
        id="27-010"
        section={GATE}
        phase="example"
        title={<>รันจริง: มีบรรทัดจากด่านเพิ่มมา 1</>}
        body={<>โปรแกรมเดิมไม่เปลี่ยน แต่มีสมุดของด่านโผล่มาก่อนคำตอบ</>}
        snippet="lesson"
        lines={[[17, 25]]}
      />
      <Explain
        id="27-011"
        section={GATE}
        phase="watchout"
        title={<>ต่อไป: พลาดได้ตั้งแต่ยังไม่ทันทำงาน</>}
        body={<>1 เรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="27-012"
        section={GATE}
        phase="watchout"
        title={<>สร้างด่านแล้วลืมเสียบ</>}
        symptom={<>hook ไม่ถูกเรียกเลย และไม่มี error ให้ตาม</>}
        cause={<>สร้างก้อนเสร็จแล้ว แต่ยังไม่ผูกกับ agent</>}
        fix={<>ใส่ใน <C>middleware</C> ตอน <C>createAgent</C></>}
        blocks={[outputs.probeD]}
        visual={<GateDesk step="gate" fault="unplugged" />}
      />

      {/* ---------------- Topic 2: wrapModelCall ---------------- */}
      <Topic id="27-013" section={WRAP} topic="wrap" title={<>wrapModelCall: ห่อการเรียกโมเดล</>} body={<>ได้ใบสั่งก่อนใคร ได้คำตอบก่อนใคร</>} visual={<GateDesk step="wrap" />} />
      <Explain
        id="27-014"
        section={WRAP}
        phase="know"
        title={<>ด่านที่ยืนขวางทางเข้าโมเดล</>}
        body={<>ทุกครั้งที่ agent จะเรียกโมเดล ด่านได้ใบสั่ง (<C>request</C>) เป็นคนเปิดประตู (<C>handler</C>) แล้วได้ AIMessage กลับมา</>}
        visual={<GateDesk step="wrap" highlight="reply" />}
      />
      <Explain
        id="27-015"
        section={WRAP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของการห่อ</>}
        body={<>ใบสั่งที่ได้, ประตูที่ต้องเปิด, และการแก้ใบสั่งก่อนส่ง</>}
        visual={<Flow steps={['ใบสั่ง', 'เปิดประตู', 'ใบสั่งใหม่']} />}
      />
      <Explain
        id="27-016"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 1: request คือใบสั่งที่ยังไม่เข้า</>}
        body={<>มี <C>messages</C>, <C>systemMessage</C>, <C>model</C>, <C>tools</C> และ <C>state</C> — กองเดียวกับที่โต๊ะมีตอนนั้น</>}
        visual={<GateDesk step="wrap" highlight="request" />}
      />
      <Explain
        id="27-017"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 2: handler คือประตูที่ต้องเปิด</>}
        body={<><C>handler(request)</C> คือการเรียกโมเดลจริง และคืน AIMessage ที่ครัวตอบ ถ้าไม่เรียก ก็ไม่มีใครตอบ</>}
        visual={<GateDesk step="wrap" highlight="handler" />}
      />
      <Example
        id="27-018"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 3: แก้ใบสั่งก่อนส่ง</>}
        body={<>ส่งก้อนใหม่เข้า handler: spread <C>request</C> แล้วเขียน <C>systemMessage</C> ใหม่ ครัวทำตามใบสั่งที่แก้แล้ว</>}
        notice={PROBE}
        snippet="probeF"
        lines={[[13, 19]]}
      />
      <Example
        id="27-019"
        section={WRAP}
        phase="parts"
        title={<>wrapToolCall: ด่านเดียวกัน แต่ห่อ tool</>}
        body={<>โค้ดทดลอง (ไม่อยู่ใน repo) · middleware ของ Part 24 ใช้ hook นี้อยู่แล้ว — รูปแบบเดียวกับ <C>wrapModelCall</C></>}
        snippet="probeI"
        lines={[[13, 19]]}
      />
      <Example
        id="27-020"
        section={WRAP}
        phase="example"
        title={<>ผลจริง: wrapModelCall ถูกเรียก 2 รอบ</>}
        body={<>โค้ดทดลอง (ไม่อยู่ใน repo) · รอบแรกส่ง 1 ใบ โมเดลขอ tool รอบสองส่ง 3 ใบ</>}
        snippet="probeE"
        lines={[[15, 20]]}
      />
      <Explain
        id="27-021"
        section={WRAP}
        phase="watchout"
        title={<>ต่อไป: 2 ทางที่ด่านทำให้ agent พัง</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="27-022"
        section={WRAP}
        phase="watchout"
        title={<>ลืม return: ด่านกลืนคำตอบ</>}
        symptom={<>MiddlewareError บอกว่าด่านคืน undefined</>}
        cause={<>ด่านไม่ได้คืน AIMessage ที่ handler ให้มา</>}
        fix={<><C>return handler(request)</C></>}
        visual={<GateDesk step="wrap" fault="noreturn" />}
      />
      <Output
        id="27-023"
        section={WRAP}
        phase="watchout"
        title={<>ข้อความ error ของจริง</>}
        body={<>ไม่ใช่ error ของโมเดล แต่เป็นของไลบรารี ที่บอกว่าด่านเราคืนผิดรูป</>}
        notice={VERSION}
        snippet="probeA"
      />
      <Error
        id="27-024"
        section={WRAP}
        phase="watchout"
        title={<>เรียก handler เปล่า ๆ</>}
        symptom={<><C>reading &apos;tools&apos;</C> ทั้งที่โค้ดเราไม่พูดถึง tools</>}
        cause={<>handler ต้องได้ request กลับไป ไม่ใช่เรียกเปล่า</>}
        fix={<><C>return handler(request)</C></>}
        visual={<GateDesk step="wrap" fault="no-request" />}
      />
      <Output
        id="27-025"
        section={WRAP}
        phase="watchout"
        title={<>ของจริง: error ที่ชี้ไปที่ tools</>}
        body={<>error ชี้ที่ request ที่ไม่เคยถูกส่งเข้าไป — ไม่ใช่ที่ handler ที่เราเรียก</>}
        notice={VERSION}
        snippet="probeB"
      />

      {/* ---------------- Topic 3: point hooks ---------------- */}
      <Topic id="27-026" section={POINT} topic="point" title={<>hook แบบจุด: 4 จังหวะ</>} body={<>ไม่ต้องเปิดประตู แค่ไปยืนตรงจุดนั้น</>} visual={<GateDesk step="point" />} />
      <Explain
        id="27-027"
        section={POINT}
        phase="know"
        title={<>ไม่ได้ห่ออะไร จึงไม่ต้องมี handler</>}
        body={<>hook แบบจุดถูกเรียกที่จังหวะนั้น ได้ state มาตรวจ แล้วจบ ไม่ต้องคืนคำตอบให้ใคร</>}
        visual={<GateDesk step="point" highlight="points" />}
      />
      <Explain
        id="27-028"
        section={POINT}
        phase="parts"
        title={<>ต่อไป: 3 เรื่องของ hook แบบจุด</>}
        body={<>4 จังหวะมีอะไรบ้าง, ตัวไหนครั้งเดียว ตัวไหนทุกครั้ง, และมันได้อะไรมาดู</>}
        visual={<Flow steps={['4 จังหวะ', 'กี่ครั้ง', 'state']} />}
      />
      <Explain
        id="27-029"
        section={POINT}
        phase="parts"
        title={<>beforeAgent กับ afterAgent: ครั้งเดียวต่องาน</>}
        body={<>ทำงานครั้งเดียวตอนเริ่มและตอนจบของ invoke นั้น ไม่ว่าจะเรียกโมเดลกี่รอบ</>}
        visual={<GateDesk step="point" highlight="ends" />}
      />
      <Explain
        id="27-030"
        section={POINT}
        phase="parts"
        title={<>beforeModel กับ afterModel: ทุกครั้งที่เรียก</>}
        body={<>งานที่มี tool 1 รอบ = 2 ครั้ง และ afterModel ได้เห็นข้อความที่โมเดลเพิ่งตอบ</>}
        visual={<GateDesk step="point" highlight="model-marks" />}
      />
      <Explain
        id="27-031"
        section={POINT}
        phase="parts"
        title={<>hook แบบจุดได้ state ไม่ใช่ request</>}
        body={<>state คือกองข้อความในลิ้นชักของเทิร์นนั้น ไม่ใช่ request ที่คัดลอกไปส่ง และไม่มี handler ให้เรียก</>}
        visual={<GateDesk step="point" highlight="state" />}
      />
      <Code
        id="27-032"
        section={POINT}
        phase="example"
        title={<>4 hook ในไฟล์เดียว</>}
        body={<>middleware ตัวเดียวมี hook สี่ตัว แต่ละตัวจดว่าตัวเองทำงาน</>}
        notice={PROBE}
        snippet="probeG"
        lines={[[12, 20]]}
      />
      <Output
        id="27-033"
        section={POINT}
        phase="example"
        title={<>ผลจริง: 1 ครั้ง / 2 ครั้ง / 2 ครั้ง / 1 ครั้ง</>}
        body={<>beforeAgent 1 · beforeModel 2 · afterModel 2 · afterAgent 1 — ตัวนับ 1 ใบ → 3 ใบ คือลูปวน 2 รอบ</>}
        snippet="probeG"
      />
      <Error
        id="27-034"
        section={POINT}
        phase="watchout"
        title={<>hook แบบจุดเขียนแบบ hook แบบห่อ</>}
        symptom={<><C>handler is not a function</C> ทั้งที่บรรทัดแรกยังผ่าน</>}
        cause={<>hook แบบจุดรับ state ตัวเดียว ไม่มี handler</>}
        fix={<>รับ <C>state</C> ตัวเดียว</>}
        visual={<GateDesk step="point" fault="wrong-style" />}
      />
      <Output
        id="27-035"
        section={POINT}
        phase="watchout"
        title={<>ของจริง: พิมพ์ของเราก่อน แล้วค่อยพัง</>}
        body={<>state มี messages เหมือน request บรรทัดแรกจึงผ่าน แล้วพังตอนเรียก handler</>}
        notice={VERSION}
        snippet="probeC"
      />

      {/* ---------------- Topic 4: order ---------------- */}
      <Topic
        id="27-036"
        section={ORDER}
        topic="order"
        title={<>หลายด่านซ้อนกัน</>}
        body={<>ใส่สองตัวในลิสต์เดียว ใครอยู่นอก</>}
        visual={<Nested levels={['middleware outer', 'middleware inner', 'ครัว (โมเดล)']} />}
      />
      <Explain
        id="27-037"
        section={ORDER}
        phase="know"
        title={<>ไม่ได้แยกกันทำงาน มันซ้อนกันเป็นชั้น</>}
        body={<>before เรียงตามลำดับในลิสต์ after ย้อนกลับ wrap ซ้อนเหมือนเรียกฟังก์ชันซ้อนฟังก์ชัน ตัวแรกอยู่นอกสุด</>}
        visual={<Nested levels={['middleware outer', 'middleware inner', 'ครัว (โมเดล)']} highlight={1} />}
      />
      <Output
        id="27-038"
        section={ORDER}
        phase="example"
        title={<>ผลจริง: ชั้นนอกจดก่อน และได้คำตอบทีหลัง</>}
        body={<>before: outer → inner · after: inner → outer — บรรทัดที่พิมพ์ออกมาตรงกับกฎของสไลด์ก่อน</>}
        snippet="probeH"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="27-039"
        section="Closing"
        title={<>ใช้ไม่ได้ตรง: ด่านจริงไม่แตะจานที่ครัวส่งกลับ</>}
        body={<>ภาพร้านหยุดตรงนี้: ด่านจริงแตะจานที่ครัวส่งกลับไม่ได้ แต่โค้ดเราทำได้ เพราะด่านได้ AIMessage จาก handler</>}
        visual={<GateDesk step="reply" />}
      />
      <Compare
        id="27-040"
        section="Closing"
        title={<>ใช้ของแพ็กเกจ หรือ เขียนเอง</>}
        left={<><B>ของแพ็กเกจ</B>: ใช้ได้เลย ทำตรงงานที่มันทำ</>}
        right={<><B>เขียนเอง</B>: งานที่ไม่มีในกล่อง เช่นจด log ทุกครั้ง</>}
        takeaway={<>เริ่มจากของแพ็กเกจ เขียนเองเมื่อไม่มี</>}
      />
      <Summary
        id="27-041"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียนด่านของตัวเอง</>,
          <>เลือก hook และรู้ว่าถูกเรียกกี่ครั้ง</>,
          <>แก้ <C>request</C> ก่อนส่ง</>,
          <>ต่อไป Part 28: เก็บค่าใช้จ่ายลงฐานข้อมูล</>,
        ]}
      />
      <Sources
        id="27-042"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/overview">LangChain docs: Middleware overview (docs.langchain.com)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/middleware/custom">LangChain docs: Custom middleware — hooks, execution order (docs.langchain.com)</A>,
          <>แพ็กเกจ langchain 1.6.9: ชนิดของ <C>createMiddleware</C> และ hook ใน <C>dist/agents/middleware</C></>,
        ]}
      />
    </Deck>
  );
}
