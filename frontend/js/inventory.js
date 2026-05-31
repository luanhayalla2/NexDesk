document.addEventListener('DOMContentLoaded', () => {
    loadInventory();
    
    document.getElementById('inventoryForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = document.getElementById('nome').value;
        const patrimonio = document.getElementById('patrimonio').value;
        const tipo = document.getElementById('tipo').value;
        const status = document.getElementById('status').value;
        
        try {
            await apiFetch('/inventory', {
                method: 'POST',
                body: JSON.stringify({ nome, patrimonio, tipo, status, setor_id: 1 }) // Setor mockado para exemplo
            });
            showToast('Equipamento salvo com sucesso');
            const modal = bootstrap.Modal.getInstance(document.getElementById('inventoryModal'));
            modal.hide();
            document.getElementById('inventoryForm').reset();
            loadInventory();
        } catch (error) {
            console.error(error);
        }
    });
});

async function loadInventory() {
    try {
        const items = await apiFetch('/inventory');
        const tbody = document.getElementById('inventoryList');
        tbody.innerHTML = '';
        
        items.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${item.id}</td>
                <td>${item.nome}</td>
                <td>${item.patrimonio || '-'}</td>
                <td><span class="badge bg-${item.status === 'ativo' ? 'success' : (item.status === 'manutencao' ? 'warning text-dark' : 'danger')}">${item.status.toUpperCase()}</span></td>
                <td>${item.setor_nome || '-'}</td>
            `;
            tbody.appendChild(tr);
        });
    } catch (error) {
        console.error('Erro ao carregar inventário', error);
    }
}
