import { A, B, C, Code, Compare, Cover, Deck, Error, Explain, Output, Sources, Summary, Topic } from '../components';
import { AnswerBox, ReasoningGap, TextFilter, TypeRows } from '../visuals/part-79';
import { listings, meta, outputs, topics } from './part-79.data';

const BLOCKS = 'contentBlocks: เปิดคำตอบดูทีละชิ้น';
const READ = 'อ่านบล็อกให้ถูก';
const OWN = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part79() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="79-001"
        section="Opening"
        title={<>contentBlocks: อ่านคำตอบเป็นบล็อกที่มีชนิด</>}
        body={<>จบ Part นี้คุณเปิดคำตอบดูทีละชิ้นได้ รู้ว่าชิ้นไหนเป็นข้อความ ความคิด หรือใบเบิก และชนิดไหนอ่านช่องไหน</>}
      />
      <Explain
        id="79-002"
        section="Opening"
        title={<>ที่ผ่านมา: .text อ่านได้แค่ข้อความ</>}
        body={<>Part 10 ใช้ <C>.text</C> ได้ข้อความก้อนเดียว แต่ความคิดกับใบเบิกไม่โผล่มาด้วย — เราไม่เห็นว่าคำตอบมีอะไรอยู่ข้างใน</>}
        visual={<TextFilter mode="limit" />}
      />

      {/* ---------------- Topic 1: contentBlocks ---------------- */}
      <Topic
        id="79-003"
        section={BLOCKS}
        topic="blocks"
        title={<>contentBlocks: เปิดคำตอบดูทีละชิ้น</>}
        body={<>ของดิบในกล่อง กับการติดป้ายให้แต่ละชิ้น</>}
        visual={<AnswerBox mode="open" />}
      />
      <Explain
        id="79-004"
        section={BLOCKS}
        phase="know"
        title={<>AIMessage หนึ่งใบมีของหลายอย่างในกล่องเดียว</>}
        body={<><C>content</C> คือของดิบที่ผู้ให้บริการส่งมา อยากอ่านแยกเป็นชิ้นจึงเปิดเป็นบล็อก</>}
        visual={<AnswerBox mode="open" focus="content" />}
      />
      <Explain
        id="79-005"
        section={BLOCKS}
        phase="parts"
        title={<>ชิ้นที่ 1: content เป็นของดิบของผู้ให้บริการ</>}
        body={<>เป็น <C>string</C> หรือ <C>array</C> ก็ได้ โค้ดที่รับหลายเจ้าจึงต้อง narrow ก่อนใช้</>}
        visual={<AnswerBox mode="raw" focus="content" />}
      />
      <Explain
        id="79-006"
        section={BLOCKS}
        phase="parts"
        title={<>ชิ้นที่ 2: contentBlocks ติดป้ายทุกชิ้น</>}
        body={<>เป็นช่องที่แปลงให้ตอนอ่าน คืน <C>array</C> ของบล็อกจาก <C>content</C> และ <C>tool_calls</C> — ไม่ได้แทนที่ <C>content</C></>}
        visual={<AnswerBox mode="open" focus="types" />}
      />
      <Explain
        id="79-007"
        section={BLOCKS}
        phase="parts"
        title={<>ชิ้นที่ 3: .text รวมเฉพาะบล็อกข้อความ</>}
        body={<>กรองบล็อก <C>type</C> <C>text</C> มาต่อกันเป็น <C>string</C> เดียว — ข้อความยังเป็น markdown ตามที่ครัวเขียน</>}
        visual={<TextFilter mode="filter" />}
      />
      <Compare
        id="79-008"
        section={BLOCKS}
        phase="parts"
        title={<>บล็อก บรรทัด และก้อน stream คนละชั้น</>}
        left={<><B>บล็อก</B>: หนึ่งชิ้นของคำตอบ มี <C>type</C></>}
        right={<><B>บรรทัด</B>: ข้อความในบล็อก · <B>ก้อน</B>: จาก stream</>}
        takeaway={<>หนึ่งบล็อกมีหลายบรรทัด; หนึ่งก้อนอาจว่าง</>}
      />
      <Code
        id="79-009"
        section={BLOCKS}
        phase="example"
        title={<>เรียกครั้งเดียวแล้วเปิด contentBlocks</>}
        body={<>เรียก <C>llm.invoke</C> ครั้งเดียว แล้วเปิด <C>contentBlocks</C> ดูว่ามีบล็อกอะไรบ้าง</>}
        snippet="lesson"
        lines={[[13, 15], [18, 19]]}
      />
      <Output
        id="79-010"
        section={BLOCKS}
        phase="example"
        title={<>ผลจริง: บล็อก text ใบเดียว</>}
        body={<>คำตอบสั้น ๆ ไม่มีอะไรนอกจากข้อความ — ข้างในยังเป็น markdown (<C>**391**</C>)</>}
        notice={<>ตัดเนื้อข้อความตรงกลางออก (…)</>}
        snippet="blocks"
      />

      {/* ---------------- Topic 2: reading ---------------- */}
      <Topic
        id="79-011"
        section={READ}
        topic="read"
        title={<>อ่านบล็อกให้ถูก</>}
        body={<>ไล่ทุกบล็อก ไม่ใช่หยิบอันแรก</>}
        visual={<TypeRows />}
      />
      <Explain
        id="79-012"
        section={READ}
        phase="know"
        title={<>เมื่อครัวขอเบิก บล็อกแรกไม่ใช่ข้อความ</>}
        body={<>คำตอบที่มีใบเบิกมีบล็อกเดียว <C>type</C> <C>tool_call</C>; <C>content</C> กับ <C>text</C> ว่างทั้งคู่</>}
      />
      <Output
        id="79-013"
        section={READ}
        phase="know"
        title={<>ผลจริง: ทั้งใบมีแต่ใบเบิก</>}
        body={<><C>contentBlocks</C> มีหนึ่งบล็อก ชื่อ <C>calculate</C> พร้อม <C>args</C> ครบ — <C>text</C> ว่าง</>}
        notice={OWN}
        snippet="toolBlock"
      />
      <Explain
        id="79-014"
        section={READ}
        phase="parts"
        title={<>บล็อก text: อ่านที่ .text</>}
        body={<>ข้อความดิบของบล็อกนั้น — ถ้าอยากได้ข้อความล้วนต้องแปลง markdown เอง</>}
        visual={<TypeRows highlight="text" />}
      />
      <Explain
        id="79-015"
        section={READ}
        phase="parts"
        title={<>บล็อก reasoning: อ่านที่ .reasoning</>}
        body={<>บางผู้ให้บริการส่งความคิดมาเป็นบล็อกชนิดนี้ — ผู้ให้บริการที่เราใช้ไม่ส่ง</>}
        visual={<TypeRows highlight="reasoning" />}
      />
      <Explain
        id="79-016"
        section={READ}
        phase="parts"
        title={<>บล็อก tool_call: อ่าน name กับ args</>}
        body={<><C>args</C> เป็น object แล้ว; <C>function.arguments</C> เป็น string (Part 4)</>}
        visual={<TypeRows highlight="tool" />}
      />
      <Code
        id="79-017"
        section={READ}
        phase="example"
        title={<>ลูปเดียวไล่ทุกบล็อก</>}
        body={<>เช็ก <C>type</C> ก่อน แล้วอ่านช่องให้ตรงชนิด — ใช้ได้ทั้งคำตอบล้วนและคำตอบที่มีใบเบิก</>}
        snippet="readAll"
        lines={[[14, 20]]}
      />
      <Output
        id="79-018"
        section={READ}
        phase="example"
        title={<>ผลจริง: สองคำตอบ สองชนิด</>}
        body={<>คำตอบล้วนได้บล็อก <C>text</C> ใบเดียว; คำตอบที่ขอ tool ได้บล็อก <C>tool_call</C> ใบเดียว</>}
        notice={OWN}
        snippet="readAll"
      />
      <Error
        id="79-019"
        section={READ}
        phase="watchout"
        title={<>หยิบบล็อกแรกเป็นคำตอบ</>}
        symptom={<><C>contentBlocks[0].text</C> เป็น <C>undefined</C></>}
        cause={<>บล็อกแรกเป็น <C>tool_call</C> ไม่มีช่อง <C>text</C></>}
        fix={<>ไล่ทุกบล็อกแล้วเช็ก <C>type</C> ก่อน</>}
      />
      <Output
        id="79-020"
        section={READ}
        phase="watchout"
        title={<>ของจริง: text ว่างทั้งใบ</>}
        body={<>ทั้งใบมีแต่ใบเบิก <C>contentBlocks[0].text</C> จึงเป็น <C>undefined</C></>}
        notice={OWN}
        snippet="firstBlock"
      />
      <Error
        id="79-021"
        section={READ}
        phase="watchout"
        title={<>ความคิดไม่มาเป็นบล็อก</>}
        symptom={<>ไม่เจอบล็อก <C>type</C> <C>reasoning</C></>}
        cause={<>ตัวแปลงตามผู้ให้บริการ (<C>model_provider</C>) ไม่ได้สร้างให้</>}
        fix={<>อ่าน <C>reasoning_content</C> ข้างกล่อง</>}
        visual={<ReasoningGap />}
      />
      <Output
        id="79-022"
        section={READ}
        phase="watchout"
        title={<>ของจริง: ความคิดอยู่นอกกอง</>}
        body={<><C>types</C> มีแต่ <C>text</C>; ช่อง <C>reasoning_content</C> มีข้อความเต็ม</>}
        notice={OWN}
        snippet="noReasoning"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="79-023"
        section="Closing"
        title={<>.text หรือ contentBlocks</>}
        left={<><B>.text</B>: ต้องการแค่ข้อความ</>}
        right={<><B>contentBlocks</B>: ต้องรู้ว่ามีอะไรในคำตอบ</>}
        takeaway={<>เริ่มจาก <C>.text</C> อ่านบล็อกเมื่อต้องแยกชนิด</>}
      />
      <Summary
        id="79-024"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อ่าน <C>contentBlocks</C> ตาม <C>type</C></>,
          <><C>content</C> ดิบ · <C>contentBlocks</C> ติดป้าย</>,
          <>อย่าหยิบบล็อกแรก</>,
          <>ความคิดอาจอยู่นอกกอง</>,
          <>ต่อไป Part 80: mcp-tools</>,
        ]}
      />
      <Sources
        id="79-025"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://docs.langchain.com/oss/javascript/langchain/messages">LangChain docs: Messages — text, content, contentBlocks และรายการบล็อก (docs.langchain.com)</A>,
          <A href="https://github.com/langchain-ai/langchainjs/blob/main/libs/langchain-core/src/messages/base.ts">langchainjs: src/messages/base.ts — get text() และ get contentBlocks() (github.com)</A>,
          <A href="https://github.com/langchain-ai/langchainjs/blob/main/libs/langchain-core/src/messages/ai.ts">langchainjs: src/messages/ai.ts — AIMessage.contentBlocks ต่อ tool_call (github.com)</A>,
          <A href="https://github.com/langchain-ai/langchainjs/blob/main/libs/langchain-core/src/messages/block_translators/deepseek.ts">langchainjs: block_translators/deepseek.ts — reasoning_content เป็นบล็อก reasoning (github.com)</A>,
        ]}
      />
    </Deck>
  );
}
