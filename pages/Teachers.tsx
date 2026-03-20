
import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Mail, 
  BookOpen, 
  MoreVertical,
  Filter,
  GraduationCap
} from 'lucide-react';
import { mockTeachers } from '../services/mockData';
import { Teacher } from '../types';

const Teachers: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [teachers] = useState<Teacher[]>(mockTeachers);

  const filteredTeachers = teachers.filter(teacher => 
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Corpo Docente</h1>
          <p className="text-slate-500 text-sm">Gerenciamento de professores e atribuições de disciplinas</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
          <Plus className="w-5 h-5" />
          Adicionar Professor
        </button>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar por nome ou disciplina..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-600 rounded-2xl font-semibold hover:bg-slate-200 transition-all">
            <Filter className="w-5 h-5" />
            Filtros
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTeachers.map((teacher) => (
            <div key={teacher.id} className="group bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="relative">
                  <img 
                    src={teacher.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.name)}&background=random`} 
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md" 
                    alt={teacher.name} 
                  />
                  <div className="absolute -bottom-2 -right-2 bg-indigo-600 p-1.5 rounded-lg border-2 border-white shadow-sm">
                    <GraduationCap className="w-3 h-3 text-white" />
                  </div>
                </div>
                <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{teacher.name}</h3>
                <p className="text-indigo-600 font-medium text-sm">{teacher.subject}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-slate-500">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm truncate">{teacher.email}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-sm">Turmas: {teacher.classes?.join(', ') || 'Nenhuma'}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2.5 bg-slate-50 text-slate-600 rounded-xl text-sm font-bold hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                  Perfil
                </button>
                <button className="flex-1 py-2.5 bg-slate-50 text-slate-600 rounded-xl text-sm font-bold hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                  Horários
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTeachers.length === 0 && (
          <div className="py-20 text-center">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Nenhum professor encontrado</h3>
            <p className="text-slate-500">Tente ajustar sua busca ou filtros.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Teachers;
