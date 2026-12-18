#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="344"
SKILL_SLUG="gro-quiz-calculator-lead-magnet"
REPO_URL="https://github.com/vbc-official/gro-quiz-calculator-lead-magnet.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Target Audience & Core Decision" "What the user is trying to figure out (e.g., savings potential, maturity score, product fit)."
  printf '  - %s: %s\n' "Calculation or Scoring Logic" "Transparent benchmark formulas or point-scoring rules mapping inputs to outcomes."
  printf '  - %s: %s\n' "Downstream Routing & CRM" "How results map to sales tiers, dynamic email sequences, or recommended SKUs."
  printf '  - %s: %s\n' "Traffic & Paid Media Context" "Primary acquisition source (Meta, Google, organic) and target Cost Per Lead (CPL)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Question-by-question flow and branching/scoring logic spec."
  printf '%s\n' "2. [ ] Result archetype templates and conservative ROI formula sheet."
  printf '%s\n' "3. [ ] CRM property mapping and segmented 3-email follow-up plan."
  printf '%s\n' "4. [ ] Step-level funnel tracking specification."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Choose Calculator vs. Diagnostic Quiz Format"
  printf '   - %s\n' "Use an ROI/Savings Calculator when the buyer needs a business case (B2B SaaS, agencies, fintech)."
  printf '   - %s\n' "Use a Diagnostic Quiz / Product Finder when the buyer faces choice overload (skincare, supplements, complex tiers)."
  printf '%s\n' "2. Design the 5-8 Question Flow"
  printf '   - %s\n' "Start with 2 easy, non-threatening context questions to build micro-commitment."
  printf '   - %s\n' "Place 1-2 qualification questions (budget, team size, timeline) in the middle, and capture email/name right before revealing the detailed report."
  printf '%s\n' "3. Build Transparent Scoring & Result Archetypes"
  printf '   - %s\n' "Define 3-4 clear result tiers or archetypes with specific next steps and benchmark comparisons."
  printf '   - %s\n' "Ensure calculator formulas use conservative, defensible assumptions (with an option to inspect or adjust inputs)."
  printf '%s\n' "4. Connect Results to Dynamic Follow-Up"
  printf '   - %s\n' "Pass quiz answers and calculated score directly into CRM/ESP properties."
  printf '   - %s\n' "Send a tailored results email + 3-part nurture sequence specific to the user's archetype or bottleneck."
  printf '%s\n' "5. Optimize Drop-Off by Question Step"
  printf '   - %s\n' "Instrument `Quiz_Started`, `Question_N_Answered`, `Lead_Captured`, and `Result_CTA_Clicked`."
  printf '   - %s\n' "Rewrite or remove any single question causing > 15% step drop-off."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "Target Quiz Start-to-Completion Rate: >= 55-70%."
  printf '  * %s\n' "Question Cap: 5-8 questions maximum; <= 20% of questions should ask for sensitive company/budget data."
  printf '  * %s\n' "Result Page Rule: Must include Personalized Score/Output + Why It Matters + 1 Clear Next-Step CTA."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
