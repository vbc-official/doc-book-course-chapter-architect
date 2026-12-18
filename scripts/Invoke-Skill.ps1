<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-book-course-chapter-architect.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-book-course-chapter-architect'
)

$ErrorActionPreference = 'Stop'
$SkillId = '418'
$SkillSlug = 'doc-book-course-chapter-architect'
$RepoUrl = 'https://github.com/vbc-official/doc-book-course-chapter-architect.git'

$RequiredInputs = @(
    @{ Field = 'Topic & Reader Transformation'; Detail = 'Subject matter, target reader/student level, and what they can do after finishing.' },
    @{ Field = 'Format & Scope'; Detail = 'Book (chapter count / target word count) or Course (module count / hours of instruction).' },
    @{ Field = 'Core Pillars & Prerequisites'; Detail = 'Key themes to cover, assumed starting knowledge, and explicit out-of-scope topics.' },
    @{ Field = 'Hands-On Artifacts'; Detail = 'Projects, exercises, templates, or quizzes to reinforce each module.' }
)
$Checklist = @(
    'Reader/Learner Positioning Statement and 4-6 measurable Learning Outcomes.',
    'Full Table of Contents / Syllabus organized into Parts with balanced word/time budgets.',
    'Detailed blueprint for every chapter/module (Objective, Subsections, Exercise, Takeaway).',
    'Prerequisite dependency check and out-of-scope list completed.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Outlining Non-Fiction Books, Guides, and Course Syllabi'
            Category = 'Technical & Business Writing'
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
