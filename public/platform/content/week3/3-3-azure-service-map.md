---
title: '클라우드·데이터·AI와 Azure 서비스 범주'
week: 3
session: 3
awsServices:
  - Azure Heat Map
learningObjectives:
  - 클라우드·데이터·인공지능의 관계를 설명할 수 있습니다.
  - Azure 서비스 범주별 대표 서비스를 말할 수 있습니다.
  - Azure Heat Map으로 서비스 구성을 탐색할 수 있습니다.
---

> [!TIP]
> Azure에는 200개가 넘는 서비스가 있습니다. 전부 외울 필요는 없고, **범주(카테고리)** 와 범주별 대표 서비스 1~3개를 알면 충분합니다. 이 지도가 4주차부터 배울 AZ-900 내용의 목차가 됩니다.

## 1. 클라우드 vs 데이터 vs 인공지능

- **클라우드**는 데이터를 저장하고 처리할 **기반(인프라·플랫폼)** 을 제공합니다.
- **데이터**는 클라우드에 쌓이고 분석되어 가치를 만듭니다.
- **인공지능**은 데이터로 학습해 예측·분류·생성을 합니다. 대규모 학습에는 클라우드의 컴퓨팅 자원이 필요합니다.
- 세 요소는 **클라우드(기반) → 데이터(재료) → AI(활용)** 로 이어져 서로를 키웁니다.

## 2. Azure Heat Map으로 서비스 살펴보기

1. [Azure Heat Map](https://azurecharts.com/heatmap)에 접속합니다.
2. 범주별로 묶인 서비스 블록을 훑어보고, 관심 있는 서비스를 클릭해 설명을 확인합니다.

> [!NOTE]
> Azure Charts는 Microsoft 직원이 운영하는 비공식 시각화 사이트입니다. 공식 서비스 목록은 [Azure 제품 페이지](https://azure.microsoft.com/ko-kr/products/)와 Azure Portal의 [[모든 서비스]]에서 확인합니다.

## 3. 주요 서비스 범주

| 범주 | 하는 일 | 대표 서비스 | 활용 예 |
|---|---|---|---|
| **AI + Machine Learning** | 예측·자연어·이미지 인식 등 AI 기능 | Azure Machine Learning, Azure AI services, Azure OpenAI, Bot Service | 챗봇, 수요 예측 |
| **Analytics** | 대규모 데이터 수집·분석·시각화 | Azure Synapse Analytics, Azure Data Explorer, Power BI | 매출 트렌드 분석, 로그 분석 |
| **Compute** | 애플리케이션 실행 | Virtual Machines, Azure Functions, AKS | 웹 서버, 서버리스 API |
| **Databases** | 관계형·비관계형 관리형 DB | Azure SQL Database, Cosmos DB, Azure Database for PostgreSQL/MySQL | 쇼핑몰 주문 DB, 글로벌 앱 데이터 |
| **Development** | 코드 관리·CI/CD·개발 도구 | Azure DevOps, GitHub Actions, App Service | 자동 빌드·배포 |
| **Identity + Security** | 인증·접근 제어·보안 관리 | Microsoft Entra ID, Microsoft Defender for Cloud, Key Vault | 회사 계정 로그인(SSO), 비밀 키 보관 |
| **IoT + MR** | IoT 장치 연결, 혼합 현실 | Azure IoT Hub, IoT Central | 공장 센서 모니터링 |
| **Integration** | 서비스 간 연결·메시징 | Logic Apps, Service Bus, API Management | 업무 자동화 |
| **Management + Governance** | 비용·정책·모니터링 | Azure Monitor, Azure Policy, Cost Management | 비용 예산 알림 |
| **Media + Comms** | 영상·통신 기능 | Azure Communication Services | 앱 내 영상 통화 |
| **Migration** | 온프레미스 → Azure 이전 | Azure Migrate, Azure Data Box | 데이터 센터 이전 |
| **Networking** | 가상 네트워크·연결·분산 | Virtual Network, Load Balancer, VPN Gateway, Azure DNS | 사내망과 클라우드 연결 |
| **Storage** | 파일·객체·디스크 저장 | Blob Storage, Azure Files, Managed Disks | 이미지·백업 저장 |

## 4. 과목 로드맵과 연결

| 범주 | 이 과목에서 다루는 주차 |
|---|---|
| 클라우드 개념 | 4주차 |
| 관리 도구(Portal, Cloud Shell, CLI) | 5주차 |
| 아키텍처(지역, 구독, 리소스 그룹) | 6주차 |
| Compute·Networking | 7주차 |
| Storage·Identity + Security | 9주차 |
| Management + Governance(비용·정책·모니터링) | 10~11주차 |
| AI + Machine Learning | 12주차 |

## 5. 확인 문제

1. 서버리스로 코드를 실행하는 Azure 서비스는 어느 범주에 속하나요?
2. 회사 계정으로 여러 앱에 한 번에 로그인하게 해 주는 서비스는 무엇인가요?
3. 온프레미스 서버를 Azure로 옮길 때 사용하는 범주와 대표 서비스는 무엇인가요?

> [!NOTE] 정답 확인
>
> 1. Compute(Azure Functions)
> 2. Microsoft Entra ID(Identity + Security)
> 3. Migration, Azure Migrate

## 💡 핵심 포인트 정리

🔗
클라우드 → 데이터 → AI
클라우드가 기반을 주고, 데이터가 쌓이고, AI가 활용합니다

🗺️
범주로 기억하기
Compute·Storage·Networking·Databases·Identity·Management·AI 범주별 대표 서비스를 알아 둡니다

🧭
과목 로드맵
이 서비스 지도가 4~12주차에서 배울 내용의 목차입니다
