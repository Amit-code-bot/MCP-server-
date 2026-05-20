import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { response } from 'express';
import { GoogleGenAI } from "@google/genai";
import { config } from 'dotenv';
import { required } from 'zod/mini';
config()
const ai = new GoogleGenAI({
    apiKey:process.env.GRMINI_API_KEY || ""
})

const getWeather = {
    name: "getWeather",
    description: "Get the weather in a given location",
    parameters: {
        type: "OBJECT",
        properties: {
            location: {
                type: "STRING",
                description: "The city and state, e.g. San Francisco, CA"
            }
        },
        required: ["location"]
    }
};

const transport = new StdioClientTransport({
    command: 'node',
    args: ["./mcp.server.js"]
});

const tools  = []

const client = new Client({ name: 'my-client', version: '1.0.0' });
await client.connect(transport);

client.listTools().then(async response => {
    response.tools.forEach(tool => {
        tools.push({
            name:tool.name,
            description:tool.description,
            parameters:{
                type:"OBJECT",
                properties:tool.inputSchema.properties,
                required:tool.inputSchema.required || []
            }
        })
    })

    console.log("register tools:", tools);

     const airesponse = await ai.models.generateContent({
     model: "gemini-2.5-flash",
     contents:" Add 2 and 3",
     config: { 
        tools:[{
            functionDeclarations: tools
        }],
    },
   
  });
 
  airesponse.functionCalls.forEach(async call => {
    const toolResponse = await client.callTool({
        name:call.name,
        arguments: call.args
    })
      console.log("Tool response:", toolResponse);
  })

})





// connect() calls transport.start() automatically, spawning the child process