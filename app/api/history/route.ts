/**
 * API Route for History Management
 * Handles saving, retrieving, and managing processed text history
 */

import { NextRequest, NextResponse } from "next/server";

interface HistoryEntry {
  id: string;
  originalText: string;
  humanizedText: string;
  confidence: number;
  transformations: string[];
  timestamp: number;
  processingTime: number;
  settings: {
    style: string;
    intensity: string;
  };
  metrics?: {
    wordCount: number;
    characterCount: number;
    readabilityScore: number;
    aiRiskLevel: string;
  };
}

interface SaveHistoryRequest {
  entry: Omit<HistoryEntry, "id" | "timestamp">;
}

interface HistoryResponse {
  success: boolean;
  data?: any;
  error?: string;
}

// In a real application, this would be stored in a database
// For demo purposes, we'll use in-memory storage
let historyStore: Map<string, HistoryEntry[]> = new Map();

// POST /api/history (Save new history entry)
export async function POST(request: NextRequest) {
  try {
    const body: SaveHistoryRequest = await request.json();

    // Generate unique ID and timestamp
    const entry: HistoryEntry = {
      ...body.entry,
      id: generateId(),
      timestamp: Date.now(),
    };

    // Get session ID (in real app, this would be user ID)
    const sessionId = request.headers.get("x-session-id") || "default";

    // Get or create history for this session
    if (!historyStore.has(sessionId)) {
      historyStore.set(sessionId, []);
    }

    const userHistory = historyStore.get(sessionId)!;

    // Add new entry to beginning of array (most recent first)
    userHistory.unshift(entry);

    // Keep only last 50 entries
    if (userHistory.length > 50) {
      userHistory.splice(50);
    }

    const response: HistoryResponse = {
      success: true,
      data: {
        id: entry.id,
        totalEntries: userHistory.length,
        message: "History entry saved successfully",
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Save History Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to save history entry",
      },
      { status: 500 }
    );
  }
}

// GET /api/history (Retrieve history entries)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = request.headers.get("x-session-id") || "default";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || "";

    // Get user history
    const userHistory = historyStore.get(sessionId) || [];

    // Filter by search if provided
    let filteredHistory = userHistory;
    if (search) {
      const searchLower = search.toLowerCase();
      filteredHistory = userHistory.filter(
        (entry) =>
          entry.originalText.toLowerCase().includes(searchLower) ||
          entry.humanizedText.toLowerCase().includes(searchLower) ||
          entry.transformations.some((t) =>
            t.toLowerCase().includes(searchLower)
          )
      );
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedHistory = filteredHistory.slice(startIndex, endIndex);

    // Calculate summary statistics
    const totalEntries = filteredHistory.length;
    const averageConfidence =
      totalEntries > 0
        ? Math.round(
            filteredHistory.reduce((sum, entry) => sum + entry.confidence, 0) /
              totalEntries
          )
        : 0;

    const totalWordsProcessed = filteredHistory.reduce(
      (sum, entry) =>
        sum +
        (entry.metrics?.wordCount || entry.originalText.split(" ").length),
      0
    );

    // Prepare response
    const response: HistoryResponse = {
      success: true,
      data: {
        entries: paginatedHistory.map((entry) => ({
          ...entry,
          // Include only preview of text for list view
          originalTextPreview:
            entry.originalText.length > 100
              ? entry.originalText.substring(0, 100) + "..."
              : entry.originalText,
          humanizedTextPreview:
            entry.humanizedText.length > 100
              ? entry.humanizedText.substring(0, 100) + "..."
              : entry.humanizedText,
        })),
        pagination: {
          page,
          limit,
          total: totalEntries,
          pages: Math.ceil(totalEntries / limit),
          hasNext: endIndex < totalEntries,
          hasPrev: page > 1,
        },
        statistics: {
          totalEntries,
          averageConfidence,
          totalWordsProcessed,
          recentActivity: userHistory.slice(0, 5).map((entry) => ({
            id: entry.id,
            timestamp: entry.timestamp,
            confidence: entry.confidence,
            wordCount:
              entry.metrics?.wordCount || entry.originalText.split(" ").length,
          })),
        },
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Get History Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to retrieve history",
      },
      { status: 500 }
    );
  }
}

// DELETE /api/history (Delete history entries)
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = request.headers.get("x-session-id") || "default";
    const entryId = searchParams.get("id");
    const deleteAll = searchParams.get("all") === "true";

    if (!historyStore.has(sessionId)) {
      return NextResponse.json(
        {
          success: false,
          error: "No history found",
        },
        { status: 404 }
      );
    }

    const userHistory = historyStore.get(sessionId)!;

    if (deleteAll) {
      // Clear all history
      historyStore.set(sessionId, []);

      return NextResponse.json({
        success: true,
        data: {
          message: "All history entries deleted",
          deletedCount: userHistory.length,
        },
      });
    }

    if (entryId) {
      // Delete specific entry
      const entryIndex = userHistory.findIndex((entry) => entry.id === entryId);

      if (entryIndex === -1) {
        return NextResponse.json(
          {
            success: false,
            error: "History entry not found",
          },
          { status: 404 }
        );
      }

      const deletedEntry = userHistory.splice(entryIndex, 1)[0];

      return NextResponse.json({
        success: true,
        data: {
          message: "History entry deleted",
          deletedEntry: {
            id: deletedEntry.id,
            timestamp: deletedEntry.timestamp,
          },
        },
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: "Must specify entry ID or use all=true parameter",
      },
      { status: 400 }
    );
  } catch (error) {
    console.error("Delete History Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete history",
      },
      { status: 500 }
    );
  }
}

// PUT /api/history (Update history entry)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, updates } = body;
    const sessionId = request.headers.get("x-session-id") || "default";

    if (!historyStore.has(sessionId)) {
      return NextResponse.json(
        {
          success: false,
          error: "No history found",
        },
        { status: 404 }
      );
    }

    const userHistory = historyStore.get(sessionId)!;
    const entryIndex = userHistory.findIndex((entry) => entry.id === id);

    if (entryIndex === -1) {
      return NextResponse.json(
        {
          success: false,
          error: "History entry not found",
        },
        { status: 404 }
      );
    }

    // Update entry (only allow certain fields to be updated)
    const allowedUpdates = ["settings", "metrics"];
    const filteredUpdates = Object.keys(updates)
      .filter((key) => allowedUpdates.includes(key))
      .reduce((obj, key) => {
        obj[key] = updates[key];
        return obj;
      }, {} as any);

    userHistory[entryIndex] = {
      ...userHistory[entryIndex],
      ...filteredUpdates,
    };

    return NextResponse.json({
      success: true,
      data: {
        message: "History entry updated",
        updatedEntry: userHistory[entryIndex],
      },
    });
  } catch (error) {
    console.error("Update History Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update history entry",
      },
      { status: 500 }
    );
  }
}

// Helper function to generate unique IDs
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
