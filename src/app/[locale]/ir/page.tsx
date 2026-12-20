import { ogCard } from "@/lib/og";
import Image from "next/image";
import { type Locale } from "@/lib/i18n";
import { localizedAlternates, TRANSLATED_LOCALES } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { IrContactLink } from "@/components/tracked-link";
import irNotices from "@/data/ir-notices.json";
import { ScrollReveal } from "@/components/scroll-reveal";

/* ── Helper: resolve locale to a data key, defaulting non-ko to "en" ── */
type IRLocale = "ko" | "en" | "zh" | "ja" | "es" | "fr" | "ar";
const SUPPORTED: ReadonlySet<string> = new Set([
  "ko",
  "en",
  "zh",
  "ja",
  "es",
  "fr", "ar",
]);
function toIRLocale(locale: string): IRLocale {
  return SUPPORTED.has(locale) ? (locale as IRLocale) : "en";
}

/* ── Per-locale label helper (ko-specific, all others default to en) ── */
function label(locale: IRLocale, texts: Record<IRLocale, string>): string {
  return texts[locale];
}

/* ── Data records ── */

const HIGHLIGHTS: Record<
  IRLocale,
  { value: string; label: string; sub: string }[]
> = {
  ko: [
    { value: "$94B", label: "글로벌 만성통증 시장", sub: "2030년 전망" },
    { value: "Phase 2", label: "RCI001 FDA 임상", sub: "안구건조증 (IND 승인)" },
    { value: "70%", label: "개발 기간 단축", sub: "RuCIA AI 플랫폼" },
    { value: "4", label: "핵심 파이프라인", sub: "RCI001 / RCI001AH / RCI002 / RCI003" },
  ],
  en: [
    {
      value: "$94B",
      label: "Global Chronic Pain Market",
      sub: "Projected by 2030",
    },
    {
      value: "Phase 2",
      label: "RCI001 FDA Clinical Trial",
      sub: "Dry Eye Disease (IND Approved)",
    },
    {
      value: "70%",
      label: "Development Time Reduction",
      sub: "RuCIA AI Platform",
    },
    { value: "4", label: "Core Pipelines", sub: "RCI001 / RCI001AH / RCI002 / RCI003" },
  ],
  zh: [
    { value: "$94B", label: "全球慢性疼痛市场", sub: "2030年预测" },
    { value: "Phase 2", label: "RCI001 FDA临床试验", sub: "干眼症（IND已获批）" },
    { value: "70%", label: "开发周期缩短", sub: "RuCIA AI平台" },
    { value: "4", label: "核心管线", sub: "RCI001 / RCI001AH / RCI002 / RCI003" },
  ],
  ja: [
    { value: "$94B", label: "世界の慢性疼痛市場", sub: "2030年予測" },
    {
      value: "Phase 2",
      label: "RCI001 FDA臨床試験",
      sub: "ドライアイ（IND承認）",
    },
    { value: "70%", label: "開発期間短縮", sub: "RuCIA AIプラットフォーム" },
    { value: "4", label: "コアパイプライン", sub: "RCI001 / RCI001AH / RCI002 / RCI003" },
  ],
  es: [
    {
      value: "$94B",
      label: "Mercado Global de Dolor Cronico",
      sub: "Proyectado para 2030",
    },
    {
      value: "Phase 2",
      label: "Ensayo Clinico FDA RCI001",
      sub: "Ojo Seco (IND aprobado)",
    },
    {
      value: "70%",
      label: "Reduccion del Tiempo de Desarrollo",
      sub: "Plataforma RuCIA AI",
    },
    {
      value: "4",
      label: "Pipelines Principales",
      sub: "RCI001 / RCI001AH / RCI002 / RCI003",
    },
  ],
  fr: [
    {
      value: "$94B",
      label: "Marche Mondial de la Douleur Chronique",
      sub: "Projection 2030",
    },
    {
      value: "Phase 2",
      label: "Essai Clinique FDA RCI001",
      sub: "Sécheresse Oculaire (IND approuvé)",
    },
    {
      value: "70%",
      label: "Réduction du Temps de Développement",
      sub: "Plateforme RuCIA AI",
    },
    {
      value: "4",
      label: "Pipelines Principaux",
      sub: "RCI001 / RCI001AH / RCI002 / RCI003",
    },
  ],
  ar: [
    {
      value: "$94B",
      label: "سوق الألم المزمن العالمي",
      sub: "التوقعات حتى عام 2030",
    },
    {
      value: "Phase 2",
      label: "التجربة السريرية لـ RCI001 لدى FDA",
      sub: "مرض جفاف العين (تمت الموافقة على IND)",
    },
    {
      value: "70%",
      label: "تقليل وقت التطوير",
      sub: "منصة RuCIA للذكاء الاصطناعي",
    },
    { value: "4", label: "الخطوط الأساسية", sub: "RCI001 / RCI001AH / RCI002 / RCI003" },
  ],
};

const ROADMAP: Record<
  IRLocale,
  { quarter: string; title: string; status: string }[]
> = {
  ko: [
    {
      quarter: "Q3 2026",
      title: "RCI002 CRPS 희귀의약품 지정(ODD) 신청 (FDA 접수 7월)",
      status: "completed",
    },
    {
      quarter: "Q3 2026",
      title: "RCI001 국내 임상 2상 승인 (식약처, 9월 22일)",
      status: "completed",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001 국내 임상 2상 연구자 개시모임 및 시험기관별 개시 절차 (10월~)",
      status: "active",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001-AH 글로벌 동물의약품 회사 옵션 행사",
      status: "completed",
    },
  ],
  en: [
    {
      quarter: "Q3 2026",
      title: "RCI002 CRPS Orphan Drug Designation (ODD) request filed (FDA, July)",
      status: "completed",
    },
    {
      quarter: "Q3 2026",
      title: "RCI001 Korean Phase 2 approved (MFDS, Sep 22)",
      status: "completed",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001 Korean Phase 2 investigator meeting and site start-up (from Oct)",
      status: "active",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001-AH option exercised by a global animal health company",
      status: "completed",
    },
  ],
  zh: [
    {
      quarter: "Q3 2026",
      title: "RCI002 CRPS孤儿药认定(ODD)申请（FDA受理，7月）",
      status: "completed",
    },
    {
      quarter: "Q3 2026",
      title: "RCI001韩国2期临床获批（MFDS，9月22日）",
      status: "completed",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001韩国2期临床研究者会议及各试验机构启动程序（10月起）",
      status: "active",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001-AH获全球动物保健公司行使选择权",
      status: "completed",
    },
  ],
  ja: [
    {
      quarter: "Q3 2026",
      title: "RCI002 CRPS希少疾病用医薬品指定(ODD)申請（FDA受理、7月）",
      status: "completed",
    },
    {
      quarter: "Q3 2026",
      title: "RCI001韓国第2相承認（MFDS、9月22日）",
      status: "completed",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001韓国第2相の治験責任医師会議と各実施施設の立ち上げ手続き（10月~）",
      status: "active",
    },
    {
      quarter: "Q4 2026",
      title: "RCI001-AHでグローバル動物医薬品会社がオプションを行使",
      status: "completed",
    },
  ],
  es: [
    {
      quarter: "Q3 2026",
      title: "Solicitud ODD de RCI002 para CRPS presentada (FDA, julio)",
      status: "completed",
    },
    {
      quarter: "Q3 2026",
      title: "Fase 2 de RCI001 en Corea aprobada (MFDS, 22 sep.)",
      status: "completed",
    },
    {
      quarter: "Q4 2026",
      title: "Reunión de investigadores y puesta en marcha de los centros de la Fase 2 de RCI001 en Corea (desde oct.)",
      status: "active",
    },
    {
      quarter: "Q4 2026",
      title: "Opción de RCI001-AH ejercida por una empresa global de salud animal",
      status: "completed",
    },
  ],
  fr: [
    {
      quarter: "Q3 2026",
      title: "Demande ODD de RCI002 pour le CRPS déposée (FDA, juillet)",
      status: "completed",
    },
    {
      quarter: "Q3 2026",
      title: "Phase 2 de RCI001 en Corée approuvée (MFDS, 22 sept.)",
      status: "completed",
    },
    {
      quarter: "Q4 2026",
      title: "Réunion des investigateurs et mise en place des centres pour la phase 2 de RCI001 en Corée (dès oct.)",
      status: "active",
    },
    {
      quarter: "Q4 2026",
      title: "Option de RCI001-AH exercée par une entreprise mondiale de santé animale",
      status: "completed",
    },
  ],
  ar: [
    {
      quarter: "Q3 2026",
      title: "تقديم طلب تصنيف الدواء اليتيم (ODD) لـ RCI002 لحالة CRPS (FDA، يوليو)",
      status: "completed",
    },
    {
      quarter: "Q3 2026",
      title: "الموافقة على المرحلة 2 لـ RCI001 في كوريا (MFDS، 22 سبتمبر)",
      status: "completed",
    },
    {
      quarter: "Q4 2026",
      title: "اجتماع الباحثين وإجراءات تهيئة المواقع للمرحلة 2 لـ RCI001 في كوريا (منذ أكتوبر)",
      status: "active",
    },
    {
      quarter: "Q4 2026",
      title: "ممارسة شركة عالمية لصحة الحيوان خيارها بشأن RCI001-AH",
      status: "completed",
    },
  ],
};

const ICONS = {
  handshake: (
    <svg aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M20.5 11.5L14 18l-2.5-2.5" />
      <path d="M3.5 11.5L10 18l1.5-1.5" />
      <path d="M2 7.5h5l3-3 4 4 3-3h5" />
      <path d="M2 7.5l4 4" />
      <path d="M22 7.5l-4 4" />
    </svg>
  ),
  chart: (
    <svg aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M3 3v18h18" />
      <path d="M7 16l4-6 4 3 5-7" />
    </svg>
  ),
  ai: (
    <svg aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
      <path d="M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
    </svg>
  ),
  target: (
    <svg aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
};

const INVESTMENT_CASE: Record<
  IRLocale,
  {
    title: string;
    description: string;
    icon: "handshake" | "chart" | "ai" | "target";
  }[]
> = {
  ko: [
    {
      title: "검증된 라이선싱 실적",
      description:
        "한림제약 RCI001/RCI001U 국내 라이선싱 계약 완료. 다국적 동물의약품 회사 라이선싱 계약 완료. 글로벌 파트너십 확대 중.",
      icon: "handshake",
    },
    {
      title: "다각화된 수익원",
      description:
        "인체 의약품, 동물의약품, 의약품 원료 공급, CRO 서비스로 수익 다변화 및 지속가능기업 구현.",
      icon: "chart",
    },
    {
      title: "확장 가능한 AI 플랫폼",
      description:
        "RuCIA로 후보물질 발굴 시간/비용 대폭 절감. 감각 질환 전반으로 적용 확대.",
      icon: "ai",
    },
    {
      title: "국소 진통 전략의 차별성",
      description:
        "FDA·EMA가 전신 오피오이드 의존을 줄이는 대안을 우선시하는 환경에서, 관절강 국소 투여로 전신 노출을 낮추는 접근.",
      icon: "target",
    },
  ],
  en: [
    {
      title: "Proven Licensing Track Record",
      description:
        "Hanlim Pharma RCI001/RCI001U domestic licensing. multinational veterinary pharmaceutical licensing completed. Expanding global partnerships.",
      icon: "handshake",
    },
    {
      title: "Diversified Revenue Streams",
      description:
        "Human pharmaceuticals, veterinary medicines, API supply, and CRO services for revenue diversification and sustainable growth.",
      icon: "chart",
    },
    {
      title: "Scalable AI Platform",
      description:
        "RuCIA enables rapid candidate identification with significantly reduced cost and development time.",
      icon: "ai",
    },
    {
      title: "Differentiated Local Analgesia Strategy",
      description:
        "Intra-articular delivery lowers systemic exposure in a regulatory environment where FDA/EMA prioritize reducing reliance on systemic opioids.",
      icon: "target",
    },
  ],
  zh: [
    {
      title: "经验证的授权许可业绩",
      description:
        "韩林制药RCI001/RCI001U国内授权许可完成。跨国动物药品公司授权许可完成。全球合作伙伴关系持续扩大。",
      icon: "handshake",
    },
    {
      title: "多元化收入来源",
      description:
        "人用药品、动物药品、原料药供应及CRO服务，实现收入多元化与可持续发展。",
      icon: "chart",
    },
    {
      title: "可扩展的AI平台",
      description:
        "RuCIA大幅缩短候选药物发现时间与成本，向感觉疾病全领域扩展应用。",
      icon: "ai",
    },
    {
      title: "局部镇痛策略的差异化",
      description:
        "在FDA/EMA优先考虑减少全身阿片类依赖的监管环境中，采用关节腔局部给药降低全身暴露。",
      icon: "target",
    },
  ],
  ja: [
    {
      title: "実績あるライセンシング",
      description:
        "韓林製薬RCI001/RCI001U国内ライセンシング契約完了。多国籍動物薬品会社ライセンシング完了。グローバルパートナーシップ拡大中。",
      icon: "handshake",
    },
    {
      title: "多角化された収益源",
      description:
        "人体医薬品、動物用医薬品、原薬供給、CROサービスによる収益多角化と持続可能な成長の実現。",
      icon: "chart",
    },
    {
      title: "スケーラブルなAIプラットフォーム",
      description:
        "RuCIAにより候補物質の発掘時間とコストを大幅に削減。感覚疾患全般への適用拡大。",
      icon: "ai",
    },
    {
      title: "局所鎮痛戦略の差別化",
      description:
        "FDA/EMAが全身オピオイド依存の低減を優先する規制環境において、関節腔内投与により全身曝露を抑えるアプローチ。",
      icon: "target",
    },
  ],
  es: [
    {
      title: "Trayectoria Comprobada en Licencias",
      description:
        "Licencia doméstica de Hanlim Pharma RCI001/RCI001U. Licencia de farmacéutica veterinaria multinacional completada. Expansión de alianzas globales.",
      icon: "handshake",
    },
    {
      title: "Fuentes de Ingresos Diversificadas",
      description:
        "Farmaceuticos humanos, medicamentos veterinarios, suministro de API y servicios CRO para diversificacion de ingresos y crecimiento sostenible.",
      icon: "chart",
    },
    {
      title: "Plataforma de IA Escalable",
      description:
        "RuCIA permite la identificacion rapida de candidatos con reduccion significativa de costo y tiempo de desarrollo.",
      icon: "ai",
    },
    {
      title: "Estrategia Diferenciada de Analgesia Local",
      description:
        "La administracion intraarticular reduce la exposicion sistemica en un entorno regulatorio donde la FDA/EMA priorizan reducir la dependencia de opioides sistemicos.",
      icon: "target",
    },
  ],
  fr: [
    {
      title: "Bilan Eprouve en Licences",
      description:
        "Licence domestique Hanlim Pharma RCI001/RCI001U. Licence pharmaceutique vétérinaire multinationale complétée. Expansion des partenariats mondiaux.",
      icon: "handshake",
    },
    {
      title: "Sources de Revenus Diversifiees",
      description:
        "Produits pharmaceutiques humains, medicaments veterinaires, fourniture d'API et services CRO pour la diversification des revenus et la croissance durable.",
      icon: "chart",
    },
    {
      title: "Plateforme IA Evolutive",
      description:
        "RuCIA permet l'identification rapide de candidats avec une reduction significative des couts et du temps de developpement.",
      icon: "ai",
    },
    {
      title: "Strategie Differenciee d'Analgesie Locale",
      description:
        "L'administration intra-articulaire reduit l'exposition systemique dans un environnement reglementaire ou la FDA/EMA privilegient la reduction de la dependance aux opioides systemiques.",
      icon: "target",
    },
  ],
  ar: [
    {
      title: "سجل ترخيص موثوق",
      description:
        "ترخيص محلي من Hanlim Pharma لـ RCI001/RCI001U. إتمام ترخيص أدوية بيطرية متعددة الجنسيات. توسيع الشراكات العالمية.",
      icon: "handshake",
    },
    {
      title: "مصادر دخل متنوعة",
      description:
        "الأدوية البشرية، الأدوية البيطرية، توريد المواد الفعالة (API)، وخدمات CRO لتنويع الإيرادات وتحقيق نمو مستدام.",
      icon: "chart",
    },
    {
      title: "منصة ذكاء اصطناعي قابلة للتوسع",
      description:
        "تُمكّن RuCIA من تحديد المرشحين بسرعة مع خفض كبير للتكاليف ووقت التطوير.",
      icon: "ai",
    },
    {
      title: "استراتيجية مخدّرة موضعية مميزة",
      description:
        "يقلل التسليم داخل المفصل من التعرض الجهازي في بيئة تنظيمية تُعطي FDA/EMA أولوية لتقليل الاعتماد على الأفيونات الجهازية.",
      icon: "target",
    },
  ],
};

const FINANCIALS: Record<IRLocale, { label: string; value: string }[]> = {
  ko: [
    { label: "설립", value: "2018년" },
    { label: "누적 정부 과제", value: "약 50억원+" },
    {
      label: "주요 라이선싱",
      value: "한림제약 (RCI001/RCI001U), 다국적 동물의약품 회사 (RCI001AH)",
    },
    { label: "IPO 준비", value: "주관사 선정 완료 (2025)" },
    { label: "핵심 자산", value: "RuCIA 플랫폼 + 3개 파이프라인" },
    { label: "특허 포트폴리오", value: "한국/일본/미국 다수 등록" },
  ],
  en: [
    { label: "Founded", value: "2018" },
    { label: "Cumulative Gov't Grants", value: "~$4M+" },
    {
      label: "Key Licensing",
      value: "Hanlim Pharma (RCI001/RCI001U), Multinational Vet Pharma (RCI001AH)",
    },
    { label: "IPO Preparation", value: "Underwriter Selected (2025)" },
    { label: "Core Assets", value: "RuCIA Platform + 3 Pipelines" },
    { label: "Patent Portfolio", value: "Korea / Japan / US" },
  ],
  zh: [
    { label: "成立", value: "2018年" },
    { label: "累计政府资助", value: "约40亿韩元+" },
    {
      label: "主要授权许可",
      value: "韩林制药 (RCI001/RCI001U)，跨国动物药品公司 (RCI001AH)",
    },
    { label: "IPO准备", value: "承销商已选定 (2025)" },
    { label: "核心资产", value: "RuCIA平台 + 3条管线" },
    { label: "专利组合", value: "韩国/日本/美国多项注册" },
  ],
  ja: [
    { label: "設立", value: "2018年" },
    { label: "累計政府助成金", value: "約50億ウォン+" },
    {
      label: "主要ライセンシング",
      value: "韓林製薬 (RCI001/RCI001U)、多国籍動物薬品会社 (RCI001AH)",
    },
    { label: "IPO準備", value: "主幹事選定完了 (2025)" },
    { label: "コア資産", value: "RuCIAプラットフォーム + 3パイプライン" },
    { label: "特許ポートフォリオ", value: "韓国/日本/米国 多数登録" },
  ],
  es: [
    { label: "Fundada", value: "2018" },
    { label: "Subvenciones Gubernamentales Acumuladas", value: "~$4M+" },
    {
      label: "Licencias Principales",
      value:
        "Hanlim Pharma (RCI001/RCI001U), Farmacéutica Veterinaria Multinacional (RCI001AH)",
    },
    { label: "Preparación para IPO", value: "Suscriptor Seleccionado (2025)" },
    { label: "Activos Principales", value: "Plataforma RuCIA + 3 Pipelines" },
    { label: "Portafolio de Patentes", value: "Corea / Japón / EE.UU." },
  ],
  fr: [
    { label: "Fondee", value: "2018" },
    { label: "Subventions Gouvernementales Cumulées", value: "~4M$+" },
    {
      label: "Licences Principales",
      value:
        "Hanlim Pharma (RCI001/RCI001U), Pharma Vétérinaire Multinationale (RCI001AH)",
    },
    { label: "Préparation IPO", value: "Souscripteur Sélectionné (2025)" },
    { label: "Actifs Principaux", value: "Plateforme RuCIA + 3 Pipelines" },
    { label: "Portefeuille de Brevets", value: "Corée / Japon / USA" },
  ],
  ar: [
    { label: "تأسيس", value: "2018" },
    { label: "المساعدات الحكومية التراكمية", value: "~$4M+" },
    {
      label: "ترخيص رئيسي",
      value: "Hanlim Pharma (RCI001/RCI001U), Multinational Vet Pharma (RCI001AH)",
    },
    { label: "التحضير للطرح العام الأولي", value: "Underwriter Selected (2025)" },
    { label: "الأصول الأساسية", value: "RuCIA Platform + 3 Pipelines" },
    { label: "حقوق الملكية الفكرية", value: "Korea / Japan / US" },
  ],
};

const PARTNERS = [
  { name: "Hanlim Pharmaceuticals", type: "Licensing" },
  { name: "Multinational Veterinary Pharma", type: "Animal Health" },
  { name: "DT&CRO", type: "Research CRO" },
  { name: "WuXi AppTec", type: "CDMO" },
  { name: "Pharmaron", type: "CDMO" },
  { name: "Hanmi Fine Chemical", type: "CDMO" },
  { name: "Hallym Univ. Hospital", type: "Clinical Data" },
];

/* ── Inline text records for section labels ── */

const TEXT_INVESTORS: Record<IRLocale, string> = {
  ko: "투자자 정보",
  en: "Investors",
  zh: "投资者信息",
  ja: "投資家情報",
  es: "Inversionistas",
  fr: "Investisseurs",
  ar: "المستثمرون",
};

const TEXT_HEADER_DESC: Record<IRLocale, string> = {
  ko: "루다큐어는 막단백질(이온채널·GPCR)을 표적하는 AI 신약개발 기업입니다. 하나의 표적 원리를 안구건조증, 만성통증, 건선, 희귀 신경질환에 적용한 파이프라인과 확장 가능한 AI 플랫폼으로 IPO를 준비하고 있습니다.",
  en: "RudaCure is an AI drug discovery company targeting membrane proteins — ion channels and GPCRs. We are preparing for IPO with one targeting principle applied across dry eye, chronic pain, psoriasis and rare neurological disease, on a scalable AI platform.",
  zh: "RudaCure是一家靶向膜蛋白（离子通道·GPCR）的AI新药研发企业。我们以同一靶点原理覆盖干眼症、慢性疼痛、银屑病及罕见神经疾病，凭借成熟的管线和可扩展的AI平台正在准备IPO。",
  ja: "RudaCureは膜タンパク質（イオンチャネル・GPCR）を標的とするAI創薬企業です。単一の標的原理をドライアイ・慢性疼痛・乾癬・希少神経疾患へ展開したパイプラインとスケーラブルなAIプラットフォームでIPOを準備しています。",
  es: "RudaCure es una empresa de descubrimiento de farmacos con IA dirigida a proteinas de membrana: canales ionicos y GPCR. Nos preparamos para la IPO con un mismo principio de diana aplicado al ojo seco, el dolor cronico, la psoriasis y enfermedades neurologicas raras, sobre una plataforma de IA escalable.",
  fr: "RudaCure est une societe de decouverte de medicaments par IA ciblant les proteines membranaires : canaux ioniques et RCPG. Nous preparons notre IPO avec un meme principe de ciblage applique a l'oeil sec, la douleur chronique, le psoriasis et des maladies neurologiques rares, sur une plateforme IA evolutive.",
  ar: "RudaCure هي شركة اكتشاف أدوية بالذكاء الاصطناعي تستهدف البروتينات الغشائية — قنوات الأيونات وGPCRs. نحن نعد للطرح العام الأولي مع تطبيق مبدأ استهداف واحد عبر جفاف العين والألم المزمن والصدفية والأمراض العصبية النادرة، على منصة ذكاء اصطناعي قابلة للتوسع.",
};

const TEXT_STRATEGIC_ROADMAP: Record<IRLocale, string> = {
  ko: "전략 로드맵",
  en: "Strategic Roadmap",
  zh: "战略路线图",
  ja: "戦略ロードマップ",
  es: "Hoja de Ruta Estrategica",
  fr: "Feuille de Route Strategique",
  ar: "خارطة الطريق الاستراتيجية",
};

const TEXT_WHY_INVEST: Record<IRLocale, string> = {
  ko: "투자 포인트",
  en: "Why Invest",
  zh: "投资亮点",
  ja: "投資ポイント",
  es: "Por Que Invertir",
  fr: "Pourquoi Investir",
  ar: "لماذا تستثمر",
};

const TEXT_COMPANY_SNAPSHOT: Record<IRLocale, string> = {
  ko: "회사 개요",
  en: "Company Snapshot",
  zh: "公司概览",
  ja: "会社概要",
  es: "Perfil de la Empresa",
  fr: "Apercu de l'Entreprise",
  ar: "لمحة عن الشركة",
};

const TEXT_STRATEGIC_PARTNERS: Record<IRLocale, string> = {
  ko: "전략적 파트너",
  en: "Strategic Partners",
  zh: "战略合作伙伴",
  ja: "戦略的パートナー",
  es: "Socios Estrategicos",
  fr: "Partenaires Strategiques",
  ar: "الشركاء الاستراتيجيون",
};

const TEXT_PARTNERS: Record<IRLocale, string> = {
  ko: "파트너십",
  en: "Partners",
  zh: "合作伙伴",
  ja: "パートナーシップ",
  es: "Socios",
  fr: "Partenaires",
  ar: "الشركاء",
};

const TEXT_CTA_DESC: Record<IRLocale, string> = {
  ko: "투자 문의, 파트너십 제안, IR 자료 요청은 아래로 연락해 주세요.",
  en: "For investor inquiries, partnership proposals, or IR materials, please contact us.",
  zh: "如有投资咨询、合作提案或IR资料需求，请联系我们。",
  ja: "投資に関するお問い合わせ、パートナーシップのご提案、IR資料のご請求は下記までご連絡ください。",
  es: "Para consultas de inversionistas, propuestas de alianzas o materiales de IR, contactenos.",
  fr: "Pour les demandes d'investisseurs, les propositions de partenariat ou les documents IR, veuillez nous contacter.",
  ar: "لاستفسارات المستثمرين، أو مقترحات الشراكة، أو مواد العلاقات مع المستثمرين، يرجى التواصل معنا.",
};

const TEXT_CONTACT_US: Record<IRLocale, string> = {
  ko: "문의하기",
  en: "Contact Us",
  zh: "联系我们",
  ja: "お問い合わせ",
  es: "Contactenos",
  fr: "Nous Contacter",
  ar: "اتصل بنا",
};

/* ── IR notice board (shareholder meeting notices) ── */
const TEXT_NOTICES_LABEL: Record<IRLocale, string> = {
  ko: "공지사항",
  en: "Notices",
  zh: "公告",
  ja: "お知らせ",
  es: "Avisos",
  fr: "Avis",
  ar: "الإعلانات",
};

const TEXT_NOTICES_DESC: Record<IRLocale, string> = {
  ko: "주주총회 소집과 결과 등 주주께 알리는 공지를 게시합니다.",
  en: "Shareholder meeting notices and results are posted here.",
  zh: "此处发布股东大会通知及结果等面向股东的公告。",
  ja: "株主総会の招集や結果など、株主の皆様へのお知らせを掲載します。",
  es: "Aquí se publican los avisos y resultados de las juntas de accionistas.",
  fr: "Les avis et résultats des assemblées d'actionnaires sont publiés ici.",
  ar: "تُنشر هنا إعلانات ونتائج اجتماعات المساهمين.",
};

const TEXT_NOTICE_KIND: Record<"agm" | "egm", Record<IRLocale, string>> = {
  agm: { ko: "정기주총", en: "AGM", zh: "定期股东大会", ja: "定時総会", es: "JGO", fr: "AGO", ar: "عادية" },
  egm: { ko: "임시주총", en: "EGM", zh: "临时股东大会", ja: "臨時総会", es: "JGE", fr: "AGE", ar: "غير عادية" },
};

type IrNotice = {
  id: number;
  date: string;
  kind: "agm" | "egm";
  title: Record<string, string>;
  content: Record<string, string>;
};

function NoticeBoard({ locale }: { locale: IRLocale }) {
  const notices = (irNotices as IrNotice[])
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
  return (
    <section className="py-20 px-6 bg-white" id="notices">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="section-label mb-4">{label(locale, TEXT_NOTICES_LABEL)}</p>
          <h2 className="text-3xl font-light mb-3 text-gray-900">
            IR <em className="italic font-semibold">Notices</em>
          </h2>
          <p className="text-gray-600 mb-8">{label(locale, TEXT_NOTICES_DESC)}</p>
        </ScrollReveal>
        <ul className="border-t border-gray-900">
          {notices.map((n) => (
            <li key={n.id} className="border-b border-gray-200">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-baseline gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <time dateTime={n.date} className="w-24 shrink-0 text-sm tabular-nums text-gray-500">
                    {n.date}
                  </time>
                  <span className="w-20 shrink-0 text-xs font-semibold text-teal-700">
                    {TEXT_NOTICE_KIND[n.kind][locale]}
                  </span>
                  <span className="flex-1 text-[15px] font-medium text-gray-900 group-open:text-teal-700">
                    {n.title[locale] ?? n.title.en}
                  </span>
                  <span aria-hidden="true" className="text-gray-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <div
                  className="prose prose-gray max-w-none pb-6 pl-0 sm:pl-[7rem] [&_p]:text-gray-600 [&_p]:leading-relaxed [&_p]:text-[15px] [&_h3]:text-gray-800 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-3 [&_table]:text-[14px] [&_th]:w-28 [&_th]:bg-gray-50 [&_th]:font-medium [&_th]:text-gray-700 [&_td]:text-gray-700"
                  dangerouslySetInnerHTML={{ __html: n.content[locale] ?? n.content.en }}
                />
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const TEXT_META_TITLE: Record<IRLocale, string> = {
  ko: "투자자 정보 | RudaCure",
  en: "Investor Relations | RudaCure",
  zh: "投资者信息 | RudaCure",
  ja: "投資家情報 | RudaCure",
  es: "Relaciones con Inversionistas | RudaCure",
  fr: "Relations Investisseurs | RudaCure",
  ar: "العلاقات مع المستثمرين | روداكير",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = toIRLocale(loc);
  const description =
    "RudaCure investment overview, pipeline milestones, market opportunity, and 2026 strategic roadmap.";
  return {
    title: TEXT_META_TITLE[locale],
    description,
    alternates: localizedAlternates(loc, "/ir", TRANSLATED_LOCALES),
    openGraph: {
      title: TEXT_META_TITLE[locale],
      description,
      images: [
        {
          url: ogCard("ir", locale),
          width: 1200,
          height: 630,
          alt: TEXT_META_TITLE[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: TEXT_META_TITLE[locale],
      description,
      images: [ogCard("ir", locale)],
    },
  };
}

export default async function IRPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = toIRLocale(loc as Locale);

  return (
    <div className="pt-24">
      <BreadcrumbJsonLd locale={loc} navKey="nav.ir" path="/ir" />
      {/* Header */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label mb-4">
              {label(locale, TEXT_INVESTORS)}
            </p>
            <h1 className="text-5xl sm:text-6xl font-light leading-tight mb-6 text-gray-900">
              Investor{" "}
              <em className="italic font-semibold text-gradient-emerald">
                Relations
              </em>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
              {label(locale, TEXT_HEADER_DESC)}
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/ir-capital-markets.jpg"
              alt="RudaCure Central Research Institute laboratory"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="px-6 pb-20 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {HIGHLIGHTS[locale].map((h, i) => (
            <ScrollReveal key={h.label} delay={i * 70} className="h-full">
            <div className="liquid-glass h-full p-5 text-center">
              <div className="text-3xl font-bold text-gradient-emerald mb-1">
                {h.value}
              </div>
              <div className="text-sm text-gray-600">{h.label}</div>
              <div className="text-xs text-gray-600 mt-0.5">{h.sub}</div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 2026 Roadmap */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 via-white to-teal-50/20">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
          <p className="section-label mb-4">
            {label(locale, TEXT_STRATEGIC_ROADMAP)}
          </p>
          <h2 className="text-3xl font-light mb-10 text-gray-900">
            2026 <em className="italic font-semibold">Milestones</em>
          </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {ROADMAP[locale].map((item, i) => (
              <ScrollReveal key={item.quarter} delay={i * 80} className="h-full">
              <div
                className={`liquid-glass h-full p-5 ${item.status === "active" ? "border-teal-400" : ""}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className={`w-2 h-2 rounded-full ${item.status === "active" ? "bg-teal-500 animate-pulse" : "bg-gray-200"}`}
                  />
                  <span className="text-xs text-gray-600">{item.quarter}</span>
                </div>
                <p className="text-sm text-gray-700 font-medium leading-relaxed">
                  {item.title}
                </p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Case */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
          <p className="section-label mb-4">
            {label(locale, TEXT_WHY_INVEST)}
          </p>
          <h2 className="text-3xl font-light mb-10 text-gray-900">
            The Investment <em className="italic font-semibold">Case</em>
          </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INVESTMENT_CASE[locale].map((item, i) => (
              <ScrollReveal key={item.title} delay={(i % 2) * 90} className="h-full">
              <div className="liquid-glass h-full p-6">
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 mb-4">
                  {ICONS[item.icon]}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company Snapshot */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 via-white to-teal-50/20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="section-label mb-4">
              {label(locale, TEXT_COMPANY_SNAPSHOT)}
            </p>
            <h2 className="text-3xl font-light mb-8 text-gray-900">
              Key <em className="italic font-semibold">Facts</em>
            </h2>
            <div className="liquid-glass overflow-hidden">
              <table className="w-full">
                <tbody>
                  {FINANCIALS[locale].map((row, i) => (
                    <tr
                      key={row.label}
                      className={
                        i < FINANCIALS[locale].length - 1
                          ? "border-b border-gray-100"
                          : ""
                      }
                    >
                      <td className="p-4 text-sm text-gray-600">{row.label}</td>
                      <td className="p-4 text-sm text-gray-800 font-medium text-end">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <p className="section-label mb-4">
              {label(locale, TEXT_STRATEGIC_PARTNERS)}
            </p>
            <h2 className="text-3xl font-light mb-8 text-gray-900">
              {label(locale, TEXT_PARTNERS)}
            </h2>
            <div className="space-y-3">
              {PARTNERS.map((p, i) => (
                <ScrollReveal key={p.name} delay={i * 60}>
                <div
                  className="liquid-glass p-4 flex items-center justify-between"
                >
                  <span className="text-sm text-gray-700 font-medium">
                    {p.name}
                  </span>
                  <span className="text-xs text-teal-600 px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-200">
                    {p.type}
                  </span>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NoticeBoard locale={locale} />

      {/* CTA */}
      <section className="py-20 px-6 text-center bg-white">
        <div className="max-w-2xl mx-auto">
          <blockquote className="text-xl sm:text-2xl font-light italic text-gray-600 mb-8">
            &ldquo;We don&rsquo;t just treat symptoms; we heal the source of
            sensory signals.&rdquo;
          </blockquote>
          <p className="text-gray-600 mb-8">{label(locale, TEXT_CTA_DESC)}</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <IrContactLink
              href="mailto:js.shin@rudacure.com"
              channel="email"
              locale={loc}
              external
              className="btn-primary px-8 py-3 rounded-full font-semibold text-sm"
            >
              js.shin@rudacure.com
            </IrContactLink>
            <IrContactLink
              href={`/${loc}/contact`}
              channel="form"
              locale={loc}
              className="btn-outline px-8 py-3 rounded-full border text-sm font-medium"
            >
              {label(locale, TEXT_CONTACT_US)}
            </IrContactLink>
          </div>
        </div>
      </section>
    </div>
  );
}
