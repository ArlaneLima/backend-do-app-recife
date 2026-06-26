# ⚙️ Backend — App Recife

Desenvolvido por **Ludmilla Arlane de Oliveira Dias Lima**

---

##  Sobre o Backend

Servidor desenvolvido em **Node.js com Express** para dar suporte ao App Recife. Responsável por intermediar a comunicação com a API do Portal de Dados Abertos da Cidade do Recife, além de persistir as localizações e os medicamentos favoritos do usuário.

---

##  Estrutura do Projeto

```
backend/
├── server.js              # Configuração principal do servidor
├── routes/
│   ├── medicamentosRoutes.js  # Rota GET de medicamentos (Dados Recife)
│   ├── localizacaoRoutes.js   # Rotas GET e POST de localização
│   └── favoritosRoutes.js     # Rotas GET, POST e DELETE de favoritos
├── controllers/
│   └── localizacaoController.js  # Lógica de leitura e escrita de localizações
├── data/
│   ├── localizacoes.json      # Arquivo de persistência das localizações
│   └── favoritos.json         # Arquivo de persistência dos favoritos
└── package.json
```

---

##  Rotas disponíveis

### Medicamentos
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/medicamentos` | Busca medicamentos da API do Dados Recife e retorna para o app |

### Localizações
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/localizacoes` | Lista todas as localizações salvas |
| POST | `/localizacoes` | Salva a localização atual do usuário |

### Favoritos
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/favoritos` | Lista todos os medicamentos favoritos salvos |
| POST | `/favoritos` | Salva um medicamento como favorito |
| DELETE | `/favoritos/:id` | Remove um medicamento dos favoritos pelo id |

---

##  API do Dados Recife

O backend consome a seguinte API do Portal de Dados Abertos da Cidade do Recife:

```
https://dados.recife.pe.gov.br/api/action/datastore_search?resource_id=537f0b95-4eb7-4912-9d7c-32caf9fd68ac&limit=250
```

---

##  Tecnologias Utilizadas

- Node.js
- Express
- CORS

---

##  Como Executar Localmente

### Pré-requisitos
- Node.js instalado
- Celular e PC na mesma rede Wi-Fi

---

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/app-recife-backend.git
cd backend
```

---

### 2. Instalar as dependências

```bash
npm install
```

---

### 3. Iniciar o servidor

```bash
node server.js
```

O terminal deve exibir:
```
Servidor rodando na porta 3000
```

---

### 4. Verificar se está funcionando

Abra o navegador e acesse:
```
http://localhost:3000/medicamentos
```

Deve retornar a lista de medicamentos da API do Dados Recife.

---

##  Observação importante

O app React Native se comunica com este backend pelo IP local da máquina. Certifique-se de que o celular e o PC estão na **mesma rede Wi-Fi**. Para descobrir o IP da máquina, execute no terminal:

```bash
ipconfig
```

E atualize o IP nos arquivos de tela do app (`LocationScreen.js`, `MedicamentosScreen.js` e `FavoritosScreen.js`).

---

##  Fonte dos Dados

[Portal de Dados Abertos da Cidade do Recife](https://dados.recife.pe.gov.br)
