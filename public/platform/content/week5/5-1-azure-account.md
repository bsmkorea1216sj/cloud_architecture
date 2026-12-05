---
title: 'Azure 계정 만들기 (Azure for Students)'
week: 5
session: 1
awsServices:
  - Azure for Students
  - Microsoft Entra ID
learningObjectives:
  - Azure 계정, 체험 계정, 학생 계정, 학습용 환경의 차이를 설명할 수 있습니다.
  - 학교 계정으로 Azure for Students 구독을 활성화할 수 있습니다.
  - Microsoft Authenticator로 MFA를 설정하고 Azure Portal에 로그인할 수 있습니다.
---

> [!TIP]
> 학습 경로 02(Azure 아키텍처 및 서비스)를 시작하기 전에 실습에 쓸 **Azure for Students** 구독을 만듭니다. 학교 이메일로 가입하며 **신용카드가 필요 없습니다.** 이후 모든 실습은 이 구독에서 진행합니다.

> [!DOWNLOAD]
> 준비물: 학교 이메일 계정, 휴대폰(Microsoft Authenticator 앱 설치용)

## 학습 경로 02 개요

| 모듈 | 다루는 내용 | 주차 |
|---|---|---|
| Azure 아키텍처 구성 요소 | 지역·가용성 영역, 구독·리소스 그룹 | 6주차 |
| 컴퓨팅 및 네트워킹 | 컴퓨팅 형식, 애플리케이션 호스팅, 가상 네트워킹 | 7주차 |
| 스토리지 | 스토리지 서비스, 중복 옵션, 파일 관리·마이그레이션 | 9주차 |
| ID, 액세스 및 보안 | 디렉터리 서비스, 인증 방법, 보안 모델 | 9주차 |

## Azure 계정의 종류

| 계정 | 특징 |
|---|---|
| **Azure 계정** | 종량제(Pay-As-You-Go) 등 일반 유료 구독 |
| **Azure 체험 계정** | 신규 고객에게 일정 기간 크레딧과 무료 서비스 제공. 가입 시 카드 인증 필요 |
| **Azure for Students** | 학생 인증으로 가입, 신용카드 불필요. 12개월 동안 쓸 수 있는 크레딧과 무료 서비스 제공, 재학 중 매년 갱신 가능 |
| **Microsoft Learn 샌드박스** | Learn 모듈 안에서 잠시 쓰는 임시 구독. 현재 대부분 모듈에서 제공되지 않습니다 |

> [!NOTE] 크레딧과 무료 범위는 바뀔 수 있습니다
>
> 2026년 현재 Azure for Students 안내 페이지에는 **USD 100 크레딧(12개월 사용)** 과 무료 서비스가 표시되어 있습니다. 가입 전에 [Azure for Students](https://azure.microsoft.com/ko-kr/free/students) 페이지에서 최신 조건을 확인합니다.

## 태스크 1: Azure for Students 가입

1. [Azure 홈페이지](https://azure.microsoft.com/ko-kr/)를 둘러본 뒤 [Azure for Students](https://azure.microsoft.com/ko-kr/free/students) 페이지에 접속합니다.
2. [[무료로 시작]] (또는 [[지금 활성화]])을 클릭합니다.
3. **학교 계정(학교 이메일)** 을 입력해 로그인합니다. 처음이라면 이 이메일로 Microsoft 계정을 만드는 화면이 나옵니다.
4. **교육 확인** 화면에서 국가, 학교 이름 등을 입력하고 학업 상태를 확인합니다. 학교 이메일로 인증 메일이 오면 링크를 눌러 확인합니다.
5. **프로필**(이름, 휴대폰 번호 등)을 입력하고 동의 항목을 확인한 뒤 [[등록]]을 클릭합니다.
6. 휴대폰 **전화 또는 문자 메시지**로 본인 인증을 마칩니다.

## 태스크 2: MFA(다단계 인증) 설정

학교 계정은 보안을 위해 MFA 설정을 요구할 수 있습니다. 화면 문구는 조금씩 다를 수 있습니다.

7. PC 화면에 **추가 정보 필요** 또는 **계정 보안 유지**가 나오면 [[다음]]을 클릭합니다.
8. 휴대폰에 **Microsoft Authenticator** 앱을 설치합니다. [설치 안내](https://www.microsoft.com/ko-kr/security/mobile-authenticator-app)
9. 앱을 열고 [[수락]] → [[계속]] → **회사 또는 학교 계정 추가** → [[QR 코드 스캔]]을 차례로 누릅니다.
10. PC 화면의 [[다음]]을 눌러 표시된 **QR 코드**를 휴대폰으로 스캔합니다.
11. PC에서 [[다음]]을 누르면 휴대폰으로 **알림**이 옵니다. PC 화면에 표시된 **번호**를 앱에 입력해 승인합니다.
12. **성공** 화면이 나오면 [[완료]]를 클릭합니다.

> [!WARNING]
> 휴대폰을 바꾸면 Authenticator 계정도 옮겨야 로그인할 수 있습니다. 앱의 **백업** 기능을 켜 두거나, 학교 계정 보안 정보에 휴대폰 번호를 함께 등록해 둡니다.

## 태스크 3: Azure Portal 확인

13. 가입이 끝나면 [Azure Portal](https://portal.azure.com)로 이동합니다.
14. 상단 검색창에 `구독`을 입력해 **구독(Subscriptions)** 으로 이동하고, **Azure for Students** 구독이 **활성** 상태인지 확인합니다.
15. [Microsoft Azure 스폰서십](https://www.microsoftazuresponsorships.com/balance) 페이지에서 남은 크레딧을 확인할 수 있습니다.

✅ **태스크 완료**: Azure for Students 구독이 활성화되고 Azure Portal에 로그인됩니다.

> [!TROUBLESHOOTING] 학생 인증이 되지 않을 때
>
> - 개인 메일(gmail 등)이 아니라 **학교 이메일**로 가입했는지 확인합니다.
> - 같은 이메일로 이미 Azure 체험 구독을 쓴 적이 있으면 가입이 거절될 수 있습니다.
> - 인증이 계속 실패하면 화면에 표시된 대안 인증(학생증 업로드 등)을 사용하거나 교수자에게 알립니다.

## 💡 핵심 포인트 정리

🎓
Azure for Students
학교 이메일로 신용카드 없이 가입하고 크레딧으로 실습합니다

🔐
MFA
Authenticator 앱으로 두 번째 인증 요소를 설정해 계정을 보호합니다

🧭
학습 경로 02
아키텍처 → 컴퓨팅·네트워킹 → 스토리지 → ID·보안 순으로 6~9주차에 학습합니다

## 추가 학습 리소스

- [Azure for Students 안내](https://azure.microsoft.com/ko-kr/free/students)
- [Azure for Students FAQ](https://azure.microsoft.com/ko-kr/free/free-account-students-faq)
