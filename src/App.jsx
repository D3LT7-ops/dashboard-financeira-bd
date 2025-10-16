import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, CreditCard, Wallet, Plus, Trash2, Calendar } from 'lucide-react';

const App = () => {
  // Estado para armazenar todas as transações
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'receita', category: 'Salário', amount: 5000, date: '2025-10-01', description: 'Salário mensal' },
    { id: 2, type: 'despesa', category: 'Alimentação', amount: 800, date: '2025-10-05', description: 'Supermercado' },
    { id: 3, type: 'despesa', category: 'Transporte', amount: 300, date: '2025-10-07', description: 'Combustível' },
    { id: 4, type: 'receita', category: 'Freelance', amount: 1500, date: '2025-10-10', description: 'Projeto web' },
    { id: 5, type: 'despesa', category: 'Moradia', amount: 1200, date: '2025-10-15', description: 'Aluguel' },
  ]);

  // Estado para o formulário
  const [formData, setFormData] = useState({
    type: 'despesa',
    category: '',
    amount: '',
    date: '',
    description: ''
  });

  // Calcular métricas
  const totalReceitas = transactions
    .filter(t => t.type === 'receita')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDespesas = transactions
    .filter(t => t.type === 'despesa')
    .reduce((sum, t) => sum + t.amount, 0);

  const saldo = totalReceitas - totalDespesas;

  // Dados para gráfico de linha (evolução mensal)
  const monthlyData = [
    { mes: 'Jun', receitas: 4500, despesas: 2800 },
    { mes: 'Jul', receitas: 5200, despesas: 3100 },
    { mes: 'Ago', receitas: 4800, despesas: 2900 },
    { mes: 'Set', receitas: 5500, despesas: 3300 },
    { mes: 'Out', receitas: totalReceitas, despesas: totalDespesas },
  ];

  // Dados para gráfico de pizza (despesas por categoria)
  const despesasPorCategoria = transactions
    .filter(t => t.type === 'despesa')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const pieData = Object.entries(despesasPorCategoria).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#06b6d4', '#6366f1', '#8b5cf6'];

  // Função para adicionar transação
  const handleSubmit = () => {
    if (!formData.category || !formData.amount || !formData.date) return;

    const newTransaction = {
      id: Date.now(),
      type: formData.type,
      category: formData.category,
      amount: parseFloat(formData.amount),
      date: formData.date,
      description: formData.description
    };

    setTransactions([...transactions, newTransaction]);
    setFormData({ type: 'despesa', category: '', amount: '', date: '', description: '' });
  };

  // Função para deletar transação
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard Financeira</h1>
          <p className="text-purple-200">Controle suas finanças de forma inteligente</p>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-500/20 p-3 rounded-lg">
                <TrendingUp className="text-green-400" size={24} />
              </div>
              <span className="text-green-400 text-sm font-semibold">+12.5%</span>
            </div>
            <h3 className="text-gray-300 text-sm mb-1">Receitas</h3>
            <p className="text-3xl font-bold text-white">R$ {totalReceitas.toLocaleString('pt-BR')}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-500/20 p-3 rounded-lg">
                <TrendingDown className="text-red-400" size={24} />
              </div>
              <span className="text-red-400 text-sm font-semibold">-8.3%</span>
            </div>
            <h3 className="text-gray-300 text-sm mb-1">Despesas</h3>
            <p className="text-3xl font-bold text-white">R$ {totalDespesas.toLocaleString('pt-BR')}</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-500/20 p-3 rounded-lg">
                <Wallet className="text-blue-400" size={24} />
              </div>
              <span className={`text-sm font-semibold ${saldo >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {saldo >= 0 ? 'Positivo' : 'Negativo'}
              </span>
            </div>
            <h3 className="text-gray-300 text-sm mb-1">Saldo</h3>
            <p className={`text-3xl font-bold ${saldo >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              R$ {saldo.toLocaleString('pt-BR')}
            </p>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Gráfico de Linha */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-semibold mb-4">Evolução Mensal</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="mes" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line type="monotone" dataKey="receitas" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="despesas" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfico de Pizza */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-semibold mb-4">Despesas por Categoria</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Formulário e Transações */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulário */}
          <div className="lg:col-span-1 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-semibold mb-4 flex items-center gap-2">
              <Plus size={20} />
              Nova Transação
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-gray-300 text-sm mb-2 block">Tipo</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="despesa">Despesa</option>
                  <option value="receita">Receita</option>
                </select>
              </div>

              <div>
                <label className="text-gray-300 text-sm mb-2 block">Categoria</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                  placeholder="Ex: Alimentação"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm mb-2 block">Valor</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm mb-2 block">Data</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-gray-300 text-sm mb-2 block">Descrição</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                  placeholder="Opcional"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-colors"
              >
                Adicionar Transação
              </button>
            </div>
          </div>

          {/* Lista de Transações */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-white text-xl font-semibold mb-4">Transações Recentes</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {transactions.sort((a, b) => new Date(b.date) - new Date(a.date)).map(transaction => (
                <div key={transaction.id} className="bg-white/5 rounded-lg p-4 flex items-center justify-between border border-white/10">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`p-2 rounded-lg ${transaction.type === 'receita' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                      {transaction.type === 'receita' ? 
                        <TrendingUp className="text-green-400" size={20} /> : 
                        <TrendingDown className="text-red-400" size={20} />
                      }
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{transaction.category}</p>
                      <p className="text-gray-400 text-sm">{transaction.description}</p>
                      <p className="text-gray-500 text-xs">{new Date(transaction.date).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${transaction.type === 'receita' ? 'text-green-400' : 'text-red-400'}`}>
                        {transaction.type === 'receita' ? '+' : '-'} R$ {transaction.amount.toLocaleString('pt-BR')}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteTransaction(transaction.id)}
                      className="ml-4 p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="text-red-400" size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;