---
title: 'AZ-900 문제 풀이 ③ 종합 모의 문제'
week: 14
session: 3
awsServices: []
learningObjectives:
  - 전 영역이 섞인 문제에서 키워드로 서비스를 식별할 수 있습니다.
  - 혼동하기 쉬운 서비스 쌍을 비교해 설명할 수 있습니다.
  - 시험 전 최종 점검표로 약점을 보완할 수 있습니다.
---

> [!TIP]
> 문제지 **64~98번**은 모든 영역이 섞인 종합 문제입니다. 마지막 차시이므로 **혼동하기 쉬운 짝**을 정리하고, 시험 전 최종 점검표로 마무리합니다.

## 1. 문항 64~98 핵심 판단 기준

| 키워드 | 판단 기준 | 복습 |
|---|---|---|
| VM 배포를 특정 위치로 **제한** | Azure Policy | [11-2](/week/11/session/2) |
| 타사 클라우드·온프레미스 서버를 Azure에서 관리 | Azure Arc | [11-3](/week/11/session/3) |
| Linux 관리자가 Bash로 관리 | Azure CLI | [5-2](/week/5/session/2) |
| VM CPU 80% 초과 5분 지속 시 경고 | Azure Monitor 경고 | [11-3](/week/11/session/3) |
| VM 변경·삭제 방지 | 리소스 잠금(읽기 전용) | [11-1](/week/11/session/1) |
| 하드웨어 구매 같은 일회성 선불 비용 | 자본 지출(CapEx) | [4-1](/week/4/session/1) |
| IaaS 예 | Azure 가상 머신 | [4-3](/week/4/session/3) |
| 지역 쌍의 단위 | 지역(Region)이 같은 지리 안의 다른 지역과 쌍 | [6-1](/week/6/session/1) |
| 구독 안에 만들어지는 것 | 리소스 그룹, 리소스 | [6-3](/week/6/session/3) |
| 주 사이트 자연재해 시 비즈니스 연속성 | 지역 쌍(다른 지역에 복제) | [6-1](/week/6/session/1) |
| Mac·Android에서 Windows 앱·데스크톱 사용 | Azure Virtual Desktop | [7-2](/week/7/session/2) |
| Blob Storage 사용 사례 | 브라우저에 이미지·문서 직접 제공, 백업·복원 데이터 저장 | [9-2](/week/9/session/2) |
| 휴대폰으로 추가 인증 | MFA | [9-3](/week/9/session/3) |
| 온프레미스 AD DS → Entra 테넌트 동기화 | Microsoft Entra Connect | [9-3](/week/9/session/3) |
| 특정 위치에서 로그인할 때만 MFA | 조건부 액세스 | [9-3](/week/9/session/3) |
| 태그 사용 시나리오 | 비용을 부서·환경별로 연결, 리소스 분류·관리 | [11-1](/week/11/session/1) |
| 실수로 삭제 방지 | 리소스 잠금(삭제) | [11-1](/week/11/session/1) |
| 쓰기 권한 계정에 MFA 적용 여부 확인 | Microsoft Defender for Cloud 보안 권장 사항(또는 Advisor 보안) | [9-3](/week/9/session/3) |
| 선언적 JSON으로 리소스 정의 | ARM 템플릿 | [11-3](/week/11/session/3) |
| 안정성·보안·성능·비용 개선 권장 | Azure Advisor | [11-3](/week/11/session/3) |
| 새 비용 절감 권장 사항 알림 | Azure Advisor 경고 | [11-3](/week/11/session/3) |
| 지난주 서비스 중단의 RCA 보고서 | Azure Service Health(상태 기록) | [11-3](/week/11/session/3) |
| 특정 지역 중단 알림 | Azure Service Health | [11-3](/week/11/session/3) |
| Android 기기에서 VM 만들기 | Azure 모바일 앱(또는 브라우저의 Portal·Cloud Shell) | [5-2](/week/5/session/2) |
| 심층 방어의 목적 | 여러 계층으로 데이터 무단 접근을 막고 늦춤 | [9-3](/week/9/session/3) |
| 하드웨어에 대해 가장 강력한 제어 | 프라이빗 클라우드(온프레미스) | [4-1](/week/4/session/1) |

## 2. 혼동하기 쉬운 짝

| A | B | 구분 기준 |
|---|---|---|
| 탄력성 | 확장성 | 자동으로 늘고 줄면 탄력성 |
| 수직 확장 | 수평 확장 | 한 대를 키우면 수직, 대수를 늘리면 수평 |
| 가용성 영역 | 지역 쌍 | 데이터 센터 장애 vs 지역 전체 재해 |
| 가용성 집합 | 확장 집합 | 하드웨어 분산(고가용성) vs 자동 대수 조절 |
| VPN Gateway | ExpressRoute | 공용 인터넷 암호화 vs 전용 프라이빗 연결 |
| 가격 계산기 | TCO 계산기 | Azure 비용 예측 vs 온프레미스와 비교 |
| Azure Policy | RBAC | 리소스 규칙 vs 사람의 권한 |
| 삭제 잠금 | 읽기 전용 잠금 | 수정 가능 vs 수정도 불가 |
| Advisor | Service Health | 내 리소스 개선 권장 vs Azure 서비스 상태 |
| 조건부 액세스 | MFA | 조건에 따라 판단하는 정책 vs 인증 방법 |
| Entra ID | Entra Domain Services | 클라우드 ID vs 관리형 도메인(레거시 앱용) |
| LRS·ZRS | GRS·GZRS | 한 지역 안 vs 보조 지역까지 |

## 3. 시험 전 최종 점검표

- [ ] 8가지 클라우드 이점을 예시와 함께 말할 수 있다
- [ ] IaaS·PaaS·SaaS 예시를 3개씩 말하고, 공동 책임 표를 그릴 수 있다
- [ ] 관리 그룹 → 구독 → 리소스 그룹 → 리소스와 상속을 설명할 수 있다
- [ ] 컴퓨팅 서비스 6가지를 사용 사례로 구분할 수 있다
- [ ] 스토리지 중복 4가지와 액세스 계층 4가지를 비교할 수 있다
- [ ] Entra ID·MFA·조건부 액세스·RBAC·제로 트러스트·심층 방어를 구분할 수 있다
- [ ] 비용·거버넌스·모니터링 도구를 질문 키워드로 고를 수 있다
- [ ] 자격증 페이지의 **무료 연습 평가**를 풀고 80점 이상을 받았다

## 💡 핵심 포인트 정리

🔑
키워드 사전
"제한"=Policy, "외부 서버 관리"=Arc, "권장"=Advisor, "중단·유지 관리"=Service Health

⚖️
짝 비교
비슷한 두 서비스는 "무엇을 대상으로, 무엇을 막거나 돕는가"로 구분합니다

🏁
최종 점검
점검표를 채우고 연습 평가로 실전 감각을 확인합니다

## 추가 학습 리소스

- [Azure Fundamentals 연습 평가](https://learn.microsoft.com/ko-kr/credentials/certifications/azure-fundamentals/practice/assessment?assessment-type=practice&assessmentId=23)
- [AZ-900 학습 가이드](https://learn.microsoft.com/ko-kr/credentials/certifications/resources/study-guides/az-900)
