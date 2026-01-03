/**
 * Multi-Agent Development System - Usage Example
 *
 * 멀티 에이전트 시스템 사용 예제
 */

import { AgentFactory } from './AgentFactory';
import { AgentType, TaskPriority, AgentStatus, AgentTask } from './types';

/**
 * 전체 파이프라인 실행 예제
 */
async function runFullPipeline() {
  console.log('=== Multi-Agent Development System Example ===\n');

  // 1. 에이전트 팩토리 인스턴스 가져오기
  const factory = AgentFactory.getInstance();

  try {
    // 2. 모든 에이전트 생성 및 초기화
    console.log('Creating and initializing agents...');
    const orchestrator = await factory.createAllAgents();
    console.log('All agents initialized successfully\n');

    // 3. 요구사항 정의
    const requirement = `
      사용자 인증 시스템을 갖춘 블로그 플랫폼을 개발해주세요.
      기능:
      - 사용자 회원가입 및 로그인
      - 블로그 포스트 CRUD
      - 댓글 기능
      - 카테고리별 포스트 분류
      요구사항:
      - REST API 구현
      - React 프론트엔드
      - PostgreSQL 데이터베이스
      - 보안: JWT 인증, 비밀번호 해싱
      - 성능: 페이지네이션, 캐싱
    `;

    console.log('Starting development pipeline...');
    console.log('Requirement:', requirement.trim());
    console.log('\n');

    // 4. 전체 파이프라인 실행
    const result = await orchestrator.executePipeline(requirement);

    // 5. 결과 확인
    if (result.success) {
      console.log('\n=== Pipeline Execution Completed Successfully ===\n');

      const { results } = result.data;

      // 요구사항 분석 결과
      console.log('1. Requirement Analysis:');
      console.log(`   - Functional Requirements: ${results.analysis.functionalRequirements.length}`);
      console.log(`   - Non-Functional Requirements: ${results.analysis.nonFunctionalRequirements.length}`);
      console.log(`   - Estimated Effort: ${results.analysis.estimatedEffort}`);
      console.log('');

      // DB 설계 결과
      console.log('2. Database Design:');
      console.log(`   - Entities: ${results.dbDesign.entities.length}`);
      console.log(`   - Relationships: ${results.dbDesign.relationships.length}`);
      console.log(`   - Indexes: ${results.dbDesign.indexes.length}`);
      console.log('');

      // 백엔드 개발 결과
      console.log('3. Backend Development:');
      console.log(`   - API Endpoints: ${results.backend.apis.length}`);
      console.log(`   - Models: ${results.backend.models.length}`);
      console.log(`   - Services: ${results.backend.services.length}`);
      console.log(`   - Controllers: ${results.backend.controllers.length}`);
      console.log(`   - Files Generated: ${results.backend.files.length}`);
      console.log('');

      // 백엔드 테스트 결과
      console.log('4. Backend Unit Tests:');
      console.log(`   - Tests Passed: ${results.backendTests.passed}`);
      console.log(`   - Tests Failed: ${results.backendTests.failed}`);
      console.log(`   - Coverage: ${results.backendTests.coverage?.toFixed(2)}%`);
      console.log('');

      // API 통합 테스트 결과
      console.log('5. API Integration Tests:');
      console.log(`   - Tests Passed: ${results.apiTests.passed}`);
      console.log(`   - Tests Failed: ${results.apiTests.failed}`);
      console.log(`   - Coverage: ${results.apiTests.coverage?.toFixed(2)}%`);
      console.log('');

      // 프론트엔드 개발 결과
      console.log('6. Frontend Development:');
      console.log(`   - Components: ${results.frontend.components.length}`);
      console.log(`   - Pages: ${results.frontend.pages.length}`);
      console.log(`   - Routes: ${results.frontend.routes.length}`);
      console.log(`   - Files Generated: ${results.frontend.files.length}`);
      console.log('');

      // 프론트엔드 테스트 결과
      console.log('7. Frontend Component Tests:');
      console.log(`   - Tests Passed: ${results.frontendTests.passed}`);
      console.log(`   - Tests Failed: ${results.frontendTests.failed}`);
      console.log(`   - Coverage: ${results.frontendTests.coverage?.toFixed(2)}%`);
      console.log('');

      // 파이프라인 상태
      const pipelineStatus = orchestrator.getPipelineStatus();
      console.log('Pipeline Status:');
      console.log(`   - ID: ${pipelineStatus.id}`);
      console.log(`   - Status: ${pipelineStatus.status}`);
      console.log(`   - Phase: ${pipelineStatus.currentPhase}`);
      console.log(`   - Progress: ${pipelineStatus.progress}%`);
      console.log(`   - Tasks: ${pipelineStatus.tasks.length}`);
    } else {
      console.error('\n=== Pipeline Execution Failed ===');
      console.error('Error:', result.error);
    }

    // 6. 정리
    console.log('\nCleaning up agents...');
    await factory.cleanupAll();
    console.log('Done!');
  } catch (error) {
    console.error('Error:', error);
    await factory.cleanupAll();
  }
}

/**
 * 개별 에이전트 사용 예제
 */
async function runIndividualAgent() {
  console.log('=== Individual Agent Example ===\n');

  const factory = AgentFactory.getInstance();

  try {
    // 요구사항 분석 에이전트만 사용
    console.log('Creating Requirement Analyzer Agent...');
    const analyzer = await factory.createAgent(AgentType.REQUIREMENT_ANALYZER);

    const task: AgentTask = {
      id: 'task-1',
      type: 'analyze',
      description: 'Analyze user requirements',
      priority: TaskPriority.HIGH,
      status: AgentStatus.WAITING,
      input: {
        requirement: 'Build a todo app with user authentication',
      },
      createdAt: new Date(),
    };

    console.log('Executing task...');
    const result = await analyzer.execute(task);

    if (result.success) {
      console.log('\nAnalysis Result:');
      console.log(JSON.stringify(result.data, null, 2));
    } else {
      console.error('Analysis failed:', result.error);
    }

    await factory.cleanupAll();
  } catch (error) {
    console.error('Error:', error);
    await factory.cleanupAll();
  }
}

/**
 * 에이전트 상태 모니터링 예제
 */
async function monitorAgentStatuses() {
  console.log('=== Agent Status Monitoring ===\n');

  const factory = AgentFactory.getInstance();

  try {
    await factory.createAllAgents();

    // 모든 에이전트 상태 확인
    const statuses = factory.getAgentStatuses();

    console.log('Agent Statuses:');
    for (const [type, status] of Object.entries(statuses)) {
      console.log(`  - ${type}: ${status}`);
    }

    await factory.cleanupAll();
  } catch (error) {
    console.error('Error:', error);
    await factory.cleanupAll();
  }
}

// 실행 예제 선택
if (require.main === module) {
  const example = process.argv[2] || 'full';

  switch (example) {
    case 'full':
      runFullPipeline();
      break;
    case 'individual':
      runIndividualAgent();
      break;
    case 'monitor':
      monitorAgentStatuses();
      break;
    default:
      console.log('Usage: ts-node example.ts [full|individual|monitor]');
  }
}

export { runFullPipeline, runIndividualAgent, monitorAgentStatuses };
