import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Focus, Output, Pipeline, Sources, Steps, Summary, Topic } from '../components';
import { InputGate, Retell, SheetFold } from '../visuals/part-33';
import { listings, meta, outputs, topics } from './part-33.data';

const INPUT = 'ตรวจ input ก่อนถึงสมุด';
const SUMMARY = 'ใบสรุปยอดตามหมวด';
const REPORT = 'พนักงานเล่าใบสรุปเป็นคำพูด';

export default function Part33() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="33-001"
        section="Opening"
        title={<>รายงานสรุปยอดรายจ่าย</>}
        body={<>จบ Part นี้คุณจะได้รายงานภาษาไทยที่ตัวเลขมาจากสมุดจริง และรู้ว่าตัวเลขไหนโมเดลคิดเอง</>}
      />
      <Explain
        id="33-002"
        section="Opening"
        title={<>ของเดิมจาก Part 29</>}
        body={<>Part 29 วางไว้แล้ว: service 5 ฟังก์ชัน (ฝ่ายบัญชี), <C>dev.db</C> (สมุดรายจ่าย), เงินเก็บเป็นสตางค์</>}
        visual={<Pipeline stages={[{ label: 'service', note: '5 ฟังก์ชัน' }, { label: 'dev.db', note: 'เก็บเป็นสตางค์' }]} />}
      />
      <Focus
        id="33-003"
        section="Opening"
        title={<>สมุดตอบเป็นแถว แต่คนถามเป็นประโยค</>}
        body={<>ถามว่า “เดือนนี้จ่ายอะไรไปบ้าง” สมุดมีแต่แถวรายการ — ยังไม่มีใครสรุปและเล่าให้ฟัง</>}
      />
      <Steps
        id="33-004"
        section="Opening"
        title={<>วันนี้เติมสามชิ้น</>}
        items={[
          <>ตรวจ input ด้วย schema ก่อนถึงสมุด</>,
          <>สรุปยอดตามหมวดจากสมุด</>,
          <>ให้ agent เล่าใบสรุปเป็นคำพูด</>,
        ]}
      />

      {/* ---------------- Topic 1: the gate ---------------- */}
      <Topic id="33-005" section={INPUT} topic="input" title={<>ตรวจ input ก่อนถึงสมุด</>} body={<>ข้อมูลผิดไม่ควรได้เข้าไปนอนในสมุด</>} visual={<InputGate step="scene" />} />
      <Explain
        id="33-006"
        section={INPUT}
        phase="know"
        title={<>ลบ 5 บาทก็เป็น number</>}
        body={<>-5 เป็น <C>number</C> ที่ชนิดถูก แต่ไม่ใช่รายจ่าย — ถ้าเขียนลงสมุด ยอดรวมทุกใบจะผิดตาม</>}
        visual={<InputGate step="bad" />}
      />
      <Explain
        id="33-007"
        section={INPUT}
        phase="know"
        title={<>ประตูคือ schema 4 ช่อง</>}
        body={<><C>expenseInputSchema</C> ตรวจ 4 ช่อง: <C>title</C> ห้ามว่าง, <C>amountBaht</C> ต้องมากกว่า 0, <C>category</C> กับ <C>spentAt</C> ไม่บังคับ</>}
        visual={<InputGate step="rules" />}
      />
      <Explain
        id="33-008"
        section={INPUT}
        phase="know"
        title={<>safeParse ไม่โยน error</>}
        body={<><C>safeParse</C> คืน <C>success: true</C> พร้อม <C>data</C> หรือ <C>false</C> พร้อม <C>error.issues</C> — ไม่ทำให้โปรแกรมตาย</>}
        visual={<InputGate step="result" />}
      />
      <Example
        id="33-009"
        section={INPUT}
        phase="parts"
        title={<>issues บอกทีละข้อ</>}
        body={<>ผลของ <C>safeParse</C> เก็บใน <C>invalid</C>: ไม่ผ่านสองช่องจึงมีสอง issue — <C>map</C> พิมพ์ <C>message</C> ของแต่ละข้อ</>}
        snippet="issues"
        highlight={[[4, 4]]}
      />
      <Example
        id="33-010"
        section={INPUT}
        phase="example"
        title={<>ใบที่กรอกถูกผ่านประตู</>}
        body={<>ใบที่กรอกถูกตอบ <C>true</C> พร้อม <C>data</C> ตาม schema — เอาไปเขียนสมุดได้เลย</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="valid"
        lines={[[4, 6]]}
        highlight={[[4, 4]]}
      />
      <Error
        id="33-011"
        section={INPUT}
        phase="watchout"
        title={<>ใช้ .parse() กับข้อมูลที่คนกรอก</>}
        symptom={<>โปรแกรมตายด้วย <C>ZodError</C> ทั้งก้อน</>}
        cause={<><C>.parse</C> โยน error แล้วไม่มีใครดัก</>}
        fix={<>ใช้ <C>safeParse</C> แล้วอ่าน <C>success</C></>}
      />
      <Output
        id="33-012"
        section={INPUT}
        phase="watchout"
        title={<>ของจริง: ZodError ทั้งก้อน</>}
        body={<>เรียก <C>.parse</C> กับ <C>title</C> ว่างและ <C>amountBaht</C> -5: โปรแกรมหยุดตรงนั้น พร้อม issues ทั้งก้อน</>}
        notice={<>ตัดโฟลเดอร์ของที่อยู่ไฟล์และ stack ท้ายออก (…)</>}
        snippet="parseCrash"
      />
      <Error
        id="33-013"
        section={INPUT}
        phase="watchout"
        title={<>message ไม่บอกว่าช่องไหน</>}
        symptom={<>ได้สองบรรทัดที่ไม่รู้ว่าช่องไหนผิด</>}
        cause={<>ชื่อช่องอยู่ใน <C>issue.path</C> เช่น <C>[&quot;title&quot;]</C> ไม่ได้อยู่ใน <C>message</C></>}
        fix={<>เติม <C>path</C> หรือใช้ <C>z.prettifyError</C></>}
      />
      <Output
        id="33-014"
        section={INPUT}
        phase="watchout"
        title={<>ของจริง: เติม path แล้วบอกช่อง</>}
        body={<>แบบใน lesson ไม่มีชื่อช่อง — เติม <C>path</C> หรือใช้ <C>prettifyError</C> แล้วเห็นทั้ง <C>title</C> กับ <C>amountBaht</C></>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="whichField"
      />

      {/* ---------------- Topic 2: the summary ---------------- */}
      <Topic id="33-015" section={SUMMARY} topic="summary" title={<>ใบสรุปยอดตามหมวด</>} body={<>สมุดมีทุกแถว ใบสรุปมีบรรทัดเดียวต่อหนึ่งหมวด</>} visual={<SheetFold step="fold" />} />
      <Explain
        id="33-016"
        section={SUMMARY}
        phase="know"
        title={<>ทำไมต้องยุบเป็นรายหมวด</>}
        body={<>สมุดมี 4 แถว แต่คำถามคือยอดต่อหมวด — ต้องบวกแถวเดียวกันเข้าด้วยกันก่อน จึงจะตอบได้</>}
        visual={<SheetFold step="ledger" />}
      />
      <Explain
        id="33-017"
        section={SUMMARY}
        phase="know"
        title={<>Part 29 เขียน summarizeExpenses ไว้แล้ว</>}
        body={<><C>summarizeExpenses</C> ใช้ <C>groupBy</C> ตาม <C>category</C> และ <C>_sum</C> ของ <C>amountSatang</C> — Part นี้ดูผลดิบที่มันคืนมา</>}
        visual={<Flow steps={['groupBy', '_sum', '÷ 100']} />}
      />
      <Output
        id="33-018"
        section={SUMMARY}
        phase="parts"
        title={<>ผลดิบมี _sum ครอบ</>}
        body={<>แต่ละกลุ่มมี <C>category</C> กับ <C>_sum.amountSatang</C> ไม่ใช่ <C>amountSatang</C> ตรง ๆ — ยอดยังเป็นสตางค์</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="rawGroup"
      />
      <Explain
        id="33-019"
        section={SUMMARY}
        phase="parts"
        title={<>แถวไม่มีหมวดกลายเป็น null</>}
        body={<>แถวที่ไม่ใส่ <C>category</C> ได้ <C>category: null</C> — โค้ดเติม <C>?? &quot;ไม่ระบุ&quot;</C> ให้มีบรรทัดของตัวเอง</>}
        visual={<SheetFold step="null" />}
      />
      <Focus
        id="33-020"
        section={SUMMARY}
        phase="parts"
        title={<>ยอดใน _sum อาจเป็น null</>}
        body={<>TypeScript บอกว่า <C>_sum.amountSatang</C> เป็น <C>number | null</C> — โค้ดจึงเติม <C>?? 0</C> ก่อนหาร 100</>}
      />
      <Error
        id="33-021"
        section={SUMMARY}
        phase="watchout"
        title={<>ลืมหาร 100: ยอดโต 100 เท่า</>}
        symptom={<>รายงานบอก 18,500 บาท ทั้งที่จ่ายจริง 185</>}
        cause={<><C>totalBaht</C> รับสตางค์มาตรง ๆ ไม่ได้หาร 100</>}
        fix={<>หาร 100 ตอนสร้าง <C>totalBaht</C></>}
        visual={<SheetFold step="wrong" />}
      />
      <Output
        id="33-022"
        section={SUMMARY}
        phase="watchout"
        title={<>ของจริง: ก่อนและหลังหาร</>}
        body={<>18500 กับ 185 ต่างกันที่การหารบรรทัดเดียวใน <C>map</C> — ใบสรุปที่ถูกจึงเป็นบาท</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="divide"
      />

      {/* ---------------- Topic 3: the retelling ---------------- */}
      <Topic id="33-023" section={REPORT} topic="report" title={<>พนักงานเล่าใบสรุปเป็นคำพูด</>} body={<>ตัวเลขมาจากใบสรุป คำพูดมาจากโมเดล — เราฟังผ่านพนักงาน</>} visual={<Retell step="scene" />} />
      <Explain
        id="33-024"
        section={REPORT}
        phase="know"
        title={<>ถามภาษาไทย ไม่ต้องเขียน if/else</>}
        body={<>เราถามว่า “สรุปรายจ่ายให้หน่อย” — ครัวเลือกบัตร <C>summarize_expenses</C> แล้ว agent รัน tool ให้</>}
        visual={<Retell step="ask" />}
      />
      <Output
        id="33-025"
        section={REPORT}
        phase="know"
        title={<>โมเดลเห็นแค่ JSON</>}
        body={<>tool คืน JSON เป็นข้อความ — โมเดลไม่เห็นสมุดและไม่เห็นใบสรุป เห็นแค่บรรทัดนี้</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="toolJson"
      />
      <Code
        id="33-026"
        section={REPORT}
        phase="parts"
        title={<>createAgent มีสามช่อง</>}
        body={<><C>model</C> คือครัว, <C>tools</C> คือบัตรที่โมเดลเลือกได้, <C>systemPrompt</C> บอกงานของพนักงาน</>}
        snippet="read"
        lines={[[36, 41]]}
        highlight={[[38, 38]]}
      />
      <Output
        id="33-027"
        section={REPORT}
        phase="parts"
        title={<>ใน state มี 4 ใบ</>}
        body={<>human → ai ขอ tool (ข้อความว่าง) → tool JSON → ai คำตอบ — ใบที่ข้อความว่างคือใบเบิก ไม่ใช่คำตอบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="state4"
      />
      <Example
        id="33-028"
        section={REPORT}
        phase="example"
        title={<>อ่านคำตอบที่ใบสุดท้าย</>}
        body={<><C>agent.invoke</C> คืน state — อ่าน <C>result.messages.at(-1)?.text</C> แล้วได้ตารางภาษาไทย</>}
        notice={<>ตัดหมายเหตุท้ายคำตอบออก (…)</>}
        snippet="read"
        lines={[[47, 47]]}
      />
      <Error
        id="33-029"
        section={REPORT}
        phase="watchout"
        title={<>ลืมใส่ tools: ไม่มีใครเปิดสมุด</>}
        symptom={<>ได้คำตอบที่ขอยอดจากเราแทน</>}
        cause={<>ไม่มีบัตร = agent เข้าถึงสมุดไม่ได้เลย</>}
        fix={<>ใส่ <C>tools: [summarizeExpensesTool]</C></>}
        visual={<Retell step="no-card" />}
      />
      <Output
        id="33-030"
        section={REPORT}
        phase="watchout"
        title={<>ของจริงเมื่อลืม tools</>}
        body={<>โมเดลไม่ได้เดาตัวเลข แต่ก็ไม่ได้รายงาน — มันขอวันที่กับรายการจากเรา</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="noTools"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="33-031"
        section="Closing"
        title={<>ตัวเลขมาจากไหน</>}
        left={<><B>ใบสรุป</B> จาก service: 55 / 185 / 85.5</>}
        right={<><B>คำตอบ</B> จากโมเดล: มี 325.50 ที่ใบสรุปไม่มี</>}
        takeaway={<>ใช้คำตอบเป็นคำอธิบาย ใช้ตัวเลขจาก service เป็นหลักฐาน</>}
      />
      <Summary
        id="33-032"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ตรวจ input ด้วย <C>safeParse</C></>,
          <>อ่าน <C>groupBy</C> + <C>_sum</C> แล้วหาร 100</>,
          <>ให้ agent ถือบัตรใบเดียวแล้วอ่านคำตอบ</>,
          <>ยอดหลักฐานต้องมาจาก service</>,
        ]}
      />
      <Explain
        id="33-033"
        section="Closing"
        title={<>ต่อไป Part 34: เปิดฝา agent</>}
        body={<>agent ที่ใช้มาคือของที่ LangGraph ประกอบให้ — Part 34 เปิดฝาให้เห็นชิ้นส่วนข้างใน แล้วเราประกอบเอง</>}
      />
      <Sources
        id="33-034"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://zod.dev/basics">Zod docs: Basic usage (parse, safeParse, z.infer) (zod.dev)</A>,
          <A href="https://zod.dev/error-formatting">Zod docs: Formatting errors (issues, z.prettifyError) (zod.dev)</A>,
          <A href="https://www.prisma.io/docs/orm/prisma-client/queries/aggregation-grouping-summarizing">Prisma docs: Aggregation, grouping and summarizing (groupBy, _sum) (prisma.io)</A>,
          <A href="https://docs.langchain.com/oss/javascript/langchain/agents">LangChain docs: Agents (createAgent, system prompt) (docs.langchain.com)</A>,
        ]}
      />
    </Deck>
  );
}
