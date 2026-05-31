document.addEventListener('DOMContentLoaded', async () => {
    try {
        const stats = await apiFetch('/dashboard/stats');
        document.getElementById('stat-total').innerText = stats.total;
        document.getElementById('stat-abertos').innerText = stats.abertos;
        document.getElementById('stat-fechados').innerText = stats.fechados;
        document.getElementById('stat-atrasados').innerText = stats.atrasados;

        const chartData = await apiFetch('/dashboard/chart-data');
        
        // Render Chart Status
        const ctxStatus = document.getElementById('chartStatus').getContext('2d');
        new Chart(ctxStatus, {
            type: 'pie',
            data: {
                labels: chartData.byStatus.map(d => d.status),
                datasets: [{
                    data: chartData.byStatus.map(d => d.count),
                    backgroundColor: ['#0d6efd', '#ffc107', '#198754']
                }]
            }
        });

        // Render Chart Priority
        const ctxPriority = document.getElementById('chartPriority').getContext('2d');
        new Chart(ctxPriority, {
            type: 'bar',
            data: {
                labels: chartData.byPriority.map(d => d.prioridade),
                datasets: [{
                    label: 'Chamados',
                    data: chartData.byPriority.map(d => d.count),
                    backgroundColor: ['#dc3545', '#fd7e14', '#0dcaf0']
                }]
            }
        });
    } catch (error) {
        console.error('Erro ao carregar dashboard', error);
    }
});
