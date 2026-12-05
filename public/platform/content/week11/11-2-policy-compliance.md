---
title: 'Azure Policy와 규정 준수 도구'
week: 11
session: 2
awsServices:
  - Azure Policy
  - Service Trust Portal
  - Microsoft Purview
learningObjectives:
  - Azure Policy로 표준을 적용하고 규정 준수를 평가하는 방식을 설명할 수 있습니다.
  - Service Trust Portal과 Microsoft Purview의 목적을 구분할 수 있습니다.
  - Portal·Cloud Shell·CLI·PowerShell의 특징과 활용 사례를 비교할 수 있습니다.
---

> [!TIP]
> **거버넌스**는 "모두가 정해진 규칙대로 클라우드를 쓰게 하는 것"입니다. Azure Policy는 규칙을 강제하고, Service Trust Portal은 Microsoft의 규정 준수 증빙을 보여 주며, Purview는 조직 데이터를 관리합니다. 세 가지의 **대상**이 다르다는 점에 주목하세요.

## 1. Azure Policy

조직의 표준을 **대규모로 적용**하고 **규정 준수를 평가**하는 서비스입니다. 규제 준수, 보안, 비용, 관리 측면에서 리소스를 통제하고 일관성을 유지합니다.

- 정책을 따르지 않는 리소스를 **평가하고 식별**합니다.
- 스토리지, 네트워킹, 컴퓨팅, 보안 센터, 모니터링 등 범주별 **기본 제공 정책**과 **이니셔티브**(정책 묶음)를 제공합니다.
- 규칙을 어기는 리소스 생성을 **거부(Deny)** 하거나, 태그를 **자동 추가·수정**하거나, **감사(Audit)** 만 할 수 있습니다.
- 관리 그룹·구독·리소스 그룹에 할당하면 하위로 상속됩니다.

| 정책 예 | 효과 |
|---|---|
| 허용된 위치 | 지정한 지역(예: 한국 중부) 외에는 리소스 생성 거부 |
| 허용된 가상 머신 크기 SKU | 비싼 VM 크기 생성 차단 |
| 리소스 그룹에서 태그 상속 | 리소스에 태그 자동 추가 |
| 스토리지 계정은 HTTPS만 허용 | 보안 설정 강제 |

> [!CONCEPT] Policy vs RBAC vs 잠금
>
> - **RBAC**: 사용자가 **무엇을 할 수 있는가**(누가)
> - **Azure Policy**: 리소스가 **어떤 상태여야 하는가**(무엇을, 어떻게)
> - **리소스 잠금**: 리소스를 **바꾸거나 지울 수 있는가**(실수 방지)

## 2. Service Trust Portal

Microsoft의 **보안·개인정보·규정 준수** 관련 정보를 제공하는 포털입니다.

1. **감사 보고서와 인증서**: ISO, SOC 등 독립 감사 보고서
2. **규정 준수 관리자(Compliance Manager)** 관련 자료
3. **개인정보 보호와 데이터 관리** 문서
4. **산업 규제별 솔루션** 자료

## 3. Microsoft Purview

**데이터에 대한 단일 통합 보기**를 제공하는 **데이터 거버넌스·위험·규정 준수** 솔루션 제품군입니다.

- 온프레미스, 다중 클라우드, SaaS 데이터를 함께 관리합니다.
- **자동화된 데이터 검색**: 데이터가 어디에 있는지 찾습니다.
- **중요한 데이터 분류**: 개인정보·카드 번호 같은 민감 데이터를 분류합니다.
- **엔드투엔드 데이터 계보**: 데이터가 어디서 와서 어떻게 바뀌었는지 추적합니다.

| 도구 | 대상 | 질문 |
|---|---|---|
| Azure Policy | Azure **리소스** | 리소스가 회사 규칙을 지키는가? |
| Service Trust Portal | **Microsoft**의 규정 준수 | Microsoft 클라우드는 어떤 인증을 받았는가? |
| Microsoft Purview | 조직의 **데이터** | 민감한 데이터가 어디에 있고 어떻게 흐르는가? |

## 4. 관리 및 배포 도구

### 4.1 목표 영역

- Azure Portal, Azure Cloud Shell(Azure CLI·Azure PowerShell 포함)
- Azure Arc의 목적, ARM과 ARM 템플릿(11-3)

### 4.2 Azure와 상호 작용하는 도구

| 도구 | 특징 | 활용 사례 |
|---|---|---|
| **Azure Portal** | 웹 GUI, 시각적 확인 | 처음 리소스를 만들어 볼 때, 설정·모니터링 화면 확인 |
| **Azure Cloud Shell** | 브라우저 셸, 설치 불필요, Bash·PowerShell | 어디서나 빠르게 명령 실행 |
| **Azure CLI** | `az` 명령, 크로스 플랫폼 | Bash 스크립트로 반복 작업 자동화 |
| **Azure PowerShell** | cmdlet(`New-AzVM` 등) | Windows 관리자에게 익숙한 PowerShell로 자동화 |

## 5. 확인 문제

1. 가상 머신 배포를 특정 지역으로 제한하려면 무엇을 쓰나요?
2. Microsoft 클라우드의 ISO·SOC 감사 보고서를 확인할 수 있는 곳은 어디인가요?
3. 조직의 온프레미스·클라우드 데이터에서 민감 정보를 찾아 분류하는 솔루션은 무엇인가요?

> [!NOTE] 정답 확인
>
> 1. Azure Policy(허용된 위치 정책)
> 2. Service Trust Portal
> 3. Microsoft Purview

## 💡 핵심 포인트 정리

📜
Azure Policy
리소스가 회사 표준을 지키도록 거부·감사·자동 수정합니다

🏅
Service Trust Portal
Microsoft의 감사 보고서와 규정 준수 자료를 제공합니다

🔎
Microsoft Purview
조직 데이터를 검색·분류하고 계보를 추적합니다
