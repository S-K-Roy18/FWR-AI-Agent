const GEMINI_API_KEY = 'AIzaSyBYm2yNEbu129ez0SYwwWQZdutLUlZ0a0E'; // Replace with your actual Gemini API key
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

const faq = {
  'donate': 'To donate food as a restaurant, log in to your account, go to the donation section, and follow the prompts to list your available food items.',
  'expiring': 'If your food is expiring soon, you can donate it through our platform to NGOs in need. Check the expiration alerts in your dashboard.',
  'ngo': 'NGOs can request food by registering on our platform and browsing available donations in their area.',
  'track': 'You can track your donation history in the "My Donations" section of your account dashboard.'
};

const getFAQResponse = (userMessage) => {
  const lowerMessage = userMessage.toLowerCase();
  for (const [key, response] of Object.entries(faq)) {
    if (lowerMessage.includes(key)) {
      return response;
    }
  }
  return 'I\'m sorry, I didn\'t understand that. Please try rephrasing your question or contact support.';
};

export const getBotResponse = async (userMessage, role = 'Restaurant') => {
  const prompt = `You are a Food Waste Assistant chatbot. The user is a ${role}. Provide a helpful, concise response to: "${userMessage}". Focus on food donation, waste reduction, and related topics.`;

  try {
    console.log('Preparing Gemini API request...');
    console.log('Prompt:', prompt);
    console.log('API URL:', GEMINI_API_URL.replace(GEMINI_API_KEY, '[API_KEY_HIDDEN]'));

    const requestBody = {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    };
    console.log('Request body:', JSON.stringify(requestBody, null, 2));

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': GEMINI_API_KEY
      },
      body: JSON.stringify(requestBody)
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Gemini API error: ${response.status} ${response.statusText}`);
      console.error('Error response body:', errorText);
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Gemini API response data:', JSON.stringify(data, null, 2));

    if (data.candidates && data.candidates.length > 0 && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts.length > 0) {
      const botResponse = data.candidates[0].content.parts[0].text.trim();
      console.log('Extracted bot response:', botResponse);
      return botResponse;
    } else {
      console.error('Unexpected Gemini API response structure:', data);
      return getFAQResponse(userMessage);
    }
  } catch (error) {
    console.error('Gemini API error:', error);
    console.error('Error details:', error.message);
    return getFAQResponse(userMessage);
  }
};
