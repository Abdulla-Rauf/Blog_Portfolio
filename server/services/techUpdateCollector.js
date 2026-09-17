import { TechUpdate } from '../models/TechUpdate.js';
import { generateTechArticleSummary } from './geminiService.js';
import { getDBStatus } from '../config/db.js';

// Reliable public RSS feeds
const RSS_SOURCES = [
  {
    name: 'Google AI News',
    category: 'AI',
    url: 'https://blog.google/technology/ai/rss/',
  },
  {
    name: 'Flutter Official',
    category: 'Flutter',
    url: 'https://medium.com/feed/flutter',
  },
];

// Fallback high-quality curated recent updates
export const SEED_TECH_UPDATES = [
  {
    title: 'Gemini 2.0 Flash & Multimodal Real-Time Streaming',
    source: 'Google AI Studio Blog',
    sourceUrl: 'https://blog.google/technology/ai/google-gemini-next-generation-model-february-2025/',
    category: 'Gemini',
    summary:
      'Google introduces Gemini 2.0 with sub-second audio/vision reasoning and native tool use, dramatically lowering latency for production agent deployments.',
    keyTakeaways: [
      'Sub-second multimodal response times unlock voice-driven IoT control interfaces.',
      'Native structured tool-calling eliminates external parsing microservices.',
      'Massively expanded context window permits real-time continuous video and sensor telemetry analysis.',
    ],
    tags: ['Gemini', 'AI', 'Multimodal', 'Google AI Studio', 'Agents'],
    publishedAt: new Date('2026-08-15'),
    aiGenerated: true,
    engineerVerdict: 'Crucial for hands-free industrial mobile diagnostics and smart home voice agents.',
  },
  {
    title: 'Flutter 3.29: Impeller Android Rollout & Dart 3.7 Macros',
    source: 'Flutter Official Releases',
    sourceUrl: 'https://medium.com/flutter/whats-new-in-flutter-3-29',
    category: 'Flutter',
    summary:
      'Flutter 3.29 promotes the Impeller rendering backend to default on Android Vulkan devices, eliminating initial shader compilation stutter across all animations.',
    keyTakeaways: [
      'Impeller replaces Skia on Android, guaranteeing zero shader jank at 60/120 fps.',
      'Dart static metaprogramming (macros) reduces build_runner boilerplate for DTOs.',
      'Deep-linking validation now includes automated web check tools.',
    ],
    tags: ['Flutter', 'Dart', 'Impeller', 'Performance', 'Mobile Development'],
    publishedAt: new Date('2026-08-20'),
    aiGenerated: true,
    engineerVerdict: 'Essential for high-concurrency IoT dashboards where fluid 60fps telemetry is mandatory.',
  },
  {
    title: 'MQTT 5.0 Over QUIC: Next-Generation IoT Transport for Edge Devices',
    source: 'EMQX IoT Architecture',
    sourceUrl: 'https://www.emqx.com/en/blog/mqtt-over-quic',
    category: 'IoT',
    summary:
      'MQTT over QUIC brings UDP-based multiplexed streams and instantaneous 0-RTT connection re-establishment for mobile gateways traversing erratic Wi-Fi and cell networks.',
    keyTakeaways: [
      '0-RTT reconnection prevents packet loss during home automation handoffs.',
      'Eliminates head-of-line blocking present in conventional TCP transport.',
      'User properties in MQTT 5.0 enable metadata transmission without inflating sensor payloads.',
    ],
    tags: ['MQTT', 'IoT', 'QUIC', 'Protocols', 'Cloud'],
    publishedAt: new Date('2026-08-28'),
    aiGenerated: true,
    engineerVerdict: 'A revolutionary upgrade for battery-powered Zigbee/Z-Wave bridges and mobile transit trackers.',
  },
  {
    title: 'Node.js 22 LTS: Built-in WebSocket Client & Native SQLite Driver',
    source: 'Node.js Foundation',
    sourceUrl: 'https://nodejs.org/en/blog/release/v22.0.0',
    category: 'Node.js',
    summary:
      'Node.js 22 delivers official built-in WebSocket support and synchronous SQLite client execution without requiring external C++ compiled binaries.',
    keyTakeaways: [
      'Native WebSocket standardizes full-duplex communication without third-party dependencies.',
      'In-memory SQLite driver speeds up local testing suites and caching layers.',
      'V8 engine upgrade delivers measurable JSON parsing throughput gains.',
    ],
    tags: ['Node.js', 'Backend', 'MERN', 'WebSocket', 'REST API'],
    publishedAt: new Date('2026-09-02'),
    aiGenerated: true,
    engineerVerdict: 'Simplifies microservice architectures for real-time mobile push backends and chat gateways.',
  },
  {
    title: 'Modern Android 15 & iOS 18 Background Processing Constraints',
    source: 'Mobile Dev Architecture Review',
    sourceUrl: 'https://developer.android.com/about/versions/15',
    category: 'Mobile Development',
    summary:
      'Recent OS updates introduce strict energy budgets for background location and socket connections, emphasizing push-wake triggers over continuous polling.',
    keyTakeaways: [
      'Continuous background polling now incurs severe battery throttling on Android 15.',
      'Push-to-wake architectures via FCM are required for real-time telemetry syncing.',
      'Kalman filtering algorithms are recommended to smooth GPS points before network dispatch.',
    ],
    tags: ['Android SDK', 'iOS', 'Mobile Development', 'Battery Optimization', 'FCM'],
    publishedAt: new Date('2026-09-10'),
    aiGenerated: true,
    engineerVerdict: 'Directly validates our architecture in EduSyn ERP: push alerts and geofencing over raw polling.',
  },
];

/**
 * Fetch and process public tech updates with Gemini AI
 */
export const syncTechUpdatesWithGemini = async () => {
  const dbStatus = getDBStatus();
  console.log('[TechCollector] Synchronizing latest technology updates...');

  // In-memory or database seeding
  if (dbStatus.connected) {
    for (const update of SEED_TECH_UPDATES) {
      const exists = await TechUpdate.findOne({ title: update.title });
      if (!exists) {
        await TechUpdate.create(update);
      }
    }
  }

  // Attempt live RSS fetch from permitted public source (Google AI / Flutter)
  try {
    const res = await fetch('https://blog.google/technology/ai/rss/', {
      headers: { 'User-Agent': 'AbdullaPortfolio/1.0 (Permitted Feed Ingestion)' },
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const xmlText = await res.text();
      // Basic XML item matcher without heavy dependencies
      const items = xmlText.match(/<item>([\s\S]*?)<\/item>/g) || [];

      for (const itemXml of items.slice(0, 2)) {
        const titleMatch = itemXml.match(/<title>([\s\S]*?)<\/title>/);
        const linkMatch = itemXml.match(/<link>([\s\S]*?)<\/link>/);
        const descMatch = itemXml.match(/<description>([\s\S]*?)<\/description>/);
        const dateMatch = itemXml.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

        const rawTitle = titleMatch ? titleMatch[1].replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1').trim() : '';
        const rawLink = linkMatch ? linkMatch[1].trim() : '';
        const rawDesc = descMatch ? descMatch[1].replace(/<[^>]*>?/gm, '').trim().substring(0, 300) : '';
        const rawDate = dateMatch ? new Date(dateMatch[1]) : new Date();

        if (rawTitle && rawLink) {
          // Check if already in database
          if (dbStatus.connected) {
            const existing = await TechUpdate.findOne({ title: rawTitle });
            if (existing) continue;
          }

          // Process with Gemini AI to generate summary, takeaways, and tags
          const aiEnrichment = await generateTechArticleSummary({
            title: rawTitle,
            snippet: rawDesc,
            source: 'Google AI Blog',
            url: rawLink,
          });

          const newUpdate = {
            title: rawTitle,
            source: 'Google AI Blog',
            sourceUrl: rawLink,
            category: aiEnrichment.category || 'AI',
            summary: aiEnrichment.summary,
            keyTakeaways: aiEnrichment.keyTakeaways,
            tags: aiEnrichment.tags,
            publishedAt: rawDate,
            aiGenerated: true,
            engineerVerdict: aiEnrichment.engineerVerdict || 'Summarized via Google Gemini AI Engine.',
          };

          if (dbStatus.connected) {
            await TechUpdate.create(newUpdate);
            console.log(`[TechCollector] Saved AI-summarized update: ${rawTitle}`);
          }
        }
      }
    }
  } catch (err) {
    console.warn('[TechCollector] Public RSS network fetch skipped/timed out:', err.message);
  }

  console.log('[TechCollector] Tech updates synchronization completed.');
};
