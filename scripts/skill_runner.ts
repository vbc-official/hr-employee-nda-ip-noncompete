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

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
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
