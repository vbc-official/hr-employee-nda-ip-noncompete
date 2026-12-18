<#
.SYNOPSIS
PowerShell runner for standalone skill repository hr-employee-nda-ip-noncompete.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/hr-employee-nda-ip-noncompete'
)

$ErrorActionPreference = 'Stop'
$SkillId = '067'
$SkillSlug = 'hr-employee-nda-ip-noncompete'
$RepoUrl = 'https://github.com/vbc-official/hr-employee-nda-ip-noncompete.git'

$RequiredInputs = @(
    @{ Field = 'Danh mục thông tin mật cần bảo vệ'; Detail = 'Mã nguồn, thuật toán, công thức, danh sách khách hàng, bảng giá, chiến lược kinh doanh, tài liệu tài chính.' },
    @{ Field = 'Phạm vi tài sản trí tuệ phát sinh'; Detail = 'Phần mềm, thiết kế, nội dung sáng tạo, sáng chế do nhân viên tạo ra trong giờ làm việc hoặc sử dụng tài nguyên công ty.' },
    @{ Field = 'Thời hạn bảo mật sau nghỉ việc'; Detail = 'Số năm bảo mật sau khi chấm dứt HĐLĐ (thường 2 đến 5 năm).' },
    @{ Field = 'Chính sách hỗ trợ cho điều khoản không cạnh tranh (nếu có)'; Detail = 'Có chi trả khoản phụ cấp/bồi hoàn hạn chế cạnh tranh sau nghỉ việc hay không.' }
)
$Checklist = @(
    'Văn bản Thỏa thuận Bảo mật thông tin (NDA) & Quyền Sở hữu trí tuệ tách biệt HĐLĐ.',
    'Danh mục phân loại tài sản thông tin mật của doanh nghiệp.',
    'Điều khoản bổ sung vào Nội quy lao động về bảo vệ bí mật kinh doanh, công nghệ.',
    'Mẫu Giấy xác nhận tuân thủ bảo mật và xóa dữ liệu khi nghỉ việc (Exit NDA Reminder).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thỏa thuận bảo mật thông tin (NDA) và quyền sở hữu trí tuệ nhân sự'
            Category = 'Nhân sự, Lao động, Lương & BHXH 2026'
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
