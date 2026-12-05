import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Flow, Output, Sources, Summary, Topic } from '../components';
import { McpDesk, Stack } from '../visuals/part-80';
import { listings, meta, outputs, topics } from './part-80.data';

const MCP = 'MCP: ร้านข้างเคียงที่ประกาศรายการบัตร';
const CLIENT = 'client: เปิด อ่าน เรียก ปิด';
const WRAP = 'ห่อให้ agent ใช้';
const WATCH = ['อาการ', 'สาเหตุ', 'วิธีแก้'];
const OWN = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part80() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="80-001"
        section="Opening"
        title={<>MCP: tool จากเซิร์ฟเวอร์อื่น</>}
        body={<>จบ Part นี้ คุณต่อ agent เข้ากับ MCP server, อ่านรายการบัตร, ห่อให้ agent ใช้ และปิด connection ได้</>}
      />
      <Explain
        id="80-002"
        section="Opening"
        title={<>ที่ผ่านมา: บัตร tool อยู่ในโปรเซสเรา</>}
        body={<>Part 12/15/16: <C>tool()</C> + <C>createAgent</C> — ทุกใบอยู่ในโปรเซสเรา ฟังก์ชันรันที่นี่ ไม่ได้อยู่ที่อื่น</>}
        visual={<McpDesk step="deck" />}
      />

      {/* ---------------- Topic 1: MCP ---------------- */}
      <Topic
        id="80-003"
        section={MCP}
        topic="mcp"
        title={<>MCP: ร้านข้างเคียงที่ประกาศรายการบัตร</>}
        body={<>บัตร tool อยู่ที่อื่น และประกาศตัวเองด้วยมาตรฐานเดียว</>}
        visual={<McpDesk step="two" />}
      />
      <Explain
        id="80-004"
        section={MCP}
        phase="know"
        title={<>MCP ไม่ใช่ไลบรารี</>}
        body={<>protocol = สัญญากลาง: server ประกาศบัตร (ชื่อ/คำอธิบาย/inputSchema); client อ่านแล้วเรียก; server เดียวใช้ได้หลายแอป</>}
        visual={<McpDesk step="two" highlight="list" />}
      />
      <Code
        id="80-005"
        section={MCP}
        phase="know"
        title={<>ฝั่ง server: ประกาศบัตร</>}
        body={<><C>McpServer</C> + <C>registerTool</C>: ชื่อ, คำอธิบาย, inputSchema (zod) และฟังก์ชันที่รันจริง — ตัวอย่างคือ <C>add</C></>}
        snippet="mathServer"
        lines={[[17, 26]]}
      />
      <Explain
        id="80-006"
        section={MCP}
        phase="parts"
        title={<>ต่อไป: 3 ชิ้นของ MCP</>}
        body={<>server, client และท่อที่สองฝั่งคุยกัน</>}
        visual={<Stack steps={['1 server', '2 client', '3 transport (stdio)']} />}
      />
      <Explain
        id="80-007"
        section={MCP}
        phase="parts"
        title={<>ชิ้นที่ 1: server ถือบัตร</>}
        body={<>โปรแกรมแยกอีกตัว เปิด <C>McpServer</C> แล้ว <C>registerTool</C> — tool รันในโปรเซสของ server</>}
        visual={<McpDesk step="two" highlight="server" />}
      />
      <Explain
        id="80-008"
        section={MCP}
        phase="parts"
        title={<>ชิ้นที่ 2: client ในโปรเซสเรา</>}
        body={<><C>new Client({'{ name, version }'})</C> เป็นปากทางของเรา: <C>connect</C>, <C>listTools</C>, <C>callTool</C> — หนึ่ง client ต่อหนึ่ง server</>}
        visual={<McpDesk step="two" highlight="client" />}
      />
      <Explain
        id="80-009"
        section={MCP}
        phase="parts"
        title={<>ชิ้นที่ 3: stdio คือลูกโพรเซส</>}
        body={<><C>StdioClientTransport</C> เปิด server เป็นลูกโพรเซส; คุยด้วย JSON-RPC (JSON ทีละบรรทัด) ทาง stdin/stdout</>}
        visual={<McpDesk step="stdio" highlight="pipe" />}
      />
      <Code
        id="80-010"
        section={MCP}
        phase="example"
        title={<>ต่อแล้วอ่านรายการบัตรจริง</>}
        body={<>connect → listTools → พิมพ์ชื่อกับคำอธิบายของทุกบัตร</>}
        snippet="listClient"
        lines={[[4, 12]]}
      />
      <Output
        id="80-011"
        section={MCP}
        phase="example"
        title={<>ผลจริง: add กับ multiply</>}
        body={<>listTools พิมพ์สองบรรทัดตามที่ server ประกาศ</>}
        notice={OWN}
        snippet="listClient"
      />
      <Explain
        id="80-012"
        section={MCP}
        phase="watchout"
        title={<>ต่อไป: จุดที่พลาดฝั่ง server</>}
        body={<>1 เรื่อง: ทำท่อ protocol สกปรก — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="80-013"
        section={MCP}
        phase="watchout"
        title={<>console.log ใน server = ขยะในท่อ</>}
        symptom={<>transport ฟ้อง <C>... is not valid JSON</C></>}
        cause={<>stdout คือช่อง JSON-RPC</>}
        fix={<>log ทาง <C>console.error</C></>}
        visual={<McpDesk step="stdio" fault="stdout" />}
      />
      <Output
        id="80-014"
        section={MCP}
        phase="watchout"
        title={<>ของจริง: transport ฟ้องว่าอ่านไม่ได้</>}
        body={<>บรรทัด console.log ถูกอ่านเป็น JSON ไม่ได้ — จึงถูกทิ้ง; คำขอยังผ่าน</>}
        notice={OWN}
        snippet="stdoutNoise"
      />

      {/* ---------------- Topic 2: client ---------------- */}
      <Topic
        id="80-015"
        section={CLIENT}
        topic="client"
        title={<>client: เปิด อ่าน เรียก ปิด</>}
        body={<>สี่จังหวะของทุกการใช้งาน</>}
        visual={<McpDesk step="beats" />}
      />
      <Explain
        id="80-016"
        section={CLIENT}
        phase="know"
        title={<>client มีสี่จังหวะ</>}
        body={<><C>connect</C> เปิดลูกโพรเซส → <C>listTools</C> อ่านรายการบัตร → <C>callTool</C> ส่งใบเบิก → <C>close</C> ปิดลูก</>}
        visual={<McpDesk step="beats" highlight="all" />}
      />
      <Explain
        id="80-017"
        section={CLIENT}
        phase="parts"
        title={<>ต่อไป: 4 จังหวะของ client</>}
        body={<>เปิด, อ่าน, เรียก, ปิด — ทีละจังหวะ</>}
        visual={<Stack steps={['1 เปิดช่อง', '2 อ่านบัตร', '3 ส่งใบเบิก', '4 ปิดช่อง']} />}
      />
      <Explain
        id="80-018"
        section={CLIENT}
        phase="parts"
        title={<>จังหวะ 1: connect ก่อนทุกอย่าง</>}
        body={<><C>await client.connect(transport)</C> เปิดลูกโพรเซสและจับมือกัน; ยังไม่ connect = <C>Not connected</C></>}
        visual={<McpDesk step="stdio" highlight="valve" />}
      />
      <Output
        id="80-019"
        section={CLIENT}
        phase="parts"
        title={<>listTools คืนอะไร</>}
        body={<>array ของบัตร: <C>name</C>, <C>description</C>, <C>inputSchema</C>; <C>add</C> รับ <C>a</C>, <C>b</C></>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดบางบรรทัด (…)</>}
        snippet="listToolsJson"
      />
      <Explain
        id="80-020"
        section={CLIENT}
        phase="parts"
        title={<>จังหวะ 3: callTool ส่งใบเบิก</>}
        body={<>ส่ง <C>{'{ name, arguments }'}</C>; ได้ <C>{'{ content: [...] }'}</C> — ข้อความอยู่ใน <C>content[0].text</C> ไม่ใช่ string</>}
        visual={<McpDesk step="call" highlight="result" />}
      />
      <Explain
        id="80-021"
        section={CLIENT}
        phase="parts"
        title={<>จังหวะ 4: close คืนลูกโพรเซส</>}
        body={<><C>await client.close()</C> ปิด stdin แล้วรอลูกโพรเซสจบ; ไม่ปิด = โปรเซสเราไม่จบ</>}
        visual={<McpDesk step="close" highlight="hatch" />}
      />
      <Code
        id="80-022"
        section={CLIENT}
        phase="example"
        title={<>วงจรเต็ม: เรียก add ตรง ๆ</>}
        body={<>transport สร้างแบบเดียวกับตัวอย่างแรกของหัวข้อนี้; นี่คือ callTool กับ close</>}
        snippet="callClient"
        lines={[[8, 15]]}
      />
      <Output
        id="80-023"
        section={CLIENT}
        phase="example"
        title={<>ผลจริง: callTool คืน content</>}
        body={<>callTool คืน <C>content</C> เป็น array ของ block; ถ้าทำไม่ได้มี <C>isError: true</C></>}
        notice={OWN}
        snippet="callClient"
      />
      <Explain
        id="80-024"
        section={CLIENT}
        phase="watchout"
        title={<>ต่อไป: สองจังหวะที่ลืม</>}
        body={<>ลืม connect กับลืม close — อาการต่างกัน</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="80-025"
        section={CLIENT}
        phase="watchout"
        title={<>ลืม connect: Not connected</>}
        symptom={<>ได้ <C>Error: Not connected</C></>}
        cause={<>ยังไม่ได้ connect</>}
        fix={<><C>await connect(transport)</C> ก่อน</>}
        visual={<McpDesk step="stdio" fault="closed" />}
      />
      <Error
        id="80-026"
        section={CLIENT}
        phase="watchout"
        title={<>ลืม close: เหมือนลืม end() ของ Part 21</>}
        symptom={<>งานจบแล้วแต่ค้าง</>}
        cause={<>ลูกโพรเซสยังเปิดอยู่</>}
        fix={<><C>await client.close()</C> ใน finally</>}
        visual={<McpDesk step="close" fault="hang" />}
      />
      <Output
        id="80-027"
        section={CLIENT}
        phase="watchout"
        title={<>ของจริง: ค้างหลัง 10 วินาที</>}
        body={<>งานพิมพ์ครบแล้ว แต่ยังต้อง kill เอง</>}
        notice={OWN}
        snippet="noClose"
      />

      {/* ---------------- Topic 3: wrap ---------------- */}
      <Topic
        id="80-028"
        section={WRAP}
        topic="wrap"
        title={<>ห่อให้ agent ใช้</>}
        body={<>คัดลอกรายการบัตรเป็นบัตรของเรา — โมเดลเห็นแค่บัตร</>}
        visual={<McpDesk step="wrap" />}
      />
      <Explain
        id="80-029"
        section={WRAP}
        phase="know"
        title={<>agent ไม่เห็นรายการบัตรของ server</>}
        body={<><C>createAgent</C> เห็นแค่ tools array ที่เราส่ง; <C>listTools</C> ไม่ได้ใส่อะไรให้โมเดล — ต้องห่อเป็น <C>tool()</C></>}
        visual={<McpDesk step="wrap" highlight="deck" />}
      />
      <Code
        id="80-030"
        section={WRAP}
        phase="know"
        title={<>ใบที่ห่อ: tool() หนึ่งใบ</>}
        body={<>ฟังก์ชันข้างในเรียก <C>client.callTool</C>; อาร์กิวเมนต์ที่สองมี name/description/schema</>}
        snippet="lesson"
        lines={[[40, 48]]}
      />
      <Explain
        id="80-031"
        section={WRAP}
        phase="parts"
        title={<>ต่อไป: 4 ชิ้นของบัตรใบนี้</>}
        body={<>ชื่อ, คำอธิบาย, schema และตัวฟังก์ชัน</>}
        visual={<Stack steps={['1 name', '2 description', '3 schema', '4 function']} />}
      />
      <Explain
        id="80-032"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 1: name ที่โมเดลเห็น</>}
        body={<><C>mcp_add</C> — โมเดลเขียนชื่อนี้ในใบเบิก; ต้องไม่ซ้ำกับบัตรใบอื่นในกอง</>}
        visual={<McpDesk step="wrap" highlight="name" />}
      />
      <Explain
        id="80-033"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 2: description ที่โมเดลใช้เลือก</>}
        body={<>บอกว่าทำอะไรและเมื่อไรใช้ — คำอธิบายของ server ไม่ถูกคัดลอกมาให้</>}
        visual={<McpDesk step="wrap" highlight="description" />}
      />
      <Explain
        id="80-034"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 3: schema ที่โมเดลต้องกรอก</>}
        body={<><C>z.object({'{ a, b }'})</C> — ควรตรงกับ <C>inputSchema</C> ของ server; ไม่ตรง = server ปฏิเสธ</>}
        visual={<McpDesk step="wrap" highlight="schema" />}
      />
      <Explain
        id="80-035"
        section={WRAP}
        phase="parts"
        title={<>ชิ้นที่ 4: ฟังก์ชันที่ข้ามไปรัน</>}
        body={<><C>await client.callTool({'{ name: "add", arguments: { a, b } }'})</C> แล้วคืน <C>JSON.stringify(result.content)</C></>}
        visual={<McpDesk step="call" highlight="hatch" />}
      />
      <Example
        id="80-036"
        section={WRAP}
        phase="example"
        title={<>agent เรียก mcp_add จริง</>}
        body={<>คำถาม 128 + 372 → โมเดลเขียนใบเบิก → wrapper เรียก server</>}
        snippet="lesson"
        lines={[[56, 66]]}
      />
      <Explain
        id="80-037"
        section={WRAP}
        phase="watchout"
        title={<>ต่อไป: ชื่อสองชื่อ</>}
        body={<>ชื่อบนบัตรกับชื่อในรายการบัตรไม่เหมือนกัน — อ่านแบบ อาการ → สาเหตุ → วิธีแก้</>}
        visual={<Flow steps={WATCH} />}
      />
      <Error
        id="80-038"
        section={WRAP}
        phase="watchout"
        title={<>เอา mcp_add ไปเรียก server: ไม่พบ tool</>}
        symptom={<>ได้ <C>isError</C> 'Tool mcp_add not found'</>}
        cause={<>server รู้จัก <C>add</C></>}
        fix={<>บัตร <C>mcp_add</C>, callTool <C>add</C></>}
        visual={<McpDesk step="wrap" fault="names" />}
      />
      <Output
        id="80-039"
        section={WRAP}
        phase="watchout"
        title={<>ของจริง: tool พัง แต่คำตอบดูปกติ</>}
        body={<>agent ได้ error แล้วคำนวณเอง — ถ้าไม่ดู tool result จะไม่รู้</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo); ตัดตรงกลาง (…)</>}
        snippet="wrongName"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="80-040"
        section="Closing"
        title={<>บัตรธรรมดา กับบัตร MCP</>}
        left={<><B>tool()</B> ในไฟล์เรา — รันในโปรเซสเรา</>}
        right={<><B>MCP</B> — รันที่ server อีกโปรเซส</>}
        takeaway={<>โมเดลเห็นเป็นบัตรเหมือนกัน</>}
      />
      <Summary
        id="80-041"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ต่อ client ผ่าน stdio</>,
          <>อ่าน <C>listTools</C></>,
          <><C>callTool</C> แล้วอ่าน <C>content</C></>,
          <>ห่อ <C>tool()</C> ให้ agent</>,
          <>ปิดด้วย <C>close()</C></>,
          <>ต่อไป Part 81: RAG citations</>,
        ]}
      />
      <Sources
        id="80-042"
        section="Closing"
        title={<>แหล่งอ้างอิง</>}
        items={[
          <A href="https://modelcontextprotocol.io/docs/getting-started/intro">MCP docs: What is MCP? (modelcontextprotocol.io)</A>,
          <A href="https://modelcontextprotocol.io/docs/concepts/architecture">MCP docs: Architecture overview (modelcontextprotocol.io)</A>,
          <A href="https://modelcontextprotocol.io/docs/concepts/tools">MCP docs: Tools (modelcontextprotocol.io)</A>,
          <A href="https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio">MCP spec: stdio transport (modelcontextprotocol.io)</A>,
          <A href="https://github.com/modelcontextprotocol/typescript-sdk/blob/v1.x/docs/client.md">TypeScript SDK v1 docs: Client (github.com/modelcontextprotocol/typescript-sdk)</A>,
        ]}
      />
    </Deck>
  );
}
