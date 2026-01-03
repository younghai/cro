# Multi-Agent Development System

Claude Code 서브에이전트를 이용한 멀티 에이전트 개발 시스템입니다. 전체 개발 프로세스를 자동화하고, 요구사항 분석부터 테스트까지 완전한 파이프라인을 제공합니다.

## 개요

이 시스템은 8개의 전문화된 에이전트로 구성되어 있으며, 각 에이전트는 개발 프로세스의 특정 단계를 담당합니다:

1. **Orchestrator** - 파이프라인 조율
2. **Requirement Analyzer** - 요구사항 분석
3. **DB Designer** - 데이터베이스 설계
4. **Backend Developer** - 백엔드 개발
5. **Backend Unit Tester** - 백엔드 단위 테스트
6. **API Integration Tester** - API 통합 테스트
7. **Frontend Developer** - 프론트엔드 개발
8. **Frontend Component Tester** - 프론트엔드 컴포넌트 테스트

## 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                    Orchestrator Agent                        │
│                  (파이프라인 조율 및 관리)                    │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Requirement  │     │      DB      │     │   Backend    │
│   Analyzer   │────▶│   Designer   │────▶│  Developer   │
└──────────────┘     └──────────────┘     └──────────────┘
                                                  │
                          ┌───────────────────────┼───────────────────────┐
                          ▼                       ▼                       ▼
                   ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
                   │   Backend    │     │     API      │     │   Frontend   │
                   │Unit Tester   │     │ Integration  │     │  Developer   │
                   │              │     │   Tester     │     │              │
                   └──────────────┘     └──────────────┘     └──────────────┘
                                                                     │
                                                                     ▼
                                                            ┌──────────────┐
                                                            │   Frontend   │
                                                            │  Component   │
                                                            │   Tester     │
                                                            └──────────────┘
```

## 디렉토리 구조

```
src/agents/
├── types.ts                           # 공통 타입 정의
├── BaseAgent.ts                       # 기본 에이전트 클래스
├── OrchestratorAgent.ts              # 파이프라인 조율 에이전트
├── RequirementAnalyzerAgent.ts       # 요구사항 분석 에이전트
├── DbDesignerAgent.ts                # DB 설계 에이전트
├── BackendDevAgent.ts                # 백엔드 개발 에이전트
├── BackendUnitTesterAgent.ts         # 백엔드 단위 테스트 에이전트
├── ApiIntegrationTesterAgent.ts      # API 통합 테스트 에이전트
├── FrontendDevAgent.ts               # 프론트엔드 개발 에이전트
├── FrontendComponentTesterAgent.ts   # 프론트엔드 컴포넌트 테스트 에이전트
├── AgentFactory.ts                   # 에이전트 팩토리
├── index.ts                          # 메인 진입점
├── example.ts                        # 사용 예제
└── README.md                         # 문서
```

## 설치 및 설정

### 사전 요구사항

- Node.js 16+
- TypeScript 4.5+

### 설치

```bash
npm install
```

## 사용법

### 1. 전체 파이프라인 실행

```typescript
import { AgentFactory } from './agents';

async function main() {
  // 팩토리 인스턴스 생성
  const factory = AgentFactory.getInstance();

  // 모든 에이전트 초기화
  const orchestrator = await factory.createAllAgents();

  // 요구사항 정의
  const requirement = `
    사용자 인증 시스템을 갖춘 블로그 플랫폼을 개발해주세요.
    기능:
    - 사용자 회원가입 및 로그인
    - 블로그 포스트 CRUD
    - 댓글 기능
  `;

  // 파이프라인 실행
  const result = await orchestrator.executePipeline(requirement);

  if (result.success) {
    console.log('개발 완료!', result.data);
  }

  // 정리
  await factory.cleanupAll();
}

main();
```

### 2. 개별 에이전트 사용

```typescript
import { AgentFactory, AgentType } from './agents';

async function analyzeRequirement() {
  const factory = AgentFactory.getInstance();

  // 요구사항 분석 에이전트만 생성
  const analyzer = await factory.createAgent(AgentType.REQUIREMENT_ANALYZER);

  const task = {
    id: 'task-1',
    type: 'analyze',
    description: 'Analyze requirements',
    priority: 'high',
    status: 'pending',
    input: {
      requirement: 'Build a todo app'
    },
    createdAt: new Date(),
  };

  const result = await analyzer.execute(task);
  console.log('분석 결과:', result.data);

  await factory.cleanupAll();
}
```

### 3. 예제 실행

```bash
# 전체 파이프라인 실행
npm run example:full

# 개별 에이전트 실행
npm run example:individual

# 에이전트 상태 모니터링
npm run example:monitor
```

또는 직접 실행:

```bash
ts-node src/agents/example.ts full
ts-node src/agents/example.ts individual
ts-node src/agents/example.ts monitor
```

## 에이전트 상세 설명

### 1. Orchestrator Agent

**역할**: 전체 파이프라인을 조율하고 각 에이전트 간의 작업 흐름을 관리합니다.

**주요 기능**:
- 파이프라인 실행 및 관리
- 작업 분배 및 스케줄링
- 에이전트 간 메시지 전달
- 진행 상황 모니터링

**API**:
```typescript
executePipeline(requirement: string): Promise<AgentResult>
distributeTask(task: AgentTask): Promise<void>
getPipelineStatus(): PipelineStatus
```

### 2. Requirement Analyzer Agent

**역할**: 사용자 요구사항을 분석하고 기능/비기능 요구사항으로 분류합니다.

**출력**:
- 기능 요구사항 목록
- 비기능 요구사항 목록
- 제약사항 및 가정
- 리스크 분석
- 기술 스택 제안
- 작업량 추정

### 3. DB Designer Agent

**역할**: 요구사항을 바탕으로 데이터베이스 스키마를 설계합니다.

**출력**:
- Entity 정의
- Relationship 정의
- Index 정의
- 마이그레이션 SQL
- ERD 다이어그램 (Mermaid)

### 4. Backend Developer Agent

**역할**: API, 모델, 서비스 레이어 등 백엔드 코드를 생성합니다.

**생성 파일**:
- Models (데이터 모델)
- Services (비즈니스 로직)
- Controllers (API 엔드포인트)
- Middleware (인증, 에러 처리 등)
- API 문서

### 5. Backend Unit Tester Agent

**역할**: 백엔드 코드에 대한 단위 테스트를 생성하고 실행합니다.

**테스트 범위**:
- Service 단위 테스트
- Controller 단위 테스트
- 유효성 검사 테스트
- 에러 처리 테스트

### 6. API Integration Tester Agent

**역할**: API 엔드포인트에 대한 통합 테스트를 생성하고 실행합니다.

**테스트 범위**:
- HTTP 메서드별 테스트 (GET, POST, PUT, DELETE)
- 인증/인가 테스트
- 에러 상태 코드 테스트
- 요청/응답 검증

### 7. Frontend Developer Agent

**역할**: React 컴포넌트, 페이지, 라우팅 등 프론트엔드 코드를 생성합니다.

**생성 파일**:
- Components (재사용 가능한 컴포넌트)
- Pages (페이지 컴포넌트)
- Routes (라우팅 설정)
- API Service (백엔드 통신)
- Styles (CSS)

### 8. Frontend Component Tester Agent

**역할**: React 컴포넌트에 대한 테스트를 생성하고 실행합니다.

**테스트 범위**:
- 렌더링 테스트
- Props 테스트
- 사용자 인터랙션 테스트
- 접근성 테스트

## 파이프라인 실행 흐름

```
1. 요구사항 입력
   ↓
2. Requirement Analyzer
   - 요구사항 분석
   - 기능/비기능 요구사항 도출
   ↓
3. DB Designer
   - 엔티티 설계
   - 관계 정의
   - 마이그레이션 생성
   ↓
4. Backend Developer
   - API 엔드포인트 생성
   - 비즈니스 로직 구현
   - 미들웨어 생성
   ↓
5. Backend Unit Tester
   - 단위 테스트 생성
   - 테스트 실행
   ↓
6. API Integration Tester
   - 통합 테스트 생성
   - API 테스트 실행
   ↓
7. Frontend Developer
   - 컴포넌트 생성
   - 페이지 생성
   - 라우팅 설정
   ↓
8. Frontend Component Tester
   - 컴포넌트 테스트 생성
   - 테스트 실행
   ↓
9. 결과 반환
```

## 타입 정의

### AgentType

```typescript
enum AgentType {
  ORCHESTRATOR = 'orchestrator',
  REQUIREMENT_ANALYZER = 'requirement-analyzer',
  DB_DESIGNER = 'db-designer',
  BACKEND_DEV = 'backend-dev',
  BACKEND_UNIT_TESTER = 'backend-unit-tester',
  API_INTEGRATION_TESTER = 'api-integration-tester',
  FRONTEND_DEV = 'frontend-dev',
  FRONTEND_COMPONENT_TESTER = 'frontend-component-tester',
}
```

### AgentTask

```typescript
interface AgentTask {
  id: string;
  type: string;
  description: string;
  priority: TaskPriority;
  status: AgentStatus;
  assignedTo?: AgentType;
  dependencies?: string[];
  input?: any;
  output?: any;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
}
```

### AgentResult

```typescript
interface AgentResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  metadata?: Record<string, any>;
  logs?: string[];
}
```

## 확장 가이드

### 새 에이전트 추가

1. `BaseAgent`를 상속하는 새 클래스 생성
2. 필수 메서드 구현:
   - `onInitialize()`
   - `onExecute()`
3. `AgentType`에 새 타입 추가
4. `AgentFactory`에 등록

```typescript
import { BaseAgent } from './BaseAgent';
import { AgentType, AgentTask, AgentResult } from './types';

export class MyCustomAgent extends BaseAgent {
  constructor() {
    super(
      AgentType.MY_CUSTOM_AGENT,
      'My Custom Agent',
      '설명'
    );
  }

  protected async onInitialize(): Promise<void> {
    // 초기화 로직
  }

  protected async onExecute(task: AgentTask): Promise<AgentResult> {
    // 실행 로직
    return this.success(result);
  }
}
```

## 베스트 프랙티스

1. **에러 처리**: 모든 에이전트는 예외를 적절히 처리하고 `AgentResult`로 반환해야 합니다.

2. **로깅**: `this.log()`를 사용하여 작업 진행 상황을 기록합니다.

3. **작업 분리**: 각 에이전트는 단일 책임 원칙을 따라야 합니다.

4. **의존성 관리**: 작업 간 의존성은 `dependencies` 필드로 명시합니다.

5. **정리**: 에이전트 사용 후 반드시 `cleanup()`을 호출합니다.

## 트러블슈팅

### 에이전트가 초기화되지 않음

```typescript
// 해결: 명시적으로 initialize() 호출
await agent.initialize();
```

### 파이프라인 실행 중 멈춤

```typescript
// 해결: 파이프라인 상태 확인
const status = orchestrator.getPipelineStatus();
console.log('Current phase:', status.currentPhase);
console.log('Progress:', status.progress);
```

### 메모리 누수

```typescript
// 해결: 사용 후 항상 정리
try {
  await orchestrator.executePipeline(requirement);
} finally {
  await factory.cleanupAll();
}
```

## 성능 최적화

1. **병렬 처리**: 독립적인 작업은 병렬로 실행
2. **캐싱**: 반복되는 분석 결과 캐싱
3. **스트리밍**: 큰 결과물은 스트리밍 방식으로 전달
4. **리소스 제한**: 동시 실행 에이전트 수 제한

## 라이선스

MIT

## 기여

Pull Request를 환영합니다!

## 작성자

Multi-Agent Development System Team

## 버전

1.0.0
