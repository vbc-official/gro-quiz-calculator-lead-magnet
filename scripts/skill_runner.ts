import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
