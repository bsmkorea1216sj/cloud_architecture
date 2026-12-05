---
title: '아키텍처 및 서비스 모듈'
week: 13
session: 2
awsServices:
  - Microsoft Learn
learningObjectives:
  - 학습 경로 II의 모듈 구성을 파악할 수 있습니다.
  - 컴퓨팅·네트워킹·스토리지 모듈의 핵심 개념을 복습할 수 있습니다.
  - 연습 단원을 본인 구독에서 안전하게 따라 할 수 있습니다.
---

> [!TIP]
> 학습 경로 II는 AZ-900에서 **비중이 가장 큰 영역**입니다. 서비스 이름과 사용 사례를 짝지어 기억하는 것이 핵심입니다. Microsoft Learn 모듈을 읽고, 연습은 가이드북 실습으로 대신합니다.

## 학습 경로 II: Azure 아키텍처 및 서비스 설명

### 모듈 2. Azure 컴퓨팅 및 네트워킹 서비스 설명

| 단원 | 가이드북 복습 |
|---|---|
| ① 소개 | – |
| ② Azure 가상 머신 설명 | [7-1](/week/7/session/1) |
| ③ 연습 - Azure 가상 머신 만들기 | [7-1](/week/7/session/1) |
| ④ Azure Virtual Desktop 설명 | [7-2](/week/7/session/2) |
| ⑤ Azure 컨테이너 설명 | [7-2](/week/7/session/2) |
| ⑥ Azure Functions 설명 | [7-2](/week/7/session/2) |
| ⑦ 애플리케이션 호스팅 옵션 설명 | [7-2](/week/7/session/2) (App Service) |
| ⑧ Azure 가상 네트워킹 설명 | [7-2](/week/7/session/2) |
| ⑨ 연습 - 네트워크 액세스 구성 | [7-3](/week/7/session/3) |
| ⑩ Azure 가상 사설망 설명 | [7-2](/week/7/session/2) (VPN Gateway) |
| ⑪ Azure ExpressRoute 설명 | [7-2](/week/7/session/2) |
| ⑫ Azure DNS 설명 | [7-3](/week/7/session/3) |
| ⑬ 지식 점검 | – |

### 모듈 3. Azure Storage 서비스 설명

| 단원 | 가이드북 복습 |
|---|---|
| ① 소개 | – |
| ② Azure 스토리지 계정 설명 | [9-1](/week/9/session/1) |
| ③ Azure Storage 중복성 설명 | [9-1](/week/9/session/1) |
| ④ Azure Storage 서비스 설명 | [9-2](/week/9/session/2) |
| ⑤ 연습 - 스토리지 Blob 만들기 | [9-2](/week/9/session/2) |
| ⑥ Azure 데이터 마이그레이션 옵션 식별 | [9-2](/week/9/session/2) (Azure Migrate, Data Box) |
| ⑦ Azure 파일 이동 옵션 식별 | [9-2](/week/9/session/2) (AzCopy, Storage Explorer, File Sync) |
| ⑧ 지식 점검 | – |

## 헷갈리기 쉬운 서비스 정리

| 상황 | 정답 서비스 |
|---|---|
| OS까지 완전히 제어해야 함 | Virtual Machines |
| 같은 VM을 수요에 따라 자동으로 늘리고 줄임 | VM Scale Sets |
| 여러 사용자가 동시에 같은 VM 데스크톱 사용 | Azure Virtual Desktop |
| 컨테이너를 가장 빠르고 간단하게 실행 | Azure Container Instances |
| 이벤트 발생 시 짧은 코드 실행, 실행한 만큼 과금 | Azure Functions |
| 웹앱·API 호스팅, 인프라 관리 없이 | Azure App Service |
| 인터넷을 거치지 않는 온프레미스 전용 연결 | ExpressRoute |
| 공용 인터넷 위 암호화 터널 | VPN Gateway |
| 두 가상 네트워크 직접 연결 | VNet 피어링 |
| 대용량 데이터를 물리 장치로 운송 | Azure Data Box |
| 온프레미스 파일 서버와 Azure Files 동기화 | Azure File Sync |
| 명령줄로 Blob 복사 | AzCopy |

## 💡 핵심 포인트 정리

🖥️
컴퓨팅
VM · 확장 집합 · Virtual Desktop · 컨테이너 · Functions · App Service를 상황에 맞게 고릅니다

🌐
네트워킹
VNet · 피어링 · VPN Gateway · ExpressRoute · Azure DNS

🗄️
스토리지
계정 · 중복성(LRS·ZRS·GRS·GZRS) · 서비스 5종 · 계층 · 마이그레이션 도구
