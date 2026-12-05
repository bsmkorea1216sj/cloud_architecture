---
title: '환경 설정'
week: 1
session: 1
awsServices: []
learningObjectives: []
---

> [!TIP]
> 이 과목의 실습은 **Microsoft Azure for Students** 구독에서 진행합니다. 아래 순서대로 계정을 만들고, 실습 도구를 확인하고, 비용을 관리하는 방법을 익혀 두세요.

## 1. 계정 준비

1. 학교 이메일로 **Azure for Students**에 가입합니다. 자세한 절차는 [5-1 Azure 계정 만들기](/week/5/session/1)를 따릅니다.
2. 휴대폰에 **Microsoft Authenticator** 앱을 설치하고 MFA를 설정합니다.
3. [Azure Portal](https://portal.azure.com)에 로그인해 **구독** 메뉴에서 **Azure for Students**가 활성 상태인지 확인합니다.

> [!NOTE] 크레딧
>
> Azure for Students는 신용카드 없이 가입하며, 12개월 동안 쓸 수 있는 크레딧(현재 USD 100)과 무료 서비스를 제공합니다. 남은 크레딧은 [Microsoft Azure 스폰서십](https://www.microsoftazuresponsorships.com/balance)에서 확인합니다.

## 2. 실습 도구

| 도구 | 접속 | 용도 |
|---|---|---|
| Azure Portal | [portal.azure.com](https://portal.azure.com) | 리소스 만들기·확인 |
| Azure Cloud Shell | 포털 상단 >_ 아이콘 또는 [shell.azure.com](https://shell.azure.com) | Azure CLI 실습(5-3, 7-1, 7-3) |
| 가격 계산기 | [azure.microsoft.com/pricing/calculator](https://azure.microsoft.com/ko-kr/pricing/calculator/) | 10-2 |
| TCO 계산기 | [azure.microsoft.com/pricing/tco/calculator](https://azure.microsoft.com/ko-kr/pricing/tco/calculator/) | 10-3 |
| Microsoft Foundry | [ai.azure.com](https://ai.azure.com) | 12주차 AI 실습 |
| Microsoft Learn | [learn.microsoft.com](https://learn.microsoft.com/ko-kr/credentials/certifications/azure-fundamentals/) | AZ-900 학습(13주차) |

> [!IMPORTANT] Microsoft Learn 샌드박스에 대해
>
> 원래 교안의 일부 실습은 Microsoft Learn 모듈 안의 **샌드박스**(임시 무료 구독)를 사용했습니다. 현재 샌드박스는 대부분 모듈에서 제공되지 않으므로, 이 가이드북은 모든 실습을 **본인 구독의 실습용 리소스 그룹**에서 진행하도록 바꿔 두었습니다.

## 3. 실습 규칙

- 실습마다 **새 리소스 그룹**을 만들고 이름을 `rg-cp-week<주차>` 형식으로 붙입니다(예: `rg-cp-week7`).
- 지역은 특별한 안내가 없으면 **Korea Central**을 씁니다. 학생 구독에서 만들 수 없다는 오류가 나면 **East US**로 바꿉니다.
- VM 크기는 가장 작은 **B 시리즈**를 고릅니다.
- 실습 화면을 제출할 때 **구독 ID, 테넌트 ID, 공인 IP, 개인 정보**는 가립니다.
- 암호와 키는 화면 캡처나 채팅에 올리지 않습니다.

## 4. 비용 관리

1. 포털 검색창에 `비용 관리`를 입력해 **Cost Management**를 엽니다.
2. **비용 분석**에서 리소스 그룹별 비용을 확인합니다.
3. (권장) **예산**에서 월 USD 10 예산을 만들고 50%·90% 알림 이메일을 등록합니다.

> [!WARNING]
> 리소스는 켜져 있는 동안 계속 크레딧을 씁니다. **실습이 끝나면 바로 리소스 그룹을 삭제**합니다. 잠시 쉬었다가 이어서 할 VM은 **중지(할당 취소)** 합니다.

## 5. 리소스 삭제 방법

### 5.1 리소스 그룹째 삭제 (권장)

1. 포털 홈에서 **리소스 그룹**을 클릭합니다.
2. 삭제할 리소스 그룹(예: `rg-cp-week7`)을 엽니다.
3. [[리소스 그룹 삭제]]를 클릭하고, 확인 칸에 리소스 그룹 이름을 입력한 뒤 [[삭제]]를 클릭합니다.

Cloud Shell에서는 한 줄로 삭제합니다.

```bash
az group delete --name rg-cp-week7 --yes --no-wait
```

### 5.2 모든 리소스 한꺼번에 삭제

1. 포털 홈에서 **모든 리소스**를 클릭합니다.
2. 삭제할 리소스 이름 옆의 확인란을 선택하고 [[삭제]]를 클릭합니다.
3. 확인 칸에 `삭제`를 입력하고 [[삭제]]를 클릭합니다.
4. 목록이 비었는지 확인합니다. 마지막으로 **리소스 그룹** 목록에 남은 빈 그룹도 삭제합니다.

### 5.3 남은 리소스 점검

```bash
az group list --query "[].name" --output table
az resource list --query "[].{Name:name, Type:type, RG:resourceGroup}" --output table
```

> [!TROUBLESHOOTING] 삭제가 안 될 때
>
> - **잠금**이 걸려 있으면 삭제가 실패합니다. 리소스나 리소스 그룹의 **설정 → 잠금**에서 잠금을 먼저 지웁니다(11-1).
> - `NetworkWatcherRG`, `cloud-shell-storage-*` 같은 그룹은 Azure가 자동으로 만든 것입니다. 비용이 거의 없지만 지워도 됩니다.
