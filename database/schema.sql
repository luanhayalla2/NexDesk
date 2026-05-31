CREATE DATABASE IF NOT EXISTS helpdesk;
USE helpdesk;

CREATE TABLE IF NOT EXISTS setores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    perfil ENUM('admin', 'tecnico', 'comum') DEFAULT 'comum',
    setor_id INT,
    FOREIGN KEY (setor_id) REFERENCES setores(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS inventario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    patrimonio VARCHAR(50) UNIQUE,
    tipo VARCHAR(50),
    status ENUM('ativo', 'manutencao', 'inativo') DEFAULT 'ativo',
    setor_id INT,
    FOREIGN KEY (setor_id) REFERENCES setores(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS chamados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descricao TEXT NOT NULL,
    status ENUM('aberto', 'em_andamento', 'fechado') DEFAULT 'aberto',
    prioridade ENUM('baixa', 'media', 'alta') DEFAULT 'baixa',
    usuario_id INT NOT NULL,
    tecnico_id INT,
    equipamento_id INT,
    data_abertura DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_fechamento DATETIME NULL,
    data_vencimento_sla DATETIME NULL,
    solucao TEXT,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (tecnico_id) REFERENCES usuarios(id),
    FOREIGN KEY (equipamento_id) REFERENCES inventario(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS anexos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chamado_id INT NOT NULL,
    nome_arquivo VARCHAR(255) NOT NULL,
    caminho_arquivo VARCHAR(255) NOT NULL,
    data_upload DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (chamado_id) REFERENCES chamados(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    acao VARCHAR(255) NOT NULL,
    usuario_id INT,
    data_log DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

-- Seed Initial Admin User (password is 'admin123' encrypted with bcrypt salt rounds 10)
INSERT IGNORE INTO usuarios (nome, email, senha, perfil) 
VALUES ('Administrador', 'admin@helpdesk.local', '$2b$10$wE9m04J5t59Q/l7V9QY0a.z0GqK7iL89XJ.yZqV.9.K8eE8p9yZ.W', 'admin');
