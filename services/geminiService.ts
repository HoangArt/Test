import { GoogleGenAI, Chat } from "@google/genai";
import { Transaction } from '../types';

const apiKey = process.env.API_KEY || '';
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const getGeminiAdvisorResponse = async (
  history: { role: 'user' | 'model'; text: string }[],
  currentMessage: string,
  transactions: Transaction[]
): Promise<string> => {
  if (!ai) return "Vui lòng cấu hình API Key để sử dụng tính năng này.";

  try {
    // Prepare a context summary of transactions to send to the model
    // We limit to last 50 transactions to avoid huge payloads, or summarize if needed.
    const recentTransactions = transactions
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 50);

    const contextPrompt = `
      Bạn là một trợ lý tài chính cá nhân thông minh, thân thiện và hữu ích.
      Dưới đây là dữ liệu giao dịch gần đây của người dùng (định dạng JSON):
      ${JSON.stringify(recentTransactions)}
      
      Hãy sử dụng dữ liệu này để trả lời câu hỏi của người dùng. 
      - Nếu người dùng hỏi về tổng chi tiêu, hãy tính toán chính xác.
      - Nếu người dùng hỏi lời khuyên, hãy đưa ra lời khuyên cụ thể dựa trên thói quen chi tiêu của họ (ví dụ: nếu họ chi nhiều cho ăn uống, hãy khuyên nấu ăn tại nhà).
      - Hãy trả lời bằng tiếng Việt, ngắn gọn, súc tích và dễ hiểu.
      - Định dạng tiền tệ là VND (ví dụ: 100.000 đ).
    `;

    const chat: Chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: contextPrompt,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: currentMessage });
    return result.text || "Xin lỗi, tôi không thể đưa ra câu trả lời lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã có lỗi xảy ra khi kết nối với trợ lý ảo. Vui lòng thử lại sau.";
  }
};

export const suggestCategory = async (description: string): Promise<string | null> => {
  if (!ai) return null;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Phân loại giao dịch này vào một trong các danh mục sau: Ăn uống, Di chuyển, Mua sắm, Hóa đơn, Giải trí, Sức khỏe, Giáo dục, Lương, Đầu tư, Khác. 
      Mô tả giao dịch: "${description}". 
      Chỉ trả về tên danh mục chính xác, không thêm bất kỳ văn bản nào khác.`,
    });
    return response.text?.trim() || null;
  } catch (e) {
    return null;
  }
};