---
title: 'Azure AI Search'
week: 12
session: 1
awsServices:
  - Azure AI Search
  - Azure AI services
  - Azure Blob Storage
learningObjectives:
  - Azure AI Search의 구성 요소(데이터 원본, 기술 세트, 인덱스, 인덱서, 지식 저장소)를 설명할 수 있습니다.
  - AI 보강이 검색 기능을 어떻게 확장하는지 이해합니다.
  - 리뷰 문서를 색인화하고 위치·감정 정보로 검색할 수 있습니다.
---

> [!TIP]
> 커피 매장 고객 리뷰 문서를 Blob Storage에 올리고, Azure AI Search가 **AI로 문서를 읽어 위치·핵심 구·감정을 뽑아 검색 가능하게** 만드는 과정을 체험합니다. Microsoft 실습 [Explore an Azure AI Search index (UI)](https://aka.ms/ai900-ai-search)를 본인 구독에 맞게 정리했습니다.

> [!DOWNLOAD]
> 실습 데이터: [커피 리뷰 문서(zip)](https://aka.ms/mslearn-coffee-reviews) 를 내려받아 압축을 풉니다.
> 리소스 3개(AI Search, AI 서비스, 스토리지)를 **같은 지역**(East US 권장)·같은 리소스 그룹에 만듭니다. AI Search 유료 계층은 시간당 과금되므로 **실습 후 바로 삭제**합니다.

## 1. Azure AI Search란?

검색 인덱스에 모은 여러 형식의 콘텐츠를 대상으로 **엔터프라이즈 정보 검색**을 제공하는 서비스입니다. 문서를 그대로 색인하는 데 그치지 않고 **AI 보강(enrichment)** 으로 이미지 속 글자, 핵심 구, 감정, 위치 같은 정보를 뽑아 검색할 수 있게 합니다.

| 구성 요소 | 역할 |
|---|---|
| **데이터 원본** | 색인할 문서 위치(이번 실습: Blob 컨테이너 `coffee-reviews`) |
| **기술 세트(Skillset)** | AI 보강 단계 모음(OCR, 핵심 구 추출, 감정 분석, 위치 인식 등) |
| **인덱스(Index)** | 검색할 수 있게 정리된 필드 구조(`coffee-index`) |
| **인덱서(Indexer)** | 데이터 원본을 읽고 기술 세트를 거쳐 인덱스를 채우는 실행기(`coffee-indexer`) |
| **지식 저장소(Knowledge store)** | 보강 결과를 Blob·테이블에 저장해 다른 분석에 재사용 |

## 2. 실습

### 태스크 1: AI Search 리소스 만들기

1. [Azure Portal](https://portal.azure.com)에서 [[리소스 만들기]]를 클릭하고 `AI Search`를 검색해 **Azure AI Search** → [[만들기]]를 클릭합니다.
2. 다음과 같이 입력합니다.

| 설정 | 값 |
|---|---|
| 구독 | Azure for Students |
| 리소스 그룹 | [[새로 만들기]] → `rg-cp-week12` |
| 서비스 이름 | 고유한 이름(예: `srch-cp-` + 임의 문자) |
| 위치 | East US |
| 가격 책정 계층 | **무료(Free)**. 이미 무료 서비스가 있어 선택할 수 없으면 **기본(Basic)** |

3. [[검토 + 만들기]] → [[만들기]]를 클릭하고, 배포가 끝나면 [[리소스로 이동]]을 클릭합니다. 이 탭은 열어 둡니다.

### 태스크 2: AI 서비스 리소스 만들기

4. 새 탭에서 포털 홈 → [[리소스 만들기]] → `Azure AI services`(다중 서비스 계정)를 검색해 [[만들기]]를 클릭합니다. 화면에 따라 **Foundry Tools** 또는 **Azure AI services multi-service account**로 표시될 수 있습니다.
5. 다음과 같이 입력합니다.

| 설정 | 값 |
|---|---|
| 리소스 그룹 | `rg-cp-week12` |
| 지역 | East US |
| 이름 | 고유한 이름 |
| 가격 책정 계층 | Standard S0 |
| 책임 있는 AI 고지 | 읽고 이해했음에 체크 |

6. [[검토 + 만들기]] → [[만들기]]를 클릭하고 배포 완료를 확인합니다.

### 태스크 3: 스토리지 계정 만들고 리뷰 파일 올리기

7. [[리소스 만들기]] → **스토리지 계정** → [[만들기]]를 클릭합니다.

| 설정 | 값 |
|---|---|
| 리소스 그룹 | `rg-cp-week12` |
| 스토리지 계정 이름 | 고유한 이름(소문자·숫자) |
| 지역 | East US |
| 성능 | 표준 |
| 중복도 | LRS |

8. **고급** 탭에서 **개별 컨테이너에 대한 익명 액세스 허용**을 체크하고 [[검토 + 만들기]] → [[만들기]]를 클릭합니다.
9. 배포가 끝나면 스토리지 계정의 **데이터 스토리지 → 컨테이너**에서 [[+ 컨테이너]]로 `coffee-reviews`를 만들고, **익명 액세스 수준**을 **컨테이너(컨테이너와 Blob에 대한 익명 읽기 액세스)** 로 정합니다.

> [!NOTE]
> 익명 액세스 수준을 고를 수 없으면 스토리지 계정의 **설정 → 구성**에서 **Blob 익명 액세스 허용**을 **사용**으로 바꾸고 [[저장]]한 뒤 다시 시도합니다.

10. `coffee-reviews` 컨테이너를 열고 [[업로드]]로 압축을 푼 리뷰 파일을 **모두** 올립니다.

### 태스크 4: 데이터 가져오기와 AI 보강 설정

11. AI Search 탭으로 돌아가 **개요**에서 [[데이터 가져오기]](Import data)를 클릭합니다. 새 마법사(**데이터 가져오기 및 벡터화**)가 기본으로 열리면 기존 **데이터 가져오기** 마법사를 선택합니다.
12. **데이터에 연결**

| 설정 | 값 |
|---|---|
| 데이터 원본 | Azure Blob Storage |
| 데이터 원본 이름 | `coffee-customer-data` |
| 추출할 데이터 | 콘텐츠 및 메타데이터 |
| 구문 분석 모드 | 기본값 |
| 연결 문자열 | [[기존 연결 선택]] → 만든 스토리지 계정 → `coffee-reviews` 컨테이너 |
| 관리 ID 인증 | 없음 |

13. [[다음: 인식 기술 추가]]를 클릭합니다.
14. **AI 서비스 연결**을 펼쳐 태스크 2에서 만든 AI 서비스 리소스를 선택합니다.
15. **보강 추가**를 펼쳐 다음을 설정합니다.

| 설정 | 값 |
|---|---|
| 기술 세트 이름 | `coffee-skillset` |
| OCR 사용·모든 텍스트를 merged_content에 병합 | 체크 |
| 원본 데이터 필드 | merged_content |
| 보강 세분성 | 페이지(5000자 청크) |
| 엔터티 인식 | **위치 이름 추출**(locations) |
| 텍스트 인지 기술 | **핵심 구 추출**(keyphrases), **감정 검색**(sentiment) |
| 이미지 인지 기술 | **이미지 캡션 생성**(imageCaption) |

16. **지식 저장소에 보강 저장**을 펼칩니다.
    - 스토리지 계정 연결 문자열에서 [[기존 연결 선택]] → 같은 스토리지 계정 → [[+ 컨테이너]]로 `knowledge-store` 컨테이너를 만들어 선택합니다.
    - **Azure 이미지 프로젝션**, **Azure 문서 프로젝션**(문서), **Azure 테이블 프로젝션**(문서·핵심 구)을 체크합니다.
17. [[다음: 대상 인덱스 사용자 지정]]을 클릭합니다.
18. **인덱스 이름**을 `coffee-index`로 바꾸고, `metadata_storage_name`과 보강 필드(`locations`, `keyphrases`, `sentiment`, `imageCaption`)에 **조회 가능**·**검색 가능** 등이 체크되어 있는지 확인합니다.
19. [[다음: 인덱서 만들기]]를 클릭하고 **인덱서 이름**을 `coffee-indexer`, 일정은 **한 번**으로 둔 뒤 [[제출]]을 클릭합니다.

### 태스크 5: 인덱서 상태 확인

20. AI Search **개요**(또는 **검색 관리 → 인덱서**)에서 `coffee-indexer`를 확인합니다. 1~2분 뒤 [[새로 고침]]하면 **성공**과 처리된 문서 수가 표시됩니다.

> [!TROUBLESHOOTING]
> 경고가 표시되어도 대부분 문서가 처리되었다면 계속 진행해도 됩니다. **실패**라면 AI 서비스·스토리지·AI Search가 같은 지역인지 확인합니다.

### 태스크 6: 인덱스 검색

21. **개요**에서 [[검색 탐색기]](Search explorer)를 클릭합니다.
22. 인덱스가 `coffee-index`인지 확인하고, **보기 → JSON 뷰**를 선택합니다.
23. 전체 문서를 검색합니다.

```json
{ "search": "*", "count": true }
```

24. 결과 개수(`@odata.count`)와 각 문서의 `locations`, `keyphrases`, `sentiment` 필드를 확인합니다.
25. 위치로 검색합니다.

```json
{ "search": "locations:'Chicago'", "count": true }
```

26. 부정적인 리뷰를 찾습니다.

```json
{ "search": "sentiment:'negative'", "count": true }
```

### 태스크 7: 지식 저장소 확인

27. 스토리지 계정 → **컨테이너** → `knowledge-store`를 엽니다. 폴더를 하나 열어 `objectprojection.json`을 선택하고 [[편집]]으로 보강 결과 JSON을 확인합니다.
28. **컨테이너** 목록에서 `coffee-skillset-image-projection`을 열어 리뷰 문서에서 추출된 이미지를 확인합니다.
29. (선택) 스토리지 계정의 **Storage 브라우저 → 테이블**에서 핵심 구 테이블을 확인합니다.

✅ **태스크 완료**: AI 보강으로 리뷰 문서에서 위치·핵심 구·감정을 뽑아 검색했습니다.

## 💡 핵심 포인트 정리

🔎
AI Search 파이프라인
데이터 원본 → 기술 세트(AI 보강) → 인덱서 → 인덱스 → 검색

🧠
AI 보강
OCR, 위치·핵심 구 추출, 감정 분석, 이미지 캡션으로 문서를 "이해한" 검색을 만듭니다

🗄️
지식 저장소
보강 결과를 Blob·테이블에 남겨 분석·시각화에 다시 씁니다

## 리소스 정리

> [!WARNING]
> AI Search 기본 계층과 AI 서비스는 시간·호출량에 따라 과금됩니다. 12-2를 이어서 할 예정이 아니라면 바로 삭제합니다. 12-2도 같은 리소스 그룹을 쓰므로, 12주차를 모두 마친 뒤 한 번에 지워도 됩니다.

```bash
az group delete --name rg-cp-week12 --yes --no-wait
```

## 추가 학습 리소스

- [Explore an Azure AI Search index (UI)](https://aka.ms/ai900-ai-search)
- [Azure AI Search란?](https://learn.microsoft.com/ko-kr/azure/search/search-what-is-azure-search)
