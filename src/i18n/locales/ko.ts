/* ============================================================================
 * i18n/locales/ko.ts
 * ----------------------------------------------------------------------------
 * 한국어 사전. pt.ts의 구조(Dictionary 타입)를 그대로 따라야 합니다.
 * ============================================================================ */

import type { Dictionary } from "./pt";

const ko: Dictionary = {
  meta: {
    homeTitle: "Nicollas Andreas | 시스템 분석가",
    homeDescription:
      "시스템 통합, SQL, PostgreSQL, REST API, 업무 프로세스 자동화 실무 경험을 갖춘 컴퓨터공학 전공생. 경력과 프로젝트를 소개합니다.",
    projectsTitle: "프로젝트 및 사례 연구 | Nicollas Andreas",
    projectsDescription:
      "Nicollas Andreas의 사례 연구: 시스템 통합, 데이터 분석 및 데이터 품질, 프로세스 자동화, 데이터 모델링, 웹 애플리케이션 — 실무, 학업, 개인 프로젝트.",
    caseTitle: "사례 연구",
    notFoundTitle: "페이지를 찾을 수 없습니다 | Nicollas Andreas",
    ogAlt: "Nicollas Andreas — 시스템 분석가, 데이터 분석가, 개발자",
    personDescription:
      "시스템 통합, SQL, PostgreSQL, 프로세스 자동화 경험을 바탕으로 시스템 분석과 데이터 분석 분야로 커리어를 넓혀 가고 있는 컴퓨터공학 전공생.",
  },
  a11y: {
    skip: "본문으로 건너뛰기",
    mainNav: "주 메뉴",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    themeToLight: "라이트 모드로 전환",
    themeToDark: "다크 모드로 전환",
    language: "언어",
    toTop: "맨 위로",
    prevProjects: "이전 프로젝트",
    nextProjects: "다음 프로젝트",
    featured: "주요 프로젝트",
    filterBy: "프로젝트 유형별 필터",
    projectList: "프로젝트 목록",
    profileSummary: "경력 요약",
    focusAreas: "중점 분야",
    technologies: "사용 기술",
    legend: "범례",
    caseSections: "사례 연구 목차",
    contactForm: "문의 양식",
    portraitAlt: "Nicollas Andreas 프로필 사진",
  },
  nav: {
    profile: "프로필",
    areas: "분야",
    experience: "경력",
    projects: "프로젝트",
    about: "소개",
    contact: "연락처",
  },
  hero: {
    ctaProjects: "프로젝트 보기",
    ctaResume: "이력서 (PDF, 포르투갈어)",
    ctaContact: "연락하기",
  },
  profile: {
    label: "프로필",
    title: "일하는 방식",
  },
  areas: {
    label: "분야",
    title: "주요 업무 분야",
  },
  experience: {
    label: "경력",
    title: "경력 사항",
  },
  skills: {
    label: "역량",
    title: "사용 맥락별 도구",
    levels: { 3: "실무 사용", 2: "개인·학업 프로젝트", 1: "학습 중" },
  },
  projects: {
    label: "프로젝트",
    title: "사례 연구",
    intro: "모든 프로젝트는 구체적인 문제에서 출발합니다. 사례 연구에서는 배경, 분석, 기술적 결정, 그리고 검증 가능한 결과를 보여 드립니다.",
    viewAll: "전체 프로젝트 보기 →",
    pageOf: "{total}개 중 {from}–{to}",
    categories: { professional: "실무", academic: "학업", personal: "개인", experimental: "실험" },
    coverConfidential: "기밀 · 화면 캡처 없음",
    coverNoImage: "화면 캡처 없음",
    all: "전체",
    empty: "이 유형의 프로젝트가 없습니다.",
  },
  projectsPage: {
    back: "← 홈",
    eyebrow: "포트폴리오",
    title: "프로젝트 및 사례 연구",
    lead: "실무, 학업, 개인 프로젝트를 해결한 문제를 기준으로 정리했습니다. 각 사례 연구는 무엇을 분석했고, 무엇을 결정했으며, 무엇을 검증할 수 있는지를 구분해 보여 줍니다.",
  },
  caseStudy: {
    back: "← 전체 프로젝트",
    eyebrow: "사례 연구",
    facts: { type: "유형", period: "기간", role: "역할", status: "상태" },
    blocks: {
      context: "배경",
      problem: "문제 정의",
      objective: "목표",
      analysis: "분석 과정",
      solution: "해결 방안",
      stack: "사용 기술",
      decisions: "기술적 결정",
      result: "검증된 결과",
      learnings: "배운 점",
    },
    confidential: "회사 정보 보호를 위해 데이터, 화면, 고객명을 제외하고 실무 경험을 설명했습니다.",
    noLink: "공개 링크 없음",
    talk: "이 프로젝트에 대해 이야기하기",
    next: "다음 사례 연구",
    breadcrumbHome: "홈",
    breadcrumbProjects: "프로젝트",
    links: { demo: "데모 보기", code: "GitHub 코드", live: "도구 열기", site: "사이트 방문", page: "페이지 보기" },
  },
  about: {
    label: "소개",
    title: "해결책보다 문제를 먼저 이해합니다",
    interestsTitle: "현재 관심사",
    profilesTitle: "프로필",
  },
  education: {
    label: "학력",
    title: "학력 및 수상",
  },
  testimonials: {
    label: "추천사",
    title: "함께 일한 분들의 이야기",
  },
  contact: {
    label: "연락처",
    title: "시스템, 데이터, 해결책에 대해 이야기 나눠 볼까요?",
    intro: "시스템 분석, 데이터 분석, 개발 분야의 기회와 더 신뢰할 수 있는 프로세스를 만드는 일에 대한 대화를 언제나 환영합니다.",
    channels: { email: "이메일", linkedin: "LinkedIn", github: "GitHub", whatsapp: "WhatsApp", resume: "이력서" },
    resumeValue: "PDF 다운로드 (포르투갈어)",
    copied: "이메일 주소가 복사되었습니다 ✓",
    form: {
      name: "이름",
      namePlaceholder: "성함",
      email: "이메일",
      emailPlaceholder: "name@company.com",
      message: "메시지",
      messagePlaceholder: "기회, 시스템, 프로세스에 대해 간단히 알려 주세요. (영어 또는 포르투갈어)",
      submit: "메시지 보내기",
      sending: "보내는 중…",
      success: "메시지를 보냈습니다. 곧 답변드리겠습니다.",
      error: "지금은 보낼 수 없습니다. 다시 시도하거나 이메일을 이용해 주세요.",
      subject: "포트폴리오 문의 (KO) — nicollasdev.com.br",
    },
  },
  footer: {
    home: "홈",
    projects: "프로젝트",
    contact: "연락처",
  },
  notFound: {
    eyebrow: "오류",
    home: "홈으로 돌아가기",
    title: "페이지를 찾을 수 없습니다",
    lead: "찾으시는 주소가 존재하지 않거나 이동되었습니다.",
    projects: "프로젝트 보기",
  },
};

export default ko;
