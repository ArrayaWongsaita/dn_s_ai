import { A, B, C, Code, Compare, Cover, Deck, Error, Example, Explain, Objectives, Output, Sources, Summary, Topic } from '../components';
import { Beats, Card, ServerOut, Shops } from '../visuals/part-80';
import { listings, meta, outputs, topics } from './part-80.data';

const MCP = 'MCP: บัตรที่ประกาศจากโปรเซสอื่น';
const CLIENT = 'client: เปิด อ่าน เรียก ปิด';
const WRAP = 'wrap: ห่อบัตรให้ agent ใช้';
const PROBE = <>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo)</>;

export default function Part80() {
  return (
    <Deck meta={meta} diagrams={{}} listings={listings} outputs={outputs} topics={topics}>
      {/* ---------------- Opening ---------------- */}
      <Cover
        id="80-001"
        section="Opening"
        title={<>MCP: tool จากเซิร์ฟเวอร์อื่น</>}
        body={<>จบ Part นี้ คุณต่อ agent เข้ากับ MCP server ที่อยู่อีกโปรเซส อ่านรายการ tool ของมัน และห่อให้ agent เรียกได้</>}
      />
      <Explain
        id="80-002"
        section="Opening"
        title={<>ที่ผ่านมา บัตร tool อยู่ในโปรเซสเรา</>}
        body={<>Part 12/15/16: <C>tool()</C> ผูกชื่อเข้ากับฟังก์ชันที่รันในโปรแกรมเดียวกับ agent — ถ้า tool ตัวนั้นอยู่ที่โปรแกรมอื่นล่ะ</>}
        visual={<Shops step="deck" />}
      />
      <Objectives
        id="80-003"
        section="Opening"
        title={<>จบ Part นี้คุณทำได้</>}
        items={[<>MCP แก้ปัญหาอะไร</>, <>ต่อ server ด้วย stdio</>, <>อ่านรายการบัตรและเรียก</>, <>ห่อให้ agent เรียก</>, <>ปิดให้โปรเซสจบ</>]}
      />

      {/* ---------------- Topic 1: MCP ---------------- */}
      <Topic
        id="80-004"
        section={MCP}
        topic="mcp"
        title={<>MCP: บัตรที่ประกาศจากโปรเซสอื่น</>}
        body={<>โปรแกรมอื่นมี tool ของมัน และบอกเราว่ามีอะไรบ้าง</>}
        visual={<Shops step="server" />}
      />
      <Explain
        id="80-005"
        section={MCP}
        phase="know"
        title={<>tool หลายตัวอยู่คนละโปรแกรมกับเรา</>}
        body={<>เช่น tool ของ GitHub หรือของฐานข้อมูล ถ้าไม่มีมาตรฐาน แต่ละคู่โปรแกรมต้องเขียนโค้ดคุยกันเอง MCP จึงเกิดมา</>}
      />
      <Explain
        id="80-006"
        section={MCP}
        phase="know"
        title={<>MCP คือสัญญากลาง ไม่ใช่ไลบรารี</>}
        body={<>server ประกาศบัตรของมัน (ชื่อ · คำอธิบาย · inputSchema) client อ่านบัตรแล้วเรียก — server เดียวใช้ได้หลายแอป</>}
        visual={<Card whose="server" />}
      />
      <Code
        id="80-007"
        section={MCP}
        phase="know"
        title={<>ฝั่ง server: ประกาศบัตรด้วย registerTool</>}
        body={<><C>McpServer</C> คือตัว server; <C>registerTool</C> รับชื่อ คำอธิบาย inputSchema และฟังก์ชันที่รันจริง</>}
        snippet="mathServer"
        lines={[[17, 26]]}
      />
      <Explain
        id="80-008"
        section={MCP}
        phase="parts"
        title={<>ชิ้นที่ 1: MCP server ถือบัตร</>}
        body={<>โปรแกรมแยกอีกตัว เปิด <C>McpServer</C> แล้วประกาศบัตร — ฟังก์ชันของมันรันในโปรเซสของ server</>}
        visual={<Shops step="server" highlight="server" />}
      />
      <Explain
        id="80-009"
        section={MCP}
        phase="parts"
        title={<>ชิ้นที่ 2: client อยู่ในโปรเซสเรา</>}
        body={<><C>new Client({'{ name, version }'})</C> เป็นปากทางของเรา: connect · listTools · callTool — หนึ่ง client ต่อหนึ่ง server</>}
        visual={<Shops step="server" highlight="client" />}
      />
      <Explain
        id="80-010"
        section={MCP}
        phase="parts"
        title={<>ชิ้นที่ 3: transport เปิด server เป็นลูกโปรเซส</>}
        body={<><C>StdioClientTransport</C> สั่งรัน server เป็นลูกโปรเซส แล้วคุยกันด้วย JSON-RPC ทาง stdin/stdout</>}
        visual={<Shops step="pipe" highlight="pipe" />}
      />
      <Code
        id="80-011"
        section={MCP}
        phase="example"
        title={<>ต่อแล้วอ่านรายการบัตร</>}
        body={<>transport ชี้ไปที่ math-server — ที่เหลือคือ connect, listTools แล้วพิมพ์ผล</>}
        snippet="listClient"
        lines={[[4, 12]]}
        highlight={[[10, 10]]}
      />
      <Output
        id="80-012"
        section={MCP}
        phase="example"
        title={<>ผลจริง: สองบัตรที่ server ประกาศ</>}
        body={<>client อ่านได้สองใบตามที่ server เขียนไว้ ไม่ต้องรู้ว่าข้างในทำอะไร</>}
        notice={PROBE}
        snippet="listClient"
      />
      <Error
        id="80-013"
        section={MCP}
        phase="watchout"
        title={<>console.log ใน server ทำให้ท่อเสีย</>}
        symptom={<>transport ฟ้อง <C>is not valid JSON</C></>}
        cause={<>stdout คือช่อง JSON-RPC ไม่ใช่ที่พิมพ์ log</>}
        fix={<>log ด้วย <C>console.error</C> ซึ่งออกทาง stderr</>}
        visual={<ServerOut />}
      />
      <Output
        id="80-014"
        section={MCP}
        phase="watchout"
        title={<>ผลจริง: transport ทิ้งบรรทัดที่อ่านไม่ได้</>}
        body={<>คำขอยังผ่านและได้ 500 — ถ้า log ยาวกว่านี้ protocol อาจพังทั้งเส้น</>}
        notice={PROBE}
        snippet="stdoutNoise"
      />

      {/* ---------------- Topic 2: client ---------------- */}
      <Topic
        id="80-015"
        section={CLIENT}
        topic="client"
        title={<>client: เปิด อ่าน เรียก ปิด</>}
        body={<>หนึ่งการใช้งานมีสี่จังหวะ เรียงกันเสมอ</>}
        visual={<Beats />}
      />
      <Explain
        id="80-016"
        section={CLIENT}
        phase="know"
        title={<>สี่จังหวะของ client</>}
        body={<><C>connect</C> เปิดลูกโพรเซส · <C>listTools</C> อ่านบัตร · <C>callTool</C> ส่งใบเบิก · <C>close</C> ปิดลูกโพรเซส</>}
        visual={<Beats on="all" />}
      />
      <Explain
        id="80-017"
        section={CLIENT}
        phase="parts"
        title={<>listTools: อ่านบัตรทั้งกอง</>}
        body={<>ได้ array ของบัตรสามช่อง: name · description · inputSchema — schema คือรายการ argument ที่บัตรรับ</>}
        visual={<Beats on={1} />}
      />
      <Output
        id="80-018"
        section={CLIENT}
        phase="parts"
        title={<>บัตรของ add</>}
        body={<>inputSchema คือ JSON Schema: properties = ชื่อ argument, required = ตัวที่ต้องส่ง</>}
        notice={<>ผลจริง · ตัดบางช่องและบัตร multiply</>}
        snippet="listToolsJson"
      />
      <Explain
        id="80-019"
        section={CLIENT}
        phase="parts"
        title={<>callTool: ส่งใบเบิก แล้วรับ content</>}
        body={<>ส่ง <C>{'{ name, arguments }'}</C> ได้ <C>{'{ content: [...] }'}</C> — ข้อความอยู่ใน <C>content[0].text</C> ไม่ใช่ string</>}
        visual={<Beats on={2} />}
      />
      <Explain
        id="80-020"
        section={CLIENT}
        phase="parts"
        title={<>close: ปิดลูกโพรเซสให้จบ</>}
        body={<><C>await client.close()</C> ปิด stdin แล้วรอลูกโพรเซสจบ — ไม่ปิดแล้วโปรเซสเราจะค้าง</>}
        visual={<Beats on={3} />}
      />
      <Example
        id="80-021"
        section={CLIENT}
        phase="example"
        title={<>วงจรเต็ม: เรียก add แล้วปิด</>}
        body={<>transport เดียวกับตัวอย่างก่อน; ส่งใบเบิกด้วยชื่อ add แล้วพิมพ์ผลทั้งก้อน</>}
        snippet="callClient"
        lines={[[8, 15]]}
        highlight={[[10, 10]]}
      />
      <Error
        id="80-022"
        section={CLIENT}
        phase="watchout"
        title={<>ลืม connect: Not connected</>}
        symptom={<>ทุกคำสั่งพังด้วย <C>Not connected</C></>}
        cause={<>ยังไม่ได้ต่อ client เข้ากับ transport</>}
        fix={<><C>await client.connect(transport)</C> ก่อน</>}
        visual={<Beats off={0} />}
      />
      <Output
        id="80-023"
        section={CLIENT}
        phase="watchout"
        title={<>ผลจริง: callTool ก่อน connect</>}
        body={<>ไม่มีอะไรถูกส่งไปที่ server — client ยังไม่รู้จักลูกโพรเซสของมัน</>}
        notice={PROBE}
        snippet="noConnect"
      />
      <Error
        id="80-024"
        section={CLIENT}
        phase="watchout"
        title={<>ลืม close: โปรเซสไม่จบ</>}
        symptom={<>งานเสร็จแต่ terminal ไม่คืน prompt</>}
        cause={<>ลูกโพรเซสยังเปิดอยู่ เพราะ stdin ไม่ถูกปิด</>}
        fix={<><C>await client.close()</C> ใน finally</>}
        visual={<Beats off={3} />}
      />
      <Output
        id="80-025"
        section={CLIENT}
        phase="watchout"
        title={<>ผลจริง: ค้างหลัง 10 วินาที</>}
        body={<>พิมพ์ผลครบแล้ว แต่ต้องกด Ctrl+C เอง — เหมือนลืม <C>end()</C> ของ Part 21</>}
        notice={PROBE}
        snippet="noClose"
      />

      {/* ---------------- Topic 3: wrap ---------------- */}
      <Topic
        id="80-026"
        section={WRAP}
        topic="wrap"
        title={<>wrap: ห่อบัตรให้ agent ใช้</>}
        body={<>คัดลอกบัตรของ server มาเป็นบัตรของเรา แล้วให้ฟังก์ชันไปส่งใบเบิก</>}
        visual={<Shops step="copy" />}
      />
      <Explain
        id="80-027"
        section={WRAP}
        phase="know"
        title={<>agent เห็นแค่กองบัตรที่เราส่งไป</>}
        body={<><C>createAgent</C> ไม่รู้จัก client — <C>listTools</C> ไม่ได้เพิ่มอะไรลงกองบัตร เราจึงห่อเองด้วย <C>tool()</C></>}
        visual={<Shops step="copy" highlight="deck" />}
      />
      <Code
        id="80-028"
        section={WRAP}
        phase="parts"
        title={<>ฟังก์ชัน: เรียก callTool ด้วยชื่อของ server</>}
        body={<>ข้างในขอ <C>add</C> ตามชื่อที่ server ประกาศ แล้วคืน <C>JSON.stringify(result.content)</C></>}
        snippet="lesson"
        lines={[[40, 48]]}
        highlight={[[43, 43]]}
      />
      <Code
        id="80-029"
        section={WRAP}
        phase="parts"
        title={<>อาร์กิวเมนต์ที่สอง: บัตรที่โมเดลเห็น</>}
        body={<>name · description · schema — สามช่องนี้คือสิ่งที่ครัวอ่านก่อนเขียนใบเบิก</>}
        snippet="lesson"
        lines={[[49, 54]]}
      />
      <Explain
        id="80-030"
        section={WRAP}
        phase="parts"
        title={<>name: ชื่อที่โมเดลเขียนบนใบเบิก</>}
        body={<><C>mcp_add</C> ต้องไม่ซ้ำกับบัตรใบอื่นในกอง — server ไม่เคยเห็นชื่อนี้</>}
        visual={<Card whose="ours" focus="name" />}
      />
      <Explain
        id="80-031"
        section={WRAP}
        phase="parts"
        title={<>description: ครัวใช้เลือกบัตร</>}
        body={<>บอกว่าทำอะไรและเมื่อไรควรใช้ — คำอธิบายของ server ไม่ได้ถูกคัดลอกมาด้วย</>}
        visual={<Card whose="ours" focus="description" />}
      />
      <Explain
        id="80-032"
        section={WRAP}
        phase="parts"
        title={<>schema: ต้องตรงกับ inputSchema</>}
        body={<><C>z.object({'{ a: z.number(), b: z.number() }'})</C> — ไม่ตรงเมื่อไร server จะปฏิเสธ argument</>}
        visual={<Card whose="ours" focus="inputSchema" />}
      />
      <Explain
        id="80-033"
        section={WRAP}
        phase="parts"
        title={<>function: คืนข้อความที่ครัวอ่านต่อได้</>}
        body={<><C>result.content</C> เป็น array ของ block — ที่นี่แปลงทั้งก้อนเป็น string แล้วคืนเลย</>}
      />
      <Code
        id="80-034"
        section={WRAP}
        phase="example"
        title={<>เสียบบัตรใบนั้นเข้ากองของ agent</>}
        body={<>กองบัตรมีใบเดียว; systemPrompt บอกครัวว่าอย่างไรควรใช้ <C>mcp_add</C></>}
        snippet="lesson"
        lines={[[56, 60]]}
        highlight={[[58, 58]]}
      />
      <Example
        id="80-035"
        section={WRAP}
        phase="example"
        title={<>ผลจริง: agent เรียกผ่าน MCP</>}
        body={<>คำถาม 128 + 372 → ครัวเขียนใบเบิก → ฟังก์ชันส่งต่อให้ server → คำตอบกลับมา</>}
        snippet="lesson"
        lines={[[62, 66]]}
      />
      <Error
        id="80-036"
        section={WRAP}
        phase="watchout"
        title={<>ส่งชื่อ mcp_add ไปที่ server</>}
        symptom={<><C>isError: true</C> และ <C>Tool mcp_add not found</C></>}
        cause={<>server รู้จักบัตรชื่อ <C>add</C> เท่านั้น</>}
        fix={<>บัตรของเราชื่อ <C>mcp_add</C>, <C>callTool</C> ใช้ <C>add</C></>}
      />
      <Output
        id="80-037"
        section={WRAP}
        phase="watchout"
        title={<>ผลจริง: tool พัง แต่คำตอบดูปกติ</>}
        body={<>ครัวได้ error แล้วคำนวณเอง — ถ้าไม่เปิดดู tool result จะไม่รู้เลย</>}
        notice={<>ผลจริงจากโค้ดทดลอง (ไม่อยู่ใน repo) · ตัดตรงกลาง (…)</>}
        snippet="wrongName"
      />

      {/* ---------------- Closing ---------------- */}
      <Compare
        id="80-038"
        section="Closing"
        title={<>บัตรธรรมดา กับบัตร MCP</>}
        left={<><B>tool()</B> ในไฟล์เรา — ฟังก์ชันรันในโปรเซสเรา</>}
        right={<><B>MCP</B> — ฟังก์ชันรันที่ server อีกโปรเซส</>}
        takeaway={<>โมเดลเห็นเป็นบัตรเหมือนกัน</>}
      />
      <Summary
        id="80-039"
        section="Closing"
        title={<>ตอนนี้คุณทำได้แล้ว</>}
        items={[
          <>ต่อ client ด้วย stdio</>,
          <>อ่าน <C>listTools</C></>,
          <><C>callTool</C> แล้วอ่าน <C>content</C></>,
          <>ห่อ <C>tool()</C> ให้ agent</>,
          <>ปิดด้วย <C>close()</C></>,
          <>Part 81: RAG citations</>,
        ]}
      />
      <Sources
        id="80-040"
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
