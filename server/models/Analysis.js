import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    inputType: { type: String, enum: ["text", "url"], required: true },
    articleText: { type: String, default: "" },
    articleUrl: { type: String, default: "" },
    resultType: { type: String, enum: ["real", "fake", "suspicious"], required: true },
    finalLabel: { type: String, default: "Needs Verification" },
    confidence: { type: Number, required: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    reasoning: { type: [String], default: [] },
    sources: { type: [String], default: [] },
    analysisMode: { type: String, enum: ["gemini", "fallback"], default: "fallback" },
    sourceDomain: { type: String, default: "unknown" },
    sourceCredibility: { type: String, enum: ["HIGH", "MEDIUM", "LOW", "UNKNOWN"], default: "UNKNOWN" },
    sourceScore: { type: Number, default: 0 },
    claimConsistency: { type: Number, default: 0 },
    crossSourceScore: { type: Number, default: 0 },
    dateValidity: { type: Number, default: 0 },
    publishDate: { type: String, default: "" },
    author: { type: String, default: "Unknown" },
    confirmingSourceCount: { type: Number, default: 0 },
    confirmingSources: {
      type: [
        {
          title: String,
          url: String,
          domain: String,
          reputable: Boolean,
        },
      ],
      default: [],
    },
    blockchainId: { type: String, required: true },
  },
  { timestamps: true }
);

export const Analysis = mongoose.model("Analysis", analysisSchema);
