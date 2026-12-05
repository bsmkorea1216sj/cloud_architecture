---
title: 'Azure AI Document Intelligence'
week: 12
session: 2
awsServices:
  - Azure AI Document Intelligence
learningObjectives:
  - 문서 분석, 미리 빌드된 모델, 사용자 지정 모델의 차이를 설명할 수 있습니다.
  - Document Intelligence 리소스를 만들고 Studio에 연결할 수 있습니다.
  - 영수증 모델로 필드와 신뢰도를 추출할 수 있습니다.
---

> [!TIP]
> 종이 영수증을 찍은 사진에서 **가게 이름, 날짜, 품목, 합계**를 자동으로 뽑아냅니다. 단순히 글자를 읽는 OCR이 아니라 **"이 숫자가 합계다"라는 의미까지 인식**한다는 점이 핵심입니다.

> [!DOWNLOAD]
> 사전 준비: 12-1의 리소스 그룹 `rg-cp-week12`(없으면 새로 만듭니다). 분석할 영수증은 Studio의 **샘플**을 쓰거나, 개인 정보가 없는 영수증 사진을 준비합니다.

## 1. Document Intelligence 서비스

고급 머신러닝으로 문서에서 **텍스트, 키-값 쌍, 표, 구조**를 자동으로 정확하게 추출하는 서비스입니다(이전 이름: Form Recognizer).

| 기능 | 설명 |
|---|---|
| **문서 분석(Document analysis)** | 텍스트·선택 표시·표·구조를 추출해 구조화된 데이터로 반환. 관심 영역과 관계 파악 |
| **미리 빌드된 모델(Prebuilt models)** | 청구서, 영수증, 신분증, 명함 등 **일반 문서 유형**용으로 미리 학습된 모델. 필드와 키-값 쌍을 바로 추출 |
| **사용자 지정 모델(Custom models)** | 조직 고유의 양식으로 **직접 학습**(샘플 5개 이상). 조직이 관심 있는 필드를 식별 |

- 스캔한 양식의 **이미지 또는 PDF**에서 정보를 뽑습니다.
- 모델은 텍스트 추출뿐 아니라 **양식 필드의 의미**를 인식합니다.

### 1.1 Document Intelligence Studio

- 코드 없이 샘플과 내 문서로 기능을 시험해 보는 웹 도구입니다.
- 순서: **① 리소스 만들기 → ② Studio에서 리소스 연결 → ③ 모델 선택 후 분석**

## 2. 실습: 영수증 분석

### 태스크 1: Document Intelligence 리소스 만들기

1. [Azure Portal](https://portal.azure.com)에서 [[리소스 만들기]] → `Document Intelligence`를 검색해 [[만들기]]를 클릭합니다.
2. 다음과 같이 입력합니다.

| 설정 | 값 |
|---|---|
| 구독 | Azure for Students |
| 리소스 그룹 | `rg-cp-week12` (없으면 새로 만들기) |
| 지역 | East US |
| 이름 | 고유한 이름 |
| 가격 책정 계층 | **Free F0**(선택할 수 있으면), 아니면 Standard S0 |

3. [[검토 + 만들기]] → [[만들기]]를 클릭하고 배포 완료를 확인합니다.

### 태스크 2: Studio에서 영수증 모델 열기

4. [Document Intelligence Studio](https://documentintelligence.ai.azure.com/studio)에 접속해 같은 계정으로 로그인합니다.

> [!NOTE]
> Studio 대신 **Microsoft Foundry**([ai.azure.com](https://ai.azure.com))로 안내되면, Foundry의 **AI 서비스 → Document Intelligence**(또는 **Content Understanding**)에서 같은 미리 빌드된 영수증 모델을 사용할 수 있습니다. 메뉴 이름은 다르지만 흐름은 같습니다.

5. **미리 빌드된 모델(Prebuilt models)** 에서 **영수증(Receipts)** 을 선택합니다.
6. 리소스 선택 창이 뜨면 구독 Azure for Students, 리소스 그룹 `rg-cp-week12`, 태스크 1의 리소스를 고르고 [[계속]] → [[완료]]를 클릭합니다.

### 태스크 3: 영수증 분석

7. 왼쪽 목록의 **샘플 영수증**을 선택하거나, [[찾아보기]]로 준비한 영수증 사진을 올립니다.
8. [[분석 실행]](Run analysis)을 클릭합니다.
9. 오른쪽 **필드(Fields)** 탭에서 추출된 값을 확인합니다.

| 필드 | 예시 |
|---|---|
| MerchantName | 가게 이름 |
| TransactionDate | 거래 날짜 |
| Items | 품목·수량·가격 |
| Subtotal, Tax | 소계, 세금 |
| Total | 합계 |

10. 각 필드의 **신뢰도(confidence)** 를 확인하고, 문서 이미지에서 해당 위치가 강조되는지 봅니다.
11. **결과(Result)** 탭에서 JSON 원본을 확인합니다. 애플리케이션은 이 JSON을 받아 처리합니다.

✅ **태스크 완료**: 미리 빌드된 영수증 모델로 영수증의 필드를 추출했습니다.

## 제출

12. 분석 결과 화면(필드와 신뢰도)을 캡처해 제출합니다. 개인 영수증을 썼다면 카드 번호·이름 같은 정보는 가립니다.

## 💡 핵심 포인트 정리

📄
세 가지 기능
문서 분석(구조) · 미리 빌드된 모델(일반 양식) · 사용자 지정 모델(우리 양식)

🧾
의미까지 인식
OCR을 넘어 "합계", "날짜" 같은 필드의 의미를 이해해 키-값으로 돌려줍니다

🎯
신뢰도 확인
필드마다 신뢰도를 보고, 낮으면 사람이 검토하는 흐름을 설계합니다

## 리소스 정리

12-3까지 마친 뒤 한 번에 지워도 됩니다. 바로 지우려면 Document Intelligence 리소스만 삭제합니다.

```bash
az group delete --name rg-cp-week12 --yes --no-wait
```

## 추가 학습 리소스

- [Explore form analysis in Document Intelligence](https://aka.ms/ai900-document-intelligence)
- [Document Intelligence 개요](https://learn.microsoft.com/ko-kr/azure/ai-services/document-intelligence/overview)
