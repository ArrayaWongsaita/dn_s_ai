import { A, B, C, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { ContentDesk } from '../visuals/part-79';
import { listings, meta, outputs, topics } from './part-79.data';

const BLOCKS = 'contentBlocks: กองของที่ติดป้ายชนิด';
const READ = 'อ่านบล็อกให้ถูก';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const TRIAL = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part79() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="79-001"
        section="Opening"
        title={<>contentBlocks: อ่านคำตอบเป็นบล็อกมีชนิด</>}
        body={<>จบ Part นี้ คุณอ่านคำตอบเป็นบล็อกได้ รู้ว่าบล็อกไหนคือข้อความ ความคิด หรือใบเบิก</>}
      />
      <Explain
        id="79-002"
        section="Opening"
        title={<>ที่ผ่านมาคุณอ่านคำตอบด้วย .text</>}
        body={<><C>text</C> รวมทุกอย่างเป็นข้อความเส้นเดียว บล็อกของความคิดกับใบเบิกจึงไม่โผล่ให้เห็น</>}
        visual={<ContentDesk step="text" highlight="text" />}
      />
      <Explain
        id="79-003"
        section="Opening"
        title={<>ความคิดเคยโผล่ที่ additional_kwargs</>}
        body={<>ใน Part 13 ก้อนที่ <C>text</C> ว่างเพราะครัวคิดไว้ในช่อง <C>reasoning_content</C></>}
        visual={<ContentDesk step="note" highlight="note" />}
      />
      <Explain
        id="79-004"
        section="Opening"
        title={<>คำตอบใบเดียวมีของหลายอย่างได้</>}
        body={<>ในกล่องเดียวอาจมีข้อความ ความคิด และใบเบิกปนกัน — อยากอ่านแยกเป็น<B>บล็อก</B> ชิ้นที่มีป้ายชนิด</>}
        visual={<ContentDesk step="open" />}
      />

      {/* ---------------- Topic 1: contentBlocks ---------------- */}
      <Topic
        id="79-005"
        section={BLOCKS}
        topic="blocks"
        title={<>contentBlocks: กองของที่ติดป้ายชนิด</>}
        body={<>ของดิบในกล่อง กับการเปิดกล่องแล้วติดป้าย</>}
        visual={<ContentDesk step="open" />}
      />
      <Explain
        id="79-006"
        section={BLOCKS}
        phase="know"
        title={<>content คือของดิบที่ครัวแพ็กมา</>}
        body={<>ชนิดคือ <C>string</C> หรือลิสต์บล็อกของผู้ให้บริการนั้น ที่นี่เป็น <C>string</C> เสมอ</>}
        visual={<ContentDesk step="box" highlight="content" />}
      />
      <Output
        id="79-007"
        section={BLOCKS}
        phase="know"
        title={<>ผลจริง: เปิดกล่องได้บล็อกเดียว</>}
        body={<>คำถามเดิมของบทเรียน ได้บล็อก <C>text</C> บล็อกเดียว ที่เหลือคือข้อความทั้งหมดของคำตอบ</>}
        notice={<>ตัดเนื้อข้อความตรงกลางออก (…)</>}
        snippet="blocks"
      />
      <Explain
        id="79-008"
        section={BLOCKS}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นที่ต้องแยกให้ออก</>}
        body={<>ของดิบ กองที่ติดป้าย และข้อความที่หยิบมาใช้</>}
        visual={<Flow steps={['1 content', '2 contentBlocks', '3 text']} />}
      />
      <Explain
        id="79-009"
        section={BLOCKS}
        phase="parts"
        title={<>ชิ้นที่ 1: content เป็นของผู้ให้บริการ</>}
        body={<>โค้ดที่รับหลายเจ้าจึงต้อง narrow ก่อนใช้ เพราะอาจเป็น array ไม่ใช่ <C>string</C></>}
        visual={<ContentDesk step="open" highlight="content" />}
      />
      <Explain
        id="79-010"
        section={BLOCKS}
        phase="parts"
        title={<>ชิ้นที่ 2: contentBlocks มี type ทุกบล็อก</>}
        body={<>เป็น getter ที่แปลงตอนเราอ่าน ไม่ใช่ของที่ครัวส่งมา และไม่แทน <C>content</C></>}
        visual={<ContentDesk step="open" highlight="blocks" />}
      />
      <Explain
        id="79-011"
        section={BLOCKS}
        phase="parts"
        title={<>ชิ้นที่ 3: text เอาแต่บล็อกข้อความ</>}
        body={<><C>text</C> กรองแต่บล็อกชนิด <C>text</C> มาต่อกัน บล็อกไม่ใช่บรรทัด และไม่ใช่ก้อนของ stream (Part 13)</>}
        visual={<ContentDesk step="text" highlight="text" />}
      />
      <Example
        id="79-012"
        section={BLOCKS}
        phase="example"
        title={<>อ่านคำตอบสามทางในบทเรียนเดียว</>}
        body={<>เรียกครั้งเดียวแล้วพิมพ์ <C>text</C>, <C>contentBlocks</C> และ <C>additional_kwargs</C></>}
        notice={<>ผลรันจริงของบทเรียน ตัดข้อความยาวของ reasoning (…)</>}
        snippet="lesson"
        lines={[[19, 22]]}
        highlight={[[22, 22]]}
      />

      {/* ---------------- Topic 2: reading ---------------- */}
      <Topic
        id="79-013"
        section={READ}
        topic="read"
        title={<>อ่านบล็อกให้ถูก</>}
        body={<>ไล่ทุกบล็อก ไม่ใช่หยิบอันแรก</>}
        visual={<ContentDesk step="read" />}
      />
      <Explain
        id="79-014"
        section={READ}
        phase="know"
        title={<>บล็อกแรกไม่จำเป็นต้องเป็นข้อความ</>}
        body={<>เมื่อครัวขอเบิก tool บล็อกเดียวที่ได้คือใบเบิก ไม่มีข้อความอยู่ในนั้นเลย</>}
        visual={<ContentDesk step="read" highlight="tool" />}
      />
      <Output
        id="79-015"
        section={READ}
        phase="know"
        title={<>ผลจริง: บล็อกเดียวที่เป็นใบเบิก</>}
        body={<><C>content</C> กับ <C>text</C> ว่างทั้งคู่ ใบเบิกอยู่ในบล็อกเดียวที่ได้</>}
        notice={TRIAL}
        snippet="toolBlock"
      />
      <Explain
        id="79-016"
        section={READ}
        phase="parts"
        title={<>ต่อไป: 3 ชนิดที่เจอบ่อยและช่องของมัน</>}
        body={<>ข้อความ ความคิด ใบเบิก แต่ละชนิดอ่านคนละช่อง</>}
        visual={<Flow steps={['1 text', '2 reasoning', '3 tool_call']} />}
      />
      <Explain
        id="79-017"
        section={READ}
        phase="parts"
        title={<>บล็อก text: อ่านที่ .text</>}
        body={<>ข้อความดิบของบล็อก ยังมี markdown ติดมาด้วย (<C>**391**</C>) ไม่ได้แปลงให้</>}
        visual={<ContentDesk step="read" highlight="text" />}
      />
      <Explain
        id="79-018"
        section={READ}
        phase="parts"
        title={<>บล็อก reasoning: อ่านที่ .reasoning</>}
        body={<>บางผู้ให้บริการส่งความคิดมาเป็นบล็อกชนิด reasoning — ของ gateway เราไม่ส่ง</>}
        visual={<ContentDesk step="read" highlight="reasoning" />}
      />
      <Explain
        id="79-019"
        section={READ}
        phase="parts"
        title={<>บล็อก tool_call: name กับ args</>}
        body={<>เหมือน <C>tool_calls</C> ของ Part 12 — <C>args</C> เป็น object (ต่างจาก <C>function.arguments</C> ที่เป็น string ใน Part 4)</>}
        visual={<ContentDesk step="read" highlight="tool" />}
      />
      <Example
        id="79-020"
        section={READ}
        phase="example"
        title={<>อ่านทุกบล็อกด้วยลูปเดียว</>}
        body={<>ในลูปเดียว ไล่ทุกบล็อกแล้วถาม <C>type</C> ก่อนอ่านช่อง ใช้ได้ทั้งคำตอบล้วนและใบเบิก</>}
        notice={TRIAL}
        snippet="readAll"
        lines={[[16, 19]]}
      />
      <Explain
        id="79-021"
        section={READ}
        phase="watchout"
        title={<>ต่อไป: 2 จุดที่ทำให้อ่านพลาด</>}
        body={<>อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="79-022"
        section={READ}
        phase="watchout"
        title={<>หยิบบล็อกแรกเป็นคำตอบ</>}
        symptom={<>ได้ <C>undefined</C></>}
        cause={<>บล็อกแรกเป็น <C>tool_call</C> ไม่มีช่อง <C>text</C></>}
        fix={<>ไล่ทุกบล็อกแล้วเช็ก <C>type</C> ก่อน</>}
        visual={<ContentDesk step="read" highlight="first" danger />}
      />
      <Output
        id="79-023"
        section={READ}
        phase="watchout"
        title={<>ของจริง: text ว่างทั้งใบ</>}
        body={<>ทั้งใบมีแต่ใบเบิก ไม่มีบล็อก <C>text</C> ให้อ่าน</>}
        notice={TRIAL}
        snippet="firstBlock"
      />
      <Error
        id="79-024"
        section={READ}
        phase="watchout"
        title={<>ความคิดไม่มาเป็นบล็อก</>}
        symptom={<>หา <C>type</C> reasoning ไม่เจอ</>}
        cause={<>ตัวแปลงของ LangChain ตามชื่อผู้ให้บริการที่ติดป้ายไม่ได้ใส่มา</>}
        fix={<>อ่าน <C>reasoning_content</C> ข้างกล่องด้วย</>}
        visual={<ContentDesk step="note" highlight="note" danger />}
      />
      <Output
        id="79-025"
        section={READ}
        phase="watchout"
        title={<>ของจริง: ความคิดอยู่นอกกอง</>}
        body={<><C>types</C> มีแต่ <C>text</C> แต่ช่อง <C>reasoning_content</C> มีข้อความเต็ม</>}
        notice={TRIAL}
        snippet="noReasoning"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="79-026"
        section="Closing"
        title={<>.text หรือ contentBlocks</>}
        left={<><B>.text</B>: ต้องการแค่ข้อความ</>}
        right={<><B>contentBlocks</B>: ต้องรู้ว่ามีอะไรในคำตอบ</>}
        takeaway={<>เริ่มจาก <C>.text</C> อ่านบล็อกเมื่อต้องแยกชนิด</>}
        visual={<ContentDesk step="text" highlight="text" />}
      />
      <Summary
        id="79-027"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>อ่านบล็อกตามชนิด ไม่ใช่หยิบบล็อกแรก</>,
          <><C>content</C> เป็นของดิบของผู้ให้บริการ</>,
          <>ระวัง: ตัวแปลงของ LangChain อาจไม่ทำบล็อกให้ทุกอย่าง (ดูโน้ตข้างกล่องด้วย)</>,
          <>ต่อไป Part 80: mcp-tools</>,
        ]}
      />
      <Sources
        id="79-028"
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
