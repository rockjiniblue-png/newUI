class DrugResearchDashboard {
    constructor() {
        this.currentView = 'tree';
        this.selectedProject = null;
        this.init();
    }

    init() {
        this.renderProjectTree();
        this.bindEvents();
        this.initSankeyChart();
    }

    bindEvents() {
        // 视图切换按钮
        document.getElementById('treeViewBtn').addEventListener('click', () => {
            this.switchView('tree');
        });

        document.getElementById('sankeyViewBtn').addEventListener('click', () => {
            this.switchView('sankey');
        });

        // 搜索功能
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.filterProjects(e.target.value);
        });

        // Sankey 筛选
        document.getElementById('sankeyFilter').addEventListener('change', (e) => {
            this.updateSankeyChart(e.target.value);
        });
    }

    switchView(view) {
        this.currentView = view;
        
        // 更新按钮状态
        document.querySelectorAll('.header-controls button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        if (view === 'tree') {
            document.getElementById('treeViewBtn').classList.add('active');
            document.getElementById('treeView').classList.add('active');
            document.getElementById('sankeyView').classList.remove('active');
        } else {
            document.getElementById('sankeyViewBtn').classList.add('active');
            document.getElementById('sankeyView').classList.add('active');
            document.getElementById('treeView').classList.remove('active');
        }
    }

    renderProjectTree() {
        const treeContainer = document.getElementById('projectTree');
        treeContainer.innerHTML = '';

        projectsData.mainProjects.forEach(project => {
            const projectNode = this.createProjectNode(project);
            treeContainer.appendChild(projectNode);
        });
    }

    createProjectNode(project) {
        const nodeDiv = document.createElement('div');
        nodeDiv.className = 'tree-node';
        nodeDiv.dataset.projectId = project.id;

        const headerDiv = document.createElement('div');
        headerDiv.className = 'tree-node-header';
        headerDiv.addEventListener('click', () => this.selectProject(project));

        headerDiv.innerHTML = `
            <div class="node-icon main-project">${project.name.charAt(0)}</div>
            <div class="node-content">
                <div class="node-title">${project.title}</div>
                <div class="node-subtitle">${project.description}</div>
            </div>
            <div class="node-status status-${project.status}">
                ${this.getStatusText(project.status)}
            </div>
        `;

        nodeDiv.appendChild(headerDiv);

        // 添加子项目
        if (project.subProjects && project.subProjects.length > 0) {
            const childrenDiv = document.createElement('div');
            childrenDiv.className = 'tree-children';

            project.subProjects.forEach(subProject => {
                const subNode = this.createSubProjectNode(subProject, project);
                childrenDiv.appendChild(subNode);
            });

            nodeDiv.appendChild(childrenDiv);
        }

        return nodeDiv;
    }

    createSubProjectNode(subProject, parentProject) {
        const nodeDiv = document.createElement('div');
        nodeDiv.className = 'tree-node';
        nodeDiv.dataset.subProjectId = subProject.id;

        const headerDiv = document.createElement('div');
        headerDiv.className = 'tree-node-header';
        headerDiv.addEventListener('click', () => this.selectSubProject(subProject, parentProject));

        headerDiv.innerHTML = `
            <div class="node-icon sub-project">${subProject.name.charAt(0)}</div>
            <div class="node-content">
                <div class="node-title">${subProject.name}</div>
                <div class="node-subtitle">进度: ${subProject.progress}%</div>
            </div>
            <div class="node-status status-${subProject.status}">
                ${this.getStatusText(subProject.status)}
            </div>
        `;

        nodeDiv.appendChild(headerDiv);
        return nodeDiv;
    }

    selectProject(project) {
        this.selectedProject = project;
        this.updateSelection();
        this.renderProjectDetails(project);
    }

    selectSubProject(subProject, parentProject) {
        this.selectedProject = { ...subProject, parent: parentProject };
        this.updateSelection();
        this.renderSubProjectDetails(subProject, parentProject);
    }

    updateSelection() {
        // 清除之前的选中状态
        document.querySelectorAll('.tree-node-header').forEach(header => {
            header.classList.remove('selected');
        });

        // 高亮当前选中项
        if (this.selectedProject) {
            const selector = this.selectedProject.parent 
                ? `[data-sub-project-id="${this.selectedProject.id}"] .tree-node-header`
                : `[data-project-id="${this.selectedProject.id}"] .tree-node-header`;
            
            const selectedElement = document.querySelector(selector);
            if (selectedElement) {
                selectedElement.classList.add('selected');
            }
        }
    }

    renderProjectDetails(project) {
        const detailsContainer = document.getElementById('projectDetails');
        
        detailsContainer.innerHTML = `
            <h2>${project.title}</h2>
            <p class="project-description">${project.description}</p>
            
            <div class="metadata-grid">
                <div class="metadata-card">
                    <h3>基本信息</h3>
                    <p><strong>项目编号:</strong> ${project.name}</p>
                    <p><strong>治疗领域:</strong> ${project.metadata.therapeuticArea}</p>
                    <p><strong>靶点蛋白:</strong> ${project.metadata.targetProtein}</p>
                    <p><strong>先导化合物:</strong> ${project.metadata.leadCompound}</p>
                </div>
                
                <div class="metadata-card">
                    <h3>项目进度</h3>
                    <p><strong>当前状态:</strong> ${this.getStatusText(project.status)}</p>
                    <p><strong>完成度:</strong> ${project.progress}%</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                </div>
                
                <div class="metadata-card">
                    <h3>时间规划</h3>
                    <p><strong>开始日期:</strong> ${project.metadata.startDate}</p>
                    <p><strong>预计完成:</strong> ${project.metadata.estimatedCompletion}</p>
                </div>
                
                <div class="metadata-card">
                    <h3>资源信息</h3>
                    <p><strong>预算:</strong> ${project.metadata.budget}</p>
                    <p><strong>项目负责人:</strong> ${project.metadata.teamLead}</p>
                    <p><strong>风险等级:</strong> ${project.metadata.riskLevel}</p>
                </div>
            </div>
            
            <div class="sub-projects-section">
                <h3>子项目列表</h3>
                ${this.renderSubProjectsList(project.subProjects)}
            </div>
        `;
    }

    renderSubProjectDetails(subProject, parentProject) {
        const detailsContainer = document.getElementById('projectDetails');
        
        detailsContainer.innerHTML = `
            <h2>${subProject.name}</h2>
            <p class="breadcrumb">
                <span onclick="window.dashboard.selectProject(projectsData.mainProjects.find(p => p.id === '${parentProject.id}'))" 
                      style="cursor: pointer; color: #667eea;">
                    ${parentProject.title}
                </span> > ${subProject.name}
            </p>
            
            <div class="metadata-grid">
                <div class="metadata-card">
                    <h3>子项目信息</h3>
                    <p><strong>研发阶段:</strong> ${this.getPhaseText(subProject.phase)}</p>
                    <p><strong>状态:</strong> ${this.getStatusText(subProject.status)}</p>
                    <p><strong>进度:</strong> ${subProject.progress}%</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${subProject.progress}%"></div>
                    </div>
                </div>
                
                <div class="metadata-card">
                    <h3>时间安排</h3>
                    <p><strong>开始日期:</strong> ${subProject.startDate}</p>
                    <p><strong>结束日期:</strong> ${subProject.endDate}</p>
                </div>
            </div>
        `;
    }

    renderSubProjectsList(subProjects) {
        if (!subProjects || subProjects.length === 0) {
            return '<p>暂无子项目</p>';
        }

        return subProjects.map(sub => `
            <div class="sub-project-item" onclick="window.dashboard.selectSubProject(
                projectsData.mainProjects.find(p => p.subProjects.find(s => s.id === '${sub.id}')).subProjects.find(s => s.id === '${sub.id}'),
                projectsData.mainProjects.find(p => p.subProjects.find(s => s.id === '${sub.id}'))
            )">
                <h4>${sub.name}</h4>
                <p>阶段: ${this.getPhaseText(sub.phase)} | 状态: ${this.getStatusText(sub.status)} | 进度: ${sub.progress}%</p>
            </div>
        `).join('');
    }

    initSankeyChart() {
        const width = 800;
        const height = 500;
        const margin = { top: 20, right: 30, bottom: 20, left: 30 };

        const svg = d3.select("#sankeyChart")
            .append("svg")
            .attr("width", width)
            .attr("height", height);

        this.sankeyChart = svg;
        this.updateSankeyChart('all');
    }

    updateSankeyChart(filter) {
        // 清除现有图表
        this.sankeyChart.selectAll("*").remove();

        const width = 800;
        const height = 500;
        const margin = { top: 20, right: 30, bottom: 20, left: 30 };

        // 创建 Sankey 布局
        const sankey = d3.sankey()
            .nodeWidth(20)
            .nodePadding(20)
            .extent([[margin.left, margin.top], [width - margin.right, height - margin.bottom]]);

        // 处理数据
        const data = JSON.parse(JSON.stringify(sankeyData)); // 深拷贝
        const { nodes, links } = sankey(data);

        // 颜色比例尺
        const color = d3.scaleOrdinal()
            .domain(['main', 'phase'])
            .range(['#667eea', '#764ba2']);

        // 绘制链接
        this.sankeyChart.append("g")
            .selectAll("path")
            .data(links)
            .join("path")
            .attr("d", d3.sankeyLinkHorizontal())
            .attr("stroke", "#aaa")
            .attr("stroke-opacity", 0.5)
            .attr("stroke-width", d => Math.max(1, d.width))
            .attr("fill", "none");

        // 绘制节点
        this.sankeyChart.append("g")
            .selectAll("rect")
            .data(nodes)
            .join("rect")
            .attr("x", d => d.x0)
            .attr("y", d => d.y0)
            .attr("height", d => d.y1 - d.y0)
            .attr("width", d => d.x1 - d.x0)
            .attr("fill", d => color(d.category))
            .attr("opacity", 0.8);

        // 添加标签
        this.sankeyChart.append("g")
            .selectAll("text")
            .data(nodes)
            .join("text")
            .attr("x", d => d.x0 < width / 2 ? d.x1 + 6 : d.x0 - 6)
            .attr("y", d => (d.y1 + d.y0) / 2)
            .attr("dy", "0.35em")
            .attr("text-anchor", d => d.x0 < width / 2 ? "start" : "end")
            .text(d => d.name)
            .style("font-size", "12px")
            .style("fill", "#333");
    }

    filterProjects(searchTerm) {
        const nodes = document.querySelectorAll('.tree-node');
        
        nodes.forEach(node => {
            const title = node.querySelector('.node-title')?.textContent.toLowerCase() || '';
            const subtitle = node.querySelector('.node-subtitle')?.textContent.toLowerCase() || '';
            
            if (title.includes(searchTerm.toLowerCase()) || subtitle.includes(searchTerm.toLowerCase())) {
                node.style.display = 'block';
            } else {
                node.style.display = 'none';
            }
        });
    }

    getStatusText(status) {
        const statusMap = {
            'active': '进行中',
            'planning': '规划中',
            'completed': '已完成',
            'paused': '暂停'
        };
        return statusMap[status] || status;
    }

    getPhaseText(phase) {
        const phaseMap = {
            'discovery': '药物发现',
            'preclinical': '临床前研究',
            'phase1': 'I期临床',
            'phase2': 'II期临床',
            'phase3': 'III期临床'
        };
        return phaseMap[phase] || phase;
    }
}

// 初始化应用
window.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new DrugResearchDashboard();
});