
export const getOpenAIResponse = async (message: string, apiKey: string): Promise<string> => {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'Jesteś asystentem AI specjalizującym się w UX/UI design i strategii produktowej. Odpowiadaj fachowo i precyzyjnie, bazując na swojej wiedzy i doświadczeniu Tomasza Gnata w zakresie projektowania.'
          },
          {
            role: 'user',
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || 'Błąd podczas komunikacji z API');
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Błąd API OpenAI:', error);
    throw error;
  }
};
