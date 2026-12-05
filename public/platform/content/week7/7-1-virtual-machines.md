---
title: 'Azure 컴퓨팅과 가상 머신 만들기'
week: 7
session: 1
awsServices:
  - Virtual Machines
  - Azure CLI
learningObjectives:
  - Azure 컴퓨팅 서비스(VM, 컨테이너, Functions, App Service, AKS)를 구분할 수 있습니다.
  - VM 확장 집합과 가용성 집합의 목적을 설명할 수 있습니다.
  - az vm create와 사용자 지정 스크립트 확장으로 Nginx 웹 서버 VM을 만들 수 있습니다.
---

> [!TIP]
> 이번 실습은 Cloud Shell에서 **명령 몇 줄로 Linux VM을 만들고 Nginx 웹 서버를 설치**합니다. 만든 VM은 **7-3 네트워크 액세스 실습에서 그대로 사용**하므로, 7-3을 같은 날 이어서 하지 않는다면 VM을 **중지(할당 취소)** 해 두세요.

> [!DOWNLOAD]
> 사전 준비: Azure for Students 구독, Cloud Shell(Bash). 원래 교안의 Learn 샌드박스 대신 본인 구독의 리소스 그룹 `rg-cp-week7`을 사용합니다.

## 1. 개념

### 1.1 Azure 컴퓨팅 서비스

Azure 컴퓨팅은 디스크, 프로세서, 메모리, 네트워킹, 운영 체제 같은 컴퓨팅 리소스를 **주문형**으로 제공합니다.

| 서비스 | 형태 | 한 줄 설명 |
|---|---|---|
| **Virtual Machines** | IaaS | 물리 컴퓨터를 소프트웨어로 에뮬레이션한 가상 머신 |
| **Azure Virtual Desktop** | 데스크톱 가상화 | 클라우드의 Windows 데스크톱·앱 |
| **Container Instances** | PaaS | 컨테이너를 가장 간단하게 실행 |
| **Azure Kubernetes Service(AKS)** | 오케스트레이션 | 대규모 컨테이너 관리 |
| **App Service** | PaaS | 웹앱·API 호스팅 |
| **Azure Functions** | 서버리스 | 이벤트가 오면 코드 실행 |

### 1.2 Azure Virtual Machines

- 가상 프로세서, 메모리, 스토리지, 네트워킹을 포함합니다.
- OS와 설치 소프트웨어를 **완벽하게 제어·사용자 지정**할 수 있는 IaaS입니다.
- 쓰는 경우: 테스트·개발, 클라우드 애플리케이션 실행, 데이터 센터 확장, **리프트 앤 시프트** 마이그레이션
- 장점: 한 VM에 문제가 생겨도 다른 VM에 영향을 주지 않습니다.

### 1.3 VM 확장 집합과 가용성 집합

| 구분 | VM 확장 집합(VM Scale Sets) | VM 가용성 집합(Availability Sets) |
|---|---|---|
| 목적 | **같은 VM 여러 대**를 자동으로 늘리고 줄임 | VM을 서로 다른 하드웨어에 **나눠 배치** |
| 동작 | 수요가 늘면 스케일 아웃, 줄면 스케일 인. 부하 분산 | **업데이트 도메인**(계획된 유지 관리 시 순차 재부팅)과 **장애 도메인**(전원·네트워크 분리)으로 분산 |
| 키워드 | 자동 크기 조정, 부하 분산 | 고가용성 |

### 1.4 Linux와 Nginx

- **Linux**: 유닉스 계열 오픈 소스 운영 체제입니다. Ubuntu, Red Hat, Debian 등 배포판이 있으며 서버에서 많이 씁니다.
- **Nginx(엔진엑스)**: 가볍고 빠른 오픈 소스 웹 서버입니다. 리버스 프록시·로드 밸런서로도 씁니다.

## 2. 실습: CLI로 VM 만들고 Nginx 설치

### 태스크 1: 리소스 그룹 만들기

1. [Azure Portal](https://portal.azure.com)에서 **Cloud Shell**을 열고 **Bash**인지 확인합니다.
2. 실습용 변수와 리소스 그룹을 만듭니다. 지역은 크레딧 제한에 걸리지 않는 곳을 쓰기 위해 `koreacentral`을 먼저 시도합니다.

```bash
RG=rg-cp-week7
LOCATION=koreacentral
az group create --name $RG --location $LOCATION --output table
```

> [!NOTE]
> Cloud Shell 세션이 끊기면 변수가 사라집니다. 다시 열었을 때는 위의 `RG=`, `LOCATION=` 두 줄을 먼저 다시 실행합니다.

### 태스크 2: Linux VM 만들기

3. Ubuntu VM을 만듭니다. 몇 분 걸립니다.

```bash
az vm create \
  --resource-group $RG \
  --name my-vm \
  --public-ip-sku Standard \
  --image Ubuntu2204 \
  --size Standard_B1s \
  --admin-username azureuser \
  --generate-ssh-keys
```

4. 완료되면 JSON 결과에서 `"powerState": "VM running"`과 `publicIpAddress`를 확인합니다.

> [!TROUBLESHOOTING] 크기·지역 오류가 날 때
>
> `SkuNotAvailable` 또는 할당량 오류가 나면 학생 구독에서 그 지역·크기를 쓸 수 없는 경우입니다. 리소스 그룹을 지우지 말고 `--location eastus`를 붙이거나 `--size Standard_B2s`로 바꿔 다시 실행합니다.

### 태스크 3: 사용자 지정 스크립트 확장으로 Nginx 설치

5. VM 안에서 스크립트를 실행하는 **사용자 지정 스크립트 확장(Custom Script Extension)** 으로 Nginx를 설치합니다. 이 스크립트는 Microsoft Learn이 제공하는 것으로, Nginx를 설치하고 VM 호스트 이름이 들어간 환영 페이지(`/var/www/html/index.html`)를 만듭니다.

```bash
az vm extension set \
  --resource-group $RG \
  --vm-name my-vm \
  --name customScript \
  --publisher Microsoft.Azure.Extensions \
  --version 2.1 \
  --settings '{"fileUris":["https://raw.githubusercontent.com/MicrosoftDocs/mslearn-welcome-to-azure/master/configure-nginx.sh"]}' \
  --protected-settings '{"commandToExecute": "./configure-nginx.sh"}'
```

6. 결과의 `"provisioningState": "Succeeded"`를 확인합니다.

> [!CONCEPT] 스크립트가 하는 일
>
> ```bash
> sudo apt-get -y update
> sudo apt-get -y install nginx
> echo "<html><body><h2>Welcome to Azure! My name is $(hostname).</h2></body></html>" | sudo tee -a /var/www/html/index.html
> ```
>
> 즉 **패키지 목록 갱신 → Nginx 설치 → 홈페이지 작성**입니다.

### 태스크 4: 포털에서 확인

7. 포털에서 리소스 그룹 `rg-cp-week7`을 열어 VM, 디스크, 네트워크 인터페이스, NSG, 공용 IP, 가상 네트워크가 생긴 것을 확인합니다.
8. `my-vm`의 **개요**에서 공용 IP 주소를 확인합니다. 아직 브라우저로 접속하면 열리지 않습니다. 이유는 **7-3**에서 확인합니다.

✅ **태스크 완료**: Nginx가 설치된 Linux VM이 실행 중입니다.

## 💡 핵심 포인트 정리

🖥️
VM은 IaaS
OS부터 소프트웨어까지 직접 제어하는 가장 유연한 컴퓨팅입니다

📈
확장 집합 vs 가용성 집합
확장 집합은 자동으로 대수를 조절하고, 가용성 집합은 하드웨어를 나눠 고가용성을 확보합니다

🧩
확장(Extension)
사용자 지정 스크립트 확장으로 VM에 접속하지 않고도 소프트웨어를 설치합니다

## 리소스 정리

> [!WARNING]
> 7-3을 이어서 할 예정이면 **삭제하지 말고** 중지만 합니다. 7-3까지 끝났다면 리소스 그룹을 삭제합니다.

- 잠시 중지(디스크는 유지, 컴퓨팅 요금 중지):

```bash
az vm deallocate --resource-group rg-cp-week7 --name my-vm
```

- 다시 시작:

```bash
az vm start --resource-group rg-cp-week7 --name my-vm
```

- 실습 완전 종료(7-3 이후):

```bash
az group delete --name rg-cp-week7 --yes --no-wait
```

## 추가 학습 리소스

- [Microsoft Learn · 연습: Azure 가상 머신 만들기](https://learn.microsoft.com/ko-kr/training/modules/describe-azure-compute-networking-services/3-exercise-create-azure-virtual-machine)
- [az vm 명령 참조](https://learn.microsoft.com/ko-kr/cli/azure/vm)
