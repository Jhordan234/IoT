import React from 'react';
import { useSensors } from '../hooks/useSensors';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, Cell, AreaChart, Area } from 'recharts';
import { Database, TrendingUp, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const { data, loading } = useSensors();

  if (loading) return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50">
      <h2 className="text-slate-400 animate-pulse font-bold text-xl">Sincronizando registros...</h2>
    </div>
  );

  // Formateamos etiquetas para el eje X (Muestra 1, Muestra 2...)
  const chartData = data.map((item, index) => ({
    ...item,
    name: `M${index + 1}`,
  }));

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-10 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Superior */}
        <div className="flex justify-between items-center mb-10 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-200">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-800">Panel IoT Comparativo</h1>
            <p className="text-slate-500 font-medium">Análisis en tiempo real de {data.length} muestras de Firebase</p>
          </div>
          <div className="bg-blue-600 text-white px-8 py-4 rounded-3xl font-black text-3xl shadow-xl shadow-blue-100">
            {data.length}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          
          {/* 1. GRÁFICO DE ÁREA - TENDENCIA TEMP vs HUM */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="text-orange-500" />
              <h2 className="font-bold text-lg text-slate-700">Variación: Temperatura y Humedad</h2>
            </div>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorHum" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                  <Legend verticalAlign="top" height={40}/>
                  <Area type="monotone" dataKey="temp" name="Temperatura (°C)" stroke="#f97316" fillOpacity={1} fill="url(#colorTemp)" strokeWidth={4} />
                  <Area type="monotone" dataKey="hum" name="Humedad (%)" stroke="#3b82f6" fillOpacity={1} fill="url(#colorHum)" strokeWidth={4} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 2. GRÁFICO DE BARRAS - COMPARATIVA DE CO2 (SOLUCIÓN AL ERROR DEL TOKEN) */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="text-emerald-500" />
              <h2 className="font-bold text-lg text-slate-700">Diferencial de CO2 por Registro</h2>
            </div>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '20px', border: 'none'}} />
                  <Bar dataKey="co2" name="CO2 (ppm)" radius={[12, 12, 0, 0]} barSize={40}>
                    {chartData.map((entry, index) => {
                      // Usamos variable externa para evitar el error de token '>'
                      const isHigh = entry.co2 > 1000;
                      return <Cell key={`cell-${index}`} fill={isHigh ? '#ef4444' : '#10b981'} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <p className="text-[10px] text-center text-slate-400 mt-4 font-bold uppercase tracking-widest">
                Rojo: Alerta Crítica (&gt; 1000 ppm)
              </p>
            </div>
          </div>

        </div>

        {/* TABLA DE REGISTROS (La que ya tenías perfecta) */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
            <Database className="text-slate-400" size={24} />
            <h2 className="font-black text-xl text-slate-700">Historial Estructural de Datos</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 bg-white">
                  <th className="px-10 py-5">Muestra</th>
                  <th className="px-10 py-5">Temperatura</th>
                  <th className="px-10 py-5">Humedad</th>
                  <th className="px-10 py-5">CO2</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((item, index) => (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-all">
                    <td className="px-10 py-5 font-bold text-slate-400"># {index + 1}</td>
                    <td className="px-10 py-5 font-black text-orange-500 text-lg">{item.temp}°C</td>
                    <td className="px-10 py-5 font-black text-blue-500 text-lg">{item.hum}%</td>
                    <td className="px-10 py-5 font-black text-emerald-600 text-lg">
                      {item.co2} <span className="text-[10px] font-medium text-slate-400">ppm</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;