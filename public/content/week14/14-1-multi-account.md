---
title: '다중 계정 아키텍처의 이해와 설계 (26)'
week: 14
session: 1
awsServices:
  - AWS IAM
  - AWS STS
  - AWS Organizations
learningObjectives:
  - AWS 계정의 기본 개념과 조직 내 계정 관리의 중요성을 이해할 수 있습니다.
  - 교차 계정 역할 수임(AssumeRole)의 원리와 최소 권한 원칙을 직접 확인할 수 있습니다.
  - 다중 계정 설계 패턴(조직·환경·기능 기반 분리, 중앙 집중식 리소스 공유)을 설명할 수 있습니다.
---

# 다중 계정 아키텍처의 이해와 설계 (26)

> [!TIP]
> 이 실습에서는 강의자료 **21~22쪽**의 실습과제를 콘솔에서 진행합니다. 실습 계정이 하나뿐이므로 같은 계정 안에 **"계정 #2의 역할"이라고 가정한 IAM 역할**을 만들고, 콘솔의 **역할 전환(Switch role)** 과 CloudShell의 `aws sts assume-role`로 수임합니다. 수임 후 ARN이 `user`에서 `assumed-role`로 바뀌는 것과, 역할에 허용한 작업만 성공하는 **최소 권한**을 확인합니다.
>
> **수업 순서**: 콘솔 태스크 0~4 → 확인 질문 → 리소스 정리. 콘솔 대신 코랩으로 진행하려면 맨 끝 **코랩에서 실행할 경우**를 따릅니다.
>
> **예상 시간**: 약 25분 · **비용**: 없음 (IAM과 STS는 무료)

> [!DOWNLOAD]
> 사전 구축되는 리소스가 없습니다. 이 실습에서 만드는 리소스는 IAM 역할 1개(`CloudArchitect-Lab-CrossAccountReadRole`)뿐입니다.

> [!CONCEPT] 교차 계정 역할 수임이란?
>
> AWS 계정은 리소스를 담는 컨테이너이자 **보안·API 한도·결제의 경계**입니다. 계정을 여러 개로 나누면 다른 계정의 리소스에는 기본적으로 접근할 수 없으므로, 계정마다 IAM 사용자를 만드는 대신 **역할 수임**으로 들어갑니다.
>
> - **계정 #1의 IAM 사용자**: 한 번만 로그인하는 출발점입니다
> - **계정 #2의 IAM 역할**: 신뢰 정책(누가 수임할 수 있나)과 권한 정책(수임 후 무엇을 할 수 있나)을 가집니다
> - **STS(Security Token Service)**: 역할 수임 요청에 **만료되는 임시 자격 증명**을 발급합니다
> - **최소 권한**: 수임 후에는 원래 신분의 권한이 아니라 **역할에 붙은 정책만** 적용됩니다
>
> 실제 교차 계정과 이 실습의 차이는 신뢰 정책에 들어가는 **계정 ID 하나**뿐입니다(실제: 다른 계정 ID / 실습: 내 계정 ID).

다중 계정 설계는 실제 기업에서도 같은 원리로 운영됩니다. 아래 두 사례는 강의자료의 다중 계정 전략과 설계 패턴이 실제 서비스 규모에서 어떻게 쓰이는지 보여줍니다. 실습에 들어가기 전에 역할 수임 구조를 사례와 함께 떠올려 봅니다.

> [!CONCEPT] 빅테크 사례 (강의자료 13쪽·20쪽)
>
> - **Coinbase(미국 대표 암호화폐 거래소)**: IAM 사용자는 **배스천(Bastion) 계정** 한 곳에만 두고, 프로덕션·개발 계정에는 역할 수임으로만 들어갑니다. 대상 역할의 신뢰 정책에는 배스천 계정만 신뢰, MFA 필수, MFA 후 12시간 이내, HTTPS 조건을 겁니다. 배스천은 성벽의 방어용 망루, 즉 접근을 한곳으로 모아 통제하는 관문을 뜻합니다. 출처: [The Coinbase Blog (2017)](https://medium.com/the-coinbase-blog/you-need-more-than-one-aws-account-aws-bastions-and-assume-role-23946c6dfde3) — 2017년 당시 공개된 운영 방식입니다.
> - **Netflix**: 여러 앱이 함께 쓰던 대형 계정을 **앱별 전용 계정**으로 나눴습니다. 기준선(관리자 역할, CloudTrail, AWS Config, 보안 서비스)을 갖춘 계정 풀을 미리 만들고, 요청 시 Lambda가 계정을 배정합니다. 출처: [AWS re:Invent 2022 NFX305 발표 자료](https://d1.awsstatic.com/events/Summits/reinvent2022/NFX305_Reimagining-multi-account-deployments-for-security-and-speed.pdf)
>
> 이 실습은 사례처럼 계정을 새로 만들지 않고, 계정 1개 안에서 역할 수임과 최소 권한만 체험합니다.

## 태스크 0: 실습 준비

> [!NOTE]
> 실습을 시작하기 전에 AWS 콘솔 우측 상단에서 현재 리전을 확인하세요. IAM은 글로벌 서비스이지만, CloudShell과 EC2 확인은 **아시아 태평양(서울) ap-northeast-2** 기준으로 진행합니다.

### 0.1 콘솔 로그인

1. 수업에서 받은 **IAM 사용자** 계정으로 [AWS Management Console](https://console.aws.amazon.com/)에 로그인합니다.

> [!IMPORTANT]
> **루트 사용자(이메일 주소)로 로그인했다면 이 콘솔 실습을 진행할 수 없습니다.** AWS는 루트 사용자의 역할 전환과 역할 수임을 허용하지 않습니다(`Roles may not be assumed by root accounts`). 관리자 권한이 있는 IAM 사용자로 다시 로그인하거나, 맨 끝 **코랩에서 실행할 경우**로 진행합니다. 코랩 노트북은 루트 키를 감지하면 실습용 IAM 사용자를 자동으로 만들어 대신 수임합니다.

2. 우측 상단 리전 선택기에서 **Asia Pacific (Seoul) ap-northeast-2**를 선택합니다.

### 0.2 CloudShell에서 로그인 주체 확인

3. 콘솔 상단 도구 모음에서 **CloudShell** 아이콘을 선택합니다.

4. CloudShell이 준비되면 다음 명령을 실행합니다.

```bash
aws sts get-caller-identity
```

> [!OUTPUT]
> ```json
> {
>     "UserId": "AIDAXXXXXXXXXXXXXXXXX",
>     "Account": "123456789012",
>     "Arn": "arn:aws:iam::123456789012:user/본인이름"
> }
> ```

5. `Account`(12자리 계정 ID)를 메모합니다. 태스크 3에서 사용합니다.

> [!TROUBLESHOOTING]
> `Arn`이 `arn:aws:iam::123456789012:root`로 끝나면 루트 사용자로 로그인한 상태입니다. 0.1의 안내에 따라 IAM 사용자로 다시 로그인하거나 코랩 방식으로 진행합니다.

✅ **태스크 완료**: 실습 계정과 로그인 주체(IAM 사용자)를 확인했습니다.

## 태스크 1: 계정 경계 확인

### 1.1 콘솔에서 계정 ID 확인

6. 콘솔 우측 상단의 계정 이름(또는 사용자 이름)을 선택합니다.

7. 드롭다운에 표시된 **Account ID**가 태스크 0에서 메모한 12자리와 같은지 확인합니다.

> [!CONCEPT] 계정 ID = 계정 경계
>
> 이 12자리 번호 안에 IAM 사용자, VPC, EC2, S3 등 모든 리소스가 들어 있습니다. 다른 계정 ID의 리소스에는 역할 수임이나 리소스 정책 없이 접근할 수 없습니다.

### 1.2 CloudShell에서 계정 별칭과 Organizations 상태 확인

8. CloudShell에서 다음 명령을 실행합니다.

```bash
aws iam list-account-aliases
aws organizations describe-organization --query 'Organization.[Id,MasterAccountId]' --output text
```

> [!OUTPUT]
> ```
> # 계정 별칭이 있으면 표시되고, 없으면 빈 목록이 나옵니다
> {
>     "AccountAliases": []
> }
> # Organizations에 속한 계정이면 조직 ID와 관리 계정 ID가 나옵니다
> o-xxxxxxxxxx    111122223333
> ```

> [!NOTE]
> 두 번째 명령에서 `AWSOrganizationsNotInUseException`이 나오면 조직에 속하지 않은 단독 계정이고, `AccessDeniedException`이 나오면 조직 정보를 볼 권한이 없는 것입니다. 실습 계정에서는 흔한 결과이며 다음 태스크 진행에는 영향이 없습니다.

✅ **태스크 완료**: 내 계정의 경계(계정 ID)와 조직 소속 여부를 확인했습니다.

## 태스크 2: "계정 #2의 역할" 만들기

강의자료 12쪽의 **AWS 계정 #2의 IAM 역할**을 같은 계정 안에 만듭니다.

### 2.1 역할 생성

9. 상단 검색창에서 `IAM`을 검색하고 **IAM**을 선택합니다.

10. 왼쪽 메뉴에서 **Roles**를 선택하고 [[Create role]]을 클릭합니다.

11. **Trusted entity type**에서 **AWS account**를 선택합니다.

12. **An AWS account**에서 **This account (계정 ID)** 를 선택합니다. **Options**의 체크박스는 모두 해제한 상태로 둡니다.

> [!NOTE]
> **Require MFA** 옵션을 켜면 Coinbase 사례처럼 MFA로 로그인한 사용자만 이 역할을 수임할 수 있습니다. 실습에서는 MFA 장치 등록 없이 진행하기 위해 해제합니다.

13. [[Next]]를 클릭합니다.

14. **Add permissions** 화면에서는 정책을 선택하지 않고 [[Next]]를 클릭합니다. 권한은 2.2에서 인라인 정책으로 최소한만 추가합니다.

15. **Role name**에 `CloudArchitect-Lab-CrossAccountReadRole`을 입력합니다.

16. **Description**에 `CA14-1 cross-account role-assumption lab`을 입력합니다.

17. [[Create role]]을 클릭합니다.

### 2.2 최소 권한 인라인 정책 추가

18. 역할 목록에서 `CloudArchitect-Lab-CrossAccountReadRole`을 선택합니다.

19. **Permissions** 탭에서 **Add permissions** > **Create inline policy**를 선택합니다.

20. **Policy editor**를 **JSON**으로 바꾸고 기존 내용을 지운 뒤 다음을 붙여넣습니다.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ec2:DescribeRegions",
        "s3:ListAllMyBuckets",
        "sts:GetCallerIdentity"
      ],
      "Resource": "*"
    }
  ]
}
```

21. [[Next]]를 클릭하고 **Policy name**에 `ReadOnlyMinimal`을 입력한 뒤 [[Create policy]]를 클릭합니다.

### 2.3 신뢰 정책 확인

22. 같은 역할 화면에서 **Trust relationships** 탭을 선택합니다.

> [!OUTPUT]
> ```json
> {
>     "Version": "2012-10-17",
>     "Statement": [
>         {
>             "Effect": "Allow",
>             "Principal": {
>                 "AWS": "arn:aws:iam::123456789012:root"
>             },
>             "Action": "sts:AssumeRole",
>             "Condition": {}
>         }
>     ]
> }
> ```

> [!CONCEPT] 신뢰 정책과 권한 정책
>
> - **신뢰 정책 (Trust relationships)**: `Principal`의 계정에 속한 주체가 이 역할을 **수임할 수 있음**을 뜻합니다. `:root`는 루트 사용자가 아니라 **그 계정 전체**를 가리키며, 실제로 수임하려면 사용자에게도 `sts:AssumeRole` 권한이 있어야 합니다
> - **권한 정책 (ReadOnlyMinimal)**: 수임한 뒤 **할 수 있는 일**입니다. 리전 조회, 버킷 목록, 내 신원 확인만 허용했습니다

✅ **태스크 완료**: 신뢰 정책과 최소 권한 정책을 가진 역할을 만들었습니다.

## 태스크 3: 역할 수임과 최소 권한 확인

### 3.1 콘솔에서 역할 전환 (Switch role)

23. 콘솔 우측 상단의 계정 이름을 선택하고 [[Switch role]]을 클릭합니다.

24. 다음 값을 입력합니다.
   - **Account ID**: 태스크 0에서 메모한 12자리 계정 ID
   - **IAM role name**: `CloudArchitect-Lab-CrossAccountReadRole`
   - **Display name**: `CA14-1-Read`

25. [[Switch Role]]을 클릭합니다.

> [!OUTPUT]
> ```
> 콘솔 우측 상단 표시가 "CA14-1-Read @ 123456789012"로 바뀝니다.
> 지금부터 콘솔의 모든 요청은 역할의 임시 자격 증명으로 실행됩니다.
> ```

### 3.2 허용과 거부 확인

26. 상단 검색창에서 `S3`를 검색하고 **S3**를 선택합니다. 버킷 목록이 표시되면 `s3:ListAllMyBuckets`가 **허용**된 것입니다. 버킷이 없으면 빈 목록이 표시됩니다.

27. 상단 검색창에서 `IAM`을 검색하고 왼쪽 메뉴에서 **Users**를 선택합니다. 권한 오류(`iam:ListUsers`)가 표시되면 **거부**입니다.

28. 상단 검색창에서 `VPC`를 검색하고 **VPC**를 선택합니다. VPC 목록 조회부터 권한 오류가 표시되면 **거부**입니다. 이 역할로는 VPC를 만들 수 없습니다.

> [!NOTE]
> S3 콘솔의 **Access** 열 등 일부 항목에 "Insufficient permissions"가 함께 표시될 수 있습니다. 버킷 목록을 불러오는 것만 허용했기 때문이며 정상입니다.

### 3.3 원래 신분으로 돌아가기

29. 콘솔 우측 상단의 `CA14-1-Read`를 선택하고 [[Switch back]]을 클릭합니다. 표시가 원래 사용자 이름으로 돌아오는지 확인합니다.

### 3.4 CloudShell에서 AssumeRole 실행

> [!IMPORTANT]
> 3.3에서 **원래 신분으로 돌아온 뒤** CloudShell을 사용합니다. CloudShell은 현재 콘솔 신분의 자격 증명으로 실행됩니다.

30. CloudShell에서 역할 ARN을 준비하고 역할을 수임합니다. 임시 자격 증명은 15분(900초) 동안 유효합니다.

```bash
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
ROLE_ARN=arn:aws:iam::${ACCOUNT_ID}:role/CloudArchitect-Lab-CrossAccountReadRole
CREDS=$(aws sts assume-role --role-arn "$ROLE_ARN" --role-session-name ca14-1-student \
  --duration-seconds 900 --query Credentials --output json)
echo "$CREDS" | jq '{Expiration}'
```

31. 괄호 `( )` 안에서만 임시 자격 증명을 사용해 신원과 권한을 확인합니다. 괄호가 끝나면 원래 자격 증명으로 돌아옵니다.

```bash
(
  export AWS_ACCESS_KEY_ID=$(echo "$CREDS" | jq -r .AccessKeyId)
  export AWS_SECRET_ACCESS_KEY=$(echo "$CREDS" | jq -r .SecretAccessKey)
  export AWS_SESSION_TOKEN=$(echo "$CREDS" | jq -r .SessionToken)
  echo "== 수임 후 신원";  aws sts get-caller-identity --query Arn --output text
  echo "== 허용: 리전 수"; aws ec2 describe-regions --query 'length(Regions)'
  echo "== 허용: 버킷 수"; aws s3api list-buckets --query 'length(Buckets)'
  echo "== 거부: IAM 사용자 조회"; aws iam list-users 2>&1 | tail -1
  echo "== 거부: VPC 생성(DryRun)"; aws ec2 create-vpc --cidr-block 10.99.0.0/16 --dry-run 2>&1 | tail -1
)
```

> [!OUTPUT]
> ```
> == 수임 후 신원
> arn:aws:sts::123456789012:assumed-role/CloudArchitect-Lab-CrossAccountReadRole/ca14-1-student
> == 허용: 리전 수
> 17
> == 허용: 버킷 수
> 0
> == 거부: IAM 사용자 조회
> An error occurred (AccessDenied) when calling the ListUsers operation: User: arn:aws:sts::123456789012:assumed-role/... is not authorized to perform: iam:ListUsers ...
> == 거부: VPC 생성(DryRun)
> An error occurred (UnauthorizedOperation) when calling the CreateVpc operation: You are not authorized to perform this operation. ...
> ```

> [!NOTE]
> 리전 수와 버킷 수는 계정마다 다릅니다. 숫자가 나오면 허용, 오류가 나오면 거부입니다. `--dry-run`은 실제로 VPC를 만들지 않고 권한만 확인합니다.

> [!TROUBLESHOOTING]
> `assume-role`이 `AccessDenied`로 실패하는 경우:
> - **루트 사용자**: `Roles may not be assumed by root accounts` 메시지가 나오면 루트로 로그인한 상태입니다. 태스크 0.1을 확인합니다
> - **사용자 권한**: 로그인한 IAM 사용자에게 `sts:AssumeRole` 권한이 있는지 담당 교수에게 확인합니다
> - **역할 이름**: `ROLE_ARN`의 역할 이름이 태스크 2에서 만든 이름과 정확히 같은지 확인합니다

✅ **태스크 완료**: 역할을 수임해 허용 2개와 거부 2개를 확인했습니다.

## 태스크 4: 결과 해석 — assumed-role ARN 읽는 법

강의자료 **22쪽**의 해설입니다. `assumed-role`은 **"지금 이 요청은 역할을 수임한 임시 신분으로 보낸 것"** 이라는 표시입니다.

```
수임 전  arn:aws:iam::123456789012:user/본인이름
수임 후  arn:aws:sts::123456789012:assumed-role/CloudArchitect-Lab-CrossAccountReadRole/ca14-1-student
```

| ARN 부분 | 의미 |
|---|---|
| `sts` | 임시 자격 증명을 발급한 서비스. 영구 신분이면 `iam` |
| `123456789012` | 역할이 있는 계정 ID. 실제 교차 계정이면 **계정 #2의 ID** |
| `assumed-role` | 주체 유형: 역할을 빌려 쓰는 중인 세션 |
| `CloudArchitect-Lab-CrossAccountReadRole` | 수임한 역할 이름 |
| `ca14-1-student` | 세션 이름. CloudTrail 로그에서 **누가** 이 역할을 썼는지 구분 |

| 구분 | `user` (IAM 사용자) | `assumed-role` (수임한 역할 세션) |
|---|---|---|
| 자격 증명 | 영구 액세스 키 | 임시 키 + 세션 토큰 |
| 유효 기간 | 삭제 전까지 | 정해진 시간 후 만료 (이 실습은 15분) |
| 권한 | 사용자에게 붙은 정책 | **역할에 붙은 정책만** |

### 확인 질문

정리하기 전에 다음 질문에 답해 봅니다. 답은 아래에 있습니다.

1. 역할 수임 후 ARN에 나타난 주체 유형은?
2. 역할 수임 시 임시 자격 증명을 발급하는 서비스의 약어는?
3. 개발 계정과 프로덕션 계정을 따로 두는 설계 패턴은?
4. Coinbase가 IAM 사용자만 두고, 다른 계정의 역할을 수임하는 출발점으로 쓴 계정 이름은?

> [!NOTE]
> **정답**: ① `assumed-role` ② `STS` (Security Token Service) ③ 환경 기반 분리 ④ 배스천(Bastion) 계정

## 리소스 정리

> [!WARNING]
> 실습 완료 후 실습 역할을 삭제합니다. 역할 자체는 비용이 발생하지 않지만, 사용하지 않는 역할을 남겨 두지 않는 것이 보안 원칙입니다.

32. 콘솔 우측 상단 표시가 원래 사용자 이름인지 확인합니다. 역할로 전환된 상태라면 [[Switch back]]을 클릭합니다.

33. 상단 검색창에서 `IAM`을 검색하고 왼쪽 메뉴에서 **Roles**를 선택합니다.

34. `CloudArchitect-Lab-CrossAccountReadRole`을 선택하고 [[Delete]]를 클릭합니다.

35. 확인 필드에 역할 이름을 입력하고 [[Delete]]를 클릭합니다.

36. Roles 검색창에 `CloudArchitect-Lab`을 입력해 실습 역할이 남아 있지 않은지 확인합니다. 코랩 방식으로 진행했다면 **Users**에서 `CloudArchitect-Lab-StudentUser`도 남아 있지 않은지 확인합니다.

> [!TIP]
> 콘솔의 **Switch role** 메뉴에는 최근 전환한 역할 기록(`CA14-1-Read`)이 남을 수 있습니다. 역할을 삭제했으므로 다시 선택해도 전환되지 않으며, 기록은 브라우저 쿠키를 지우면 사라집니다.

✅ **리소스 정리 완료**: 실습 역할이 삭제되었습니다.

## 💡 핵심 포인트 정리

🏢
계정 경계
12자리 계정 ID가 보안·API 한도·결제의 기본 경계임을 확인했습니다

🔐
신뢰 정책과 권한 정책
누가 수임할 수 있는지(신뢰)와 수임 후 무엇을 할 수 있는지(권한)를 분리해 설정했습니다

🔁
역할 수임
콘솔 역할 전환과 CLI AssumeRole로 `user` → `assumed-role` 임시 신분 전환을 확인했습니다

✂️
최소 권한
역할에 허용한 리전·버킷 조회만 성공하고 IAM 조회·VPC 생성은 거부되는 것을 확인했습니다


## 코랩에서 실행할 경우

콘솔 대신 코랩에서 **같은 실습 전체(A~E)를 진행**할 수 있습니다. 루트 계정 키로 인증해도 노트북이 실습용 IAM 사용자를 자동으로 만들어 대신 수임하므로, 콘솔에서 역할 전환을 할 수 없는 경우에도 진행할 수 있습니다.

[▶ Google Colab에서 14-1 실습과제(계정 경계와 역할 수임) 시작하기](https://colab.research.google.com/github/bsmkorea1216sj/cloud_architecture/blob/main/public/files/week14/14-1-multi-account-lab.ipynb)

자신의 Drive에 사본을 저장하고 첫 번째 셀부터 실행합니다.

| 가이드 | 코랩 셀 | 내용 |
|---|---|---|
| 태스크 0 | A | 보안 비밀로 인증, 루트 키 여부 판별 |
| 태스크 1 | B | 계정 ID, 로그인 주체 유형, Organizations 상태 |
| 태스크 2 | C-1 | 읽기 전용 역할 생성 (루트 키면 실습용 IAM 사용자도 생성) |
| 태스크 3·4 | C-2 + 해설 | 역할 수임, ARN 비교, 허용 2개·거부 2개 |
| 확인 질문 | D + 해설 | 미션 4문항(3회 재입력), 제출문 자동 생성 |
| 리소스 정리 | E | `RUN_CLEANUP` 체크 후 역할(과 실습용 사용자·키) 삭제 |

> [!WARNING]
> 실습 자격 증명에 `iam:CreateRole`, `iam:PutRolePolicy`, `iam:DeleteRole`, `sts:AssumeRole` 권한이 필요합니다. 루트 키로 실행하면 `iam:CreateUser`, `iam:CreateAccessKey`도 사용합니다. 비용은 발생하지 않지만, 실습 후 반드시 셀 E로 정리합니다. 수업용으로는 루트 키 대신 IAM 사용자 키를 권장합니다.

**보안 비밀 설정**

Colab 왼쪽 **열쇠 아이콘(보안 비밀)** 에서 아래 항목을 추가하고 **노트북 액세스**를 켭니다. 키는 코드에 붙여넣거나 출력하지 않습니다.

| 이름 | 값 |
|---|---|
| `AWS_ACCESS_KEY` | Access Key ID |
| `AWS_SECRET_KEY` | Secret Access Key |
| `AWS_SESSION_TOKEN` | (임시 자격 증명을 쓰는 경우만) Session Token |

**셀 A · 인증 (노트북 첫 코드 셀과 같음)**

```python
REGION = "ap-northeast-2"
%pip -q install -U boto3
import boto3
from botocore.exceptions import ClientError
from google.colab import userdata

def secret(name, required=True):
    try:
        v = userdata.get(name)
    except userdata.SecretNotFoundError:
        if required:
            raise SystemExit(f"❌ 보안 비밀 '{name}' 이 없습니다.") from None
        return None
    return (v or "").strip() or None

session = boto3.Session(
    aws_access_key_id=secret("AWS_ACCESS_KEY"),
    aws_secret_access_key=secret("AWS_SECRET_KEY"),
    aws_session_token=secret("AWS_SESSION_TOKEN", required=False),
    region_name=REGION,
)
ME = session.client("sts").get_caller_identity()
IS_ROOT = ME["Arn"].endswith(":root")   # 루트 키면 C-1에서 실습용 IAM 사용자를 만들어 대신 수임
print("계정:", ME["Account"], "| 주체:", ME["Arn"].split(":")[-1], "| 루트 키:", IS_ROOT)
```

> [!OUTPUT]
> ```
> 계정: 123456789012 | 주체: user/본인이름 | 루트 키: False
> ```

**제출:** 셀 D의 제출문과 셀 E의 `🟢 삭제 확인 완료` 화면을 캡처해 제출합니다.
