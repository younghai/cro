/**
 * OrchestratorAgent - 파이프라인 조율 에이전트
 *
 * 전체 개발 프로세스를 관리하고 각 에이전트 간의 작업을 조율합니다.
 */

import { BaseAgent } from './BaseAgent';
import {
  AgentType,
  AgentTask,
  AgentResult,
  AgentStatus,
  TaskPriority,
  IOrchestrator,
  PipelineStatus,
  AgentMessage,
} from './types';

export class OrchestratorAgent extends BaseAgent implements IOrchestrator {
  private agents: Map<AgentType, BaseAgent> = new Map();
  private currentPipeline: PipelineStatus | null = null;
  private taskQueue: AgentTask[] = [];

  constructor() {
    super(
      AgentType.ORCHESTRATOR,
      'Orchestrator Agent',
      '파이프라인을 조율하고 에이전트 간 작업을 관리합니다'
    );
  }

  protected async onInitialize(): Promise<void> {
    this.log('Orchestrator initialized - ready to manage pipeline');
  }

  protected async onExecute(task: AgentTask): Promise<AgentResult> {
    // Orchestrator는 일반적으로 executePipeline을 통해 작업을 수행
    return this.failure('Use executePipeline method for orchestration');
  }

  /**
   * 에이전트 등록
   */
  registerAgent(agent: BaseAgent): void {
    this.agents.set(agent.type, agent);
    this.log(`Registered agent: ${agent.name}`);
  }

  /**
   * 전체 파이프라인 실행
   */
  async executePipeline(requirement: string): Promise<AgentResult> {
    this.log(`Starting pipeline execution for requirement: ${requirement}`);

    const pipelineId = `pipeline-${Date.now()}`;
    this.currentPipeline = {
      id: pipelineId,
      status: AgentStatus.RUNNING,
      currentPhase: 'initialization',
      tasks: [],
      startedAt: new Date(),
      progress: 0,
    };

    try {
      // 1단계: 요구사항 분석
      this.currentPipeline.currentPhase = 'requirement-analysis';
      this.currentPipeline.progress = 10;
      const analysisTask = this.createTask(
        AgentType.REQUIREMENT_ANALYZER,
        'analyze-requirements',
        '요구사항 분석',
        TaskPriority.CRITICAL,
        { requirement }
      );
      const analysisResult = await this.executeAgentTask(analysisTask);
      if (!analysisResult.success) {
        throw new Error(`Requirement analysis failed: ${analysisResult.error}`);
      }

      // 2단계: DB 설계
      this.currentPipeline.currentPhase = 'database-design';
      this.currentPipeline.progress = 25;
      const dbDesignTask = this.createTask(
        AgentType.DB_DESIGNER,
        'design-database',
        'DB 설계',
        TaskPriority.HIGH,
        { analysis: analysisResult.data }
      );
      const dbDesignResult = await this.executeAgentTask(dbDesignTask);
      if (!dbDesignResult.success) {
        throw new Error(`Database design failed: ${dbDesignResult.error}`);
      }

      // 3단계: 백엔드 개발
      this.currentPipeline.currentPhase = 'backend-development';
      this.currentPipeline.progress = 40;
      const backendDevTask = this.createTask(
        AgentType.BACKEND_DEV,
        'develop-backend',
        '백엔드 개발',
        TaskPriority.HIGH,
        {
          analysis: analysisResult.data,
          dbDesign: dbDesignResult.data,
        }
      );
      const backendDevResult = await this.executeAgentTask(backendDevTask);
      if (!backendDevResult.success) {
        throw new Error(`Backend development failed: ${backendDevResult.error}`);
      }

      // 4단계: 백엔드 단위 테스트
      this.currentPipeline.currentPhase = 'backend-unit-testing';
      this.currentPipeline.progress = 55;
      const backendTestTask = this.createTask(
        AgentType.BACKEND_UNIT_TESTER,
        'test-backend-units',
        '백엔드 단위 테스트',
        TaskPriority.HIGH,
        { backendCode: backendDevResult.data }
      );
      const backendTestResult = await this.executeAgentTask(backendTestTask);
      if (!backendTestResult.success) {
        this.log(`Warning: Backend unit tests failed: ${backendTestResult.error}`);
      }

      // 5단계: API 통합 테스트
      this.currentPipeline.currentPhase = 'api-integration-testing';
      this.currentPipeline.progress = 65;
      const apiTestTask = this.createTask(
        AgentType.API_INTEGRATION_TESTER,
        'test-api-integration',
        'API 통합 테스트',
        TaskPriority.HIGH,
        { backend: backendDevResult.data }
      );
      const apiTestResult = await this.executeAgentTask(apiTestTask);
      if (!apiTestResult.success) {
        this.log(`Warning: API integration tests failed: ${apiTestResult.error}`);
      }

      // 6단계: 프론트엔드 개발
      this.currentPipeline.currentPhase = 'frontend-development';
      this.currentPipeline.progress = 75;
      const frontendDevTask = this.createTask(
        AgentType.FRONTEND_DEV,
        'develop-frontend',
        '프론트엔드 개발',
        TaskPriority.HIGH,
        {
          analysis: analysisResult.data,
          apis: backendDevResult.data?.apis,
        }
      );
      const frontendDevResult = await this.executeAgentTask(frontendDevTask);
      if (!frontendDevResult.success) {
        throw new Error(`Frontend development failed: ${frontendDevResult.error}`);
      }

      // 7단계: 프론트엔드 컴포넌트 테스트
      this.currentPipeline.currentPhase = 'frontend-component-testing';
      this.currentPipeline.progress = 90;
      const frontendTestTask = this.createTask(
        AgentType.FRONTEND_COMPONENT_TESTER,
        'test-frontend-components',
        '프론트엔드 컴포넌트 테스트',
        TaskPriority.MEDIUM,
        { frontendCode: frontendDevResult.data }
      );
      const frontendTestResult = await this.executeAgentTask(frontendTestTask);
      if (!frontendTestResult.success) {
        this.log(`Warning: Frontend component tests failed: ${frontendTestResult.error}`);
      }

      // 파이프라인 완료
      this.currentPipeline.status = AgentStatus.COMPLETED;
      this.currentPipeline.currentPhase = 'completed';
      this.currentPipeline.progress = 100;

      this.log('Pipeline execution completed successfully');

      return this.success({
        pipelineId,
        requirement,
        results: {
          analysis: analysisResult.data,
          dbDesign: dbDesignResult.data,
          backend: backendDevResult.data,
          backendTests: backendTestResult.data,
          apiTests: apiTestResult.data,
          frontend: frontendDevResult.data,
          frontendTests: frontendTestResult.data,
        },
      });
    } catch (error) {
      if (this.currentPipeline) {
        this.currentPipeline.status = AgentStatus.FAILED;
      }
      const errorMessage = error instanceof Error ? error.message : String(error);
      this.log(`Pipeline execution failed: ${errorMessage}`);
      return this.failure(errorMessage);
    }
  }

  /**
   * 작업 분배
   */
  async distributeTask(task: AgentTask): Promise<void> {
    this.log(`Distributing task: ${task.description}`);

    if (!task.assignedTo) {
      throw new Error('Task must have an assigned agent');
    }

    const agent = this.agents.get(task.assignedTo);
    if (!agent) {
      throw new Error(`Agent not found: ${task.assignedTo}`);
    }

    this.taskQueue.push(task);

    // 메시지를 통해 에이전트에 작업 전달
    await this.sendMessage(task.assignedTo, {
      type: 'task-assignment',
      task,
    });
  }

  /**
   * 파이프라인 상태 조회
   */
  getPipelineStatus(): PipelineStatus {
    if (!this.currentPipeline) {
      // 파이프라인이 없을 경우 기본 상태 반환
      return {
        id: 'none',
        status: AgentStatus.IDLE,
        currentPhase: 'idle',
        tasks: [],
        startedAt: new Date(),
        progress: 0,
      };
    }
    return { ...this.currentPipeline };
  }

  /**
   * 에이전트 작업 실행
   */
  private async executeAgentTask(task: AgentTask): Promise<AgentResult> {
    if (!task.assignedTo) {
      return this.failure('Task has no assigned agent');
    }

    const agent = this.agents.get(task.assignedTo);
    if (!agent) {
      return this.failure(`Agent not found: ${task.assignedTo}`);
    }

    this.log(`Executing task on ${agent.name}: ${task.description}`);

    if (this.currentPipeline) {
      this.currentPipeline.tasks.push(task);
    }

    return await agent.execute(task);
  }

  /**
   * 작업 생성 헬퍼
   */
  private createTask(
    assignedTo: AgentType,
    type: string,
    description: string,
    priority: TaskPriority,
    input?: any
  ): AgentTask {
    return {
      id: this.generateTaskId(),
      type,
      description,
      priority,
      status: AgentStatus.WAITING,
      assignedTo,
      input,
      createdAt: new Date(),
    };
  }

  /**
   * 메시지 수신 처리
   */
  protected async onMessageReceived(message: AgentMessage): Promise<void> {
    this.log(`Processing message from ${message.from}: ${message.content.type}`);

    if (message.content.type === 'task-completed') {
      const task = message.content.task as AgentTask;
      this.log(`Task completed: ${task.description}`);
    } else if (message.content.type === 'task-failed') {
      const task = message.content.task as AgentTask;
      this.log(`Task failed: ${task.description} - ${task.error}`);
    }
  }

  protected async onCleanup(): Promise<void> {
    this.agents.clear();
    this.taskQueue = [];
    this.currentPipeline = null;
  }
}
