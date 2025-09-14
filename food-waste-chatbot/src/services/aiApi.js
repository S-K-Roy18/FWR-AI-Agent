import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: 'your-openai-api-key', // Replace with your actual OpenAI API key
  dangerouslyAllowBrowser: true // Note: In production, API calls should be made from the server
});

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
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 150,
    });
    return completion.choices[0].message.content.trim();
  } catch (error) {
    console.error('AI API error:', error);
    return getFAQResponse(userMessage);
  }
};
