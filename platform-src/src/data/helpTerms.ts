// 용어 사전 데이터
export interface Term {
    term: string
    definition: string
    category: string
    awsCategory?: string // 서비스 범주
    weeks?: string[] // 다루는 주차-차시 (예: ['7-1'])
}

// 가이드북 용어 (Azure·클라우드 기초)
export const labTerms: Term[] = [
    {
        term: 'ARM 템플릿',
        definition: '인프라를 선언적으로 정의하는 JSON 파일입니다. 같은 환경을 반복해서 배포할 수 있습니다.',
        category: '관리 도구',
        weeks: ['11-3']
    },
    {
        term: 'Azure Advisor',
        definition: '배포된 리소스를 분석해 안정성·보안·성능·비용·운영 우수성 권장 사항을 제공합니다.',
        category: '모니터링',
        weeks: ['11-3']
    },
    {
        term: 'Azure AI Document Intelligence',
        definition: '영수증·청구서 같은 문서에서 텍스트·키-값 쌍·표를 추출하는 문서 분석 AI 서비스입니다.',
        category: 'AI',
        weeks: ['12-2']
    },
    {
        term: 'Azure AI Search',
        definition: '검색 인덱스에 AI 보강을 더해 문서를 검색하는 지식 검색 서비스입니다.',
        category: 'AI',
        weeks: ['12-1']
    },
    {
        term: 'Azure App Service',
        definition: '웹앱과 API를 빌드·배포·확장하는 완전 관리형 PaaS입니다.',
        category: '컴퓨팅',
        weeks: ['7-2']
    },
    {
        term: 'Azure Arc',
        definition: '온프레미스·다른 클라우드·엣지의 서버와 Kubernetes를 Azure에서 함께 관리하게 해 주는 하이브리드·다중 클라우드 관리 서비스입니다.',
        category: '관리 도구',
        weeks: ['4-1', '11-3']
    },
    {
        term: 'Azure CLI',
        definition: 'az 명령으로 Azure 리소스를 관리하는 크로스 플랫폼 명령줄 도구입니다. 예: az login, az group list, az vm create.',
        category: '관리 도구',
        weeks: ['5-3', '7-1', '7-3']
    },
    {
        term: 'Azure Cloud Shell',
        definition: '브라우저에서 바로 여는 인증된 셸입니다. Bash와 PowerShell을 선택할 수 있고 Azure CLI·Azure PowerShell이 미리 설치되어 있습니다.',
        category: '관리 도구',
        weeks: ['5-3', '7-1', '7-3']
    },
    {
        term: 'Azure Container Instances',
        definition: 'VM이나 오케스트레이터 관리 없이 컨테이너를 가장 빠르고 간단하게 실행하는 PaaS 서비스입니다.',
        category: '컴퓨팅',
        weeks: ['7-2']
    },
    {
        term: 'Azure Cost Management',
        definition: '실제 사용 비용을 보고서로 분석하고 예산·알림·권장 사항을 제공하는 비용 관리 서비스입니다.',
        category: '비용 관리',
        weeks: ['11-1']
    },
    {
        term: 'Azure DNS',
        definition: 'Azure 인프라에서 DNS 도메인을 호스팅하는 서비스입니다. Anycast 네트워크, RBAC, 별칭 레코드를 지원합니다.',
        category: '네트워킹',
        weeks: ['7-3']
    },
    {
        term: 'Azure Functions',
        definition: '이벤트가 발생할 때만 코드를 실행하는 서버리스 컴퓨팅 서비스입니다. 실행 시간만큼 비용을 냅니다.',
        category: '컴퓨팅',
        weeks: ['7-2']
    },
    {
        term: 'Azure Kubernetes Service (AKS)',
        definition: '관리형 Kubernetes로 대규모 컨테이너를 배포·확장·관리하는 오케스트레이션 서비스입니다.',
        category: '컴퓨팅',
        weeks: ['7-2']
    },
    {
        term: 'Azure Monitor',
        definition: '클라우드와 온프레미스의 원격 분석 데이터를 수집·분석하는 모니터링 플랫폼입니다. Application Insights, Log Analytics, 경고를 포함합니다.',
        category: '모니터링',
        weeks: ['11-3']
    },
    {
        term: 'Azure OpenAI',
        definition: 'OpenAI의 GPT 등 생성형 AI 모델을 Azure 보안·규정 준수 환경에서 사용하는 서비스입니다. 현재는 Microsoft Foundry 포털에서 모델을 배포·테스트합니다.',
        category: 'AI',
        weeks: ['12-3']
    },
    {
        term: 'Azure Policy',
        definition: '조직 표준을 정책으로 정의해 리소스에 적용하고 규정 준수 여부를 평가하는 서비스입니다. 예: 특정 지역에만 VM 배포 허용.',
        category: '거버넌스',
        weeks: ['11-2']
    },
    {
        term: 'Azure Portal',
        definition: '웹 브라우저에서 Azure 리소스를 만들고 관리하는 그래픽 관리 화면입니다. 단일 작업이나 설정 확인에 적합하지만 반복 작업 자동화에는 명령줄 도구가 유리합니다.',
        category: '관리 도구',
        weeks: ['5-2', '6-3', '9-2', '11-1']
    },
    {
        term: 'Azure PowerShell',
        definition: 'Az 모듈의 cmdlet(예: Connect-AzAccount, New-AzVM)으로 Azure를 관리하는 PowerShell 도구입니다.',
        category: '관리 도구',
        weeks: ['5-2']
    },
    {
        term: 'Azure Resource Manager (ARM)',
        definition: 'Azure 리소스를 만들고 업데이트하고 삭제하는 배포·관리 계층입니다. 포털·CLI·PowerShell 요청이 모두 ARM을 거칩니다.',
        category: '관리 도구',
        weeks: ['11-3']
    },
    {
        term: 'Azure Service Health',
        definition: 'Azure 전체 상태, 사용 중인 서비스 상태, 내 리소스 상태를 알려 주는 서비스 모음입니다.',
        category: '모니터링',
        weeks: ['11-3']
    },
    {
        term: 'Azure Virtual Desktop',
        definition: '클라우드에서 실행되는 데스크톱·앱 가상화 서비스입니다. 여러 사용자가 하나의 VM에 동시에 로그인할 수 있습니다.',
        category: '컴퓨팅',
        weeks: ['7-2']
    },
    {
        term: 'Azure Virtual Machines',
        definition: '가상 프로세서·메모리·스토리지·네트워킹을 갖춘 IaaS 가상 머신입니다. OS와 소프트웨어를 사용자가 직접 관리합니다.',
        category: '컴퓨팅',
        weeks: ['6-3', '7-1']
    },
    {
        term: 'Bicep',
        definition: 'ARM 템플릿보다 간결한 문법으로 Azure 리소스를 정의하는 IaC 언어입니다.',
        category: '관리 도구',
        weeks: ['11-3']
    },
    {
        term: 'Blob Storage',
        definition: '텍스트·이미지·동영상 같은 대량의 비정형 데이터를 저장하는 객체 스토리지입니다. 블록·추가·페이지 Blob이 있습니다.',
        category: '스토리지',
        weeks: ['9-2', '12-1']
    },
    {
        term: 'CapEx·OpEx',
        definition: 'CapEx는 서버 구매처럼 미리 내는 자본 지출, OpEx는 사용한 만큼 내는 운영 지출입니다. 클라우드는 OpEx 모델입니다.',
        category: '클라우드 개념',
        weeks: ['4-1']
    },
    {
        term: 'ExpressRoute',
        definition: '연결 공급자를 통한 전용 프라이빗 연결로 온프레미스 네트워크를 Azure로 확장합니다. 공용 인터넷을 거치지 않습니다.',
        category: '네트워킹',
        weeks: ['7-2']
    },
    {
        term: 'IaaS·PaaS·SaaS',
        definition: '클라우드 서비스 유형입니다. IaaS는 인프라, PaaS는 개발·실행 플랫폼, SaaS는 완성된 소프트웨어를 빌려 씁니다. 오른쪽으로 갈수록 고객 관리 부담이 줄어듭니다.',
        category: '클라우드 개념',
        weeks: ['4-3']
    },
    {
        term: 'LRS·ZRS·GRS·GZRS',
        definition: '스토리지 중복 옵션입니다. LRS는 데이터 센터 1곳, ZRS는 가용성 영역 3곳, GRS는 보조 지역까지, GZRS는 영역 3곳+보조 지역으로 복제합니다.',
        category: '스토리지',
        weeks: ['9-1']
    },
    {
        term: 'MFA (다단계 인증)',
        definition: '암호 외에 휴대폰 앱·SMS·생체 정보 같은 두 번째 요소로 본인을 확인하는 인증 방법입니다.',
        category: 'ID·보안',
        weeks: ['5-1', '9-3']
    },
    {
        term: 'Microsoft Defender for Cloud',
        definition: 'Azure·온프레미스·다중 클라우드 리소스의 보안 상태를 평가하고 위협을 탐지하는 보안 태세 관리 서비스입니다.',
        category: 'ID·보안',
        weeks: ['9-3']
    },
    {
        term: 'Microsoft Entra ID',
        definition: 'Azure의 클라우드 기반 ID 및 액세스 관리 서비스입니다(이전 이름 Azure Active Directory). 인증, SSO, 앱·디바이스 관리를 제공합니다.',
        category: 'ID·보안',
        weeks: ['5-1', '9-3']
    },
    {
        term: 'Microsoft Purview',
        definition: '온프레미스·다중 클라우드·SaaS 데이터를 검색·분류·계보 추적하는 데이터 거버넌스와 규정 준수 솔루션입니다.',
        category: '거버넌스',
        weeks: ['11-2']
    },
    {
        term: 'NAT',
        definition: '사설 IP를 공인 IP로 바꿔 여러 장치가 하나의 공인 IP로 인터넷에 나가게 하는 주소 변환 기술입니다. 포트까지 바꾸는 방식을 PAT라고 합니다.',
        category: '네트워크 기초',
        weeks: ['2-3']
    },
    {
        term: 'OSI 7계층',
        definition: '네트워크 통신을 물리·데이터 링크·네트워크·전송·세션·표현·응용의 7단계로 나눈 국제 표준 모델입니다.',
        category: '네트워크 기초',
        weeks: ['2-1', '2-2']
    },
    {
        term: 'RBAC (역할 기반 액세스 제어)',
        definition: '사용자·그룹에 역할을 할당해 필요한 만큼의 권한만 주는 Azure의 권한 관리 방식입니다. 관리 그룹·구독·리소스 그룹·리소스 범위에 적용합니다.',
        category: 'ID·보안',
        weeks: ['9-3']
    },
    {
        term: 'Service Trust Portal',
        definition: 'Microsoft의 보안·개인정보·규정 준수 관련 감사 보고서와 문서를 제공하는 포털입니다.',
        category: '거버넌스',
        weeks: ['11-2']
    },
    {
        term: 'SLA (서비스 수준 계약)',
        definition: '공급자가 약속하는 가용성(예: 99.9%)과 이를 지키지 못했을 때의 보상 조건입니다.',
        category: '클라우드 개념',
        weeks: ['4-2']
    },
    {
        term: 'TCO 계산기',
        definition: '온프레미스 인프라를 Azure로 옮겼을 때의 총 소유 비용을 비교해 절감 효과를 보여 주는 도구입니다.',
        category: '비용 관리',
        weeks: ['10-3']
    },
    {
        term: 'VM 확장 집합 (VM Scale Sets)',
        definition: '동일한 VM 집합을 만들고 부하에 따라 자동으로 스케일 아웃·스케일 인하는 서비스입니다.',
        category: '컴퓨팅',
        weeks: ['7-1']
    },
    {
        term: 'VPN Gateway',
        definition: '공용 인터넷을 통해 Azure 가상 네트워크와 온프레미스 사이에 암호화된 트래픽을 보내는 게이트웨이입니다.',
        category: '네트워킹',
        weeks: ['7-2']
    },
    {
        term: '가격 계산기 (Pricing Calculator)',
        definition: '배포하려는 Azure 서비스의 예상 월 비용을 계산하는 도구입니다.',
        category: '비용 관리',
        weeks: ['10-2']
    },
    {
        term: '가상 네트워크 (VNet)',
        definition: 'Azure 리소스가 서로, 인터넷, 온프레미스와 통신하도록 하는 사설 네트워크입니다. 서브넷 분할, 피어링, 공용·프라이빗 엔드포인트를 지원합니다.',
        category: '네트워킹',
        weeks: ['7-2']
    },
    {
        term: '가용성 영역 (Availability Zone)',
        definition: '한 지역 안에서 전원·냉각·네트워크가 독립된, 물리적으로 분리된 데이터 센터 그룹입니다. 데이터 센터 장애로부터 보호합니다.',
        category: 'Azure 아키텍처',
        weeks: ['6-1']
    },
    {
        term: '가용성 집합 (Availability Set)',
        definition: 'VM을 업데이트 도메인과 장애 도메인에 나누어 배치해 계획된 유지 관리나 하드웨어 장애 시에도 일부 VM이 계속 동작하게 합니다.',
        category: '컴퓨팅',
        weeks: ['7-1']
    },
    {
        term: '공동 책임 모델',
        definition: '보안과 운영 책임을 클라우드 공급자와 고객이 나누는 모델입니다. 데이터·계정·디바이스는 어떤 서비스 유형에서도 고객 책임입니다.',
        category: '클라우드 개념',
        weeks: ['4-3']
    },
    {
        term: '관리 그룹 (Management Group)',
        definition: '여러 구독을 묶어 정책과 액세스 제어를 한 번에 적용하는 상위 계층입니다. 구독은 관리 그룹에 적용된 조건을 상속합니다.',
        category: 'Azure 아키텍처',
        weeks: ['6-3']
    },
    {
        term: '구독 (Subscription)',
        definition: 'Azure 서비스를 사용하는 청구 단위이자 액세스 제어 경계입니다. 구독별로 청구서가 만들어지며 리소스 그룹은 구독 안에 만듭니다.',
        category: 'Azure 아키텍처',
        weeks: ['6-3']
    },
    {
        term: '네트워크 보안 그룹 (NSG)',
        definition: '우선순위가 있는 규칙으로 서브넷·네트워크 인터페이스의 인바운드·아웃바운드 트래픽을 허용하거나 거부합니다.',
        category: '네트워킹',
        weeks: ['7-3']
    },
    {
        term: '리소스 그룹 (Resource Group)',
        definition: '관련 리소스를 하나의 단위로 관리하는 논리 컨테이너입니다. 리소스는 한 리소스 그룹에만 속하며, 리소스 그룹을 삭제하면 안의 리소스도 함께 삭제됩니다.',
        category: 'Azure 아키텍처',
        weeks: ['6-3', '7-1']
    },
    {
        term: '리소스 잠금 (Resource Lock)',
        definition: '실수로 삭제하거나 수정하지 않도록 구독·리소스 그룹·리소스에 거는 잠금입니다. 삭제(CanNotDelete)와 읽기 전용(ReadOnly)이 있습니다.',
        category: '거버넌스',
        weeks: ['11-1']
    },
    {
        term: '소버린 지역 (Sovereign Region)',
        definition: 'Azure Government, Azure China처럼 법규·규정 준수를 위해 일반 Azure와 분리해 운영하는 Azure 인스턴스입니다.',
        category: 'Azure 아키텍처',
        weeks: ['6-2']
    },
    {
        term: '스토리지 계정 (Storage Account)',
        definition: 'Blob·Files·Queue·Table 데이터를 담는 컨테이너입니다. 이름은 전역에서 고유해야 하며 인터넷 엔드포인트를 가집니다.',
        category: '스토리지',
        weeks: ['9-1', '9-2']
    },
    {
        term: '심층 방어 (Defense in Depth)',
        definition: '물리 보안부터 데이터까지 여러 계층에 보안 장치를 겹쳐 한 계층이 뚫려도 피해를 줄이는 전략입니다.',
        category: 'ID·보안',
        weeks: ['9-3']
    },
    {
        term: '액세스 계층 (Hot·Cool·Cold·Archive)',
        definition: '데이터 접근 빈도에 따라 저장 비용과 접근 비용을 조절하는 Blob 계층입니다. 보관(Archive)은 가장 싸지만 다시 꺼내는 데 시간이 걸립니다.',
        category: '스토리지',
        weeks: ['9-2']
    },
    {
        term: '제로 트러스트 (Zero Trust)',
        definition: '"절대 신뢰하지 말고 항상 확인하라"는 보안 모델입니다. 명시적 확인, 최소 권한, 침해 가정을 원칙으로 합니다.',
        category: 'ID·보안',
        weeks: ['9-3']
    },
    {
        term: '조건부 액세스 (Conditional Access)',
        definition: '사용자·위치·디바이스·앱·위험 신호를 종합해 액세스를 허용·차단하거나 MFA를 요구하는 Entra ID 정책입니다.',
        category: 'ID·보안',
        weeks: ['9-3']
    },
    {
        term: '지역 (Region)',
        definition: '서로 가까운 하나 이상의 데이터 센터로 구성된 지리적 영역입니다. 리소스를 만들 때 지역을 선택합니다.',
        category: 'Azure 아키텍처',
        weeks: ['6-1']
    },
    {
        term: '지역 쌍 (Region Pair)',
        definition: '같은 지리 안에서 서로 짝을 이룬 두 지역입니다. 일부 서비스의 자동 복제, 순차 업데이트, 장애 시 우선 복구에 사용됩니다.',
        category: 'Azure 아키텍처',
        weeks: ['6-1']
    },
    {
        term: '태그 (Tag)',
        definition: '리소스에 붙이는 이름-값 메타데이터입니다. 비용 집계, 소유자·환경 구분, 자동화에 활용합니다.',
        category: '비용 관리',
        weeks: ['11-1']
    },
    {
        term: '테넌트 (Tenant)',
        definition: '조직 하나를 나타내는 Microsoft Entra ID의 전용 인스턴스입니다. 사용자·그룹·앱 같은 ID 정보를 관리하며 기본 도메인으로 *.onmicrosoft.com을 받습니다.',
        category: 'ID·보안',
        weeks: ['6-3']
    },
]
