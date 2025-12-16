
        // 您的数据
        const patientData = [
            {
                "combinationId": "C_20251126721142447076544512",
                "setMemberShip": ["Genomics"],
                "values": 429,
                "count": 429
            },
            {
                "combinationId": "C_20251126721142447122681856",
                "setMemberShip": ["mIF"],
                "values": 122,
                "count": 122
            },
            {
                "combinationId": "C_20251126721142447047184384",
                "setMemberShip": ["Proteomics"],
                "values": 54,
                "count": 54
            },
            {
                "combinationId": "C_20251126721142447084933120",
                "setMemberShip": ["Genomics", "IHC"],
                "values": 34,
                "count": 34
            },
            {
                "combinationId": "C_20251126721142447076544513",
                "setMemberShip": ["Genomics", "Transcriptomics", "HE", "IHC"],
                "values": 28,
                "count": 28
            },
            {
                "combinationId": "C_20251126721142447084933121",
                "setMemberShip": ["Genomics", "mIF"],
                "values": 28,
                "count": 28
            },
            {
                "combinationId": "C_20251126721142447080738816",
                "setMemberShip": ["Genomics", "Transcriptomics", "IHC"],
                "values": 20,
                "count": 20
            },
            {
                "combinationId": "C_20251126721142447080738818",
                "setMemberShip": ["Genomics", "HE", "IHC"],
                "values": 16,
                "count": 16
            },
            {
                "combinationId": "C_20251126721142447047184385",
                "setMemberShip": ["Proteomics", "Genomics"],
                "values": 8,
                "count": 8
            },
            {
                "combinationId": "C_20251126721142447063961600",
                "setMemberShip": ["Proteomics", "Genomics", "mIF"],
                "values": 7,
                "count": 7
            }
        ];

        // 数据处理函数
        function processUpSetData(data) {
            const allDataTypes = [...new Set(data.flatMap(d => d.setMemberShip))].sort();
            
            const dataTypeCounts = {};
            allDataTypes.forEach(dataType => {
                dataTypeCounts[dataType] = data
                    .filter(d => d.setMemberShip.includes(dataType))
                    .reduce((sum, d) => sum + d.count, 0);
            });

            const sortedIntersections = [...data].sort((a, b) => b.count - a.count).slice(0, 10); // 只显示前10个

            return { allDataTypes, dataTypeCounts, sortedIntersections };
        }

        const { allDataTypes, dataTypeCounts, sortedIntersections } = processUpSetData(patientData);

        // 1. 绘制左侧集合大小图（紧凑版）
        function drawSetSizes() {
            const trace = {
                x: allDataTypes.map(dataType => dataTypeCounts[dataType]),
                y: allDataTypes,
                type: 'bar',
                orientation: 'h',
                marker: {
                    color: '#2a91b0',
                    line: { width: 0 }
                },
                text: allDataTypes.map(dataType => dataTypeCounts[dataType]),
                textposition: 'outside',
                textfont: { size: 8 },
                hovertemplate: '<b>%{y}</b><br>No. of Sample: %{x}<extra></extra>'
            };

            const layout = {
                xaxis: { 
                    showgrid: false,
                    showticklabels: false,
                    zeroline: false
                },
                yaxis: { 
                    categoryorder: 'array',
                    categoryarray: allDataTypes.slice().reverse(),
                    tickfont: { size: 8 }
                },
                margin: { t: 5, b: 5, l: 60, r: 5 },
               
                showlegend: false
            };

            Plotly.newPlot('setSizes', [trace], layout, {
                displayModeBar: false,
                staticPlot: false
            });
        }

        // 2. 绘制右上交集大小图（紧凑版）
        function drawIntersectionSizes() {
            const trace = {
                x: sortedIntersections.map((item, idx) => idx + 1),
                y: sortedIntersections.map(item => item.count),
                type: 'bar',
                marker: {
                    color: '#2a91b0',
                    line: { width: 0 }
                },
                text: sortedIntersections.map(item => item.count),
                textposition: 'outside',
                textfont: { size: 8 },
                hovertemplate: sortedIntersections.map(item => 
                    `<b>${item.setMemberShip.join(' ∩ ')}</b><br>No. of Sample: ${item.count}<extra></extra>`
                )
            };

            const layout = {
                xaxis: { 
                    showticklabels: false,
                    showgrid: false,
                    zeroline: false
                },
                yaxis: { 
                    showgrid: false,
                    tickfont: { size: 8 },
                    zeroline: false
                },
                margin: { t: 5, b: 5, l: 25, r: 5 },
                showlegend: false
            };

            Plotly.newPlot('intersectionSizes', [trace], layout, {
                displayModeBar: false,
                staticPlot: false
            });
        }

        // 3. 绘制右下交集矩阵图（紧凑版）
        function drawIntersectionMatrix() {
            const traces = [];
            
            sortedIntersections.forEach((intersection, intersectionIdx) => {
                allDataTypes.forEach((dataType) => {
                    const isInIntersection = intersection.setMemberShip.includes(dataType);
                    
                    if (isInIntersection) {
                        // 活跃点（黑色点）
                        traces.push({
                            x: [intersectionIdx + 1],
                            y: [dataType],
                            mode: 'markers',
                            marker: {
                                size: 6,
                                color: '#2c3e50',
                                symbol: 'circle'
                            },
                            showlegend: false,
                            hovertemplate: `<b>${dataType}</b><br>${intersection.setMemberShip.join(' ∩ ')}<br>${intersection.count}Sample<extra></extra>`
                        });
                    } else {
                        // 非活跃点（浅灰色点）
                        traces.push({
                            x: [intersectionIdx + 1],
                            y: [dataType],
                            mode: 'markers',
                            marker: {
                                size: 3,
                                color: '#e6e6e6',
                                symbol: 'circle'
                            },
                            showlegend: false,
                            hoverinfo: 'skip'
                        });
                    }
                });
                
                // 添加连接线（简化版）
                if (intersection.setMemberShip.length > 1) {
                    const activeDataTypes = intersection.setMemberShip;
                    traces.push({
                        x: Array(activeDataTypes.length).fill(intersectionIdx + 1),
                        y: activeDataTypes,
                        mode: 'lines',
                        line: {
                            color: '#2c3e50',
                            width: 2
                        },
                        showlegend: false,
                        hoverinfo: 'skip'
                    });
                }
            });

            const layout = {
                xaxis: { 
                    showticklabels: false,
                    showgrid: false,
                    range: [0.5, sortedIntersections.length + 0.5],
                    zeroline: false
                },
                yaxis: { 
                    categoryorder: 'array',
                    categoryarray: allDataTypes.slice().reverse(),
                    showgrid: false,
                    tickfont: { size: 8 },
                    zeroline: false
                },
                margin: { t: 5, b: 5, l: 60, r: 5 },               
                showlegend: false
            };

            Plotly.newPlot('intersectionMatrix', traces, layout, {
                displayModeBar: false,
                staticPlot: false
            });
        }

        // 绘制所有图表
        drawSetSizes();
        drawIntersectionSizes();
        drawIntersectionMatrix();

        // 简化的交互功能
        document.getElementById('intersectionSizes').on('plotly_click', function(data) {
            const pointIndex = data.points[0].pointIndex;
            const selectedIntersection = sortedIntersections[pointIndex];
            console.log(`Group: ${selectedIntersection.setMemberShip.join(' & ')}, No. of Sample: ${selectedIntersection.count}`);
        });

        document.getElementById('setSizes').on('plotly_click', function(data) {
            const dataType = data.points[0].y;
            const count = data.points[0].x;
            console.log(`Data Category: ${dataType}, Total Samples: ${count}`);
        });