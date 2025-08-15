import axios from 'axios';

export async function postChatGPTMessage(message: string, apiKey: string) {
  const data = {
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "Be precise and concise." },
      { role: "user", content: message }
    ]
  };

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      data,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log('Assistant reply:', response.data.choices[0].message.content);
    return response.data.choices[0].message.content;
} catch (error: unknown) {
  if (axios.isAxiosError(error)) {
    console.error('Error calling API:', error.response?.data || error.message);
  } else if (error instanceof Error) {
    console.error('Error calling API:', error.message);
  } else {
    console.error('Unknown error', error);
  }
  throw error;
}
}
