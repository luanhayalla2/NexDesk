document.addEventListener('DOMContentLoaded', () => {
    loadTickets();
    
    document.getElementById('ticketForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const titulo = document.getElementById('titulo').value;
        const descricao = document.getElementById('descricao').value;
        const prioridade = document.getElementById('prioridade').value;
        
        try {
            await apiFetch('/tickets', {
                method: 'POST',
                body: JSON.stringify({ titulo, descricao, prioridade })
            });
            showToast('Chamado criado com sucesso');
            const modal = bootstrap.Modal.getInstance(document.getElementById('ticketModal'));
            modal.hide();
            document.getElementById('ticketForm').reset();
            loadTickets();
        } catch (error) {
            console.error(error);
        }
    });
});

async function loadTickets() {
    try {
        const tickets = await apiFetch('/tickets');
        const tbody = document.getElementById('ticketsList');
        tbody.innerHTML = '';
        
        tickets.forEach(ticket => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${ticket.id}</td>
                <td>${ticket.titulo}</td>
                <td><span class="badge bg-${getStatusColor(ticket.status)}">${ticket.status.toUpperCase()}</span></td>
                <td>${ticket.prioridade.toUpperCase()}</td>
                <td>${new Date(ticket.data_abertura).toLocaleDateString('pt-BR')}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="viewTicket(${ticket.id})">Detalhes</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Erro ao carregar chamados', error);
    }
}

function getStatusColor(status) {
    if (status === 'aberto') return 'warning text-dark';
    if (status === 'em_andamento') return 'primary';
    if (status === 'fechado') return 'success';
    return 'secondary';
}

function viewTicket(id) {
    alert('Visualizar chamado #' + id);
}
