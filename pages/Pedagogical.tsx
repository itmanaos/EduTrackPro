
import React, { useState } from 'react';
import { 
  GraduationCap, 
  Search, 
  Filter, 
  TrendingUp, 
  AlertCircle, 
  MessageSquare, 
  Plus,
  ChevronRight,
  User,
  Calendar,
  BookOpen,
  ClipboardList,
  CheckCircle2,
  Clock,
  FileText,
  Users,
  BarChart3,
  ClipboardCheck,
  AlertTriangle,
  UserCheck,
  BookMarked,
  Pencil,
  Trash2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Student, Grade, PedagogicalObservation, PedagogicalProject, PedagogicalFollowUp } from '../types';
import { mockGrades, mockObservations, mockProjects, mockTeachers, mockFollowUps } from '../services/mockData';

interface PedagogicalProps {
  students: Student[];
}

const Pedagogical: React.FC<PedagogicalProps> = ({ students }) => {
  const [activeTab, setActiveTab] = useState<'OBSERVATIONS' | 'PROJECTS' | 'LEARNING'>('OBSERVATIONS');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'BEHAVIOR' | 'ACADEMIC' | 'ATTENDANCE'>('ALL');
  const [selectedProjectType, setSelectedProjectType] = useState<'ALL' | 'READING' | 'MATH' | 'SCIENCE' | 'CULTURAL' | 'TUTORING'>('ALL');
  const [selectedProject, setSelectedProject] = useState<PedagogicalProject | null>(null);
  const [selectedClass, setSelectedClass] = useState<string>('3A');
  const [learningSubTab, setLearningSubTab] = useState<'DIARY' | 'GRADES' | 'DIFFICULTIES' | 'FOLLOWUP'>('DIARY');

  // New Observation State
  const [observations, setObservations] = useState<PedagogicalObservation[]>(mockObservations);
  const [isObservationModalOpen, setIsObservationModalOpen] = useState(false);
  const [newObservation, setNewObservation] = useState({
    studentId: '',
    category: 'ACADEMIC' as PedagogicalObservation['category'],
    content: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Calculate average grades per subject
  const subjectAverages = mockGrades.reduce((acc: any, grade) => {
    if (!acc[grade.subject]) {
      acc[grade.subject] = { subject: grade.subject, total: 0, count: 0 };
    }
    acc[grade.subject].total += grade.value;
    acc[grade.subject].count += 1;
    return acc;
  }, {});

  const chartData = Object.values(subjectAverages).map((item: any) => ({
    subject: item.subject,
    average: parseFloat((item.total / item.count).toFixed(1))
  }));

  const filteredObservations = observations.filter(obs => {
    const matchesSearch = students.find(s => s.id === obs.studentId)?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || obs.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddObservation = () => {
    if (!newObservation.studentId || !newObservation.content) return;

    const observation: PedagogicalObservation = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: newObservation.studentId,
      teacherId: '550e8400-e29b-41d4-a716-446655440000', // Mock teacher
      content: newObservation.content,
      date: newObservation.date,
      category: newObservation.category
    };

    setObservations([observation, ...observations]);
    setIsObservationModalOpen(false);
    setNewObservation({
      studentId: '',
      category: 'ACADEMIC',
      content: '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedProjectType === 'ALL' || project.type === selectedProjectType;
    return matchesSearch && matchesType;
  });

  const getPerformanceColor = (avg: number) => {
    if (avg >= 8) return '#10b981'; // Emerald
    if (avg >= 6) return '#f59e0b'; // Amber
    return '#ef4444'; // Rose
  };

  const getStatusColor = (status: PedagogicalProject['status']) => {
    switch (status) {
      case 'PLANNING': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'IN_PROGRESS': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'COMPLETED': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'CANCELLED': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getStatusLabel = (status: PedagogicalProject['status']) => {
    switch (status) {
      case 'PLANNING': return 'Planejamento';
      case 'IN_PROGRESS': return 'Em Execução';
      case 'COMPLETED': return 'Concluído';
      case 'CANCELLED': return 'Cancelado';
      default: return status;
    }
  };

  const getTypeLabel = (type: PedagogicalProject['type']) => {
    switch (type) {
      case 'READING': return 'Projeto de Leitura';
      case 'MATH': return 'Projeto de Matemática';
      case 'SCIENCE': return 'Feira de Ciências';
      case 'CULTURAL': return 'Projeto Cultural';
      case 'TUTORING': return 'Reforço Escolar';
      default: return type;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Controle Pedagógico</h1>
          <p className="text-slate-500 text-sm">Acompanhamento de desempenho, observações e projetos educacionais</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => { setActiveTab('OBSERVATIONS'); setSelectedProject(null); }}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'OBSERVATIONS' ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Observações
          </button>
          <button 
            onClick={() => { setActiveTab('PROJECTS'); setSelectedProject(null); }}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'PROJECTS' ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Projetos Pedagógicos
          </button>
          <button 
            onClick={() => { setActiveTab('LEARNING'); setSelectedProject(null); }}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'LEARNING' ? 'bg-white shadow text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Aprendizagem
          </button>
        </div>
      </div>

      {activeTab === 'OBSERVATIONS' ? (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-500" />
                  Média de Desempenho por Disciplina
                </h3>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="subject" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      domain={[0, 10]}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="average" radius={[6, 6, 0, 0]} barSize={40}>
                      {chartData.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={getPerformanceColor(entry.average)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-indigo-600 p-6 rounded-3xl text-white flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <div className="bg-white/20 p-3 rounded-2xl w-fit mb-4">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Alunos em Risco</h3>
                <p className="text-indigo-100 text-sm mb-6">3 alunos apresentam média abaixo de 6.0 e necessitam de atenção pedagógica.</p>
                
                <div className="space-y-3">
                  {students.slice(0, 3).map(student => (
                    <div key={student.id} className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl border border-white/10">
                      <img src={student.photoUrl} className="w-8 h-8 rounded-full" alt="" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{student.name}</p>
                        <p className="text-[10px] text-indigo-200 uppercase tracking-wider">{student.classId}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-white/50" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
            </div>
          </div>

          {/* Observations Section */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-500" />
                Observações Pedagógicas
              </h3>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Buscar aluno..." 
                    className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select 
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                >
                  <option value="ALL">Todas Categorias</option>
                  <option value="ACADEMIC">Acadêmico</option>
                  <option value="BEHAVIOR">Comportamental</option>
                  <option value="ATTENDANCE">Frequência</option>
                </select>
                <button 
                  onClick={() => setIsObservationModalOpen(true)}
                  className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Novo
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {filteredObservations.length > 0 ? (
                filteredObservations.map((obs) => {
                  const student = students.find(s => s.id === obs.studentId);
                  return (
                    <div key={obs.id} className="p-6 hover:bg-slate-50 transition-colors">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className={`p-3 rounded-2xl ${
                            obs.category === 'ACADEMIC' ? 'bg-blue-50 text-blue-600' :
                            obs.category === 'BEHAVIOR' ? 'bg-purple-50 text-purple-600' :
                            'bg-amber-50 text-amber-600'
                          }`}>
                            {obs.category === 'ACADEMIC' ? <BookOpen className="w-6 h-6" /> :
                             obs.category === 'BEHAVIOR' ? <User className="w-6 h-6" /> :
                             <Calendar className="w-6 h-6" />}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900">{student?.name}</span>
                              <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                                {student?.classId}
                              </span>
                            </div>
                            <span className="text-xs text-slate-400">{obs.date}</span>
                          </div>
                          <p className="text-slate-600 text-sm leading-relaxed">{obs.content}</p>
                          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            <User className="w-3 h-3" />
                            Registrado por: Prof. Ricardo Mendes
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-20 text-center">
                  <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-slate-300" />
                  </div>
                  <p className="text-slate-500 font-medium">Nenhuma observação encontrada.</p>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-12 gap-8">
          {/* Projects List */}
          <div className={`${selectedProject ? 'col-span-12 lg:col-span-4' : 'col-span-12'} space-y-6`}>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-6">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-indigo-500" />
                  Projetos Ativos
                </h3>
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <div className="relative flex-1 md:flex-none">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Buscar projeto..." 
                      className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-full md:w-48"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <select 
                    className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={selectedProjectType}
                    onChange={(e) => setSelectedProjectType(e.target.value as any)}
                  >
                    <option value="ALL">Todos Tipos</option>
                    <option value="READING">Leitura</option>
                    <option value="MATH">Matemática</option>
                    <option value="SCIENCE">Ciências</option>
                    <option value="CULTURAL">Cultural</option>
                    <option value="TUTORING">Reforço</option>
                  </select>
                  <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-all">
                    <Plus className="w-4 h-4" />
                    Novo
                  </button>
                </div>
              </div>

              <div className={`grid ${selectedProject ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'} gap-4`}>
                {filteredProjects.map(project => (
                  <div 
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer group ${
                      selectedProject?.id === project.id 
                        ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200' 
                        : 'bg-white border-slate-100 hover:border-indigo-200 hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase border ${getStatusColor(project.status)}`}>
                        {getStatusLabel(project.status)}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{project.type}</span>
                        <div className="flex items-center gap-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              // Handle edit
                              console.log('Edit project', project.id);
                            }}
                            className="p-1.5 hover:bg-indigo-100 text-indigo-600 rounded-lg transition-colors"
                            title="Editar Projeto"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              // Handle delete
                              if (confirm('Tem certeza que deseja excluir este projeto?')) {
                                console.log('Delete project', project.id);
                              }
                            }}
                            className="p-1.5 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors"
                            title="Excluir Projeto"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <h4 className="font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{project.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mb-4">{project.description}</p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                        <Users className="w-3 h-3" />
                        {project.participantsCount} Alunos
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {new Date(project.startDate).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project Detail View */}
          {selectedProject && (
            <div className="col-span-12 lg:col-span-8 space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-8 bg-slate-900 text-white relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase border ${getStatusColor(selectedProject.status)}`}>
                        {getStatusLabel(selectedProject.status)}
                      </div>
                      <button 
                        onClick={() => setSelectedProject(null)}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                      >
                        <AlertCircle className="w-5 h-5 rotate-45" />
                      </button>
                    </div>
                    <h2 className="text-3xl font-black mb-2">{selectedProject.title}</h2>
                    <p className="text-slate-400 font-medium mb-6 max-w-2xl">{selectedProject.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/10">
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Tipo de Projeto</p>
                        <p className="font-bold text-sm">{getTypeLabel(selectedProject.type)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Coordenador</p>
                        <p className="font-bold text-sm">{mockTeachers.find(t => t.id === selectedProject.coordinatorId)?.name || 'Não atribuído'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Cronograma</p>
                        <p className="font-bold text-sm">
                          {new Date(selectedProject.startDate).toLocaleDateString('pt-BR')} - {new Date(selectedProject.endDate).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Participação</p>
                        <p className="font-bold text-sm">{selectedProject.participantsCount} Alunos</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-20 -right-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl"></div>
                </div>

                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left Column: Plan & Execution */}
                  <div className="space-y-8">
                    <section>
                      <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-500" />
                        Plano de Projeto
                      </h4>
                      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-sm text-slate-600 leading-relaxed">
                        {selectedProject.plan}
                      </div>
                    </section>

                    <section>
                      <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-indigo-500" />
                        Relatório de Execução
                      </h4>
                      {selectedProject.executionReport ? (
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-sm text-slate-600 leading-relaxed">
                          {selectedProject.executionReport}
                        </div>
                      ) : (
                        <div className="p-8 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400">
                          <Clock className="w-8 h-8 mx-auto mb-2 opacity-20" />
                          <p className="text-xs font-bold">Relatório pendente de preenchimento</p>
                        </div>
                      )}
                    </section>
                  </div>

                  {/* Right Column: Participation & Results */}
                  <div className="space-y-8">
                    <section>
                      <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Users className="w-4 h-4 text-indigo-500" />
                        Controle de Participação
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-xl text-emerald-600">
                              <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-emerald-800">Alunos Engajados</p>
                              <p className="text-[10px] text-emerald-600 font-medium">Presença regular confirmada</p>
                            </div>
                          </div>
                          <span className="text-xl font-black text-emerald-700">{selectedProject.participantsCount}</span>
                        </div>
                        <button className="w-full py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                          Ver Lista de Alunos
                        </button>
                      </div>
                    </section>

                    <section>
                      <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-indigo-500" />
                        Resultados Obtidos
                      </h4>
                      {selectedProject.results ? (
                        <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100 text-sm text-indigo-900 leading-relaxed">
                          {selectedProject.results}
                        </div>
                      ) : (
                        <div className="p-8 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400">
                          <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-20" />
                          <p className="text-xs font-bold">Aguardando conclusão para análise de resultados</p>
                        </div>
                      )}
                    </section>
                  </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                  <button className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-200 transition-all">
                    Exportar PDF
                  </button>
                  <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                    Editar Projeto
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {activeTab === 'LEARNING' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          {/* Sub-tabs for Learning Control */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
            <button
              onClick={() => setLearningSubTab('DIARY')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                learningSubTab === 'DIARY' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <ClipboardList size={16} />
              Diário & Frequência
            </button>
            <button
              onClick={() => setLearningSubTab('GRADES')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                learningSubTab === 'GRADES' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <BarChart3 size={16} />
              Notas & Avaliações
            </button>
            <button
              onClick={() => setLearningSubTab('DIFFICULTIES')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                learningSubTab === 'DIFFICULTIES' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <AlertTriangle size={16} />
              Dificuldades
            </button>
            <button
              onClick={() => setLearningSubTab('FOLLOWUP')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                learningSubTab === 'FOLLOWUP' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <UserCheck size={16} />
              Acompanhamento
            </button>
          </div>

          {/* Sub-tab Content */}
          <div className="grid grid-cols-1 gap-6">
            {learningSubTab === 'DIARY' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Frequência Escolar Integrada</h3>
                    <p className="text-xs text-slate-500">Dados sincronizados em tempo real com a Portaria</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select 
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                      <option value="3A">Turma 3A</option>
                      <option value="2B">Turma 2B</option>
                    </select>
                    <button className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-all">
                      <Calendar size={20} />
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aluno</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status Portaria</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Último Acesso</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Presença em Sala</th>
                        <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {students.filter(s => s.classId === selectedClass).map(student => (
                        <tr key={student.id} className="hover:bg-slate-50/50 transition-all group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={student.photoUrl} alt={student.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                              <div>
                                <p className="text-sm font-bold text-slate-900">{student.name}</p>
                                <p className="text-[10px] text-slate-500 font-medium">ID: {student.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                              student.status === 'NA_ESCOLA' ? 'bg-emerald-100 text-emerald-700' :
                              student.status === 'EM_SALA' ? 'bg-blue-100 text-blue-700' :
                              student.status === 'SAIDA' ? 'bg-slate-100 text-slate-600' :
                              'bg-rose-100 text-rose-700'
                            }`}>
                              {student.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                            {student.lastAccess}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${student.status === 'EM_SALA' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                              <span className="text-sm font-bold text-slate-700">
                                {student.status === 'EM_SALA' ? 'Presente' : 'Ausente'}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                              <FileText size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {learningSubTab === 'GRADES' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">Gestor de Notas e Avaliações</h3>
                  <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                    <Plus size={16} />
                    Nova Avaliação
                  </button>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Média da Turma</p>
                      <p className="text-2xl font-black text-slate-900">7.8</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                      <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Acima da Média</p>
                      <p className="text-2xl font-black text-emerald-700">82%</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100">
                      <p className="text-[10px] font-bold text-rose-600 uppercase tracking-widest mb-1">Abaixo da Média</p>
                      <p className="text-2xl font-black text-rose-700">18%</p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr>
                          <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aluno</th>
                          <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Matemática</th>
                          <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Português</th>
                          <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ciências</th>
                          <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Média Geral</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {students.filter(s => s.classId === selectedClass).map(student => {
                          const studentGrades = mockGrades.filter(g => g.studentId === student.id);
                          const avg = studentGrades.length > 0 
                            ? (studentGrades.reduce((sum, g) => sum + g.value, 0) / studentGrades.length).toFixed(1)
                            : 'N/A';
                          
                          return (
                            <tr key={student.id}>
                              <td className="py-4">
                                <p className="text-sm font-bold text-slate-900">{student.name}</p>
                              </td>
                              <td className="py-4">
                                <span className={`font-bold ${Number(avg) < 6 ? 'text-rose-600' : 'text-slate-700'}`}>
                                  {studentGrades.find(g => g.subject === 'Matemática')?.value || '-'}
                                </span>
                              </td>
                              <td className="py-4 text-slate-700 font-bold">8.0</td>
                              <td className="py-4 text-slate-700 font-bold">7.5</td>
                              <td className="py-4">
                                <span className={`px-3 py-1 rounded-lg text-xs font-black ${
                                  Number(avg) >= 7 ? 'bg-emerald-100 text-emerald-700' :
                                  Number(avg) >= 5 ? 'bg-amber-100 text-amber-700' :
                                  'bg-rose-100 text-rose-700'
                                }`}>
                                  {avg}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {learningSubTab === 'DIFFICULTIES' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-rose-100 text-rose-600 rounded-2xl">
                      <AlertTriangle size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Alunos com Dificuldade</h3>
                      <p className="text-xs text-slate-500">Desempenho acadêmico abaixo do esperado</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {students.filter(s => {
                      const avg = mockGrades.filter(g => g.studentId === s.id).reduce((sum, g) => sum + g.value, 0) / (mockGrades.filter(g => g.studentId === s.id).length || 1);
                      return avg < 7;
                    }).map(student => (
                      <div key={student.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img src={student.photoUrl} alt={student.name} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <p className="text-sm font-bold text-slate-900">{student.name}</p>
                            <p className="text-[10px] text-slate-500 font-medium">Turma: {student.classId}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-bold text-rose-600">Média: 5.8</p>
                          <button className="text-[10px] font-bold text-indigo-600 hover:underline">Ver Detalhes</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Plano de Recuperação</h3>
                      <p className="text-xs text-slate-500">Ações pedagógicas sugeridas</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl border border-amber-100 bg-amber-50/30">
                      <h4 className="text-sm font-bold text-amber-900 mb-1">Reforço de Matemática</h4>
                      <p className="text-xs text-amber-700 leading-relaxed">
                        Focar em operações básicas e resolução de problemas para a turma 3A.
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-600 bg-white px-2 py-1 rounded-lg border border-amber-100">8 Alunos Inscritos</span>
                        <button className="text-[10px] font-bold text-amber-800 hover:underline">Gerenciar</button>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl border border-indigo-100 bg-indigo-50/30">
                      <h4 className="text-sm font-bold text-indigo-900 mb-1">Oficina de Redação</h4>
                      <p className="text-xs text-indigo-700 leading-relaxed">
                        Desenvolvimento de coesão e coerência textual para alunos do 2º ano.
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-indigo-600 bg-white px-2 py-1 rounded-lg border border-indigo-100">12 Alunos Inscritos</span>
                        <button className="text-[10px] font-bold text-indigo-800 hover:underline">Gerenciar</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {learningSubTab === 'FOLLOWUP' && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Acompanhamento Pedagógico</h3>
                    <p className="text-xs text-slate-500">Registro de intervenções e resultados</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                    <Plus size={16} />
                    Novo Registro
                  </button>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {mockFollowUps.map(followUp => {
                      const student = students.find(s => s.id === followUp.studentId);
                      const teacher = mockTeachers.find(t => t.id === followUp.responsibleId);
                      
                      return (
                        <div key={followUp.id} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-indigo-200 transition-all">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white rounded-xl shadow-sm">
                                <BookMarked className="w-5 h-5 text-indigo-600" />
                              </div>
                              <div>
                                <h4 className="text-sm font-bold text-slate-900">{followUp.action}</h4>
                                <p className="text-[10px] text-slate-500 font-medium">
                                  {new Date(followUp.date).toLocaleDateString('pt-BR')} • Responsável: {teacher?.name}
                                </p>
                              </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                              followUp.status === 'RESOLVED' ? 'bg-emerald-100 text-emerald-700' :
                              followUp.status === 'IN_PROGRESS' ? 'bg-amber-100 text-amber-700' :
                              'bg-slate-100 text-slate-600'
                            }`}>
                              {followUp.status === 'RESOLVED' ? 'Resolvido' : 
                               followUp.status === 'IN_PROGRESS' ? 'Em Andamento' : 'Aberto'}
                            </span>
                          </div>
                          <div className="pl-12">
                            <div className="flex items-center gap-2 mb-2">
                              <img src={student?.photoUrl} alt={student?.name} className="w-5 h-5 rounded-full" />
                              <span className="text-xs font-bold text-slate-700">{student?.name}</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-100">
                              <span className="font-bold text-slate-900">Resultado: </span>
                              {followUp.outcome}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {/* New Observation Modal */}
      {isObservationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-lg font-bold text-slate-900">Nova Observação Pedagógica</h3>
              <button 
                onClick={() => setIsObservationModalOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-full transition-all"
              >
                <Plus className="w-5 h-5 rotate-45 text-slate-500" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Aluno</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={newObservation.studentId}
                  onChange={(e) => setNewObservation({...newObservation, studentId: e.target.value})}
                >
                  <option value="">Selecione um aluno</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>{student.name} ({student.classId})</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Categoria</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={newObservation.category}
                    onChange={(e) => setNewObservation({...newObservation, category: e.target.value as any})}
                  >
                    <option value="ACADEMIC">Acadêmico</option>
                    <option value="BEHAVIOR">Comportamental</option>
                    <option value="ATTENDANCE">Frequência</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Data</label>
                  <input 
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    value={newObservation.date}
                    onChange={(e) => setNewObservation({...newObservation, date: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Observação</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none"
                  placeholder="Descreva o comportamento ou desempenho do aluno..."
                  value={newObservation.content}
                  onChange={(e) => setNewObservation({...newObservation, content: e.target.value})}
                />
              </div>
            </div>
            
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button 
                onClick={() => setIsObservationModalOpen(false)}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-200 transition-all"
              >
                Cancelar
              </button>
              <button 
                onClick={handleAddObservation}
                disabled={!newObservation.studentId || !newObservation.content}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none"
              >
                Salvar Observação
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pedagogical;
