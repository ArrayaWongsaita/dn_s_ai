import { A, Anatomy, C, Code, Compare, Cover, Deck, Error, Example, Explain, Output, Sources, Summary, Topic } from '../components';
import { AwaitLine, MoneyWay, SchemaPair, ServiceDesk, StackLayers, ToolPath, VerbMap } from '../visuals/part-29';
import { listings, meta, outputs, topics } from './part-29.data';

const SERVICE = 'service: ประตูเดียวของรายจ่าย';
const MONEY = 'เงิน: เก็บเป็นสตางค์';
const CRUD = 'CRUD ห้ารายการ';
const TOOL = 'ห่อเป็น tool ให้ครัวเรียก';
const OWN = <>ผลจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part29() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="29-001"
        section="Opening"
        title={<>ห่อ service รายจ่ายเป็น tool</>}
        body={<>จบ Part นี้คุณมี service 5 ฟังก์ชันที่ทุกคำขอผ่าน และห่อเป็น tool 5 ใบให้โมเดลเรียก พร้อมทดสอบด้วย <C>.invoke</C> ก่อนส่งให้ agent</>}
      />
      <Explain
        id="29-002"
        section="Opening"
        title={<>Part 28 เปิดสมุดแล้ว แต่สคริปต์ยังเรียกเอง</>}
        body={<>Part 28 เปิดตาราง <C>Expense</C> ใน <C>dev.db</C> และให้เราเรียก <C>prisma.expense</C> ตรง ๆ จากสคริปต์ — ยังไม่มีที่รวมคำสั่ง</>}
        visual={<StackLayers step="part28" />}
      />
      <Explain
        id="29-003"
        section="Opening"
        title={<>วันนี้เพิ่มสองชั้น: service กับ tool</>}
        body={<>ชั้น service รวมคำสั่งฐานข้อมูลและการแปลงเงินไว้ที่เดียว; ชั้น tool คือบัตรที่บอกโมเดลว่ามีฟังก์ชันอะไร รับ <C>args</C> อะไร</>}
        visual={<StackLayers step="tool" />}
      />

      {/* ---------------- Topic 1: service ---------------- */}
      <Topic
        id="29-004"
        section={SERVICE}
        topic="service"
        title={<>service: ประตูเดียวของรายจ่าย</>}
        body={<>ทุกคำขอเพิ่ม ดู แก้ ลบ สรุป ผ่านฟังก์ชันชุดเดียว</>}
        visual={<ServiceDesk />}
      />
      <Compare
        id="29-005"
        section={SERVICE}
        phase="know"
        title={<>ก่อนกับหลัง: ใครคุยกับสมุด</>}
        left={<>ก่อน: แต่ละสคริปต์เรียก <C>prisma</C> เอง แปลงเงินเอง</>}
        right={<>หลัง: ทุกคำขอผ่าน service ที่เดียว</>}
        takeaway={<>แก้กฎเงินที่เดียว ทุกคำขอได้ตาม</>}
      />
      <Explain
        id="29-006"
        section={SERVICE}
        phase="know"
        title={<>service คือฝ่ายบัญชีของร้าน</>}
        body={<>ฝ่ายบัญชีรับคำขอ; <C>addExpense</C> ใช้ <C>schema</C> ตรวจของเข้า แล้วสั่งเสมียน <C>prisma</C> เขียนสมุด <C>dev.db</C></>}
        visual={<ServiceDesk highlight="gate" />}
      />
      <Code
        id="29-007"
        section={SERVICE}
        phase="parts"
        title={<>ชิ้นที่ 1: schema บอกว่าของเข้าต้องมีอะไร</>}
        body={<>schema ของ add: บังคับ <C>title</C> กับ <C>amountBaht</C>; <C>category</C> กับ <C>spentAt</C> ไม่บังคับ; <C>z.infer</C> ให้ type <C>ExpenseInput</C></>}
        snippet="service"
        lines={[[11, 18]]}
      />
      <Explain
        id="29-008"
        section={SERVICE}
        phase="parts"
        title={<>ชิ้นที่ 2: prisma คือเสมียนที่ถือสมุด</>}
        body={<>ฝ่ายบัญชีไม่ได้เขียนสมุดเอง — สั่งเสมียน <C>prisma</C>; client ถูกตั้งไว้ตั้งแต่ Part 28 แล้ว</>}
        visual={<ServiceDesk highlight="clerk" />}
      />
      <Example
        id="29-009"
        section={SERVICE}
        phase="example"
        title={<>ผลจริง: 120 บาทกลายเป็น 12000 สตางค์</>}
        body={<><C>addExpense</C> รับ 120 บาท แล้วเก็บเป็น 12000 สตางค์; คืนแถวที่เพิ่งเขียนพร้อม <C>id</C></>}
        notice={<>ตัด <C>createdAt</C> และย่อแถวเป็นบรรทัดเดียว (…)</>}
        snippet="lesson32"
        lines={[[20, 26]]}
        highlight={[[22, 22]]}
      />

      {/* ---------------- Topic 2: money ---------------- */}
      <Topic
        id="29-010"
        section={MONEY}
        topic="money"
        title={<>เงิน: เก็บเป็นสตางค์</>}
        body={<>เขียนคูณ 100 อ่านหาร 100 — คนละทิศ</>}
        visual={<MoneyWay />}
      />
      <Compare
        id="29-011"
        section={MONEY}
        phase="know"
        title={<>ทำไมไม่เก็บ 120.50 ตรง ๆ</>}
        left={<>ทศนิยม: <C>0.1 + 0.2 = 0.30000000000000004</C></>}
        right={<>สตางค์: <C>10 + 20 = 30</C></>}
        takeaway={<>เก็บเป็นจำนวนเต็มแล้วบวกได้แม่น</>}
      />
      <Code
        id="29-012"
        section={MONEY}
        phase="parts"
        title={<>ทิศที่ 1: เขียนลงสมุดเป็นสตางค์</>}
        body={<><C>Math.round</C> กัน <C>0.29 × 100 = 28.999…</C>; <C>addExpense</C> เก็บผลลัพธ์ลง <C>amountSatang</C></>}
        snippet="service"
        lines={[[20, 20], [26, 26]]}
        highlight={[[20, 20]]}
      />
      <Code
        id="29-013"
        section={MONEY}
        phase="parts"
        title={<>ทิศที่ 2: อ่านออกมาเป็นบาท</>}
        body={<><C>summarizeExpenses</C> รวมเป็นสตางค์ก่อน แล้วหาร 100 ตอนสร้าง <C>totalBaht</C></>}
        snippet="service"
        lines={[[67, 70]]}
        highlight={[[69, 69]]}
      />
      <Output
        id="29-014"
        section={MONEY}
        phase="example"
        title={<>ผลจริง: เก็บ 12000 แสดง 150</>}
        body={<>สร้าง 120 บาท → <C>amountSatang: 12000</C>; แก้เป็น 150 บาท → <C>summary totalBaht: 150</C></>}
        notice={<>ย่อ object เป็นบรรทัดเดียว (…)</>}
        snippet="money"
      />

      {/* ---------------- Topic 3: CRUD ---------------- */}
      <Topic
        id="29-015"
        section={CRUD}
        topic="crud"
        title={<>CRUD ห้ารายการ</>}
        body={<>เพิ่ม ดู แก้ ลบ สรุป — อย่างละฟังก์ชัน</>}
        visual={<VerbMap />}
      />
      <Explain
        id="29-016"
        section={CRUD}
        phase="know"
        title={<>หนึ่งฟังก์ชัน หนึ่งคำสั่ง Prisma</>}
        body={<>แต่ละฟังก์ชันห่อคำสั่ง Prisma หนึ่งคำสั่ง; จำคู่ชื่อได้ก็อ่านโค้ดได้ทันที</>}
        visual={<VerbMap highlight="add" />}
      />
      <Code
        id="29-017"
        section={CRUD}
        phase="parts"
        title={<>1 addExpense: เพิ่มหนึ่งแถว</>}
        body={<>แปลงบาทเป็นสตางค์ แล้วใส่ <C>category</C>/<C>spentAt</C> ลง <C>data</C> เฉพาะเมื่อส่งมา</>}
        snippet="service"
        lines={[[22, 31]]}
        highlight={[[26, 26]]}
      />
      <Code
        id="29-018"
        section={CRUD}
        phase="parts"
        title={<>2 listExpenses: ดูรายการล่าสุด</>}
        body={<>กรอง <C>category</C> ถ้าส่งมา เรียง <C>spentAt</C> ใหม่→เก่า และ <C>take</C> limit หรือ 20</>}
        snippet="service"
        lines={[[33, 41]]}
      />
      <Code
        id="29-019"
        section={CRUD}
        phase="parts"
        title={<>3 updateExpense: แก้บางช่อง ไม่แตะช่องอื่น</>}
        body={<><C>Partial</C> ทำให้ทุกช่อง optional; ช่องที่ไม่ส่งมาเป็น <C>undefined</C> และ Prisma ข้ามให้</>}
        snippet="service"
        lines={[[43, 55]]}
        highlight={[[50, 52]]}
      />
      <Code
        id="29-020"
        section={CRUD}
        phase="parts"
        title={<>4 deleteExpense: ลบหนึ่งแถว</>}
        body={<>ส่ง <C>id</C> ไปที่ <C>where</C>; คืนแถวที่ลบ — ถ้า <C>id</C> ไม่มีจริง Prisma โยน <C>P2025</C> (Part 28) — Part 31 จะให้คนเซ็นก่อนลบ</>}
        snippet="service"
        lines={[[57, 59]]}
        highlight={[[58, 58]]}
      />
      <Code
        id="29-021"
        section={CRUD}
        phase="parts"
        title={<>5 summarizeExpenses: รวมตามหมวด</>}
        body={<><C>groupBy</C> จัดกลุ่มตาม <C>category</C> แล้ว <C>_sum</C> บวก <C>amountSatang</C>; แปลงเป็น <C>totalBaht</C> และเติม <C>"ไม่ระบุ"</C> ให้หมวดว่าง</>}
        snippet="service"
        lines={[[61, 71]]}
        highlight={[[68, 69]]}
      />
      <Output
        id="29-022"
        section={CRUD}
        phase="example"
        title={<>ผลจริง: ครบทั้งห้า</>}
        body={<>created → updated → list → summary → delete; service คืนสตางค์ในแถว แต่ summary คืนบาท</>}
        notice={<>ย่อ object เป็นบรรทัดเดียวและตัดฟิลด์ซ้ำ (…)</>}
        snippet="lesson32all"
      />
      <Error
        id="29-023"
        section={CRUD}
        phase="watchout"
        title={<>เอา schema ของ add ไปใช้ update</>}
        symptom={<>expected string at title</>}
        cause={<>schema ของ add บังคับ <C>title</C>/<C>amountBaht</C> ทุกครั้ง</>}
        fix={<>update ใช้ <C>id</C> + ช่องอื่น <C>.optional()</C></>}
        visual={<SchemaPair bad />}
      />
      <Output
        id="29-024"
        section={CRUD}
        phase="watchout"
        title={<>ผลจริง: แก้แค่ยอดไม่ได้</>}
        body={<>ส่ง <C>id + amountBaht 95</C> ไป แต่ schema ที่ก็อปจาก add ยังขอ <C>title</C></>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) — ตัด stack trace</>}
        snippet="probeD"
      />

      {/* ---------------- Topic 4: tool ---------------- */}
      <Topic
        id="29-025"
        section={TOOL}
        topic="tool"
        title={<>ห่อเป็น tool ให้ครัวเรียก</>}
        body={<>บัตรที่โมเดลอ่านแล้วเขียนใบเบิก</>}
        visual={<ToolPath />}
      />
      <Explain
        id="29-026"
        section={TOOL}
        phase="know"
        title={<>โมเดลเห็นแค่บัตร ไม่เห็นฟังก์ชัน TS</>}
        body={<>โมเดลไม่เห็นฟังก์ชันในโค้ด — เห็นแค่บัตรที่เรายื่นให้ พร้อม <C>name</C>, <C>description</C> และ <C>schema</C> (Part 4/12/16)</>}
        visual={<ToolPath highlight="card" />}
      />
      <Anatomy
        id="29-027"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: <C>tool()</C> มี 4 ช่อง</>}
        pieces={[
          { text: 'tool(' },
          { text: 'fn', n: 1 },
          { text: ', { ' },
          { text: 'name', n: 2 },
          { text: ', ' },
          { text: 'description', n: 3 },
          { text: ', ' },
          { text: 'schema', n: 4 },
          { text: ' })' },
        ]}
        items={[
          <><C>fn</C> ฟังก์ชันที่รันจริง</>,
          <><C>name</C> ชื่อที่โมเดลเห็น</>,
          <><C>description</C> คำอธิบายว่าทำอะไร</>,
          <><C>schema</C> สัญญาของ args</>,
        ]}
      />
      <Example
        id="29-028"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2: formatExpense แปลงก่อนคืน</>}
        body={<><C>amountSatang ÷ 100</C> เป็น <C>amountBaht</C>; <C>Date</C> เป็นข้อความ ISO — โมเดลจึงอ่านง่าย</>}
        notice={<>{OWN} — ย่อ (…)</>}
        snippet="toolFormat"
        lines={[[23, 31]]}
      />
      <Compare
        id="29-029"
        section={TOOL}
        phase="parts"
        title={<>ถ้าไม่แปลง: โมเดลเห็น 5500</>}
        left={<>คืนแถวดิบ: <C>amountSatang 5500</C></>}
        right={<><C>formatExpense</C>: <C>amountBaht 55</C></>}
        takeaway={<>ตัด <C>id</C>/<C>title</C>/<C>category</C> (…) — ผลจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        leftBlocks={[outputs.raw]}
        rightBlocks={[outputs.formattedCompare]}
      />
      <Explain
        id="29-030"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 3: schema ของ add กับ update ต่างกัน</>}
        body={<><C>add_expense</C> ต้องมี <C>title</C> กับ <C>amountBaht</C>; <C>update_expense</C> ต้องมี <C>id</C>; ช่องอื่นเป็น optional</>}
        visual={<SchemaPair />}
      />
      <Example
        id="29-031"
        section={TOOL}
        phase="parts"
        title={<>บัตร <C>add_expense</C></>}
        body={<>ฟังก์ชัน <C>addExpense</C> ถูกห่อด้วย <C>tool()</C> พร้อม <C>name</C>, <C>description</C> และ <C>schema</C></>}
        notice={<>ผลรัน lesson 33 — ย่อ (…)</>}
        snippet="tool"
        lines={[[33, 40]]}
      />
      <Code
        id="29-032"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 4: รวมห้าใบเป็น array</>}
        body={<><C>expenseTools = [add, list, update, delete, summarize]</C>; Part 30 จะส่งกองบัตรทั้งห้าให้ <C>createAgent</C></>}
        snippet="tool"
        lines={[[89, 95]]}
      />
      <Output
        id="29-033"
        section={TOOL}
        phase="example"
        title={<>ผลจริง: invoke ครบห้าใบ</>}
        body={<>listed → updated → summary → deleted; ผลทุกใบเป็น object ที่มี <C>amountBaht</C></>}
        notice={<>ย่อ object เป็นบรรทัดเดียว; ตัด added กับฟิลด์ซ้ำ (…)</>}
        snippet="lesson33all"
      />
      <Code
        id="29-034"
        section={TOOL}
        phase="watchout"
        title={<>ลืม await: ได้ Promise ที่ยังไม่เสร็จ</>}
        body={<><C>invoke</C> เป็น async; ไม่ await ก็ได้ Promise ที่ยังไม่เสร็จ แล้ว <C>added.id</C> จะเป็น <C>undefined</C></>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="probeA"
        lines={[[4, 12]]}
        highlight={[[5, 5]]}
      />
      <Error
        id="29-035"
        section={TOOL}
        phase="watchout"
        title={<>ผลที่ได้คือ <C>Promise {'{ <pending> }'}</C></>}
        symptom={<>ได้ <C>Promise {'{ <pending> }'}</C>; <C>added.id</C> เป็น <C>undefined</C></>}
        cause={<><C>invoke</C> เป็น async — งาน DB ยังวิ่งอยู่ตอนเราอ่านค่า</>}
        fix={<>await ทุกครั้งก่อนใช้ผล</>}
        visual={<AwaitLine />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="29-036"
        section="Closing"
        title={<>service หรือ tool</>}
        left={<>service: ฟังก์ชันจริงที่คุยกับสมุดผ่าน <C>prisma</C></>}
        right={<>tool: บัตรที่ครัวเห็น + <C>schema</C></>}
        takeaway={<>service ไม่รู้ว่าใครเรียก; โมเดลแตะ DB เองไม่ได้</>}
      />
      <Summary
        id="29-037"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>service 5 ฟังก์ชัน สั่ง <C>prisma</C></>,
          <>บาท ↔ สตางค์ สองทิศ</>,
          <><C>Partial</C>/<C>undefined</C> ใน update</>,
          <>tool + schema 5 ใบ</>,
          <>ทดสอบด้วย <C>.invoke</C></>,
          <>ต่อไป Part 30: agent</>,
        ]}
      />
      <Sources
        id="29-038"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/queries/crud">Prisma docs: CRUD (create, findMany, update, delete) (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/special-fields-and-types/null-and-undefined">Prisma docs: Null and undefined (undefined = do nothing) (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/prisma-client/queries/aggregation-grouping-summarizing">Prisma docs: Aggregation, grouping and summarizing (groupBy, _sum) (prisma.io)</A>,
          <A href="https://www.prisma.io/docs/orm/v7/reference/prisma-client-reference">Prisma Client reference: P2025, DateTime return types (prisma.io)</A>,
          <A href="https://zod.dev/api">Zod docs: Defining schemas (object, optional, positive, iso.datetime) (zod.dev)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/tools">LangChain docs: Tools (tool, schema, return values) (docs.langchain.com)</A>,
          <A href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number">MDN: Number — double-precision binary floating point (developer.mozilla.org)</A>,
          <A href="https://en.wikipedia.org/wiki/Thai_baht">Thai baht — 1 baht = 100 satang (wikipedia.org)</A>,
        ]}
      />
    </Deck>
  );
}
