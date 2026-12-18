---
name: gro-quiz-calculator-lead-magnet
description: >-
  Use when: Static eBook/PDF lead magnets suffer from < 10% conversion or produce low-intent leads that ignore sales. Designs interactive ROI calculators and diagnostic quizzes that capture high-intent leads, segment buyer profiles automatically, and lower CPL vs. static PDFs. Produces: Question-by-question flow and branching/scoring logic spec. | Kích hoạt khi cần: Công cụ tính ROI và Quiz chẩn đoán tương tác thu hút Lead chất lượng - Xây dựng công cụ tính ROI và bài trắc nghiệm chẩn đoán tương tác giúp thu thập khách hàng tiềm năng ý định cao, tự động phân khúc hồ sơ mua hàng và giảm CPL so với tài liệu PDF tĩnh..
---

# Interactive ROI Calculators and Diagnostic Quizzes as Lead Magnets (Công cụ tính ROI và Quiz chẩn đoán tương tác thu hút Lead chất lượng)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-quiz-calculator-lead-magnet`
> **VI Summary:** Xây dựng công cụ tính ROI và bài trắc nghiệm chẩn đoán tương tác giúp thu thập khách hàng tiềm năng ý định cao, tự động phân khúc hồ sơ mua hàng và giảm CPL so với tài liệu PDF tĩnh.

## 1. When to Use / Khi nào kích hoạt
- Static eBook/PDF lead magnets suffer from < 10% conversion or produce low-intent leads that ignore sales.
- Prospects struggle to quantify the financial cost of their current problem or choose the right product tier.
- Paid social campaigns need an engaging, personalized top-of-funnel entry point.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Deliver genuine personalized insight before or immediately upon email capture; never bait-and-switch.
- Every quiz question should either personalize the result OR qualify the lead for sales/email segmentation.
- Keep completion time under 90 seconds (5-8 questions max) with visible progress.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Audience & Core Decision** | What the user is trying to figure out (e.g., savings potential, maturity score, product fit). |
| **Calculation or Scoring Logic** | Transparent benchmark formulas or point-scoring rules mapping inputs to outcomes. |
| **Downstream Routing & CRM** | How results map to sales tiers, dynamic email sequences, or recommended SKUs. |
| **Traffic & Paid Media Context** | Primary acquisition source (Meta, Google, organic) and target Cost Per Lead (CPL). |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Target Quiz Start-to-Completion Rate: >= 55-70%.
- Question Cap: 5-8 questions maximum; <= 20% of questions should ask for sensitive company/budget data.
- Result Page Rule: Must include Personalized Score/Output + Why It Matters + 1 Clear Next-Step CTA.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Making ROI calculators spit out absurdly inflated savings numbers that destroy buyer credibility.
- [!] Asking 15 tedious questions before showing any value, causing 70% abandonment.
- [!] Sending every quiz taker the exact same generic nurture email, wasting the segmentation data.

### Verification Checklist
- [ ] Question-by-question flow and branching/scoring logic spec.
- [ ] Result archetype templates and conservative ROI formula sheet.
- [ ] CRM property mapping and segmented 3-email follow-up plan.
- [ ] Step-level funnel tracking specification.
