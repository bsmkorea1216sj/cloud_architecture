---
title: 'Azure 관리 옵션'
week: 5
session: 2
awsServices:
  - Azure Portal
  - Azure Cloud Shell
  - Azure CLI
  - Azure PowerShell
learningObjectives:
  - Azure Portal의 화면 구성 요소를 설명할 수 있습니다.
  - Cloud Shell·Azure CLI·Azure PowerShell의 쓰임새를 비교할 수 있습니다.
  - 반복 작업에 명령줄 도구가 유리한 이유를 설명할 수 있습니다.
---

> [!TIP]
> Azure를 다루는 방법은 크게 **그래픽 화면(Portal)** 과 **명령줄(Cloud Shell·CLI·PowerShell)** 두 가지입니다. 한 번 하는 일은 포털이 편하고, 여러 번 반복하는 일은 명령줄이 빠릅니다.

## 1. 주요 관리 도구

| 도구 | 형태 | 특징 |
|---|---|---|
| **Azure Portal** | 웹 GUI | 단일 작업, 설정 확인에 적합. Azure 모바일 앱도 같은 계열 |
| **Azure Cloud Shell** | 브라우저 셸 | 설치 없이 바로 사용, Bash·PowerShell 선택, 인증 자동 |
| **Azure PowerShell** | 명령줄(cmdlet) | `Connect-AzAccount`, `New-AzVM` 같은 cmdlet |
| **Azure CLI** | 명령줄(`az`) | `az login`, `az vm create` 같은 명령, Bash·PowerShell·cmd 어디서나 |
| **Azure 모바일 앱** | iOS·Android | 휴대폰에서 리소스 상태 확인·간단한 관리 |

## 2. Azure Portal

- [portal.azure.com](https://portal.azure.com)에서 사용합니다.
- 단일 작업을 하거나 **구성 옵션을 자세히 살펴볼 때** 가장 적합합니다.
- 반복 작업은 자동화하기 어렵습니다. 예를 들어 VM 10대를 만들려면 한 대씩 만들어야 합니다.

### 2.1 화면 구성

| 영역 | 역할 |
|---|---|
| 포털 메뉴 | 왼쪽 상단 ☰. 홈, 대시보드, 모든 서비스, 즐겨찾기 |
| 페이지 헤더 | 맨 위 줄 |
| 글로벌 검색 | 리소스·서비스·문서를 한 번에 검색 |
| Copilot | 자연어로 Azure 질문·작업 도움 |
| 글로벌 컨트롤 | Cloud Shell 열기, 알림, 설정, 도움말, 피드백 |
| 사용자 계정 | 로그인 계정과 디렉터리(테넌트) 전환 |
| 이동 경로(Breadcrumb) | 현재 위치, 상위 화면으로 이동 |
| 서비스 메뉴 | 선택한 리소스의 메뉴(개요, 설정, 모니터링 등) |
| 명령 모음 | 만들기·삭제·새로 고침 같은 동작 버튼 |
| 작업 창 | 실제 내용이 표시되는 영역 |

### 2.2 서비스 범주

**모든 서비스**를 열면 서비스가 범주별로 정리되어 있습니다. 예: 하이브리드 + 다중 클라우드, 통합, 일반, **컴퓨팅**, 컨테이너, **스토리지**, 사물 인터넷, 분석, 보안, 모니터, 마이그레이션, **데이터베이스**, **네트워킹**, 웹 및 모바일, 관리 및 거버넌스, ID, DevOps, AI + 기계 학습. 범주마다 수십 개의 서비스가 있습니다.

## 3. Azure Cloud Shell

- [shell.azure.com](https://shell.azure.com) 또는 포털 상단의 **Cloud Shell 아이콘(>_)** 으로 엽니다.
- 브라우저에서 바로 쓰는 **인증된 대화형 셸**입니다. 로그인한 계정으로 이미 인증되어 있습니다.
- **Bash** 또는 **PowerShell**을 선택합니다. Azure CLI와 Azure PowerShell, git, 텍스트 편집기 같은 도구가 미리 설치되어 있습니다.

## 4. Azure PowerShell

- Windows·Linux·macOS에서 쓸 수 있는 PowerShell용 Az 모듈입니다.
- 모듈을 설치하고 `Connect-AzAccount`로 로그인한 뒤 명령을 실행합니다.

```powershell
Connect-AzAccount
New-AzVM -ResourceGroupName "rg-demo" -Name "vm-demo" -Image "Ubuntu2204"
```

## 5. Azure CLI

- `az`로 시작하는 크로스 플랫폼 명령줄 도구입니다.
- 설치 후 `az login`으로 로그인하고 명령을 실행합니다. Cloud Shell에는 이미 설치되어 있습니다.

```bash
az login
az vm create --resource-group rg-demo --name vm-demo --image Ubuntu2204 --generate-ssh-keys
```

> [!CONCEPT] 명령줄 도구가 유리한 경우
>
> - 같은 작업을 여러 번 반복할 때(스크립트로 묶어 한 번에 실행)
> - 누가 해도 같은 결과가 나와야 할 때(명령이 기록으로 남음)
> - 정해진 시간에 자동으로 실행해야 할 때

## 6. Azure 모바일 앱

iOS·Android 휴대폰이나 태블릿에서 Azure 계정과 리소스에 접근해 상태를 모니터링하고 간단히 관리(재시작, 경고 확인)할 수 있습니다.

## 7. 확인 문제

1. Azure Cloud Shell에 접근하려면 무엇이 필요한가요?
2. VM 50대를 같은 설정으로 만들어야 한다면 Portal과 CLI 중 무엇이 효율적인가요?
3. Azure CLI 명령은 어떤 단어로 시작하나요?

> [!NOTE] 정답 확인
>
> 1. 웹 브라우저
> 2. CLI(또는 PowerShell 스크립트, 템플릿)
> 3. `az`

## 💡 핵심 포인트 정리

🖱️
Azure Portal
한 번 하는 작업과 설정 확인에 적합한 웹 화면입니다

💻
Cloud Shell
브라우저에서 바로 여는 인증된 셸. Bash·PowerShell과 CLI가 준비되어 있습니다

⚙️
CLI·PowerShell
반복 작업과 자동화에 유리한 명령줄 도구입니다
