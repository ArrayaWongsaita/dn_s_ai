import type { Block, Listing, PartMeta, Topics } from '../components/types';

export const meta: PartMeta = {
  "course": "llm-api",
  "part": 80,
  "slug": "mcp-tools",
  "title": "MCP: tool จากเซิร์ฟเวอร์อื่น",
  "language": "th",
  "slideCount": 40
};

export const topics: Topics = {
  topics: [
    { id: 'mcp', section: 'MCP: บัตรที่ประกาศจากโปรเซสอื่น', title: 'MCP: บัตรที่ประกาศจากโปรเซสอื่น', components: ['McpServer', 'registerTool', 'transport (stdio)'] },
    { id: 'client', section: 'client: เปิด อ่าน เรียก ปิด', title: 'client: เปิด อ่าน เรียก ปิด', components: ['connect', 'listTools', 'callTool', 'close'] },
    { id: 'wrap', section: 'wrap: ห่อบัตรให้ agent ใช้', title: 'wrap: ห่อบัตรให้ agent ใช้', components: ['name', 'description', 'schema', 'function'] },
  ],
};

// src/lessons/14-agent-advanced/86-mcp-tools.ts on the solutions branch, as it is.
const LESSON = "import { HumanMessage } from \"@langchain/core/messages\";\nimport { Client } from \"@modelcontextprotocol/sdk/client/index.js\";\nimport { StdioClientTransport } from \"@modelcontextprotocol/sdk/client/stdio.js\";\nimport { createAgent, tool } from \"langchain\";\nimport * as z from \"zod\";\nimport { llm } from \"../../configs/langchain.config.js\";\n\n/**\n * Lesson 86: MCP tools\n *\n * MCP (Model Context Protocol) ให้ server ประกาศ tools ผ่าน protocol มาตรฐาน\n * แล้ว client (เช่น agent) ดึงไปใช้ได้โดยไม่ต้อง hardcode implementation\n *\n * ตัวอย่าง:\n * - spawn MCP server ด้วย stdio\n * - listTools()\n * - wrap tool เป็น LangChain tool\n * - ให้ agent เรียกผ่าน MCP\n */\n\nconst transport = new StdioClientTransport({\n  command: \"pnpm\",\n  args: [\"exec\", \"tsx\", \"src/mcp/math-server.ts\"],\n});\n\nconst client = new Client({\n  name: \"lesson-86-client\",\n  version: \"1.0.0\",\n});\n\nawait client.connect(transport);\n\nconst { tools } = await client.listTools();\nconsole.log(\"MCP tools:\");\nfor (const item of tools) {\n  console.log(\"-\", item.name, \"|\", item.description);\n}\n\n// wrap MCP tool ตัวหนึ่งเป็น LangChain tool\nconst mcpAddTool = tool(\n  async ({ a, b }) => {\n    const result = await client.callTool({\n      name: \"add\",\n      arguments: { a, b },\n    });\n\n    return JSON.stringify(result.content);\n  },\n  {\n    name: \"mcp_add\",\n    description: \"บวกเลขผ่าน MCP server\",\n    schema: z.object({ a: z.number(), b: z.number() }),\n  },\n);\n\nconst agent = createAgent({\n  model: llm,\n  tools: [mcpAddTool],\n  systemPrompt: \"ใช้ tool mcp_add เมื่อถูกขอให้บวกเลข\",\n});\n\nconst response = await agent.invoke({\n  messages: [new HumanMessage(\"ช่วยบวก 128 กับ 372 ให้หน่อย\")],\n});\n\nconsole.log(\"\\nAI:\", response.messages.at(-1)?.text);\n\nawait client.close();\n";

// src/mcp/math-server.ts on the solutions branch, as it is.
const MATH_SERVER = "import { McpServer } from \"@modelcontextprotocol/sdk/server/mcp.js\";\nimport { StdioServerTransport } from \"@modelcontextprotocol/sdk/server/stdio.js\";\nimport * as z from \"zod\";\n\n/**\n * MCP server ตัวอย่าง (stdio transport)\n *\n * ห้าม console.log ออก stdout เพราะจะไปรบกวน protocol\n * ใช้ console.error สำหรับ debug เท่านั้น\n */\n\nconst server = new McpServer({\n  name: \"ai-learn-math\",\n  version: \"1.0.0\",\n});\n\nserver.registerTool(\n  \"add\",\n  {\n    description: \"บวกเลขสองจำนวน\",\n    inputSchema: { a: z.number(), b: z.number() },\n  },\n  async ({ a, b }) => ({\n    content: [{ type: \"text\", text: String(a + b) }],\n  }),\n);\n\nserver.registerTool(\n  \"multiply\",\n  {\n    description: \"คูณเลขสองจำนวน\",\n    inputSchema: { a: z.number(), b: z.number() },\n  },\n  async ({ a, b }) => ({\n    content: [{ type: \"text\", text: String(a * b) }],\n  }),\n);\n\nawait server.connect(new StdioServerTransport());\n";

// src/probe/p80/list-min.ts, as it is.
const LIST_CLIENT = "import { Client } from \"@modelcontextprotocol/sdk/client/index.js\";\nimport { StdioClientTransport } from \"@modelcontextprotocol/sdk/client/stdio.js\";\n\nconst transport = new StdioClientTransport({\n  command: \"pnpm\",\n  args: [\"exec\", \"tsx\", \"src/mcp/math-server.ts\"],\n});\nconst client = new Client({ name: \"probe-p80-list\", version: \"1.0.0\" });\nawait client.connect(transport);\nconst { tools } = await client.listTools();\nconsole.log(tools.map((item) => `- ${item.name} | ${item.description}`).join(\"\\n\"));\nawait client.close();\n";

// src/probe/p80/call.ts, as it is.
const CALL_CLIENT = "import { Client } from \"@modelcontextprotocol/sdk/client/index.js\";\nimport { StdioClientTransport } from \"@modelcontextprotocol/sdk/client/stdio.js\";\n\nconst transport = new StdioClientTransport({\n  command: \"pnpm\",\n  args: [\"exec\", \"tsx\", \"src/mcp/math-server.ts\"],\n});\nconst client = new Client({ name: \"probe-p80-call\", version: \"1.0.0\" });\nawait client.connect(transport);\nconst result = await client.callTool({\n  name: \"add\",\n  arguments: { a: 128, b: 372 },\n});\nconsole.log(JSON.stringify(result));\nawait client.close();\n";

const ts = (c: string): Listing => ({ lang: 'ts', status: 'verified', reason: '', code: c });

export const listings: Record<string, Listing> = {
  lesson: ts(LESSON),
  mathServer: ts(MATH_SERVER),
  listClient: ts(LIST_CLIENT),
  callClient: ts(CALL_CLIENT),
};

const text = (t: string): Block => ({ lang: 'text', info: 'text', text: t });

// Real runs, 2026-12-04. listToolsJson is the real listTools output with $schema/execution and multiply cut, marked "…".
export const outputs: Record<string, Block> = {
  lesson: text("AI: 128 + 372 = **500** ครับ"),
  listClient: text("- add | บวกเลขสองจำนวน\n- multiply | คูณเลขสองจำนวน"),
  callClient: text("{\"content\":[{\"type\":\"text\",\"text\":\"500\"}]}"),
  listToolsJson: text("[\n  {\n    \"name\": \"add\",\n    \"description\": \"บวกเลขสองจำนวน\",\n    \"inputSchema\": {\n      \"type\": \"object\",\n      \"properties\": { \"a\": { \"type\": \"number\" }, \"b\": { \"type\": \"number\" } },\n      \"required\": [\"a\", \"b\"]\n    }\n  },\n  …\n]"),
  stdoutNoise: text("transport onerror: Unexpected token 'o', \"noisy math \"... is not valid JSON\nresult: {\"content\":[{\"type\":\"text\",\"text\":\"500\"}]}"),
  noConnect: text("error: Not connected"),
  noClose: text("ยังค้างหลัง 10 วินาที — ต้อง kill\ntools: add, multiply\nงานเสร็จแล้ว — ไม่ได้เรียก client.close()"),
  wrongName: text("ชื่อ \"mcp_add\" → {\"content\":[{\"type\":\"text\",\"text\":\"MCP error -32602: Tool mcp_add not found\"}],\"isError\":true}\n\nAI: … \"Tool mcp_add not found\" …\nอย่างไรก็ตาม ผมคำนวณให้เองได้เลย: **128 + 372 = 500**"),
};
