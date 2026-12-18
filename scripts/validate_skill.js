#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "344",
  "slug": "gro-quiz-calculator-lead-magnet",
  "title": "Interactive ROI Calculators and Diagnostic Quizzes as Lead Magnets",
  "description": "Designs interactive ROI calculators and diagnostic quizzes that capture high-intent leads, segment buyer profiles automatically, and lower CPL vs. static PDFs.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Audience & Core Decision",
      "detail": "What the user is trying to figure out (e.g., savings potential, maturity score, product fit)."
    },
    {
      "field": "Calculation or Scoring Logic",
      "detail": "Transparent benchmark formulas or point-scoring rules mapping inputs to outcomes."
    },
    {
      "field": "Downstream Routing & CRM",
      "detail": "How results map to sales tiers, dynamic email sequences, or recommended SKUs."
    },
    {
      "field": "Traffic & Paid Media Context",
      "detail": "Primary acquisition source (Meta, Google, organic) and target Cost Per Lead (CPL)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Choose Calculator vs. Diagnostic Quiz Format",
      "actions": [
        "Use an ROI/Savings Calculator when the buyer needs a business case (B2B SaaS, agencies, fintech).",
        "Use a Diagnostic Quiz / Product Finder when the buyer faces choice overload (skincare, supplements, complex tiers)."
      ]
    },
    {
      "stepTitle": "Design the 5-8 Question Flow",
      "actions": [
        "Start with 2 easy, non-threatening context questions to build micro-commitment.",
        "Place 1-2 qualification questions (budget, team size, timeline) in the middle, and capture email/name right before revealing the detailed report."
      ]
    },
    {
      "stepTitle": "Build Transparent Scoring & Result Archetypes",
      "actions": [
        "Define 3-4 clear result tiers or archetypes with specific next steps and benchmark comparisons.",
        "Ensure calculator formulas use conservative, defensible assumptions (with an option to inspect or adjust inputs)."
      ]
    },
    {
      "stepTitle": "Connect Results to Dynamic Follow-Up",
      "actions": [
        "Pass quiz answers and calculated score directly into CRM/ESP properties.",
        "Send a tailored results email + 3-part nurture sequence specific to the user's archetype or bottleneck."
      ]
    },
    {
      "stepTitle": "Optimize Drop-Off by Question Step",
      "actions": [
        "Instrument `Quiz_Started`, `Question_N_Answered`, `Lead_Captured`, and `Result_CTA_Clicked`.",
        "Rewrite or remove any single question causing > 15% step drop-off."
      ]
    }
  ],
  "rules": [
    "Target Quiz Start-to-Completion Rate: >= 55-70%.",
    "Question Cap: 5-8 questions maximum; <= 20% of questions should ask for sensitive company/budget data.",
    "Result Page Rule: Must include Personalized Score/Output + Why It Matters + 1 Clear Next-Step CTA."
  ],
  "pitfalls": [
    "Making ROI calculators spit out absurdly inflated savings numbers that destroy buyer credibility.",
    "Asking 15 tedious questions before showing any value, causing 70% abandonment.",
    "Sending every quiz taker the exact same generic nurture email, wasting the segmentation data."
  ],
  "checklist": [
    "Question-by-question flow and branching/scoring logic spec.",
    "Result archetype templates and conservative ROI formula sheet.",
    "CRM property mapping and segmented 3-email follow-up plan.",
    "Step-level funnel tracking specification."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
