export type RedditPost = {
  title: string;
  selftext: string;
  score: number;
  permalink: string;
  subreddit: string;
};

export type ProductSourceType = 'name' | 'url';

export type ProductInputMeta = {
  rawInput: string;
  normalizedProduct: string;
  searchQuery: string;
  sourceType: ProductSourceType;
  sourceUrl?: string;
};

export type AnalysisResult = {
  pros: string[];
  cons: string[];
  feature_requests: string[];
  sentiment: {
    positive: number;
    negative: number;
  };
  decision: 'Buy' | 'Consider' | 'Avoid';
  reason: string;
};

export type SavedAnalysis = {
  id: string;
  product_name: string;
  pros: string[];
  cons: string[];
  feature_requests: string[];
  sentiment_positive: number;
  sentiment_negative: number;
  decision: AnalysisResult['decision'];
  reason: string;
  created_at: string;
};

export type AnalysisPayload = {
  id?: string;
  product: string;
  rawInput?: string;
  searchQuery?: string;
  sourceType?: ProductSourceType;
  sourceUrl?: string;
  reviews: RedditPost[];
  analysis: AnalysisResult;
  createdAt?: string;
};
