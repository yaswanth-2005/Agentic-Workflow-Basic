import { inngest } from "./client";

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    await step.run("llm-call", async () => {
      return { message: "Hello World" };
    });
    return { message: `Hello ${event.data.email}!` };
  }
);

export const summarizeContent = inngest.createFunction(
  { id: "summarize-content" },
  { event: "ai/summarize.content" },

  async ({ event, step }) => {
    const { text } = event.data;
    // Step: 1 TO pass a call to the LLM
    const llmResult = await step.ai.infer("llm-call", {
      model: step.ai.models.gemini({
        model: "gemini-2.5-flash",
        apiKey: "AIzaSyApWmotXbSoC8KoYuawoiXQ5tP87SylfKY",
      }),
      body: {
        systemInstruction: {
          parts: [{ text: "Summarize this content" }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: text }],
          },
        ],
      },
    });

    console.log(`LLM Result ${llmResult}`);

    // Step: 2 To save the result into the Database
    const dbResult = await step.run("save-to-db", async () => {
      //@ts-ignore
      const content = llmResult.candidates[0].content.parts[0].text;
      console.log(`Saving to DB ${content}`);
      return { content, id: "random uuid" };
    });

    // Step: 3 Trigger the Email

    const result = await step.invoke("email", {
      function: helloWorld,
      data: {
        email: "yaswanthvarada20@gmail.com",
      },
    });

    return {
      done: true,
      //@ts-ignore
      content: llmResult.candidates[0].content.parts[0].text,
      dbResult,
      resultFromEmail: result,
    };
  }
);

export const functions = [helloWorld, summarizeContent];
