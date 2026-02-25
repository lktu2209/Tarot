import { GoogleGenAI } from "@google/genai";
import { UserInfo, Card, DeckStyle } from "../types";

const GEMINI_API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const getTarotReading = async (userInfo: UserInfo, selectedCards: Card[], topCard: Card, bottomCard: Card, deckStyle: DeckStyle): Promise<string> => {
  if (!GEMINI_API_KEY) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const model = "gemini-3-flash-preview";

  // Construct the card list string
  const drawnCardsList = selectedCards.map((c, i) => `Lá bài ${i + 1}: ${c.name} (${c.isReversed ? 'Ngược (Reversed)' : 'Xuôi (Upright)'})`).join('\n');
  
  const prompt = `
    Bạn là một Tarot Reader chuyên nghiệp với thâm niên 20 năm, nổi tiếng với khả năng đọc bài thấu tình đạt lý và chính xác đến 99%.
    
    Thông tin phiên xem bói:
    - Người xem: ${userInfo.name}
    - Câu hỏi: "${userInfo.question}"
    - Bộ bài sử dụng: ${deckStyle.name} (Phong cách: ${deckStyle.aiTone})
    
    Các lá bài đã rút được (theo thứ tự quan trọng):
    ${drawnCardsList}
    
    Thông tin bổ trợ (Shadow & Higher Self):
    - Lá bài Đỉnh (Higher Self - Tương lai gần/Lời khuyên cao hơn): ${topCard.name} (${topCard.isReversed ? 'Ngược' : 'Xuôi'})
    - Lá bài Đáy (Shadow/Root - Căn nguyên vấn đề/Tiềm thức): ${bottomCard.name} (${bottomCard.isReversed ? 'Ngược' : 'Xuôi'})
    
    Yêu cầu định dạng và nội dung:
    1. **Phong cách**: Hãy diễn giải theo phong cách ${deckStyle.aiTone}. Giọng văn cần huyền bí nhưng thực tế, sâu sắc, không chung chung. Dùng xưng hô "tôi" và "bạn".
    2. **Phân tích chi tiết**:
       - Đi sâu vào ý nghĩa từng lá bài trong ngữ cảnh câu hỏi.
       - Giải thích sự kết hợp giữa các lá bài (Combo).
       - Đặc biệt phân tích lá Đỉnh và lá Đáy để làm rõ bức tranh toàn cảnh.
    3. **Lời khuyên**: Đưa ra lời khuyên hành động cụ thể (Actionable advice).
    4. **Kết luận**: Tóm tắt thông điệp vũ trụ gửi đến ${userInfo.name}.
    
    Định dạng kết quả trả về bằng Markdown, sử dụng các tiêu đề đẹp, icon minh họa nếu cần. Không cần chào hỏi rườm rà, hãy đi thẳng vào việc kết nối năng lượng và giải bài.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    const text = response.text;
    if (!text) {
        return "Vũ trụ đang im lặng. Hãy tịnh tâm và thử lại.";
    }
    return text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Năng lượng bị gián đoạn. Vui lòng kiểm tra kết nối mạng của bạn.";
  }
};