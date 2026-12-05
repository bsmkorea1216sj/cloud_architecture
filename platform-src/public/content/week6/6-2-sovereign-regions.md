---
title: '소버린 지역과 Azure 글로벌 인프라'
week: 6
session: 2
awsServices:
  - Azure Government
  - Azure China
learningObjectives:
  - 소버린 지역이 필요한 이유를 설명할 수 있습니다.
  - Azure Government와 Azure China의 특징을 구분할 수 있습니다.
  - Azure 글로벌 인프라 지도에서 지역과 PoP를 찾아볼 수 있습니다.
---

> [!TIP]
> 대부분의 기업은 일반(글로벌) Azure를 쓰지만, 법률이나 규정 때문에 **물리적·논리적으로 분리된 Azure**가 필요한 경우가 있습니다. 이를 **소버린 지역**이라고 합니다.

## 1. 소버린 지역 (Sovereign Regions)

일반 Azure와 분리해 운영하는 Azure 인스턴스입니다. 규정 준수·법적 요구 때문에 사용합니다.

### 1.1 Azure Government (미국 정부 서비스)

- 미국 연방 기관, 주·지방 정부와 그 솔루션 제공업체의 **보안·규정 준수 요구**를 충족합니다.
- Azure의 **별도 인스턴스**입니다.
- 미국 정부 이외의 배포와 **물리적으로 격리**됩니다.
- **심사를 받은 공인 직원**만 접근할 수 있습니다.

### 1.2 Azure China

- Microsoft는 중국 정부 규정을 준수하는 **중국 최초의 외국 퍼블릭 클라우드 서비스 공급자**입니다.
- Microsoft가 직접 운영하지 않고 **21Vianet**이 운영합니다.
- 다른 Azure와 **물리적으로 분리된** 인스턴스입니다.
- 모든 데이터는 중국 안에 머뭅니다.

| 구분 | Azure Government | Azure China |
|---|---|---|
| 대상 | 미국 정부 기관과 파트너 | 중국 내 서비스 |
| 운영 | Microsoft(공인 직원만 접근) | 21Vianet |
| 분리 | 일반 Azure와 물리적 격리 | 일반 Azure와 물리적 분리 |

## 2. 연습: Azure 글로벌 인프라 살펴보기

1. [Azure 글로벌 인프라](https://datacenters.microsoft.com/globe/explore) 페이지에 접속합니다.
2. 소개 화면이 끝나면 **지구본 탐색(Explore the globe)** 을 선택합니다.
3. 지도 위의 여러 아이콘에 주목합니다.
   - **지리(Geography)**: 데이터 보존 경계(예: 한국, 일본)
   - **지역(Region)**: 실제 서비스를 배포하는 지역
   - **PoP(Point of Presence, 인터넷 접속 지점)**: Microsoft 네트워크에 연결되는 엣지 지점
4. 한국을 찾아 **Korea Central**, **Korea South** 지역과 가장 가까운 PoP를 확인합니다.
5. 관심 있는 다른 나라를 하나 골라 가장 가까운 PoP와 지역을 찾고, 가용성 영역을 지원하는지 확인합니다.

> [!NOTE]
> 페이지 구성은 수시로 바뀝니다. 지구본 화면이 다르면 [Azure 지역 목록](https://azure.microsoft.com/ko-kr/explore/global-infrastructure/geographies/)에서 같은 정보를 확인할 수 있습니다.

## 3. 확인 문제

1. 미국 정부 기관의 규정 준수 요구를 충족하기 위해 일반 Azure와 물리적으로 격리된 인스턴스는 무엇인가요?
2. Azure China는 누가 운영하나요?
3. PoP는 무엇을 의미하나요?

> [!NOTE] 정답 확인
>
> 1. Azure Government
> 2. 21Vianet
> 3. Microsoft 글로벌 네트워크에 사용자 트래픽이 들어오는 인터넷 접속 지점

## 💡 핵심 포인트 정리

🏛️
소버린 지역
법·규정 준수를 위해 일반 Azure와 분리한 인스턴스입니다

🇺🇸
Azure Government
미국 정부 전용, 물리적 격리, 공인 직원만 접근합니다

🌐
글로벌 인프라
지리 → 지역 → 가용성 영역, 그리고 PoP로 전 세계 네트워크가 연결됩니다
