// 사이트 기본 설정 - 과정명, 학기, 교수 정보 등을 여기서 수정하세요

export const siteConfig = {
    // 대학교명
    university: '한양대학교 ERICA',
    // 과정명
    courseName: '클라우드플랫폼개론',
    // 학기 정보
    semester: '2026학년도 동계 계절학기',
    // 교수명
    professor: '김성진',
    // 영문 과정명 (홈 배지용)
    courseNameEn: 'Introduction to Cloud Platforms · Microsoft Azure',
    // 과정 설명
    courseDescription: 'Microsoft Azure로 배우는 클라우드 컴퓨팅 기초부터 AZ-900 자격증 대비까지, 15주 학습 가이드북',

    // 학점·시수
    credits: '3학점 / 3시수',
    // 교과구분
    courseCategory: '전공선택',
    // 평가유형
    evaluationType: '상대평가',

    // 교과목개요
    courseOverview:
        '클라우드 컴퓨팅의 역사와 네트워크·시스템 기초를 다진 뒤, Microsoft Azure의 아키텍처·컴퓨팅·네트워킹·스토리지·ID와 보안·비용 관리·거버넌스를 AZ-900(Azure Fundamentals) 학습 경로에 따라 단계적으로 익힌다. Azure Portal과 Azure CLI 실습, Azure AI 서비스(AI Search, Document Intelligence, Azure OpenAI) 체험, AZ-900 문제 풀이로 실무 감각과 자격증 대비를 함께 다룬다.',

    // 수업목표
    courseObjectives: [
        '클라우드 컴퓨팅의 발전 과정과 서비스·배포 모델(IaaS·PaaS·SaaS, 퍼블릭·프라이빗·하이브리드)을 설명할 수 있다.',
        '네트워크(OSI 7계층, TCP/IP, IP 주소, NAT)와 시스템 구성 요소의 기본 개념을 클라우드 환경과 연결해 이해한다.',
        'Azure Portal·Cloud Shell·Azure CLI로 가상 머신, 네트워크 보안 그룹, 스토리지 계정 등 핵심 리소스를 만들고 관리할 수 있다.',
        '비용 관리, 거버넌스(Azure Policy·리소스 잠금), 모니터링 도구를 활용한 클라우드 운영 방식을 이해한다.',
        'Azure AI 서비스를 체험하고 AZ-900 Azure Fundamentals 자격증 수준의 지식을 갖춘다.',
    ],

    // 홈 페이지 피처 아이콘
    homeFeatures: [
        { icon: '☁️', text: 'Azure 기초' },
        { icon: '🧪', text: '포털·CLI 실습' },
        { icon: '🎓', text: 'AZ-900 대비' },
    ],
} as const;

// 조합된 문자열 헬퍼
export const siteTitle = `${siteConfig.university} ${siteConfig.courseName}`;
export const semesterInfo = `${siteConfig.semester} · ${siteConfig.professor} 교수`;
export const copyright = `© ${new Date().getFullYear()} ${siteTitle}`;
