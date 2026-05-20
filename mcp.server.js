import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import * as z from 'zod/v4';

const server = new McpServer({ name: 'demo server', version: '1.0.0' });

server.registerTool("addTwonumber",
    {
        title:"addition Tool",
        description:"add two number",
        inputSchema: {
                       a:z.number().describe("the first number"),
                       b: z.number().describe("the second number"
                     )}
    },
    async ({a,b}) => ({
        content:[{type:"text", text: String(a + b)}]
    })
)

server.registerTool("multiplynumber",
    {
        title:"multiply",
        description:"multiply two number",
        inputSchema:{
            a:z.number().describe("the first number"),
            b: z.number().describe("the second number")
        }
    },
    async ({a,b}) => ({
        content:[{type:"text", text:String(a*b)}]
    })
)

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main();

// const server = new McpServer({ name: 'my-server', version: '1.0.0' });
// // ... register tools, resources, prompts ...

// const transport = new StdioServerTransport();
// await server.connect(transport);