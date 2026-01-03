/**
 * Multi-Agent Development System Types
 *
 * 각 에이전트의 역할과 인터페이스를 정의합니다.
 */

export enum AgentType {
  ORCHESTRATOR = 'orchestrator',
  REQUIREMENT_ANALYZER = 'requirement-analyzer',
  DB_DESIGNER = 'db-designer',
  BACKEND_DEV = 'backend-dev',
  BACKEND_UNIT_TESTER = 'backend-unit-tester',
  API_INTEGRATION_TESTER = 'api-integration-tester',
  FRONTEND_DEV = 'frontend-dev',
  FRONTEND_COMPONENT_TESTER = 'frontend-component-tester',
}

export enum AgentStatus {
  IDLE = 'idle',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  WAITING = 'waiting',
}

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

/**
 * 에이전트 간 전달되는 메시지
 */
export interface AgentMessage {
  id: string;
  from: AgentType;
  to: AgentType | AgentType[];
  timestamp: Date;
  content: any;
  metadata?: Record<string, any>;
}

/**
 * 에이전트가 수행하는 작업
 */
export interface AgentTask {
  id: string;
  type: string;
  description: string;
  priority: TaskPriority;
  status: AgentStatus;
  assignedTo?: AgentType;
  dependencies?: string[]; // task IDs
  input?: any;
  output?: any;
  createdAt: Date;
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
}

/**
 * 에이전트 실행 결과
 */
export interface AgentResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  metadata?: Record<string, any>;
  logs?: string[];
}

/**
 * 기본 에이전트 인터페이스
 */
export interface IAgent {
  type: AgentType;
  name: string;
  description: string;
  status: AgentStatus;

  /**
   * 에이전트 초기화
   */
  initialize(): Promise<void>;

  /**
   * 작업 실행
   */
  execute(task: AgentTask): Promise<AgentResult>;

  /**
   * 다른 에이전트로부터 메시지 수신
   */
  receiveMessage(message: AgentMessage): Promise<void>;

  /**
   * 다른 에이전트에게 메시지 전송
   */
  sendMessage(to: AgentType | AgentType[], content: any): Promise<void>;

  /**
   * 에이전트 종료 및 정리
   */
  cleanup(): Promise<void>;
}

/**
 * Orchestrator 전용 인터페이스
 */
export interface IOrchestrator extends IAgent {
  /**
   * 전체 파이프라인 실행
   */
  executePipeline(requirement: string): Promise<AgentResult>;

  /**
   * 작업 분배
   */
  distributeTask(task: AgentTask): Promise<void>;

  /**
   * 파이프라인 상태 조회
   */
  getPipelineStatus(): PipelineStatus;
}

/**
 * 파이프라인 상태
 */
export interface PipelineStatus {
  id: string;
  status: AgentStatus;
  currentPhase: string;
  tasks: AgentTask[];
  startedAt: Date;
  estimatedCompletion?: Date;
  progress: number; // 0-100
}

/**
 * 요구사항 분석 결과
 */
export interface RequirementAnalysis {
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  constraints: string[];
  assumptions: string[];
  risks: string[];
  estimatedEffort: string;
  suggestedTechStack: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    infrastructure?: string[];
  };
}

/**
 * DB 설계 결과
 */
export interface DatabaseDesign {
  entities: Entity[];
  relationships: Relationship[];
  indexes: Index[];
  migrations: string[];
  erd?: string; // ERD diagram as text/mermaid
}

export interface Entity {
  name: string;
  tableName: string;
  columns: Column[];
  primaryKey: string[];
  uniqueConstraints?: string[][];
}

export interface Column {
  name: string;
  type: string;
  nullable: boolean;
  default?: any;
  comment?: string;
}

export interface Relationship {
  from: string;
  to: string;
  type: 'one-to-one' | 'one-to-many' | 'many-to-one' | 'many-to-many';
  foreignKey: string;
}

export interface Index {
  name: string;
  table: string;
  columns: string[];
  unique: boolean;
}

/**
 * 백엔드 개발 결과
 */
export interface BackendDevelopment {
  apis: APIEndpoint[];
  models: string[];
  services: string[];
  controllers: string[];
  middleware: string[];
  files: GeneratedFile[];
}

export interface APIEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  description: string;
  requestBody?: any;
  responseBody?: any;
  authentication?: boolean;
}

export interface GeneratedFile {
  path: string;
  content: string;
  type: 'model' | 'service' | 'controller' | 'middleware' | 'test' | 'component' | 'other';
}

/**
 * 테스트 결과
 */
export interface TestResult {
  passed: number;
  failed: number;
  skipped: number;
  coverage?: number;
  duration: number;
  failures: TestFailure[];
  logs: string[];
}

export interface TestFailure {
  testName: string;
  error: string;
  stackTrace?: string;
}

/**
 * 프론트엔드 개발 결과
 */
export interface FrontendDevelopment {
  components: Component[];
  pages: string[];
  styles: string[];
  routes: Route[];
  files: GeneratedFile[];
}

export interface Component {
  name: string;
  path: string;
  props?: Record<string, string>;
  dependencies?: string[];
}

export interface Route {
  path: string;
  component: string;
  protected?: boolean;
}
