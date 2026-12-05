---
title: 'ID·보안과 관리·거버넌스 모듈'
week: 13
session: 3
awsServices:
  - Microsoft Learn
learningObjectives:
  - ID·액세스·보안 모듈의 핵심 개념을 복습할 수 있습니다.
  - 학습 경로 III 모듈(비용, 거버넌스, 배포·관리 도구, 모니터링)을 정리할 수 있습니다.
  - 연습형 단원(가격 계산기, 리소스 잠금)을 다시 확인할 수 있습니다.
---

> [!TIP]
> 학습 경로 II의 마지막 모듈(ID·보안)과 학습 경로 III 전체를 정리합니다. 이 영역은 **"이 요구 사항에는 어떤 도구?"** 형태의 문제가 많으므로, 도구별 한 줄 정의를 확실히 해 둡니다.

## 학습 경로 II 모듈 4. Azure ID, 액세스 및 보안 설명

| 단원 | 가이드북 복습 |
|---|---|
| ① 소개 | – |
| ② Azure 디렉터리 서비스 설명 | [9-3](/week/9/session/3) |
| ③ Azure 인증 방법 설명 | [9-3](/week/9/session/3) |
| ④ Azure 외부 ID 설명 | [9-3](/week/9/session/3) |
| ⑤ Azure 조건부 액세스 설명 | [9-3](/week/9/session/3) |
| ⑥ Azure 역할 기반 액세스 제어 설명 | [9-3](/week/9/session/3) |
| ⑦ 제로 트러스트 모델 설명 | [9-3](/week/9/session/3) |
| ⑧ 심층 방어 설명 | [9-3](/week/9/session/3) |
| ⑨ 클라우드용 Microsoft Defender 설명 | [9-3](/week/9/session/3) |
| ⑩ 지식 점검 | – |

## 학습 경로 III: Azure 관리 및 거버넌스 설명

### 모듈 1. Azure의 비용 관리 설명

| 단원 | 가이드북 복습 |
|---|---|
| ① 소개 | – |
| ② Azure의 비용에 영향을 주는 요인 설명 | [10-1](/week/10/session/1) |
| ③ 가격 계산기와 TCO 계산기 비교 | [10-2](/week/10/session/2), [10-3](/week/10/session/3) |
| ④ 연습 - 가격 계산기로 워크로드 비용 예상 | [10-2](/week/10/session/2) |
| ⑤ 연습 - TCO 계산기로 비용 비교 | [10-3](/week/10/session/3) |
| ⑥ Azure Cost Management 도구 설명 | [11-1](/week/11/session/1) |
| ⑦ 태그 용도 설명 | [11-1](/week/11/session/1) |
| ⑧ 지식 점검 | – |

### 모듈 2. Azure의 거버넌스 및 규정 준수 기능과 도구 설명

| 단원 | 가이드북 복습 |
|---|---|
| ① 소개 | – |
| ② Microsoft Purview 설명 | [11-2](/week/11/session/2) |
| ③ Azure Policy 설명 | [11-2](/week/11/session/2) |
| ④ 리소스 잠금의 목적 설명 | [11-1](/week/11/session/1) |
| ⑤ 연습 - 리소스 잠금 구성 | [11-1](/week/11/session/1) |
| ⑥ Service Trust Portal의 목적 설명 | [11-2](/week/11/session/2) |
| ⑦ 지식 점검 | – |

### 모듈 3. Azure 리소스 관리 및 배포용 기능과 도구 설명

| 단원 | 가이드북 복습 |
|---|---|
| ① 소개 | – |
| ② Azure와 상호 작용하는 도구 설명 | [5-2](/week/5/session/2), [11-2](/week/11/session/2) |
| ③ Azure Arc의 목적 설명 | [11-3](/week/11/session/3) |
| ④ ARM과 ARM 템플릿 설명 | [11-3](/week/11/session/3) |
| ⑤ 지식 점검 | – |

### 모듈 4. Azure의 모니터링 도구 설명

| 단원 | 가이드북 복습 |
|---|---|
| ① 소개 | – |
| ② Azure Advisor의 목적 설명 | [11-3](/week/11/session/3) |
| ③ Azure Service Health 설명 | [11-3](/week/11/session/3) |
| ④ Azure Monitor 설명 | [11-3](/week/11/session/3) |
| ⑤ 지식 점검 | – |

## 도구 한 줄 정의

| 도구 | 한 줄 정의 |
|---|---|
| 가격 계산기 | 배포할 서비스의 예상 월 비용 |
| TCO 계산기 | 온프레미스 대비 Azure 총 소유 비용 비교 |
| Cost Management | 실제 비용 분석, 예산·알림 |
| 태그 | 이름-값 메타데이터로 비용·리소스 분류 |
| Azure Policy | 리소스가 규칙을 지키도록 강제·감사 |
| 리소스 잠금 | 실수로 삭제·수정 방지 |
| Purview | 조직 데이터 검색·분류·계보 |
| Service Trust Portal | Microsoft의 규정 준수 보고서 |
| Azure Arc | Azure 밖 리소스를 Azure에서 관리 |
| ARM 템플릿 | JSON으로 인프라를 선언적·반복 배포 |
| Azure Advisor | 안정성·보안·성능·비용·운영 권장 사항 |
| Service Health | Azure·서비스·내 리소스 상태 알림 |
| Azure Monitor | 메트릭·로그 수집·분석, 경고 |

## 💡 핵심 포인트 정리

🔐
ID·보안
Entra ID · 인증 방법 · 외부 ID · 조건부 액세스 · RBAC · 제로 트러스트 · 심층 방어 · Defender

💰
비용과 거버넌스
계산기 · Cost Management · 태그 · Purview · Policy · 잠금 · Service Trust Portal

🛠️
배포와 모니터링
Portal·CLI·PowerShell · Arc · ARM 템플릿 · Advisor · Service Health · Monitor
