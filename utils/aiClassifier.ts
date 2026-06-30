/**
 * aiClassifier.ts
 * Bonus Part 2: classifies a dream name as "Good" or "Bad" using an LLM,
 * then tests can assert the AI's verdict matches the table's Dream Type.
 *
 * Uses OpenAI's Chat Completions API directly via fetch (no SDK dependency
 * needed). Requires OPENAI_API_KEY in your environment / .env file.
 *
 * Swap-in note: if you'd rather use a local/open-source model (Ollama,
 * etc.) replace classifyDream()'s fetch call — the function signature
 * (string in, "Good" | "Bad" out) is all the tests depend on.
 */

export type DreamSentiment = 'Good' | 'Bad';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export async function classifyDream(dreamName: string): Promise<DreamSentiment> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'OPENAI_API_KEY is not set. Add it to your .env file to run AI validation tests.'
    );
  }

  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0,
      messages: [
        {
          role: 'system',
          content:
            'You classify a one-line dream title as either "Good" or "Bad" based on its emotional tone. ' +
            'Respond with exactly one word: Good or Bad. No punctuation, no explanation.',
        },
        { role: 'user', content: dreamName },
      ],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const raw: string = data.choices?.[0]?.message?.content?.trim() ?? '';
  const normalized = raw.replace(/[^a-zA-Z]/g, '');

  if (/^good$/i.test(normalized)) return 'Good';
  if (/^bad$/i.test(normalized)) return 'Bad';

  throw new Error(`Unexpected AI classification response for "${dreamName}": "${raw}"`);
}
