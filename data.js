// 项目数据结构
const projectsData = {
    mainProjects: [
        {
            id: 'proj-001',
            name: 'AD-2024',
            title: '阿尔茨海默病治疗药物',
            description: '针对阿尔茨海默病的创新小分子药物研发',
            status: 'active',
            progress: 65,
            metadata: {
                therapeuticArea: '神经系统疾病',
                targetProtein: 'Aβ蛋白',
                leadCompound: 'AD-2024-001',
                startDate: '2022-03-15',
                estimatedCompletion: '2026-12-31',
                budget: '¥5,200万',
                teamLead: '张博士',
                riskLevel: '中等'
            },
            subProjects: [
                {
                    id: 'sub-001-1',
                    name: '药物发现阶段',
                    status: 'completed',
                    progress: 100,
                    phase: 'discovery',
                    startDate: '2022-03-15',
                    endDate: '2023-01-20'
                },
                {
                    id: 'sub-001-2',
                    name: '临床前研究',
                    status: 'active',
                    progress: 75,
                    phase: 'preclinical',
                    startDate: '2023-01-21',
                    endDate: '2024-06-30'
                },
                {
                    id: 'sub-001-3',
                    name: 'I期临床试验',
                    status: 'planning',
                    progress: 0,
                    phase: 'phase1',
                    startDate: '2024-07-01',
                    endDate: '2025-12-31'
                }
            ]
        },
        {
            id: 'proj-002',
            name: 'ONCO-2023',
            title: '肺癌靶向治疗药物',
            description: '新一代EGFR抑制剂开发',
            status: 'active',
            progress: 45,
            metadata: {
                therapeuticArea: '肿瘤学',
                targetProtein: 'EGFR',
                leadCompound: 'ONCO-2023-005',
                startDate: '2023-01-10',
                estimatedCompletion: '2027-08-15',
                budget: '¥7,800万',
                teamLead: '李教授',
                riskLevel: '高'
            },
            subProjects: [
                {
                    id: 'sub-002-1',
                    name: '化合物筛选',
                    status: 'completed',
                    progress: 100,
                    phase: 'discovery',
                    startDate: '2023-01-10',
                    endDate: '2023-08-30'
                },
                {
                    id: 'sub-002-2',
                    name: '药效学研究',
                    status: 'active',
                    progress: 60,
                    phase: 'preclinical',
                    startDate: '2023-09-01',
                    endDate: '2024-12-31'
                }
            ]
        },
        {
            id: 'proj-003',
            name: 'CV-2024',
            title: '心血管疾病预防药物',
            description: '新型降脂药物研发项目',
            status: 'planning',
            progress: 15,
            metadata: {
                therapeuticArea: '心血管疾病',
                targetProtein: 'PCSK9',
                leadCompound: 'CV-2024-002',
                startDate: '2024-01-01',
                estimatedCompletion: '2028-06-30',
                budget: '¥4,500万',
                teamLead: '王主任',
                riskLevel: '低'
            },
            subProjects: [
                {
                    id: 'sub-003-1',
                    name: '靶点验证',
                    status: 'active',
                    progress: 30,
                    phase: 'discovery',
                    startDate: '2024-01-01',
                    endDate: '2024-12-31'
                }
            ]
        }
    ]
};

// Sankey 图数据
const sankeyData = {
    nodes: [
        // 主项目节点
        { id: 0, name: 'AD-2024', category: 'main' },
        { id: 1, name: 'ONCO-2023', category: 'main' },
        { id: 2, name: 'CV-2024', category: 'main' },
        
        // 阶段节点
        { id: 3, name: '药物发现', category: 'phase' },
        { id: 4, name: '临床前研究', category: 'phase' },
        { id: 5, name: 'I期临床', category: 'phase' },
        { id: 6, name: 'II期临床', category: 'phase' },
        { id: 7, name: 'III期临床', category: 'phase' }
    ],
    links: [
        // AD-2024 项目流程
        { source: 0, target: 3, value: 100 },
        { source: 3, target: 4, value: 75 },
        { source: 4, target: 5, value: 0 },
        
        // ONCO-2023 项目流程
        { source: 1, target: 3, value: 100 },
        { source: 3, target: 4, value: 60 },
        
        // CV-2024 项目流程
        { source: 2, target: 3, value: 30 }
    ]
};