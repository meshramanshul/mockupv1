export type Sentiment = "positive" | "negative" | "neutral";

export interface Response {
  id: string;
  text: string;
  code: string;
  sentiment: Sentiment;
}

export type ThemeType = "inductive" | "deductive" | "hybrid";

export interface Theme {
  id: string;
  name: string;
  description: string;
  reasoning: string;
  responses: Response[];
  type?: ThemeType; // Optional: inductive (AI-generated), deductive (from codeframe), hybrid (both)
}

export interface Question {
  id: string;
  text: string;
  themes: Theme[];
}

// Question-level codeframes - specific themes for each question
export const questionLevelData: Question[] = [
  {
    id: "q1",
    text: "What do you like most about our product?",
    themes: [
      {
        id: "t1",
        name: "Ease of Use",
        description: "Responses highlighting intuitive design and user-friendliness",
        reasoning: "The theme 'Ease of Use' emerged from clustering responses that explicitly mention intuitive navigation, simplicity, and low learning curve. Terms like 'easy', 'simple', 'intuitive', and 'straightforward' appeared consistently. This theme was separated from 'Performance' because it focuses on the cognitive effort required to use the product rather than its technical capabilities.",
        type: "inductive",
        responses: [
          { id: "r1", text: "The interface is so intuitive, I figured it out in minutes", code: "USABILITY_INTUITIVE", sentiment: "positive" },
          { id: "r2", text: "Love how simple the navigation is", code: "USABILITY_NAVIGATION", sentiment: "positive" },
          { id: "r3", text: "Easy to onboard my team without training", code: "USABILITY_ONBOARDING", sentiment: "positive" },
          { id: "r4", text: "The dashboard layout makes sense", code: "USABILITY_LAYOUT", sentiment: "positive" },
        ],
      },
      {
        id: "t2",
        name: "Speed & Performance",
        description: "Responses praising fast load times and responsiveness",
        reasoning: "This theme captures responses focused on technical performance metrics. Keywords like 'fast', 'quick', 'responsive', and 'instant' dominated this cluster. The theme was named 'Speed & Performance' rather than just 'Speed' to encompass both load times and runtime responsiveness mentioned by users.",
        responses: [
          { id: "r5", text: "The app loads instantly, no waiting around", code: "PERF_SPEED", sentiment: "positive" },
          { id: "r6", text: "Reports generate so much faster than competitors", code: "PERF_REPORTS", sentiment: "positive" },
          { id: "r7", text: "Real-time sync is impressive", code: "PERF_SYNC", sentiment: "positive" },
        ],
      },
      {
        id: "t3",
        name: "Value for Money",
        description: "Responses about pricing and ROI",
        reasoning: "Responses in this theme explicitly connect product benefits to cost. Terms like 'worth', 'affordable', 'value', and 'ROI' indicate economic evaluation. This was separated from feature-focused themes because the positive sentiment is tied to cost-benefit analysis rather than functionality alone.",
        responses: [
          { id: "r8", text: "Great features for the price point", code: "PRICING_VALUE", sentiment: "positive" },
          { id: "r9", text: "The free tier is generous enough for small teams", code: "PRICING_FREE_TIER", sentiment: "positive" },
          { id: "r10", text: "Worth every penny compared to alternatives", code: "PRICING_ROI", sentiment: "positive" },
        ],
      },
    ],
  },
  {
    id: "q2",
    text: "What frustrates you most about our product?",
    themes: [
      {
        id: "t4",
        name: "Performance Issues",
        description: "Complaints about slowness, bugs, and crashes",
        reasoning: "This theme aggregates negative experiences related to technical performance. Unlike the positive 'Speed & Performance' theme in Q1, this captures frustration with lag, crashes, and bugs. The distinction helps identify specific pain points versus general satisfaction.",
        type: "inductive",
        responses: [
          { id: "r11", text: "The mobile app crashes frequently", code: "PERF_CRASHES", sentiment: "negative" },
          { id: "r12", text: "Search is painfully slow with large datasets", code: "PERF_SEARCH_SLOW", sentiment: "negative" },
          { id: "r13", text: "Too many bugs after recent updates", code: "PERF_BUGS", sentiment: "negative" },
          { id: "r14", text: "Sync errors happen too often", code: "PERF_SYNC_ERRORS", sentiment: "negative" },
        ],
      },
      {
        id: "t5",
        name: "Confusing UX",
        description: "Difficulty navigating or understanding features",
        reasoning: "This theme captures usability frustrations, the inverse of Q1's 'Ease of Use'. Responses mention confusion, hidden features, and unclear workflows. Separating positive and negative usability feedback by question helps track improvement areas.",
        responses: [
          { id: "r15", text: "Settings are buried too deep in menus", code: "UX_SETTINGS_HIDDEN", sentiment: "negative" },
          { id: "r16", text: "Can never find the export button", code: "UX_DISCOVERABILITY", sentiment: "negative" },
          { id: "r17", text: "The workflow for approvals is confusing", code: "UX_WORKFLOW", sentiment: "negative" },
        ],
      },
      {
        id: "t6",
        name: "Pricing Concerns",
        description: "Frustrations with cost, pricing tiers, or value",
        reasoning: "Negative pricing feedback is captured separately from positive value perception to identify specific pricing friction. Terms like 'expensive', 'paywall', and 'overpriced' cluster together, revealing cost sensitivity patterns.",
        responses: [
          { id: "r18", text: "Too expensive for what you get", code: "PRICING_EXPENSIVE", sentiment: "negative" },
          { id: "r19", text: "Key features locked behind premium tier", code: "PRICING_PAYWALL", sentiment: "negative" },
        ],
      },
    ],
  },
  {
    id: "q3",
    text: "How likely are you to recommend our product to a colleague?",
    themes: [
      {
        id: "t7",
        name: "High Recommendation Likelihood",
        description: "Strong advocacy and referral intent",
        reasoning: "This theme captures responses indicating high Net Promoter Score potential. Terms like 'definitely', 'absolutely', 'highly recommend', and 'tell everyone' signal strong advocacy. This theme helps identify promoters versus passives.",
        responses: [
          { id: "r20", text: "Already told three colleagues about it", code: "NPS_PROMOTER", sentiment: "positive" },
          { id: "r21", text: "Would definitely recommend to my team", code: "NPS_RECOMMEND", sentiment: "positive" },
          { id: "r22", text: "Best tool we've used for this purpose", code: "NPS_BEST_TOOL", sentiment: "positive" },
        ],
      },
      {
        id: "t8",
        name: "Conditional Recommendation",
        description: "Recommendation with caveats or conditions",
        reasoning: "Responses here show moderate satisfaction but include conditions or limitations. Phrases like 'if they need X', 'for small teams', or 'once they fix Y' indicate conditional advocacy. This helps identify passives who could become promoters with improvements.",
        responses: [
          { id: "r23", text: "Would recommend for small teams, not enterprise", code: "NPS_CONDITIONAL_SIZE", sentiment: "neutral" },
          { id: "r24", text: "Good if you need basic features", code: "NPS_CONDITIONAL_FEATURES", sentiment: "neutral" },
        ],
      },
    ],
  },
];

// Overall codeframe - aggregated themes across all questions
export const overallCodeframe = {
  totalQuestions: questionLevelData.length,
  totalThemes: questionLevelData.reduce((sum, q) => sum + q.themes.length, 0),
  totalResponses: questionLevelData.reduce(
    (sum, q) => sum + q.themes.reduce((themeSum, t) => themeSum + t.responses.length, 0),
    0
  ),
  allThemes: questionLevelData.flatMap(q => q.themes),
};

