<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-quiz-calculator-lead-magnet.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-quiz-calculator-lead-magnet'
)

$ErrorActionPreference = 'Stop'
$SkillId = '344'
$SkillSlug = 'gro-quiz-calculator-lead-magnet'
$RepoUrl = 'https://github.com/vbc-official/gro-quiz-calculator-lead-magnet.git'

$RequiredInputs = @(
    @{ Field = 'Target Audience & Core Decision'; Detail = 'What the user is trying to figure out (e.g., savings potential, maturity score, product fit).' },
    @{ Field = 'Calculation or Scoring Logic'; Detail = 'Transparent benchmark formulas or point-scoring rules mapping inputs to outcomes.' },
    @{ Field = 'Downstream Routing & CRM'; Detail = 'How results map to sales tiers, dynamic email sequences, or recommended SKUs.' },
    @{ Field = 'Traffic & Paid Media Context'; Detail = 'Primary acquisition source (Meta, Google, organic) and target Cost Per Lead (CPL).' }
)
$Checklist = @(
    'Question-by-question flow and branching/scoring logic spec.',
    'Result archetype templates and conservative ROI formula sheet.',
    'CRM property mapping and segmented 3-email follow-up plan.',
    'Step-level funnel tracking specification.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Interactive ROI Calculators and Diagnostic Quizzes as Lead Magnets'
            Category = 'Growth, Paid Ads & CRO'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
