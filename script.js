// 模拟项目数据
const projectsData = {
    "projects": [
        {
            "id": "proj-001",
            "name": "新型抗癌药物开发",
            "description": "基于靶向治疗的新型小分子抗癌药物研发",
            "status": "active",
            "startDate": "2023-01-15",
            "endDate": "2025-12-31",
            "budget": "5000万元",
            "leader": "张博士",
            "department": "肿瘤研究所",
            "phase": "临床前研究",
            "subprojects": [
                {
                    "id": "sub-001-1",
                    "name": "化合物筛选与优化",
                    "status": "completed",
                    "phase": "化合物筛选",
                    "progress": 100,
                    "startDate": "2023-01-15",
                    "endDate": "2023-08-30"
                },
                {
                    "id": "sub-001-2", 
                    "name": "体外活性评价",
                    "status": "active",
                    "phase": "体外实验",
                    "progress": 75,
                    "startDate": "2023-06-01",
                    "endDate": "2024-03-31"
                },
                {
                    "id": "sub-001-3",
                    "name": "动物药效学研究",
                    "status": "planning",
                    "phase": "动物实验",
                    "progress": 0,
                    "startDate": "2024-01-01",
                    "endDate": "2024-10-31"
                }
            ]
        },
        {
            "id": "proj-002",
            "name": "基因治疗载体优化",
            "description": "开发高效、安全的基因治疗载体系统",
            "status": "active",
            "startDate": "2023-03-01",
            "endDate": "2026-02-28",
            "budget": "3500万元",
            "leader": "李教授",
            "department": "基因工程实验室",
            "phase": "载体开发",
            "subprojects": [
                {
                    "id": "sub-002-1",
                    "name": "载体设计与构建",
                    "status": "active",
                    "phase": "载体构建",
                    "progress": 60,
                    "startDate": "2023-03-01",
                    "endDate": "2024-06-30"
                },
                {
                    "id": "sub-002-2",
                    "name": "安全性评估",
                    "status": "planning",
                    "phase": "安全评估",
                    "progress": 0,
                    "startDate": "2024-07-01",
                    "endDate": "2025-03-31"
                }
            ]
        },
        {
            "id": "proj-003",
            "name": "个性化医疗诊断平台",
            "description": "基于人工智能的个性化医疗诊断与治疗方案推荐系统",
            "status": "planning",
            "startDate": "2024-01-01",
            "endDate": "2027-12-31",
            "budget": "8000万元",
            "leader": "王主任",
            "department": "生物信息学中心",
            "phase": "需求分析",
            "subprojects": [
                {
                    "id": "sub-003-1",
                    "name": "数据收集与标注",
                    "status": "planning",
                    "phase": "数据准备",
                    "progress": 0,
                    "startDate": "2024-01-01",
                    "endDate": "2024-12-31"
                },
                {
                    "id": "sub-003-2",
                    "name": "AI模型开发",
                    "status": "planning",
                    "phase": "模型开发",
                    "progress": 0,
                    "startDate": "2024-06-01",
                    "endDate": "2026-06-30"
                }
            ]
        }
    ]
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initHomePage();
            break;
        case 'project-detail.html':
            initProjectDetailPage();
            break;
        case 'subproject-detail.html':
            initSubprojectDetailPage();
            break;
    }
});

// 初始化首页
function initHomePage() {
    renderProjectTree();
    initSearch();
}

// 渲染项目树
function renderProjectTree() {
    const treeContainer = document.getElementById('projectTree');
    if (!treeContainer) return;
    
    let html = '';
    
    projectsData.projects.forEach(project => {
        html += `
            <div class="project-item">
                <div class="project-header" onclick="toggleProject('${project.id}')">
                    <div class="project-info">
                        <h3>${project.name}</h3>
                        <div class="project-meta">
                            <span><i class="fas fa-user"></i> ${project.leader}</span>
                            <span><i class="fas fa-building"></i> ${project.department}</span>
                            <span><i class="fas fa-calendar"></i> ${project.phase}</span>
                            <span class="status ${project.status}">${getStatusText(project.status)}</span>
                        </div>
                    </div>
                    <div class="project-toggle" id="toggle-${project.id}">
                        <i class="fas fa-chevron-right"></i>
                    </div>
                </div>
                <div class="subprojects" id="sub-${project.id}">
                    ${project.subprojects.map(sub => `
                        <div class="subproject-item" onclick="goToSubproject('${project.id}', '${sub.id}')">
                            <h4>${sub.name}</h4>
                            <div class="subproject-meta">
                                <span><i class="fas fa-tasks"></i> ${sub.phase}</span>
                                <span><i class="fas fa-chart-line"></i> 进度: ${sub.progress}%</span>
                                <span class="status ${sub.status}">${getStatusText(sub.status)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    treeContainer.innerHTML = html;
}

// 切换项目展开/收起
function toggleProject(projectId) {
    const subprojects = document.getElementById(`sub-${projectId}`);
    const toggle = document.getElementById(`toggle-${projectId}`);
    
    if (subprojects.classList.contains('active')) {
        subprojects.classList.remove('active');
        toggle.classList.remove('active');
    } else {
        subprojects.classList.add('active');
        toggle.classList.add('active');
    }
}

// 获取状态文本
function getStatusText(status) {
    const statusMap = {
        'planning': '规划中',
        'active': '进行中',
        'completed': '已完成',
        'paused': '暂停'
    };
    return statusMap[status] || status;
}

// 跳转到项目详情
function goToProject(projectId) {
    window.location.href = `project-detail.html?id=${projectId}`;
}

// 跳转到子项目详情
function goToSubproject(projectId, subprojectId) {
    window.location.href = `subproject-detail.html?pid=${projectId}&sid=${subprojectId}`;
}

// 初始化搜索功能
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            filterProjects(searchTerm);
        });
    }
}

// 过滤项目
function filterProjects(searchTerm) {
    const projectItems = document.querySelectorAll('.project-item');
    
    projectItems.forEach(item => {
        const projectName = item.querySelector('h3').textContent.toLowerCase();
        const projectMeta = item.querySelector('.project-meta').textContent.toLowerCase();
        
        if (projectName.includes(searchTerm) || projectMeta.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// 初始化项目详情页
function initProjectDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id');
    
    if (projectId) {
        const project = projectsData.projects.find(p => p.id === projectId);
        if (project) {
            renderProjectDetail(project);
        }
    }
}

// 渲染项目详情
function renderProjectDetail(project) {
    document.getElementById('projectName').textContent = project.name;
    
    const detailContainer = document.getElementById('projectDetail');
    if (!detailContainer) return;
    
    detailContainer.innerHTML = `
        <div class="detail-header">
            <h2>${project.name}</h2>
            <p>${project.description}</p>
        </div>
        
        <div class="metadata-grid">
            <div class="metadata-item">
                <label>项目负责人</label>
                <span>${project.leader}</span>
            </div>
            <div class="metadata-item">
                <label>所属部门</label>
                <span>${project.department}</span>
            </div>
            <div class="metadata-item">
                <label>项目状态</label>
                <span class="status ${project.status}">${getStatusText(project.status)}</span>
            </div>
            <div class="metadata-item">
                <label>当前阶段</label>
                <span>${project.phase}</span>
            </div>
            <div class="metadata-item">
                <label>开始日期</label>
                <span>${project.startDate}</span>
            </div>
            <div class="metadata-item">
                <label>预计结束</label>
                <span>${project.endDate}</span>
            </div>
            <div class="metadata-item">
                <label>项目预算</label>
                <span>${project.budget}</span>
            </div>
        </div>
        
        <div class="analysis-section">
            <h3>子项目概览</h3>
            <div class="subprojects-grid">
                ${project.subprojects.map(sub => `
                    <div class="subproject-item" onclick="goToSubproject('${project.id}', '${sub.id}')">
                        <h4>${sub.name}</h4>
                        <div class="subproject-meta">
                            <span><i class="fas fa-tasks"></i> ${sub.phase}</span>
                            <span><i class="fas fa-chart-line"></i> 进度: ${sub.progress}%</span>
                            <span class="status ${sub.status}">${getStatusText(sub.status)}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// 初始化子项目详情页
function initSubprojectDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('pid');
    const subprojectId = urlParams.get('sid');
    
    if (projectId && subprojectId) {
        const project = projectsData.projects.find(p => p.id === projectId);
        if (project) {
            const subproject = project.subprojects.find(s => s.id === subprojectId);
            if (subproject) {
                renderSubprojectDetail(project, subproject);
            }
        }
    }
}

// 渲染子项目详情
function renderSubprojectDetail(project, subproject) {
    document.getElementById('subprojectName').textContent = subproject.name;
    document.getElementById('parentProjectLink').textContent = project.name;
    document.getElementById('parentProjectLink').href = `project-detail.html?id=${project.id}`;
    
    const analysisContainer = document.getElementById('subprojectAnalysis');
    if (!analysisContainer) return;
    
    analysisContainer.innerHTML = `
        <div class="detail-header">
            <h2>${subproject.name}</h2>
            <p>所属项目：${project.name}</p>
        </div>
        
        <div class="metadata-grid">
            <div class="metadata-item">
                <label>项目阶段</label>
                <span>${subproject.phase}</span>
            </div>
            <div class="metadata-item">
                <label>项目状态</label>
                <span class="status ${subproject.status}">${getStatusText(subproject.status)}</span>
            </div>
            <div class="metadata-item">
                <label>完成进度</label>
                <span>${subproject.progress}%</span>
            </div>
            <div class="metadata-item">
                <label>开始日期</label>
                <span>${subproject.startDate}</span>
            </div>
            <div class="metadata-item">
                <label>预计结束</label>
                <span>${subproject.endDate}</span>
            </div>
        </div>
        
        <div class="analysis-section">
            <h3>进度分析</h3>
            <div class="chart-container">
                <canvas id="progressChart"></canvas>
            </div>
        </div>
        
        <div class="analysis-section">
            <h3>详细分析</h3>
            <p>这里可以添加更详细的项目分析内容，包括实验数据、结果分析、风险评估等。</p>
        </div>
    `;
    
    // 绘制进度图表
    setTimeout(() => {
        renderProgressChart(subproject);
    }, 100);
}

// 绘制进度图表
function renderProgressChart(subproject) {
    const ctx = document.getElementById('progressChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['已完成', '未完成'],
            datasets: [{
                data: [subproject.progress, 100 - subproject.progress],
                backgroundColor: ['#4CAF50', '#e0e0e0'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                title: {
                    display: true,
                    text: `项目进度: ${subproject.progress}%`
                }
            }
        }
    });
}