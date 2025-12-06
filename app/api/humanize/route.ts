/**
 * Simple Humanizer API - No BS, Just What Works
 */

import { NextRequest, NextResponse } from "next/server";
import {
  EnhancedNaturalHumanizerEngine,
  HumanizationOptions,
} from "@/lib/enhanced-natural-humanizer";
import { validateInputText, extractDisplayMetrics } from "@/lib/utils";

interface HumanizeRequest {
  text: string;
  options?: Partial<HumanizationOptions>;
}

// POST /api/humanize
export async function POST(request: NextRequest) {
  try {
    const body: HumanizeRequest = await request.json();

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

    console.log("🚀 Universal Humanizer - Works with ANY Text");
    console.log("📝 Input length:", body.text.length);

    const humanizerEngine = new EnhancedNaturalHumanizerEngine(body.options);
    const result = await humanizerEngine.humanize(body.text);

    console.log("✅ Done. Confidence:", result.confidence + "%");
    console.log("🔄 Changes:", result.transformations.length);
    console.log("🎯 AI Risk:", result.metrics.aiDetectionRisk);

    const displayMetrics = extractDisplayMetrics(result);

    return NextResponse.json({
      success: true,
      data: {
        result,
        metrics: displayMetrics,
        engineInfo: {
          version: "Universal Humanizer - Works with ANY Text",
          transformationCount: result.transformations.length,
          confidenceScore: result.confidence,
          aiRiskLevel: result.metrics.aiDetectionRisk,
        },
      },
    });
  } catch (error) {
    console.error("❌ Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Processing failed",
      },
      { status: 500 }
    );
  }
}

// GET /api/humanize
export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Universal Humanizer API - Works with ANY Text",
    version: "3.0.0",
  });
}
