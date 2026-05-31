const db = require('../config/db');
const bcrypt = require('bcrypt');

exports.getProfile = async (req, res, next) => {
    try {
        const [users] = await db.query(
            'SELECT u.id, u.nome, u.email, u.perfil, s.nome as setor_nome FROM usuarios u LEFT JOIN setores s ON u.setor_id = s.id WHERE u.id = ?',
            [req.user.id]
        );
        
        if (users.length === 0) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }
        
        res.json(users[0]);
    } catch (error) {
        next(error);
    }
};

exports.updateProfile = async (req, res, next) => {
    try {
        const { nome, senha } = req.body;
        let updateQuery = 'UPDATE usuarios SET nome = ?';
        let queryParams = [nome];
        
        if (senha) {
            const hashedSenha = await bcrypt.hash(senha, 10);
            updateQuery += ', senha = ?';
            queryParams.push(hashedSenha);
        }
        
        updateQuery += ' WHERE id = ?';
        queryParams.push(req.user.id);
        
        await db.query(updateQuery, queryParams);
        res.json({ message: 'Perfil atualizado com sucesso' });
    } catch (error) {
        next(error);
    }
};

// Admin routes
exports.listUsers = async (req, res, next) => {
    try {
        const [users] = await db.query(
            'SELECT u.id, u.nome, u.email, u.perfil, u.setor_id, s.nome as setor_nome FROM usuarios u LEFT JOIN setores s ON u.setor_id = s.id'
        );
        res.json(users);
    } catch (error) {
        next(error);
    }
};

exports.createUser = async (req, res, next) => {
    try {
        const { nome, email, senha, perfil, setor_id } = req.body;
        const hashedSenha = await bcrypt.hash(senha, 10);
        
        const [result] = await db.query(
            'INSERT INTO usuarios (nome, email, senha, perfil, setor_id) VALUES (?, ?, ?, ?, ?)',
            [nome, email, hashedSenha, perfil, setor_id || null]
        );
        
        res.status(201).json({ message: 'Usuário criado', userId: result.insertId });
    } catch (error) {
        next(error);
    }
};

exports.getUser = async (req, res, next) => {
    try {
        const [users] = await db.query('SELECT id, nome, email, perfil, setor_id FROM usuarios WHERE id = ?', [req.params.id]);
        if (users.length === 0) return res.status(404).json({ message: 'Não encontrado' });
        res.json(users[0]);
    } catch (error) {
        next(error);
    }
};

exports.updateUser = async (req, res, next) => {
    try {
        const { nome, email, perfil, setor_id } = req.body;
        await db.query(
            'UPDATE usuarios SET nome = ?, email = ?, perfil = ?, setor_id = ? WHERE id = ?',
            [nome, email, perfil, setor_id || null, req.params.id]
        );
        res.json({ message: 'Usuário atualizado' });
    } catch (error) {
        next(error);
    }
};

exports.deleteUser = async (req, res, next) => {
    try {
        await db.query('DELETE FROM usuarios WHERE id = ?', [req.params.id]);
        res.json({ message: 'Usuário removido' });
    } catch (error) {
        next(error);
    }
};
