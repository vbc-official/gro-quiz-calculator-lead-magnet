#!/usr/bin/env python3
"""Python runner and input validator for gro-quiz-calculator-lead-magnet."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
