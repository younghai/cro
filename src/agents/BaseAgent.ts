/**
 * BaseAgent - 모든 에이전트의 기본 클래스
 *
 * 공통 기능을 제공하고 각 에이전트가 상속받아 구현합니다.
 */

import {
  AgentType,
  AgentStatus,
  IAgent,
  AgentTask,
  AgentResult,
  AgentMessage,
} from './types';

export abstract class BaseAgent implements IAgent {
  public type: AgentType;
  public name: string;
  public description: string;
  public status: AgentStatus = AgentStatus.IDLE;

  protected messageQueue: AgentMessage[] = [];
  protected taskHistory: AgentTask[] = [];
  protected logs: string[] = [];

  constructor(type: AgentType, name: string, description: string) {
    this.type = type;
    this.name = name;
    this.description = description;
  }

  /**
   * 에이전트 초기화
   */
  async initialize(): Promise<void> {
    this.log(`Initializing ${this.name}...`);
    this.status = AgentStatus.IDLE;
    await this.onInitialize();
    this.log(`${this.name} initialized successfully`);
  }

  /**
   * 자식 클래스에서 구현할 초기화 로직
   */
  protected abstract onInitialize(): Promise<void>;

  /**
   * 작업 실행
   */
  async execute(task: AgentTask): Promise<AgentResult> {
    this.log(`Executing task: ${task.description}`);
    this.status = AgentStatus.RUNNING;
    task.status = AgentStatus.RUNNING;
    task.startedAt = new Date();

    try {
      const result = await this.onExecute(task);

      if (result.success) {
        this.status = AgentStatus.COMPLETED;
        task.status = AgentStatus.COMPLETED;
        task.output = result.data;
        this.log(`Task completed successfully: ${task.description}`);
      } else {
        this.status = AgentStatus.FAILED;
        task.status = AgentStatus.FAILED;
        task.error = result.error;
        this.log(`Task failed: ${result.error}`);
      }

      task.completedAt = new Date();
      this.taskHistory.push(task);

      return result;
    } catch (error) {
      this.status = AgentStatus.FAILED;
      task.status = AgentStatus.FAILED;
      task.error = error instanceof Error ? error.message : String(error);
      task.completedAt = new Date();
      this.taskHistory.push(task);

      this.log(`Task execution error: ${task.error}`);

      return {
        success: false,
        error: task.error,
        logs: this.logs,
      };
    }
  }

  /**
   * 자식 클래스에서 구현할 실행 로직
   */
  protected abstract onExecute(task: AgentTask): Promise<AgentResult>;

  /**
   * 메시지 수신
   */
  async receiveMessage(message: AgentMessage): Promise<void> {
    this.log(`Received message from ${message.from}`);
    this.messageQueue.push(message);
    await this.onMessageReceived(message);
  }

  /**
   * 자식 클래스에서 구현할 메시지 수신 로직
   */
  protected async onMessageReceived(message: AgentMessage): Promise<void> {
    // 기본 구현: 아무것도 하지 않음
  }

  /**
   * 메시지 전송
   */
  async sendMessage(to: AgentType | AgentType[], content: any): Promise<void> {
    const recipients = Array.isArray(to) ? to : [to];
    const message: AgentMessage = {
      id: this.generateMessageId(),
      from: this.type,
      to: recipients,
      timestamp: new Date(),
      content,
    };

    this.log(`Sending message to ${recipients.join(', ')}`);
    // 실제 구현에서는 메시지 브로커나 이벤트 시스템을 사용할 수 있음
    await this.onMessageSent(message);
  }

  /**
   * 자식 클래스에서 구현할 메시지 전송 로직
   */
  protected async onMessageSent(message: AgentMessage): Promise<void> {
    // 기본 구현: 아무것도 하지 않음
  }

  /**
   * 정리 및 종료
   */
  async cleanup(): Promise<void> {
    this.log(`Cleaning up ${this.name}...`);
    await this.onCleanup();
    this.status = AgentStatus.IDLE;
    this.log(`${this.name} cleaned up successfully`);
  }

  /**
   * 자식 클래스에서 구현할 정리 로직
   */
  protected async onCleanup(): Promise<void> {
    // 기본 구현: 아무것도 하지 않음
  }

  /**
   * 로그 기록
   */
  protected log(message: string): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [${this.name}] ${message}`;
    this.logs.push(logMessage);
    console.log(logMessage);
  }

  /**
   * 메시지 ID 생성
   */
  private generateMessageId(): string {
    return `${this.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * 작업 ID 생성
   */
  protected generateTaskId(): string {
    return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * 성공 결과 생성 헬퍼
   */
  protected success<T>(data: T, metadata?: Record<string, any>): AgentResult<T> {
    return {
      success: true,
      data,
      metadata,
      logs: this.logs,
    };
  }

  /**
   * 실패 결과 생성 헬퍼
   */
  protected failure(error: string, metadata?: Record<string, any>): AgentResult {
    return {
      success: false,
      error,
      metadata,
      logs: this.logs,
    };
  }

  /**
   * 작업 히스토리 조회
   */
  getTaskHistory(): AgentTask[] {
    return [...this.taskHistory];
  }

  /**
   * 로그 조회
   */
  getLogs(): string[] {
    return [...this.logs];
  }

  /**
   * 상태 조회
   */
  getStatus(): AgentStatus {
    return this.status;
  }
}
