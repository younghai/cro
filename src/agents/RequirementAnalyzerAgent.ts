/**
 * RequirementAnalyzerAgent - 요구사항 분석 에이전트
 *
 * 사용자 요구사항을 분석하고 기능/비기능 요구사항으로 분류합니다.
 */

import { BaseAgent } from './BaseAgent';
import {
  AgentType,
  AgentTask,
  AgentResult,
  RequirementAnalysis,
} from './types';

export class RequirementAnalyzerAgent extends BaseAgent {
  constructor() {
    super(
      AgentType.REQUIREMENT_ANALYZER,
      'Requirement Analyzer Agent',
      '요구사항을 분석하고 기능/비기능 요구사항을 도출합니다'
    );
  }

  protected async onInitialize(): Promise<void> {
    this.log('Requirement Analyzer initialized');
  }

  protected async onExecute(task: AgentTask): Promise<AgentResult> {
    const { requirement } = task.input;

    if (!requirement) {
      return this.failure('No requirement provided');
    }

    this.log(`Analyzing requirement: ${requirement}`);

    try {
      const analysis = await this.analyzeRequirement(requirement);
      return this.success(analysis);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      return this.failure(errorMessage);
    }
  }

  /**
   * 요구사항 분석
   */
  private async analyzeRequirement(requirement: string): Promise<RequirementAnalysis> {
    this.log('Starting requirement analysis...');

    // 실제 구현에서는 NLP나 LLM을 활용할 수 있음
    // 여기서는 간단한 키워드 기반 분석을 시뮬레이션

    const functionalRequirements: string[] = [];
    const nonFunctionalRequirements: string[] = [];
    const constraints: string[] = [];
    const assumptions: string[] = [];
    const risks: string[] = [];

    // 키워드 기반 분석
    const lowerReq = requirement.toLowerCase();

    // 기능 요구사항 추출
    if (lowerReq.includes('user') || lowerReq.includes('사용자')) {
      functionalRequirements.push('User management functionality');
    }
    if (lowerReq.includes('auth') || lowerReq.includes('login') || lowerReq.includes('인증')) {
      functionalRequirements.push('User authentication and authorization');
    }
    if (lowerReq.includes('data') || lowerReq.includes('데이터')) {
      functionalRequirements.push('Data management and storage');
    }
    if (lowerReq.includes('api') || lowerReq.includes('rest')) {
      functionalRequirements.push('RESTful API endpoints');
    }
    if (lowerReq.includes('dashboard') || lowerReq.includes('대시보드')) {
      functionalRequirements.push('Dashboard with data visualization');
    }

    // 비기능 요구사항 추출
    if (lowerReq.includes('performance') || lowerReq.includes('성능')) {
      nonFunctionalRequirements.push('High performance and low latency');
    }
    if (lowerReq.includes('security') || lowerReq.includes('보안')) {
      nonFunctionalRequirements.push('Security best practices and data encryption');
    }
    if (lowerReq.includes('scalab') || lowerReq.includes('확장')) {
      nonFunctionalRequirements.push('Scalable architecture');
    }

    // 기본 요구사항 추가
    if (functionalRequirements.length === 0) {
      functionalRequirements.push('Core business logic implementation');
      functionalRequirements.push('Data CRUD operations');
    }

    nonFunctionalRequirements.push('Code maintainability and readability');
    nonFunctionalRequirements.push('Error handling and logging');
    nonFunctionalRequirements.push('Input validation and sanitization');

    // 제약사항
    constraints.push('Must use TypeScript for type safety');
    constraints.push('Follow REST API conventions');
    constraints.push('Implement comprehensive error handling');

    // 가정
    assumptions.push('Modern browser support (ES6+)');
    assumptions.push('Users have stable internet connection');
    assumptions.push('Database is accessible and properly configured');

    // 리스크
    risks.push('Scope creep if requirements are not well-defined');
    risks.push('Performance issues with large datasets');
    risks.push('Security vulnerabilities if not properly tested');

    // 기술 스택 제안
    const suggestedTechStack = {
      frontend: ['React', 'TypeScript', 'Vite'],
      backend: ['Node.js', 'Express', 'TypeScript'],
      database: ['PostgreSQL', 'Prisma ORM'],
      infrastructure: ['Docker', 'nginx'],
    };

    const estimatedEffort = this.estimateEffort(functionalRequirements.length);

    this.log(`Analysis complete: ${functionalRequirements.length} functional requirements identified`);

    return {
      functionalRequirements,
      nonFunctionalRequirements,
      constraints,
      assumptions,
      risks,
      estimatedEffort,
      suggestedTechStack,
    };
  }

  /**
   * 작업량 추정
   */
  private estimateEffort(requirementCount: number): string {
    if (requirementCount <= 3) {
      return 'Small (1-2 sprints)';
    } else if (requirementCount <= 7) {
      return 'Medium (3-5 sprints)';
    } else {
      return 'Large (6+ sprints)';
    }
  }

  protected async onCleanup(): Promise<void> {
    this.log('Requirement Analyzer cleaned up');
  }
}
