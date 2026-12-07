import { askAbdullaAI, summarizeWithAI } from '../services/geminiService.js';
import { personalBio } from '../services/seedData.js';

export const chatWithAI = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string' || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message must be a non-empty string.' });
    }

    if (message.length > 1000) {
      return res.status(400).json({ success: false, message: 'Message exceeds maximum length of 1,000 characters.' });
    }

    // Sanitize and limit conversation history window (supports both content and text fields)
    let safeHistory = [];
    if (Array.isArray(history)) {
      safeHistory = history.slice(-20).filter(
        (h) => h && typeof h === 'object' && (typeof h.content === 'string' || typeof h.text === 'string')
      );
    }

    const aiResult = await askAbdullaAI(message.trim(), safeHistory);

    return res.json({
      success: true,
      data: aiResult,
    });
  } catch (error) {
    console.error('[AI Chat Error]:', error);
    return res.status(500).json({ success: false, message: 'AI copilot service unavailable. Please try again.' });
  }
};

export const summarizeArticle = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || typeof title !== 'string' || !content || typeof content !== 'string') {
      return res.status(400).json({ success: false, message: 'Title and content strings are required.' });
    }

    const safeTitle = title.slice(0, 300).trim();
    const safeContent = content.slice(0, 25000).trim();

    const summaryResult = await summarizeWithAI(safeTitle, safeContent);

    return res.json({
      success: true,
      data: summaryResult,
    });
  } catch (error) {
    console.error('[AI Summarize Error]:', error);
    return res.status(500).json({ success: false, message: 'AI summarization unavailable. Please try again.' });
  }
};

export const getBio = (req, res) => {
  return res.json({
    success: true,
    data: personalBio,
  });
};
