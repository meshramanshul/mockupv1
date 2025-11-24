import type { ResearchContext, ThemeData, Question, User, Session, Project, ProjectStudy, Respondent } from '../types'

// Mock data for the application

export const mockResearchContext: ResearchContext = {
  objectives: "Understand drivers of NPS shifts, identify friction points in purchase journey, validate new feature hypotheses",
  brandLexicon: "Premium, Reliable, Innovative, Customer-First, Sustainable, Trustworthy",
  hypotheses: "Price sensitivity varies by segment; Support quality impacts retention more than acquisition"
}

export const mockThemeData: ThemeData[] = [
  { 
    name: "Product Quality", 
    mentions: 324, 
    positive: 0.78, 
    negative: 0.07, 
    questions: 3,
    respondents: 287,
    percentageOfTotal: 26,
    overallSentiment: 'positive',
    sampleResponses: [
      { respondentId: "R001", verbatim: "The quality is exceptional and the design is modern.", sentiment: "positive" },
      { respondentId: "R015", verbatim: "Very durable materials, exceeded my expectations.", sentiment: "positive" },
      { respondentId: "R032", verbatim: "Premium feel, worth the price.", sentiment: "positive" },
      { respondentId: "R045", verbatim: "Good quality but could be better.", sentiment: "neutral" },
      { respondentId: "R067", verbatim: "Quality has declined compared to previous versions.", sentiment: "negative" },
      { respondentId: "R089", verbatim: "Excellent build quality and attention to detail.", sentiment: "positive" }
    ]
  },
  { 
    name: "Customer Service", 
    mentions: 287, 
    positive: 0.45, 
    negative: 0.30, 
    questions: 3,
    respondents: 245,
    percentageOfTotal: 23,
    overallSentiment: 'mixed',
    sampleResponses: [
      { respondentId: "R002", verbatim: "Customer service response times need improvement.", sentiment: "negative" },
      { respondentId: "R012", verbatim: "Support team was helpful and resolved my issue quickly.", sentiment: "positive" },
      { respondentId: "R028", verbatim: "Mixed experience with support, sometimes good sometimes slow.", sentiment: "neutral" },
      { respondentId: "R041", verbatim: "Very professional and courteous support staff.", sentiment: "positive" },
      { respondentId: "R056", verbatim: "Had to wait too long for a response.", sentiment: "negative" },
      { respondentId: "R073", verbatim: "Support quality varies depending on the issue.", sentiment: "neutral" }
    ]
  },
  { 
    name: "Pricing", 
    mentions: 198, 
    positive: 0.62, 
    negative: 0.10, 
    questions: 3,
    respondents: 189,
    percentageOfTotal: 16,
    overallSentiment: 'positive',
    sampleResponses: [
      { respondentId: "R004", verbatim: "Great value for money with premium features.", sentiment: "positive" },
      { respondentId: "R018", verbatim: "Pricing is competitive compared to alternatives.", sentiment: "positive" },
      { respondentId: "R031", verbatim: "Fair pricing for what you get.", sentiment: "positive" },
      { respondentId: "R044", verbatim: "A bit expensive but worth it.", sentiment: "neutral" },
      { respondentId: "R059", verbatim: "Price could be more competitive.", sentiment: "negative" },
      { respondentId: "R082", verbatim: "Excellent pricing structure and transparency.", sentiment: "positive" }
    ]
  },
  { 
    name: "Delivery Time", 
    mentions: 176, 
    positive: 0.65, 
    negative: 0.15, 
    questions: 3,
    respondents: 165,
    percentageOfTotal: 14,
    overallSentiment: 'positive',
    sampleResponses: [
      { respondentId: "R005", verbatim: "Fast delivery, arrived earlier than expected.", sentiment: "positive" },
      { respondentId: "R019", verbatim: "Delivery was on time and well-packaged.", sentiment: "positive" },
      { respondentId: "R033", verbatim: "Satisfactory delivery speed.", sentiment: "neutral" },
      { respondentId: "R047", verbatim: "Delivery took longer than promised.", sentiment: "negative" },
      { respondentId: "R061", verbatim: "Quick and efficient delivery process.", sentiment: "positive" },
      { respondentId: "R074", verbatim: "Delivery times are reasonable.", sentiment: "positive" }
    ]
  },
  { 
    name: "User Experience", 
    mentions: 143, 
    positive: 0.70, 
    negative: 0.08, 
    questions: 3,
    respondents: 132,
    percentageOfTotal: 11,
    overallSentiment: 'positive',
    sampleResponses: [
      { respondentId: "R003", verbatim: "Easy to use and very intuitive interface.", sentiment: "positive" },
      { respondentId: "R017", verbatim: "Smooth user experience, no learning curve.", sentiment: "positive" },
      { respondentId: "R030", verbatim: "Interface could be more user-friendly.", sentiment: "negative" },
      { respondentId: "R043", verbatim: "Great UX design and navigation.", sentiment: "positive" },
      { respondentId: "R058", verbatim: "User experience is generally good.", sentiment: "neutral" },
      { respondentId: "R071", verbatim: "Excellent user interface and workflow.", sentiment: "positive" }
    ]
  },
  { 
    name: "Features", 
    mentions: 112, 
    positive: 0.68, 
    negative: 0.07, 
    questions: 3,
    respondents: 98,
    percentageOfTotal: 9,
    overallSentiment: 'positive',
    sampleResponses: [
      { respondentId: "R006", verbatim: "Great value for money with premium features.", sentiment: "positive" },
      { respondentId: "R020", verbatim: "Comprehensive feature set meets all my needs.", sentiment: "positive" },
      { respondentId: "R034", verbatim: "Good features but could use more customization.", sentiment: "neutral" },
      { respondentId: "R048", verbatim: "Missing some key features I expected.", sentiment: "negative" },
      { respondentId: "R062", verbatim: "Feature-rich and well-implemented.", sentiment: "positive" },
      { respondentId: "R075", verbatim: "Features are useful and well-designed.", sentiment: "positive" }
    ]
  },
]

export const mockQuestions: Question[] = [
  {
    id: 1,
    question: "What do you like most about our product?",
    responses: 1247,
    positive: { percentage: 82, count: Math.round(1247 * 0.82) },
    neutral: { percentage: 15, count: Math.round(1247 * 0.15) },
    negative: { percentage: 3, count: 1247 - Math.round(1247 * 0.82) - Math.round(1247 * 0.15) },
    topTheme: "Product Quality",
    themeDistribution: [
      { theme: "Product Quality", count: 456, percentage: 36.6 },
      { theme: "User Experience", count: 342, percentage: 27.4 },
      { theme: "Features", count: 289, percentage: 23.2 },
      { theme: "Pricing", count: 160, percentage: 12.8 }
    ],
    sampleResponses: [
      {
        respondentId: "R001",
        verbatim: "The quality is exceptional and the design is modern.",
        reasoning: "The respondent highlights product quality and design aesthetics, indicating strong positive sentiment towards core product attributes."
      },
      {
        respondentId: "R003",
        verbatim: "Easy to use and very intuitive interface.",
        reasoning: "Focus on usability and user experience suggests the product meets accessibility expectations and provides a smooth interaction."
      },
      {
        respondentId: "R005",
        verbatim: "Great value for money with premium features.",
        reasoning: "Emphasizes value proposition and feature richness, showing appreciation for the balance between cost and functionality."
      },
      {
        respondentId: "R002",
        verbatim: "The product works well but customer service needs improvement.",
        reasoning: "Mixed sentiment with positive product evaluation but concern about support services, indicating a gap in service quality."
      },
      {
        respondentId: "R004",
        verbatim: "Good features but pricing could be more competitive.",
        reasoning: "Acknowledges product strengths while expressing price sensitivity, suggesting potential barrier to broader adoption."
      },
      {
        respondentId: "R006",
        verbatim: "Satisfactory experience overall, some features could be enhanced.",
        reasoning: "Neutral to positive sentiment with constructive feedback, indicating room for incremental improvements."
      }
    ]
  },
  {
    id: 2,
    question: "What improvements would you suggest?",
    responses: 1198,
    positive: { percentage: 25, count: Math.round(1198 * 0.25) },
    neutral: { percentage: 45, count: Math.round(1198 * 0.45) },
    negative: { percentage: 30, count: 1198 - Math.round(1198 * 0.25) - Math.round(1198 * 0.45) },
    topTheme: "Customer Support",
    themeDistribution: [
      { theme: "Customer Support", count: 420, percentage: 35.1 },
      { theme: "Features", count: 359, percentage: 30.0 },
      { theme: "User Experience", count: 239, percentage: 19.9 },
      { theme: "Pricing", count: 180, percentage: 15.0 }
    ],
    sampleResponses: [
      {
        respondentId: "R002",
        verbatim: "Better customer service response times.",
        reasoning: "Identifies customer support responsiveness as a key improvement area, suggesting current service delays impact satisfaction."
      },
      {
        respondentId: "R004",
        verbatim: "More customization options would be helpful.",
        reasoning: "Requests increased personalization capabilities, indicating desire for more flexible product configuration."
      },
      {
        respondentId: "R006",
        verbatim: "The pricing could be more competitive.",
        reasoning: "Price sensitivity concern suggesting the product may be perceived as expensive relative to alternatives."
      },
      {
        respondentId: "R001",
        verbatim: "Need better integration with other tools we use.",
        reasoning: "Highlights integration needs, suggesting workflow compatibility is important for user productivity."
      },
      {
        respondentId: "R003",
        verbatim: "More frequent updates and feature releases.",
        reasoning: "Desires faster product evolution, indicating expectation for continuous innovation and improvement."
      },
      {
        respondentId: "R005",
        verbatim: "Improved documentation and training materials.",
        reasoning: "Focus on knowledge resources suggests users need better guidance to maximize product value."
      }
    ]
  },
  {
    id: 3,
    question: "How would you rate your overall experience?",
    responses: 1247,
    positive: { percentage: 68, count: Math.round(1247 * 0.68) },
    neutral: { percentage: 22, count: Math.round(1247 * 0.22) },
    negative: { percentage: 10, count: 1247 - Math.round(1247 * 0.68) - Math.round(1247 * 0.22) },
    topTheme: "User Experience",
    themeDistribution: [
      { theme: "User Experience", count: 498, percentage: 39.9 },
      { theme: "Product Quality", count: 374, percentage: 30.0 },
      { theme: "Features", count: 249, percentage: 20.0 },
      { theme: "Customer Support", count: 126, percentage: 10.1 }
    ],
    sampleResponses: [
      {
        respondentId: "R001",
        verbatim: "Overall very satisfied with the product.",
        reasoning: "Strong positive sentiment indicating high overall satisfaction and product-market fit."
      },
      {
        respondentId: "R003",
        verbatim: "Good experience but room for improvement.",
        reasoning: "Moderately positive with constructive outlook, suggesting product meets needs but has enhancement potential."
      },
      {
        respondentId: "R005",
        verbatim: "Would recommend to others.",
        reasoning: "Advocacy indicator showing strong satisfaction and willingness to promote the product."
      },
      {
        respondentId: "R002",
        verbatim: "The experience was okay, nothing exceptional.",
        reasoning: "Neutral sentiment suggesting product meets basic expectations but lacks standout features."
      },
      {
        respondentId: "R004",
        verbatim: "Satisfied with most aspects, some areas need work.",
        reasoning: "Balanced view acknowledging strengths while identifying improvement opportunities."
      },
      {
        respondentId: "R006",
        verbatim: "Decent product but could be better.",
        reasoning: "Moderate satisfaction with implicit expectation for enhanced performance or features."
      }
    ]
  },
  {
    id: 4,
    question: "What features do you think could enhance your experience?",
    responses: 1245,
    positive: { percentage: 68, count: Math.round(1245 * 0.68) },
    neutral: { percentage: 12, count: Math.round(1245 * 0.12) },
    negative: { percentage: 20, count: 1245 - Math.round(1245 * 0.68) - Math.round(1245 * 0.12) },
    topTheme: "Features",
    themeDistribution: [
      { theme: "Features", count: 498, percentage: 40.0 },
      { theme: "User Experience", count: 373, percentage: 30.0 },
      { theme: "Product Quality", count: 249, percentage: 20.0 },
      { theme: "Pricing", count: 125, percentage: 10.0 }
    ],
    sampleResponses: [
      {
        respondentId: "R001",
        verbatim: "More integration options with other tools.",
        reasoning: "Workflow integration need suggesting users want seamless connectivity with existing tool ecosystem."
      },
      {
        respondentId: "R003",
        verbatim: "Enhanced mobile app functionality.",
        reasoning: "Mobile experience enhancement request indicating importance of on-the-go access and mobile-first features."
      },
      {
        respondentId: "R005",
        verbatim: "Better analytics and reporting features.",
        reasoning: "Data insights demand showing users want more comprehensive analytics capabilities for decision-making."
      },
      {
        respondentId: "R002",
        verbatim: "More automation features to save time.",
        reasoning: "Efficiency focus suggesting users seek ways to reduce manual work through automation."
      },
      {
        respondentId: "R004",
        verbatim: "Improved user interface design.",
        reasoning: "UI/UX improvement request indicating current design may have usability or aesthetic gaps."
      },
      {
        respondentId: "R006",
        verbatim: "Better search and filtering capabilities.",
        reasoning: "Information discovery need suggesting current search functionality may be insufficient."
      }
    ]
  },
  {
    id: 5,
    question: "Are there any specific changes you would recommend?",
    responses: 1245,
    positive: { percentage: 45, count: Math.round(1245 * 0.45) },
    neutral: { percentage: 35, count: Math.round(1245 * 0.35) },
    negative: { percentage: 20, count: 1245 - Math.round(1245 * 0.45) - Math.round(1245 * 0.35) },
    topTheme: "Customer Support",
    themeDistribution: [
      { theme: "Customer Support", count: 498, percentage: 40.0 },
      { theme: "Features", count: 373, percentage: 30.0 },
      { theme: "User Experience", count: 249, percentage: 20.0 },
      { theme: "Pricing", count: 125, percentage: 10.0 }
    ],
    sampleResponses: [
      {
        respondentId: "R002",
        verbatim: "Faster response times from support team.",
        reasoning: "Support responsiveness concern indicating current service speed impacts user satisfaction."
      },
      {
        respondentId: "R004",
        verbatim: "More frequent product updates.",
        reasoning: "Product evolution expectation suggesting users want to see continuous innovation and improvements."
      },
      {
        respondentId: "R006",
        verbatim: "Better documentation and tutorials.",
        reasoning: "Knowledge resource need indicating users require better self-service learning materials."
      },
      {
        respondentId: "R001",
        verbatim: "More proactive communication about new features.",
        reasoning: "Communication preference suggesting users want better awareness of product enhancements."
      },
      {
        respondentId: "R003",
        verbatim: "Improved onboarding process for new users.",
        reasoning: "Onboarding experience concern indicating initial user experience may be challenging."
      },
      {
        respondentId: "R005",
        verbatim: "Better handling of edge cases and bugs.",
        reasoning: "Quality and reliability focus suggesting product stability needs improvement in certain scenarios."
      }
    ]
  },
]

export const mockUsers: User[] = [
  {
    id: 1,
    name: "Alex Johnson",
    q1Sentiment: "positive",
    q2Sentiment: "negative",
    q3Sentiment: "neutral"
  },
  {
    id: 2,
    name: "Maria Garcia",
    q1Sentiment: "neutral",
    q2Sentiment: "positive",
    q3Sentiment: "negative"
  },
  {
    id: 3,
    name: "David Chen",
    q1Sentiment: "neutral",
    q2Sentiment: "negative",
    q3Sentiment: "positive"
  },
  {
    id: 4,
    name: "Sarah Williams",
    q1Sentiment: "negative",
    q2Sentiment: "positive",
    q3Sentiment: "neutral"
  },
  {
    id: 5,
    name: "Danny Donahue",
    q1Sentiment: "positive",
    q2Sentiment: "negative",
    q3Sentiment: "neutral"
  },
]

export const mockSessions: Session[] = [
  { id: 1, name: "Sophie T.", type: "IDI", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 2, name: "Liam K.", type: "IDI", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 3, name: "Olivia J.", type: "IDI", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 4, name: "Noah P.", type: "IDI", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 5, name: "Ava L.", type: "IDI", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 6, name: "Ethan M.", type: "IDI", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 7, name: "Isabella N.", type: "FG", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 8, name: "Lucas R.", type: "FG", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
  { id: 9, name: "Mia S.", type: "FG", date: "2026-12-01", duration: "25 min", keyMoments: 3, sentiment: { positive: 1, neutral: 1, negative: 1 } },
]

export const totalResponses: number = 1319
export const totalSessions: number = 98

export const mockRespondents: Respondent[] = [
  { 
    id: 'R001', 
    gender: 'Female', 
    age: 28, 
    location: 'Urban', 
    responses: 8, 
    theme: 'Product Quality', 
    sentiment: 'positive',
    responseDetails: [
      { questionId: 1, text: 'The quality is exceptional and the design is modern.', theme: 'Product Quality', sentiment: 'positive' },
      { questionId: 1, text: 'Very durable materials, exceeded my expectations.', theme: 'Product Quality', sentiment: 'positive' },
      { questionId: 3, text: 'Premium feel, worth the price.', theme: 'Product Quality', sentiment: 'positive' },
      { questionId: 1, text: 'Love the smooth experience.', theme: 'User Experience', sentiment: 'positive' }
    ]
  },
  { 
    id: 'R002', 
    gender: 'Male', 
    age: 38, 
    location: 'Suburban', 
    responses: 12, 
    theme: 'Customer Service', 
    sentiment: 'negative',
    responseDetails: [
      { questionId: 2, text: 'Better customer service response times.', theme: 'Customer Service', sentiment: 'negative' },
      { questionId: 2, text: 'Some minor issues with durability.', theme: 'Product Quality', sentiment: 'negative' },
      { questionId: 3, text: 'The experience was okay, nothing exceptional.', theme: 'User Experience', sentiment: 'neutral' }
    ]
  },
  { 
    id: 'R003', 
    gender: 'Female', 
    age: 22, 
    location: 'Urban', 
    responses: 5, 
    theme: 'User Experience', 
    sentiment: 'positive',
    responseDetails: [
      { questionId: 2, text: 'Easy to use and very intuitive interface.', theme: 'User Experience', sentiment: 'positive' },
      { questionId: 1, text: 'Great user interface and workflow.', theme: 'User Experience', sentiment: 'positive' }
    ]
  },
  { 
    id: 'R004', 
    gender: 'Male', 
    age: 47, 
    location: 'Rural', 
    responses: 9, 
    theme: 'Pricing', 
    sentiment: 'neutral',
    responseDetails: [
      { questionId: 2, text: 'Good quality but could be better.', theme: 'Product Quality', sentiment: 'neutral' },
      { questionId: 3, text: 'A bit expensive but worth it.', theme: 'Pricing', sentiment: 'neutral' },
      { questionId: 2, text: 'The pricing could be more competitive.', theme: 'Pricing', sentiment: 'negative' }
    ]
  },
  { 
    id: 'R005', 
    gender: 'Female', 
    age: 41, 
    location: 'Urban', 
    responses: 15, 
    theme: 'Delivery Time', 
    sentiment: 'positive',
    responseDetails: [
      { questionId: 1, text: 'Great value for money with premium features.', theme: 'Pricing', sentiment: 'positive' },
      { questionId: 3, text: 'Fast delivery, arrived earlier than expected.', theme: 'Delivery Time', sentiment: 'positive' },
      { questionId: 1, text: 'Excellent build quality and attention to detail.', theme: 'Product Quality', sentiment: 'positive' }
    ]
  },
  { 
    id: 'R006', 
    gender: 'Male', 
    age: 29, 
    location: 'Suburban', 
    responses: 7, 
    theme: 'Features', 
    sentiment: 'neutral',
    responseDetails: [
      { questionId: 2, text: 'More customization options would be helpful.', theme: 'Features', sentiment: 'neutral' },
      { questionId: 3, text: 'Decent product but could be better.', theme: 'User Experience', sentiment: 'neutral' }
    ]
  },
]

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Q4 2024 Customer Satisfaction Study',
    description: 'Comprehensive analysis of customer satisfaction drivers and NPS trends',
    createdAt: '2024-10-15',
    updatedAt: '2024-12-01',
    studyCount: 3,
  },
  {
    id: '2',
    name: 'Product Launch Feedback Analysis',
    description: 'Post-launch feedback collection and sentiment analysis for new product features',
    createdAt: '2024-11-20',
    updatedAt: '2024-12-15',
    studyCount: 2,
  },
  {
    id: '3',
    name: 'Brand Perception Research',
    description: 'Understanding brand positioning and customer perception across segments',
    createdAt: '2024-09-10',
    updatedAt: '2024-11-30',
    studyCount: 4,
  },
  {
    id: '4',
    name: 'Customer Journey Mapping Study',
    description: 'Identifying friction points and opportunities in the customer purchase journey',
    createdAt: '2024-12-01',
    updatedAt: '2024-12-15',
    studyCount: 3,
  },
  {
    id: '5',
    name: 'Competitive Analysis - Market Research',
    description: 'Comparative analysis of competitor positioning and market opportunities',
    createdAt: '2024-12-10',
    updatedAt: '2024-12-12',
    studyCount: 1,
  },
  {
    id: '6',
    name: 'Retention Drivers Study',
    description: 'Analyzing factors that drive customer retention and reduce churn',
    createdAt: '2024-08-05',
    updatedAt: '2024-10-20',
    studyCount: 5,
  }
]

export const projectStudies: Record<string, ProjectStudy[]> = {
  '1': [
    {
      id: '1-1',
      name: 'Q1 Purchase Behavior Survey',
      description: 'Quantitative analysis of Q1 consumer purchasing patterns',
      type: 'quantitative',
      updatedAt: '2024-01-15'
    },
    {
      id: '1-2',
      name: 'Customer Interview Series',
      description: 'In-depth qualitative interviews with key customer segments',
      type: 'qualitative',
      updatedAt: '2024-01-10'
    },
    {
      id: '1-3',
      name: 'Brand Sentiment Analysis',
      description: 'Survey measuring brand perception and sentiment metrics',
      type: 'quantitative',
      updatedAt: '2024-01-05'
    }
  ],
  '2': [
    {
      id: '2-1',
      name: 'Feature Adoption Pulse',
      description: 'Weekly quant survey on new feature usability feedback',
      type: 'quantitative',
      updatedAt: '2024-12-12'
    },
    {
      id: '2-2',
      name: 'Beta User IDI Series',
      description: 'Qual interviews with beta customers to capture friction points',
      type: 'qualitative',
      updatedAt: '2024-12-08'
    }
  ],
  '3': [
    {
      id: '3-1',
      name: 'Brand Tracker Wave 6',
      description: 'Tracking study covering perception, preference, and top-of-mind awareness',
      type: 'quantitative',
      updatedAt: '2024-11-30'
    }
  ],
  '4': [
    {
      id: '4-1',
      name: 'Journey Mapping Diary Study',
      description: 'Qual diary sessions to capture touchpoint experiences',
      type: 'qualitative',
      updatedAt: '2024-12-14'
    }
  ],
  '5': [],
  '6': [
    {
      id: '6-1',
      name: 'Retention Quant Benchmark',
      description: 'Quant survey measuring churn risk indicators',
      type: 'quantitative',
      updatedAt: '2024-10-18'
    }
  ]
}

