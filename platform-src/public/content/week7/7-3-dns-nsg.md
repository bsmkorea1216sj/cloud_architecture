---
title: 'Azure DNS와 네트워크 액세스 구성'
week: 7
session: 3
awsServices:
  - Azure DNS
  - Network Security Groups
learningObjectives:
  - Azure DNS의 특징(Anycast, RBAC, 별칭 레코드)을 설명할 수 있습니다.
  - az network nsg 명령으로 VM의 보안 규칙을 조회할 수 있습니다.
  - HTTP(80) 인바운드 허용 규칙을 만들어 웹 서버에 접속할 수 있습니다.
---

> [!TIP]
> 7-1에서 만든 Nginx VM에 브라우저로 접속하면 열리지 않았습니다. 이번 실습에서 **네트워크 보안 그룹(NSG)** 규칙을 조회해 원인을 찾고, **80번 포트를 여는 규칙**을 추가해 웹 페이지를 띄웁니다.

> [!DOWNLOAD]
> 사전 준비: 7-1에서 만든 리소스 그룹 `rg-cp-week7`과 VM `my-vm`. VM을 중지해 두었다면 `az vm start --resource-group rg-cp-week7 --name my-vm`으로 먼저 시작합니다.

## 1. Azure DNS

**Azure DNS**는 Azure 인프라에서 DNS 도메인을 호스팅하고 이름을 확인해 주는 서비스입니다.

- **안정성·성능**: **Anycast** 네트워킹으로 전 세계 DNS 서버 중 가장 가까운 서버가 응답합니다.
- **보안**: Azure Resource Manager 기반이라 **RBAC**(역할 기반 액세스 제어), 활동 로그, 리소스 잠금을 쓸 수 있습니다.
- **사용 편의성**: Azure와 외부 리소스의 DNS 레코드를 한 곳에서 관리합니다.
- **사용자 지정 가상 네트워크**: **프라이빗 DNS 영역**으로 VNet 안에서 사용자 지정 도메인 이름을 씁니다.
- **별칭 레코드**: 공용 IP, Traffic Manager 같은 **Azure 리소스를 직접 가리킵니다.** 리소스의 IP가 바뀌어도 레코드가 자동으로 따라갑니다.

> [!NOTE]
> Azure DNS로 도메인을 **구매**할 수는 없습니다. 도메인은 등록 기관(또는 App Service 도메인)에서 사고, DNS 호스팅만 Azure DNS에 맡깁니다.

## 2. 실습: 네트워크 액세스 구성

### 태스크 1: VM과 IP 주소 확인

1. Cloud Shell(Bash)을 열고 변수를 다시 설정합니다.

```bash
RG=rg-cp-week7
```

2. VM이 실행 중인지 확인합니다. 빈 응답이면 7-1을 다시 진행합니다.

```bash
az vm list --resource-group $RG --show-details --query "[].{Name:name, State:powerState}" --output table
```

3. VM의 공용 IP 주소를 가져와 Bash 변수에 저장하고 출력합니다.

```bash
IPADDRESS="$(az vm list-ip-addresses \
  --resource-group $RG \
  --name my-vm \
  --query "[].virtualMachine.network.publicIpAddresses[*].ipAddress" \
  --output tsv)"
echo $IPADDRESS
```

4. 홈페이지에 접속해 봅니다. 5초 뒤 시간 초과로 실패합니다.

```bash
curl --connect-timeout 5 http://$IPADDRESS
```

5. 브라우저 새 탭에 `http://<IP 주소>`를 입력해도 열리지 않는 것을 확인합니다.

### 태스크 2: 네트워크 보안 그룹 규칙 확인

6. VM에 연결된 NSG 이름을 확인합니다. `my-vmNSG`가 출력됩니다.

```bash
az network nsg list --resource-group $RG --query '[].name' --output tsv
```

7. NSG 규칙을 표로 봅니다.

```bash
az network nsg rule list \
  --resource-group $RG \
  --nsg-name my-vmNSG \
  --query '[].{Name:name, Priority:priority, Port:destinationPortRange, Access:access}' \
  --output table
```

> [!OUTPUT]
> ```
> Name               Priority    Port    Access
> -----------------  ----------  ------  --------
> default-allow-ssh  1000        22      Allow
> ```

8. 해석: **22번(SSH)만 허용**되어 있습니다. NSG는 허용 규칙이 없는 인바운드 트래픽을 기본 규칙으로 **거부**하므로 80번(HTTP)이 막혀 있었습니다.

### 태스크 3: HTTP 허용 규칙 만들기

9. 80번 포트 인바운드를 허용하는 `allow-http` 규칙을 만듭니다.

```bash
az network nsg rule create \
  --resource-group $RG \
  --nsg-name my-vmNSG \
  --name allow-http \
  --protocol tcp \
  --priority 100 \
  --destination-port-range 80 \
  --access Allow
```

10. 규칙 목록을 다시 확인합니다. `allow-http`가 우선순위 100으로 추가되었습니다. **우선순위 숫자가 작을수록 먼저 평가**됩니다.

```bash
az network nsg rule list \
  --resource-group $RG \
  --nsg-name my-vmNSG \
  --query '[].{Name:name, Priority:priority, Port:destinationPortRange, Access:access}' \
  --output table
```

### 태스크 4: 웹 서버 접속 확인

11. 다시 접속합니다. 규칙이 반영되기까지 수십 초 걸릴 수 있습니다.

```bash
curl --connect-timeout 5 http://$IPADDRESS
```

> [!OUTPUT]
> ```
> <html><body><h2>Welcome to Azure! My name is my-vm.</h2></body></html>
> ```

12. 브라우저에서도 `http://<IP 주소>`를 새로 고쳐 환영 페이지를 확인합니다.

✅ **태스크 완료**: NSG 규칙으로 HTTP를 허용해 웹 서버에 접속했습니다.

## 제출

13. 브라우저에 뜬 환영 페이지와 `az network nsg rule list` 표 결과를 캡처해 제출합니다.

> [!CONCEPT] 이번 실습을 OSI로 보면
>
> NSG는 **IP 주소·포트·프로토콜(3·4계층)** 로 트래픽을 걸러 내는 상태 저장 방화벽입니다. 2주차의 계층 개념과 3주차의 방화벽 역할이 클라우드에서는 이렇게 규칙 몇 줄로 구현됩니다.

## 💡 핵심 포인트 정리

📇
Azure DNS
Anycast·RBAC·별칭 레코드를 제공하는 DNS 호스팅 서비스입니다

🚦
NSG 기본 동작
허용 규칙이 없으면 인바운드는 거부됩니다. 우선순위 숫자가 작을수록 먼저 평가됩니다

🔓
필요한 포트만 열기
웹 서버에는 80(또는 443)만 열고, 관리 포트(22)는 내 IP로 제한하는 것이 안전합니다

## 리소스 정리

> [!WARNING]
> 7주차 실습이 끝났으므로 리소스 그룹째 삭제합니다.

```bash
az group delete --name rg-cp-week7 --yes --no-wait
```

포털의 **리소스 그룹** 목록에서 `rg-cp-week7`이 사라졌는지 몇 분 뒤 확인합니다.

## 추가 학습 리소스

- [Microsoft Learn · 연습: 네트워크 액세스 구성](https://learn.microsoft.com/ko-kr/training/modules/describe-azure-compute-networking-services/9-exercise-configure-network-access)
- [네트워크 보안 그룹 개요](https://learn.microsoft.com/ko-kr/azure/virtual-network/network-security-groups-overview)
