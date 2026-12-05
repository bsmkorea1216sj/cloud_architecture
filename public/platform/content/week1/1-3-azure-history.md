---
title: 'Microsoft Azure의 역사와 성장'
week: 1
session: 3
awsServices:
  - Microsoft Azure
learningObjectives:
  - Windows Azure 출시부터 현재까지 Azure의 주요 전환점을 설명할 수 있습니다.
  - Azure의 하이브리드 클라우드(Azure Stack·Azure Arc)와 AI(OpenAI 협력) 전략을 이해합니다.
  - AWS·Azure·Google Cloud의 시장 진입 전략과 강점을 비교할 수 있습니다.
---

> [!TIP]
> 이 과목에서 실습할 플랫폼이 **Microsoft Azure**입니다. Azure는 기존 Windows·엔터프라이즈 고객 기반을 클라우드로 옮기는 전략으로 성장했습니다. **하이브리드**와 **AI**라는 두 단어를 기억해 두면 이후 주차 내용이 잘 연결됩니다.

## 1. 초기 기원 (2000~2010): 클라우드로의 도전

- 2000년대 초 Microsoft는 Windows Server 같은 온프레미스 소프트웨어가 주력이었지만 클라우드의 부상을 예상하고 투자를 시작했습니다.
- **2008년**: 클라우드 플랫폼 개발을 공식 발표했습니다. 당시 이름은 **Windows Azure**로, Windows 서버 기반 워크로드를 클라우드에서 실행하도록 설계되었습니다.
- **2010년**: Windows Azure 정식 출시. 초기 주요 서비스는 **Compute**(애플리케이션 실행), **Storage**(데이터 저장), **SQL Azure**(클라우드 데이터베이스)였습니다.

## 2. 글로벌 확장과 변화 (2010~2015): Azure의 도약

- **2012년**: Windows 중심에서 벗어나 **Linux와 오픈 소스 도구를 지원**하는 개방형 플랫폼으로 전환했습니다.
- **2014년**: **사티아 나델라** CEO 취임과 함께 "클라우드 퍼스트" 전략으로 전환하고, 이름을 **Microsoft Azure**로 바꿨습니다.
- **2015년**: Azure Machine Learning, Azure IoT Suite 출시. 클라우드 시장에서 AWS에 이은 2위로 자리 잡았습니다.

## 3. 성숙기 (2015~2020): 하이브리드와 AI

| 연도 | 사건 | 의미 |
|---|---|---|
| 2016 | **Azure Stack** 출시 | 온프레미스에서도 Azure 서비스 사용 (하이브리드) |
| 2017 | **Azure Cosmos DB** 출시 | 전 세계 분산 데이터베이스 |
| 2018 | AI·머신러닝 확대, **GitHub 인수** | 개발자 생태계와 클라우드 도구 통합 |
| 2019 | **Azure Arc** 발표 | 온프레미스·다중 클라우드·엣지를 하나로 관리 |

## 4. 최근 발전 (2020~현재): AI와 클라우드의 융합

- **2020년**: 원격 근무·원격 학습 확산으로 Teams 등 Azure 기반 서비스 수요가 급증했습니다.
- **2021년**: 60개 이상 지역으로 확장, **Azure Synapse Analytics**(대규모 데이터 분석) 출시.
- **2022~2023년**: **OpenAI와 협력**을 강화해 GPT 계열 모델을 Azure에서 제공(Azure OpenAI)하며 생성형 AI 중심으로 차별화했습니다.
- 현재 Azure의 AI 개발 도구는 **Microsoft Foundry**라는 이름으로 통합되어 있습니다(12주차에서 실습).

## 5. Azure의 강점

- **하이브리드 클라우드 전략**: 온프레미스와 클라우드를 통합하는 Azure Arc·Azure Stack 계열.
- **엔터프라이즈 친화**: Windows Server, SQL Server, Microsoft 365, Entra ID(구 Azure AD) 등 기존 고객 기반과 자연스럽게 연결됩니다.
- **AI 통합**: OpenAI 모델과 Azure AI 서비스를 기업 보안·규정 준수 환경에서 제공합니다.

## 6. 3대 클라우드 비교

| 항목 | AWS | Microsoft Azure | Google Cloud |
|---|---|---|---|
| 시장 진입 전략 | 스타트업·중소기업을 시작으로 대규모 고객 확보 | 기존 엔터프라이즈·Windows 사용자 기반 활용 | 데이터·AI 기술력과 개발자 중심 |
| 주요 성장 요인 | 시장 선점, 스타트업 지원, 종량제 모델 | 하이브리드 전략, 엔터프라이즈 지원, AI 통합 | 빅데이터 분석(BigQuery), Kubernetes, AI |
| 대표 AI 서비스 | SageMaker, Bedrock | Azure Machine Learning, Azure OpenAI | Vertex AI, Gemini |

> [!NOTE] 생각해 보기
>
> 여러분이 이미 Microsoft 365와 Windows Server를 쓰는 회사의 IT 담당자라면, 어떤 클라우드를 먼저 검토하겠습니까? 이유를 "기존 자산"과 "운영 인력" 관점에서 말해 보세요.

## 7. 확인 문제

1. Azure의 처음 이름은 무엇이었고, 언제 정식 출시되었나요?
2. 온프레미스·다중 클라우드·엣지 리소스를 Azure에서 함께 관리하게 해 주는 서비스는 무엇인가요?
3. Azure가 AWS와 다르게 내세운 시장 진입 전략은 무엇인가요?

> [!NOTE] 정답 확인
>
> 1. Windows Azure, 2010년 정식 출시.
> 2. Azure Arc.
> 3. 기존 엔터프라이즈·Windows 고객 기반을 활용하고 하이브리드 클라우드를 강조했습니다.

## 💡 핵심 포인트 정리

🪟
Windows Azure에서 Microsoft Azure로
2010년 출시 후 2012년 오픈 소스 지원, 2014년 클라우드 퍼스트 전략으로 전환했습니다

🔗
하이브리드 전략
Azure Stack과 Azure Arc로 온프레미스·다중 클라우드를 함께 관리합니다

🤖
AI 중심 차별화
OpenAI 협력으로 생성형 AI를 기업 환경에 제공하며 성장하고 있습니다
