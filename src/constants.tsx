import { 
  Brain, 
  Cpu, 
  Database, 
  Layout, 
  LineChart, 
  MessageSquare, 
  Rocket, 
  Search, 
  ShieldCheck, 
  Smartphone, 
  Zap,
  Sparkles
} from 'lucide-react';

export const PROJECTS = [
  {
    id: 'mfds-ai',
    title: '식약처 생성형 AI 기반 통합 질의응답 서비스 방향성 수립',
    period: '2024.12',
    client: '식품의약품안전처',
    category: 'AI & Data',
    tags: ['Generative AI', 'LLM Strategy', 'Public Service'],
    description: '공공영역 내 생성형 AI 활용 사례를 분석하고, AI 기반 대국민 서비스 적용 가능성과 한계 요인을 도출했습니다. 기존 분산형 AI 서비스 현황을 비교하여 통합 서비스 구조 및 단계적 확산 방향을 정립했습니다.',
    icon: <MessageSquare className="w-6 h-6" />,
    color: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'skh-ontology',
    title: 'SK하이닉스 온톨로지 기반 원가 증감 분석 기능 구체화',
    period: '2024.01 - 2024.02',
    client: 'SK하이닉스',
    category: 'AI & Data',
    tags: ['Ontology', 'Data Analysis', 'Cost Management'],
    description: '조직 내 데이터·비즈니스 도메인 간 공통 언어 체계를 정립하고 업무/요건 간 정합성을 확보했습니다. Innovation 워크샵 방법론을 통해 현업-구축팀-솔루션사 간 요건을 구체화하고 구현 화면을 설계했습니다.',
    icon: <Database className="w-6 h-6" />,
    color: 'from-orange-500 to-amber-400'
  },
  {
    id: 'hana-superapp',
    title: '하나은행 슈퍼앱 서비스 기획',
    period: '2023.01 - 2023.05',
    client: '하나은행',
    category: 'Strategy',
    tags: ['Fintech', 'Super App', 'UX Strategy'],
    description: '금융 슈퍼앱 관련 글로벌/국내 동향 및 주요 Player 대응 현황을 리서치했습니다. 고객 참여형 워크샵을 통해 슈퍼앱 서비스 오퍼링을 발굴하고 모바일 앱 화면 프로토타입을 제작했습니다.',
    icon: <Zap className="w-6 h-6" />,
    color: 'from-emerald-500 to-teal-400'
  },
  {
    id: 'lg-marketing',
    title: 'LG전자 신규 마케팅 채널 구축',
    period: '2025.01 - 2026.01',
    client: 'LG전자',
    category: 'Strategy',
    tags: ['D2C', 'Web Push', 'Omni-channel'],
    description: '글로벌 D2C 환경에서 Web Push 기반 신규 마케팅 채널 도입 사례를 통해 옴니채널 확장 흐름과 실시간 타겟팅 활용 방식을 분석했습니다.',
    icon: <Smartphone className="w-6 h-6" />,
    color: 'from-red-500 to-rose-400'
  },
  {
    id: 'samsung-knowledge',
    title: '삼성전자 DS 구매 지식 자산화 방안 수립',
    period: '2024.07 - 2024.08',
    client: '삼성전자 DS',
    category: 'AI & Data',
    tags: ['Knowledge Management', 'Data Assetization'],
    description: '구매·협상 데이터 자산화 사례를 통해 지식 기반 의사결정 체계 구축 가능성을 분석했습니다.',
    icon: <Brain className="w-6 h-6" />,
    color: 'from-indigo-500 to-purple-400'
  },
  {
    id: 'soil-hr',
    title: '에쓰오일 차세대 HR IT System 기획',
    period: '2024.09 - 2024.10',
    client: '에쓰오일',
    category: 'Strategy',
    tags: ['HR Tech', 'System Planning'],
    description: 'HR 영역 디지털 전환 사례를 통해 조직 참여형 시스템 기획 방식과 Design Thinking 적용 효과를 분석했습니다.',
    icon: <Layout className="w-6 h-6" />,
    color: 'from-yellow-500 to-orange-400'
  },
  {
    id: 'lg-cloudpc',
    title: 'LG전자 n.CloudPC 전환 변화관리',
    period: '2024.11',
    client: 'LG전자',
    category: 'Strategy',
    tags: ['Cloud', 'Change Management'],
    description: '대규모 IT 인프라 전환 과정에서 사용자 수용성과 조직 변화 관리 방식을 관찰하고 사용자 경험 개선 요인을 정리했습니다.',
    icon: <Rocket className="w-6 h-6" />,
    color: 'from-sky-500 to-blue-400'
  },
  {
    id: 'lgcns-factory',
    title: 'LGCNS 중국법인 스마트 팩토리 사업 전략 수립',
    period: '2024.05 - 2024.06',
    client: 'LGCNS',
    category: 'Strategy',
    tags: ['Smart Factory', 'Global Strategy'],
    description: '중국 제조 산업 환경을 대상으로 스마트팩토리 도입 수요와 시장 특성을 분석했습니다.',
    icon: <Cpu className="w-6 h-6" />,
    color: 'from-gray-500 to-slate-400'
  },
  {
    id: 'samsung-hvac',
    title: '삼성전자 HVAC 사업 B2B e-Commerce 구축',
    period: '2023.11 - 2024.01',
    client: '삼성전자',
    category: 'Strategy',
    tags: ['B2B', 'e-Commerce', 'SAP'],
    description: 'B2B 파트너 인터뷰를 통해 구매·운영 과정의 Pain Point를 정의하고 SAP Commerce 기반 디지털 채널 전환 방향을 수립했습니다.',
    icon: <Smartphone className="w-6 h-6" />,
    color: 'from-blue-600 to-indigo-500'
  },
  {
    id: 'lotte-mobile',
    title: '롯데마트슈퍼 가맹점주 모바일 서비스 기획',
    period: '2023.10 - 2023.11',
    client: '롯데마트',
    category: 'Strategy',
    tags: ['Mobile Service', 'UX Research'],
    description: '가맹점주 인터뷰를 통한 모바일 서비스 관련 고충 및 니즈를 조사하고 화면 프로토타입을 제작했습니다.',
    icon: <Layout className="w-6 h-6" />,
    color: 'from-red-600 to-orange-500'
  },
  {
    id: 'lg-vs-data',
    title: 'LG전자 VS사업본부 자동차데이터 분석 플랫폼 기획',
    period: '2022.03 - 2022.04',
    client: 'LG전자',
    category: 'AI & Data',
    tags: ['Vehicle Data', 'Data Platform'],
    description: 'Vehicle Data Platform(VMS Platform) 사업화를 위한 Use Case 구체화 및 자동차 산업 동향 리서치를 수행했습니다.',
    icon: <LineChart className="w-6 h-6" />,
    color: 'from-cyan-600 to-blue-500'
  },
  {
    id: 'yanolja-bpr',
    title: '야놀자 BPR 프로젝트',
    period: '2020.07 - 2020.12',
    client: '야놀자',
    category: 'Strategy',
    tags: ['BPR', 'Process Design'],
    description: '유형별 B2B 상품 속성 분석 및 매핑을 통한 To-Be 상품 preset 설계 및 B2B 파트너 정보 등록 프로세스를 설계했습니다.',
    icon: <ShieldCheck className="w-6 h-6" />,
    color: 'from-rose-500 to-pink-400'
  },
  {
    id: 'lg-hr-digital',
    title: 'LG전자 임직원 대상 HR 디지털 경험 개선',
    period: '2024.03 - 2024.04',
    client: 'LG전자',
    category: 'Strategy',
    tags: ['HR Tech', 'UX Improvement'],
    description: '신규입사자 및 기존 임직원 대상 디지털 접점 분석을 통해 HR 영역 사용자 경험 개선 과제를 정의하고 Preboarding App 기획을 수행했습니다.',
    icon: <Layout className="w-6 h-6" />,
    color: 'from-purple-500 to-indigo-400'
  },
  {
    id: 'lg-vcommerce',
    title: 'LG전자 가상 쇼핑 컨셉 아이디어 발굴',
    period: '2023.09',
    client: 'LG전자',
    category: 'Strategy',
    tags: ['V-Commerce', 'Innovation'],
    description: '글로벌/국내 가상 쇼핑(V-Commerce) 서비스 동향 리서치를 기반으로 타겟 고객 리서치 및 핵심 서비스 아이디어를 도출했습니다.',
    icon: <Zap className="w-6 h-6" />,
    color: 'from-amber-500 to-orange-400'
  },
  {
    id: 'spc-store',
    title: 'SPC 가맹고객 관점 매장 운영 효율화 방안 발굴',
    period: '2022.07 - 2022.08',
    client: 'SPC',
    category: 'Strategy',
    tags: ['Retail Tech', 'Process Optimization'],
    description: '가맹 고객 관점 사업 경쟁력 강화 방안 발굴 워크샵을 기획하고 SPC 계열 가맹점주 인터뷰 기반 운영 효율화 아이디어를 도출했습니다.',
    icon: <LineChart className="w-6 h-6" />,
    color: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'emart-erp',
    title: '이마트 차세대 ERP 구축 프로젝트',
    period: '2021.05 - 2022.02',
    client: '이마트',
    category: 'Strategy',
    tags: ['ERP', 'Retail Strategy'],
    description: 'BY Assortment Optimization(구색 최적화)/Channel Clustering 솔루션 가이드 작성 및 파일럿을 진행했습니다.',
    icon: <Database className="w-6 h-6" />,
    color: 'from-yellow-600 to-amber-500'
  },
  {
    id: 'lotte-dutyfree',
    title: '롯데면세점 통합 IT시스템 구축 방향성 수립',
    period: '2021.03 - 2021.04',
    client: '롯데면세점',
    category: 'Strategy',
    tags: ['IT Strategy', 'Global Retail'],
    description: '포스트 팬데믹 Global Travel Retail 벤치마킹 보고서 작성 및 MD 상품 라이프사이클 기반 운영 관리 과제를 발굴했습니다.',
    icon: <Rocket className="w-6 h-6" />,
    color: 'from-red-500 to-rose-400'
  },
  {
    id: 'nike-isms',
    title: '나이키 ISMS & Transition Management 프로젝트',
    period: '2021.01 - 2021.02',
    client: '나이키',
    category: 'Strategy',
    tags: ['ISMS', 'Project Management'],
    description: '프로젝트 이슈 추적 및 일정 관리를 위한 Jira 셋업과 ISMS 인증 취득 관련 이슈 취합 및 공유를 수행했습니다.',
    icon: <ShieldCheck className="w-6 h-6" />,
    color: 'from-orange-600 to-red-500'
  },
  {
    id: 'lgcns-vietnam',
    title: 'LGCNS-FPT 베트남 물류 자동화 사업 기회 발굴',
    period: '2022.11',
    client: 'LGCNS',
    category: 'Strategy',
    tags: ['Logistics', 'Global Business'],
    description: '베트남 물류 시장 특성 및 동향 리서치를 기반으로 주요 Player 별 사업 현황 조사 및 신사업 기회를 발굴했습니다.',
    icon: <Search className="w-6 h-6" />,
    color: 'from-teal-500 to-emerald-400'
  },
  {
    id: 'lg-ldf',
    title: 'LG전자 LDF 데이터 분석 기반 서비스 기획',
    period: '2022.09 - 2022.10',
    client: 'LG전자',
    category: 'AI & Data',
    tags: ['Data Analysis', 'Lifestyle Service'],
    description: '식생활 관련 라이프스타일을 반영한 신규 서비스 발굴 워크샵 기획 및 운영, 서비스 모델을 정의했습니다.',
    icon: <Brain className="w-6 h-6" />,
    color: 'from-indigo-600 to-purple-500'
  },
  {
    id: 'lgchem-innovation',
    title: 'LG화학 핵심인재 대상 Innovation Methodology 교육 기획',
    period: '2022.05 - 2022.06',
    client: 'LG화학',
    category: 'Strategy',
    tags: ['Innovation', 'Education'],
    description: 'Leadership & Management 역량 강화를 위한 Design Thinking 방법론 교육 및 실습을 진행했습니다.',
    icon: <Zap className="w-6 h-6" />,
    color: 'from-blue-400 to-sky-300'
  }
];

export const TAILORED_SKILLS = [
  {
    title: 'AI-Driven Solution Strategy',
    description: '식약처 생성형 AI 통합 질의응답 서비스 및 LG전자 VS 자동차 데이터 분석 플랫폼 기획 등 AI 기술을 실무 솔루션으로 연결하는 전략적 기획 역량을 보유하고 있습니다.',
    icon: <Cpu className="w-6 h-6 text-sky-400" />
  },
  {
    title: 'Financial Platform Innovation',
    description: '하나은행 슈퍼앱 서비스 기획을 통해 금융권의 복잡한 비즈니스 로직을 분석하고, 대규모 플랫폼의 사용자 경험(UX)과 서비스 오퍼링을 최적화한 경험이 있습니다.',
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />
  },
  {
    title: 'Generative AI & LLM Implementation',
    description: 'LLM의 기업 내 활용 사례 분석부터 서비스 아키텍처 설계, 단계적 확산 전략 수립까지 생성형 AI 솔루션의 비즈니스 가치 창출 전 과정을 리딩할 수 있습니다.',
    icon: <Brain className="w-6 h-6 text-indigo-400" />
  },
  {
    title: 'Data Intelligence & Ontology Design',
    description: 'SK하이닉스 온톨로지 및 삼성전자 지식 자산화 프로젝트를 통해 비정형 데이터를 체계화하여 AI 모형 개발과 고도화된 의사결정을 지원하는 데이터 기반을 설계했습니다.',
    icon: <Database className="w-6 h-6 text-amber-400" />
  }
];

export const SKILLS = [
  {
    category: 'AI & Data Strategy',
    items: ['Generative AI Strategy', 'LLM Service Planning', 'Data Ontology', 'Knowledge Assetization'],
    icon: <Cpu className="w-5 h-5" />
  },
  {
    category: 'Digital Transformation',
    items: ['DT Strategy & Planning', 'System Architecture Design', 'BPR (Business Process Re-engineering)', 'Cloud Transition'],
    icon: <Rocket className="w-5 h-5" />
  },
  {
    category: 'User Experience',
    items: ['Design Thinking', 'CX Improvement', 'Prototyping', 'User Research'],
    icon: <Search className="w-5 h-5" />
  },
  {
    category: 'Domain Expertise',
    items: ['Financial Solutions', 'HR Tech', 'B2B E-commerce', 'Smart Factory Strategy'],
    icon: <ShieldCheck className="w-5 h-5" />
  }
];

export const EXPERIENCE = [
  {
    company: 'EY (Ernst & Young)',
    role: 'Senior Consultant / Consultant',
    period: '2020.07 - Present',
    description: 'Doyeon Kim은 디지털 전환 전략 및 시스템 기획 전문가로서 다양한 산업군의 AI 및 데이터 기반 혁신 프로젝트를 수행하고 있습니다.'
  }
];
