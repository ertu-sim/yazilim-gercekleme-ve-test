import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { sampleSize } from "../public/engine.js";
const server = new McpServer({ name: "gpower-lite", version: "0.1.0" });
server.tool("sample_size_two_groups", "Bağımsız iki grup t testi için gereken denek sayısını hesaplar. d: Cohen d etki büyüklüğü; ratio: n2/n1.",
  { d: z.number(), alpha: z.number().default(0.05), power: z.number().default(0.8), tails: z.union([z.literal(1), z.literal(2)]).default(2), ratio: z.number().default(1) },
  async (input) => {
    try { return { content: [{ type: "text", text: JSON.stringify(sampleSize(input)) }] }; }
    catch (e) { return { isError: true, content: [{ type: "text", text: e.message }] }; }
  });
await server.connect(new StdioServerTransport());
