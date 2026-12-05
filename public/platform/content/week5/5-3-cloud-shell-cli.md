---
title: 'Cloud Shell과 Azure CLI 사용하기'
week: 5
session: 3
awsServices:
  - Azure Cloud Shell
  - Azure CLI
learningObjectives:
  - Cloud Shell을 열고 Bash와 PowerShell을 전환할 수 있습니다.
  - az version, az account show, az group list 등 기본 명령을 실행할 수 있습니다.
  - az interactive 대화형 모드의 자동 완성을 활용할 수 있습니다.
---

> [!TIP]
> 원래 교안은 Microsoft Learn **샌드박스**에서 진행했지만, Learn 샌드박스는 현재 대부분 모듈에서 제공되지 않습니다. 이 가이드는 **본인의 Azure for Students 구독**에서 Cloud Shell을 사용합니다. 이번 실습은 조회 명령만 쓰므로 리소스 비용이 들지 않습니다.

> [!DOWNLOAD]
> 사전 준비: 5-1에서 만든 Azure for Students 구독

## 태스크 1: Cloud Shell 열기

1. [Azure Portal](https://portal.azure.com)에 로그인합니다.
2. 상단 오른쪽의 **Cloud Shell 아이콘(>_)** 을 클릭합니다. [shell.azure.com](https://shell.azure.com)으로 바로 열어도 됩니다.
3. 처음 열면 셸 종류를 묻습니다. **Bash**를 선택합니다.
4. 시작 화면에서 **스토리지 계정이 필요 없음(No storage account required)** 을 고르고 구독으로 **Azure for Students**를 선택한 뒤 [[적용]]을 클릭합니다.

> [!NOTE] 스토리지 계정 선택
>
> 스토리지 계정을 연결하면 `$HOME`의 파일이 세션이 끝나도 남지만 소액의 비용이 생깁니다. 이 수업 실습은 파일을 남길 필요가 없으므로 "스토리지 계정 필요 없음"으로 충분합니다. 이 경우 세션을 닫으면 만든 파일이 사라집니다.

## 태스크 2: Bash와 PowerShell 전환

5. 상단 도구 모음의 [[PowerShell로 전환]]을 눌러 PowerShell로 바꿉니다. 프롬프트가 `PS /home/사용자>`로 바뀝니다.
6. PowerShell에서 Bash 전용 명령을 실행해 봅니다.

```bash
ls -la
```

7. PowerShell에서도 `ls`는 별칭으로 동작하지만 `-la` 옵션은 오류가 납니다. 셸마다 문법이 다르다는 점을 확인했으면 [[Bash로 전환]]을 눌러 다시 Bash로 바꿉니다.

## 태스크 3: Azure CLI 기본 명령

8. Azure CLI 버전을 확인합니다.

```bash
az version
```

9. 현재 로그인한 계정과 구독을 확인합니다.

```bash
az account show --output table
```

> [!OUTPUT]
> ```
> EnvironmentName    HomeTenantId    IsDefault    Name                State
> -----------------  --------------  -----------  ------------------  -------
> AzureCloud         xxxxxxxx-...    True         Azure for Students  Enabled
> ```

10. 사용할 수 있는 지역 목록 중 한국 지역을 찾아봅니다.

```bash
az account list-locations --query "[?contains(name,'korea')].{Name:name, Display:displayName}" --output table
```

11. 리소스 그룹 목록을 봅니다. 처음이라면 비어 있거나 Cloud Shell용 그룹만 있을 수 있습니다.

```bash
az group list --output table
```

12. 명령 도움말을 확인합니다. `-h`는 모든 `az` 명령에서 쓸 수 있습니다.

```bash
az group -h
```

## 태스크 4: 대화형 모드(az interactive)

13. 대화형 모드를 시작합니다. 처음 실행하면 확장 설치 여부를 물으니 `Y`를 입력합니다.

```bash
az interactive
```

14. `vm`을 입력하기 시작하면 **자동 완성** 목록과 명령 설명이 표시됩니다. 방향키로 `az vm list`를 골라 실행해 봅니다(아직 VM이 없으면 빈 목록 `[]`).
15. `exit`를 입력해 대화형 모드를 끝냅니다.

> [!TIP] CLI 업데이트
>
> 로컬 PC에 Azure CLI를 설치해 쓰는 경우 `az upgrade`로 최신 버전으로 업데이트합니다. Cloud Shell은 Microsoft가 자동으로 관리하므로 업데이트할 필요가 없습니다.

✅ **태스크 완료**: Cloud Shell에서 CLI로 계정·지역·리소스 그룹을 조회했습니다.

## 제출

16. `az account show --output table` 결과를 캡처해 제출합니다. 구독 ID와 테넌트 ID는 가립니다.

## 💡 핵심 포인트 정리

🐚
Cloud Shell
브라우저에서 이미 인증된 Bash·PowerShell을 바로 씁니다

⌨️
az 기본 명령
az account show, az group list, az account list-locations로 환경을 확인합니다

✨
az interactive
자동 완성과 설명으로 명령을 쉽게 찾습니다

## 추가 학습 리소스

- [Azure Cloud Shell 개요](https://learn.microsoft.com/ko-kr/azure/cloud-shell/overview)
- [Azure CLI 시작](https://learn.microsoft.com/ko-kr/cli/azure/get-started-with-azure-cli)
