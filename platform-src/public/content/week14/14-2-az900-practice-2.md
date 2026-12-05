---
title: 'AZ-900 문제 풀이 ② 비용·거버넌스·관리 도구'
week: 14
session: 2
awsServices: []
learningObjectives:
  - 비용 관리 도구(가격 계산기, TCO, Cost Management, 예약)를 문제 상황에 맞게 고를 수 있습니다.
  - Policy·잠금·태그·RBAC의 차이를 문제에서 구분할 수 있습니다.
  - 배포·모니터링 도구 문제의 핵심 단서를 찾을 수 있습니다.
---

> [!TIP]
> 문제지 **33~63번**은 학습 경로 3(비용·거버넌스·관리 도구·모니터링)과 클라우드 개념·아키텍처 복습 문제입니다. 이 영역은 **도구 이름이 비슷해** 실수가 많습니다. 아래 기준표에서 "질문의 핵심 동사"를 먼저 찾으세요.

## 1. 비용 관리 (33~37)

| 키워드 | 판단 기준 | 복습 |
|---|---|---|
| Azure 비용에 영향을 주는 요소 | 리소스 위치(지역), 리소스 사용량, 리소스 유형, 네트워크 송신 트래픽 | [10-1](/week/10/session/1) |
| 온프레미스 운영 비용과 Azure 비용 **비교** | TCO 계산기 | [10-3](/week/10/session/3) |
| Cost Management + Billing으로 할 수 있는 일 | 예산 작성·관리, 기록 보고서와 향후 사용량 예측 | [11-1](/week/11/session/1) |
| 정해진 시간에만 쓰는 VM, 디스크는 유지하며 비용 최소화 | 사용하지 않을 때 할당 취소(중지) | [10-1](/week/10/session/1) |
| 1년 내내 일정한 사용량, 기능 줄이지 않고 비용 최소화 | Azure 예약(Reservations) | [10-1](/week/10/session/1) |

## 2. 거버넌스 (38~39, 63)

| 키워드 | 판단 기준 | 복습 |
|---|---|---|
| 신규·기존 리소스가 **회사 표준을 준수** | Azure Policy | [11-2](/week/11/session/2) |
| 리소스 위치를 바꾸지 않고 비용을 조직 내 그룹별로 나눔 | 리소스 태그 | [11-1](/week/11/session/1) |
| 실수로 삭제·변경 방지 | 리소스 잠금 | [11-1](/week/11/session/1) |
| 사용자에게 할 수 있는 작업 권한 부여 | RBAC | [9-3](/week/9/session/3) |

> [!CONCEPT] 네 가지를 한 문장으로
>
> **Policy**는 리소스의 규칙, **잠금**은 실수 방지, **태그**는 분류·비용 집계, **RBAC**는 사람의 권한입니다.

## 3. 관리·배포 도구 (40~44)

| 키워드 | 판단 기준 | 복습 |
|---|---|---|
| Azure Portal로 할 수 있는 일 | 새 리소스 만들기, 설정 변경(예: 가용성 영역이 아닌 일반 설정), 리소스 확인 | [5-2](/week/5/session/2) |
| 도구·API 요청을 받아 리소스를 만들고 업데이트·삭제하는 관리 계층 | Azure Resource Manager | [11-3](/week/11/session/3) |
| Cloud Shell에서 쓸 수 있는 도구 | Azure CLI, Azure PowerShell | [5-3](/week/5/session/3) |
| Cloud Shell 접근 수단 | 웹 브라우저 | [5-2](/week/5/session/2) |
| 의존성에 따라 병렬·멱등 배포, 유효성 검사 포함 | ARM 템플릿 | [11-3](/week/11/session/3) |

## 4. 모니터링과 데이터 거버넌스 (45~49)

| 키워드 | 판단 기준 | 복습 |
|---|---|---|
| 비용 절감 **권장 사항** | Azure Advisor | [11-3](/week/11/session/3) |
| 서비스 사용 중지·호환성 변경 같은 상태 공지를 검토 | Azure Service Health(상태 권고) | [11-3](/week/11/session/3) |
| 웹앱 성능 **이상 자동 검색** | Application Insights | [11-3](/week/11/session/3) |
| 중요한 서비스의 **계획된 유지 관리** 정보 | Azure Service Health | [11-3](/week/11/session/3) |
| 데이터 원본·데이터 세트 액세스와 데이터 거버넌스 | Microsoft Purview | [11-2](/week/11/session/2) |

## 5. 개념·아키텍처 복습 (50~62)

| 키워드 | 판단 기준 | 복습 |
|---|---|---|
| 모든 클라우드 공급자의 기본 서비스 | 컴퓨팅, 스토리지(그리고 네트워킹) | [4-1](/week/4/session/1) |
| 비즈니스 요구에 맞게 리소스를 늘리고 줄이는 능력 | 확장성 / 자동이면 탄력성 | [4-2](/week/4/session/2) |
| PaaS에서 공급자 책임 | OS, 물리 호스트·네트워크·데이터 센터 | [4-3](/week/4/session/3) |
| 월간·연간 구독 라이선스 | SaaS | [4-3](/week/4/session/3) |
| Microsoft 365(Office 365) | SaaS | [4-3](/week/4/session/3) |
| 동일한 VM 집합 배포·관리 | VM Scale Sets | [7-1](/week/7/session/1) |
| 두 VNet의 리소스끼리 통신 | VNet 피어링 | [7-2](/week/7/session/2) |
| 저장 비용 최고, 읽기·쓰기 접근 비용 최저 | 핫(Hot) 계층 | [9-2](/week/9/session/2) |
| 한 번 로그인으로 여러 앱 사용 | SSO | [9-3](/week/9/session/3) |
| Microsoft Entra가 제공하는 서비스 | 인증(SSO·MFA), 앱·디바이스 관리 등 | [9-3](/week/9/session/3) |

## 💡 핵심 포인트 정리

💵
비용 도구 고르기
배포 전 예측=가격 계산기, 온프레미스 비교=TCO, 실제 비용·예산=Cost Management, 장기 할인=예약

🧭
거버넌스 네 가지
Policy(리소스 규칙) · 잠금(실수 방지) · 태그(분류) · RBAC(사람의 권한)

📡
모니터링 세 가지
Advisor(권장) · Service Health(상태·유지 관리) · Monitor/Application Insights(메트릭·이상 탐지)
