/**
 * AI Pattern Detection Library
 * Analyzes text for AI-generated content patterns and characteristics
 */

export interface AISignature {
  name: string;
  category: "structural" | "lexical" | "stylistic" | "semantic" | "formatting";
  severity: "low" | "medium" | "high";
  description: string;
  patterns: RegExp[];
  weight: number;
}

export interface SignatureMatch {
  text: string;
  context: string;
  confidence: number;
  position: number;
}

export interface DetectedSignature {
  signature: AISignature;
  matches: SignatureMatch[];
  frequency: number;
  impact: number;
}

export interface TextCharacteristics {
  averageSentenceLength: number;
  vocabularyComplexity: number;
  sentenceVariation: number;
  formalityIndex: number;
  emotionalMarkers: number;
  personalPronounUsage: number;
  passiveVoiceRatio: number;
}

export interface AnalysisBreakdown {
  structuralScore: number;
  lexicalScore: number;
  stylisticScore: number;
  semanticScore: number;
  formattingScore: number;
}

export interface AnalysisResult {
  overallRisk: "low" | "medium" | "high";
  confidence: number;
  detectedSignatures: DetectedSignature[];
  textCharacteristics: TextCharacteristics;
  analysisBreakdown: AnalysisBreakdown;
  recommendations: string[];
}

export class AIPatternDetector {
  private signatures: AISignature[] = [
    // Structural patterns
    {
      name: "Repetitive Sentence Structure",
      category: "structural",
      severity: "medium",
      description:
        "Consistent sentence patterns that may indicate AI generation",
      patterns: [
        /^(In conclusion|Furthermore|Additionally|Moreover|However),/gi,
      ],
      weight: 0.7,
    },
    {
      name: "Uniform Paragraph Length",
      category: "structural",
      severity: "low",
      description: "Paragraphs of similar length throughout the text",
      patterns: [/\n\n/g],
      weight: 0.4,
    },

    // Lexical patterns
    {
      name: "AI Buzzwords",
      category: "lexical",
      severity: "high",
      description: "Common phrases used by AI models",
      patterns: [
        /\b(delve into|comprehensive|multifaceted|nuanced|intricate)\b/gi,
        /\b(it's worth noting|it's important to note|bear in mind)\b/gi,
        /\b(cutting-edge|state-of-the-art|revolutionary|groundbreaking)\b/gi,
      ],
      weight: 0.9,
    },

    // Stylistic patterns
    {
      name: "Formal Tone Consistency",
      category: "stylistic",
      severity: "medium",
      description: "Overly consistent formal tone throughout",
      patterns: [/\b(utilize|facilitate|implement|demonstrate|establish)\b/gi],
      weight: 0.6,
    },

    // Semantic patterns
    {
      name: "Generic Conclusions",
      category: "semantic",
      severity: "medium",
      description: "Vague or generic concluding statements",
      patterns: [
        /\b(in summary|to summarize|in conclusion|overall|ultimately)\b/gi,
        /\b(it is clear that|it can be concluded|this demonstrates)\b/gi,
      ],
      weight: 0.7,
    },

    // Formatting patterns
    {
      name: "Perfect Grammar",
      category: "formatting",
      severity: "low",
      description: "Unusually perfect grammar and punctuation",
      patterns: [/[.!?]\s+[A-Z]/g],
      weight: 0.3,
    },
  ];

  /**
   * Analyze text for AI patterns
   */
  async analyzeText(text: string): Promise<AnalysisResult> {
    const detectedSignatures = this.detectSignatures(text);
    const textCharacteristics = this.analyzeTextCharacteristics(text);
    const analysisBreakdown =
      this.calculateAnalysisBreakdown(detectedSignatures);

    const overallScore = this.calculateOverallScore(
      detectedSignatures,
      textCharacteristics
    );
    const overallRisk = this.determineRiskLevel(overallScore);
    const confidence = this.calculateConfidence(
      detectedSignatures,
      textCharacteristics
    );

    const recommendations = this.generateRecommendations(
      detectedSignatures,
      textCharacteristics
    );

    return {
      overallRisk,
      confidence,
      detectedSignatures,
      textCharacteristics,
      analysisBreakdown,
      recommendations,
    };
  }

  /**
   * Get all available signatures
   */
  getAllSignatures(): AISignature[] {
    return [...this.signatures];
  }

  private detectSignatures(text: string): DetectedSignature[] {
    return this.signatures
      .map((signature) => {
        const matches: SignatureMatch[] = [];

        signature.patterns.forEach((pattern) => {
          const patternMatches = Array.from(text.matchAll(pattern));
          patternMatches.forEach((match) => {
            if (match.index !== undefined) {
              const contextStart = Math.max(0, match.index - 50);
              const contextEnd = Math.min(
                text.length,
                match.index + match[0].length + 50
              );
              const context = text.slice(contextStart, contextEnd);

              matches.push({
                text: match[0],
                context,
                confidence: 0.8, // Base confidence
                position: match.index,
              });
            }
          });
        });

        const frequency = matches.length / (text.length / 1000); // Matches per 1000 chars
        const impact = Math.min(100, frequency * signature.weight * 100);

        return {
          signature,
          matches,
          frequency,
          impact,
        };
      })
      .filter((detected) => detected.matches.length > 0);
  }

  private analyzeTextCharacteristics(text: string): TextCharacteristics {
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    const words = text.split(/\s+/).filter((w) => w.length > 0);

    // Calculate various metrics
    const averageSentenceLength =
      sentences.reduce((sum, s) => sum + s.split(/\s+/).length, 0) /
        sentences.length || 0;

    const uniqueWords = new Set(words.map((w) => w.toLowerCase()));
    const vocabularyComplexity = uniqueWords.size / words.length;

    const sentenceLengths = sentences.map((s) => s.split(/\s+/).length);
    const avgLength =
      sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length;
    const variance =
      sentenceLengths.reduce(
        (sum, len) => sum + Math.pow(len - avgLength, 2),
        0
      ) / sentenceLengths.length;
    const sentenceVariation = Math.sqrt(variance) / avgLength;

    const formalWords = words.filter((w) =>
      /^(utilize|facilitate|implement|demonstrate|establish|comprehensive|multifaceted)$/i.test(
        w
      )
    );
    const formalityIndex = formalWords.length / words.length;

    const emotionalWords = words.filter((w) =>
      /^(amazing|terrible|wonderful|awful|fantastic|horrible|love|hate)$/i.test(
        w
      )
    );
    const emotionalMarkers = emotionalWords.length / words.length;

    const personalPronouns = words.filter((w) =>
      /^(i|me|my|mine|myself|you|your|yours|yourself)$/i.test(w)
    );
    const personalPronounUsage = personalPronouns.length / words.length;

    const passiveVoiceMatches =
      text.match(/\b(was|were|is|are|been|being)\s+\w+ed\b/gi) || [];
    const passiveVoiceRatio = passiveVoiceMatches.length / sentences.length;

    return {
      averageSentenceLength,
      vocabularyComplexity,
      sentenceVariation,
      formalityIndex,
      emotionalMarkers,
      personalPronounUsage,
      passiveVoiceRatio,
    };
  }

  private calculateAnalysisBreakdown(
    detectedSignatures: DetectedSignature[]
  ): AnalysisBreakdown {
    const categories = [
      "structural",
      "lexical",
      "stylistic",
      "semantic",
      "formatting",
    ] as const;

    const breakdown = categories.reduce((acc, category) => {
      const categorySignatures = detectedSignatures.filter(
        (ds) => ds.signature.category === category
      );
      const score =
        categorySignatures.reduce((sum, ds) => sum + ds.impact, 0) /
          categorySignatures.length || 0;
      acc[`${category}Score`] = Math.min(100, score);
      return acc;
    }, {} as any);

    return breakdown as AnalysisBreakdown;
  }

  private calculateOverallScore(
    detectedSignatures: DetectedSignature[],
    characteristics: TextCharacteristics
  ): number {
    const signatureScore =
      detectedSignatures.reduce(
        (sum, ds) => sum + ds.impact * ds.signature.weight,
        0
      ) / 100;

    // Factor in text characteristics
    const characteristicScore =
      (characteristics.formalityIndex > 0.1 ? 20 : 0) +
      (characteristics.sentenceVariation < 0.3 ? 30 : 0) +
      (characteristics.personalPronounUsage < 0.02 ? 25 : 0) +
      (characteristics.emotionalMarkers < 0.01 ? 25 : 0);

    return Math.min(100, signatureScore + characteristicScore);
  }

  private determineRiskLevel(score: number): "low" | "medium" | "high" {
    if (score < 30) return "low";
    if (score < 70) return "medium";
    return "high";
  }

  private calculateConfidence(
    detectedSignatures: DetectedSignature[],
    characteristics: TextCharacteristics
  ): number {
    const signatureConfidence =
      detectedSignatures.length > 0
        ? detectedSignatures.reduce((sum, ds) => sum + ds.matches.length, 0) /
          (detectedSignatures.length * 10)
        : 0;

    const characteristicConfidence = Math.min(
      1,
      (Math.abs(characteristics.formalityIndex - 0.05) +
        Math.abs(characteristics.sentenceVariation - 0.5) +
        Math.abs(characteristics.personalPronounUsage - 0.05)) /
        3
    );

    return Math.min(1, (signatureConfidence + characteristicConfidence) / 2);
  }

  private generateRecommendations(
    detectedSignatures: DetectedSignature[],
    characteristics: TextCharacteristics
  ): string[] {
    const recommendations: string[] = [];

    if (characteristics.sentenceVariation < 0.3) {
      recommendations.push(
        "Vary sentence length and structure for more natural flow"
      );
    }

    if (characteristics.formalityIndex > 0.1) {
      recommendations.push("Use more conversational language and contractions");
    }

    if (characteristics.personalPronounUsage < 0.02) {
      recommendations.push(
        "Include more personal pronouns and subjective language"
      );
    }

    if (characteristics.emotionalMarkers < 0.01) {
      recommendations.push("Add emotional expressions and personal opinions");
    }

    const buzzwordSignatures = detectedSignatures.filter(
      (ds) => ds.signature.name === "AI Buzzwords"
    );
    if (buzzwordSignatures.length > 0) {
      recommendations.push(
        "Replace AI-common phrases with more natural alternatives"
      );
    }

    if (recommendations.length === 0) {
      recommendations.push(
        "Text appears naturally written with good variation"
      );
    }

    return recommendations;
  }
}
