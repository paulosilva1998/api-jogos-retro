# 🎮 API em Jogos Retrô

Uma API REST desenvolvida em Node.js para gerenciar jogos antigos, jogadores e pontuações (high scores). Projeto construído utilizando o padrão arquitetural MVC (Model-View-Controller) e integrado a um banco de dados relacional.

---

## 🚀 Tecnologias Utilizadas

*   **Node.js** (Ambiente de execução)
*   **Express** (Framework web para criação de rotas e APIs)
*   **MySQL2** (Driver de conexão com o banco de dados MySQL)
*   **Dotenv** (Gerenciamento de variáveis de ambiente seguras)

---

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:
*   [Node.js](https://nodejs.org/) (versão 18 ou superior)
*   [MySQL Workbench](https://www.mysql.com/products/workbench/) ou outro gerenciador MySQL de sua preferência.
*   Um cliente HTTP como [Postman](https://www.postman.com/) ou [Insomnia](https://insomnia.rest/) para testar as rotas.

---

## 💾 Configuração do Banco de Dados

Abra o **MySQL Workbench** (ou o terminal do MySQL), crie uma nova conexão se necessário, e execute o seguinte script SQL para criar o banco de dados e as tabelas:

```sql
CREATE DATABASE IF NOT EXISTS jogos_retro;
USE jogos_retro;

CREATE TABLE jogos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    plataforma VARCHAR(100),
    ano_lancamento INT
);

CREATE TABLE jogadores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    nickname VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE pontuacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    jogo_id INT,
    jogador_id INT,
    pontuacao INT NOT NULL,
    data_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (jogo_id) REFERENCES jogos(id) ON DELETE CASCADE,
    FOREIGN KEY (jogador_id) REFERENCES jogadores(id) ON DELETE CASCADE
);
