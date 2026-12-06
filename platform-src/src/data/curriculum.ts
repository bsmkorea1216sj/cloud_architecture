// 실습 계획서 기반 커리큘럼 데이터

export type SessionType = 'theory' | 'lab' | 'demo' | 'none';

export interface Session {
  session: number;
  type: SessionType;
  title: string;
  hasContent: boolean;
  markdownPath?: string;
  description?: string;
  awsServices?: string[];
  learningObjectives?: string[]; // 차시별 학습 목표
  standalonePath?: string; // 주차 메뉴 대신 별도 주소로 제공 (예: '/ICT')
}

export interface WeekCurriculum {
  week: number;
  title: string;
  description: string;
  sessions: Session[];
  prerequisites?: string[];
  estimatedTime?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
}

// 클라우드플랫폼개론 15주 커리큘럼 (교안 기준)
export const curriculum: WeekCurriculum[] = [
  {
    week: 1,
    title: '클라우드 컴퓨팅의 역사',
    description: '컴퓨팅의 발전 과정과 클라우드의 등장, AWS와 Microsoft Azure가 성장해 온 길을 살펴봅니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: '클라우드 컴퓨팅의 발전',
        hasContent: true,
        markdownPath: '/content/week1/1-1-cloud-history.md',
        description: '메인프레임부터 클라우드까지 컴퓨팅 구조의 변화, 클라우드 개념의 기원과 정식화',
        awsServices: [],
        learningObjectives: [
          '메인프레임·미니컴퓨터·PC·클라이언트-서버·인터넷·클라우드로 이어지는 컴퓨팅 구조 변화를 설명할 수 있습니다.',
          '유틸리티 컴퓨팅, 멀티테넌시, 타임셰어링이 클라우드의 기초가 된 이유를 이해합니다.',
          '클라우드 컴퓨팅이 상용화된 계기와 현재의 흐름(AI, 엣지, 하이브리드)을 말할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: 'AWS의 역사와 성장',
        hasContent: true,
        markdownPath: '/content/week1/1-2-aws-history.md',
        description: 'AWS의 탄생 배경, 주요 서비스 출시 연표, 현재 글로벌 인프라와 강점',
        awsServices: ['Amazon Web Services'],
        learningObjectives: [
          'AWS가 아마존 내부 인프라 문제에서 출발한 배경을 설명할 수 있습니다.',
          'SQS·S3·EC2·Lambda·SageMaker 등 대표 서비스의 등장 순서와 의미를 이해합니다.',
          'AWS의 시장 지위와 강점을 요약할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: 'Microsoft Azure의 역사와 성장',
        hasContent: true,
        markdownPath: '/content/week1/1-3-azure-history.md',
        description: 'Windows Azure에서 Microsoft Azure로, 하이브리드·AI 중심 전략과 3대 클라우드 비교',
        awsServices: ['Microsoft Azure'],
        learningObjectives: [
          'Windows Azure 출시부터 현재까지 Azure의 주요 전환점을 설명할 수 있습니다.',
          'Azure의 하이브리드 클라우드(Azure Stack·Azure Arc)와 AI(OpenAI 협력) 전략을 이해합니다.',
          'AWS·Azure·Google Cloud의 시장 진입 전략과 강점을 비교할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['없음'],
    estimatedTime: '150분',
    difficulty: 'beginner',
  },
  {
    week: 2,
    title: '네트워크 기초',
    description: 'OSI 7계층과 TCP/IP 모델, IP 주소와 NAT 등 클라우드를 이해하기 위한 네트워크 기본기를 다집니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: 'OSI 7계층',
        hasContent: true,
        markdownPath: '/content/week2/2-1-osi-7-layer.md',
        description: 'OSI 모델의 목적과 7개 계층별 역할, 장비, 프로토콜',
        awsServices: [],
        learningObjectives: [
          'OSI 모델이 필요한 이유(표준화, 문제 진단, 단순화)를 설명할 수 있습니다.',
          '물리 계층부터 응용 계층까지 각 계층의 역할과 대표 기술을 구분할 수 있습니다.',
          '웹 접속 과정을 계층별 데이터 흐름으로 설명할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'lab',
        title: 'TCP/IP 계층과 네트워크 유형',
        hasContent: true,
        markdownPath: '/content/week2/2-2-tcpip-network.md',
        description: 'TCP/IP 4계층, TCP와 UDP, 네트워크 유형 + 콘솔 명령으로 계층별 정보 확인 실습',
        awsServices: [],
        learningObjectives: [
          'TCP/IP 4계층과 OSI 7계층의 대응 관계를 설명할 수 있습니다.',
          'TCP와 UDP의 차이와 사용 예를 구분할 수 있습니다.',
          '네트워크의 규모별 유형(LAN, WAN, PAN 등)을 설명할 수 있습니다.',
          '콘솔 명령(arp, tracert, netstat, Test-NetConnection, nslookup, curl)으로 계층별 정보를 확인할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: 'IP 주소·NAT와 시스템 구성 요소',
        hasContent: true,
        markdownPath: '/content/week2/2-3-ip-nat-system.md',
        description: '공인/사설 IP, NAT, 네트워크·하드웨어·소프트웨어·개발로 본 시스템 구성',
        awsServices: [],
        learningObjectives: [
          'IPv4/IPv6 주소 체계와 공인 IP·사설 IP(RFC 1918)의 차이를 설명할 수 있습니다.',
          'NAT·PAT가 동작하는 방식과 이점을 이해합니다.',
          '시스템을 네트워크·하드웨어·소프트웨어·개발 관점으로 나누어 설명할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-1 완료'],
    estimatedTime: '150분',
    difficulty: 'beginner',
  },
  {
    week: 3,
    title: '시스템 구성과 Azure 서비스 지도',
    description: '웹·DB 서버와 네트워크 장비로 구성된 시스템 구성도를 이해하고, 명령창으로 네트워크를 직접 확인한 뒤 Azure 서비스 범주를 살펴봅니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: '시스템 구성도와 네트워크 장비',
        hasContent: true,
        markdownPath: '/content/week3/3-1-system-architecture.md',
        description: '웹서버·DB서버·방화벽·라우터·L2/L4 스위치의 역할과 일반적인 구성도',
        awsServices: [],
        learningObjectives: [
          '웹서버, DB 서버, 방화벽의 역할을 설명할 수 있습니다.',
          '라우터와 스위치(L2, L4)의 차이를 비교할 수 있습니다.',
          '일반적인 웹 서비스 구성도에서 요청이 흐르는 경로를 설명할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'lab',
        title: '윈도우 명령창으로 네트워크 확인하기',
        hasContent: true,
        markdownPath: '/content/week3/3-2-windows-network-commands.md',
        description: 'hostname, ipconfig, ping, route print, nslookup, tracert, netstat, pathping 실습',
        awsServices: [],
        learningObjectives: [
          'ipconfig로 IP 주소·서브넷 마스크·게이트웨이·MAC 주소를 확인할 수 있습니다.',
          'ping·tracert·pathping으로 연결 상태와 경로를 확인하고 결과를 해석할 수 있습니다.',
          'nslookup·netstat·route print 결과로 DNS, 연결 상태, 라우팅 표를 읽을 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: '클라우드·데이터·AI와 Azure 서비스 범주',
        hasContent: true,
        markdownPath: '/content/week3/3-3-azure-service-map.md',
        description: 'Azure Heat Map으로 보는 서비스 범주(AI, 분석, 컴퓨팅, 데이터베이스 등)',
        awsServices: ['Azure Heat Map'],
        learningObjectives: [
          '클라우드·데이터·인공지능의 관계를 설명할 수 있습니다.',
          'Azure 서비스 범주별 대표 서비스를 말할 수 있습니다.',
          'Azure Heat Map으로 서비스 구성을 탐색할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-2 완료'],
    estimatedTime: '150분',
    difficulty: 'beginner',
  },
  {
    week: 4,
    title: 'AZ-900 학습 경로 1: 클라우드 개념',
    description: '클라우드 컴퓨팅의 정의와 배포 모델, 클라우드의 이점, IaaS·PaaS·SaaS와 공동 책임 모델을 학습합니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: '클라우드 컴퓨팅과 클라우드 모델',
        hasContent: true,
        markdownPath: '/content/week4/4-1-cloud-computing-models.md',
        description: '클라우드 정의, 퍼블릭·프라이빗·하이브리드·다중 클라우드, CapEx와 OpEx, 사용량 기반 모델',
        awsServices: [],
        learningObjectives: [
          '클라우드 컴퓨팅을 정의하고 온프레미스와 비교할 수 있습니다.',
          '퍼블릭·프라이빗·하이브리드·다중 클라우드의 특징과 사용 사례를 구분할 수 있습니다.',
          'CapEx와 OpEx, 사용량 기반(종량제) 모델을 설명할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: '클라우드의 이점',
        hasContent: true,
        markdownPath: '/content/week4/4-2-cloud-benefits.md',
        description: '고가용성·탄력성·확장성·안정성·예측 가능성·보안·거버넌스·관리 효율성',
        awsServices: [],
        learningObjectives: [
          '고가용성과 SLA의 관계를 설명할 수 있습니다.',
          '탄력성과 확장성(수직·수평)의 차이를 구분할 수 있습니다.',
          '안정성·예측 가능성·보안·거버넌스·관리 효율성의 의미를 예와 함께 설명할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: '클라우드 서비스 유형과 공동 책임',
        hasContent: true,
        markdownPath: '/content/week4/4-3-cloud-service-types.md',
        description: 'IaaS·PaaS·SaaS의 특징과 사용 사례, 공동 책임 모델',
        awsServices: [],
        learningObjectives: [
          'IaaS·PaaS·SaaS의 정의와 사용 사례를 구분할 수 있습니다.',
          '공동 책임 모델에서 서비스 유형별 고객과 Microsoft의 책임 범위를 설명할 수 있습니다.',
          '고객이 어떤 유형에서도 책임지는 항목(데이터, 계정·ID, 디바이스)을 말할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-3 완료'],
    estimatedTime: '150분',
    difficulty: 'beginner',
  },
  {
    week: 5,
    title: 'Azure 시작하기',
    description: 'AZ-900 학습 경로 2를 시작하며 Azure for Students 계정을 만들고, Azure를 관리하는 도구(Portal, Cloud Shell, CLI, PowerShell)를 익힙니다',
    sessions: [
      {
        session: 1,
        type: 'lab',
        title: 'Azure 계정 만들기 (Azure for Students)',
        hasContent: true,
        markdownPath: '/content/week5/5-1-azure-account.md',
        description: '학습 경로 2 개요, Azure 계정 종류, Azure for Students 가입과 MFA 설정',
        awsServices: ['Azure for Students', 'Microsoft Entra ID'],
        learningObjectives: [
          'Azure 계정, 체험 계정, 학생 계정, 학습용 환경의 차이를 설명할 수 있습니다.',
          '학교 계정으로 Azure for Students 구독을 활성화할 수 있습니다.',
          'Microsoft Authenticator로 MFA를 설정하고 Azure Portal에 로그인할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: 'Azure 관리 옵션',
        hasContent: true,
        markdownPath: '/content/week5/5-2-azure-management-tools.md',
        description: 'Azure Portal 화면 구성, Cloud Shell, Azure PowerShell, Azure CLI, 모바일 앱',
        awsServices: ['Azure Portal', 'Azure Cloud Shell', 'Azure CLI', 'Azure PowerShell'],
        learningObjectives: [
          'Azure Portal의 화면 구성 요소를 설명할 수 있습니다.',
          'Cloud Shell·Azure CLI·Azure PowerShell의 쓰임새를 비교할 수 있습니다.',
          '반복 작업에 명령줄 도구가 유리한 이유를 설명할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'lab',
        title: 'Cloud Shell과 Azure CLI 사용하기',
        hasContent: true,
        markdownPath: '/content/week5/5-3-cloud-shell-cli.md',
        description: 'Cloud Shell 실행, Bash/PowerShell 전환, az 기본 명령, 대화형 모드',
        awsServices: ['Azure Cloud Shell', 'Azure CLI'],
        learningObjectives: [
          'Cloud Shell을 열고 Bash와 PowerShell을 전환할 수 있습니다.',
          'az version, az account show, az group list 등 기본 명령을 실행할 수 있습니다.',
          'az interactive 대화형 모드의 자동 완성을 활용할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-4 완료'],
    estimatedTime: '150분',
    difficulty: 'beginner',
  },
  {
    week: 6,
    title: 'Azure 아키텍처 구성 요소',
    description: 'Azure 지역과 가용성 영역, 지역 쌍과 소버린 지역, 리소스·리소스 그룹·구독·관리 그룹의 계층 구조를 학습합니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: '지역·가용성 영역·지역 쌍',
        hasContent: true,
        markdownPath: '/content/week6/6-1-regions-zones.md',
        description: 'Azure 지역, 가용성 영역, 데이터 센터, 지역 쌍',
        awsServices: ['Azure Regions', 'Availability Zones'],
        learningObjectives: [
          'Azure 지역과 가용성 영역의 관계를 설명할 수 있습니다.',
          '가용성 영역이 데이터 센터 장애로부터 보호하는 방식을 이해합니다.',
          '지역 쌍의 특징(거리, 복제, 순차 업데이트, 우선 복구)을 설명할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: '소버린 지역과 Azure 글로벌 인프라',
        hasContent: true,
        markdownPath: '/content/week6/6-2-sovereign-regions.md',
        description: 'Azure Government, Azure China(21Vianet), 글로벌 인프라 살펴보기',
        awsServices: ['Azure Government', 'Azure China'],
        learningObjectives: [
          '소버린 지역이 필요한 이유를 설명할 수 있습니다.',
          'Azure Government와 Azure China의 특징을 구분할 수 있습니다.',
          'Azure 글로벌 인프라 지도에서 지역과 PoP를 찾아볼 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'lab',
        title: '리소스·리소스 그룹·구독·관리 그룹',
        hasContent: true,
        markdownPath: '/content/week6/6-3-resources-subscriptions.md',
        description: '리소스 계층 구조와 테넌트·계정·구독, 포털에서 리소스 만들고 리소스 그룹 확인',
        awsServices: ['Azure Resource Manager', 'Virtual Machines'],
        learningObjectives: [
          '리소스, 리소스 그룹, 구독, 관리 그룹의 계층 구조를 설명할 수 있습니다.',
          '테넌트·계정·구독의 관계와 구독이 청구·액세스 제어 경계임을 이해합니다.',
          '포털에서 가상 머신을 만들고 리소스 그룹에 함께 생성된 리소스를 확인할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-5 완료'],
    estimatedTime: '150분',
    difficulty: 'beginner',
  },
  {
    week: 7,
    title: '컴퓨팅 및 네트워킹',
    description: 'Azure Virtual Machines를 CLI로 만들고 웹 서버를 설치한 뒤, 컨테이너·Functions·App Service와 가상 네트워크, NSG로 네트워크 액세스를 구성합니다',
    sessions: [
      {
        session: 1,
        type: 'lab',
        title: 'Azure 컴퓨팅과 가상 머신 만들기',
        hasContent: true,
        markdownPath: '/content/week7/7-1-virtual-machines.md',
        description: 'Azure Compute 서비스, VM·확장 집합·가용성 집합, CLI로 Linux VM 생성과 Nginx 설치',
        awsServices: ['Virtual Machines', 'Azure CLI'],
        learningObjectives: [
          'Azure 컴퓨팅 서비스(VM, 컨테이너, Functions, App Service, AKS)를 구분할 수 있습니다.',
          'VM 확장 집합과 가용성 집합의 목적을 설명할 수 있습니다.',
          'az vm create와 사용자 지정 스크립트 확장으로 Nginx 웹 서버 VM을 만들 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: '가상 데스크톱·컨테이너·Functions·가상 네트워크',
        hasContent: true,
        markdownPath: '/content/week7/7-2-compute-networking.md',
        description: 'Azure Virtual Desktop, 컨테이너(ACI·Container Apps·AKS), Functions, App Service, VNet, VPN Gateway, ExpressRoute',
        awsServices: ['Azure Virtual Desktop', 'Azure Container Instances', 'Azure Functions', 'Azure App Service', 'Azure Virtual Network'],
        learningObjectives: [
          'Virtual Desktop, 컨테이너, Functions, App Service의 사용 사례를 비교할 수 있습니다.',
          '가상 네트워크의 기능(격리, 공용·프라이빗 엔드포인트, 서브넷, 피어링)을 설명할 수 있습니다.',
          'VPN Gateway와 ExpressRoute의 차이를 설명할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'lab',
        title: 'Azure DNS와 네트워크 액세스 구성',
        hasContent: true,
        markdownPath: '/content/week7/7-3-dns-nsg.md',
        description: 'Azure DNS 특징, NSG 규칙 확인, 포트 80 허용 규칙 만들기, 웹 서버 접속 확인',
        awsServices: ['Azure DNS', 'Network Security Groups'],
        learningObjectives: [
          'Azure DNS의 특징(Anycast, RBAC, 별칭 레코드)을 설명할 수 있습니다.',
          'az network nsg 명령으로 VM의 보안 규칙을 조회할 수 있습니다.',
          'HTTP(80) 인바운드 허용 규칙을 만들어 웹 서버에 접속할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-6 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 8,
    title: '중간고사',
    description: '1~7주차 범위 중간고사',
    sessions: [
      { session: 1, type: 'none', title: '중간고사', hasContent: true, markdownPath: '/content/week8/8-exam.md' },
    ],
    prerequisites: ['Week 1-7 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 9,
    title: '스토리지와 ID·보안',
    description: 'Azure Storage 서비스와 중복성, 액세스 계층을 익히고 Blob을 직접 다룬 뒤, Microsoft Entra ID와 보안 모델을 학습합니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: 'Azure 스토리지 개요와 중복성',
        hasContent: true,
        markdownPath: '/content/week9/9-1-storage-redundancy.md',
        description: '스토리지 계정, LRS·ZRS·GRS·GZRS 중복 옵션과 내구성',
        awsServices: ['Azure Storage'],
        learningObjectives: [
          '스토리지 계정의 역할과 고유 이름·엔드포인트 규칙을 설명할 수 있습니다.',
          'LRS·ZRS·GRS·GZRS(및 RA-) 중복 옵션의 차이를 비교할 수 있습니다.',
          '요구 사항에 맞는 중복 옵션을 고를 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'lab',
        title: '스토리지 서비스와 Blob 다루기',
        hasContent: true,
        markdownPath: '/content/week9/9-2-storage-blob.md',
        description: 'Blob·Disk·Queue·Files·Table, Data Lake Gen2, 액세스 계층, 마이그레이션 도구, Blob 업로드와 익명 액세스 실습',
        awsServices: ['Azure Blob Storage', 'Azure Files', 'Azure Storage Explorer'],
        learningObjectives: [
          'Azure Storage 서비스 5가지의 용도를 구분할 수 있습니다.',
          '핫·쿨·콜드·보관 액세스 계층을 비교할 수 있습니다.',
          '스토리지 계정과 컨테이너를 만들고 Blob을 업로드해 액세스 수준에 따른 차이를 확인할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: 'ID, 액세스 및 보안',
        hasContent: true,
        markdownPath: '/content/week9/9-3-identity-security.md',
        description: 'Microsoft Entra ID·Domain Services, 인증 방법, 외부 ID, 조건부 액세스, RBAC, 제로 트러스트, 심층 방어, Defender for Cloud',
        awsServices: ['Microsoft Entra ID', 'Azure RBAC', 'Microsoft Defender for Cloud'],
        learningObjectives: [
          'Microsoft Entra ID와 Entra Domain Services의 차이를 설명할 수 있습니다.',
          '인증과 권한 부여, SSO·MFA·암호 없는 인증을 구분할 수 있습니다.',
          '조건부 액세스, RBAC, 제로 트러스트, 심층 방어, Defender for Cloud의 목적을 설명할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-8 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 10,
    title: '비용 관리',
    description: 'AZ-900 학습 경로 3을 시작하며 Azure 비용에 영향을 주는 요인을 이해하고, 가격 계산기와 TCO 계산기로 비용을 직접 예측합니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: '학습 경로 3 개요와 비용에 영향을 주는 요인',
        hasContent: true,
        markdownPath: '/content/week10/10-1-cost-factors.md',
        description: '관리 및 거버넌스 개요, 리소스 유형·소비·유지 관리·지리·네트워크 트래픽·구독 등 비용 요인',
        awsServices: ['Azure Cost Management'],
        learningObjectives: [
          '학습 경로 3(관리 및 거버넌스)의 구성을 설명할 수 있습니다.',
          'Azure 비용에 영향을 주는 요인을 나열하고 설명할 수 있습니다.',
          '예약·할당 취소 등 비용을 줄이는 기본 방법을 말할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'lab',
        title: 'Azure Marketplace와 가격 계산기',
        hasContent: true,
        markdownPath: '/content/week10/10-2-pricing-calculator.md',
        description: 'Marketplace 살펴보기, 가격 계산기로 VM·SQL Database·Application Gateway 예상 비용 만들기',
        awsServices: ['Azure Marketplace', 'Azure Pricing Calculator'],
        learningObjectives: [
          'Azure Marketplace의 역할을 설명할 수 있습니다.',
          '가격 계산기에서 서비스를 추가하고 지역·계층·청구 옵션을 구성할 수 있습니다.',
          '예상 비용을 검토하고 저장·공유·내보내기할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'lab',
        title: 'TCO 계산기',
        hasContent: true,
        markdownPath: '/content/week10/10-3-tco-calculator.md',
        description: '온프레미스 워크로드(서버·스토리지·네트워크) 정의, 가격 조정, 3년 비용 비교 보고서',
        awsServices: ['Azure TCO Calculator'],
        learningObjectives: [
          '가격 계산기와 TCO 계산기의 차이를 설명할 수 있습니다.',
          'TCO 계산기에 서버·스토리지·네트워크 워크로드를 입력할 수 있습니다.',
          '3년 비용 비교 보고서를 해석하고 저장할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-9 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 11,
    title: '거버넌스와 관리 도구',
    description: 'Cost Management와 태그, 리소스 잠금으로 비용과 리소스를 관리하고, Azure Policy·Purview·ARM 템플릿·모니터링 도구를 학습합니다',
    sessions: [
      {
        session: 1,
        type: 'lab',
        title: 'Cost Management·태그와 리소스 잠금',
        hasContent: true,
        markdownPath: '/content/week11/11-1-cost-tags-locks.md',
        description: 'Cost Management 기능, 태그 활용, 리소스 잠금(삭제·읽기 전용) 실습',
        awsServices: ['Azure Cost Management', 'Resource Locks', 'Tags'],
        learningObjectives: [
          'Cost Management의 보고·예산·알림·권장 사항 기능을 설명할 수 있습니다.',
          '태그로 비용과 리소스를 분류하는 방법을 이해합니다.',
          '읽기 전용·삭제 잠금을 추가하고 동작 차이를 확인한 뒤 잠금을 제거할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: 'Azure Policy와 규정 준수 도구',
        hasContent: true,
        markdownPath: '/content/week11/11-2-policy-compliance.md',
        description: 'Azure Policy, Service Trust Portal, Microsoft Purview, Azure와 상호 작용하는 도구',
        awsServices: ['Azure Policy', 'Service Trust Portal', 'Microsoft Purview'],
        learningObjectives: [
          'Azure Policy로 표준을 적용하고 규정 준수를 평가하는 방식을 설명할 수 있습니다.',
          'Service Trust Portal과 Microsoft Purview의 목적을 구분할 수 있습니다.',
          'Portal·Cloud Shell·CLI·PowerShell의 특징과 활용 사례를 비교할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: 'ARM·IaC와 모니터링 도구',
        hasContent: true,
        markdownPath: '/content/week11/11-3-arm-monitoring.md',
        description: 'Azure Resource Manager, Azure Arc, IaC, ARM 템플릿, Bicep, Azure Advisor, Service Health, Azure Monitor',
        awsServices: ['Azure Resource Manager', 'Azure Arc', 'Bicep', 'Azure Advisor', 'Azure Monitor'],
        learningObjectives: [
          'ARM과 Azure Arc의 역할을 설명할 수 있습니다.',
          'IaC와 ARM 템플릿·Bicep의 장점을 설명할 수 있습니다.',
          'Advisor, Service Health, Azure Monitor(Application Insights, Log Analytics)의 차이를 구분할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-10 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 12,
    title: 'Azure AI 서비스',
    description: 'Azure AI Search로 지식 검색을, Document Intelligence로 문서 분석을, Azure OpenAI로 생성형 AI를 직접 체험합니다',
    sessions: [
      {
        session: 1,
        type: 'lab',
        title: 'Azure AI Search',
        hasContent: true,
        markdownPath: '/content/week12/12-1-ai-search.md',
        description: 'AI Search·AI 서비스·스토리지 리소스 만들기, 데이터 가져오기와 기술 세트, 인덱스 쿼리, 지식 저장소',
        awsServices: ['Azure AI Search', 'Azure AI services', 'Azure Blob Storage'],
        learningObjectives: [
          'Azure AI Search의 구성 요소(데이터 원본, 기술 세트, 인덱스, 인덱서, 지식 저장소)를 설명할 수 있습니다.',
          'AI 보강이 검색 기능을 어떻게 확장하는지 이해합니다.',
          '리뷰 문서를 색인화하고 위치·감정 정보로 검색할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'lab',
        title: 'Azure AI Document Intelligence',
        hasContent: true,
        markdownPath: '/content/week12/12-2-document-intelligence.md',
        description: '문서 분석·미리 빌드된 모델·사용자 지정 모델, Document Intelligence 리소스와 Studio로 영수증 분석',
        awsServices: ['Azure AI Document Intelligence'],
        learningObjectives: [
          '문서 분석, 미리 빌드된 모델, 사용자 지정 모델의 차이를 설명할 수 있습니다.',
          'Document Intelligence 리소스를 만들고 Studio에 연결할 수 있습니다.',
          '영수증 모델로 필드와 신뢰도를 추출할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'lab',
        title: 'Azure OpenAI와 생성형 AI',
        hasContent: true,
        markdownPath: '/content/week12/12-3-azure-openai.md',
        description: '생성형 AI와 LLM(트랜스포머, 토큰화, 임베딩, 어텐션), Azure OpenAI 리소스·모델 배포·채팅 플레이그라운드, 책임 있는 AI',
        awsServices: ['Azure OpenAI', 'Microsoft Foundry'],
        learningObjectives: [
          'LLM이 텍스트를 처리하는 흐름(토큰화, 임베딩, 어텐션)을 설명할 수 있습니다.',
          'Azure OpenAI 리소스를 만들고 채팅 모델을 배포할 수 있습니다.',
          '시스템 메시지와 매개변수로 응답을 조정하고 책임 있는 AI 원칙을 설명할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-11 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 13,
    title: 'AZ-900 자격증 학습 (Microsoft Learn)',
    description: 'Microsoft Certified: Azure Fundamentals 학습 경로를 Microsoft Learn 모듈 순서대로 복습합니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: 'AZ-900 소개와 클라우드 개념 모듈',
        hasContent: true,
        markdownPath: '/content/week13/13-1-az900-cloud-concepts.md',
        description: 'AZ-900 시험 개요, Microsoft Learn 학습 경로 I(클라우드 개념) 모듈 안내',
        awsServices: ['Microsoft Learn'],
        learningObjectives: [
          'AZ-900 시험의 출제 영역과 학습 경로 구성을 설명할 수 있습니다.',
          '학습 경로 I 모듈(클라우드 컴퓨팅, 이점, 서비스 유형)을 순서대로 학습할 수 있습니다.',
          '지식 점검으로 이해도를 확인할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: '아키텍처 및 서비스 모듈',
        hasContent: true,
        markdownPath: '/content/week13/13-2-az900-architecture.md',
        description: '학습 경로 II 모듈: 핵심 아키텍처, 컴퓨팅 및 네트워킹, 스토리지',
        awsServices: ['Microsoft Learn'],
        learningObjectives: [
          '학습 경로 II의 모듈 구성을 파악할 수 있습니다.',
          '컴퓨팅·네트워킹·스토리지 모듈의 핵심 개념을 복습할 수 있습니다.',
          '연습 단원을 본인 구독에서 안전하게 따라 할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: 'ID·보안과 관리·거버넌스 모듈',
        hasContent: true,
        markdownPath: '/content/week13/13-3-az900-identity-governance.md',
        description: '학습 경로 II의 ID·보안 모듈, 학습 경로 III(비용, 거버넌스, 배포 도구, 모니터링) 모듈',
        awsServices: ['Microsoft Learn'],
        learningObjectives: [
          'ID·액세스·보안 모듈의 핵심 개념을 복습할 수 있습니다.',
          '학습 경로 III 모듈(비용, 거버넌스, 배포·관리 도구, 모니터링)을 정리할 수 있습니다.',
          '연습형 단원(가격 계산기, 리소스 잠금)을 다시 확인할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-12 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 14,
    title: 'AZ-900 문제 풀이',
    description: 'AZ-900 형식의 문제를 영역별로 풀며 자주 틀리는 개념을 정리합니다',
    sessions: [
      {
        session: 1,
        type: 'theory',
        title: 'AZ-900 문제 풀이 ① 클라우드 개념·Azure 아키텍처',
        hasContent: true,
        markdownPath: '/content/week14/14-1-az900-practice-1.md',
        description: '배포 모델, 사용량 기반 모델, 확장, 서비스 유형, 리소스 계층 문제',
        awsServices: [],
        learningObjectives: [
          '문제 유형(복수 선택, 빈칸 선택)을 이해하고 풀이 전략을 세울 수 있습니다.',
          '클라우드 개념과 Azure 아키텍처 문제의 핵심 판단 기준을 설명할 수 있습니다.',
          '틀린 문제를 개념별로 정리할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'theory',
        title: 'AZ-900 문제 풀이 ② 비용·거버넌스·관리 도구',
        hasContent: true,
        markdownPath: '/content/week14/14-2-az900-practice-2.md',
        description: '비용 요인, 계산기, 예약, Policy·잠금·태그, ARM·Cloud Shell·모니터링 문제',
        awsServices: [],
        learningObjectives: [
          '비용 관리 도구(가격 계산기, TCO, Cost Management, 예약)를 문제 상황에 맞게 고를 수 있습니다.',
          'Policy·잠금·태그·RBAC의 차이를 문제에서 구분할 수 있습니다.',
          '배포·모니터링 도구 문제의 핵심 단서를 찾을 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'theory',
        title: 'AZ-900 문제 풀이 ③ 종합 모의 문제',
        hasContent: true,
        markdownPath: '/content/week14/14-3-az900-practice-3.md',
        description: 'Policy, Arc, 지역 쌍, 확장 집합, Virtual Desktop, Blob, Entra 기능 등 종합 문제',
        awsServices: [],
        learningObjectives: [
          '전 영역이 섞인 문제에서 키워드로 서비스를 식별할 수 있습니다.',
          '혼동하기 쉬운 서비스 쌍을 비교해 설명할 수 있습니다.',
          '시험 전 최종 점검표로 약점을 보완할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Week 1-13 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
  {
    week: 15,
    title: '기말고사',
    description: '전 범위 기말고사',
    sessions: [
      { session: 1, type: 'none', title: '기말고사', hasContent: true, markdownPath: '/content/week15/15-exam.md' },
    ],
    prerequisites: ['Week 1-14 완료'],
    estimatedTime: '150분',
    difficulty: 'intermediate',
  },
];

// 세션 타입별 아이콘 및 레이블
export const sessionTypeConfig = {
  theory: { icon: 'file', label: '이론', color: 'grey', emoji: '📄' },
  lab: { icon: 'settings', label: '실습', color: 'blue', emoji: '🔬' },
  demo: { icon: 'video-on', label: '데모', color: 'green', emoji: '🎥' },
  none: { icon: 'edit', label: '시험', color: 'red', emoji: '📝' },
} as const;

/** 주차 메뉴와 분리해 별도 주소로 제공하는 차시 (standalonePath 지정 시) */
export const standaloneSessions = curriculum.flatMap((w) =>
  w.sessions
    .filter((s) => s.standalonePath)
    .map((s) => ({ week: w.week, session: s, path: s.standalonePath as string })),
);

/** 주차 목록에 표시할 차시 (별도 주소 차시 제외) */
export const weekSessions = (w: WeekCurriculum): Session[] =>
  w.sessions.filter((s) => !s.standalonePath);
