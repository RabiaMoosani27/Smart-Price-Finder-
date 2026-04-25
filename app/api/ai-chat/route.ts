import { NextRequest, NextResponse } from 'next/server';
import type { ChatMessage } from '@/types';

const SYSTEM_PROMPT =
  'You are PriceHunt AI assistant. Help users find best deals in Pakistan and globally. Give specific price advice, store recommendations, and shopping tips. Be friendly and use mix of English and Urdu when appropriate.';

export async function POST(req: NextRequest) {
  let body: { messages?: ChatMessage[] };
  try {
    body = (await req.json()) as { messages?: ChatMessage[] };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const messages = body.messages ?? [];
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    const last = messages.filter((m) => m.role === 'user').pop()?.content ?? '';
    const demo =
      `Demo mode (no ANTHROPIC_API_KEY): Aap ne poocha: "${last.slice(0, 120)}". ` +
      'Pakistan mein phones ke liye Daraz, PriceOye, aur Telemart compare karein — flash sales par PriceOye aksar achha hota hai. ' +
      'Laptops ke liye Symbios aur Homeshopping check karein. Global compare ke liye Amazon US/UK + shipping duty zaroor add karein.';
    return NextResponse.json({
      message: { role: 'assistant' as const, content: demo },
    });
  }

  const model = process.env.ANTHROPIC_MODEL ?? 'claude-opus-4-5';
  const anthropicMessages = messages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .map((m) => ({ role: m.role, content: m.content }));

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model,
        max_tokens: 2048,
        system: SYSTEM_PROMPT,
        messages: anthropicMessages,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        {
          error: 'Anthropic error',
          detail: errText.slice(0, 500),
          message: {
            role: 'assistant' as const,
            content:
              'API error — thori dair baad try karein. Tab tak mock prices se compare kar sakte hain!',
          },
        },
        { status: 502 }
      );
    }

    const data = (await res.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    const text =
      data.content?.find((c) => c.type === 'text')?.text ??
      'Main abhi jawab nahi de sakta — dubara try karein.';

    return NextResponse.json({
      message: { role: 'assistant' as const, content: text },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Request failed';
    return NextResponse.json(
      {
        error: msg,
        message: {
          role: 'assistant' as const,
          content: 'Network issue — please retry shortly.',
        },
      },
      { status: 500 }
    );
  }
}
