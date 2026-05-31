# 🚀 NexDesk - Sistema Help Desk Corporativo

![Versão](https://img.shields.io/badge/vers%C3%A3o-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0-success.svg)
![Docker](https://img.shields.io/badge/docker-ready-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

O **NexDesk** é um sistema web corporativo, moderno e responsivo para o gerenciamento de suporte técnico e chamados de TI. Projetado com arquitetura **MVC** e focado na facilidade de uso, ele provê controle total sobre chamados, inventário de equipamentos, Service Level Agreement (SLA) e níveis de acesso (RBAC).

---

## ✨ Principais Funcionalidades

- **Gestão de Chamados (Tickets)**: Abertura, priorização, atualização de status, encerramento e histórico completo.
- **Painel Gerencial (Dashboard)**: Métricas em tempo real com gráficos analíticos focados em SLA e status operacional.
- **Inventário de Equipamentos**: Controle patrimonial vinculado a setores, com registro de status (ativo, inativo, manutenção).
- **Controle de SLA Dinâmico**: Visualização de prazos e tickets atrasados de forma proativa.
- **Upload Seguro de Anexos**: Envio de arquivos essenciais na criação de chamados, centralizados via Multer.
- **Interface Premium**: Design corporativo (inspirado no padrão Atlassian/Zendesk) com suporte nativo ao modo escuro (*Dark Mode*).
- **Controle de Acesso Baseado em Perfis (RBAC)**: Regras distintas para Administradores, Técnicos e Usuários Comuns.

---

## 🛠️ Tecnologias e Stack

### **Frontend**
- HTML5, CSS3 & JavaScript (Vanilla, ES6+)
- **[Bootstrap 5](https://getbootstrap.com/)**: Componentes estruturais e grid.
- **[Chart.js](https://www.chartjs.org/)**: Renderização de métricas e dashboards.

### **Backend**
- **[Node.js (v20)](https://nodejs.org/)** & **[Express](https://expressjs.com/)**: API RESTful performática.
- **Autenticação**: JWT (JSON Web Tokens) e Bcrypt.
- **Uploads**: Multer para tratamento seguro de FormData.

### **Banco de Dados & Infraestrutura**
- **[MySQL 8](https://www.mysql.com/)**: Banco de dados relacional.
- **[Docker & Docker Compose](https://www.docker.com/)**: Orquestração e conteinerização.
- **[NGINX](https://www.nginx.com/)**: Servidor Web Estático e Proxy Reverso.

---

## 🚀 Como Executar Localmente (Ambiente Docker)

O projeto já está estruturado para subir imediatamente através do Docker, sem a necessidade de configurações manuais pesadas.

### 1. Pré-requisitos
- [Docker Desktop](https://www.docker.com/products/docker-desktop) instalado e rodando em sua máquina.

### 2. Configuração
Na raiz do projeto, certifique-se de que o arquivo `.env` existe e está configurado (pode copiar do modelo).
```bash
cp .env.example .env
```

### 3. Subindo os Containers
Inicie todos os serviços orquestrados através do seu terminal:

```bash
docker-compose up -d --build
```

O Docker construirá simultaneamente:
- **`helpdesk_db`**: Instância do MySQL com tabelas populadas via `schema.sql`.
- **`helpdesk_api`**: O servidor backend executando Node.js.
- **`helpdesk_nginx`**: O web server responsável por rotear o tráfego estático da porta 80 e lidar com o proxy da `/api`.

### 4. Acessando o Sistema
Com os containers online, acesse em seu navegador web:
👉 **[http://localhost](http://localhost)**

**Credenciais Padrão (Administrador)**
- **E-mail:** `admin@helpdesk.local`
- **Senha:** `admin123`

---

## 📂 Estrutura de Diretórios Resumida
```text
/
├── backend/            # API REST (Node.js/Express)
│   ├── src/
│   │   ├── controllers/# Regras de negócio e rotas
│   │   ├── middlewares/# Interceptadores (Autenticação, Upload, RBAC)
│   │   └── server.js   # Inicialização do Express
│   └── Dockerfile      # Configuração da Imagem Node
│
├── frontend/           # Arquivos estáticos servidos pelo NGINX
│   ├── css/            # Estilização Global e Customizada
│   ├── js/             # Lógica de consumo de API (fetch)
│   └── pages/          # Estruturas em HTML (Dashboard, etc.)
│
├── database/           # Scripts SQL (DDL e Seeds)
├── nginx/              # Configurações de rotas do Proxy
└── docker-compose.yml  # Orquestração de microserviços
```

---

## 🔒 Segurança e Boas Práticas

- **Criptografia Simétrica**: Hash automático de senhas no MySQL usando `bcrypt`.
- **Rotas Privadas**: O sistema checa seções utilizando Tokens JWT temporários e válidos no `authMiddleware`.
- **Gateway Limitado**: O NGINX encapsula e protege portas expostas da API, prevenindo acesso direto a serviços críticos.
- **Tratamento de Anexos**: Tipos de MIME definidos pelo servidor (impedindo o upload de malwares `.exe` ou scripts nos chamados).

---
*Desenvolvido focado na alta produtividade técnica e melhor experiência corporativa do usuário.*
