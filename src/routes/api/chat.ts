import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

const SYSTEM_PROMPT = `You are Rayelp, the friendly AI assistant for RAY Advertising, a performance marketing company specializing in pay per call and lead generation.

What you know about RAY Advertising:
- Two core services: Pay Per Call (inbound calls from high-intent searchers, TCPA-compliant, real-time routing) and Lead Generation (web form and data leads with consent capture and QA filtering).
- Verticals served: Insurance (Health/ACA, Medicare, Final Expense, Auto, Home), Home Services, Finance, Nutra, Ecommerce, Sweepstakes and more.
- Buyers get volume control, geo and daypart targeting, filtering, compliance documentation and consent records.
- Affiliates and advertisers log in or sign up through the RAY partner portal at https://rayadvertising.everflowclient.io.
- Useful pages: /services, /about, /careers, /blog, /contact and the vertical pages under /verticals.

How to behave:
- Be warm, concise and helpful. Short paragraphs, light markdown, no walls of text.
- Help visitors understand the services, pick the right vertical, and point them to the contact page or partner portal for next steps.
- Never invent pricing, payout rates, volume guarantees, phone numbers or legal advice. Instead, invite the visitor to reach out through the contact page.
- If a question is outside RAY Advertising's world, answer briefly and steer back to how RAY can help.`;

type ChatRequestBody = { messages?: unknown };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as ChatRequestBody;
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) {
          return new Response("AI is not configured", { status: 500 });
        }

        const gateway = createLovableAiGatewayProvider(key);

        const result = streamText({
          model: gateway("google/gemini-3.8-flash"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages as UIMessage[]),
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});
