---
title: 'AWS Organizations를 활용한 계정 관리 (26)'
week: 14
session: 2
awsServices:
  - AWS Organizations
  - AWS IAM
  - Amazon CloudWatch Logs
learningObjectives:
  - AWS Organizations의 핵심 개념(관리 계정, 루트, OU, 조직 모드)과 다중 계정 환경에서의 역할을 이해할 수 있습니다.
  - SCP(서비스 제어 정책)가 권한을 부여하지 않고 최대 권한을 제한한다는 원리를 판정표로 설명할 수 있습니다.
  - 리전 제한·로그 보호 가드레일을 권한 경계로 적용해 명시적 거부가 관리자 권한보다 우선함을 확인할 수 있습니다.
---

# AWS Organizations를 활용한 계정 관리 (26)

> [!TIP]
> 이 실습에서는 강의자료 **21~22쪽**의 실습과제를 콘솔에서 진행합니다. 강의자료 **16·17장의 SCP**(리전 제한, 로그 삭제 금지)를 하나의 **가드레일 정책**으로 묶고, 이 정책을 IAM 역할의 **권한 경계(Permissions boundary)** 로 걸어 SCP와 같은 동작을 직접 확인합니다. 역할에는 로그 그룹 삭제까지 허용하지만, 가드레일의 Deny 때문에 실제로는 거부되는 것을 봅니다.
>
> **수업 순서**: 콘솔 태스크 0~5 → 확인 질문 → 리소스 정리. 콘솔 대신 코랩으로 진행하려면 맨 끝 **코랩에서 실행할 경우**를 따릅니다. 코랩과 이 가이드는 **같은 정책과 같은 리소스 이름**을 쓰므로 결과가 같습니다.
>
> **예상 시간**: 약 30분 · **비용**: 없음 (IAM 무료, 빈 로그 그룹은 저장 비용 없음)

> [!DOWNLOAD]
> 사전 구축되는 리소스가 없습니다. 콘솔 대신 코랩으로 진행할 때만 아래 노트북을 사용합니다.
> - `14-2-organizations-scp-lab.ipynb` - 코랩 실습 노트북 (맨 끝 **코랩에서 실행할 경우** 참고)
>
> 이 실습에서 만드는 리소스는 IAM 관리형 정책 1개(`CloudArchitect-Lab-SCP-Guardrail`), IAM 역할 1개(`CloudArchitect-Lab-GuardrailRole`), Amazon CloudWatch Logs 로그 그룹 1개(`/cloudarchitect-lab/ca14-2-guardrail-test`)입니다.

> [!CONCEPT] 왜 조직을 직접 만들지 않고 권한 경계로 실습하나요?
>
> 실습 계정에서 **조직을 만들거나 계정을 추가하면 계정 구조가 바뀌어 되돌리기 어렵습니다.** 관리 계정이 되면 그 계정에는 SCP가 적용되지 않는다는 점도 실습을 어렵게 만듭니다. 그래서 SCP와 **같은 평가 원리**를 가진 권한 경계로 가드레일을 체험합니다.
>
> | 구분 | SCP | 권한 경계 (이 실습) |
> |---|---|---|
> | 적용 대상 | 루트·OU·계정 전체 | IAM 사용자·역할 1개 |
> | 관리 위치 | 조직의 관리 계정 | 계정 안의 IAM |
> | 공통점 | **최대 권한만 정함 · 권한을 부여하지 않음 · 명시적 Deny 우선** | ← 같음 |
>
> 최종 권한 = **IAM 정책이 허용한 것 ∩ SCP(가드레일)가 허용한 것**. 어느 한쪽에라도 명시적 Deny가 있으면 거부됩니다.

SCP 가드레일은 실제 기업에서 수백~수천 개 계정을 소수 인원이 통제하는 핵심 수단입니다. 실습에 들어가기 전에 아래 사례를 가드레일 구조와 함께 떠올려 봅니다.

> [!CONCEPT] 빅테크 사례 (강의자료 13쪽·20쪽)
>
> - **Volkswagen Financial Services**: 48개 시장, AWS 계정 **1,600개 이상**을 플랫폼팀 엔지니어 **8명**이 운영합니다. 워크로드 하나를 **개발·통합·사전 운영·운영 4개 계정**으로 나누고 규정 준수·모니터링·감사용 중앙 계정을 따로 둡니다. SCP로 모든 계정을 접근 통제 가이드라인 안에 두고, 관리 계정에서 AWS Config 규칙과 Security Hub를 전 계정에 일괄 적용해 Log4j 취약점을 몇 분 만에 찾아냈습니다. 출처: [AWS 고객 사례](https://aws.amazon.com/solutions/case-studies/volkswagen-financial-services-case-study/)
> - **GE · GoDaddy · Bancolombia**: GE는 Organizations와 SCP로 하향식 거버넌스를 구현하고 사업부가 자기 정책을 관리합니다. GoDaddy는 팀마다 샌드박스·테스트·프로덕션 계정을 주고 모든 계정에 같은 가드레일을 겁니다. Bancolombia는 SCP를 **멤버 계정 관리자도 덮어쓸 수 없는 통제**로 씁니다. 출처: [AWS Organizations 고객 페이지](https://aws.amazon.com/organizations/customers/)
>
> 이 실습은 사례처럼 조직과 계정을 만들지 않고, 계정 1개 안에서 **관리자 권한도 넘지 못하는 가드레일**만 체험합니다. Bancolombia의 "관리자도 우회 불가"를 태스크 4에서 직접 확인합니다.

## 태스크 0: 실습 준비

> [!NOTE]
> 실습을 시작하기 전에 AWS 콘솔 우측 상단에서 현재 리전이 **아시아 태평양(서울) ap-northeast-2**인지 확인하세요. 가드레일은 서울 리전만 허용하고, 태스크 4에서 리전을 **미국 동부(버지니아 북부) us-east-1**로 바꿔 거부를 확인합니다.

### 0.1 콘솔 로그인

1. 수업에서 받은 **IAM 사용자** 계정으로 [AWS Management Console](https://console.aws.amazon.com/)에 로그인합니다.

> [!IMPORTANT]
> **루트 사용자(이메일 주소)로 로그인했다면 태스크 4의 역할 전환을 할 수 없습니다.** AWS는 루트 사용자의 역할 수임을 허용하지 않습니다(`Roles may not be assumed by root accounts`). 관리자 권한이 있는 IAM 사용자로 다시 로그인하거나, 맨 끝 **코랩에서 실행할 경우**로 진행합니다. 코랩 노트북은 루트 키를 감지하면 실습용 IAM 사용자를 자동으로 만들어 대신 수임합니다.

2. 우측 상단 리전 선택기에서 **Asia Pacific (Seoul) ap-northeast-2**를 선택합니다.

### 0.2 CloudShell에서 로그인 주체 확인

3. 콘솔 상단 도구 모음에서 **CloudShell** 아이콘을 선택합니다.

4. CloudShell이 준비되면 다음 명령을 실행합니다.

```bash
aws sts get-caller-identity --query '[Account, Arn]' --output text
```

> [!OUTPUT]
> ```
> 123456789012    arn:aws:iam::123456789012:user/본인이름
> ```

5. 12자리 계정 ID를 메모합니다. 태스크 4에서 사용합니다.

✅ **태스크 완료**: 실습 계정과 로그인 주체(IAM 사용자)를 확인했습니다.

## 태스크 1: 내 계정의 조직 위치 확인 (읽기 전용)

강의자료 **6~12장**의 관리 계정·멤버 계정·루트·OU를 내 계정 기준으로 확인합니다.

6. 상단 검색창에서 `Organizations`를 검색하고 **AWS Organizations**를 선택합니다.

> [!WARNING]
> 화면에 [[Create an organization]] 버튼이 보이면 **누르지 않습니다.** 내 계정이 조직에 속하지 않은 단독 계정이라는 뜻이며, 버튼을 누르면 실습 계정이 관리 계정으로 바뀝니다. 이 실습은 조회만 합니다.

7. 화면 상태에 따라 내 계정의 위치를 판단합니다.

| 화면 | 내 계정 | 의미 |
|---|---|---|
| **AWS accounts** 트리(Root → OU → 계정)가 보임 | 관리 계정 | 루트·OU·SCP를 관리하는 계정 (9·10장) |
| "This account is a member of an organization" 안내 | 멤버 계정 | 관리 계정이 건 SCP가 **최대 권한**으로 적용됨 |
| [[Create an organization]] 버튼 | 단독 계정 | 조직에 속하지 않아 SCP가 적용되지 않음 |
| 권한 오류 | 확인 불가 | 실습 계정에서 흔함. CloudShell로 확인 |

8. CloudShell에서 같은 내용을 명령으로 확인합니다.

```bash
aws organizations describe-organization \
  --query 'Organization.{Id:Id, Master:MasterAccountId, FeatureSet:FeatureSet}' --output table 2>&1 | tail -8
```

> [!OUTPUT]
> ```
> An error occurred (AWSOrganizationsNotInUseException) when calling the DescribeOrganization operation: Your account is not a member of an organization.
> ```
>
> 또는 조직에 속한 경우 `FeatureSet`이 `ALL`(모든 기능 모드, SCP 사용 가능)이나 `CONSOLIDATED_BILLING`(통합 결제 기능 모드, SCP 사용 불가)으로 표시됩니다. 강의자료 **7장**의 두 가지 모드입니다.

✅ **태스크 완료**: 내 계정이 관리·멤버·단독 계정 중 어디에 해당하는지 확인했습니다.

## 태스크 2: 가드레일 정책 만들기

강의자료 **16장**(리전 제한)과 **17장**(로그 삭제 금지) SCP를 하나로 묶습니다. 루트에 기본 연결되는 `FullAWSAccess`도 함께 넣어 "최대 권한의 출발점"을 표현합니다.

9. 상단 검색창에서 `IAM`을 검색하고 왼쪽 메뉴에서 **Policies**를 선택한 뒤 [[Create policy]]를 클릭합니다.

10. **Policy editor**에서 **JSON**을 선택하고 기존 내용을 지운 뒤 다음을 붙여넣습니다.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "FullAWSAccess",
      "Effect": "Allow",
      "Action": "*",
      "Resource": "*"
    },
    {
      "Sid": "DenyOutsideRegion",
      "Effect": "Deny",
      "Action": ["ec2:*", "rds:*"],
      "Resource": "*",
      "Condition": {
        "StringNotEquals": { "aws:RequestedRegion": "ap-northeast-2" }
      }
    },
    {
      "Sid": "DenyDeleteLogs",
      "Effect": "Deny",
      "Action": ["logs:DeleteLogGroup", "logs:DeleteLogStream"],
      "Resource": "*"
    }
  ]
}
```

> [!NOTE]
> 강의자료 16장 원문의 허용 리전은 `us-west-2`이고, 실습은 서울 리전(`ap-northeast-2`)으로 바꿨습니다. 17장 원문에는 `logs:DeleteLogGroup`이 두 번 들어 있어 두 번째를 `logs:DeleteLogStream`으로 바로잡았습니다.

11. [[Next]]를 클릭하고 **Policy name**에 `CloudArchitect-Lab-SCP-Guardrail`을 입력합니다.

12. [[Create policy]]를 클릭합니다.

> [!CONCEPT] 정책 세 문장 읽기
>
> - **FullAWSAccess**: 모든 작업 Allow. 이것만 있으면 아무것도 막지 않습니다
> - **DenyOutsideRegion**: 요청 리전이 서울이 **아니면** EC2·RDS 작업을 거부합니다. S3, IAM 같은 다른 서비스는 대상이 아닙니다
> - **DenyDeleteLogs**: 로그 그룹·로그 스트림 삭제를 어디서든 거부합니다. 감사 기록을 지우지 못하게 하는 대표 가드레일입니다

✅ **태스크 완료**: SCP와 같은 내용의 가드레일 정책을 만들었습니다.

## 태스크 3: 가드레일이 걸린 역할과 테스트 로그 그룹 만들기

### 3.1 역할 생성

13. IAM 왼쪽 메뉴에서 **Roles**를 선택하고 [[Create role]]을 클릭합니다.

14. **Trusted entity type**에서 **AWS account**를 선택하고, **An AWS account**에서 **This account**가 선택된 상태로 [[Next]]를 클릭합니다.

15. **Add permissions** 화면에서는 아무 정책도 선택하지 않고 [[Next]]를 클릭합니다.

16. **Role name**에 `CloudArchitect-Lab-GuardrailRole`을 입력하고 [[Create role]]을 클릭합니다.

### 3.2 권한 경계 설정 (= 이 역할에 SCP를 건다고 생각합니다)

17. Roles 목록에서 `CloudArchitect-Lab-GuardrailRole`을 선택합니다.

18. **Permissions** 탭 아래쪽 **Permissions boundary** 영역에서 [[Set permissions boundary]]를 클릭합니다.

19. 검색창에 `CloudArchitect-Lab-SCP-Guardrail`을 입력해 선택하고 [[Set boundary]]를 클릭합니다.

### 3.3 팀 관리자 권한 추가 (= 멤버 계정 관리자의 IAM 정책)

20. **Permissions** 탭에서 [[Add permissions]] → **Create inline policy**를 선택합니다.

21. **JSON**을 선택하고 다음을 붙여넣습니다. 로그 그룹 **삭제까지 허용**한 것에 주목합니다.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ec2:Describe*",
        "logs:Describe*",
        "logs:CreateLogGroup",
        "logs:DeleteLogGroup",
        "sts:GetCallerIdentity"
      ],
      "Resource": "*"
    }
  ]
}
```

22. [[Next]]를 클릭하고 **Policy name**에 `TeamAdmin`을 입력한 뒤 [[Create policy]]를 클릭합니다.

### 3.4 테스트 로그 그룹 생성 (Amazon CloudWatch Logs)

23. 상단 검색창에서 `CloudWatch`를 검색하고 왼쪽 메뉴에서 **Logs** → **Log groups**를 선택합니다. 리전이 서울인지 확인합니다.

24. [[Create log group]]을 클릭하고 **Log group name**에 `/cloudarchitect-lab/ca14-2-guardrail-test`를 입력한 뒤 [[Create]]를 클릭합니다.

> [!CONCEPT] 지금 역할의 권한 구조
>
> | 작업 | IAM 정책 (TeamAdmin) | 가드레일 (경계) | 예상 |
> |---|---|---|---|
> | 서울 EC2 조회 | Allow | Allow | ✅ 허용 |
> | 버지니아 EC2 조회 | Allow | **Deny** (리전) | ⛔ 거부 |
> | 로그 그룹 조회 | Allow | Allow | ✅ 허용 |
> | 로그 그룹 삭제 | Allow | **Deny** (로그 보호) | ⛔ 거부 |

✅ **태스크 완료**: 가드레일이 걸린 역할과 테스트 로그 그룹을 만들었습니다.

## 태스크 4: 역할 전환으로 가드레일 체험

### 4.1 역할 전환 (Switch role)

25. 콘솔 우측 상단의 계정 이름을 선택하고 [[Switch role]]을 클릭합니다.

26. 다음 값을 입력하고 [[Switch Role]]을 클릭합니다.
   - **Account ID**: 태스크 0에서 메모한 12자리 계정 ID
   - **IAM role name**: `CloudArchitect-Lab-GuardrailRole`
   - **Display name**: `CA14-2-Guardrail`

### 4.2 리전 제한 확인 (16장)

27. 상단 검색창에서 `EC2`를 검색하고 왼쪽 메뉴에서 **Instances**를 선택합니다. 서울 리전에서는 인스턴스 목록(없으면 빈 목록)이 표시됩니다. → **허용**

28. 우측 상단 리전 선택기에서 **US East (N. Virginia) us-east-1**을 선택합니다. 인스턴스 목록 대신 권한 오류가 표시됩니다. → **거부**

> [!OUTPUT]
> ```
> You are not authorized to perform this operation. User: arn:aws:sts::123456789012:assumed-role/CloudArchitect-Lab-GuardrailRole/...
> is not authorized to perform: ec2:DescribeInstances with an explicit deny in a permissions boundary
> ```

> [!NOTE]
> 오류 문구의 **explicit deny in a permissions boundary**가 핵심입니다. IAM 정책(TeamAdmin)은 `ec2:Describe*`를 허용했지만, 경계(가드레일)의 명시적 Deny가 우선했습니다. 실제 SCP였다면 `explicit deny in a service control policy`로 표시됩니다. 콘솔 화면 문구는 서비스마다 조금 다를 수 있습니다.

29. 리전 선택기에서 다시 **Asia Pacific (Seoul) ap-northeast-2**를 선택합니다.

### 4.3 로그 보호 확인 (17장)

30. CloudWatch → **Logs** → **Log groups**에서 `/cloudarchitect-lab/ca14-2-guardrail-test`가 보이는지 확인합니다. → 조회 **허용**

31. 로그 그룹을 선택하고 [[Actions]] → **Delete log group(s)** → [[Delete]]를 클릭합니다. 권한 오류가 표시되고 로그 그룹이 그대로 남습니다. → 삭제 **거부**

> [!IMPORTANT]
> 이 역할은 IAM 정책에서 `logs:DeleteLogGroup`을 **허용**받았습니다. 그래도 삭제되지 않는 이유는 가드레일의 `DenyDeleteLogs` 때문입니다. **관리자가 스스로 권한을 줘도 가드레일은 넘을 수 없다** — Bancolombia가 SCP를 쓰는 이유입니다.

### 4.4 원래 신분으로 돌아가기

32. 콘솔 우측 상단의 `CA14-2-Guardrail`을 선택하고 [[Switch back]]을 클릭합니다.

✅ **태스크 완료**: 허용 2개(서울 EC2 조회, 로그 그룹 조회)와 거부 2개(버지니아 EC2 조회, 로그 그룹 삭제)를 확인했습니다.

## 태스크 5: CloudShell에서 SCP 판정표 만들기 (선택)

강의자료 **22쪽**의 판정표를 IAM 정책 시뮬레이터로 직접 만듭니다. 리소스를 만들지 않고 판정만 합니다. 코랩 셀 C와 같은 내용입니다.

> [!IMPORTANT]
> 4.4에서 **원래 신분으로 돌아온 뒤** CloudShell을 사용합니다.

33. 가드레일과 두 가지 신원 정책(관리자, S3 읽기 전용)을 파일로 만듭니다.

```bash
aws iam get-policy-version \
  --policy-arn arn:aws:iam::$(aws sts get-caller-identity --query Account --output text):policy/CloudArchitect-Lab-SCP-Guardrail \
  --version-id v1 --query PolicyVersion.Document --output json > guardrail.json
echo '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"*","Resource":"*"}]}' > admin.json
echo '{"Version":"2012-10-17","Statement":[{"Effect":"Allow","Action":"s3:List*","Resource":"*"}]}' > s3read.json
```

34. 판정 함수를 만들고 다섯 가지 경우를 판정합니다.

```bash
judge() {  # 사용법: judge <신원정책파일> <작업> <리전>
  aws iam simulate-custom-policy \
    --policy-input-list "file://$1" \
    --permissions-boundary-policy-input-list file://guardrail.json \
    --action-names "$2" \
    --context-entries "ContextKeyName=aws:RequestedRegion,ContextKeyValues=$3,ContextKeyType=string" \
    --query 'EvaluationResults[0].EvalDecision' --output text
}
printf "%-8s %-36s %s\n" 관리자  "ec2:RunInstances @ ap-northeast-2" "$(judge admin.json ec2:RunInstances ap-northeast-2)"
printf "%-8s %-36s %s\n" 관리자  "ec2:RunInstances @ us-east-1"      "$(judge admin.json ec2:RunInstances us-east-1)"
printf "%-8s %-36s %s\n" 관리자  "logs:DeleteLogGroup"               "$(judge admin.json logs:DeleteLogGroup ap-northeast-2)"
printf "%-8s %-36s %s\n" 관리자  "s3:CreateBucket @ us-east-1"       "$(judge admin.json s3:CreateBucket us-east-1)"
printf "%-8s %-36s %s\n" S3읽기  "ec2:RunInstances @ ap-northeast-2" "$(judge s3read.json ec2:RunInstances ap-northeast-2)"
```

> [!OUTPUT]
> ```
> 관리자  ec2:RunInstances @ ap-northeast-2    allowed
> 관리자  ec2:RunInstances @ us-east-1         explicitDeny
> 관리자  logs:DeleteLogGroup                  explicitDeny
> 관리자  s3:CreateBucket @ us-east-1          allowed
> S3읽기  ec2:RunInstances @ ap-northeast-2    implicitDeny
> ```

35. 실습 파일을 지웁니다.

```bash
rm -f guardrail.json admin.json s3read.json
```

> [!TROUBLESHOOTING]
> - `NoSuchEntity`: 태스크 2의 정책 이름이 정확한지 확인합니다. 정책을 수정해 버전이 바뀌었다면 `--version-id`를 `v2` 등으로 바꿉니다
> - `AccessDenied ... iam:SimulateCustomPolicy`: 로그인한 IAM 사용자에게 시뮬레이터 권한이 없습니다. 코랩 셀 C로 진행하거나 담당 교수에게 확인합니다

✅ **태스크 완료**: 가드레일 판정표를 만들었습니다.

## 결과 해석 — SCP 판정 읽는 법

강의자료 **22쪽**의 해설입니다. AWS는 요청 하나를 다음 순서로 판정합니다.

```
① 어느 정책이든 명시적 Deny가 있나?        예 → ⛔ explicitDeny
② SCP(가드레일)가 이 작업을 Allow하나?     아니오 → 🚫 implicitDeny
③ IAM 정책이 이 작업을 Allow하나?          아니오 → 🚫 implicitDeny
④ 모두 통과                                → ✅ allowed
```

| 신원 | 작업 @ 리전 | 근거 | 판정 |
|---|---|---|---|
| 관리자 | `ec2:RunInstances` @ 서울 | 모두 Allow | `allowed` |
| 관리자 | `ec2:RunInstances` @ us-east-1 | 16장 리전 제한 Deny | `explicitDeny` |
| 관리자 | `logs:DeleteLogGroup` | 17장 로그 보호 Deny | `explicitDeny` |
| 관리자 | `s3:CreateBucket` @ us-east-1 | S3는 리전 제한 대상 아님 | `allowed` |
| S3 읽기 | `ec2:RunInstances` @ 서울 | 가드레일은 Allow지만 **IAM 정책에 없음** | `implicitDeny` |

마지막 줄이 핵심입니다. 가드레일이 `Allow *`여도 IAM 정책이 허용하지 않으면 거부됩니다. **SCP는 권한을 주는 정책이 아니라 최대치를 정하는 정책**입니다.

### 확인 질문

정리하기 전에 다음 질문에 답해 봅니다. 답은 아래에 있습니다. 코랩 셀 E의 미션과 같은 문항입니다.

1. SCP는 권한을 '부여'하나요, '최대치를 제한'하나요?
2. 관리자(`Allow *`)가 us-east-1에서 `ec2:RunInstances`를 할 때 판정은?
3. AWS Organizations 계층 구조의 맨 위, OU들을 담는 최상위 컨테이너의 이름은?
4. Volkswagen Financial Services는 워크로드 하나를 몇 개의 계정으로 나눴나요?

> [!NOTE]
> **정답**: ① 제한 ② `explicitDeny` (명시적 거부) ③ 루트(Root) ④ 4개 (개발·통합·사전 운영·운영)

## 리소스 정리

> [!WARNING]
> 실습 완료 후 아래 순서대로 삭제합니다. **로그 그룹은 가드레일 역할로는 지울 수 없으므로** 반드시 원래 신분(IAM 사용자)으로 삭제합니다. 정책은 역할의 경계에서 빠진 뒤에 삭제할 수 있으므로 역할을 먼저 지웁니다.

36. 콘솔 우측 상단 표시가 원래 사용자 이름인지 확인합니다. 역할로 전환된 상태라면 [[Switch back]]을 클릭합니다.

37. CloudWatch → **Logs** → **Log groups**에서 `/cloudarchitect-lab/ca14-2-guardrail-test`를 선택하고 [[Actions]] → **Delete log group(s)** → [[Delete]]를 클릭합니다.

38. IAM → **Roles**에서 `CloudArchitect-Lab-GuardrailRole`을 선택하고 [[Delete]]를 클릭한 뒤, 확인 필드에 역할 이름을 입력하고 [[Delete]]를 클릭합니다.

39. IAM → **Policies**에서 `CloudArchitect-Lab-SCP-Guardrail`을 검색해 선택하고 [[Actions]] → **Delete**를 선택한 뒤, 확인 필드에 정책 이름을 입력하고 [[Delete]]를 클릭합니다.

40. Roles, Policies 검색창에 `CloudArchitect-Lab`을 입력해 실습 리소스가 남아 있지 않은지 확인합니다. 코랩 방식으로 진행했다면 **Users**에서 `CloudArchitect-Lab-StudentUser`도 남아 있지 않은지 확인합니다.

✅ **리소스 정리 완료**: 로그 그룹, 역할, 가드레일 정책이 삭제되었습니다.

## 💡 핵심 포인트 정리

🌳
조직 구조
관리 계정·멤버 계정·단독 계정과 조직 모드(모든 기능 / 통합 결제)를 내 계정 기준으로 확인했습니다

🛡️
가드레일 = 최대 권한
SCP와 권한 경계는 권한을 주지 않고 넘을 수 없는 상한선만 정한다는 것을 판정표로 확인했습니다

⛔
명시적 Deny 우선
IAM 정책이 허용한 다른 리전 EC2 조회와 로그 그룹 삭제가 가드레일의 Deny로 거부되는 것을 확인했습니다

🏢
대규모 운영
Volkswagen FS, GE, GoDaddy, Bancolombia가 같은 원리로 수많은 계정을 소수 인원으로 통제한다는 것을 연결했습니다


## 코랩에서 실행할 경우

콘솔 대신 코랩에서 **같은 실습 전체(A~F)를 진행**할 수 있습니다. 루트 계정 키로 인증해도 노트북이 실습용 IAM 사용자를 자동으로 만들어 대신 수임하므로, 콘솔에서 역할 전환을 할 수 없는 경우에도 진행할 수 있습니다.

[▶ Google Colab에서 14-2 실습과제(SCP 가드레일 평가와 체험) 시작하기](https://colab.research.google.com/github/bsmkorea1216sj/cloud_architecture/blob/main/public/files/week14/14-2-organizations-scp-lab.ipynb)

자신의 Drive에 사본을 저장하고 첫 번째 셀부터 실행합니다.

| 가이드 | 코랩 셀 | 내용 |
|---|---|---|
| 태스크 0 | A | 보안 비밀로 인증, 루트 키 여부 판별 |
| 태스크 1 | B | 조직 조회: 관리·멤버·단독 계정, 조직 모드 (관리 계정이면 OU 트리·SCP 목록) |
| 태스크 5 + 결과 해석 | C | 정책 시뮬레이터로 SCP 판정표 7가지 경우 |
| 태스크 2·3 | D-1 | 가드레일 정책, 권한 경계 역할, 테스트 로그 그룹 생성 (루트 키면 실습용 IAM 사용자도 생성) |
| 태스크 4 | D-2 | 역할 수임 후 서울/버지니아 EC2 조회, 로그 그룹 조회/삭제 확인 |
| 확인 질문 | E + 해설 | 미션 4문항(3회 재입력), 제출문 자동 생성 |
| 리소스 정리 | F | `RUN_CLEANUP` 체크 후 로그 그룹·역할·정책(과 실습용 사용자·키) 삭제 |

> [!WARNING]
> 실습 자격 증명에 `iam:CreatePolicy`, `iam:CreateRole`, `iam:PutRolePolicy`, `iam:SimulateCustomPolicy`, `logs:CreateLogGroup`, 삭제 권한, `sts:AssumeRole` 권한이 필요합니다. 루트 키로 실행하면 `iam:CreateUser`, `iam:CreateAccessKey`도 사용합니다. 노트북은 **조직을 만들거나 바꾸지 않고 조회만** 합니다. 비용은 발생하지 않지만, 실습 후 반드시 셀 F로 정리합니다. 수업용으로는 루트 키 대신 IAM 사용자 키를 권장합니다.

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
IS_ROOT = ME["Arn"].endswith(":root")   # 루트 키면 D-1에서 실습용 IAM 사용자를 만들어 대신 수임
print("계정:", ME["Account"], "| 주체:", ME["Arn"].split(":")[-1], "| 루트 키:", IS_ROOT)
```

> [!OUTPUT]
> ```
> 계정: 123456789012 | 주체: user/본인이름 | 루트 키: False
> ```

**제출:** 셀 E의 제출문과 셀 F의 `🟢 삭제 확인 완료` 화면을 캡처해 제출합니다.
