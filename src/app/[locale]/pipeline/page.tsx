import { Artwork } from "@/components/artwork";
import { pipelineSchema, serializeJsonLd } from "@/lib/schema";
import Link from "next/link";
import { ProgressBar } from "@/components/progress-bar";
import { StageRail } from "@/components/stage-rail";
import { ogCard } from "@/lib/og";
import { localizedAlternates, TRANSLATED_LOCALES } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { PipelineCtaLink } from "@/components/tracked-link";

/**
 * Closing call to action.
 *
 * The pipeline page carried no internal link of any kind, which made it the
 * most-read dead end on the site: 304 visitors over 2026-08/09 with nowhere to
 * go next. Japanese readers showed the pattern most sharply - they reach
 * /ja/pipeline but almost never /ja/ir, even though the IR page is fully
 * translated. These two links are the route between them, and the click is
 * tracked so the rate can be read rather than guessed.
 */
const APPROVAL_NEWS: Record<string, string> = {
  ko: "국내 임상 2상 승인 소식 보기",
  en: "Read the Korean Phase 2 approval news",
  zh: "查看韩国2期临床试验获批消息",
  ja: "韓国第2相承認のニュースを見る",
  es: "Leer la noticia de la aprobación en Corea",
  fr: "Lire l’annonce de l’autorisation en Corée",
  ar: "اقرأ خبر الموافقة في كوريا",
};

const CTA_HEADING: Record<string, string> = {
  ko: "파이프라인 관련 문의",
  en: "Talk to us about the pipeline",
  zh: "关于管线的咨询",
  ja: "パイプラインに関するお問い合わせ",
  es: "Hablemos sobre el pipeline",
  fr: "Échanger sur notre pipeline",
  ar: "للاستفسار عن خط التطوير",
};

const CTA_BODY: Record<string, string> = {
  ko: "개발 단계별 자료와 투자 정보를 준비해 두었습니다. 파트너십과 라이센싱 문의도 같은 창구로 받습니다.",
  en: "Stage-by-stage material and investor information are ready. Partnership and licensing enquiries come through the same channel.",
  zh: "各开发阶段资料与投资信息均已备妥。合作与授权咨询亦由同一窗口受理。",
  ja: "開発段階ごとの資料と投資情報をご用意しています。パートナーシップおよびライセンシングのお問い合わせも同じ窓口で承ります。",
  es: "Disponemos de material por fase de desarrollo e información para inversores. Las consultas de colaboración y licencias se atienden por el mismo canal.",
  fr: "Les documents par phase de développement et les informations investisseurs sont disponibles. Les demandes de partenariat et de licence passent par le même canal.",
  ar: "تتوفّر مستندات كل مرحلة تطوير ومعلومات المستثمرين. وتُستقبل طلبات الشراكة والترخيص عبر القناة نفسها.",
};

const CTA_IR: Record<string, string> = {
  ko: "투자 정보 보기",
  en: "Investor Relations",
  zh: "查看投资信息",
  ja: "投資情報を見る",
  es: "Información para inversores",
  fr: "Informations investisseurs",
  ar: "معلومات المستثمرين",
};

const CTA_CONTACT: Record<string, string> = {
  ko: "문의하기",
  en: "Contact us",
  zh: "联系我们",
  ja: "お問い合わせ",
  es: "Contactar",
  fr: "Nous contacter",
  ar: "تواصل معنا",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Per-locale SERP title + description. Non-en/ko locales previously fell back
  // to the Korean string; now each locale is localized (fallback = English).
  const META: Record<string, { title: string; description: string }> = {
    en: {
      title: "Pipeline: RCI001 Korea Phase 2 IND Approved | RudaCure",
      description:
        "RudaCure's membrane protein & gene-therapy pipeline: RCI001 dry eye (US FDA Phase 2 IND; Korean Phase 2 IND approved Sep 22, 2026), RCI002 intra-articular pain therapy, RC0125 TRPV4 gene therapy for CMT2C.",
    },
    ko: {
      title: "파이프라인: RCI001 국내 임상 2상 IND 승인 | RudaCure",
      description:
        "루다큐어의 막단백질·유전자치료 파이프라인: RCI001 안구건조증(미국 FDA 2상 IND·국내 2상 IND 2026.09.22 승인), RCI002 관절강 국소 투여 진통제, RC0125 TRPV4 유전자치료제(CMT2C).",
    },
    zh: {
      title: "研发管线：RCI001韩国2期临床试验计划获批 | RudaCure",
      description:
        "RudaCure膜蛋白与基因疗法管线：RCI001干眼症（美国FDA及韩国2期临床试验计划获批，韩国2026.09.22）、RCI002关节腔局部镇痛、RC0125靶向TRPV4的CMT2C基因疗法。",
    },
    ja: {
      title:
        "パイプライン：RCI001韓国第2相臨床試験計画承認 | RudaCure",
      description:
        "RudaCureの膜タンパク質・遺伝子治療パイプライン：RCI001ドライアイ（米FDA第2相IND・韓国第2相計画承認、2026.09.22）、RCI002関節腔内局所鎮痛、RC0125 TRPV4標的CMT2C遺伝子治療。",
    },
    es: {
      title: "Pipeline: Aprobado el ensayo de fase 2 de RCI001 en Corea | RudaCure",
      description:
        "Pipeline de proteínas de membrana y terapia génica de RudaCure: RCI001 ojo seco (IND de fase 2 en EE. UU. y Corea; autorización coreana el 22.09.2026), RCI002 dolor crónico intraarticular, RC0125 terapia génica TRPV4 para CMT2C.",
    },
    fr: {
      title:
        "Pipeline : Essai de phase 2 de RCI001 autorisé en Corée | RudaCure",
      description:
        "Pipeline protéines membranaires et thérapie génique de RudaCure : RCI001 œil sec (essais de phase 2 autorisés aux États-Unis et en Corée, le 22.09.2026 en Corée), RCI002 douleur chronique intra-articulaire, RC0125 thérapie génique TRPV4 pour la CMT2C.",
    },
    ar: {
      title: "خط التطوير: الموافقة على خطة المرحلة الثانية من RCI001 في كوريا | RudaCure",
      description:
        "خط إنتاج البروتينات الغشائية والعلاج الجيني لدى RudaCure: RCI001 لجفاف العين (الموافقة على خطتي المرحلة الثانية في أمريكا وكوريا، وكوريا في 2026.09.22)، RCI002 لعلاج الألم المفصلي، RC0125 علاج جيني لـ TRPV4 لمتلازمة CMT2C.",
    },
  };
  const m = META[locale] ?? META.en;
  const { title, description } = m;
  return {
    // `absolute` so the SERP <title> is exactly this string (no template doubling).
    title: { absolute: title },
    description,
    alternates: localizedAlternates(locale, "/pipeline", TRANSLATED_LOCALES),
    openGraph: {
      title,
      description,
      images: [
        { url: ogCard("pipeline", locale), width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogCard("pipeline", locale)],
    },
  };
}

const HEADER: Record<
  string,
  { tag: string; title1: string; title2: string; description: string }
> = {
  ko: {
    tag: "신약개발",
    title1: "Therapeutic",
    title2: "Pipeline",
    description:
      "막단백질 표적 치료제 파이프라인. RuCIA 플랫폼으로 발굴한 후보물질들이 글로벌 임상으로 진입하고 있습니다.",
  },
  en: {
    tag: "Drug Development",
    title1: "Therapeutic",
    title2: "Pipeline",
    description:
      "Membrane protein-targeted therapeutic pipeline. Candidates discovered through our RuCIA platform are advancing into global clinical trials.",
  },
  zh: {
    tag: "药物开发",
    title1: "Therapeutic",
    title2: "Pipeline",
    description:
      "膜蛋白靶向治疗管线。通过RuCIA AI平台发现的候选药物正进入全球临床试验阶段。",
  },
  ja: {
    tag: "医薬品開発",
    title1: "Therapeutic",
    title2: "Pipeline",
    description:
      "膜タンパク質標的治療パイプライン。RuCIA AIプラットフォームで発見された候補物質がグローバル臨床試験に進んでいます。",
  },
  es: {
    tag: "Desarrollo de Fármacos",
    title1: "Therapeutic",
    title2: "Pipeline",
    description:
      "Pipeline terapéutico dirigido a proteínas de membrana. Los candidatos descubiertos a través de nuestra plataforma RuCIA están avanzando hacia ensayos clínicos globales.",
  },
  fr: {
    tag: "Développement de Médicaments",
    title1: "Therapeutic",
    title2: "Pipeline",
    description:
      "Pipeline thérapeutique ciblant les protéines membranaires. Les candidats découverts via notre plateforme RuCIA progressent vers les essais cliniques mondiaux.",
  },
  ar: {
    tag: "تطوير الأدوية",
    title1: "علاجي",
    title2: "خط الإنتاج",
    description:
      "خط إنتاج علاجي يستهدف البروتينات الغشائية. المرشحون المكتشفون عبر منصتنا RuCIA يتقدمون نحو التجارب السريرية العالمية.",
  },
};

type PipelineItem = {
  name: string;
  indication: string;
  target: string;
  mechanism: string;
  status: string;
  progress: number;
  color: string;
  milestones: string[];
  details: string[];
  detailsLabel: string;
  milestonesLabel: string;
};

const PIPELINE: Record<string, PipelineItem[]> = {
  ko: [
    {
      name: "RCI001",
      indication: "안구건조증",
      target: "TRPV1-Rac1 하부 신호 조절제",
      mechanism:
        "TRPV1 채널을 직접 차단하는 기존 antagonist와 달리, RCI001은 TRPV1 하부의 Rac1/NLRP3 염증 캐스케이드를 조절하여 눈물막 항상성과 각막 상피 치유를 회복합니다. 온도감각 차단 없이 염증의 근본 원인을 해결하는 차별화된 작용기전.",
      status: "국내 임상 2상 IND 승인",
      progress: 62,
      color: "emerald",
      milestones: [
        "US FDA Phase 2 IND 승인 (2025.08)",
        "미국 2상 NCT07625124 등록 완료",
        "국내 임상 1상 완료 (건강한 성인 대상, NCT07640867)",
        "국내 임상 2상 시험계획(IND) 승인 (2026.09.22)",
        "국내 한림제약과 공동연구 (RCI001/RCI001U)",
      ],
      details: [
        "차별화된 작용기전: 직접 TRPV1 antagonist가 아닌 하부 신호 조절제",
        "미국 FDA 임상 2상 IND 승인(2025.08), 국내 임상 2상 IND 승인(2026.09.22)",
        "0.25% 점안액 제형 — 비스테로이드성, 우수한 내약성",
        "쇼그렌 증후군 모델: 1주 내 눈물 분비량 증가 확인",
        "4주 이내 치료 효과 발현 (스테로이드 대안 대비 8-12주 단축)",
        "스테로이드 부작용 극복 — 안압 상승·충혈·작열감 없음",
        "1세대 TRPV1 antagonist의 온도감각 차단 부작용 회피",
        "TRPV1 활성 질환 치료 특허 한국·일본·미국 등록 완료",
      ],
      detailsLabel: "주요 특징",
      milestonesLabel: "마일스톤",
    },
    {
      name: "RCI001AH",
      indication: "동물용 안구건조증 (건성각결막염, KCS)",
      target: "TRPV1-Rac1 하부 신호 조절제",
      mechanism:
        "작용기전은 RCI001과 동일 — TRPV1 하부의 Rac1/NLRP3 염증 캐스케이드를 조절합니다. 반려동물(개/고양이) 안구건조증을 표적으로 하는 동물의약품.",
      status: "임상 2상 상당 PoC 완료 / 허가용 본시험 준비",
      progress: 71,
      color: "emerald",
      milestones: [
        "표적동물(개) PoC study 완료 (사람 임상 2상 상당)",
        "동물용 cyclosporin 대조 비교시험 수행",
        "허가용 본시험(pivotal) 준비 중",
        "다국적 동물의약품 회사와 공동개발 중 (2030년 시장 목표)",
      ],
      details: [
        "RCI001과 동일한 작용기전 (TRPV1-Rac1/NLRP3 하부 신호 조절)",
        "반려동물(개/고양이) 안구건조증(건성각결막염, KCS) 표적",
        "표적동물(개) PoC study 완료: 동물의약품은 1·2·3상 구분이 없어, 표적동물에서 효능을 입증한 이 단계가 사람 임상 2상 완료에 해당",
        "동물용 cyclosporin 대조 비교시험 수행",
        "다국적 동물의약품 회사와 공동개발, 2030년 시장 진입 목표",
      ],
      detailsLabel: "주요 특징",
      milestonesLabel: "마일스톤",
    },
    {
      name: "RCI002",
      indication:
        "골관절염 통증 · CRPS (관절강 내 투여)",
      target:
        "MOR (Mu-Opioid Receptor) G protein 편향 작용 펩타이드 · 관절강 내 투여",
      mechanism:
        "GDF11 유래 11개 아미노산 합성 펩타이드 RC-0165를 관절강에 직접 투여해 말초 MOR에 작용합니다. 세포 시험에서 MOR의 G protein 경로는 활성화하고 β-arrestin2 경로는 거의 활성화하지 않는 편향 작용을 확인했습니다. 전신 노출을 줄이는 국소 진통 전략이며, CRPS는 FDA 희귀의약품 지정(ODD)을 신청했습니다.",
      status:
        "비임상 / IND 준비 (CRPS ODD 신청 접수)",
      progress: 27,
      color: "blue",
      milestones: [
        "비임상 효력시험 완료",
        "GDF11 유래 펩타이드 RC-0165, RuCIA 플랫폼으로 도출",
        "골관절염 랫드 모델 관절강 단회 투여: 3~7일 진통 유지",
        "GLP 단회 독성·안전성약리 시험 수행 (최종보고서 확정 중)",
        "CRPS FDA 희귀의약품 지정(ODD) 신청 접수 (2026.07)",
        "일본 신규 펩타이드 특허 등록",
        "SfN 학회 연구성과 발표 (2025.11)",
        "스케일업 TIPS 12억원 지원 (2024)",
        "IND 준비: GMP 원료·완제 생산, 식약처 사전상담 후 신청",
        "임상 1/2a상 개시 목표 2028년",
      ],
      details: [
        "적응증: 골관절염 통증(주 적응증), CRPS(복합부위통증증후군, 2차 적응증)",
        "관절강 국소 투여로 전신 노출을 줄이도록 설계",
        "랫드 골관절염 모델에서 관절강 단회 투여 후 3~7일 진통 유지. naloxone 투여 시 효능이 감소해 말초 MOR 기전을 뒷받침",
        "설치류·마모셋 시험에서 체온 상승 관찰되지 않음",
        "CRPS FDA 희귀의약품 지정(ODD) 신청 접수(2026.07). 한국 용도 특허와 일본 신규 펩타이드 특허 등록",
      ],
      detailsLabel: "주요 특징",
      milestonesLabel: "마일스톤",
    },
    {
      name: "RCI003",
      indication: "건선 치료제",
      target: "건선 표적 단백질 선택적 조절제",
      mechanism:
        "AI 기반 선별로 확보한 유효물질을 경구 저분자 건선 치료제로 최적화합니다. 목표 제품은 중등도~중증 판상 건선 환자가 하루 한 번 복용하는 경구제입니다.",
      status:
        "유효물질 확보 / 선도물질 도출",
      progress: 12,
      color: "violet",
      milestones: [
        "신테카바이오·서강대·인제대 산학연 컨소시엄 예비연구(2025.05~12): AI 선별로 유효물질 확보",
        "컨소시엄 2단계 선정 (2026.04~2028.03): 선도물질 도출",
        "사내 염증 동물 모델에서 유효물질 평가, 건선 모델 평가는 다음 단계로 계획",
        "선도물질 확보 2028년 목표, 이후 후보물질 확정",
      ],
      details: [
        "목표 제품: 중등도~중증 판상 건선 대상 1일 1회 경구제",
        "신테카바이오 AI 플랫폼(STB)으로 표적 단백질 분석",
        "서강대학교: 화합물 합성·최적화",
        "인제대학교: 후보 화합물 효능 평가",
        "연구기간: 2026.04 ~ 2028.03",
      ],
      detailsLabel: "주요 특징",
      milestonesLabel: "마일스톤",
    },
    {
      name: "RC0125 AAV",
      indication:
        "CMT2C (샤르코마리투스병 2C형, TRPV4 기능획득 변이 유전성 신경병)",
      target:
        "TRPV4 · AAV9 척수강내 전달 펩타이드",
      mechanism:
        "AAV9 벡터로 펩타이드를 척수강내에 1회 전달해 지속 발현시키는 기술을 TRPV4 기능획득 변이 유전성 신경병(CMT2C)으로 확장하는 탐색 과제입니다. 전신 투여가 아닌 척수강내 국소 유전자 전달을 전략으로 합니다.",
      status:
        "탐색 (시험 설계 단계)",
      progress: 8,
      color: "teal",
      milestones: [
        "골관절염 랫드 모델에서 AAV9 척수강내 1회 투여 후 장기간 진통 확인 (전달 기술 근거)",
        "TRPV4 기능획득 조건의 시험 계획 수립 (2026.10)",
        "CMT2C 효능 평가는 아직 시작하지 않았으며 in silico 설계 단계",
        "CMT2C 유전자치료제 개발 경로를 결정하는 단계",
      ],
      details: [
        "AAV9 벡터 척수강내 전달 기술을 TRPV4 기능획득 신경병으로 확장하는 과제",
        "CMT2C는 TRPV4 기능획득 변이로 발생하며 질병 진행을 바꾸는 허가 치료제가 없음",
        "전신 투여가 아닌 척수강내 국소 유전자 전달로 표적 조직에 작용시키는 전략",
        "과제번호는 아직 정하지 않았음",
      ],
      detailsLabel: "주요 특징",
      milestonesLabel: "마일스톤",
    },
  ],
  en: [
    {
      name: "RCI001",
      indication: "Dry Eye Disease",
      target: "TRPV1-Rac1 Downstream Modulator",
      mechanism:
        "Unlike direct TRPV1 channel antagonists, RCI001 modulates the TRPV1 downstream Rac1/NLRP3 inflammatory cascade — restoring tear film homeostasis and corneal epithelial healing without blocking thermosensation. Differentiated MoA addresses root inflammatory cause, not just symptoms.",
      status: "Korea Phase 2 IND approved",
      progress: 62,
      color: "emerald",
      milestones: [
        "FDA Phase 2 IND Approved (2025.08)",
        "US Phase 2 NCT07625124 Registered",
        "Korean Phase 1 completed (healthy adults, NCT07640867)",
        "Korean Phase 2 clinical trial plan approved (Sep 22, 2026)",
        "Domestic Co-research with Hanlim Pharma (RCI001/RCI001U)",
      ],
      details: [
        "Differentiated MoA: downstream signal modulator (not a direct TRPV1 antagonist)",
        "US FDA Phase 2 IND approved (Aug 2025); Korean Phase 2 trial plan approved (Sep 22, 2026)",
        "0.25% topical ophthalmic solution — non-steroidal, well-tolerated",
        "Sjögren's syndrome model: tear secretion increase within 1 week",
        "Therapeutic onset within 4 weeks (vs 8-12 weeks for steroid alternatives)",
        "Overcomes steroid side effects: no IOP elevation, no redness, no burning",
        "Avoids thermosensation blockade common to first-gen TRPV1 antagonists",
        "TRPV1 active-disease treatment patents granted in Korea, Japan, US",
      ],
      detailsLabel: "Key Details",
      milestonesLabel: "Milestones",
    },
    {
      name: "RCI001AH",
      indication: "Veterinary Dry Eye (Keratoconjunctivitis Sicca)",
      target: "TRPV1-Rac1 Downstream Modulator",
      mechanism:
        "Same mechanism of action as RCI001 — modulates the TRPV1 downstream Rac1/NLRP3 inflammatory cascade. Veterinary formulation targeting dry eye in companion animals (dogs/cats).",
      status: "Phase 2-equivalent PoC Complete / Preparing Pivotal Studies",
      progress: 71,
      color: "emerald",
      milestones: [
        "Target-animal (canine) PoC study complete (equivalent to human Phase 2)",
        "Comparative study vs veterinary cyclosporine conducted",
        "Preparing pivotal registration studies",
        "Co-development with multinational veterinary pharma (targeting 2030 market)",
      ],
      details: [
        "Same mechanism of action as RCI001 (TRPV1-Rac1/NLRP3 downstream modulation)",
        "Targets dry eye (KCS) in companion animals (dogs/cats)",
        "Target-animal (canine) PoC study complete: veterinary drugs have no Phase 1/2/3 split, and efficacy shown in the target species corresponds to completing human Phase 2",
        "Comparative study vs veterinary cyclosporine conducted",
        "Co-development with multinational veterinary pharma, targeting 2030 market entry",
      ],
      detailsLabel: "Key Details",
      milestonesLabel: "Milestones",
    },
    {
      name: "RCI002",
      indication:
        "Osteoarthritis Pain · CRPS (Intra-articular Injection)",
      target:
        "MOR (Mu-Opioid Receptor) G protein-biased Peptide · Intra-articular",
      mechanism:
        "RC-0165, an 11-amino-acid synthetic peptide derived from GDF11, is injected directly into the joint to act on peripheral MOR. In cell assays it activates the MOR G protein pathway while barely engaging the β-arrestin2 pathway. A local analgesic strategy designed to limit systemic exposure; an FDA Orphan Drug Designation (ODD) request has been filed for CRPS.",
      status:
        "Pre-clinical / IND Preparation (CRPS ODD request filed)",
      progress: 27,
      color: "blue",
      milestones: [
        "Pre-clinical Efficacy Studies Complete",
        "GDF11-derived peptide RC-0165, selected through the RuCIA platform",
        "Single intra-articular dose in rat OA model: analgesia sustained for 3-7 days",
        "GLP single-dose toxicity and safety pharmacology studies conducted (final reports being finalized)",
        "FDA Orphan Drug Designation (ODD) request for CRPS filed (Jul 2026)",
        "Japan patent granted for the novel peptide",
        "SfN Conference Presentation (2025.11)",
        "Scale-up TIPS KRW 1.2B Funded (2024)",
        "IND preparation: GMP drug substance and product manufacturing, then MFDS pre-submission consultation",
        "Phase 1/2a start targeted for 2028",
      ],
      details: [
        "Indications: osteoarthritis pain (lead), CRPS (complex regional pain syndrome, second)",
        "Intra-articular delivery is designed to limit systemic exposure",
        "Rat OA model: single intra-articular dose sustains analgesia for 3-7 days; naloxone reduces the effect, supporting a peripheral MOR mechanism",
        "No body-temperature elevation observed in rodent and marmoset studies",
        "FDA ODD request for CRPS filed (Jul 2026). Korean use patent and Japanese novel-peptide patent granted",
      ],
      detailsLabel: "Key Details",
      milestonesLabel: "Milestones",
    },
    {
      name: "RCI003",
      indication: "Psoriasis",
      target: "Selective Modulator of Psoriasis Target Proteins",
      mechanism:
        "Active compounds identified through AI-based screening are being optimized into an oral small-molecule psoriasis therapy. The target product is a once-daily oral drug for moderate-to-severe plaque psoriasis.",
      status:
        "Active compounds secured / Lead identification",
      progress: 12,
      color: "violet",
      milestones: [
        "Preliminary study with the Syntekabio, Sogang University and Inje University consortium (May-Dec 2025): active compounds identified by AI screening",
        "Consortium phase 2 selected (Apr 2026 - Mar 2028): lead identification",
        "Active compounds evaluated in an in-house inflammation animal model; psoriasis model evaluation planned next",
        "Lead compound targeted for 2028, followed by candidate nomination",
      ],
      details: [
        "Target product: once-daily oral drug for moderate-to-severe plaque psoriasis",
        "Syntekabio AI platform (STB) for target protein analysis",
        "Sogang University: compound synthesis & optimization",
        "Inje University: candidate compound efficacy evaluation",
        "Research period: Apr 2026 – Mar 2028",
      ],
      detailsLabel: "Key Details",
      milestonesLabel: "Milestones",
    },
    {
      name: "RC0125 AAV",
      indication:
        "CMT2C (Charcot-Marie-Tooth disease type 2C, a hereditary neuropathy from TRPV4 gain-of-function variants)",
      target:
        "TRPV4 · AAV9 intrathecal peptide delivery",
      mechanism:
        "An exploratory programme extending our AAV9 technology, which delivers a peptide intrathecally in a single dose for sustained expression, to hereditary neuropathy caused by TRPV4 gain-of-function variants (CMT2C). The strategy is local intrathecal gene delivery rather than systemic dosing.",
      status:
        "Exploratory (study design stage)",
      progress: 8,
      color: "teal",
      milestones: [
        "Long-lasting analgesia after a single intrathecal AAV9 dose in a rat osteoarthritis model (delivery-technology evidence)",
        "Study plan for TRPV4 gain-of-function conditions drawn up (Oct 2026)",
        "CMT2C efficacy evaluation has not started; in silico design stage",
        "Stage of deciding the development path for a CMT2C gene therapy",
      ],
      details: [
        "Extends intrathecal AAV9 delivery to TRPV4 gain-of-function neuropathy",
        "CMT2C arises from TRPV4 gain-of-function variants; no approved therapy changes disease progression",
        "Strategy of acting on target tissue through local intrathecal gene delivery rather than systemic dosing",
        "A programme number has not yet been assigned",
      ],
      detailsLabel: "Key Details",
      milestonesLabel: "Milestones",
    },
  ],
  zh: [
    {
      name: "RCI001",
      indication: "干眼症",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "通过TRPV1下游信号调节抑制Rac1/NLRP3炎症 — 促进泪液分泌和角膜愈合",
      status: "韩国2期临床试验计划获批",
      progress: 62,
      color: "emerald",
      milestones: [
        "FDA 2期 IND获批 (2025.08)",
        "美国2期 NCT07625124注册完成",
        "韩国1期临床试验完成（健康成年人，NCT07640867）",
        "韩国2期临床试验计划获批 (2026.09.22)",
        "与韩林制药国内共同研究 (RCI001/RCI001U)",
      ],
      details: [
        "0.25%滴眼液制剂",
        "比传统类固醇更快的泪液分泌效果",
        "干燥综合征模型：1周内泪液分泌量增加",
        "日本TRPV1原始专利已注册",
        "克服类固醇副作用（眼压升高、充血、灼热感）",
        "4周内出现治疗效果",
      ],
      detailsLabel: "主要特点",
      milestonesLabel: "里程碑",
    },
    {
      name: "RCI001AH",
      indication: "动物用干眼症（干性角结膜炎, KCS）",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "作用机制与RCI001相同——调节TRPV1下游Rac1/NLRP3炎症级联。针对伴侣动物（犬/猫）干眼症的动物用制剂。",
      status: "相当于II期的PoC完成 / 注册性试验准备中",
      progress: 71,
      color: "emerald",
      milestones: [
        "靶动物（犬）PoC研究完成（相当于人用II期临床）",
        "已开展与动物用cyclosporin的对照比较试验",
        "注册性关键试验（pivotal）准备中",
        "与跨国动物制药公司共同开发中（目标2030年市场）",
      ],
      details: [
        "作用机制与RCI001相同（TRPV1-Rac1/NLRP3下游信号调节）",
        "针对伴侣动物（犬/猫）干眼症（干性角结膜炎, KCS）",
        "靶动物（犬）PoC研究完成：兽药不分I/II/III期，在靶动物中证实疗效的这一阶段相当于人用II期临床完成",
        "已开展与动物用cyclosporin的对照比较试验",
        "与跨国动物制药公司共同开发，目标2030年进入市场",
      ],
      detailsLabel: "主要特点",
      milestonesLabel: "里程碑",
    },
    {
      name: "RCI002",
      indication:
        "骨关节炎疼痛 · CRPS（关节腔内给药）",
      target:
        "MOR (Mu-Opioid Receptor) G蛋白偏向性肽 · 关节腔内给药",
      mechanism:
        "源自GDF11的11个氨基酸合成肽RC-0165直接注入关节腔，作用于外周MOR。细胞试验证实其激活MOR的G蛋白通路，而几乎不激活β-arrestin2通路。该局部镇痛策略旨在降低全身暴露；针对CRPS已提交FDA孤儿药认定(ODD)申请。",
      status:
        "临床前 / IND准备（已提交CRPS ODD申请）",
      progress: 27,
      color: "blue",
      milestones: [
        "临床前药效试验完成",
        "源自GDF11的肽RC-0165，通过RuCIA平台筛选获得",
        "大鼠骨关节炎模型关节腔单次给药：镇痛持续3~7天",
        "已开展GLP单次给药毒性及安全药理试验（最终报告定稿中）",
        "已提交CRPS FDA孤儿药认定(ODD)申请（2026.07）",
        "新型肽日本专利获授权",
        "SfN学会研究成果发表 (2025.11)",
        "Scale-up TIPS 12亿韩元支持 (2024)",
        "IND准备：GMP原料药与制剂生产，之后向MFDS预咨询并申报",
        "目标2028年启动1/2a期临床",
      ],
      details: [
        "适应症：骨关节炎疼痛（主要），CRPS（复杂性区域疼痛综合征，第二适应症）",
        "关节腔局部给药，旨在降低全身暴露",
        "大鼠骨关节炎模型：关节腔单次给药后镇痛持续3~7天；给予纳洛酮后药效减弱，支持外周MOR机制",
        "啮齿类及狨猴试验中未观察到体温升高",
        "已提交CRPS FDA ODD申请（2026.07）。韩国用途专利及日本新型肽专利已获授权",
      ],
      detailsLabel: "主要特点",
      milestonesLabel: "里程碑",
    },
    {
      name: "RCI003",
      indication: "银屑病治疗药",
      target: "银屑病靶蛋白选择性调节剂",
      mechanism:
        "通过AI筛选获得的活性化合物正被优化为口服小分子银屑病治疗药物。目标产品为中重度斑块状银屑病患者每日一次服用的口服制剂。",
      status:
        "已获得活性化合物 / 先导化合物开发",
      progress: 12,
      color: "violet",
      milestones: [
        "与Syntekabio、西江大学、仁济大学产学研联合体开展预备研究（2025.05~12）：通过AI筛选获得活性化合物",
        "入选联合体第2阶段（2026.04~2028.03）：开发先导化合物",
        "已在内部炎症动物模型中评价活性化合物，下一步计划进行银屑病模型评价",
        "目标2028年获得先导化合物，随后确定候选药物",
      ],
      details: [
        "目标产品：中重度斑块状银屑病每日一次口服制剂",
        "新特科生物AI平台(STB)进行靶蛋白分析",
        "西江大学：化合物合成与优化",
        "仁济大学：候选化合物药效评价",
        "研究期间：2026.04 ~ 2028.03",
      ],
      detailsLabel: "主要特点",
      milestonesLabel: "里程碑",
    },
    {
      name: "RC0125 AAV",
      indication:
        "CMT2C（腓骨肌萎缩症2C型，TRPV4功能获得性突变所致遗传性神经病）",
      target:
        "TRPV4 · AAV9鞘内递送肽",
      mechanism:
        "这是一个探索性项目，将AAV9载体经鞘内单次递送肽并持续表达的技术，拓展至TRPV4功能获得性突变所致遗传性神经病(CMT2C)。策略为鞘内局部基因递送，而非全身给药。",
      status:
        "探索阶段（试验设计）",
      progress: 8,
      color: "teal",
      milestones: [
        "骨关节炎大鼠模型中AAV9鞘内单次给药后长期镇痛（递送技术依据）",
        "已制定TRPV4功能获得条件下的试验计划（2026.10）",
        "CMT2C药效评价尚未开始，处于in silico设计阶段",
        "正在确定CMT2C基因治疗的开发路径",
      ],
      details: [
        "将AAV9鞘内递送技术拓展至TRPV4功能获得性神经病",
        "CMT2C由TRPV4功能获得性突变引起，目前尚无可改变疾病进程的获批疗法",
        "策略是通过鞘内局部基因递送作用于靶组织，而非全身给药",
        "项目编号尚未确定",
      ],
      detailsLabel: "主要特点",
      milestonesLabel: "里程碑",
    },
  ],
  ja: [
    {
      name: "RCI001",
      indication: "ドライアイ",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "TRPV1下流シグナル調節によるRac1/NLRP3炎症抑制 — 涙液分泌促進および角膜治癒",
      status: "韓国第2相臨床試験計画承認",
      progress: 62,
      color: "emerald",
      milestones: [
        "FDA Phase 2 IND承認 (2025.08)",
        "米国第2相 NCT07625124登録完了",
        "韓国第1相臨床試験完了（健康成人、NCT07640867）",
        "韓国第2相臨床試験計画承認 (2026.09.22)",
        "Hanlim Pharmaとの国内共同研究 (RCI001/RCI001U)",
      ],
      details: [
        "0.25%点眼液製剤",
        "従来のステロイドより速い涙液分泌効果",
        "シェーグレン症候群モデル：1週間以内に涙液分泌量増加確認",
        "日本TRPV1基本特許登録完了",
        "ステロイド副作用（眼圧上昇、充血、灼熱感）を克服",
        "4週間以内に治療効果発現",
      ],
      detailsLabel: "主な特徴",
      milestonesLabel: "マイルストーン",
    },
    {
      name: "RCI001AH",
      indication: "動物用ドライアイ（乾性角結膜炎, KCS）",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "作用機序はRCI001と同一 — TRPV1下流のRac1/NLRP3炎症カスケードを調節します。伴侶動物（犬・猫）のドライアイを標的とする動物用製剤。",
      status: "第2相相当のPoC完了 / 承認申請用試験準備中",
      progress: 71,
      color: "emerald",
      milestones: [
        "対象動物（犬）PoC study完了（ヒト第2相相当）",
        "動物用cyclosporinとの対照比較試験を実施",
        "承認申請用ピボタル試験準備中",
        "多国籍動物医薬品会社と共同開発中（2030年市場目標）",
      ],
      details: [
        "RCI001と同一の作用機序（TRPV1-Rac1/NLRP3下流シグナル調節）",
        "伴侶動物（犬・猫）のドライアイ（乾性角結膜炎, KCS）を標的",
        "対象動物（犬）PoC study完了：動物用医薬品には第1・2・3相の区分がなく、対象動物で有効性を示したこの段階がヒト第2相完了に相当",
        "動物用cyclosporinとの対照比較試験を実施",
        "多国籍動物医薬品会社と共同開発、2030年市場参入目標",
      ],
      detailsLabel: "主な特徴",
      milestonesLabel: "マイルストーン",
    },
    {
      name: "RCI002",
      indication:
        "変形性関節症の疼痛 · CRPS（関節腔内投与）",
      target:
        "MOR (Mu-Opioid Receptor) Gタンパク質バイアス型ペプチド · 関節腔内投与",
      mechanism:
        "GDF11由来の11アミノ酸合成ペプチドRC-0165を関節腔へ直接投与し、末梢MORに作用させます。細胞試験でMORのGタンパク質経路を活性化し、β-arrestin2経路はほとんど活性化しないバイアス作用を確認しました。全身曝露を抑える局所鎮痛戦略で、CRPSについてはFDA希少疾病用医薬品指定(ODD)を申請しました。",
      status:
        "非臨床 / IND準備（CRPS ODD申請受理）",
      progress: 27,
      color: "blue",
      milestones: [
        "前臨床有効性試験完了",
        "GDF11由来ペプチドRC-0165、RuCIAプラットフォームで創出",
        "ラット変形性関節症モデルの関節腔内単回投与：鎮痛が3~7日持続",
        "GLP単回投与毒性・安全性薬理試験を実施（最終報告書を確定中）",
        "CRPSのFDA希少疾病用医薬品指定(ODD)を申請（2026.07）",
        "新規ペプチドの日本特許登録",
        "SfN学会研究成果発表 (2025.11)",
        "Scale-up TIPS 12億ウォン支援 (2024)",
        "IND準備：GMP原薬・製剤の製造、MFDS事前相談後に申請",
        "第1/2a相試験を2028年に開始する目標",
      ],
      details: [
        "適応症：変形性関節症の疼痛（主）、CRPS（複合性局所疼痛症候群、第2適応症）",
        "関節腔内局所投与により全身曝露を抑える設計",
        "ラット変形性関節症モデルで関節腔内単回投与後に3~7日鎮痛が持続。ナロキソンで効果が減弱し、末梢MOR機序を裏付け",
        "げっ歯類・マーモセット試験で体温上昇は観察されず",
        "CRPSのFDA ODDを申請（2026.07）。韓国の用途特許と日本の新規ペプチド特許が登録",
      ],
      detailsLabel: "主な特徴",
      milestonesLabel: "マイルストーン",
    },
    {
      name: "RCI003",
      indication: "乾癬治療薬",
      target: "乾癬ターゲットタンパク質選択的モジュレーター",
      mechanism:
        "AIスクリーニングで確保した活性化合物を、経口低分子の乾癬治療薬へ最適化しています。目標製品は、中等症から重症の尋常性乾癬の患者さんが1日1回服用する経口剤です。",
      status:
        "活性化合物を確保 / リード化合物の創出",
      progress: 12,
      color: "violet",
      milestones: [
        "シンテカバイオ・西江大学・仁済大学の産学研コンソーシアムによる予備研究（2025.05~12）：AIスクリーニングで活性化合物を確保",
        "コンソーシアム第2段階に選定（2026.04~2028.03）：リード化合物の創出",
        "社内の炎症動物モデルで活性化合物を評価済み。次段階で乾癬モデルでの評価を計画",
        "2028年のリード化合物確保を目標とし、その後に候補物質を確定",
      ],
      details: [
        "目標製品：中等症~重症の尋常性乾癬向け、1日1回の経口剤",
        "Syntekabio AIプラットフォーム(STB)でターゲットタンパク質分析",
        "西江大学：化合物合成・最適化",
        "仁済大学：候補化合物有効性評価",
        "研究期間：2026.04 ~ 2028.03",
      ],
      detailsLabel: "主な特徴",
      milestonesLabel: "マイルストーン",
    },
    {
      name: "RC0125 AAV",
      indication:
        "CMT2C（シャルコー・マリー・トゥース病2C型、TRPV4機能獲得変異による遺伝性ニューロパチー）",
      target:
        "TRPV4 · AAV9髄腔内送達ペプチド",
      mechanism:
        "AAV9ベクターでペプチドを髄腔内に1回送達して持続発現させる技術を、TRPV4機能獲得変異による遺伝性ニューロパチー(CMT2C)へ広げる探索課題です。全身投与ではなく髄腔内への局所遺伝子送達を戦略とします。",
      status:
        "探索（試験設計段階）",
      progress: 8,
      color: "teal",
      milestones: [
        "変形性関節症ラットモデルでAAV9髄腔内単回投与後の長期鎮痛を確認（送達技術の根拠）",
        "TRPV4機能獲得条件での試験計画を策定（2026.10）",
        "CMT2Cの薬効評価は未着手で、in silico設計段階",
        "CMT2C遺伝子治療薬の開発経路を決定する段階",
      ],
      details: [
        "AAV9髄腔内送達技術をTRPV4機能獲得ニューロパチーへ拡張",
        "CMT2CはTRPV4機能獲得変異で発症し、疾患の進行を変える承認治療薬はない",
        "全身投与ではなく髄腔内への局所遺伝子送達で標的組織に作用させる戦略",
        "課題番号は未定",
      ],
      detailsLabel: "主な特徴",
      milestonesLabel: "マイルストーン",
    },
  ],
  es: [
    {
      name: "RCI001",
      indication: "Enfermedad del Ojo Seco",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "Modulación de señal downstream de TRPV1 inhibiendo inflamación Rac1/NLRP3 — promueve secreción lagrimal y curación corneal",
      status: "Fase 2 aprobada en Corea",
      progress: 62,
      color: "emerald",
      milestones: [
        "FDA Fase 2 IND Aprobado (2025.08)",
        "Fase 2 de EE. UU. NCT07625124 Registrada",
        "Fase 1 en Corea completada (adultos sanos, NCT07640867)",
        "Plan del ensayo de fase 2 en Corea aprobado (22.09.2026)",
        "Investigación conjunta nacional con Hanlim Pharma (RCI001/RCI001U)",
      ],
      details: [
        "Formulación de solución oftálmica 0.25%",
        "Secreción lagrimal más rápida vs esteroides tradicionales",
        "Modelo Sjögren: aumento de secreción lagrimal en 1 semana",
        "Patente japonesa registrada para tratamiento TRPV1",
        "Supera efectos secundarios de esteroides (PIO, enrojecimiento, ardor)",
        "Efectos terapéuticos en 4 semanas",
      ],
      detailsLabel: "Características Clave",
      milestonesLabel: "Hitos",
    },
    {
      name: "RCI001AH",
      indication: "Ojo Seco Veterinario (Queratoconjuntivitis Seca, KCS)",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "Mismo mecanismo de acción que RCI001 — modula la cascada inflamatoria Rac1/NLRP3 aguas abajo de TRPV1. Formulación veterinaria dirigida al ojo seco en animales de compañía (perros/gatos).",
      status: "PoC equivalente a Fase 2 completada / Preparación de estudios pivotales",
      progress: 71,
      color: "emerald",
      milestones: [
        "Estudio PoC en la especie diana (perro) completado (equivalente a Fase 2 en humanos)",
        "Estudio comparativo vs cyclosporina veterinaria realizado",
        "Preparación de estudios pivotales de registro",
        "Co-desarrollo con farmacéutica veterinaria multinacional (objetivo mercado 2030)",
      ],
      details: [
        "Mismo mecanismo de acción que RCI001 (modulación aguas abajo TRPV1-Rac1/NLRP3)",
        "Dirigido al ojo seco (KCS) en animales de compañía (perros/gatos)",
        "Estudio PoC en la especie diana (perro) completado: los fármacos veterinarios no se dividen en Fases 1/2/3, y la eficacia demostrada en la especie diana equivale a completar la Fase 2 en humanos",
        "Estudio comparativo vs cyclosporina veterinaria realizado",
        "Co-desarrollo con farmacéutica veterinaria multinacional, objetivo entrada al mercado 2030",
      ],
      detailsLabel: "Características Clave",
      milestonesLabel: "Hitos",
    },
    {
      name: "RCI002",
      indication:
        "Dolor por osteoartritis · CRPS (inyección intraarticular)",
      target:
        "MOR (Mu-Opioid Receptor) péptido con sesgo hacia proteína G · intraarticular",
      mechanism:
        "RC-0165, un péptido sintético de 11 aminoácidos derivado de GDF11, se inyecta directamente en la articulación para actuar sobre el MOR periférico. En ensayos celulares activa la vía de la proteína G del MOR y apenas activa la vía de β-arrestina2. Es una estrategia analgésica local pensada para limitar la exposición sistémica; para el CRPS se ha solicitado la designación de medicamento huérfano (ODD) de la FDA.",
      status:
        "Preclínica / Preparación de IND (solicitud ODD para CRPS presentada)",
      progress: 27,
      color: "blue",
      milestones: [
        "Estudios de Eficacia Preclínica Completados",
        "Péptido RC-0165 derivado de GDF11, seleccionado con la plataforma RuCIA",
        "Dosis intraarticular única en modelo de OA en rata: analgesia sostenida durante 3-7 días",
        "Estudios GLP de toxicidad de dosis única y farmacología de seguridad realizados (informes finales en cierre)",
        "Solicitud de designación de medicamento huérfano (ODD) de la FDA para CRPS presentada (jul. 2026)",
        "Patente japonesa concedida para el péptido novedoso",
        "Presentación en Conferencia SfN (2025.11)",
        "Scale-up TIPS KRW 1.2B (2024)",
        "Preparación del IND: fabricación GMP de principio activo y producto, y consulta previa con el MFDS",
        "Inicio de Fase 1/2a previsto para 2028",
      ],
      details: [
        "Indicaciones: dolor por osteoartritis (principal), CRPS (síndrome de dolor regional complejo, segunda)",
        "La administración intraarticular está diseñada para limitar la exposición sistémica",
        "Modelo de OA en rata: una dosis intraarticular única sostiene la analgesia 3-7 días; la naloxona reduce el efecto, lo que respalda un mecanismo MOR periférico",
        "Sin elevación de temperatura corporal en estudios en roedores y titíes",
        "Solicitud ODD de la FDA para CRPS presentada (jul. 2026). Patente coreana de uso y patente japonesa del péptido novedoso concedidas",
      ],
      detailsLabel: "Características Clave",
      milestonesLabel: "Hitos",
    },
    {
      name: "RCI003",
      indication: "Psoriasis",
      target: "Modulador Selectivo de Proteínas Diana de Psoriasis",
      mechanism:
        "Los compuestos activos obtenidos mediante cribado basado en IA se están optimizando como terapia oral de molécula pequeña para la psoriasis. El producto objetivo es un fármaco oral de una toma diaria para la psoriasis en placas de moderada a grave.",
      status:
        "Compuestos activos obtenidos / Identificación de compuesto líder",
      progress: 12,
      color: "violet",
      milestones: [
        "Estudio preliminar con el consorcio de Syntekabio, la Universidad de Sogang y la Universidad de Inje (may.-dic. 2025): compuestos activos identificados mediante cribado con IA",
        "Selección en la fase 2 del consorcio (abr. 2026 - mar. 2028): identificación del compuesto líder",
        "Compuestos activos evaluados en un modelo animal de inflamación interno; evaluación en modelo de psoriasis prevista como siguiente paso",
        "Compuesto líder previsto para 2028, seguido de la nominación del candidato",
      ],
      details: [
        "Producto objetivo: fármaco oral de una toma diaria para psoriasis en placas de moderada a grave",
        "Plataforma AI Syntekabio (STB) para análisis de proteínas diana",
        "Universidad Sogang: síntesis y optimización de compuestos",
        "Universidad Inje: evaluación de eficacia de compuestos candidatos",
        "Período de investigación: Abr 2026 – Mar 2028",
      ],
      detailsLabel: "Características Clave",
      milestonesLabel: "Hitos",
    },
    {
      name: "RC0125 AAV",
      indication:
        "CMT2C (enfermedad de Charcot-Marie-Tooth tipo 2C, neuropatía hereditaria por variantes de ganancia de función de TRPV4)",
      target:
        "TRPV4 · péptido por vía intratecal con AAV9",
      mechanism:
        "Programa exploratorio que extiende nuestra tecnología AAV9, que administra un péptido por vía intratecal en una sola dosis para su expresión sostenida, a la neuropatía hereditaria causada por variantes de ganancia de función de TRPV4 (CMT2C). La estrategia es la administración génica local intratecal y no la sistémica.",
      status:
        "Exploratorio (fase de diseño de estudios)",
      progress: 8,
      color: "teal",
      milestones: [
        "Analgesia prolongada tras una dosis intratecal única de AAV9 en un modelo de osteoartritis en rata (evidencia de la tecnología de administración)",
        "Plan de estudio para condiciones de ganancia de función de TRPV4 elaborado (oct. 2026)",
        "La evaluación de eficacia en CMT2C no ha comenzado; etapa de diseño in silico",
        "Etapa de definición de la vía de desarrollo de una terapia génica para CMT2C",
      ],
      details: [
        "Extiende la administración intratecal con AAV9 a la neuropatía por ganancia de función de TRPV4",
        "La CMT2C surge de variantes de ganancia de función de TRPV4; no hay terapia aprobada que modifique la progresión",
        "Estrategia de actuar sobre el tejido diana mediante administración génica local intratecal en lugar de la vía sistémica",
        "Aún no se ha asignado número de programa",
      ],
      detailsLabel: "Características Clave",
      milestonesLabel: "Hitos",
    },
  ],
  fr: [
    {
      name: "RCI001",
      indication: "Sécheresse Oculaire",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "Modulation du signal en aval de TRPV1 inhibant l'inflammation Rac1/NLRP3 — favorise la sécrétion lacrymale et la cicatrisation cornéenne",
      status: "Phase 2 autorisée en Corée",
      progress: 62,
      color: "emerald",
      milestones: [
        "FDA Phase 2 IND Approuvé (2025.08)",
        "Phase 2 aux États-Unis NCT07625124 Enregistrée",
        "Phase 1 en Corée terminée (adultes sains, NCT07640867)",
        "Plan de l’essai de phase 2 en Corée approuvé (22.09.2026)",
        "Recherche conjointe nationale avec Hanlim Pharma (RCI001/RCI001U)",
      ],
      details: [
        "Solution ophtalmique 0.25%",
        "Sécrétion lacrymale plus rapide vs stéroïdes traditionnels",
        "Modèle Sjögren : augmentation de la sécrétion lacrymale en 1 semaine",
        "Brevet japonais TRPV1 enregistré",
        "Surmonte les effets secondaires des stéroïdes (PIO, rougeur, brûlure)",
        "Effets thérapeutiques en 4 semaines",
      ],
      detailsLabel: "Caractéristiques Clés",
      milestonesLabel: "Jalons",
    },
    {
      name: "RCI001AH",
      indication: "Œil Sec Vétérinaire (Kératoconjonctivite Sèche, KCS)",
      target: "TRPV1-Rac1 Target",
      mechanism:
        "Même mécanisme d'action que RCI001 — module la cascade inflammatoire Rac1/NLRP3 en aval de TRPV1. Formulation vétérinaire ciblant l'œil sec chez les animaux de compagnie (chiens/chats).",
      status: "PoC équivalente à la Phase 2 terminée / Préparation des études pivots",
      progress: 71,
      color: "emerald",
      milestones: [
        "Étude PoC chez l'espèce cible (chien) terminée (équivalent Phase 2 chez l'humain)",
        "Étude comparative vs cyclosporine vétérinaire réalisée",
        "Préparation des études pivots d'enregistrement",
        "Co-développement avec pharma vétérinaire multinationale (objectif marché 2030)",
      ],
      details: [
        "Même mécanisme d'action que RCI001 (modulation en aval TRPV1-Rac1/NLRP3)",
        "Cible l'œil sec (KCS) chez les animaux de compagnie (chiens/chats)",
        "Étude PoC chez l'espèce cible (chien) terminée : les médicaments vétérinaires ne suivent pas de Phases 1/2/3, et l'efficacité démontrée chez l'espèce cible correspond à une Phase 2 humaine achevée",
        "Étude comparative vs cyclosporine vétérinaire réalisée",
        "Co-développement avec pharma vétérinaire multinationale, objectif entrée sur le marché 2030",
      ],
      detailsLabel: "Caractéristiques Clés",
      milestonesLabel: "Jalons",
    },
    {
      name: "RCI002",
      indication:
        "Douleur arthrosique · CRPS (injection intra-articulaire)",
      target:
        "MOR (Mu-Opioid Receptor) peptide biaisé vers la protéine G · intra-articulaire",
      mechanism:
        "RC-0165, un peptide synthétique de 11 acides aminés dérivé de GDF11, est injecté directement dans l'articulation pour agir sur le MOR périphérique. Dans les essais cellulaires, il active la voie de la protéine G du MOR et n'active quasiment pas la voie de la β-arrestine2. Stratégie analgésique locale visant à limiter l'exposition systémique ; une demande de désignation de médicament orphelin (ODD) de la FDA a été déposée pour le CRPS.",
      status:
        "Préclinique / Préparation de l'IND (demande ODD CRPS déposée)",
      progress: 27,
      color: "blue",
      milestones: [
        "Études d'Efficacité Précliniques Terminées",
        "Peptide RC-0165 dérivé de GDF11, sélectionné via la plateforme RuCIA",
        "Dose intra-articulaire unique dans un modèle d'arthrose chez le rat : analgésie maintenue 3 à 7 jours",
        "Études GLP de toxicité à dose unique et de pharmacologie de sécurité réalisées (rapports finaux en cours de finalisation)",
        "Demande de désignation de médicament orphelin (ODD) de la FDA pour le CRPS déposée (juil. 2026)",
        "Brevet japonais délivré pour le nouveau peptide",
        "Présentation Conférence SfN (2025.11)",
        "Scale-up TIPS 1,2 Mrd KRW (2024)",
        "Préparation de l'IND : fabrication GMP de la substance active et du produit fini, puis consultation préalable auprès du MFDS",
        "Début de la phase 1/2a visé pour 2028",
      ],
      details: [
        "Indications : douleur arthrosique (principale), CRPS (syndrome douloureux régional complexe, seconde)",
        "L'administration intra-articulaire est conçue pour limiter l'exposition systémique",
        "Modèle d'arthrose chez le rat : une dose intra-articulaire unique maintient l'analgésie 3 à 7 jours ; la naloxone réduit l'effet, ce qui appuie un mécanisme MOR périphérique",
        "Aucune élévation de température corporelle observée chez les rongeurs et ouistitis",
        "Demande ODD de la FDA pour le CRPS déposée (juil. 2026). Brevet coréen d'usage et brevet japonais du nouveau peptide délivrés",
      ],
      detailsLabel: "Caractéristiques Clés",
      milestonesLabel: "Jalons",
    },
    {
      name: "RCI003",
      indication: "Psoriasis",
      target: "Modulateur Sélectif des Protéines Cibles du Psoriasis",
      mechanism:
        "Les composés actifs identifiés par criblage assisté par IA sont optimisés en un traitement oral à petite molécule contre le psoriasis. Le produit visé est un médicament oral à prise quotidienne unique pour le psoriasis en plaques modéré à sévère.",
      status:
        "Composés actifs obtenus / Identification du composé de tête",
      progress: 12,
      color: "violet",
      milestones: [
        "Étude préliminaire avec le consortium Syntekabio, Université de Sogang et Université d'Inje (mai-déc. 2025) : composés actifs identifiés par criblage IA",
        "Sélection pour la phase 2 du consortium (avr. 2026 - mars 2028) : identification du composé de tête",
        "Composés actifs évalués dans un modèle animal d'inflammation interne ; évaluation dans un modèle de psoriasis prévue ensuite",
        "Composé de tête visé pour 2028, suivi de la nomination du candidat",
      ],
      details: [
        "Produit visé : médicament oral à prise quotidienne unique pour le psoriasis en plaques modéré à sévère",
        "Plateforme IA Syntekabio (STB) pour analyse des protéines cibles",
        "Université Sogang : synthèse et optimisation des composés",
        "Université Inje : évaluation d'efficacité des composés candidats",
        "Période de recherche : Avr 2026 – Mar 2028",
      ],
      detailsLabel: "Caractéristiques Clés",
      milestonesLabel: "Jalons",
    },
    {
      name: "RC0125 AAV",
      indication:
        "CMT2C (maladie de Charcot-Marie-Tooth de type 2C, neuropathie héréditaire liée à des variants à gain de fonction de TRPV4)",
      target:
        "TRPV4 · peptide délivré par voie intrathécale via AAV9",
      mechanism:
        "Programme exploratoire qui étend notre technologie AAV9, délivrant un peptide par voie intrathécale en une seule dose pour une expression prolongée, à la neuropathie héréditaire causée par des variants à gain de fonction de TRPV4 (CMT2C). La stratégie repose sur une délivrance génique locale intrathécale plutôt que systémique.",
      status:
        "Exploratoire (phase de conception des études)",
      progress: 8,
      color: "teal",
      milestones: [
        "Analgésie durable après une dose intrathécale unique d'AAV9 dans un modèle d'arthrose chez le rat (preuve de la technologie de délivrance)",
        "Plan d'étude pour les conditions de gain de fonction de TRPV4 établi (oct. 2026)",
        "L'évaluation de l'efficacité dans la CMT2C n'a pas commencé ; étape de conception in silico",
        "Étape de définition de la voie de développement d'une thérapie génique pour la CMT2C",
      ],
      details: [
        "Étend la délivrance intrathécale par AAV9 à la neuropathie à gain de fonction de TRPV4",
        "La CMT2C résulte de variants à gain de fonction de TRPV4 ; aucun traitement approuvé ne modifie la progression",
        "Stratégie visant à agir sur le tissu cible par délivrance génique locale intrathécale plutôt que par voie systémique",
        "Aucun numéro de programme n'a encore été attribué",
      ],
      detailsLabel: "Caractéristiques Clés",
      milestonesLabel: "Jalons",
    },
  ],
  ar: [
    {
      name: "RCI001",
      indication: "مرض جفاف العين",
      target: "معدِّل مسارات TRPV1-Rac1",
      mechanism:
        "على عكس مثبطات قناة TRPV1 المباشرة، يعدّل RCI001 سلسلة الالتهاب Rac1/NLRP3 أسفل TRPV1 — مما يعيد التوازن لملف الدموع ويحفز شفاء الظهارة القرنية دون حجب الإحساس بالحرارة. آلية عمل مميزة تعالج السبب الالتهابي الجذري، وليس الأعراض فقط.",
      status: "الموافقة على المرحلة الثانية في كوريا",
      progress: 62,
      color: "emerald",
      milestones: [
        "موافقة FDA على طلب المرحلة 2 (2025.08)",
        "المرحلة 2 في الولايات المتحدة NCT07625124 مسجلة",
        "اكتمال المرحلة 1 في كوريا (بالغون أصحاء، NCT07640867)",
        "الموافقة على خطة التجربة السريرية للمرحلة الثانية في كوريا (2026.09.22)",
        "بحث مشترك محلي مع Hanlim Pharma (RCI001/RCI001U)",
      ],
      details: [
        "آلية عمل مميزة: منظم للإشارة الهابطة (وليس مضادًا مباشرًا لـ TRPV1)",
        "الموافقة على طلب المرحلة الثانية لدى FDA الأمريكية (2025.08)، وخطة التجربة في كوريا (2026.09.22)",
        "محلول قطرة عينية موضعي بتركيز 0.25% — غير ستيرويدي، متسامح جيدًا",
        "نموذج متلازمة شوغرن: زيادة إفراز الدموع خلال أسبوع واحد",
        "بداية التأثير العلاجي خلال 4 أسابيع (مقابل 8-12 أسبوعًا للبدائل الستيرويدية)",
        "تجاوز آثار الستيرويدات الجانبية: لا ارتفاع في ضغط العين، لا احمرار، لا حرقان",
        "تجنب حجب الإحساس الحراري الشائع لدى مضادات TRPV1 من الجيل الأول",
        "تم منح براءات اختراع لعلاج أمراض TRPV1 النشطة في كوريا واليابان والولايات المتحدة",
      ],
      detailsLabel: "تفاصيل رئيسية",
      milestonesLabel: "المعالم الرئيسية",
    },
    {
      name: "RCI001AH",
      indication: "جفاف العين البيطري (التهاب الملتحمة والجفاف)",
      target: "معدِّل مسارات TRPV1-Rac1",
      mechanism:
        "نفس آلية العمل لـ RCI001 — ينظم سلسلة التفاعل الالتهابي الهابطة TRPV1/Rac1/NLRP3. صيغة بيطرية تستهدف جفاف العين في الحيوانات الأليفة (الكلاب/القطط).",
      status: "اكتمال إثبات المفهوم المكافئ للمرحلة الثانية / التحضير للدراسات المحورية",
      progress: 71,
      color: "emerald",
      milestones: [
        "اكتمال دراسة إثبات المفهوم في الحيوان المستهدف (الكلاب)، ما يعادل المرحلة الثانية لدى البشر",
        "إجراء دراسة مقارنة مع السيكلوسبورين البيطري",
        "التحضير للدراسات المحورية للتسجيل",
        "تطوير مشترك مع شركة أدوية بيطرية متعددة الجنسيات (استهداف سوق 2030)",
      ],
      details: [
        "نفس آلية العمل لـ RCI001 (تعديل TRPV1-Rac1/NLRP3 downstream)",
        "استهداف جفاف العين (KCS) في الحيوانات الأليفة (الكلاب/القطط)",
        "اكتمال دراسة إثبات المفهوم في الحيوان المستهدف (الكلاب): لا تُقسَّم الأدوية البيطرية إلى مراحل 1/2/3، وإثبات الفعالية في الحيوان المستهدف يعادل إتمام المرحلة الثانية لدى البشر",
        "إجراء دراسة مقارنة مع السيكلوسبورين البيطري",
        "تطوير مشترك مع شركة أدوية بيطرية متعددة الجنسيات، استهداف دخول السوق في 2030",
      ],
      detailsLabel: "تفاصيل رئيسية",
      milestonesLabel: "المعالم الرئيسية",
    },
    {
      name: "RCI002",
      indication:
        "ألم الفصال العظمي · CRPS (حقن داخل المفصل)",
      target:
        "MOR (Mu-Opioid Receptor) ببتيد منحاز لمسار بروتين G · داخل المفصل",
      mechanism:
        "يُحقن الببتيد الاصطناعي RC-0165 المشتق من GDF11 والمكوّن من 11 حمضًا أمينيًا مباشرةً داخل المفصل ليعمل على مستقبل MOR الطرفي. أظهرت الاختبارات الخلوية أنه ينشّط مسار بروتين G لمستقبل MOR ولا ينشّط مسار β-arrestin2 إلا بصورة ضئيلة. وهي استراتيجية مسكّنة موضعية تهدف إلى الحد من التعرض الجهازي، وقد قُدّم طلب تصنيف الدواء اليتيم (ODD) لدى FDA لحالة CRPS.",
      status:
        "ما قبل السريرية / التحضير لطلب IND (تم تقديم طلب ODD لحالة CRPS)",
      progress: 27,
      color: "blue",
      milestones: [
        "اكتمال دراسات الفعالية ما قبل السريرية",
        "الببتيد RC-0165 المشتق من GDF11، تم اختياره عبر منصة RuCIA",
        "جرعة واحدة داخل المفصل في نموذج الفصال العظمي لدى الجرذان: استمرار تسكين الألم 3-7 أيام",
        "إجراء دراسات GLP للسمية بجرعة واحدة وصيدلة السلامة (التقارير النهائية قيد الاعتماد)",
        "تقديم طلب تصنيف الدواء اليتيم (ODD) لدى FDA لحالة CRPS (يوليو 2026)",
        "منح براءة اختراع يابانية للببتيد الجديد",
        "عرض في مؤتمر SfN (2025.11)",
        "تمويل توسيع TIPS بمبلغ KRW 1.2B (2024)",
        "التحضير لطلب IND: تصنيع المادة الفعّالة والمنتج النهائي وفق GMP ثم استشارة ما قبل التقديم مع MFDS",
        "استهداف بدء المرحلة 1/2a في 2028",
      ],
      details: [
        "دواعي الاستعمال: ألم الفصال العظمي (الرئيسي)، CRPS (متلازمة الألم الناحي المعقدة، الثاني)",
        "يهدف الحقن داخل المفصل إلى الحد من التعرض الجهازي",
        "نموذج الفصال العظمي لدى الجرذان: جرعة واحدة داخل المفصل تُبقي التسكين 3-7 أيام؛ ويقلّ الأثر مع النالوكسون بما يدعم آلية MOR الطرفية",
        "لم يُرصد ارتفاع في درجة حرارة الجسم في دراسات القوارض والقردة",
        "تقديم طلب ODD لدى FDA لحالة CRPS (يوليو 2026). منح براءة كورية للاستخدام وبراءة يابانية للببتيد الجديد",
      ],
      detailsLabel: "تفاصيل رئيسية",
      milestonesLabel: "المعالم الرئيسية",
    },
    {
      name: "RCI003",
      indication: "الصدفية",
      target: "منظم انتقائي لبروتينات أهداف الصدفية",
      mechanism:
        "يجري تحسين المركبات الفعّالة التي تم الحصول عليها عبر الفرز المعتمد على الذكاء الاصطناعي لتصبح علاجًا فمويًا صغير الجزيء للصدفية. المنتج المستهدف دواء فموي يُؤخذ مرة واحدة يوميًا لمرضى الصدفية اللويحية المتوسطة إلى الشديدة.",
      status:
        "تأمين مركبات فعّالة / تحديد المركب الرائد",
      progress: 12,
      color: "violet",
      milestones: [
        "دراسة تمهيدية مع اتحاد Syntekabio وجامعة Sogang وجامعة Inje (مايو-ديسمبر 2025): تحديد مركبات فعّالة بالفرز بالذكاء الاصطناعي",
        "اختيار الاتحاد للمرحلة الثانية (أبريل 2026 - مارس 2028): تحديد المركب الرائد",
        "تقييم المركبات الفعّالة في نموذج حيواني التهابي داخلي، مع التخطيط لتقييم نموذج الصدفية في الخطوة التالية",
        "استهداف الحصول على المركب الرائد في 2028 ثم تحديد المرشح",
      ],
      details: [
        "المنتج المستهدف: دواء فموي مرة واحدة يوميًا للصدفية اللويحية المتوسطة إلى الشديدة",
        "منصة Syntekabio AI (STB) لتحليل البروتين المستهدف",
        "جامعة سوغان: تخليق وتحسين المركبات",
        "جامعة إنجي: تقييم فعالية المركبات المرشحة",
        "فترة البحث: أبريل 2026 – مارس 2028",
      ],
      detailsLabel: "تفاصيل رئيسية",
      milestonesLabel: "المعالم الرئيسية",
    },
    {
      name: "RC0125 AAV",
      indication:
        "CMT2C (مرض شاركو-ماري-توث من النوع 2C، اعتلال عصبي وراثي ناتج عن متغيرات اكتساب الوظيفة في TRPV4)",
      target:
        "TRPV4 · ببتيد يُوصَل عبر AAV9 داخل القراب",
      mechanism:
        "برنامج استكشافي يوسّع تقنية AAV9 لدينا، التي توصل ببتيدًا داخل القراب بجرعة واحدة لتعبير مستمر، إلى الاعتلال العصبي الوراثي الناتج عن متغيرات اكتساب الوظيفة في TRPV4 (CMT2C). الاستراتيجية هي التوصيل الجيني الموضعي داخل القراب وليس الإعطاء الجهازي.",
      status:
        "استكشافي (مرحلة تصميم الدراسات)",
      progress: 8,
      color: "teal",
      milestones: [
        "تسكين طويل الأمد بعد جرعة واحدة من AAV9 داخل القراب في نموذج الفصال العظمي لدى الجرذان (دليل على تقنية التوصيل)",
        "إعداد خطة دراسة لظروف اكتساب الوظيفة في TRPV4 (أكتوبر 2026)",
        "لم يبدأ تقييم فعالية CMT2C بعد؛ مرحلة التصميم الحاسوبي in silico",
        "مرحلة تحديد مسار تطوير علاج جيني لـ CMT2C",
      ],
      details: [
        "توسيع تقنية التوصيل داخل القراب عبر AAV9 إلى الاعتلال العصبي الناتج عن اكتساب الوظيفة في TRPV4",
        "ينشأ CMT2C من متغيرات اكتساب الوظيفة في TRPV4، ولا يوجد علاج معتمد يغيّر مسار المرض",
        "استراتيجية العمل على النسيج المستهدف عبر التوصيل الجيني الموضعي داخل القراب بدلًا من الإعطاء الجهازي",
        "لم يُحدَّد رقم البرنامج بعد",
      ],
      detailsLabel: "تفاصيل رئيسية",
      milestonesLabel: "المعالم الرئيسية",
    },
  ],
};

const STAGES: Record<string, string[]> = {
  ko: [
    "후보물질 탐색",
    "비임상",
    "IND",
    "임상 1상",
    "임상 2상",
    "임상 3상",
    "허가",
  ],
  en: [
    "Discovery",
    "Pre-clinical",
    "IND",
    "Phase 1",
    "Phase 2",
    "Phase 3",
    "Approval",
  ],
  zh: ["候选发现", "临床前", "IND", "1期", "2期", "3期", "批准"],
  ja: ["候補発見", "前臨床", "IND", "第1相", "第2相", "第3相", "承認"],
  es: [
    "Descubrimiento",
    "Preclínico",
    "IND",
    "Fase 1",
    "Fase 2",
    "Fase 3",
    "Aprobación",
  ],
  fr: [
    "Découverte",
    "Préclinique",
    "IND",
    "Phase 1",
    "Phase 2",
    "Phase 3",
    "Approbation",
  ],
  ar: [
    "اكتشاف",
    "ما قبل السريري",
    "IND",
    "المرحلة 1",
    "المرحلة 2",
    "المرحلة 3",
    "الموافقة",
  ],
};

export default async function PipelinePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  const locale = (
    ["ko", "en", "zh", "ja", "es", "fr", "ar"].includes(loc) ? loc : "en"
  ) as string;
  const h = HEADER[locale] || HEADER.en;
  const pipeline = PIPELINE[locale] || PIPELINE.en;
  const stages = STAGES[locale] || STAGES.en;

  return (
    <>
      <BreadcrumbJsonLd locale={loc} navKey="nav.pipeline" path="/pipeline" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pipelineSchema(locale, pipeline)) }} />
      <div className="pt-24">
        {/* Header */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="text-teal-600 text-xs font-medium tracking-widest uppercase mb-4">
              {h.tag}
            </p>
            <h1 className="text-5xl sm:text-6xl font-light leading-tight mb-6">
              {h.title1}{" "}
              <em className="font-playfair italic font-semibold text-gradient-emerald">
                {h.title2}
              </em>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
              {h.description}
            </p>
          </div>
        </section>

        {/* Stage overview bar */}
        <section className="px-6 pb-16">
          <div className="max-w-5xl mx-auto">
            <div className="liquid-glass p-6 overflow-x-auto">
              {/* The header starts where the bars start (name column w-20 + gap-3),
                  so each column covers the same seventh of the bar track.
                  Below lg seven columns do not fit; the bar labels and the
                  stage rails in the cards below carry the stage there. */}
              <div
                className="hidden items-center ps-[92px] lg:grid"
                style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}
              >
                {stages.map((stage, i) => (
                  <div
                    key={stage}
                    className={`text-center text-xs font-medium uppercase tracking-wider text-gray-600 ${
                      i < stages.length - 1 ? "border-e border-gray-200" : ""
                    }`}
                  >
                    {stage}
                  </div>
                ))}
              </div>
              {/* Pipeline bars */}
              <div className="space-y-3 lg:mt-6">
                {pipeline.map((p, i) => (
                  <div key={p.name} className="flex items-center gap-3">
                    <span className="w-20 shrink-0 text-sm font-mono font-semibold text-gray-700">
                      {p.name}
                    </span>
                    <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-gray-100">
                      <ProgressBar
                        progress={p.progress}
                        delay={i * 200}
                        className={`${
                          p.color === "emerald"
                            ? "bg-teal-100"
                            : p.color === "blue"
                              ? "bg-blue-100"
                              : p.color === "violet"
                                ? "bg-violet-100"
                                : "bg-indigo-100"
                        }`}
                      >
                        <span
                          className={`text-xs font-semibold leading-snug ${
                            p.color === "emerald"
                              ? "text-teal-700"
                              : p.color === "blue"
                                ? "text-blue-700"
                                : p.color === "violet"
                                  ? "text-violet-700"
                                  : "text-indigo-700"
                          }`}
                        >
                          {p.status}
                        </span>
                      </ProgressBar>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Detailed cards */}
        <section className="px-6 pb-32">
          <div className="max-w-5xl mx-auto space-y-8">
            {pipeline.map((p) => (
              <div key={p.name} id={p.name.split(" ")[0]} className="liquid-glass p-8 scroll-mt-28">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span
                        className={`text-sm font-medium px-4 py-1.5 rounded-full ${
                          p.color === "emerald"
                            ? "bg-teal-50 text-teal-600"
                            : p.color === "blue"
                              ? "bg-blue-50 text-blue-700"
                              : p.color === "violet"
                                ? "bg-violet-50 text-violet-700"
                                : "bg-indigo-50 text-indigo-700"
                        }`}
                      >
                        {p.indication}
                      </span>
                      <span className="text-sm text-gray-600 font-medium">
                        {p.status}
                      </span>
                    </div>

                    <h2 className="text-2xl font-semibold mb-2 text-gray-900">
                      {p.name}
                    </h2>
                    <p className="text-base text-gray-600 mb-1">
                      <span className="font-medium">Target:</span> {p.target}
                    </p>
                    <p className="text-base text-gray-600 leading-relaxed mb-4">
                      {p.mechanism}
                    </p>

                    {/* Development stage (discrete stage, not a percentage) */}
                    <div className="mb-6">
                      <StageRail asset={p.name} />
                    </div>

                    {/* Details */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                        {p.detailsLabel}
                      </h3>
                      <ul className="space-y-2">
                        {p.details.map((d, i) => (
                          <li
                            key={i}
                            className="text-[15px] text-gray-600 flex items-start gap-2 leading-relaxed"
                          >
                            <span className="text-teal-600 mt-0.5">
                              &#8226;
                            </span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Milestones */}
                  <div className="md:w-72 shrink-0">
                    <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                      {p.milestonesLabel}
                    </h3>
                    <div className="space-y-2.5">
                      {p.milestones.map((m, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 text-[15px] text-gray-600"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full ${
                              p.color === "emerald"
                                ? "bg-emerald-400"
                                : p.color === "blue"
                                  ? "bg-blue-400"
                                  : p.color === "violet"
                                    ? "bg-violet-400"
                                    : "bg-indigo-400"
                            }`}
                          />
                          {m}
                        </div>
                      ))}
                      {p.name === "RCI001" && (
                        <Link
                          href={`/${loc}/news/192`}
                          className="inline-block text-sm font-medium text-teal-700 underline underline-offset-4 hover:text-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                        >
                          {APPROVAL_NEWS[locale] || APPROVAL_NEWS.en}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
                {p.name === "RCI001" && <Artwork work="eye" locale={locale} />}
                {p.name === "RCI002" && <Artwork work="pain" locale={locale} />}
              </div>
            ))}
          </div>
        </section>

        {/* Where to go next */}
        <section className="px-6 pb-32">
          <div className="max-w-5xl mx-auto liquid-glass p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-light mb-4 text-gray-900">
              {CTA_HEADING[locale] || CTA_HEADING.en}
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto mb-8">
              {CTA_BODY[locale] || CTA_BODY.en}
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <PipelineCtaLink
                href={`/${loc}/ir`}
                target="ir"
                locale={loc}
                className="btn-primary px-8 py-3 rounded-full font-semibold text-sm"
              >
                {CTA_IR[locale] || CTA_IR.en}
              </PipelineCtaLink>
              <PipelineCtaLink
                href={`/${loc}/contact`}
                target="contact"
                locale={loc}
                className="btn-outline px-8 py-3 rounded-full border text-sm font-medium"
              >
                {CTA_CONTACT[locale] || CTA_CONTACT.en}
              </PipelineCtaLink>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
