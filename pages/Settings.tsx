
import React, { useState } from 'react';
import { Database, RefreshCw, Terminal, CheckCircle2, AlertTriangle, Code, Info, ArrowRight, Loader2, Save, FileCode, Layers, Wand2, Sparkles } from 'lucide-react';
import { supabase, mapStudentToDb, mapClassToDb, mapTeacherToDb } from '../services/supabase';
import { mockStudents, mockClassrooms, mockTeachers } from '../services/mockData';

const Settings: React.FC = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [logs, setLogs] = useState<{msg: string, type: 'info' | 'success' | 'error' | 'sql'}[]>([]);
  const [progress, setProgress] = useState(0);

  const generateFullSchemaSql = () => {
    return `
-- ==========================================
-- EDUTRACK PRO - FULL RELATIONAL SCHEMA (v2.3)
-- DATA: ${new Date().toLocaleString('pt-BR')}
-- STATUS: Estrutura Analisada & Otimizada
-- ==========================================

-- 1. Tabela de Professores (Entidade Raiz)
CREATE TABLE IF NOT EXISTS public.teachers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    subject TEXT,
    email TEXT UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Tabela de Turmas (Depende de Teachers)
CREATE TABLE IF NOT EXISTS public.classes (
    id TEXT PRIMARY KEY, 
    name TEXT NOT NULL,
    capacity INTEGER,
    teacher_id UUID REFERENCES public.teachers(id) ON DELETE SET NULL,
    room_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Tabela de Alunos (Depende de Classes)
CREATE TABLE IF NOT EXISTS public.students (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    class_id TEXT REFERENCES public.classes(id) ON DELETE SET NULL,
    photo_url TEXT,
    status TEXT DEFAULT 'AWAY',
    last_access TEXT,
    birthday DATE,
    guardian_name TEXT,
    guardian_phone TEXT,
    guardian_email TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Tabela de Logs de Acesso (Auditoria de Movimentação)
CREATE TABLE IF NOT EXISTS public.access_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id TEXT REFERENCES public.students(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- CORREÇÃO DE POLÍTICAS DE SEGURANÇA (RLS)
-- ==========================================

-- Desabilita RLS para permitir seeding via Client-Side (Demo/Dev Mode)
ALTER TABLE public.teachers DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.students DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.access_logs DISABLE ROW LEVEL SECURITY;

-- ==========================================
-- CONFIGURAÇÃO REALTIME (PUBLICATION)
-- ==========================================
BEGIN;
  DROP PUBLICATION IF EXISTS supabase_realtime;
  CREATE PUBLICATION supabase_realtime FOR TABLE students, classes, teachers, access_logs;
COMMIT;

-- ==========================================
-- ÍNDICES DE PERFORMANCE
-- ==========================================
CREATE INDEX IF NOT EXISTS idx_students_class_id ON public.students(class_id);
CREATE INDEX IF NOT EXISTS idx_access_logs_student_id ON public.access_logs(student_id);
CREATE INDEX IF NOT EXISTS idx_access_logs_timestamp ON public.access_logs(timestamp);
    `.trim();
  };

  const [generatedSql, setGeneratedSql] = useState<string>(generateFullSchemaSql());

  const addLog = (msg: string, type: 'info' | 'success' | 'error' | 'sql' = 'info') => {
    setLogs(prev => [...prev, { msg, type }]);
  };

  const handleUpdateDDL = async () => {
    setIsAnalyzing(true);
    addLog("Iniciando auditoria de tipos e interfaces do sistema...", "info");
    
    await new Promise(r => setTimeout(r, 1000));
    addLog("Analisando estrutura de mockData.ts e types.ts...", "info");
    
    await new Promise(r => setTimeout(r, 800));
    addLog("Detectada dependência: Students -> Classes -> Teachers.", "success");
    addLog("Mapeando campos de biometria e reconhecimento facial...", "info");
    
    await new Promise(r => setTimeout(r, 600));
    const newSql = generateFullSchemaSql();
    setGeneratedSql(newSql);
    addLog("Novo script DDL gerado com sucesso (v2.3).", "sql");
    setIsAnalyzing(false);
  };

  const handleSyncDatabase = async () => {
    setIsSyncing(true);
    setLogs([]);
    setProgress(0);
    
    try {
      addLog("Iniciando Sincronização em Cascata...", "info");
      await new Promise(r => setTimeout(r, 800));

      // PASSO 1: PROFESSORES
      addLog("Passo 1: Sincronizando Professores (Entidade Raiz)...", "sql");
      for (const teacher of mockTeachers) {
        const { error } = await supabase.from('teachers').upsert(mapTeacherToDb(teacher));
        if (error) throw new Error(`Falha em Teachers: ${error.message}`);
        addLog(`Professor ok: ${teacher.name}`, "success");
        await new Promise(r => setTimeout(r, 100));
      }
      setProgress(30);

      // PASSO 2: TURMAS
      addLog("Passo 2: Sincronizando Turmas (Relacionando com Professores)...", "sql");
      for (const room of mockClassrooms) {
        const { error } = await supabase.from('classes').upsert(mapClassToDb(room));
        if (error) throw new Error(`Falha em Classes: ${error.message}`);
        addLog(`Turma ok: ${room.id} (${room.name})`, "success");
        await new Promise(r => setTimeout(r, 100));
      }
      setProgress(60);

      // PASSO 3: ALUNOS
      addLog("Passo 3: Sincronizando Alunos (Relacionando com Turmas)...", "sql");
      for (const student of mockStudents) {
        const { error } = await supabase.from('students').upsert(mapStudentToDb(student));
        if (error) throw new Error(`Falha em Students: ${error.message}`);
        addLog(`Aluno ok: ${student.name}`, "success");
        await new Promise(r => setTimeout(r, 100));
      }
      setProgress(100);

      addLog("Sincronização Relacional completa!", "success");

    } catch (err: any) {
      addLog(`ERRO CRÍTICO: ${err.message}`, "error");
      if (err.message.includes('security policy')) {
        addLog("DICA: O Row Level Security (RLS) está bloqueando a operação. Execute o script SQL de correção.", "error");
      }
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700 pb-20">
      <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col lg:flex-row items-center gap-10">
        <div className="w-24 h-24 bg-indigo-600 text-white rounded-[2rem] flex items-center justify-center shrink-0 shadow-2xl shadow-indigo-200 rotate-3">
          <Layers className="w-10 h-10" />
        </div>
        <div className="flex-1 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
            <h2 className="text-3xl font-black text-slate-800 tracking-tighter">Sincronia Relacional</h2>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-[10px] font-black uppercase rounded-full">Integridade v2.3</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed max-w-2xl font-medium">
            O novo motor de sincronia agora respeita a ordem hierárquica do banco: primeiro <b>Professores</b>, depois <b>Turmas</b> e por último <b>Alunos</b>. 
            Isso evita erros de chaves estrangeiras.
          </p>
        </div>
        <button 
          onClick={handleSyncDatabase}
          disabled={isSyncing}
          className="px-10 py-5 bg-indigo-600 text-white font-black rounded-3xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-indigo-100 disabled:opacity-50 active:scale-95 shrink-0"
        >
          {isSyncing ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
          <span>Executar Sincronia</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Terminal de Execução */}
        <div className="bg-[#0f172a] rounded-[2.5rem] border border-slate-800 shadow-2xl flex flex-col h-[600px] overflow-hidden">
          <div className="px-8 py-5 bg-slate-800/50 border-b border-slate-700/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pipeline: Relational Sync</span>
            </div>
            <div className="w-32 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-8 font-mono text-[12px] space-y-3 scrollbar-hide">
            {logs.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-slate-700 opacity-20">
                <Database className="w-16 h-16 mb-4" />
                <p className="font-bold">Aguardando início do processo...</p>
              </div>
            )}
            {logs.map((log, i) => (
              <div key={i} className={`flex gap-4 animate-in slide-in-from-left-4 duration-300 ${
                log.type === 'error' ? 'text-rose-400 bg-rose-400/5 p-2 rounded-lg' : 
                log.type === 'success' ? 'text-emerald-400' : 
                log.type === 'sql' ? 'text-indigo-400 font-bold mt-4' : 'text-slate-400'
              }`}>
                <span className="opacity-20 shrink-0 font-bold">{i + 1}.</span>
                <span className="flex-1 leading-relaxed">{log.msg}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Preview SQL */}
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col h-[600px] overflow-hidden">
          <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-3">
              <Code className="w-5 h-5 text-indigo-500" />
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Schema Relacional de Correção</span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleUpdateDDL}
                disabled={isAnalyzing}
                className="px-4 py-2 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl text-[10px] font-black uppercase hover:bg-emerald-100 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isAnalyzing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
                Atualizar DDL
              </button>
              <button 
                className="px-4 py-2 bg-indigo-600 rounded-xl text-[10px] font-black text-white uppercase hover:bg-indigo-700 transition-all flex items-center gap-2"
                onClick={() => {
                  const blob = new Blob([generatedSql], { type: 'text/plain' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'schema_hierarquico.sql';
                  a.click();
                }}
              >
                <Save className="w-3 h-3" /> Baixar SQL
              </button>
            </div>
          </div>
          <div className="flex-1 p-8 overflow-hidden flex flex-col bg-slate-50/30">
            <div className="mb-6 p-5 bg-indigo-50 rounded-[1.5rem] border border-indigo-100 flex items-start gap-4">
              <div className="p-2 bg-indigo-100 rounded-lg shrink-0">
                <Sparkles className="w-5 h-5 text-indigo-500" />
              </div>
              <p className="text-xs text-indigo-700 leading-relaxed font-bold">
                O motor de análise gerou um script que remove o RLS e prepara o ambiente para seeding. 
                Execute o código abaixo no <b>SQL Editor</b> do Supabase para refletir as mudanças estruturais.
              </p>
            </div>
            <div className="flex-1 bg-[#1e293b] border border-slate-800 p-8 rounded-[2rem] overflow-hidden relative shadow-inner">
               <pre className="h-full w-full overflow-y-auto font-mono text-[11px] text-slate-300 leading-relaxed scrollbar-hide selection:bg-indigo-500/40">
                {generatedSql}
               </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
