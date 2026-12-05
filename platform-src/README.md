# 한양대학교 ERICA 클라우드플랫폼개론 가이드북

Microsoft Azure 기반 15주 학습 가이드북(AZ-900 학습 경로 기준). cloud_architecture 가이드 사이트와 같은 구조(Vite + React + Cloudscape)입니다.

- 배포: https://bsmkorea1216sj.github.io/cloud_platform/
- 기준 교안: `G:\내 드라이브\(G)Lesson\AZ강좌\클라우드 플랫폼 개론` (교안 PDF·PPTX는 Drive에만 두고 저장소에는 가이드만 둡니다)
- 14주차 교수자용 교안(정답 포함)은 학생 배포 금지이므로 가이드에 정답을 싣지 않았습니다.

## 구성

| 경로 | 내용 |
|---|---|
| `src/data/curriculum.ts` | 15주 41차시 커리큘럼(제목, 설명, 학습 목표, 마크다운 경로) |
| `src/data/siteConfig.ts` | 학교·과목·학기·교수 정보 |
| `src/data/helpTerms.ts` | 용어 사전(Azure·클라우드 기초 60개) |
| `public/content/weekN/*.md` | 차시별 가이드 |
| `public/content/setup/azure-setup.md` | 환경 설정(계정, 비용, 리소스 삭제) |

## 교안 대비 바꾼 점

- Microsoft Learn 샌드박스가 대부분 모듈에서 제공되지 않아, 실습을 본인 Azure for Students 구독의 `rg-cp-week<주차>` 리소스 그룹에서 하도록 바꿨습니다.
- Azure OpenAI 실습은 할당량 신청·oai.azure.com 대신 Microsoft Foundry(ai.azure.com)에서 모델을 배포하도록 바꿨습니다.
- 실습 차시마다 리소스 정리 절차를 넣었습니다.

## 로컬 실행

```bash
npm ci
npm run dev
```
