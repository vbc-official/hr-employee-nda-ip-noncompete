#!/usr/bin/env python3
"""Python runner and input validator for hr-employee-nda-ip-noncompete."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "067",
  "slug": "hr-employee-nda-ip-noncompete",
  "title": "Thỏa thuận bảo mật thông tin (NDA) và quyền sở hữu trí tuệ nhân sự",
  "description": "Soạn thảo Thỏa thuận bảo mật thông tin (NDA), chuyển giao quyền sở hữu trí tuệ (IP Assignment) và đánh giá tính khả thi pháp lý của điều khoản không cạnh tranh (Non-compete) đối với nhân sự tại Việt Nam.",
  "category": "Nhân sự, Lao động, Lương & BHXH 2026",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Danh mục thông tin mật cần bảo vệ",
      "detail": "Mã nguồn, thuật toán, công thức, danh sách khách hàng, bảng giá, chiến lược kinh doanh, tài liệu tài chính."
    },
    {
      "field": "Phạm vi tài sản trí tuệ phát sinh",
      "detail": "Phần mềm, thiết kế, nội dung sáng tạo, sáng chế do nhân viên tạo ra trong giờ làm việc hoặc sử dụng tài nguyên công ty."
    },
    {
      "field": "Thời hạn bảo mật sau nghỉ việc",
      "detail": "Số năm bảo mật sau khi chấm dứt HĐLĐ (thường 2 đến 5 năm)."
    },
    {
      "field": "Chính sách hỗ trợ cho điều khoản không cạnh tranh (nếu có)",
      "detail": "Có chi trả khoản phụ cấp/bồi hoàn hạn chế cạnh tranh sau nghỉ việc hay không."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Định nghĩa chính xác Thông tin mật và ngoại lệ",
      "actions": [
        "Liệt kê cụ thể các loại thông tin được coi là bí mật kinh doanh, bí mật công nghệ của công ty (không định nghĩa chung chung 'mọi thông tin').",
        "Quy định rõ các trường hợp ngoại lệ: thông tin đã công khai hợp pháp, thông tin buộc phải cung cấp theo yêu cầu của cơ quan nhà nước có thẩm quyền."
      ]
    },
    {
      "stepTitle": "Thiết lập điều khoản Sở hữu trí tuệ (IP Assignment)",
      "actions": [
        "Khẳng định mọi tác phẩm, mã nguồn, sáng chế, kiểu dáng tạo ra trong phạm vi nhiệm vụ được giao hoặc bằng phương tiện/kinh phí của công ty thuộc quyền sở hữu duy nhất của công ty.",
        "Yêu cầu NLĐ có nghĩa vụ bàn giao toàn bộ tài liệu thiết kế, mã nguồn, tài khoản và phối hợp ký hồ sơ đăng ký bảo hộ SHTT khi cần."
      ]
    },
    {
      "stepTitle": "Xử lý khéo léo điều khoản Không cạnh tranh (Non-compete) & Không lôi kéo",
      "actions": [
        "Cảnh báo rủi ro: Tại Việt Nam, điều khoản cấm NLĐ làm việc cho đối thủ sau khi nghỉ việc có nguy cơ cao bị vô hiệu vì xâm phạm quyền tự do lựa chọn việc làm theo Hiến pháp và BLLĐ, trừ khi được thiết kế dưới dạng Thỏa thuận dân sự độc lập có đền bù tài chính tương xứng (Garden Leave / Non-compete allowance).",
        "Tập trung mạnh vào điều khoản Không lôi kéo (Non-solicitation) nhân sự, khách hàng và Bảo mật bí mật kinh doanh theo Điều 21.2 BLLĐ."
      ]
    },
    {
      "stepTitle": "Quy định cơ chế xử lý vi phạm và bồi thường thiệt hại",
      "actions": [
        "Đưa hành vi tiết lộ bí mật kinh doanh/công nghệ, xâm phạm SHTT vào Nội quy lao động ở mức kỷ luật Sa thải (trong thời gian còn làm việc).",
        "Quy định trách nhiệm bồi thường thiệt hại thực tế theo pháp luật dân sự nếu vi phạm sau khi đã nghỉ việc."
      ]
    },
    {
      "stepTitle": "Ký tách biệt văn bản và nhắc lại khi Offboarding",
      "actions": [
        "Ký NDA & IP như một Thỏa thuận độc lập song song với HĐLĐ để giữ hiệu lực kéo dài sau khi HĐLĐ chấm dứt.",
        "Ký Biên bản nhắc lại nghĩa vụ bảo mật và xác nhận không lưu giữ dữ liệu công ty vào ngày làm việc cuối cùng."
      ]
    }
  ],
  "rules": [
    "Hiệu lực điều khoản bảo mật (Điều 21.2 BLLĐ 2019): Hợp pháp hoàn toàn nếu có thỏa thuận bằng văn bản ghi rõ nội dung, thời hạn bảo vệ bí mật kinh doanh/công nghệ, quyền lợi và việc bồi thường khi vi phạm.",
    "Quyền SHTT (Điều 39 Luật SHTT): Quyền tài sản thuộc về tổ chức giao nhiệm vụ; nhân viên chỉ giữ quyền nhân thân (tác giả) trừ khi có thỏa thuận khác.",
    "Điều khoản Non-compete: Chỉ có tính răn đe và khả năng bảo vệ cao hơn khi ký tách khỏi HĐLĐ, giới hạn phạm vi địa lý/ngành hẹp, thời gian ngắn (6-12 tháng) và có khoản chi trả bù đắp thu nhập rõ ràng."
  ],
  "pitfalls": [
    "Ghi điều khoản cấm nhân viên làm việc trong cùng ngành trên toàn cầu trong 5 năm mà không trả bất kỳ khoản bù đắp nào (rất dễ bị tuyên vô hiệu).",
    "Không quy định cụ thể thế nào là bí mật kinh doanh trong NQLĐ dẫn đến không thể sa thải nhân viên gửi dữ liệu khách hàng ra ngoài.",
    "Quên yêu cầu nhân viên bàn giao tài khoản quản trị tên miền, cloud, repository khi nghỉ việc."
  ],
  "checklist": [
    "Văn bản Thỏa thuận Bảo mật thông tin (NDA) & Quyền Sở hữu trí tuệ tách biệt HĐLĐ.",
    "Danh mục phân loại tài sản thông tin mật của doanh nghiệp.",
    "Điều khoản bổ sung vào Nội quy lao động về bảo vệ bí mật kinh doanh, công nghệ.",
    "Mẫu Giấy xác nhận tuân thủ bảo mật và xóa dữ liệu khi nghỉ việc (Exit NDA Reminder)."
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
