const db = require('../config/db');

exports.createTicket = async (req, res, next) => {
    try {
        const { titulo, descricao, equipamento_id, prioridade } = req.body;
        const usuario_id = req.user.id;
        const status = 'aberto';
        
        // Simple SLA calculation placeholder (will be replaced by SLA service logic)
        let hours = 24; // default
        if (prioridade === 'alta') hours = 4;
        else if (prioridade === 'media') hours = 8;
        
        // Insert ticket
        const [result] = await db.query(
            'INSERT INTO chamados (titulo, descricao, status, prioridade, usuario_id, equipamento_id, data_abertura, data_vencimento_sla) VALUES (?, ?, ?, ?, ?, ?, NOW(), DATE_ADD(NOW(), INTERVAL ? HOUR))',
            [titulo, descricao, status, prioridade || 'baixa', usuario_id, equipamento_id || null, hours]
        );
        
        res.status(201).json({ message: 'Chamado criado com sucesso', ticketId: result.insertId });
    } catch (error) {
        next(error);
    }
};

exports.listTickets = async (req, res, next) => {
    try {
        let query = 'SELECT c.*, u.nome as solicitante, e.nome as equipamento FROM chamados c LEFT JOIN usuarios u ON c.usuario_id = u.id LEFT JOIN inventario e ON c.equipamento_id = e.id';
        let params = [];
        
        // Users can only see their own tickets
        if (req.user.perfil === 'comum') {
            query += ' WHERE c.usuario_id = ?';
            params.push(req.user.id);
        }
        
        query += ' ORDER BY c.data_abertura DESC';
        
        const [tickets] = await db.query(query, params);
        res.json(tickets);
    } catch (error) {
        next(error);
    }
};

exports.getTicket = async (req, res, next) => {
    try {
        const [tickets] = await db.query(
            'SELECT c.*, u.nome as solicitante, t.nome as tecnico FROM chamados c LEFT JOIN usuarios u ON c.usuario_id = u.id LEFT JOIN usuarios t ON c.tecnico_id = t.id WHERE c.id = ?', 
            [req.params.id]
        );
        
        if (tickets.length === 0) return res.status(404).json({ message: 'Chamado não encontrado' });
        
        const ticket = tickets[0];
        
        if (req.user.perfil === 'comum' && ticket.usuario_id !== req.user.id) {
            return res.status(403).json({ message: 'Acesso negado' });
        }
        
        // Get attachments
        const [attachments] = await db.query('SELECT * FROM anexos WHERE chamado_id = ?', [ticket.id]);
        ticket.anexos = attachments;
        
        res.json(ticket);
    } catch (error) {
        next(error);
    }
};

exports.updateTicket = async (req, res, next) => {
    try {
        const { status, prioridade, tecnico_id, solucao } = req.body;
        const ticketId = req.params.id;
        
        let updateFields = [];
        let params = [];
        
        if (status) { updateFields.push('status = ?'); params.push(status); }
        if (prioridade) { updateFields.push('prioridade = ?'); params.push(prioridade); }
        if (tecnico_id !== undefined) { updateFields.push('tecnico_id = ?'); params.push(tecnico_id); }
        if (solucao) { updateFields.push('solucao = ?'); params.push(solucao); }
        
        if (status === 'fechado') {
            updateFields.push('data_fechamento = NOW()');
        }
        
        if (updateFields.length === 0) {
            return res.status(400).json({ message: 'Nenhum dado fornecido para atualização' });
        }
        
        const query = `UPDATE chamados SET ${updateFields.join(', ')} WHERE id = ?`;
        params.push(ticketId);
        
        await db.query(query, params);
        res.json({ message: 'Chamado atualizado com sucesso' });
    } catch (error) {
        next(error);
    }
};

exports.deleteTicket = async (req, res, next) => {
    try {
        await db.query('DELETE FROM chamados WHERE id = ?', [req.params.id]);
        res.json({ message: 'Chamado removido' });
    } catch (error) {
        next(error);
    }
};

exports.uploadAttachment = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Nenhum arquivo enviado' });
        }
        
        const arquivo_url = `/uploads/${req.file.filename}`;
        
        await db.query(
            'INSERT INTO anexos (chamado_id, nome_arquivo, caminho_arquivo, data_upload) VALUES (?, ?, ?, NOW())',
            [req.params.id, req.file.originalname, arquivo_url]
        );
        
        res.json({ message: 'Arquivo anexado', url: arquivo_url });
    } catch (error) {
        next(error);
    }
};
