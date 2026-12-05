import { A, Anatomy, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ExpenseFlow, ToolParts } from '../visuals/part-29';
import { listings, meta, outputs, topics } from './part-29.data';

const SERVICE = 'service: ประตูเดียวของรายจ่าย';
const MONEY = 'เงิน: เก็บเป็นสตางค์';
const CRUD = 'CRUD ห้ารายการ';
const TOOL = 'ห่อเป็น tool ให้ครัวเรียก';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];

export default function Part29() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="29-001"
        section="Opening"
        title={<>ห่อ service รายจ่ายเป็น tool</>}
        body={<>จบ Part นี้ คุณมี service 5 ฟังก์ชันสำหรับรายจ่าย แล้วห่อเป็น tool ให้โมเดลเรียกได้ พร้อมทดสอบด้วย <C>.invoke</C> ก่อนส่งให้ agent</>}
      />
      <Explain
        id="29-002"
        section="Opening"
        title={<>Part 28: ตาราง Expense ใน SQLite</>}
        body={<>Part 28 สร้างตาราง <C>Expense</C> 6 ช่องและสอนว่าเงินเก็บเป็นสตางค์; เราใช้ <C>prisma.expense.create/findMany</C> กับ SQLite ตรง ๆ มาก่อน</>}
        visual={<ExpenseFlow step="table" />}
      />
      <Explain
        id="29-003"
        section="Opening"
        title={<>วันนี้เพิ่มอีกสองชั้น</>}
        body={<>ชั้น service คือฝ่ายบัญชีที่รวมคำสั่งฐานข้อมูลและการแปลงเงิน; ชั้น tool คือบัตรที่บอกโมเดลว่ามีฟังก์ชันอะไร รับ args อะไร</>}
        visual={<ExpenseFlow step="layers" />}
      />

      {/* ---------------- Topic 1: service ---------------- */}
      <Topic id="29-004" section={SERVICE} topic="service" title={<>service: ประตูเดียวของรายจ่าย</>} body={<>ฟังก์ชันรายจ่ายที่ทุกคนในโค้ดต้องเรียกผ่าน</>} visual={<ExpenseFlow step="service" />} />
      <Explain
        id="29-005"
        section={SERVICE}
        phase="know"
        title={<>service คือฝ่ายบัญชีของร้าน</>}
        body={<>จะเพิ่ม ดู แก้ ลบ หรือสรุป ต้องยื่นเรื่องที่ฝ่ายบัญชี; ฝ่ายบัญชีสั่งเสมียน (<C>Prisma</C>) เขียนสมุด (<C>dev.db</C>) ให้</>}
        visual={<ExpenseFlow step="request" />}
      />
      <Explain
        id="29-006"
        section={SERVICE}
        phase="parts"
        title={<>ต่อไป: 2 ชิ้นของ service</>}
        body={<>ประตูตรวจข้อมูลตอนรับเข้า กับเสมียนที่เปิดสมุด; ฟังก์ชัน 5 ตัวจะไล่ทีละตัวหลังเรื่องเงิน</>}
        visual={<ExpenseFlow step="schema" />}
      />
      <Code
        id="29-007"
        section={SERVICE}
        phase="parts"
        title={<>ชิ้นที่ 1: schema ตรวจข้อมูลเข้า</>}
        body={<><C>title</C> กับ <C>amountBaht</C> บังคับ; <C>category</C>/<C>spentAt</C> optional; <C>.describe()</C> คือคำอธิบายช่อง; <C>z.infer</C> ให้ type <C>ExpenseInput</C></>}
        snippet="service"
        lines={[[11, 18]]}
      />
      <Explain
        id="29-008"
        section={SERVICE}
        phase="parts"
        title={<>ชิ้นที่ 2: prisma คือเสมียนที่เขียนสมุด</>}
        body={<>ฝ่ายบัญชีเรียก <C>prisma.expense.create</C>, <C>findMany</C>, <C>update</C>, <C>delete</C>, <C>groupBy</C>; client ถูกตั้งไว้ตั้งแต่ Part 28</>}
        visual={<ExpenseFlow step="service" prisma />}
      />
      <Example
        id="29-009"
        section={SERVICE}
        phase="example"
        title={<>ผลจริง: เพิ่มรายการแรก</>}
        body={<><C>addExpense</C> รับ 120 บาท แล้วเก็บเป็น 12000 สตางค์; คืนแถวที่เพิ่งเขียนพร้อม id กับเวลา</>}
        notice={<>ตัด <C>createdAt</C> และย่อเป็นบรรทัดเดียว (…)</>}
        snippet="lesson32"
        lines={[[20, 26]]}
      />

      {/* ---------------- Topic 2: money ---------------- */}
      <Topic id="29-010" section={MONEY} topic="money" title={<>เงิน: เก็บเป็นสตางค์</>} body={<>สองทิศของหน่วยเงิน</>} visual={<ExpenseFlow step="money" />} />
      <Explain
        id="29-011"
        section={MONEY}
        phase="know"
        title={<>Part 28: เงินเก็บเป็นสตางค์แล้ว</>}
        body={<>1 บาท = 100 สตางค์ และ <C>0.1 + 0.2</C> ไม่เท่ากับ <C>0.3</C> — Part 28 อธิบายแล้ว; ที่นี่ต่อด้วยการแปลงสองทิศ</>}
        visual={<ExpenseFlow step="money" float />}
      />
      <Explain
        id="29-012"
        section={MONEY}
        phase="parts"
        title={<>ต่อไป: 2 ทิศของหน่วยเงิน</>}
        body={<>ตอนเขียนคูณ 100 เป็นสตางค์; ตอนอ่านหาร 100 กลับเป็นบาท</>}
        visual={<Flow steps={['เขียน ×100', 'อ่าน ÷100']} />}
      />
      <Code
        id="29-013"
        section={MONEY}
        phase="parts"
        title={<>ทิศที่ 1: toSatang ตอนเขียน</>}
        body={<><C>Math.round</C> กัน <C>0.29 × 100 = 28.999…</C>; <C>addExpense</C> เก็บผลลัพธ์ลง <C>amountSatang</C></>}
        snippet="service"
        lines={[[20, 20], [26, 26]]}
      />
      <Code
        id="29-014"
        section={MONEY}
        phase="parts"
        title={<>ทิศที่ 2: หาร 100 ตอนอ่าน</>}
        body={<><C>summarizeExpenses</C> รวมเป็นสตางค์ก่อน แล้วหาร 100 ตอนสร้าง <C>totalBaht</C>; tool จะทำแบบเดียวกันใน <C>formatExpense</C></>}
        snippet="service"
        lines={[[67, 70]]}
      />
      <Output
        id="29-015"
        section={MONEY}
        phase="example"
        title={<>ผลจริง: เก็บ 12000 แสดง 150</>}
        body={<>สร้าง 120 บาท → <C>amountSatang: 12000</C>; แก้เป็น 150 บาท → <C>summary totalBaht: 150</C></>}
        notice={<>ย่อ object เป็นบรรทัดเดียว (…)</>}
        snippet="money"
      />

      {/* ---------------- Topic 3: CRUD ---------------- */}
      <Topic id="29-016" section={CRUD} topic="crud" title={<>CRUD ห้ารายการ</>} body={<>เพิ่ม ดู แก้ ลบ สรุป อย่างละฟังก์ชัน</>} visual={<ExpenseFlow step="crud" />} />
      <Explain
        id="29-017"
        section={CRUD}
        phase="know"
        title={<>ห้าคำกริยา ห้าคำสั่ง Prisma</>}
        body={<>add → <C>create</C>, list → <C>findMany</C>, update → <C>update</C>, delete → <C>delete</C>, summarize → <C>groupBy</C> (จัดกลุ่ม); ทั้งห้าอยู่ใน service เดียว</>}
        visual={<ExpenseFlow step="crud" fn="add" />}
      />
      <Explain
        id="29-018"
        section={CRUD}
        phase="parts"
        title={<>ต่อไป: 5 ฟังก์ชัน ทีละตัว</>}
        body={<>เริ่มจากเพิ่ม แล้วไล่ตามลำดับที่ใช้จริง; ตัวสุดท้ายสรุปยอดตามหมวด</>}
        visual={<ExpenseFlow step="crud" fnNumbers />}
      />
      <Code
        id="29-019"
        section={CRUD}
        phase="parts"
        title={<>1 addExpense: เพิ่มหนึ่งแถว</>}
        body={<>แปลงบาทเป็นสตางค์ แล้วใส่ <C>category</C>/<C>spentAt</C> ลง <C>data</C> เฉพาะเมื่อส่งมา</>}
        snippet="service"
        lines={[[22, 31]]}
      />
      <Code
        id="29-020"
        section={CRUD}
        phase="parts"
        title={<>2 listExpenses: ดูรายการล่าสุด</>}
        body={<>กรอง <C>category</C> ถ้าส่งมา, เรียง <C>spentAt</C> ใหม่→เก่า, <C>take</C> limit หรือค่าเริ่มต้น 20</>}
        snippet="service"
        lines={[[33, 41]]}
      />
      <Code
        id="29-021"
        section={CRUD}
        phase="parts"
        title={<>3 updateExpense: แก้บางช่อง</>}
        body={<><C>Partial</C> ทำให้ทุกช่อง optional; <C>id</C> เลือกแถว; ช่องที่ไม่ส่งมาเป็น <C>undefined</C> และ Prisma ข้ามให้</>}
        snippet="service"
        lines={[[43, 55]]}
      />
      <Code
        id="29-022"
        section={CRUD}
        phase="parts"
        title={<>4 deleteExpense: ลบหนึ่งแถว</>}
        body={<>คืนแถวที่ลบ; ถ้า <C>id</C> ไม่มีจริง Prisma โยน error <C>P2025</C>; Part 31 จะให้คนอนุมัติก่อนลบ</>}
        snippet="service"
        lines={[[57, 59]]}
      />
      <Code
        id="29-023"
        section={CRUD}
        phase="parts"
        title={<>5 summarizeExpenses: รวมตามหมวด</>}
        body={<><C>groupBy</C> = จัดกลุ่มตาม <C>category</C> แล้ว <C>_sum</C> บวก <C>amountSatang</C>; แปลงเป็น <C>totalBaht</C>, หมวดว่างเป็น <C>"ไม่ระบุ"</C></>}
        snippet="service"
        lines={[[61, 71]]}
      />
      <Output
        id="29-024"
        section={CRUD}
        phase="example"
        title={<>ผลจริง: ครบทั้งห้า</>}
        body={<>created → updated → list → summary → delete; สังเกต service พูดสตางค์ แต่ summary พูดบาท</>}
        notice={<>ย่อ object เป็นบรรทัดเดียวและตัดฟิลด์ซ้ำ (…)</>}
        snippet="lesson32all"
      />
      <Explain
        id="29-025"
        section={CRUD}
        phase="watchout"
        title={<>ต่อไป: schema ของ update</>}
        body={<>เรื่องเดียว: ทำไมเอา schema ของ add มาใช้กับ update ไม่ได้ อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="29-026"
        section={CRUD}
        phase="watchout"
        title={<>เอา schema ของ add ไปใช้ update</>}
        symptom={<>expected string at title</>}
        cause={<>schema ของ add บังคับ <C>title</C>/<C>amountBaht</C> ทุกครั้ง</>}
        fix={<>update ใช้ <C>id</C> + ช่องอื่น <C>.optional()</C></>}
        visual={<ExpenseFlow step="schema" bad />}
      />
      <Output
        id="29-027"
        section={CRUD}
        phase="watchout"
        title={<>ผลจริง: แก้แค่ยอดไม่ได้</>}
        body={<>ส่ง <C>id + amountBaht 95</C> ไป แต่ schema ที่ก็อปจาก add ยังขอ <C>title</C></>}
        notice={<>โค้ดทดลอง (ไม่อยู่ใน repo) — ตัด stack trace</>}
        snippet="probeD"
      />

      {/* ---------------- Topic 4: tool ---------------- */}
      <Topic id="29-028" section={TOOL} topic="tool" title={<>ห่อเป็น tool ให้ครัวเรียก</>} body={<>บัตรที่โมเดลอ่านแล้วเขียนใบเบิก</>} visual={<ExpenseFlow step="tool" />} />
      <Explain
        id="29-029"
        section={TOOL}
        phase="know"
        title={<>tool คือบัตรรายการที่ครัวเห็น</>}
        body={<>บนบัตรมี <C>name</C>, <C>description</C> และ <C>schema</C>; โมเดลเลือกใบเองแล้วส่ง args ตาม schema; โค้ดเราตรวจแล้วเรียก service</>}
        visual={<ExpenseFlow step="tool" pathNumbers />}
      />
      <Example
        id="29-030"
        section={TOOL}
        phase="know"
        title={<>บัตรใบแรก: add_expense</>}
        body={<>ฟังก์ชันเดิมห่อด้วย <C>tool()</C> พร้อมชื่อ คำอธิบาย และ schema; พอ invoke ด้วย 85 บาท ได้ผลด้านล่าง</>}
        notice={<>ผลรัน lesson 33 — ย่อ object (…)</>}
        snippet="tool"
        lines={[[29, 36]]}
      />
      <Explain
        id="29-031"
        section={TOOL}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของ tool</>}
        body={<><C>tool()</C>, schema ของแต่ละใบ, <C>formatExpense</C> และ array ที่รวมห้าใบ</>}
        visual={<ToolParts />}
      />
      <Anatomy
        id="29-032"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 1: tool() มี 4 ช่อง</>}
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
        items={[<>ฟังก์ชันที่รันจริง</>, <>ชื่อที่โมเดลเห็น</>, <>คำอธิบายว่าทำอะไร</>, <>สัญญาของ args</>]}
      />
      <Explain
        id="29-033"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 2: schema ของแต่ละใบไม่เหมือนกัน</>}
        body={<><C>list</C> รับ <C>limit/category</C>; <C>update</C> รับ <C>id</C> + <C>title/amountBaht/category</C>; <C>delete</C> รับ <C>id</C>; <C>summarize</C> รับ <C>{'{}'}</C></>}
        visual={<ExpenseFlow step="cards" />}
      />
      <Example
        id="29-034"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 3: formatExpense แปลงก่อนคืน</>}
        body={<><C>amountSatang ÷ 100</C> เป็น <C>amountBaht</C>; <C>Date</C> เป็นข้อความ ISO</>}
        notice={<>ผลจากโค้ดทดลอง (ไม่อยู่ใน repo) — ย่อ (…)</>}
        snippet="toolFormat"
        lines={[[19, 27]]}
      />
      <Compare
        id="29-035"
        section={TOOL}
        phase="parts"
        title={<>ถ้าไม่แปลง: โมเดลเห็น 5500</>}
        left={<>คืนแถวดิบ: <C>amountSatang 5500</C></>}
        right={<><C>formatExpense</C>: <C>amountBaht 55</C></>}
        leftBlocks={[outputs.raw]}
        rightBlocks={[outputs.formattedCompare]}
        takeaway={<>ตัด id/title/category (…) — ผลจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Code
        id="29-036"
        section={TOOL}
        phase="parts"
        title={<>ชิ้นที่ 4: รวมห้าใบเป็น array</>}
        body={<><C>expenseTools = [add, list, update, delete, summarize]</C>; Part 30 จะยกทั้งพัดให้ <C>createAgent</C></>}
        snippet="tool"
        lines={[[85, 91]]}
      />
      <Output
        id="29-037"
        section={TOOL}
        phase="example"
        title={<>ผลจริง: invoke ครบห้าใบ</>}
        body={<>added → listed → updated → summary → deleted; ทุกผลเป็น object ที่มี <C>amountBaht</C></>}
        notice={<>ย่อ object เป็นบรรทัดเดียว; ตัด added กับฟิลด์ซ้ำ (…)</>}
        snippet="lesson33all"
      />
      <Error
        id="29-038"
        section={TOOL}
        phase="watchout"
        title={<>ลืม await tool.invoke</>}
        symptom={<>ได้ <C>Promise {'{ <pending> }'}</C> และ <C>added.id</C> undefined (โค้ดทดลอง ไม่อยู่ใน repo)</>}
        cause={<>invoke เป็น async; งาน DB ยังวิ่งอยู่</>}
        fix={<>await ทุกครั้งก่อนใช้ผล</>}
        visual={<ExpenseFlow step="await" />}
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="29-039"
        section="Closing"
        title={<>service หรือ tool</>}
        left={<>ฝ่ายบัญชี: ฟังก์ชันจริงที่สั่งเสมียนเขียนสมุด</>}
        right={<>tool: บัตรที่ครัวเห็น + <C>schema</C></>}
        takeaway={<>service ไม่รู้ว่าใครเรียก; โมเดลแตะ DB เองไม่ได้</>}
        visual={<ExpenseFlow step="compare" />}
      />
      <Summary
        id="29-040"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>service 5 ฟังก์ชัน</>,
          <>บาท ↔ สตางค์</>,
          <><C>Partial</C>/<C>undefined</C></>,
          <>tool + schema</>,
          <>ทดสอบด้วย <C>.invoke</C></>,
          <>ต่อไป Part 30: agent</>,
        ]}
      />
      <Sources
        id="29-041"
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
