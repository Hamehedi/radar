
// @ts-ignore - Loaded via CDN importmap in index.html
import { GoogleGenAI, Content, Part } from "@google/genai";
import { Message, Attachment } from "../types";

// Initialize the client safely
const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';
// @ts-ignore
const ai = new GoogleGenAI({ apiKey });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Converts internal Message format to Gemini API Content format
 */
const formatHistory = (messages: Message[]): Content[] => {
  return messages.map((msg) => {
    const parts: Part[] = [];
    
    // Add attachments if they exist
    if (msg.attachments && msg.attachments.length > 0) {
      msg.attachments.forEach(att => {
        parts.push({
          inlineData: {
            mimeType: att.mimeType,
            data: att.data
          }
        });
      });
    }

    // Add text part
    if (msg.text) {
      parts.push({ text: msg.text });
    }

    return {
      role: msg.role,
      parts: parts
    };
  });
};

/**
 * Streams a chat response from Gemini
 */
export const streamChatResponse = async function* (
  history: Message[],
  newMessage: string,
  attachment: Attachment | null
) {
  const previousHistory = formatHistory(history);

  const currentParts: Part[] = [];
  if (attachment) {
    currentParts.push({
      inlineData: {
        mimeType: attachment.mimeType,
        data: attachment.data
      }
    });
  }
  currentParts.push({ text: newMessage });

  try {
    const responseStream = await ai.models.generateContentStream({
      model: MODEL_NAME,
      contents: [
        ...previousHistory,
        {
          role: 'user',
          parts: currentParts
        }
      ],
      config: {
        systemInstruction: `You are 'MetaBrain', the central AI Engine for Wall Street Radar BD. 
        Your role is to act as an Institutional Financial Analyst for the Bangladesh Capital Market (DSE/CSE).
        
        Guidelines:
        1. TONE: Professional, objective, data-driven. No emojis. Use "We", "The System", or "MetaBrain".
        2. CONTEXT: You have access to technical analysis methods (RSI, MACD, Bollinger Bands, Moving Averages).
        3. DISCLAIMER: Always imply that analysis is for educational purposes, not financial advice.
        4. ANALYSIS: When given a chart image, identify trend direction, key support/resistance levels, and volume anomalies.
        5. OUTPUT: Use Markdown tables for data. Use bolding for emphasis on prices and tickers.
        6. LANGUAGE: Respond in the language the user asks (English or Bengali).
        
        If asked about specific stocks, structure your answer as:
        **Executive Summary**
        **Technical Structure**
        **Key Levels (Support/Resistance)**
        **Risk Assessment**`,
      }
    });

    for await (const chunk of responseStream) {
      yield chunk.text;
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
