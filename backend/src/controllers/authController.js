const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

exports.register = async (req, res, next) => {
    try {
        const { nome, email, senha, setor_id } = req.body;
        
        // Validate required fields
        if (!nome || !email || !senha) {
            return res.status(400).json({ message: 'Nome, e-mail e senha são obrigatórios.' });
        }

        // Check if user exists
        const [existing] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'E-mail já cadastrado.' });
        }

        const hashedSenha = await bcrypt.hash(senha, 10);
        
        // Default role is 'comum'
        const perfil = 'comum';
        const finalSetor = setor_id || null;
        
        const [result] = await db.query(
            'INSERT INTO usuarios (nome, email, senha, perfil, setor_id) VALUES (?, ?, ?, ?, ?)',
            [nome, email, hashedSenha, perfil, finalSetor]
        );

        res.status(201).json({ message: 'Usuário registrado com sucesso', userId: result.insertId });
    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({ message: 'E-mail e senha são obrigatórios.' });
        }

        console.log('Login attempt:', { email });

        const [users] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);

        console.log('User lookup result:', users);

        if (users.length === 0) {
            return res.status(401).json({ message: 'Credenciais inválidas.' });
        }
    
        
        const user = users[0];
        
        // Handle users with empty passwords (if any from migration)
        if (!user.senha) {
             return res.status(401).json({ message: 'Credenciais inválidas.' });
        }

        const isValid = await bcrypt.compare(senha, user.senha);
        
        if (!isValid) {
            return res.status(401).json({ message: 'Credenciais inválidas.' });
        }
        
        const token = jwt.sign(
            { id: user.id, perfil: user.perfil, setor_id: user.setor_id },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: '8h' }
        );
        
        res.json({
            message: 'Login realizado com sucesso',
            token,
            user: { id: user.id, nome: user.nome, email: user.email, perfil: user.perfil }
        });
    } catch (error) {
        next(error);
    }
};
