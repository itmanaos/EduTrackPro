
import React from 'react';
import { Search, Filter, Plus, MoreVertical, Cake, Clock, AlertCircle } from 'lucide-react';
import { Student } from '../types';

interface StudentsProps {
  students: Student[];
}

const Students: React.FC<StudentsProps> = ({ students = [] }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar aluno por nome, ID ou turma..." 
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filtros</span>
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md">
            <Plus className="w-5 h-5" />
            <span>Novo Aluno</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Aluno</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Turma</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status Atual</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Último Evento</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Última Atualização</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Atualizado Por</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map(student => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={student.photoUrl} className="w-10 h-10 rounded-full object-cover border border-slate-200" alt={student.name} />
                      <span className="font-semibold text-slate-800">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm text-slate-500">{student.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">{student.classId}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1.5 w-fit border ${
                      student.status === 'EM_SALA' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      student.status === 'NA_ESCOLA' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                      student.status === 'ATRASO' ? 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse' :
                      student.status === 'AUSENTE' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                      student.status === 'SAIDA' ? 'bg-slate-100 text-slate-500 border-slate-200' :
                      student.status === 'ATIVO' ? 'bg-cyan-50 text-cyan-600 border-cyan-100' :
                      'bg-slate-50 text-slate-400 border-slate-100'
                    }`}>
                      {student.status === 'EM_SALA' && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                      {student.status === 'NA_ESCOLA' && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />}
                      {student.status === 'ATRASO' && <Clock className="w-2.5 h-2.5" />}
                      {student.status === 'AUSENTE' && <AlertCircle className="w-2.5 h-2.5" />}
                      {student.status === 'SAIDA' && <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />}
                      {student.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{student.lastAccess}</td>
                  <td className="px-6 py-4 text-sm text-slate-400 italic">{student.lastUpdated || '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 border border-slate-200">
                        {student.updatedBy?.charAt(0) || '?'}
                      </div>
                      <span className="text-sm text-slate-600 font-medium">{student.updatedBy || '-'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:bg-slate-200 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;
