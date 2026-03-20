
import React, { useState } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { 
  GraduationCap, 
  Search, 
  BookOpen, 
  FileText, 
  ClipboardList, 
  Save, 
  User, 
  ChevronRight,
  TrendingUp,
  Download,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Users,
  History
} from 'lucide-react';
import { Student, Grade, Classroom, AttendanceStatus } from '../types';
import { mockGrades, mockClassrooms } from '../services/mockData';

interface AcademicControlProps {
  students: Student[];
}

const AcademicControl: React.FC<AcademicControlProps> = ({ students }) => {
  const [activeTab, setActiveTab] = useState<'GRADES' | 'TRANSCRIPTS' | 'SUBJECTS' | 'DIARY'>('GRADES');
  const [selectedClass, setSelectedClass] = useState<string>(mockClassrooms[0]?.id || '');
  const [selectedSubject, setSelectedSubject] = useState<string>('Matemática');
  const [searchTerm, setSearchTerm] = useState('');
  const [saveStatus, setSaveStatus] = useState<'IDLE' | 'SAVING' | 'SUCCESS'>('IDLE');
  
  // Diary State
  const [diaryDate, setDiaryDate] = useState(new Date().toISOString().split('T')[0]);
  const [diaryObservation, setDiaryObservation] = useState('');
  const [studentAttendance, setStudentAttendance] = useState<Record<string, AttendanceStatus>>({});
  const [savedDiaries, setSavedDiaries] = useState<any[]>([]);

  const filteredStudents = students.filter(s => s.classId === selectedClass);

  // Initialize attendance when class or students change
  React.useEffect(() => {
    const initialAttendance: Record<string, AttendanceStatus> = {};
    filteredStudents.forEach(student => {
      initialAttendance[student.id] = AttendanceStatus.PRESENT;
    });
    setStudentAttendance(initialAttendance);
  }, [selectedClass]);

  const updateAttendance = (studentId: string, status: AttendanceStatus) => {
    setStudentAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSaveDiary = () => {
    if (!diaryObservation.trim()) {
      alert('Por favor, insira uma observação no diário antes de salvar.');
      return;
    }
    handleSave();
  };

  const getStudentGrade = (studentId: string, subject: string) => {
    const grade = mockGrades.find(g => g.studentId === studentId && g.subject === subject);
    return grade ? grade.value.toFixed(1) : '-';
  };

  const handleSave = () => {
    setSaveStatus('SAVING');
    setTimeout(() => {
      const newEntry = {
        id: Math.random().toString(36).substr(2, 9),
        date: diaryDate,
        classId: selectedClass,
        subject: selectedSubject,
        attendance: { ...studentAttendance },
        observation: diaryObservation,
        timestamp: new Date().toISOString()
      };
      setSavedDiaries(prev => [newEntry, ...prev]);
      setSaveStatus('SUCCESS');
      setTimeout(() => setSaveStatus('IDLE'), 3000);
    }, 1500);
  };

  const generatePDF = (student: Student) => {
    const doc = new jsPDF();
    const subjects = ['Matemática', 'Física', 'História', 'Biologia'];
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(79, 70, 229); // Indigo 600
    doc.text('EduTrack Pro - Boletim Escolar', 105, 20, { align: 'center' });
    
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 25, 190, 25);

    doc.setFontSize(12);
    doc.setTextColor(71, 85, 105);
    doc.text(`Aluno: ${student.name}`, 20, 40);
    doc.text(`Turma: ${student.classId}`, 20, 48);
    doc.text(`ID do Aluno: ${student.id}`, 20, 56);
    doc.text(`Data de Emissão: ${new Date().toLocaleDateString('pt-BR')}`, 20, 64);

    const tableData = subjects.map(subject => {
      const grade = getStudentGrade(student.id, subject);
      const status = parseFloat(grade) >= 6 ? 'Aprovado' : grade === '-' ? 'Pendente' : 'Reprovado';
      return [subject, grade, status];
    });

    const grades = subjects.map(sub => parseFloat(getStudentGrade(student.id, sub))).filter(g => !isNaN(g));
    const average = grades.length > 0 ? (grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(1) : '-';

    (doc as any).autoTable({
      startY: 75,
      head: [['Disciplina', 'Nota Final', 'Situação']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [79, 70, 229], textColor: [255, 255, 255], fontStyle: 'bold' },
      columnStyles: {
        1: { halign: 'center' },
        2: { halign: 'center' }
      },
      styles: { fontSize: 10, cellPadding: 5 }
    });

    const finalY = (doc as any).lastAutoTable.finalY || 75;
    
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text(`Média Geral: ${average}`, 20, finalY + 15);
    
    const statusGeral = parseFloat(average) >= 6 ? 'APROVADO' : average === '-' ? 'EM ANÁLISE' : 'REPROVADO';
    doc.setFontSize(12);
    doc.text(`Resultado Final: ${statusGeral}`, 20, finalY + 23);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text('Este documento é uma representação digital do histórico escolar.', 105, 285, { align: 'center' });

    doc.save(`Boletim_${student.name.replace(/\s+/g, '_')}.pdf`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Controle Acadêmico</h1>
          <p className="text-slate-500 text-sm">Gestão de notas, boletins e histórico escolar</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('GRADES')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'GRADES' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
          >
            Lançamento de Notas
          </button>
          <button 
            onClick={() => setActiveTab('TRANSCRIPTS')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'TRANSCRIPTS' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
          >
            Boletins
          </button>
          <button 
            onClick={() => setActiveTab('SUBJECTS')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'SUBJECTS' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
          >
            Disciplinas
          </button>
          <button 
            onClick={() => setActiveTab('DIARY')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'DIARY' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
          >
            Diário de Classe
          </button>
        </div>
      </div>

      {activeTab === 'GRADES' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Turma</label>
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
              >
                {mockClassrooms.map(c => <option key={c.id} value={c.id}>{c.id} - {c.name}</option>)}
              </select>
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Disciplina</label>
              <select 
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
              >
                <option value="Matemática">Matemática</option>
                <option value="Física">Física</option>
                <option value="História">História</option>
                <option value="Biologia">Biologia</option>
              </select>
            </div>
            <button 
              onClick={handleSave}
              disabled={saveStatus !== 'IDLE'}
              className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 min-w-[160px] justify-center ${
                saveStatus === 'SUCCESS' ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {saveStatus === 'IDLE' && <><Save className="w-4 h-4" /> Salvar Notas</>}
              {saveStatus === 'SAVING' && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
              {saveStatus === 'SUCCESS' && <><CheckCircle2 className="w-4 h-4" /> Salvo!</>}
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Aluno</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Nota 1º Bim</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Nota 2º Bim</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Média Parcial</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map(student => {
                    const grade = parseFloat(getStudentGrade(student.id, selectedSubject)) || 0;
                    return (
                      <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={student.photoUrl} className="w-8 h-8 rounded-full border border-slate-200" alt="" />
                            <span className="font-bold text-slate-700">{student.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-400 font-mono">{student.id}</td>
                        <td className="px-6 py-4">
                          <input 
                            type="number" 
                            step="0.1"
                            min="0"
                            max="10"
                            defaultValue={getStudentGrade(student.id, selectedSubject)}
                            className="w-20 mx-auto block bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-center font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input 
                            type="number" 
                            step="0.1"
                            min="0"
                            max="10"
                            className="w-20 mx-auto block bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-center font-bold text-slate-700 focus:ring-2 focus:ring-indigo-500/20 outline-none"
                          />
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`font-black ${grade >= 6 ? 'text-emerald-600' : grade > 0 ? 'text-rose-600' : 'text-slate-300'}`}>
                            {getStudentGrade(student.id, selectedSubject)}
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

      {activeTab === 'TRANSCRIPTS' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar aluno pelo nome ou ID..." 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {students.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())).map(student => {
              const subjects = ['Matemática', 'Física', 'História', 'Biologia'];
              const grades = subjects.map(sub => parseFloat(getStudentGrade(student.id, sub))).filter(g => !isNaN(g));
              const generalAverage = grades.length > 0 ? (grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(1) : '-';

              return (
                <div key={student.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-all group flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <img src={student.photoUrl} className="w-14 h-14 rounded-full border-2 border-slate-100 object-cover" alt="" />
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-800">{student.name}</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{student.classId} • ID: {student.id}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Média Geral</p>
                      <span className={`text-lg font-black ${parseFloat(generalAverage) >= 6 ? 'text-emerald-600' : generalAverage !== '-' ? 'text-rose-600' : 'text-slate-300'}`}>
                        {generalAverage}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-8 flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Histórico de Notas</span>
                    </div>
                    {subjects.map(subject => {
                      const gradeStr = getStudentGrade(student.id, subject);
                      const grade = parseFloat(gradeStr) || 0;
                      return (
                        <div key={subject} className="flex justify-between items-center text-sm p-2.5 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-white transition-colors">
                          <span className="text-slate-600 font-medium">{subject}</span>
                          <div className="flex items-center gap-3">
                            <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden hidden sm:block">
                              <div 
                                className={`h-full rounded-full ${grade >= 6 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                                style={{ width: `${grade * 10}%` }}
                              ></div>
                            </div>
                            <span className={`font-black min-w-[24px] text-right ${grade >= 6 ? 'text-emerald-600' : grade > 0 ? 'text-rose-600' : 'text-slate-300'}`}>
                              {gradeStr}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <button 
                    onClick={() => generatePDF(student)}
                    className="w-full py-3 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center gap-2 shadow-sm shadow-indigo-100"
                  >
                    <Download className="w-4 h-4" />
                    Gerar Boletim PDF
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'SUBJECTS' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'Matemática', teacher: 'Ricardo Mendes', hours: 80 },
            { name: 'Física', teacher: 'Lúcia Ferreira', hours: 60 },
            { name: 'História', teacher: 'Marcos Silva', hours: 40 },
            { name: 'Biologia', teacher: 'Fernanda Rocha', hours: 40 },
            { name: 'Português', teacher: 'A definir', hours: 80 },
            { name: 'Geografia', teacher: 'A definir', hours: 40 },
          ].map(subject => (
            <div key={subject.name} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-indigo-300 transition-all">
              <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{subject.name}</h4>
                <p className="text-xs text-slate-500 font-medium">Professor: {subject.teacher}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Carga Horária: {subject.hours}h</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'DIARY' && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Turma</label>
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
              >
                {mockClassrooms.map(c => <option key={c.id} value={c.id}>{c.id} - {c.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Data da Aula</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="date" 
                  value={diaryDate}
                  onChange={(e) => setDiaryDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Disciplina</label>
              <select 
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none"
              >
                <option value="Matemática">Matemática</option>
                <option value="Física">Física</option>
                <option value="História">História</option>
                <option value="Biologia">Biologia</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <Users className="w-5 h-5 text-indigo-500" />
                    Lista de Chamada
                  </h3>
                  <div className="flex items-center gap-4 flex-wrap">
                    <button 
                      onClick={() => {
                        const allPresent: Record<string, AttendanceStatus> = {};
                        filteredStudents.forEach(s => allPresent[s.id] = AttendanceStatus.PRESENT);
                        setStudentAttendance(allPresent);
                      }}
                      className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-widest border border-indigo-200 px-3 py-1 rounded-lg hover:bg-indigo-50 transition-all"
                    >
                      Marcar Todos Presente
                    </button>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                        {Object.values(studentAttendance).filter(v => v === AttendanceStatus.PRESENT).length} Presentes
                      </span>
                      <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-lg">
                        {Object.values(studentAttendance).filter(v => v === AttendanceStatus.ABSENT).length} Faltas
                      </span>
                      <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                        {Object.values(studentAttendance).filter(v => v === AttendanceStatus.LATE).length} Atrasos
                      </span>
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">
                        {Object.values(studentAttendance).filter(v => v === AttendanceStatus.EARLY_EXIT).length} Saídas
                      </span>
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/30 border-b border-slate-100">
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Aluno</th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Presença</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredStudents.map(student => (
                        <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img src={student.photoUrl} className="w-10 h-10 rounded-full border border-slate-200 object-cover" alt="" />
                              <div>
                                <p className="font-bold text-slate-700">{student.name}</p>
                                <p className="text-[10px] text-slate-400 font-mono">{student.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex justify-center gap-2">
                              {[
                                { status: AttendanceStatus.PRESENT, label: 'P', color: 'emerald', fullLabel: 'Presente' },
                                { status: AttendanceStatus.ABSENT, label: 'F', color: 'rose', fullLabel: 'Falta' },
                                { status: AttendanceStatus.LATE, label: 'A', color: 'amber', fullLabel: 'Atraso' },
                                { status: AttendanceStatus.EARLY_EXIT, label: 'S', color: 'blue', fullLabel: 'Saída' },
                              ].map((opt) => (
                                <button
                                  key={opt.status}
                                  onClick={() => updateAttendance(student.id, opt.status)}
                                  className={`w-8 h-8 rounded-lg text-[10px] font-black transition-all border-2 flex items-center justify-center ${
                                    studentAttendance[student.id] === opt.status
                                      ? opt.status === AttendanceStatus.PRESENT ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                                        opt.status === AttendanceStatus.ABSENT ? 'bg-rose-50 border-rose-200 text-rose-700' :
                                        opt.status === AttendanceStatus.LATE ? 'bg-amber-50 border-amber-200 text-amber-700' :
                                        'bg-blue-50 border-blue-200 text-blue-700'
                                      : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'
                                  }`}
                                  title={opt.fullLabel}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-bold text-slate-800">Observação do Diário</h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Descreva o conteúdo ministrado na aula e observações relevantes sobre o desempenho da turma.
                </p>
                <textarea 
                  value={diaryObservation}
                  onChange={(e) => setDiaryObservation(e.target.value)}
                  placeholder="Ex: Aula sobre equações de 2º grau. A turma demonstrou facilidade no conteúdo..."
                  className="w-full h-40 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none resize-none"
                />
                <button 
                  onClick={handleSaveDiary}
                  disabled={saveStatus !== 'IDLE'}
                  className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg ${
                    saveStatus === 'SUCCESS' 
                      ? 'bg-emerald-500 text-white shadow-emerald-200' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
                  }`}
                >
                  {saveStatus === 'IDLE' && <><Save className="w-5 h-5" /> Finalizar Diário</>}
                  {saveStatus === 'SAVING' && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                  {saveStatus === 'SUCCESS' && <><CheckCircle2 className="w-5 h-5" /> Diário Salvo!</>}
                </button>
              </div>

              <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-amber-900">Atenção Professor</h4>
                    <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                      O preenchimento da observação é obrigatório para a finalização do diário de classe conforme as normas da instituição.
                    </p>
                  </div>
                </div>
              </div>

              {savedDiaries.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-indigo-500" />
                    <h3 className="font-bold text-slate-800">Registros Recentes</h3>
                  </div>
                  <div className="space-y-3">
                    {savedDiaries.map(diary => (
                      <div key={diary.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-xs font-bold text-slate-700">{diary.subject}</p>
                            <p className="text-[10px] text-slate-400">{new Date(diary.date).toLocaleDateString('pt-BR')} - {diary.classId}</p>
                          </div>
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                            Salvo
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 line-clamp-2 italic">"{diary.observation}"</p>
                        <div className="flex gap-1 pt-1">
                          {Object.values(diary.attendance as Record<string, AttendanceStatus>).reduce((acc, curr) => {
                            acc[curr] = (acc[curr] || 0) + 1;
                            return acc;
                          }, {} as Record<string, number>) && (
                            <>
                              <span className="text-[9px] font-bold text-emerald-600">P: {Object.values(diary.attendance as Record<string, AttendanceStatus>).filter(v => v === AttendanceStatus.PRESENT).length}</span>
                              <span className="text-[9px] font-bold text-rose-600">F: {Object.values(diary.attendance as Record<string, AttendanceStatus>).filter(v => v === AttendanceStatus.ABSENT).length}</span>
                              <span className="text-[9px] font-bold text-amber-600">A: {Object.values(diary.attendance as Record<string, AttendanceStatus>).filter(v => v === AttendanceStatus.LATE).length}</span>
                              <span className="text-[9px] font-bold text-blue-600">S: {Object.values(diary.attendance as Record<string, AttendanceStatus>).filter(v => v === AttendanceStatus.EARLY_EXIT).length}</span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AcademicControl;
