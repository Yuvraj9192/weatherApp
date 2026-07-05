import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";
import dotenv from "dotenv";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.join(__dirname, "../.env"),
});


const getWeatherTool = tool({
    name: "getWeather",
    description: "return the current information of weather of a given city name",
    parameters: z.object({
        city: z.string().describe("name of the city"),
    }),
    execute: async function ({ city }) {
        const url = `https://wttr.in/${city.toLowerCase()}?format=%c+%t`;
        const response = axios.get(url, { response: "text" })
        return `the weather of ${city} is ${(await response).data}`;
    }
});

const agent = new Agent({
    name: 'Weather Agent',
    instructions: `
        You are an expert weather agent that helps user to tell weather report
        also make sure to give 5 adives for user like what they can wear as outfit
        foods to consume and don't consume just like an expert in simple to understand language
    `,
    tools: [getWeatherTool],
});


// async function main(query = '') {
//     const result = await run(agent, query);
//     console.log(`Result `)
// }


async function main(query = '') {
    const result = await run(agent, query);
    console.log(result.finalOutput);
    return result.finalOutput;
}


const findWeather = async(city) => {
    return main(`what is weather of ${city}?`)
}

export default findWeather;