"use server";

import { inngest } from "@/inngest/client";

export const triggerSummarization = async (text: String) => {
  await inngest.send({
    name: "ai/summarize.content",
    data: {
      text,
    },
  });
};

export const triggerHelloWorld = async () => {
  await inngest.send({
    name: "test/hello.world",
    data: {
      email: "yaswanthvarada20@gmail.com",
    },
  });
};
