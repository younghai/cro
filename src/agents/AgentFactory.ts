/**
 * AgentFactory - 에이전트 생성 및 관리 팩토리
 *
 * 모든 에이전트를 생성하고 초기화하는 팩토리 클래스
 */

import { BaseAgent } from './BaseAgent';
import { OrchestratorAgent } from './OrchestratorAgent';
import { RequirementAnalyzerAgent } from './RequirementAnalyzerAgent';
import { DbDesignerAgent } from './DbDesignerAgent';
import { BackendDevAgent } from './BackendDevAgent';
import { BackendUnitTesterAgent } from './BackendUnitTesterAgent';
import { ApiIntegrationTesterAgent } from './ApiIntegrationTesterAgent';
import { FrontendDevAgent } from './FrontendDevAgent';
import { FrontendComponentTesterAgent } from './FrontendComponentTesterAgent';
import { AgentType, AgentStatus } from './types';

export class AgentFactory {
  private static instance: AgentFactory;
  private agents: Map<AgentType, BaseAgent> = new Map();

  private constructor() {}

  /**
   * 싱글톤 인스턴스 가져오기
   */
  static getInstance(): AgentFactory {
    if (!AgentFactory.instance) {
      AgentFactory.instance = new AgentFactory();
    }
    return AgentFactory.instance;
  }

  /**
   * 모든 에이전트 생성 및 초기화
   */
  async createAllAgents(): Promise<OrchestratorAgent> {
    // 각 에이전트 생성
    const requirementAnalyzer = new RequirementAnalyzerAgent();
    const dbDesigner = new DbDesignerAgent();
    const backendDev = new BackendDevAgent();
    const backendUnitTester = new BackendUnitTesterAgent();
    const apiIntegrationTester = new ApiIntegrationTesterAgent();
    const frontendDev = new FrontendDevAgent();
    const frontendComponentTester = new FrontendComponentTesterAgent();
    const orchestrator = new OrchestratorAgent();

    // 에이전트 저장
    this.agents.set(AgentType.REQUIREMENT_ANALYZER, requirementAnalyzer);
    this.agents.set(AgentType.DB_DESIGNER, dbDesigner);
    this.agents.set(AgentType.BACKEND_DEV, backendDev);
    this.agents.set(AgentType.BACKEND_UNIT_TESTER, backendUnitTester);
    this.agents.set(AgentType.API_INTEGRATION_TESTER, apiIntegrationTester);
    this.agents.set(AgentType.FRONTEND_DEV, frontendDev);
    this.agents.set(AgentType.FRONTEND_COMPONENT_TESTER, frontendComponentTester);
    this.agents.set(AgentType.ORCHESTRATOR, orchestrator);

    // 모든 에이전트 초기화
    await Promise.all([
      requirementAnalyzer.initialize(),
      dbDesigner.initialize(),
      backendDev.initialize(),
      backendUnitTester.initialize(),
      apiIntegrationTester.initialize(),
      frontendDev.initialize(),
      frontendComponentTester.initialize(),
      orchestrator.initialize(),
    ]);

    // Orchestrator에 모든 에이전트 등록
    orchestrator.registerAgent(requirementAnalyzer);
    orchestrator.registerAgent(dbDesigner);
    orchestrator.registerAgent(backendDev);
    orchestrator.registerAgent(backendUnitTester);
    orchestrator.registerAgent(apiIntegrationTester);
    orchestrator.registerAgent(frontendDev);
    orchestrator.registerAgent(frontendComponentTester);

    console.log('All agents created and initialized successfully');

    return orchestrator;
  }

  /**
   * 특정 에이전트 생성
   */
  async createAgent(type: AgentType): Promise<BaseAgent> {
    let agent: BaseAgent;

    switch (type) {
      case AgentType.REQUIREMENT_ANALYZER:
        agent = new RequirementAnalyzerAgent();
        break;
      case AgentType.DB_DESIGNER:
        agent = new DbDesignerAgent();
        break;
      case AgentType.BACKEND_DEV:
        agent = new BackendDevAgent();
        break;
      case AgentType.BACKEND_UNIT_TESTER:
        agent = new BackendUnitTesterAgent();
        break;
      case AgentType.API_INTEGRATION_TESTER:
        agent = new ApiIntegrationTesterAgent();
        break;
      case AgentType.FRONTEND_DEV:
        agent = new FrontendDevAgent();
        break;
      case AgentType.FRONTEND_COMPONENT_TESTER:
        agent = new FrontendComponentTesterAgent();
        break;
      case AgentType.ORCHESTRATOR:
        agent = new OrchestratorAgent();
        break;
      default:
        throw new Error(`Unknown agent type: ${type}`);
    }

    await agent.initialize();
    this.agents.set(type, agent);

    return agent;
  }

  /**
   * 에이전트 가져오기
   */
  getAgent(type: AgentType): BaseAgent | undefined {
    return this.agents.get(type);
  }

  /**
   * 모든 에이전트 정리
   */
  async cleanupAll(): Promise<void> {
    const cleanupPromises = Array.from(this.agents.values()).map((agent) =>
      agent.cleanup()
    );

    await Promise.all(cleanupPromises);
    this.agents.clear();

    console.log('All agents cleaned up');
  }

  /**
   * 에이전트 목록 가져오기
   */
  getAllAgents(): BaseAgent[] {
    return Array.from(this.agents.values());
  }

  /**
   * 에이전트 상태 확인
   */
  getAgentStatuses(): Record<string, AgentStatus> {
    const statuses: Record<string, AgentStatus> = {};

    for (const [type, agent] of this.agents.entries()) {
      statuses[type] = agent.getStatus();
    }

    return statuses;
  }
}
