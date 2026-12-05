---
title: 'ARM·IaC와 모니터링 도구'
week: 11
session: 3
awsServices:
  - Azure Resource Manager
  - Azure Arc
  - Bicep
  - Azure Advisor
  - Azure Monitor
learningObjectives:
  - ARM과 Azure Arc의 역할을 설명할 수 있습니다.
  - IaC와 ARM 템플릿·Bicep의 장점을 설명할 수 있습니다.
  - Advisor, Service Health, Azure Monitor(Application Insights, Log Analytics)의 차이를 구분할 수 있습니다.
---

> [!TIP]
> 포털·CLI·PowerShell 어느 도구를 쓰든 요청은 모두 **Azure Resource Manager(ARM)** 를 거칩니다. 이 차시에서 배포를 코드로 다루는 **IaC**와, 배포한 리소스를 지켜보는 **모니터링 도구 세 가지**를 정리하며 학습 경로 3을 마무리합니다.

## 1. Azure Resource Manager (ARM)

Azure 구독에서 리소스를 **만들고, 업데이트하고, 삭제하는 관리 계층**입니다.

- Portal, PowerShell, CLI, REST API, SDK의 요청이 모두 ARM으로 들어가 **인증·권한 부여**를 거친 뒤 각 서비스로 전달됩니다.
- 그래서 어느 도구를 써도 **결과와 권한이 일관**됩니다.
- 리소스 그룹, 태그, RBAC, 잠금, 템플릿 배포가 모두 ARM 기능입니다.

## 2. Azure Arc

- Azure 밖(온프레미스, 다른 클라우드, 엣지)의 **서버, Kubernetes 클러스터, 데이터 서비스**를 Azure Resource Manager에 투영해 **Azure에서 함께 관리**합니다.
- 하이브리드·다중 클라우드 환경에서 Azure Policy, 모니터링, RBAC를 똑같이 적용할 수 있습니다.

## 3. IaC (Infrastructure as Code)

인프라를 **코드로 정의**하고 배포합니다.

- 클라우드 전체에서 **배포의 일관성**을 보장합니다.
- 대규모 **구성 관리**가 쉬워집니다.
- 표준 구성대로 **추가 환경(개발·테스트·운영)을 빠르게** 프로비전합니다.

### 3.1 ARM 템플릿

프로그래밍 명령을 쓰지 않고 Azure 인프라를 만들고 배포하는 **JSON 파일**입니다.

| 장점 | 설명 |
|---|---|
| 선언적 구문 | "어떻게 만들지"가 아니라 "무엇을 만들지"를 적음 |
| 반복 가능한 결과 | 같은 템플릿은 몇 번 배포해도 같은 결과(멱등성) |
| 오케스트레이션 | 리소스 간 의존성을 계산해 올바른 순서·병렬로 배포 |
| 모듈형 파일 | 작은 템플릿을 나눠 재사용 |
| 유효성 검사 | 배포 전에 템플릿을 검증 |
| 코드 내보내기 | 기존 리소스 그룹을 템플릿으로 내보내기 |

```json
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "resources": [
    {
      "type": "Microsoft.Storage/storageAccounts",
      "apiVersion": "2023-01-01",
      "name": "stcpdemo1234",
      "location": "koreacentral",
      "sku": { "name": "Standard_LRS" },
      "kind": "StorageV2"
    }
  ]
}
```

### 3.2 Bicep

ARM 템플릿과 같은 일을 **더 간결한 문법**으로 하는 Azure 전용 IaC 언어입니다. 배포할 때 ARM JSON으로 변환됩니다.

```bicep
resource st 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  name: 'stcpdemo1234'
  location: 'koreacentral'
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
}
```

## 4. 모니터링 도구

### 4.1 Azure Advisor

배포된 리소스를 분석해 **모범 사례 기반 권장 사항**을 줍니다.

| 범주 | 예 |
|---|---|
| 안정성 | 가용성 영역에 분산하세요 |
| 보안 | MFA를 켜세요 |
| 성능 | 디스크 종류를 바꾸세요 |
| 비용 | 사용률이 낮은 VM을 줄이거나 끄세요 |
| 운영 우수성 | 서비스 상태 경고를 설정하세요 |

### 4.2 Azure Service Health

Azure 상태와 내 리소스에 영향을 주는 문제를 계속 알려 주는 서비스 모음입니다.

| 구성 | 범위 |
|---|---|
| **Azure 상태(Azure Status)** | 전 세계 모든 Azure 서비스의 **전역 상태**(공개 페이지) |
| **서비스 상태(Service Health)** | **내가 쓰는 서비스·지역**의 장애, 계획된 유지 관리, 상태 권고 |
| **리소스 상태(Resource Health)** | **내 개별 리소스**(예: 특정 VM)의 상태 |

### 4.3 Azure Monitor

클라우드와 온프레미스의 **원격 분석 데이터(메트릭·로그)를 수집·분석**해 애플리케이션과 서비스의 가용성과 성능을 높입니다.

- **Application Insights**: 웹 애플리케이션 성능 모니터링, **성능 이상 자동 검색**
- **Log Analytics**: 로그를 쿼리(KQL)해 분석
- **경고(스마트 알림)**: 메트릭·로그 조건이 맞으면 알림·자동 작업
- **자동화 작업**: 경고에 따라 자동 크기 조정, 스크립트 실행
- **사용자 지정 대시보드**: 메트릭을 시각화

## 5. 학습 경로 03 검토

- **비용 관리**: 비용 요인, 가격 계산기·TCO 계산기, Cost Management, 태그
- **거버넌스 및 규정 준수**: 리소스 잠금, Azure Policy, Service Trust Portal, Purview
- **리소스 배포 도구**: Portal, Cloud Shell, CLI, PowerShell, Arc, ARM 템플릿·Bicep
- **모니터링 도구**: Advisor, Service Health, Azure Monitor

> [!IMPORTANT] 12주차 준비
>
> 12-3 Azure OpenAI 실습 전에 본인 구독에서 Azure OpenAI 모델을 배포할 수 있는지 확인합니다. 학생 구독에서 모델 배포가 막혀 있거나 할당량이 0이면 12-3 가이드의 안내에 따라 교수자에게 알립니다.

## 6. 확인 문제

1. 포털·CLI·PowerShell의 요청을 받아 리소스를 만들고 업데이트하는 관리 계층은 무엇인가요?
2. 웹앱의 성능 이상을 자동으로 검색하려면 무엇을 쓰나요?
3. 내 VM 한 대가 현재 정상인지 확인하는 Service Health 구성 요소는 무엇인가요?

> [!NOTE] 정답 확인
>
> 1. Azure Resource Manager(ARM)
> 2. Application Insights(Azure Monitor)
> 3. 리소스 상태(Resource Health)

## 💡 핵심 포인트 정리

🏛️
ARM과 Arc
모든 관리 요청은 ARM을 거치고, Arc로 Azure 밖 리소스도 같은 방식으로 관리합니다

📄
IaC
ARM 템플릿(JSON)과 Bicep으로 같은 환경을 반복해서 일관되게 배포합니다

📡
Advisor · Service Health · Monitor
권장 사항, 서비스·리소스 상태, 메트릭·로그 분석을 각각 담당합니다
