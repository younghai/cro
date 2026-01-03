/**
 * FrontendDevAgent - 프론트엔드 개발 에이전트
 *
 * React 컴포넌트, 페이지, 라우팅 등 프론트엔드 코드를 생성합니다.
 */

import { BaseAgent } from './BaseAgent';
import {
  AgentType,
  AgentTask,
  AgentResult,
  FrontendDevelopment,
  Component,
  Route,
  GeneratedFile,
  RequirementAnalysis,
  APIEndpoint,
} from './types';

export class FrontendDevAgent extends BaseAgent {
  constructor() {
    super(
      AgentType.FRONTEND_DEV,
      'Frontend Developer Agent',
      'React 컴포넌트, 페이지, 라우팅 등 프론트엔드 코드를 생성합니다'
    );
  }

  protected async onInitialize(): Promise<void> {
    this.log('Frontend Developer initialized');
  }

  protected async onExecute(task: AgentTask): Promise<AgentResult> {
    const { analysis, apis } = task.input as {
      analysis: RequirementAnalysis;
      apis: APIEndpoint[];
    };

    if (!analysis) {
      return this.failure('No requirement analysis provided');
    }

    this.log('Starting frontend development...');

    try {
      const frontend = await this.developFrontend(analysis, apis || []);
      return this.success(frontend);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      return this.failure(errorMessage);
    }
  }

  /**
   * 프론트엔드 개발
   */
  private async developFrontend(
    analysis: RequirementAnalysis,
    apis: APIEndpoint[]
  ): Promise<FrontendDevelopment> {
    this.log('Generating frontend code...');

    const components: Component[] = [];
    const pages: string[] = [];
    const styles: string[] = [];
    const routes: Route[] = [];
    const files: GeneratedFile[] = [];

    // 기본 레이아웃 컴포넌트
    components.push({
      name: 'Layout',
      path: 'src/components/Layout.tsx',
      dependencies: ['React'],
    });

    const layoutCode = this.generateLayoutComponent();
    files.push({
      path: 'src/components/Layout.tsx',
      content: layoutCode,
      type: 'component',
    });

    // API 기반 데이터 컴포넌트 생성
    const uniqueResources = this.extractResourcesFromApis(apis);

    for (const resource of uniqueResources) {
      // 리스트 컴포넌트
      const listComponent: Component = {
        name: `${resource}List`,
        path: `src/components/${resource}List.tsx`,
        props: { items: `${resource}[]` },
        dependencies: ['React', 'useState', 'useEffect'],
      };
      components.push(listComponent);

      const listCode = this.generateListComponent(resource, apis);
      files.push({
        path: `src/components/${resource}List.tsx`,
        content: listCode,
        type: 'component',
      });

      // 상세 컴포넌트
      const detailComponent: Component = {
        name: `${resource}Detail`,
        path: `src/components/${resource}Detail.tsx`,
        props: { id: 'string' },
        dependencies: ['React', 'useState', 'useEffect'],
      };
      components.push(detailComponent);

      const detailCode = this.generateDetailComponent(resource, apis);
      files.push({
        path: `src/components/${resource}Detail.tsx`,
        content: detailCode,
        type: 'component',
      });

      // Form 컴포넌트
      const formComponent: Component = {
        name: `${resource}Form`,
        path: `src/components/${resource}Form.tsx`,
        props: { onSubmit: 'Function', initialData: `${resource}?` },
        dependencies: ['React', 'useState'],
      };
      components.push(formComponent);

      const formCode = this.generateFormComponent(resource);
      files.push({
        path: `src/components/${resource}Form.tsx`,
        content: formCode,
        type: 'component',
      });

      // 페이지 생성
      pages.push(`${resource}Page`);
      routes.push({
        path: `/${resource.toLowerCase()}`,
        component: `${resource}Page`,
        protected: true,
      });

      const pageCode = this.generatePage(resource);
      files.push({
        path: `src/pages/${resource}Page.tsx`,
        content: pageCode,
        type: 'component',
      });
    }

    // 홈 페이지
    pages.push('HomePage');
    routes.push({
      path: '/',
      component: 'HomePage',
      protected: false,
    });

    const homePageCode = this.generateHomePage();
    files.push({
      path: 'src/pages/HomePage.tsx',
      content: homePageCode,
      type: 'component',
    });

    // 인증 관련 컴포넌트 (필요시)
    if (this.requiresAuth(analysis)) {
      components.push({
        name: 'LoginForm',
        path: 'src/components/LoginForm.tsx',
        dependencies: ['React', 'useState'],
      });

      const loginCode = this.generateLoginForm();
      files.push({
        path: 'src/components/LoginForm.tsx',
        content: loginCode,
        type: 'component',
      });

      pages.push('LoginPage');
      routes.push({
        path: '/login',
        component: 'LoginPage',
        protected: false,
      });
    }

    // 라우터 설정
    const routerCode = this.generateRouter(routes);
    files.push({
      path: 'src/Router.tsx',
      content: routerCode,
      type: 'component',
    });

    // API 서비스 레이어
    const apiServiceCode = this.generateApiService();
    files.push({
      path: 'src/services/api.ts',
      content: apiServiceCode,
      type: 'other',
    });

    // 스타일
    styles.push('global.css');
    const globalStyles = this.generateGlobalStyles();
    files.push({
      path: 'src/styles/global.css',
      content: globalStyles,
      type: 'other',
    });

    this.log(`Frontend development complete: ${components.length} components, ${pages.length} pages`);

    return {
      components,
      pages,
      styles,
      routes,
      files,
    };
  }

  /**
   * API에서 리소스 추출
   */
  private extractResourcesFromApis(apis: APIEndpoint[]): string[] {
    const resources = new Set<string>();

    for (const api of apis) {
      const parts = api.path.split('/').filter(p => p && !p.startsWith(':'));
      if (parts.length > 0) {
        // 복수형을 단수형으로 변환 (예: users → User, posts → Post)
        const pluralForm = parts[0];
        const singularForm = pluralForm.endsWith('s') ? pluralForm.slice(0, -1) : pluralForm;
        const resource = singularForm.charAt(0).toUpperCase() + singularForm.slice(1);
        resources.add(resource);
      }
    }

    return Array.from(resources);
  }

  /**
   * 인증 필요 여부 확인
   */
  private requiresAuth(analysis: RequirementAnalysis): boolean {
    const combined = [...analysis.functionalRequirements, ...analysis.nonFunctionalRequirements]
      .join(' ')
      .toLowerCase();
    return combined.includes('auth') || combined.includes('login') || combined.includes('user');
  }

  /**
   * Layout 컴포넌트 생성
   */
  private generateLayoutComponent(): string {
    return `/**
 * Layout Component
 * Generated by FrontendDevAgent
 */

import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <header className="header">
        <h1>Application</h1>
        <nav>
          <a href="/">Home</a>
        </nav>
      </header>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>&copy; 2024 Application</p>
      </footer>
    </div>
  );
};
`;
  }

  /**
   * List 컴포넌트 생성
   */
  private generateListComponent(resource: string, apis: APIEndpoint[]): string {
    return `/**
 * ${resource}List Component
 * Generated by FrontendDevAgent
 */

import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export const ${resource}List: React.FC = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await api.get('/${resource.toLowerCase()}s');
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="${resource.toLowerCase()}-list">
      <h2>${resource} List</h2>
      <ul>
        {items.map((item: any) => (
          <li key={item.id}>
            <a href={\`/${resource.toLowerCase()}s/\${item.id}\`}>
              {item.name || item.title || item.id}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
`;
  }

  /**
   * Detail 컴포넌트 생성
   */
  private generateDetailComponent(resource: string, apis: APIEndpoint[]): string {
    return `/**
 * ${resource}Detail Component
 * Generated by FrontendDevAgent
 */

import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

interface ${resource}DetailProps {
  id: string;
}

export const ${resource}Detail: React.FC<${resource}DetailProps> = ({ id }) => {
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadItem();
  }, [id]);

  const loadItem = async () => {
    try {
      setLoading(true);
      const data = await api.get(\`/${resource.toLowerCase()}s/\${id}\`);
      setItem(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load item');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!item) return <div>Not found</div>;

  return (
    <div className="${resource.toLowerCase()}-detail">
      <h2>${resource} Details</h2>
      <pre>{JSON.stringify(item, null, 2)}</pre>
    </div>
  );
};
`;
  }

  /**
   * Form 컴포넌트 생성
   */
  private generateFormComponent(resource: string): string {
    return `/**
 * ${resource}Form Component
 * Generated by FrontendDevAgent
 */

import React, { useState } from 'react';

interface ${resource}FormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export const ${resource}Form: React.FC<${resource}FormProps> = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="${resource.toLowerCase()}-form">
      {/* Add form fields here */}
      <button type="submit">Submit</button>
    </form>
  );
};
`;
  }

  /**
   * Page 컴포넌트 생성
   */
  private generatePage(resource: string): string {
    return `/**
 * ${resource}Page
 * Generated by FrontendDevAgent
 */

import React from 'react';
import { Layout } from '../components/Layout';
import { ${resource}List } from '../components/${resource}List';

export const ${resource}Page: React.FC = () => {
  return (
    <Layout>
      <${resource}List />
    </Layout>
  );
};
`;
  }

  /**
   * HomePage 생성
   */
  private generateHomePage(): string {
    return `/**
 * HomePage
 * Generated by FrontendDevAgent
 */

import React from 'react';
import { Layout } from '../components/Layout';

export const HomePage: React.FC = () => {
  return (
    <Layout>
      <h1>Welcome</h1>
      <p>This is the home page</p>
    </Layout>
  );
};
`;
  }

  /**
   * LoginForm 생성
   */
  private generateLoginForm(): string {
    return `/**
 * LoginForm Component
 * Generated by FrontendDevAgent
 */

import React, { useState } from 'react';
import { api } from '../services/api';

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', response.token);
      window.location.href = '/';
    } catch (err) {
      setError('Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      {error && <div className="error">{error}</div>}
      <button type="submit">Login</button>
    </form>
  );
};
`;
  }

  /**
   * Router 생성
   */
  private generateRouter(routes: Route[]): string {
    return `/**
 * Router Configuration
 * Generated by FrontendDevAgent
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
${routes.map(r => `import { ${r.component} } from './pages/${r.component}';`).join('\n')}

export const Router: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
${routes.map(r => `        <Route path="${r.path}" element={<${r.component} />} />`).join('\n')}
      </Routes>
    </BrowserRouter>
  );
};
`;
  }

  /**
   * API 서비스 생성
   */
  private generateApiService(): string {
    return `/**
 * API Service
 * Generated by FrontendDevAgent
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

class ApiService {
  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = \`Bearer \${token}\`;
    }

    return headers;
  }

  async get(path: string): Promise<any> {
    const response = await fetch(\`\${API_BASE_URL}\${path}\`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }

    return response.json();
  }

  async post(path: string, data: any): Promise<any> {
    const response = await fetch(\`\${API_BASE_URL}\${path}\`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }

    return response.json();
  }

  async put(path: string, data: any): Promise<any> {
    const response = await fetch(\`\${API_BASE_URL}\${path}\`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }

    return response.json();
  }

  async delete(path: string): Promise<any> {
    const response = await fetch(\`\${API_BASE_URL}\${path}\`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }

    return response.json();
  }
}

export const api = new ApiService();
`;
  }

  /**
   * 전역 스타일 생성
   */
  private generateGlobalStyles(): string {
    return `/**
 * Global Styles
 * Generated by FrontendDevAgent
 */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background-color: #282c34;
  padding: 1rem;
  color: white;
}

.main-content {
  flex: 1;
  padding: 2rem;
}

.footer {
  background-color: #f5f5f5;
  padding: 1rem;
  text-align: center;
}

.error {
  color: red;
  margin: 1rem 0;
}
`;
  }

  protected async onCleanup(): Promise<void> {
    this.log('Frontend Developer cleaned up');
  }
}
