# 1. Painel de Agendamentos — Salão de Beleza (Front-End)

Aplicação **Front-End** para gerenciamento de **clientes** e **agendamentos**, desenvolvida com **HTML, CSS e JavaScript puro (Vanilla JS)**.

O projeto simula um sistema real de uso comercial (salões de beleza, barbearias, clínicas e estúdios), com **CRUD completo**, regras de negócio e **persistência de dados no navegador via LocalStorage**, sem necessidade de backend.

Projeto desenvolvido com foco **acadêmico** e também como **item de portfólio profissional**, **sem usar frameworks SPA** (Angular, React, Vue)

---

## 2. Funcionalidades

### 2.1 Gestão de Clientes

* Cadastrar clientes (nome, celular e e-mail)
* Listar clientes cadastrados
* Editar dados do cliente
* Excluir cliente
* Exclusão automática de todos os agendamentos vinculados ao cliente removido (regra de negócio)

### 2.2 Gestão de Agendamentos

* Cadastro de agendamentos com:
  * Cliente vinculado deve ser cadastrado com sucesso
  * Data e hora obrigatórios
  * Serviços (múltipla seleção)
  * Observações (opcional)
* Listar agendamentos ordenados por data e hora
* Editar agendamentos
* Excluir agendamentos

---

## 3. Regras de Negócio 

### 3.1 Clientes

* Nome obrigatório
* Celular obrigatório com **máscara automática** no formato: `(00) 00000-0000`
* E-mail **opcional**, com validação de existir `@`
* Relacionamento **Cliente → Agendamento**

### 3.2 Agendamentos

* Cliente obrigatório
* Data e Hora obrigatórias
* Pelo menos um serviço selecionado
* Múltiplos serviços permitidos
* Observação **opcional**
* Exclusão em cascata ao remover um cliente, todos os seus agendamentos são removidos automaticamente

---

## 4. Objetivo do Projeto

Demonstrar domínio prático de:

* Manipulação do **DOM**
* Lógica de **CRUD**
* Organização de código em JavaScript
* Persistência de dados no Front-End
* Boas práticas de desenvolvimento web

---

## 5. Tecnologias Utilizadas

* **HTML5** — Estrutura semântica
* **CSS3** — Estilização personalizada
* **Bootstrap 5.3** — Layout responsivo e UI
* **JavaScript (Vanilla JS)** — Lógica e regras de negócio
* **LocalStorage** — Persistência de dados no navegador:

---

## 6. Estrutura do Projeto

```text
/
├── index.html        # Interface principal
├── styles.css        # Estilos personalizados
├── scripts.js        # Lógica (CRUD, regras e LocalStorage)
└── README.md         # Documentação do projeto
```

---

## 8. Como Executar

1. Clone o repositório ou baixe os arquivos
2. Abra o arquivo `index.html` diretamente no navegador

✔️ Não requer servidor
✔️ Não requer instalação
✔️ Funciona offline

---

## 9. Boas Práticas Aplicadas

* JavaScript organizado por responsabilidades
* Uso de **IIFE** para evitar escopo global
* Delegação de eventos para melhor performance
* Escape básico de HTML contra injeção de código
* Código comentado e legível
* Interface responsiva com Bootstrap

---

## 10. Testes

Ao iniciar o projeto pela primeira vez:

* Clientes de exemplo são criados automaticamente
* Agendamentos de exemplo são inseridos

Isso facilita testes e demonstração do sistema.

---

## 11. Possíveis Evoluções

* Autenticação de usuários
* Filtros e busca avançada
* Exportação de dados
* Migração para banco de dados relacional
