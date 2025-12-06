/**
 * API Route for Text Analysis
 * Provides detailed AI pattern detection and text characteristics analysis
 */

import { NextRequest, NextResponse } from "next/server";
import { AIPatternDetector } from "@/lib/pattern-detector";
import { validateInputText } from "@/lib/utils";

interface AnalyzeRequest {
  text: string;
  includeRecommendations?: boolean;
  detailedAnalysis?: boolean;
}

interface AnalyzeResponse {
  success: boolean;
  data?: any;
  error?: string;
}

// POST /api/analyze
export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();

    // Validate input
    const validation = validateInputText(body.text);
    if (!validation.isValid) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error,
        },
        { status: 400 }
      );
    }

    // Initialize pattern detector
    const patternDetector = new AIPatternDetector();

    // Analyze the text
    const analysisResult = await patternDetector.analyzeText(body.text);

    // Prepare response data
    const responseData = {
      overallRisk: analysisResult.overallRisk,
      confidence: Math.round(analysisResult.confidence * 100),
      detectedSignatures: analysisResult.detectedSignatures.map((sig) => ({
        name: sig.signature.name,
        category: sig.signature.category,
        severity: sig.signature.severity,
        frequency: Math.round(sig.frequency * 100) / 100,
        impact: Math.round(sig.impact * 100),
        matchCount: sig.matches.length,
        description: sig.signature.description,
        ...(body.detailedAnalysis && {
          matches: sig.matches.map((match) => ({
            text: match.text,
            context: match.context,
            confidence: Math.round(match.confidence * 100),
          })),
        }),
      })),
      textCharacteristics: {
        averageSentenceLength: Math.round(
          analysisResult.textCharacteristics.averageSentenceLength
        ),
        vocabularyComplexity: Math.round(
          analysisResult.textCharacteristics.vocabularyComplexity * 100
        ),
        sentenceVariation: Math.round(
          analysisResult.textCharacteristics.sentenceVariation * 100
        ),
        formalityIndex: Math.round(
          analysisResult.textCharacteristics.formalityIndex * 100
        ),
        emotionalMarkers: Math.round(
          analysisResult.textCharacteristics.emotionalMarkers * 100
        ),
        personalPronounUsage: Math.round(
          analysisResult.textCharacteristics.personalPronounUsage * 100
        ),
        passiveVoiceRatio: Math.round(
          analysisResult.textCharacteristics.passiveVoiceRatio * 100
        ),
      },
      analysisBreakdown: {
        structural: Math.round(
          analysisResult.analysisBreakdown.structuralScore
        ),
        lexical: Math.round(analysisResult.analysisBreakdown.lexicalScore),
        stylistic: Math.round(analysisResult.analysisBreakdown.stylisticScore),
        semantic: Math.round(analysisResult.analysisBreakdown.semanticScore),
        formatting: Math.round(
          analysisResult.analysisBreakdown.formattingScore
        ),
      },
      ...(body.includeRecommendations && {
        recommendations: analysisResult.recommendations,
      }),
    };

    const response: AnalyzeResponse = {
      success: true,
      data: responseData,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Analysis API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to analyze text",
      },
      { status: 500 }
    );
  }
}

// GET /api/analyze (for health check and signature info)
export async function GET() {
  const patternDetector = new AIPatternDetector();
  const signatures = patternDetector.getAllSignatures();

  return NextResponse.json({
    success: true,
    message: "Analysis API is running",
    availableSignatures: signatures.length,
    signatureCategories: {
      structural: signatures.filter((s) => s.category === "structural").length,
      lexical: signatures.filter((s) => s.category === "lexical").length,
      stylistic: signatures.filter((s) => s.category === "stylistic").length,
      semantic: signatures.filter((s) => s.category === "semantic").length,
      formatting: signatures.filter((s) => s.category === "formatting").length,
    },
    usage: {
      POST: "Analyze text for AI patterns",
      parameters: {
        text: "Text to analyze (required)",
        includeRecommendations:
          "Include improvement recommendations (optional)",
        detailedAnalysis: "Include detailed match information (optional)",
      },
    },
  });
}
