import React, { useState, useRef, useEffect } from 'react';
import OpenAI from 'openai';

const ChatComponent = ({ locais, eventos }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: 'Olá! 👋 Sou o assistente de Votuporanga. Como posso ajudar você a encontrar o melhor local ou evento na cidade?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showApiKeyModal, setShowApiKeyModal] = useState(!localStorage.getItem('openai_api_key'));
  const messagesEndRef = useRef(null);

  // Carregar chave API do localStorage
  useEffect(() => {
    const savedKey = localStorage.getItem('openai_api_key');
    if (savedKey) {
      setApiKey(savedKey);
      setShowApiKeyModal(false);
    }
  }, []);

  // Auto-scroll para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSaveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('openai_api_key', apiKey);
      setShowApiKeyModal(false);
    }
  };

  const criarContextoLocais = () => {
    return locais.map(l => 
      `${l.nome} (${l.categoria}): ${l.descricao} - Endereço: ${l.endereco} - Horário: ${l.horario} - Contato: ${l.contato}`
    ).join('\n');
  };

  const criarContextoEventos = () => {
    return eventos.map(e => {
      const local = locais.find(l => l.id === e.local_id);
      return `${e.nome} em ${local?.nome}: ${e.descricao} - Data/Hora: ${e.data_hora} - Custo: ${e.custo}`;
    }).join('\n');
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !apiKey.trim()) {
      alert('Por favor, configure sua chave de API do OpenAI primeiro.');
      return;
    }

    // Adicionar mensagem do usuário
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const client = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true
      });

      const systemPrompt = `Você é um assistente turístico especializado em Votuporanga, São Paulo. 
Você conhece todos os locais e eventos da cidade e pode fazer recomendações personalizadas.
Aqui estão os locais disponíveis:
${criarContextoLocais()}

Aqui estão os eventos próximos:
${criarContextoEventos()}

Responda em português de forma amigável e informativa. Se o usuário perguntar sobre um lugar específico, 
forneça detalhes completos incluindo endereço, horário, custo e comodidades disponíveis.`;

      const response = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.map(m => ({
            role: m.role,
            content: m.content
          })),
          { role: 'user', content: inputValue }
        ],
        temperature: 0.7,
        max_tokens: 500
      });

      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.choices[0].message.content,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `❌ Erro: ${error.message}. Verifique sua chave de API do OpenAI.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Modal de Configuração de API Key */}
      {showApiKeyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">🔑 Configurar OpenAI API</h2>
            <p className="text-slate-600 mb-4 text-sm">
              Para usar o assistente de IA, você precisa de uma chave API do OpenAI. 
              <a 
                href="https://platform.openai.com/api-keys" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-teal-600 hover:underline ml-1"
              >
                Obtenha aqui
              </a>
            </p>
            <input
              type="password"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 mb-4 font-mono text-sm"
            />
            <button
              onClick={handleSaveApiKey}
              className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-bold py-2.5 rounded-lg hover:shadow-lg transition"
            >
              ✓ Salvar e Continuar
            </button>
            <button
              onClick={() => setShowApiKeyModal(false)}
              className="w-full mt-2 bg-slate-200 text-slate-700 font-bold py-2.5 rounded-lg hover:bg-slate-300 transition"
            >
              Pular por agora
            </button>
          </div>
        </div>
      )}

      {/* Botão Flutuante do Chat */}
      {!showChat && (
        <button
          onClick={() => setShowChat(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-full shadow-2xl hover:shadow-3xl flex items-center justify-center text-2xl transition-all transform hover:scale-110 z-40 border-4 border-white"
          title="Abrir chat com IA"
        >
          💬
        </button>
      )}

      {/* Chat Container */}
      {showChat && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col border border-slate-200 z-40">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🤖</span>
              <div>
                <h3 className="font-bold">Assistente de Votuporanga</h3>
                <p className="text-xs text-teal-100">Powered by ChatGPT</p>
              </div>
            </div>
            <button
              onClick={() => setShowChat(false)}
              className="text-2xl hover:bg-white/20 w-8 h-8 flex items-center justify-center rounded-lg transition"
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-50 to-white">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-teal-600 text-white rounded-br-none'
                      : 'bg-slate-200 text-slate-800 rounded-bl-none'
                  } shadow-sm`}
                >
                  <p className="text-sm break-words">{message.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-200 text-slate-800 px-4 py-3 rounded-lg rounded-bl-none">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-slate-600 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-200 p-4 bg-white rounded-b-2xl">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua pergunta..."
                disabled={isLoading}
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100 disabled:bg-slate-100 text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed font-bold"
              >
                📤
              </button>
            </div>
            <button
              onClick={() => setShowApiKeyModal(true)}
              className="text-xs text-slate-500 hover:text-teal-600 mt-2 underline"
            >
              Alterar chave de API
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatComponent;
