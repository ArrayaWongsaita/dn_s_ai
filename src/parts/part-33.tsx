import { A, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ReportDesk } from '../visuals/part-33';
import { listings, meta, outputs, topics } from './part-33.data';

const INPUT = 'ตรวจ input ก่อนถึงสมุด';
const SUMMARY = 'ใบสรุปยอดตามหมวด';
const REPORT = 'พนักงานเล่าใบสรุปเป็นคำพูด';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const LATER = ['agent กล่องดำ', 'กราฟที่เราประกอบ'];

export default function Part33() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="33-001"
        section="Opening"
        title={<>รายงานสรุปยอดรายจ่าย</>}
        body={<>จบ Part นี้ คุณได้รายงานยอดรวมที่ตัวเลขมาจากสมุดจริง และประตูที่กันข้อมูลผิดก่อนถึงฐานข้อมูล</>}
      />
      <Explain
        id="33-002"
        section="Opening"
        title={<>Part 29: ฝ่ายบัญชีกับสมุด</>}
        body={<>service 5 ฟังก์ชัน = ฝ่ายบัญชี, <C>dev.db</C> = สมุดรายจ่าย, เงินเก็บเป็นสตางค์ — วันนี้ต่อยอดจากสามอย่างนี้</>}
        visual={<ReportDesk step="ledger" />}
      />
      <Explain
        id="33-003"
        section="Opening"
        title={<>วันนี้เพิ่มสามอย่าง</>}
        body={<>ประตูตรวจก่อนเขียนลงสมุด, ใบสรุปยอดตามหมวดที่ Part 29 ทำไว้, และพนักงานที่ถือบัตรเล่าใบสรุปเป็นคำพูดภาษาไทย</>}
        visual={<ReportDesk step="agent" />}
      />

      {/* ---------------- Topic 1: the gate ---------------- */}
      <Topic id="33-004" section={INPUT} topic="input" title={<>ตรวจ input ก่อนถึงสมุด</>} body={<>ข้อมูลผิดไม่ควรได้เข้าไปนอนในสมุด</>} visual={<ReportDesk step="gate" />} />
      <Explain
        id="33-005"
        section={INPUT}
        phase="know"
        title={<>แถวที่ผิดทำให้ทุกรายงานผิด</>}
        body={<>-5 บาทเป็น <C>number</C> ที่ชนิดถูก แต่ไม่ใช่รายจ่าย — ประตูจึงต้องดูก่อนเขียน: schema 4 ช่อง (ชื่อ, จำนวน, หมวด, วันที่) จาก Part 29</>}
        visual={<ReportDesk step="gate" highlight="gate" />}
      />
      <Explain
        id="33-006"
        section={INPUT}
        phase="know"
        title={<>Part 3 กับ 11 สอน safeParse ไปแล้ว</>}
        body={<><C>safeParse</C> ตรวจด้วย schema แล้วคืน <C>success</C> กับ <C>data</C> หรือ <C>error</C> ที่ถือ <C>issues</C> — ไม่ throw; ครั้งนี้กรอกด้วยคน ไม่ใช่โมเดล</>}
        visual={<ReportDesk step="gate" highlight="rules" />}
      />
      <Example
        id="33-007"
        section={INPUT}
        phase="parts"
        title={<>issues บอกทีละข้อ</>}
        body={<>ผลของ <C>safeParse</C> ที่ชื่อ <C>invalid</C>: ผิดสองช่องได้สองบรรทัด อ่านด้วย <C>issues.map</C> แล้วบอกผู้ใช้</>}
        snippet="issues"
      />
      <Example
        id="33-008"
        section={INPUT}
        phase="example"
        title={<>ตัวอย่าง: ใบที่กรอกถูกผ่านประตู</>}
        body={<>input ที่ถูกตอบ <C>true</C> พร้อม <C>data</C> ตาม schema เอาไปเขียนสมุดได้เลย</>}
        snippet="valid"
        lines={[[4, 6]]}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
      />
      <Explain
        id="33-009"
        section={INPUT}
        phase="watchout"
        title={<>ต่อไป: จุดที่มักพลาด</>}
        body={<>สองเรื่อง อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="33-010"
        section={INPUT}
        phase="watchout"
        title={<>ใช้ .parse() กับข้อมูลที่คนกรอก</>}
        symptom={<>โปรแกรมตายด้วย <C>ZodError</C> ทั้งก้อน</>}
        cause={<><C>.parse</C> โยน error แล้วไม่มีใครดัก</>}
        fix={<>ใช้ <C>safeParse</C> แล้วอ่าน success</>}
        visual={<ReportDesk step="gate" highlight="crash" />}
      />
      <Output
        id="33-011"
        section={INPUT}
        phase="watchout"
        title={<>ของจริงที่ได้จาก .parse()</>}
        body={<>ขึ้นต้นด้วย ZodError แล้วตามด้วย object ของ issues ทั้งก้อน ไม่มีบรรทัดต่อไปของโปรแกรม</>}
        notice={<>ตัดโฟลเดอร์ของที่อยู่ไฟล์และ stack ท้ายออก (…)</>}
        snippet="parseCrash"
      />
      <Error
        id="33-012"
        section={INPUT}
        phase="watchout"
        title={<>พิมพ์แค่ message: ไม่รู้ว่าช่องไหน</>}
        symptom={<>ได้สองบรรทัดที่ไม่บอกช่อง</>}
        cause={<>ชื่อช่องอยู่ใน <C>path</C> ของ issue (เช่น <C>[&quot;title&quot;]</C>) ไม่ได้อยู่ใน <C>message</C></>}
        fix={<>เติม <C>path</C> หรือใช้ <C>z.prettifyError</C></>}
        visual={<ReportDesk step="gate" highlight="anonymous" />}
      />
      <Output
        id="33-013"
        section={INPUT}
        phase="watchout"
        title={<>ของจริง: สองแบบเทียบกัน</>}
        body={<>แบบใน lesson ไม่มีชื่อช่อง แบบที่เติม path กับ prettifyError บอกครบทั้งสองช่อง</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="whichField"
      />

      {/* ---------------- Topic 2: the summary ---------------- */}
      <Topic id="33-014" section={SUMMARY} topic="summary" title={<>ใบสรุปยอดตามหมวด</>} body={<>สมุดมีทุกแถว ใบสรุปมีบรรทัดเดียวต่อหนึ่งหมวด</>} visual={<ReportDesk step="group" />} />
      <Explain
        id="33-015"
        section={SUMMARY}
        phase="know"
        title={<>4 แถว ยุบเป็น 3 บรรทัด</>}
        body={<>ข้าวผัดกับข้าวมันไก่หมวดเดียวกันรวมเป็น 185 แถวที่ไม่มีหมวดได้บรรทัดของตัวเอง</>}
        visual={<ReportDesk step="group" highlight="sheet" />}
      />
      <Explain
        id="33-016"
        section={SUMMARY}
        phase="know"
        title={<>Part 29 เขียน summarizeExpenses ไว้แล้ว</>}
        body={<><C>groupBy</C> + <C>_sum</C> แล้วหาร 100 เป็น <C>totalBaht</C>; ที่นี่ดูสองจุดที่คนอ่านโค้ดพลาด</>}
        visual={<ReportDesk step="group" highlight="code" />}
      />
      <Output
        id="33-017"
        section={SUMMARY}
        phase="parts"
        title={<>จุดที่ 1: ผลดิบมี _sum ครอบ</>}
        body={<>แต่ละกลุ่มมี <C>category</C> กับ <C>_sum</C> ไม่ใช่ <C>amountSatang</C>: <C>_sum</C> คือผลบวกที่ Prisma ใส่ ยอดยังเป็นสตางค์</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="rawGroup"
      />
      <Explain
        id="33-018"
        section={SUMMARY}
        phase="parts"
        title={<>จุดที่ 2: null สองที่</>}
        body={<>แถวที่ไม่ใส่หมวดได้ <C>category: null</C> — โค้ดเติม <C>?? "ไม่ระบุ"</C>; ส่วน <C>_sum</C> ที่ TypeScript บอกว่าอาจเป็น null ก็เติม <C>?? 0</C></>}
        visual={<ReportDesk step="group" highlight="null-line" />}
      />
      <Error
        id="33-019"
        section={SUMMARY}
        phase="watchout"
        title={<>ลืมหาร 100: รายงานบอก 18,500 บาท</>}
        symptom={<>ยอดโตกว่าจริง 100 เท่า</>}
        cause={<><C>totalBaht</C> รับสตางค์มาตรง ๆ</>}
        fix={<>หาร 100 ตอนสร้าง <C>totalBaht</C></>}
        visual={<ReportDesk step="group" highlight="wrong-money" />}
      />
      <Output
        id="33-020"
        section={SUMMARY}
        phase="watchout"
        title={<>ของจริง: ตัวเลขก่อนและหลังหาร</>}
        body={<>18500 กับ 185 ต่างกันที่การหารบรรทัดเดียวใน <C>map</C></>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="divide"
      />

      {/* ---------------- Topic 3: the retelling ---------------- */}
      <Topic id="33-021" section={REPORT} topic="report" title={<>พนักงานเล่าใบสรุปเป็นคำพูด</>} body={<>ตัวเลขมาจากใบสรุป คำพูดมาจากโมเดล — เราฟังผ่านพนักงาน</>} visual={<ReportDesk step="agent" />} />
      <Explain
        id="33-022"
        section={REPORT}
        phase="know"
        title={<>ถามเป็นภาษาไทย ได้รายงานกลับมา</>}
        body={<>ครัว (โมเดล) เลือกบัตร <C>summarize_expenses</C> พนักงาน (agent) รัน tool ให้ แล้วครัวเรียบเรียงผลเป็นคำพูด</>}
        visual={<ReportDesk step="agent" highlight="card" />}
      />
      <Output
        id="33-023"
        section={REPORT}
        phase="know"
        title={<>ใบสรุปเดินทางมาเป็น JSON</>}
        body={<>โมเดลไม่เห็นสมุดและไม่เห็นใบสรุป เห็นแค่ข้อความ JSON ที่ tool คืนมา</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="toolJson"
      />
      <Explain
        id="33-024"
        section={REPORT}
        phase="parts"
        title={<>Part 15 กับ 30 สอน createAgent ไปแล้ว</>}
        body={<><C>model</C>, <C>tools</C>, <C>systemPrompt</C> และอ่านคำตอบด้วย <C>.at(-1)?.text</C>; ที่นี่เอามาใช้กับรายงาน</>}
        visual={<ReportDesk step="agent" highlight="harness" />}
      />
      <Output
        id="33-025"
        section={REPORT}
        phase="parts"
        title={<>ใน state มี 4 ใบ</>}
        body={<>ใน <C>state</C> (<C>result.messages</C>): human → ai ขอ tool (ข้อความว่าง) → tool (JSON) → ai คำตอบ</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="state4"
      />
      <Example
        id="33-026"
        section={REPORT}
        phase="example"
        title={<>ตัวอย่าง: อ่านคำตอบที่ได้</>}
        body={<>จาก <C>result</C> ที่ <C>agent.invoke</C> คืนมา: บรรทัดเดียวที่พิมพ์ใบสุดท้าย — ผลคือตารางภาษาไทยพร้อมยอดรวม</>}
        notice={<>ตัดหมายเหตุท้ายคำตอบออก (…)</>}
        snippet="read"
        lines={[[47, 47]]}
      />
      <Error
        id="33-027"
        section={REPORT}
        phase="watchout"
        title={<>ลืมใส่ tools: ไม่มีใครไปเปิดสมุด</>}
        symptom={<>ได้คำตอบที่ขอยอดจากเราแทน</>}
        cause={<>ไม่มีบัตร = เข้าถึงสมุดไม่ได้เลย</>}
        fix={<>ใส่ <C>tools: [summarizeExpensesTool]</C></>}
        visual={<ReportDesk step="agent" highlight="no-card" />}
      />
      <Output
        id="33-028"
        section={REPORT}
        phase="watchout"
        title={<>ของจริงเมื่อลืม tools</>}
        body={<>โมเดลไม่ได้เดาตัวเลข แต่ก็ไม่ได้รายงาน — มันขอข้อมูลจากเรา</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>}
        snippet="noTools"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="33-029"
        section="Closing"
        title={<>ตัวเลขมาจากไหน</>}
        left={<><B>ใบสรุป</B> ที่ฝ่ายบัญชีบวกให้: 55 / 185 / 85.5</>}
        right={<><B>คำตอบ</B> ที่โมเดลเรียบเรียง: มี 325.50 ที่ใบสรุปไม่มี</>}
        takeaway={<>ใช้คำตอบเป็นคำอธิบาย ใช้ตัวเลขจาก service เป็นหลักฐาน</>}
        visual={<ReportDesk step="agent" highlight="answer" />}
      />
      <Summary
        id="33-030"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ตรวจ input ด้วย <C>safeParse</C> แล้วบอกช่องที่ผิด</>,
          <>อ่าน <C>groupBy</C> + <C>_sum</C> แล้วหาร 100 เป็นบาท</>,
          <>ให้ agent ถือบัตรใบเดียวแล้วอ่านใบสุดท้ายของ state</>,
        ]}
      />
      <Explain
        id="33-031"
        section="Closing"
        title={<>ต่อไป Part 34: ประกอบกราฟเอง</>}
        body={<>agent ที่ใช้มาคือกราฟที่ LangGraph ประกอบให้ Part 34 เปิดฝาให้เราวางสถานีกับลูกศรเอง</>}
        visual={<Flow steps={LATER} />}
      />
      <Sources
        id="33-032"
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
