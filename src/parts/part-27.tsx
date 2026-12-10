import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { GateDesk, HookBoard, NestDesk, PointDesk, ReachDesk, RequestCard } from '../visuals/part-27';
import { listings, meta, outputs, topics } from './part-27.data';

const GATE = 'createMiddleware: ด่านที่เราเขียนเอง';
const WRAP = 'wrapModelCall: ห่อการเรียกโมเดล';
const POINT = 'hook แบบจุด: 4 จังหวะ';
const ORDER = 'หลายด่านซ้อนกัน';

export default function Part27() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="27-001"
        section="Opening"
        title={<>เขียน middleware ของเราเอง</>}
        body={<>จบ Part นี้ คุณเขียนด่านของตัวเองได้หนึ่งตัว เลือก hook ที่จะแทรก และแก้ใบสั่งก่อนถึงครัวได้</>}
      />
      <Explain
        id="27-002"
        section="Opening"
        title={<>ที่ผ่านมา: ด่านทุกตัวมาจากแพ็กเกจ</>}
        body={<>Part 23–26 ใช้ middleware สำเร็จรูป: ย่อประวัติ ลองใหม่ จำกัดจำนวน ขออนุมัติ — แต่ถ้าอยากจด log เอง ไม่มีด่านให้</>}
        visual={<GateDesk step="given" />}
      />

      {/* ---------------- Topic 1: createMiddleware ---------------- */}
      <Topic id="27-003" section={GATE} topic="gate" title={<>createMiddleware: ด่านที่เราเขียนเอง</>} body={<>โค้ดในด่านเป็นของเรา</>} visual={<GateDesk step="gate" />} />
      <Explain
        id="27-004"
        section={GATE}
        phase="know"
        title={<>createMiddleware ให้เราเขียนด่านเอง</>}
        body={<>ตั้งชื่อด่านกับจังหวะทำงาน แล้วได้ middleware หนึ่งตัว — log นอก invoke เห็นครั้งเดียว แต่ด่านเห็นทุกครั้งที่เรียกโมเดล</>}
        visual={<GateDesk step="gate" highlight="gate" />}
      />
      <Explain
        id="27-005"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 1: name คือชื่อด่าน</>}
        body={<>ชื่อนี้ไปอยู่ในข้อความ error ของ <C>MiddlewareError</C> — ตั้งให้อ่านออกว่าด่านไหนทำให้พัง</>}
        visual={<GateDesk step="gate" highlight="name" />}
      />
      <Explain
        id="27-006"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 2: hook คือจังหวะที่โค้ดเราถูกเรียก</>}
        body={<>มีหกช่อง: สองช่องห่อการเรียก และสี่ช่องยืนที่จุด — ตัวอย่างนี้ใช้ <C>wrapModelCall</C></>}
        visual={<HookBoard highlight={0} />}
      />
      <Code
        id="27-007"
        section={GATE}
        phase="parts"
        title={<>ด่านที่สั้นที่สุด: จดแล้วส่งต่อ</>}
        body={<>hook ได้ใบสั่ง (<C>request</C>) มา เปิดประตู (<C>handler</C>) แล้วคืน <C>AIMessage</C> — แค่นี้ก็เป็นด่านหนึ่งตัว</>}
        snippet="lesson"
        lines={[[17, 25]]}
        highlight={[[23, 23]]}
      />
      <Code
        id="27-008"
        section={GATE}
        phase="parts"
        title={<>ชิ้นที่ 3: เสียบด่านในช่อง middleware</>}
        body={<><C>middleware</C> เป็น array ของ <C>createAgent</C> — ใส่กี่ตัวก็ได้ แล้ว <C>createAgent</C> จะเรียก hook เอง</>}
        snippet="lesson"
        lines={[[27, 32]]}
        highlight={[[31, 31]]}
      />
      <Example
        id="27-009"
        section={GATE}
        phase="example"
        title={<>รันจริง: สมุดของด่านมีหนึ่งบรรทัด</>}
        body={<>โค้ด lesson ไม่เปลี่ยน — มีบรรทัด <C>[audit]</C> เพิ่มมาก่อนคำตอบ</>}
        snippet="lesson"
        lines={[[17, 25]]}
      />
      <Error
        id="27-010"
        section={GATE}
        phase="watchout"
        title={<>ลืมเสียบ: ด่านเงียบ ไม่มี error</>}
        symptom={<>hook ถูกเรียก 0 ครั้ง</>}
        cause={<>สร้าง middleware แล้ว แต่ไม่ได้ใส่ใน <C>createAgent</C></>}
        fix={<>ใส่ใน <C>middleware: [auditMiddleware]</C></>}
        blocks={[outputs.probeD]}
      />

      {/* ---------------- Topic 2: wrapModelCall ---------------- */}
      <Topic id="27-011" section={WRAP} topic="wrap" title={<>wrapModelCall: ห่อการเรียกโมเดล</>} body={<>ได้ใบสั่งก่อนใคร ได้ AIMessage ก่อนใคร</>} visual={<GateDesk step="wrap" />} />
      <Explain
        id="27-012"
        section={WRAP}
        phase="know"
        title={<>อยากแก้ใบสั่งก่อนถึงครัว</>}
        body={<><C>wrapModelCall</C> ให้ <C>request</C> ก่อนใคร แล้วได้ <C>AIMessage</C> กลับมาหลังครัวตอบ — ทุกครั้งที่ agent เรียกโมเดล</>}
        visual={<GateDesk step="wrap" highlight="reply" />}
      />
      <Explain
        id="27-013"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 1: request คือใบสั่งของรอบนี้</>}
        body={<>มี <C>messages</C>, <C>systemMessage</C>, <C>model</C>, <C>tools</C> และ <C>state</C> — ประกอบใหม่ทุกครั้งที่เรียก ไม่ได้เก็บใน thread</>}
        visual={<RequestCard />}
      />
      <Anatomy
        id="27-014"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 2: handler คือประตู</>}
        body={<><C>handler(request)</C> คือประตู: เปิดแล้วใบสั่งไปครัวหรือด่านถัดไป ได้ <C>AIMessage</C> — ต้อง <C>return</C></>}
        pieces={[{ text: 'return ' }, { text: 'handler', n: 1 }, { text: '(' }, { text: 'request', n: 2 }, { text: ')' }]}
        items={[<>ประตูที่ agent ให้มา</>, <>ใบสั่งที่ต้องส่งกลับ</>]}
      />
      <Example
        id="27-015"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 3: แก้ใบสั่งก่อนส่ง</>}
        body={<>ส่ง <C>request</C> ก้อนใหม่เข้า <C>handler</C> ด้วย spread แล้วเขียน <C>systemMessage</C> — ครัวได้ใบสั่งที่แก้แล้ว</>}
        snippet="probeF"
        lines={[[13, 19]]}
        highlight={[[19, 19]]}
      />
      <Example
        id="27-016"
        section={WRAP}
        phase="example"
        title={<>ผลจริง: ด่านถูกเรียก 2 รอบในคำถามเดียว</>}
        body={<>รอบแรกส่ง 1 ใบ โมเดลขอ tool; รอบสองส่ง 3 ใบ โมเดลจึงตอบ</>}
        snippet="probeE"
        lines={[[15, 20]]}
        highlight={[[19, 19]]}
      />
      <Example
        id="27-017"
        section={WRAP}
        phase="example"
        title={<>wrapToolCall: ห่อการรัน tool</>}
        body={<><C>request</C> มี <C>toolCall</C> กับ <C>tool</C> — ได้ args ก่อนรัน และได้ <C>ToolMessage</C> กลับมา</>}
        snippet="probeI"
        lines={[[13, 20]]}
        highlight={[[18, 18]]}
      />
      <Error
        id="27-018"
        section={WRAP}
        phase="watchout"
        title={<>ลืม return: ด่านกลืนคำตอบ</>}
        symptom={<>MiddlewareError บอกว่าด่านคืน undefined</>}
        cause={<>hook เรียก <C>handler</C> แต่ไม่ได้คืนค่าที่ได้</>}
        fix={<><C>return handler(request)</C></>}
        blocks={[outputs.probeA]}
      />
      <Error
        id="27-019"
        section={WRAP}
        phase="watchout"
        title={<>เรียก handler() เปล่า</>}
        symptom={<>Cannot read properties of undefined (reading &apos;tools&apos;)</>}
        cause={<><C>handler</C> ต้องได้ <C>request</C> กลับไป</>}
        fix={<><C>return handler(request)</C></>}
        blocks={[outputs.probeB]}
      />

      {/* ---------------- Topic 3: point hooks ---------------- */}
      <Topic id="27-020" section={POINT} topic="point" title={<>hook แบบจุด: 4 จังหวะ</>} body={<>ไม่ต้องเปิดประตู แค่ไปยืนตรงจุดนั้น</>} visual={<PointDesk step="marks" />} />
      <Explain
        id="27-021"
        section={POINT}
        phase="know"
        title={<>บางงานแค่จด ไม่ต้องแตะคำตอบ</>}
        body={<>นับครั้ง จับเวลา หรือตรวจ <C>state</C> — งานพวกนี้ไม่ต้องเปิดประตูและไม่ต้องคืน <C>AIMessage</C></>}
        visual={<PointDesk step="why" />}
      />
      <Explain
        id="27-022"
        section={POINT}
        phase="parts"
        title={<>beforeAgent / afterAgent: ครั้งเดียวต่อ invoke</>}
        body={<><C>beforeAgent</C> ก่อนลูปเริ่ม, <C>afterAgent</C> หลังลูปจบ — โมเดลถูกเรียกกี่ครั้งก็ยังครั้งเดียว</>}
        visual={<PointDesk step="ends" />}
      />
      <Explain
        id="27-023"
        section={POINT}
        phase="parts"
        title={<>beforeModel / afterModel: ทุกครั้งที่เรียก</>}
        body={<>งานที่มี tool หนึ่งรอบ = เรียกโมเดลสองครั้ง = สองคู่; <C>afterModel</C> เห็นคำตอบที่เพิ่งได้</>}
        visual={<PointDesk step="model" />}
      />
      <Explain
        id="27-024"
        section={POINT}
        phase="parts"
        title={<>hook แบบจุดได้ state ไม่ใช่ request</>}
        body={<><C>state</C> คือกองข้อความของเทิร์นนั้น — เอามาตรวจได้ แต่แก้ใบสั่งต้องใช้ <C>wrapModelCall</C></>}
        visual={<PointDesk step="state" />}
      />
      <Code
        id="27-025"
        section={POINT}
        phase="example"
        title={<>4 hook ใน middleware ตัวเดียว</>}
        body={<>แต่ละ hook พิมพ์บรรทัดของตัวเอง — ดูว่าตัวไหนถูกเรียกกี่ครั้ง</>}
        snippet="probeG"
        lines={[[12, 20]]}
      />
      <Output
        id="27-026"
        section={POINT}
        phase="example"
        title={<>ผลจริง: 1 / 2 / 2 / 1 ครั้ง</>}
        body={<><C>beforeAgent</C> 1 · <C>beforeModel</C> 2 · <C>afterModel</C> 2 · <C>afterAgent</C> 1 — ใบ 1 → 3 คือลูปวนสองรอบ</>}
        snippet="probeG"
      />
      <Error
        id="27-027"
        section={POINT}
        phase="watchout"
        title={<>เขียน hook แบบจุดด้วยรูปแบบของ hook แบบห่อ</>}
        symptom={<><C>handler is not a function</C></>}
        cause={<>hook แบบจุดรับ <C>state</C> ตัวเดียว ไม่มี <C>handler</C></>}
        fix={<>รับ <C>state</C> ตัวเดียว</>}
        blocks={[outputs.probeC]}
      />

      {/* ---------------- Topic 4: order ---------------- */}
      <Topic id="27-028" section={ORDER} topic="order" title={<>หลายด่านซ้อนกัน</>} body={<>ก่อนเรียงตามลิสต์ หลังย้อนกลับ</>} visual={<NestDesk step="two" />} />
      <Explain
        id="27-029"
        section={ORDER}
        phase="know"
        title={<>ลำดับของด่านที่ซ้อนกัน</>}
        body={<>middleware ตัวแรกอยู่นอกสุด: <C>beforeModel</C> ของ outer ก่อน, <C>afterModel</C> ของ outer ทีหลัง; wrap ซ้อนกันเป็นชั้น</>}
        visual={<NestDesk step="order" />}
      />
      <Output
        id="27-030"
        section={ORDER}
        phase="example"
        title={<>ผลจริง: ชั้นนอกจดก่อน และได้คำตอบทีหลัง</>}
        body={<>outer → inner ตอนขาไป, inner → outer ตอนขากลับ — ตรงกับกฎของสไลด์ก่อน</>}
        snippet="probeH"
      />

      {/* ---------------- Closing ---------------- */}
      <Explain
        id="27-031"
        section="Closing"
        title={<>ใช้ไม่ได้ตรง: ด่านจริงแตะจานไม่ได้</>}
        body={<>ในร้าน ด่านได้แค่ใบสั่ง แต่ในโค้ด <C>handler</C> คืน <C>AIMessage</C> ให้ด่าน — แก้ก่อนถึง agent ได้</>}
        visual={<ReachDesk />}
      />
      <Compare
        id="27-032"
        section="Closing"
        title={<>ใช้ของแพ็กเกจ หรือเขียนเอง</>}
        left={<><B>ของแพ็กเกจ</B>: ใช้ได้เลย ทำตรงงานที่มันทำ</>}
        right={<><B>เขียนเอง</B>: งานที่ไม่มีในกล่อง เช่นจด log</>}
        takeaway={<>เริ่มจากของแพ็กเกจก่อน</>}
      />
      <Summary
        id="27-033"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>เขียนด่านของตัวเอง</>,
          <>เลือก hook และนับครั้งที่ถูกเรียก</>,
          <>แก้ <C>request</C> ก่อนถึงครัว</>,
          <>ต่อไป Part 28: เก็บรายจ่ายลงฐานข้อมูล</>,
        ]}
      />
      <Sources
        id="27-034"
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
