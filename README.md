# Interactive ROI Calculators and Diagnostic Quizzes as Lead Magnets (Công cụ tính ROI và Quiz chẩn đoán tương tác thu hút Lead chất lượng)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-quiz-calculator-lead-magnet` | **License:** MIT

- **EN:** Designs interactive ROI calculators and diagnostic quizzes that capture high-intent leads, segment buyer profiles automatically, and lower CPL vs. static PDFs.
- **VI:** **Công cụ tính ROI và Quiz chẩn đoán tương tác thu hút Lead chất lượng** - Xây dựng công cụ tính ROI và bài trắc nghiệm chẩn đoán tương tác giúp thu thập khách hàng tiềm năng ý định cao, tự động phân khúc hồ sơ mua hàng và giảm CPL so với tài liệu PDF tĩnh.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Interactive ROI Calculators and Diagnostic Quizzes as Lead Magnets** (**Công cụ tính ROI và Quiz chẩn đoán tương tác thu hút Lead chất lượng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Static eBook/PDF lead magnets suffer from < 10% conversion or produce low-intent leads that ignore sales.
- Prospects struggle to quantify the financial cost of their current problem or choose the right product tier.
- Paid social campaigns need an engaging, personalized top-of-funnel entry point.

**Sample Prompts (EN / VI):**
- *"Use `gro-quiz-calculator-lead-magnet` to execute Interactive ROI Calculators and Diagnostic Quizzes as Lead Magnets for my current project."*
- *"Áp dụng skill `gro-quiz-calculator-lead-magnet` (Công cụ tính ROI và Quiz chẩn đoán tương tác thu hút Lead chất lượng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Interactive ROI Calculators and Diagnostic Quizzes as Lead Magnets."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Deliver genuine personalized insight before or immediately upon email capture; never bait-and-switch.
- Every quiz question should either personalize the result OR qualify the lead for sales/email segmentation.
- Keep completion time under 90 seconds (5-8 questions max) with visible progress.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Audience & Core Decision** | What the user is trying to figure out (e.g., savings potential, maturity score, product fit). |
| **Calculation or Scoring Logic** | Transparent benchmark formulas or point-scoring rules mapping inputs to outcomes. |
| **Downstream Routing & CRM** | How results map to sales tiers, dynamic email sequences, or recommended SKUs. |
| **Traffic & Paid Media Context** | Primary acquisition source (Meta, Google, organic) and target Cost Per Lead (CPL). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Audience & Core Decision": "<What the user is trying to figure out (e.g., sav>",
  "Calculation or Scoring Logic": "<Transparent benchmark formulas or point-scoring >",
  "Downstream Routing & CRM": "<How results map to sales tiers, dynamic email se>",
  "Traffic & Paid Media Context": "<Primary acquisition source (Meta, Google, organi>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Choose Calculator vs. Diagnostic Quiz Format
  - Use an ROI/Savings Calculator when the buyer needs a business case (B2B SaaS, agencies, fintech).
  - Use a Diagnostic Quiz / Product Finder when the buyer faces choice overload (skincare, supplements, complex tiers).

### Step 2: Design the 5-8 Question Flow
  - Start with 2 easy, non-threatening context questions to build micro-commitment.
  - Place 1-2 qualification questions (budget, team size, timeline) in the middle, and capture email/name right before revealing the detailed report.

### Step 3: Build Transparent Scoring & Result Archetypes
  - Define 3-4 clear result tiers or archetypes with specific next steps and benchmark comparisons.
  - Ensure calculator formulas use conservative, defensible assumptions (with an option to inspect or adjust inputs).

### Step 4: Connect Results to Dynamic Follow-Up
  - Pass quiz answers and calculated score directly into CRM/ESP properties.
  - Send a tailored results email + 3-part nurture sequence specific to the user's archetype or bottleneck.

### Step 5: Optimize Drop-Off by Question Step
  - Instrument `Quiz_Started`, `Question_N_Answered`, `Lead_Captured`, and `Result_CTA_Clicked`.
  - Rewrite or remove any single question causing > 15% step drop-off.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Target Quiz Start-to-Completion Rate: >= 55-70%.
- Question Cap: 5-8 questions maximum; <= 20% of questions should ask for sensitive company/budget data.
- Result Page Rule: Must include Personalized Score/Output + Why It Matters + 1 Clear Next-Step CTA.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Making ROI calculators spit out absurdly inflated savings numbers that destroy buyer credibility.
- [!] Asking 15 tedious questions before showing any value, causing 70% abandonment.
- [!] Sending every quiz taker the exact same generic nurture email, wasting the segmentation data.

### Verification Checklist
- [ ] Question-by-question flow and branching/scoring logic spec.
- [ ] Result archetype templates and conservative ROI formula sheet.
- [ ] CRM property mapping and segmented 3-email follow-up plan.
- [ ] Step-level funnel tracking specification.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-quiz-calculator-lead-magnet.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-quiz-calculator-lead-magnet` (Windows) or `~/.gemini/config/plugins/gro-quiz-calculator-lead-magnet` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-quiz-calculator-lead-magnet/` into `.agents/skills/gro-quiz-calculator-lead-magnet` or `.claude/skills/gro-quiz-calculator-lead-magnet`.

### Repository Layout / Cấu trúc tệp
```text
gro-quiz-calculator-lead-magnet/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-quiz-calculator-lead-magnet/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
