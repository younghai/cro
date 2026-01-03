/**
 * DbDesignerAgent - DB 설계 에이전트
 *
 * 요구사항 분석 결과를 바탕으로 데이터베이스 스키마를 설계합니다.
 */

import { BaseAgent } from './BaseAgent';
import {
  AgentType,
  AgentTask,
  AgentResult,
  DatabaseDesign,
  Entity,
  Relationship,
  Index,
  RequirementAnalysis,
} from './types';

export class DbDesignerAgent extends BaseAgent {
  constructor() {
    super(
      AgentType.DB_DESIGNER,
      'Database Designer Agent',
      '데이터베이스 스키마를 설계하고 마이그레이션을 생성합니다'
    );
  }

  protected async onInitialize(): Promise<void> {
    this.log('Database Designer initialized');
  }

  protected async onExecute(task: AgentTask): Promise<AgentResult> {
    const { analysis } = task.input as { analysis: RequirementAnalysis };

    if (!analysis) {
      return this.failure('No requirement analysis provided');
    }

    this.log('Designing database schema...');

    try {
      const design = await this.designDatabase(analysis);
      return this.success(design);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      return this.failure(errorMessage);
    }
  }

  /**
   * 데이터베이스 설계
   */
  private async designDatabase(analysis: RequirementAnalysis): Promise<DatabaseDesign> {
    this.log('Creating entities and relationships...');

    const entities: Entity[] = [];
    const relationships: Relationship[] = [];
    const indexes: Index[] = [];
    const migrations: string[] = [];

    // 기본 User 엔티티 (대부분의 시스템에 필요)
    if (this.requiresUserManagement(analysis)) {
      entities.push({
        name: 'User',
        tableName: 'users',
        columns: [
          { name: 'id', type: 'uuid', nullable: false, comment: 'Primary key' },
          { name: 'email', type: 'varchar(255)', nullable: false, comment: 'User email' },
          { name: 'password', type: 'varchar(255)', nullable: false, comment: 'Hashed password' },
          { name: 'name', type: 'varchar(100)', nullable: true, comment: 'User display name' },
          { name: 'role', type: 'varchar(50)', nullable: false, default: 'user', comment: 'User role' },
          { name: 'createdAt', type: 'timestamp', nullable: false, default: 'CURRENT_TIMESTAMP' },
          { name: 'updatedAt', type: 'timestamp', nullable: false, default: 'CURRENT_TIMESTAMP' },
        ],
        primaryKey: ['id'],
        uniqueConstraints: [['email']],
      });

      indexes.push({
        name: 'idx_users_email',
        table: 'users',
        columns: ['email'],
        unique: true,
      });
    }

    // 데이터 관련 엔티티
    if (this.requiresDataManagement(analysis)) {
      entities.push({
        name: 'DataRecord',
        tableName: 'data_records',
        columns: [
          { name: 'id', type: 'uuid', nullable: false },
          { name: 'userId', type: 'uuid', nullable: false, comment: 'Foreign key to users' },
          { name: 'title', type: 'varchar(255)', nullable: false },
          { name: 'content', type: 'text', nullable: true },
          { name: 'status', type: 'varchar(50)', nullable: false, default: 'draft' },
          { name: 'metadata', type: 'jsonb', nullable: true, comment: 'Additional metadata' },
          { name: 'createdAt', type: 'timestamp', nullable: false, default: 'CURRENT_TIMESTAMP' },
          { name: 'updatedAt', type: 'timestamp', nullable: false, default: 'CURRENT_TIMESTAMP' },
        ],
        primaryKey: ['id'],
      });

      relationships.push({
        from: 'data_records',
        to: 'users',
        type: 'many-to-one',
        foreignKey: 'userId',
      });

      indexes.push({
        name: 'idx_data_records_user_id',
        table: 'data_records',
        columns: ['userId'],
        unique: false,
      });
    }

    // Audit Log 엔티티 (보안 요구사항)
    if (this.requiresSecurity(analysis)) {
      entities.push({
        name: 'AuditLog',
        tableName: 'audit_logs',
        columns: [
          { name: 'id', type: 'uuid', nullable: false },
          { name: 'userId', type: 'uuid', nullable: true },
          { name: 'action', type: 'varchar(100)', nullable: false },
          { name: 'resource', type: 'varchar(255)', nullable: false },
          { name: 'details', type: 'jsonb', nullable: true },
          { name: 'ipAddress', type: 'varchar(45)', nullable: true },
          { name: 'createdAt', type: 'timestamp', nullable: false, default: 'CURRENT_TIMESTAMP' },
        ],
        primaryKey: ['id'],
      });

      indexes.push({
        name: 'idx_audit_logs_user_id',
        table: 'audit_logs',
        columns: ['userId'],
        unique: false,
      });
    }

    // 마이그레이션 생성
    migrations.push(this.generateMigrations(entities, relationships, indexes));

    // ERD 생성 (Mermaid 형식)
    const erd = this.generateERD(entities, relationships);

    this.log(`Database design complete: ${entities.length} entities, ${relationships.length} relationships`);

    return {
      entities,
      relationships,
      indexes,
      migrations,
      erd,
    };
  }

  /**
   * 사용자 관리 필요 여부 확인
   */
  private requiresUserManagement(analysis: RequirementAnalysis): boolean {
    const combined = [...analysis.functionalRequirements, ...analysis.nonFunctionalRequirements]
      .join(' ')
      .toLowerCase();
    return combined.includes('user') || combined.includes('auth') || combined.includes('사용자');
  }

  /**
   * 데이터 관리 필요 여부 확인
   */
  private requiresDataManagement(analysis: RequirementAnalysis): boolean {
    const combined = analysis.functionalRequirements.join(' ').toLowerCase();
    return combined.includes('data') || combined.includes('crud') || combined.includes('데이터');
  }

  /**
   * 보안 감사 필요 여부 확인
   */
  private requiresSecurity(analysis: RequirementAnalysis): boolean {
    const combined = analysis.nonFunctionalRequirements.join(' ').toLowerCase();
    return combined.includes('security') || combined.includes('audit') || combined.includes('보안');
  }

  /**
   * 마이그레이션 SQL 생성
   */
  private generateMigrations(entities: Entity[], relationships: Relationship[], indexes: Index[]): string {
    let sql = '-- Database Migration\n\n';

    // Create tables
    for (const entity of entities) {
      sql += `CREATE TABLE ${entity.tableName} (\n`;

      const columnDefs = entity.columns.map((col) => {
        let def = `  ${col.name} ${col.type}`;
        if (!col.nullable) def += ' NOT NULL';
        if (col.default !== undefined) def += ` DEFAULT ${col.default}`;
        if (col.comment) def += ` -- ${col.comment}`;
        return def;
      });

      sql += columnDefs.join(',\n');
      sql += `,\n  PRIMARY KEY (${entity.primaryKey.join(', ')})`;

      if (entity.uniqueConstraints) {
        for (const constraint of entity.uniqueConstraints) {
          sql += `,\n  UNIQUE (${constraint.join(', ')})`;
        }
      }

      sql += '\n);\n\n';
    }

    // Create indexes
    for (const index of indexes) {
      const uniqueKeyword = index.unique ? 'UNIQUE ' : '';
      sql += `CREATE ${uniqueKeyword}INDEX ${index.name} ON ${index.table} (${index.columns.join(', ')});\n`;
    }

    sql += '\n';

    // Add foreign keys
    for (const rel of relationships) {
      const constraintName = `fk_${rel.from}_${rel.foreignKey}`;
      sql += `ALTER TABLE ${rel.from} ADD CONSTRAINT ${constraintName} FOREIGN KEY (${rel.foreignKey}) REFERENCES ${rel.to}(id);\n`;
    }

    return sql;
  }

  /**
   * ERD 다이어그램 생성 (Mermaid 형식)
   */
  private generateERD(entities: Entity[], relationships: Relationship[]): string {
    let mermaid = 'erDiagram\n';

    for (const entity of entities) {
      mermaid += `  ${entity.name} {\n`;
      for (const col of entity.columns) {
        mermaid += `    ${col.type} ${col.name}\n`;
      }
      mermaid += '  }\n';
    }

    for (const rel of relationships) {
      const fromEntity = entities.find((e) => e.tableName === rel.from)?.name || rel.from;
      const toEntity = entities.find((e) => e.tableName === rel.to)?.name || rel.to;

      const relType = rel.type === 'one-to-one' ? '||--||' :
                      rel.type === 'one-to-many' ? '||--o{' :
                      '}o--o{';

      mermaid += `  ${fromEntity} ${relType} ${toEntity} : "${rel.foreignKey}"\n`;
    }

    return mermaid;
  }

  protected async onCleanup(): Promise<void> {
    this.log('Database Designer cleaned up');
  }
}
