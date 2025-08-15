# CRUD - Gerenciador de Funcionários

Este projeto é uma aplicação web CRUD (Create, Read, Update, Delete) para gerenciamento de funcionários, desenvolvida com React no frontend e uma API REST no backend. O objetivo é permitir ao usuário cadastrar, listar, editar e remover funcionários, tudo com uma interface moderna e responsiva.

---

## Funcionalidades

- Adicionar funcionários
- Listar funcionários
- Remover funcionários
- Layout responsivo

---

## Tecnologias Utilizadas

- **Frontend:** React, Tailwind CSS, React Router DOM
- **Backend:** Node.js, Express, (opcional: JSON Server para prototipagem)

---

## Estrutura do Projeto

```
crud/
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── EmployeeInput.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   └── Employee.jsx
│   │   ├── Pages/
│   │   │   └── Principal.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   └── ...
├── backend/
│   ├── server.js
│   └── ...
└── README.md
```

---

## Instalação e Execução

### 1. Clone o repositório

```
git clone https://github.com/seu-usuario/crud.git
cd crud
```

### 2. Instale as dependências do frontend

```
cd frontend
npm install
```

### 3. Instale as dependências do backend

```
cd ../backend
npm install
```

### 4. Inicie o backend

```
node server.js
```
> Ou use `json-server --watch db.json --port 3000` se estiver usando JSON Server.

### 5. Inicie o frontend

```
cd ../frontend
npm start
```

---

## Contribuição

1. Fork este repositório
2. Crie uma branch: `git checkout -b minha-feature`
3. Commit suas alterações: `git commit -m 'Minha nova feature'`
4. Push para o branch: `git push origin minha-feature`
5. Abra um Pull Request

---

## Licença

Este projeto está sob a licença MIT.

---

## Autor

Desenvolvido por Nicoli Kassa.  
Contato: kassanicoli@gmail.com

---
