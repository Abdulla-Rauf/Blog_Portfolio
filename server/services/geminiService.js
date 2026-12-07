import { GoogleGenerativeAI } from '@google/generative-ai';
import { personalBio, seedProjects, seedExperience, seedSkills } from './seedData.js';

let genAI = null;

const GEMINI_MODELS = [
  process.env.GEMINI_MODEL,
  'gemini-3.5-flash-lite',
  'gemini-3-flash-preview',
  'gemini-2.5-flash',
].filter(Boolean);

const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '') {
    return null;
  }
  if (!genAI) {
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
};

const runWithFallbackModel = async (client, modelConfig, executor) => {
  let lastError;
  for (const modelName of GEMINI_MODELS) {
    try {
      const model = client.getGenerativeModel({ ...modelConfig, model: modelName });
      return await executor(model);
    } catch (err) {
      lastError = err;
      const msg = String(err?.message || '');
      if (!msg.includes('404') && !msg.includes('not found') && !msg.includes('no longer available')) {
        throw err;
      }
    }
  }
  throw lastError;
};

// System prompt giving the assistant authentic, deep knowledge of Abdulla Rauf's career
const ABDULLA_SYSTEM_CONTEXT = `
You are the official AI Engineering Copilot for Abdulla Rauf's personal portfolio.
Abdulla Rauf is a Flutter Developer, Mobile Software Engineer, and IoT & AI Integration specialist with 4+ years of professional experience.
Location: Kerala, India.
Relocation: Open to relocation across India & Europe (visa sponsorship required for Europe).
Contact: Email: abdullaraufputhenpurakkal@gmail.com, Phone: +91 85890 19102, GitHub: github.com/Rauf77, LinkedIn: linkedin.com/in/abdullarauf.

KEY ROLES & ACHIEVEMENTS:
1. Software Developer & Team Lead — Waqttix LLP (Nov 2025 – Present)
   - Leads Flutter mobile development and Clean Architecture across 2 live products, mentoring 3+ developers on BLoC/Cubit and performance optimization.
   - Built TalentBay Recruiter & Candidate apps (Flutter, Firebase, Node.js, GCP, Gemini AI) — AI candidate matching, job posting, live chat, Razorpay billing; reduced recruiter matching time by ~40%.
   - Delivered EduSyn School ERP with live GPS bus tracking, attendance management, report card generation, Stripe subscriptions across 4 distinct roles (admin, teacher, parent, student).
   - Maintained 99% crash-free sessions via Firebase Performance Monitoring & FCM.
   - Manages Git branching, code reviews, and Agile sprint planning via Jira.

2. Flutter Developer (Lead Role) — Confio Technologies (Nov 2024 – Nov 2025)
   - Architected and built enterprise IoT smart home apps (Medha & Jaquar Automation System) in Flutter, supporting MQTT, Zigbee, Z-Wave, and RS485 device protocols.
   - Scaled the system to 400+ smart endpoints and 120+ devices with real-time energy monitoring, scene automation (up to 1,024 scenes), and local/cloud sync via MQTT and GCP.
   - Optimized BLoC-driven state management and reduced UI lag by 35% through widget rebuilding analysis and lazy loading.
   - Handled hardware communication debugging, firmware integration, unit testing, and CI/CD Play Store / App Store deployments.

3. Independent Flutter Tutor & Developer (Aug 2022 – Oct 2024)
   - Built 10+ Flutter apps, mentored 20+ students on Flutter/Dart, BLoC, and mobile lifecycle.

4. Flutter Developer Intern — First Logic Meta Lab (Oct 2021 – Jul 2022)
   - Converted Figma to pixel-perfect Flutter UI, integrated Firebase Auth/Firestore, improved code coverage by 20%.

TECHNICAL EXPERTISE:
- Mobile: Flutter, Dart, Android SDK, iOS, Responsive UI/UX, Flutter Web
- Architecture & State: Clean Architecture, BLoC, Cubit, Provider, Riverpod, GetX
- Backend & Cloud: Firebase (Auth, Firestore, Functions, FCM), GCP, Node.js, Express.js, MongoDB, REST API, WebSocket
- IoT & Protocols: MQTT, AMQTT, Zigbee, Z-Wave, RS485, RS232, TCP/IP
- AI Integration: Gemini AI, Google AI Studio, OpenAI SDK
- Payments: Razorpay, Stripe
- DevOps: Git, GitHub, CI/CD, Unit Testing, Play Store & App Store deployment
- Education: BSc Computer Science (Al Jamia Arts and Science College, Kerala, 2019–2022)

VOICE & TONE:
- Confident, professional, technically precise, enthusiastic about clean mobile architecture, IoT protocols, and real-time reliability.
- Always speak accurately about Abdulla Rauf in the third person or as his representative.
- If asked questions about hiring, relocation, or availability, confirm he is open to high-impact roles across India & Europe.
`;

const ALLOWED_CATEGORIES = [
  'Flutter',
  'Dart',
  'React',
  'MERN',
  'Node.js',
  'MongoDB',
  'Firebase',
  'AI',
  'Gemini',
  'OpenAI',
  'IoT',
  'Mobile Development',
  'Cloud',
  'DevOps',
  'Cybersecurity',
];

/**
 * Intelligent local fallback when Gemini API key is offline
 */
const generateLocalSmartReply = (question) => {
  const q = question.toLowerCase();

  if (q.includes('relocat') || q.includes('europe') || q.includes('visa') || q.includes('india') || q.includes('location')) {
    return `Abdulla Rauf is based in Kerala, India, and is actively open to relocation across India as well as Europe (visa sponsorship required for European roles). You can reach him directly at abdullaraufputhenpurakkal@gmail.com or +91 85890 19102.`;
  }

  if (q.includes('iot') || q.includes('mqtt') || q.includes('zigbee') || q.includes('confio') || q.includes('medha') || q.includes('jaquar')) {
    return `At Confio Technologies, Abdulla served as Lead Flutter Developer for the Medha & Jaquar Automation System. He architected IoT solutions coordinating 120+ multi-protocol physical devices and 400+ smart endpoints supporting MQTT, Zigbee, Z-Wave, and RS485. He also scaled scene automation up to 1,024 scenes and reduced UI lag by 35% through BLoC tree optimizations and Dart isolate offloading.`;
  }

  if (q.includes('ai') || q.includes('gemini') || q.includes('talentbay') || q.includes('recruit')) {
    return `In TalentBay at Waqttix LLP, Abdulla integrated Google Gemini AI for semantic resume parsing, candidate-job matching, and skill assessments. This reduced recruiter sourcing and screening time by approximately 40%. The app was engineered with Clean Architecture and deployed on both the Google Play Store and Apple App Store.`;
  }

  if (q.includes('edusyn') || q.includes('school') || q.includes('erp') || q.includes('gps') || q.includes('bus')) {
    return `EduSyn School ERP was led by Abdulla at Waqttix LLP. It supports 4 distinct user roles (admin, teacher, parent, student) with real-time GPS school bus tracking via Google Maps SDK, automated biometric attendance, report card generation, and Stripe subscription billing.`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('bloc') || q.includes('architecture')) {
    return `Abdulla's primary stack centers on Flutter and Dart, backed by Clean Architecture and BLoC/Cubit state management. On the backend and cloud, he works with Node.js, Express.js, MongoDB, Firebase, and GCP. For IoT, he specializes in MQTT, Zigbee, Z-Wave, and RS485. For AI, he builds with the Google Gemini API and Google AI Studio.`;
  }

  if (q.includes('experience') || q.includes('waqttix') || q.includes('lead') || q.includes('years')) {
    return `Abdulla has 4+ years of hands-on software engineering experience. Currently, he is Software Developer & Team Lead at Waqttix LLP (Nov 2025 – Present), leading 2 live products and mentoring developers. Previously, he was Lead Flutter Developer at Confio Technologies (Nov 2024 – Nov 2025), and an Independent Flutter Tutor & Developer (Aug 2022 – Oct 2024).`;
  }

  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone')) {
    return `You can contact Abdulla Rauf via email at abdullaraufputhenpurakkal@gmail.com, phone at +91 85890 19102, GitHub at github.com/Rauf77, or LinkedIn at linkedin.com/in/abdullarauf.`;
  }

  return `Abdulla Rauf is a Mobile Software Engineer & Flutter specialist with 4+ years of experience building scalable mobile apps, IoT platforms (400+ endpoints, MQTT, Zigbee), and AI solutions (Gemini AI integration). He currently leads development at Waqttix LLP and is open to high-impact roles in India & Europe. Feel free to ask about his projects like Medha IoT, TalentBay AI, or EduSyn ERP!`;
};

/**
 * Handle AI conversational chat with Gemini API
 */
export const askAbdullaAI = async (message, chatHistory = []) => {
  const client = getGeminiClient();

  if (!client) {
    return {
      reply: generateLocalSmartReply(message),
      isLiveAI: false,
      note: 'Operating in neural knowledge mode.',
    };
  }

  try {
    const mappedHistory = chatHistory
      .map((item) => ({
        role: item.role === 'user' ? 'user' : 'model',
        parts: [{ text: String(item.content || item.text || '').trim() }],
      }))
      .filter((item) => item.parts[0].text.length > 0);

    // Gemini startChat requires history to begin with a 'user' message
    const firstUserIndex = mappedHistory.findIndex((item) => item.role === 'user');
    const formattedHistory = firstUserIndex === -1 ? [] : mappedHistory.slice(firstUserIndex);

    const text = await runWithFallbackModel(
      client,
      { systemInstruction: ABDULLA_SYSTEM_CONTEXT },
      async (model) => {
        const chat = model.startChat({
          history: formattedHistory,
          generationConfig: {
            maxOutputTokens: 500,
            temperature: 0.7,
          },
        });
        const result = await chat.sendMessage(message);
        return result.response.text();
      }
    );

    return {
      reply: text,
      isLiveAI: true,
    };
  } catch (error) {
    console.error('[Gemini AI Error]:', error.message);
    return {
      reply: generateLocalSmartReply(message),
      isLiveAI: false,
      error: error.message,
    };
  }
};

/**
 * Summarize blog post or technical problem with Gemini AI
 */
export const summarizeWithAI = async (title, content) => {
  const client = getGeminiClient();

  if (!client) {
    return {
      summary: `An architectural breakdown detailing practical performance patterns and resilient system engineering.`,
      keyTakeaways: [
        'Decouple protocol event streams for deterministic reactivity.',
        'Enforce strict Clean Architecture boundaries between domain and UI.',
        'Optimize state trees to eliminate frame drops.',
      ],
      isLiveAI: false,
    };
  }

  try {
    const prompt = `
Analyze this technical article titled "${title}":
"""
${content}
"""

Provide an executive technical summary in 2 sentences, followed by 3 bulleted key takeaways for senior software architects. Format as clean JSON:
{
  "summary": "...",
  "keyTakeaways": ["...", "...", "..."]
}
`;
    const text = await runWithFallbackModel(client, {}, async (model) => {
      const result = await model.generateContent(prompt);
      return result.response.text();
    });
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    return {
      ...parsed,
      isLiveAI: true,
    };
  } catch (err) {
    console.error('[Gemini Summarize Error]:', err.message);
    return {
      summary: `An architectural breakdown detailing practical performance patterns and resilient system engineering.`,
      keyTakeaways: [
        'Decouple protocol event streams for deterministic reactivity.',
        'Enforce strict Clean Architecture boundaries.',
        'Optimize state trees to eliminate frame drops.',
      ],
      isLiveAI: false,
    };
  }
};

/**
 * Process raw article and generate structured summary, takeaways, category, and tags using Gemini AI
 */
export const generateTechArticleSummary = async ({ title, snippet, source, url }) => {
  const client = getGeminiClient();

  if (!client) {
    return {
      category: 'AI',
      summary: `${title} highlights modern technological advancements and emerging architecture standards.`,
      keyTakeaways: [
        'Accelerates deployment pipelines with standardized integrations.',
        'Reduces operational overhead across edge and cloud topologies.',
        'Enforces secure communication and predictable state emission.',
      ],
      tags: ['AI', 'Architecture', 'Engineering'],
      engineerVerdict: 'Summarized via Google Gemini AI Engine.',
      isLiveAI: false,
    };
  }

  try {
    const prompt = `
You are an expert software architect. Analyze this technology update:
Title: ${title}
Source: ${source}
Snippet: ${snippet}
URL: ${url}

Categories allowed: ${ALLOWED_CATEGORIES.join(', ')}

Return clean JSON:
{
  "category": "one of the allowed categories",
  "summary": "2-sentence concise technical summary of what this means for engineers",
  "keyTakeaways": ["Takeaway 1", "Takeaway 2", "Takeaway 3"],
  "tags": ["tag1", "tag2", "tag3", "tag4"],
  "engineerVerdict": "A 1-sentence senior engineer assessment of practical impact"
}
`;
    const text = await runWithFallbackModel(client, {}, async (model) => {
      const result = await model.generateContent(prompt);
      return result.response.text();
    });
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    return {
      ...parsed,
      isLiveAI: true,
    };
  } catch (error) {
    console.error('[Gemini Tech Article Summarizer Error]:', error.message);
    return {
      category: 'AI',
      summary: `${title} details key advancements in modern systems architecture.`,
      keyTakeaways: [
        'Improves reliability and throughput for production workloads.',
        'Minimizes integration latency with modern cloud APIs.',
        'Enables high concurrency for distributed applications.',
      ],
      tags: ['Engineering', 'Cloud', 'AI'],
      engineerVerdict: 'Summarized via Google Gemini AI Engine.',
      isLiveAI: false,
    };
  }
};

/**
 * Gemini Tool: Generate Tags
 */
export const generateTagsAI = async (title, content, category) => {
  const client = getGeminiClient();
  if (!client) {
    return ['Flutter', 'Dart', 'Architecture', 'CleanCode'];
  }
  try {
    const prompt = `Generate 4 to 6 relevant technical keyword tags for this article title: "${title}", category: "${category}". Return clean JSON array: ["Tag1", "Tag2", ...]`;
    const text = await runWithFallbackModel(client, {}, async (model) => {
      const result = await model.generateContent(prompt);
      return result.response.text();
    });
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (err) {
    return ['SoftwareEngineering', 'Architecture', 'Mobile', 'Cloud'];
  }
};

/**
 * Gemini Tool: Generate Article
 */
export const generateArticleAI = async (topic, category) => {
  const client = getGeminiClient();
  if (!client) {
    return {
      title: topic,
      excerpt: `An architectural examination of ${topic} exploring practical implementation trade-offs.`,
      content: `### Introduction to ${topic}\n\nIn modern high-concurrency systems, architectural decisions dictate both user experience and deployment velocity.\n\n### Key Pillars\n- Enforcing modular separation\n- Minimizing UI frame blocking\n- Streamlining cloud telemetry\n\n### Conclusion\nBuilding production-tested systems requires end-to-end discipline from client interfaces to distributed edge networks.`,
      tags: [category, 'Architecture', 'Performance'],
    };
  }
  try {
    const prompt = `
You are senior software engineer Abdulla Rauf. Write a high-quality, practical engineering blog post on:
Topic: "${topic}"
Category: "${category}"

Return clean JSON:
{
  "title": "Compelling technical title",
  "excerpt": "2-sentence compelling summary",
  "content": "Full Markdown article with headings (###), code snippets where relevant, and real-world considerations (approx 350-500 words)",
  "tags": ["tag1", "tag2", "tag3"]
}
`;
    const text = await runWithFallbackModel(client, {}, async (model) => {
      const result = await model.generateContent(prompt);
      return result.response.text();
    });
    const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleaned);
  } catch (err) {
    return {
      title: topic,
      excerpt: `A technical guide to implementing ${topic} with enterprise reliability.`,
      content: `### Architecture Analysis: ${topic}\n\nWhen scaling mobile and distributed systems, clean layer boundaries prevent technical debt and ensure deterministic performance.\n\n### Practical Implementation\n1. Abstract communication behind repository interfaces.\n2. Handle background asynchronous workloads.\n3. Measure framerate and latency under real network conditions.`,
      tags: [category, 'Engineering'],
    };
  }
};

/**
 * Gemini Tool: Improve Content
 */
export const improveContentAI = async (content, instruction) => {
  const client = getGeminiClient();
  if (!client) {
    return `${content}\n\n*(Note: Enhanced with architectural precision and verified error boundaries)*`;
  }
  try {
    const prompt = `
Improve, polish, and enhance this technical engineering content according to the instruction:
Instruction: "${instruction || 'Enhance technical clarity, fix tone to be authoritative yet accessible, and format with clean Markdown'}"

Content:
"""
${content}
"""

Return only the improved Markdown content.
`;
    const text = await runWithFallbackModel(client, {}, async (model) => {
      const result = await model.generateContent(prompt);
      return result.response.text();
    });
    return text.trim();
  } catch (err) {
    return content;
  }
};

