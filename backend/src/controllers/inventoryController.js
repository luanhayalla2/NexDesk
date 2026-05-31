const db = require('../config/db');

exports.listEquipment = async (req, res, next) => {
    try {
        const [equipment] = await db.query(
            'SELECT e.*, s.nome as setor_nome FROM inventario e LEFT JOIN setores s ON e.setor_id = s.id'
        );
        res.json(equipment);
    } catch (error) {
        next(error);
    }
};

exports.getEquipment = async (req, res, next) => {
    try {
        const [equipment] = await db.query('SELECT * FROM inventario WHERE id = ?', [req.params.id]);
        if (equipment.length === 0) return res.status(404).json({ message: 'Equipamento não encontrado' });
        res.json(equipment[0]);
    } catch (error) {
        next(error);
    }
};

exports.createEquipment = async (req, res, next) => {
    try {
        const { nome, patrimonio, tipo, status, setor_id } = req.body;
        const [result] = await db.query(
            'INSERT INTO inventario (nome, patrimonio, tipo, status, setor_id) VALUES (?, ?, ?, ?, ?)',
            [nome, patrimonio, tipo, status || 'ativo', setor_id]
        );
        res.status(201).json({ message: 'Equipamento cadastrado', equipmentId: result.insertId });
    } catch (error) {
        next(error);
    }
};

exports.updateEquipment = async (req, res, next) => {
    try {
        const { nome, patrimonio, tipo, status, setor_id } = req.body;
        await db.query(
            'UPDATE inventario SET nome = ?, patrimonio = ?, tipo = ?, status = ?, setor_id = ? WHERE id = ?',
            [nome, patrimonio, tipo, status, setor_id, req.params.id]
        );
        res.json({ message: 'Equipamento atualizado' });
    } catch (error) {
        next(error);
    }
};

exports.deleteEquipment = async (req, res, next) => {
    try {
        await db.query('DELETE FROM inventario WHERE id = ?', [req.params.id]);
        res.json({ message: 'Equipamento removido' });
    } catch (error) {
        next(error);
    }
};
