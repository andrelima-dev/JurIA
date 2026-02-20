import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Clock, AlertTriangle } from 'lucide-react';
import { mockPrazos } from '../../mocks/data';

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

export default function Prazos() {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1)); // Fev 2026
    const [selectedDate, setSelectedDate] = useState(null);

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    const days = useMemo(() => {
        const arr = [];
        for (let i = 0; i < firstDayOfMonth; i++) arr.push(null);
        for (let i = 1; i <= daysInMonth; i++) arr.push(i);
        return arr;
    }, [firstDayOfMonth, daysInMonth]);

    const getPrazosForDay = (day) => {
        if (!day) return [];
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return mockPrazos.filter(p => p.data === dateStr);
    };

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    const today = new Date();
    const isToday = (day) => day && today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

    const selectedPrazos = selectedDate ? getPrazosForDay(selectedDate) : [];

    const allPrazos = mockPrazos.filter(p => {
        const d = new Date(p.data);
        return d.getMonth() === month && d.getFullYear() === year;
    });

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white">Prazos - Calendário Jurídico</h1>
                <p className="text-dark-400 text-sm mt-1">{allPrazos.length} prazos neste mês</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <div className="lg:col-span-2 bg-dark-800/50 rounded-2xl border border-dark-700/50 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <button onClick={prevMonth} className="p-2 hover:bg-dark-700 rounded-lg transition-colors text-dark-400 hover:text-white">
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <h2 className="text-xl font-bold text-white">{MESES[month]} {year}</h2>
                        <button onClick={nextMonth} className="p-2 hover:bg-dark-700 rounded-lg transition-colors text-dark-400 hover:text-white">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Weekday headers */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {DIAS_SEMANA.map(d => (
                            <div key={d} className="text-center text-xs font-medium text-dark-500 py-2">{d}</div>
                        ))}
                    </div>

                    {/* Days */}
                    <div className="grid grid-cols-7 gap-1">
                        {days.map((day, i) => {
                            const prazos = getPrazosForDay(day);
                            const hasUrgente = prazos.some(p => p.prioridade === 'Urgente');
                            const hasAlta = prazos.some(p => p.prioridade === 'Alta');
                            return (
                                <div
                                    key={i}
                                    onClick={() => day && setSelectedDate(day)}
                                    className={`
                    min-h-[80px] p-2 rounded-xl transition-all cursor-pointer
                    ${!day ? '' : 'hover:bg-dark-700/50'}
                    ${selectedDate === day ? 'bg-primary-500/10 border border-primary-500/30' : 'border border-transparent'}
                    ${isToday(day) ? 'bg-primary-500/5' : ''}
                  `}
                                >
                                    {day && (
                                        <>
                                            <span className={`text-sm font-medium ${isToday(day) ? 'text-primary-400' : 'text-dark-300'}`}>
                                                {day}
                                            </span>
                                            <div className="mt-1 space-y-1">
                                                {prazos.slice(0, 2).map((p, pi) => (
                                                    <div key={pi} className={`text-[10px] px-1.5 py-0.5 rounded truncate ${p.prioridade === 'Urgente' ? 'bg-red-500/20 text-red-400' :
                                                            p.prioridade === 'Alta' ? 'bg-amber-500/20 text-amber-400' :
                                                                p.prioridade === 'Média' ? 'bg-primary-500/20 text-primary-400' :
                                                                    'bg-dark-600 text-dark-300'
                                                        }`}>
                                                        {p.titulo.substring(0, 15)}...
                                                    </div>
                                                ))}
                                                {prazos.length > 2 && (
                                                    <div className="text-[10px] text-dark-400 pl-1">+{prazos.length - 2} mais</div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Sidebar - Prazos list */}
                <div className="bg-dark-800/50 rounded-2xl border border-dark-700/50 p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">
                        {selectedDate
                            ? `Prazos - ${selectedDate}/${month + 1}/${year}`
                            : 'Todos os prazos do mês'
                        }
                    </h3>
                    <div className="space-y-3">
                        {(selectedDate ? selectedPrazos : allPrazos).map((p) => (
                            <div key={p.id} className="bg-dark-700/50 rounded-xl p-4 border border-dark-600/30">
                                <div className="flex items-start gap-3">
                                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${p.prioridade === 'Urgente' ? 'bg-red-500' :
                                            p.prioridade === 'Alta' ? 'bg-amber-500' :
                                                p.prioridade === 'Média' ? 'bg-primary-500' : 'bg-dark-500'
                                        }`} />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-white">{p.titulo}</p>
                                        <p className="text-xs text-dark-400 mt-1">{p.processo}</p>
                                        <div className="flex items-center gap-3 mt-2">
                                            <span className="flex items-center gap-1 text-xs text-dark-400">
                                                <Clock className="w-3 h-3" />
                                                {new Date(p.data).toLocaleDateString('pt-BR')} {p.hora}
                                            </span>
                                            <span className={`text-xs px-2 py-0.5 rounded ${p.prioridade === 'Urgente' ? 'bg-red-500/10 text-red-400' :
                                                    p.prioridade === 'Alta' ? 'bg-amber-500/10 text-amber-400' :
                                                        p.prioridade === 'Média' ? 'bg-primary-500/10 text-primary-400' :
                                                            'bg-dark-600 text-dark-400'
                                                }`}>
                                                {p.prioridade}
                                            </span>
                                        </div>
                                        <span className="text-xs bg-dark-600 text-dark-300 px-2 py-0.5 rounded mt-2 inline-block">
                                            {p.tipo}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {(selectedDate ? selectedPrazos : allPrazos).length === 0 && (
                            <p className="text-sm text-dark-500 text-center py-8">Nenhum prazo encontrado.</p>
                        )}
                    </div>

                    {/* Legend */}
                    <div className="mt-6 pt-4 border-t border-dark-700">
                        <p className="text-xs font-medium text-dark-400 mb-2">Legenda</p>
                        <div className="space-y-1.5">
                            {[
                                { color: 'bg-red-500', label: 'Urgente' },
                                { color: 'bg-amber-500', label: 'Alta' },
                                { color: 'bg-primary-500', label: 'Média' },
                                { color: 'bg-dark-500', label: 'Baixa' },
                            ].map((l, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${l.color}`} />
                                    <span className="text-xs text-dark-400">{l.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
