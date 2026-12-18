#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="067"
SKILL_SLUG="hr-employee-nda-ip-noncompete"
REPO_URL="https://github.com/vbc-official/hr-employee-nda-ip-noncompete.git"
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
  printf '  - %s: %s\n' "Danh mục thông tin mật cần bảo vệ" "Mã nguồn, thuật toán, công thức, danh sách khách hàng, bảng giá, chiến lược kinh doanh, tài liệu tài chính."
  printf '  - %s: %s\n' "Phạm vi tài sản trí tuệ phát sinh" "Phần mềm, thiết kế, nội dung sáng tạo, sáng chế do nhân viên tạo ra trong giờ làm việc hoặc sử dụng tài nguyên công ty."
  printf '  - %s: %s\n' "Thời hạn bảo mật sau nghỉ việc" "Số năm bảo mật sau khi chấm dứt HĐLĐ (thường 2 đến 5 năm)."
  printf '  - %s: %s\n' "Chính sách hỗ trợ cho điều khoản không cạnh tranh (nếu có)" "Có chi trả khoản phụ cấp/bồi hoàn hạn chế cạnh tranh sau nghỉ việc hay không."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Văn bản Thỏa thuận Bảo mật thông tin (NDA) & Quyền Sở hữu trí tuệ tách biệt HĐLĐ."
  printf '%s\n' "2. [ ] Danh mục phân loại tài sản thông tin mật của doanh nghiệp."
  printf '%s\n' "3. [ ] Điều khoản bổ sung vào Nội quy lao động về bảo vệ bí mật kinh doanh, công nghệ."
  printf '%s\n' "4. [ ] Mẫu Giấy xác nhận tuân thủ bảo mật và xóa dữ liệu khi nghỉ việc (Exit NDA Reminder)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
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
