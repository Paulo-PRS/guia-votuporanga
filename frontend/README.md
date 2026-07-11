# 🌍 Votu - Guia do Cidadão de Votuporanga

Um aplicativo web interativo para explorar locais, eventos e pontos de interesse em Votuporanga, São Paulo, com integração com ChatGPT para assistência inteligente.

## 🚀 Features Principais

### ✨ Explorador de Locais
- 📍 Browse completo de locais em Votuporanga
- 🏷️ Filtros avançados por categoria (Parques, Esportes, Cultura)
- ♿ Filtros por comodidades (Acessibilidade, Banheiros, Bebedouros, Pet-friendly, Quadras)
- 📊 Estatísticas dinâmicas de infraestrutura por categoria

### 📅 Gestão de Eventos
- 🎉 Criar e visualizar eventos agendados
- ✅ Validação completa de dados com feedback visual
- 💾 Persistência automática em localStorage
- 📱 Interface responsiva

### 🤖 Assistente de IA
- 💬 ChatGPT integrado com contexto de locais e eventos
- 🔐 Configuração segura de API Key
- 📖 Recomendações personalizadas

### 🛠️ Console do Desenvolvedor
- 📋 Logs em tempo real de chamadas API/SQL
- 🔍 Simulação de operações de banco de dados

## 🎯 Melhorias Implementadas (v2.0)

### 1. Validação Robusta de Formulários ✅
- Validação em tempo real de campos obrigatórios
- Mensagens de erro específicas e claras
- Validação de datas futuras
- Verificação de existência de local

### 2. Persistência de Dados ✅
- localStorage para salvar locais e eventos
- Dados persistem após recarregar a página
- Suporte para criação de novos eventos

### 3. Feedback Visual Melhorado ✅
- Notificações flutuantes (sucesso/erro)
- Bordas vermelhas em campos com erros
- Indicadores visuais com ⚠️ para problemas

### 4. Dados Expandidos ✅
- ✅ 2 locais de Esportes adicionados:
  - Complexo Esportivo Ronaldo Russ
  - Pista de Skate Votu Ramps
- ✅ Estatísticas de Esportes agora funcionam corretamente

### 5. Segurança ✅
- `.env.example` para configuração de API
- `.gitignore` atualizado para proteger credenciais
- Avisos sobre exposição de API Key

## 📋 Como Usar

### 1. Instalar e Executar
```bash
npm install
npm run dev
```

Abra [http://localhost:5174](http://localhost:5174)

### 2. Configurar ChatGPT (Opcional)
1. Crie uma conta em [OpenAI](https://platform.openai.com)
2. Gere uma [API Key](https://platform.openai.com/api-keys)
3. Cole a chave no modal que aparece ao abrir o chat
4. Clique em "Salvar e Continuar"

> ⚠️ **Segurança**: Nunca compartilhe sua API Key. A chave é armazenada localmente no seu navegador.

### 3. Usar o Explorador
- Use os filtros para encontrar locais
- Clique em "Detalhes" para informações completas
- Crie eventos na seção "Novo Evento"

## 🏗️ Estrutura do Projeto

```
votu-guia-cidadao/
├── src/
│   ├── App.jsx              # Componente principal
│   ├── ChatComponent.jsx    # Integração com OpenAI
│   ├── main.jsx
│   ├── index.css
│   └── App.css
├── public/                  # Arquivos estáticos
├── .env.example            # Template de variáveis de ambiente
├── .gitignore              # Arquivos ignorados por git
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🛡️ Segurança & Boas Práticas

### ✅ Implementado
- Validação de entrada de usuário
- Proteção de credenciais (não commitar .env)
- localStorage para dados sensíveis locais
- Mensagens de erro úteis sem expor detalhes internos

### ⚠️ Para Produção
- [ ] Implementar backend próprio (não usar chave de API no cliente)
- [ ] Banco de dados real (PostgreSQL)
- [ ] Autenticação real (JWT)
- [ ] Rate limiting nas APIs
- [ ] CORS configurado

## 🐛 Problemas Conhecidos & Roadmap

| Prioridade | Problema | Status |
|-----------|----------|--------|
| 🔴 CRÍTICA | API Key no cliente | ⚠️ Requer backend |
| 🟡 MÉDIA | Adicionar mais categorias | ⏳ Pendente |
| 🟡 MÉDIA | Mapa interativo | ⏳ Pendente |
| 🟢 BAIXA | Modo escuro | ⏳ Pendente |

## 💻 Stack Técnico

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **IA**: OpenAI API (GPT-3.5-turbo)
- **Persistência**: localStorage + IndexedDB (futuro)
- **Build**: Vite 5

## 📦 Dependências Principais

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "openai": "^4.x.x",
  "tailwindcss": "^4.3.2"
}
```

## 🤝 Como Contribuir

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é um trabalho educacional. Use livremente! 

## 👥 Autor

Desenvolvido como parte do projeto educacional de Votuporanga.

---

## 🆘 Suporte

Encontrou um problema? [Abra uma issue](https://github.com/seu-usuario/votu-guia-cidadao/issues)

---

**Última atualização**: Julho 2026
**Versão**: 2.0 com melhorias de validação e persistência
