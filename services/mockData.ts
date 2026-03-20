
import { Student, Classroom, Announcement, MenuDay, Grade, PedagogicalObservation, Teacher, PedagogicalProject, PedagogicalFollowUp } from '../types';

// Helper to get today's date in YYYY-MM-DD for mock purposes
const todayDate = new Date();
const todayFormatted = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(2, '0')}-${String(todayDate.getDate()).padStart(2, '0')}`;

export const mockProjects: PedagogicalProject[] = [
  {
    id: 'p1',
    title: 'Clube da Leitura: Viajando nas Letras',
    type: 'READING',
    status: 'IN_PROGRESS',
    coordinatorId: '550e8400-e29b-41d4-a716-446655440002',
    startDate: '2024-02-01',
    endDate: '2024-06-30',
    description: 'Projeto focado em incentivar o hábito da leitura entre os alunos do ensino fundamental.',
    plan: 'Encontros semanais na biblioteca, debates sobre livros escolhidos e produção de resenhas criativas.',
    participantsCount: 45
  },
  {
    id: 'p2',
    title: 'Olimpíada Interna de Matemática',
    type: 'MATH',
    status: 'PLANNING',
    coordinatorId: '550e8400-e29b-41d4-a716-446655440000',
    startDate: '2024-04-15',
    endDate: '2024-05-15',
    description: 'Competição saudável para estimular o raciocínio lógico e a resolução de problemas complexos.',
    plan: 'Fases eliminatórias por série, premiação para os primeiros colocados e workshops de preparação.',
    participantsCount: 120
  },
  {
    id: 'p3',
    title: 'Feira de Ciências: Sustentabilidade',
    type: 'SCIENCE',
    status: 'COMPLETED',
    coordinatorId: '550e8400-e29b-41d4-a716-446655440003',
    startDate: '2023-10-01',
    endDate: '2023-11-30',
    description: 'Exposição de projetos científicos focados em soluções sustentáveis para o dia a dia.',
    plan: 'Pesquisa orientada, montagem de protótipos e apresentação aberta à comunidade escolar.',
    executionReport: 'A feira foi um sucesso, com mais de 30 projetos apresentados e grande engajamento dos pais.',
    results: 'Aumento de 30% no interesse dos alunos por temas ambientais e 5 projetos selecionados para feira regional.',
    participantsCount: 85
  },
  {
    id: 'p4',
    title: 'Reforço Escolar: Nivelamento 2024',
    type: 'TUTORING',
    status: 'IN_PROGRESS',
    coordinatorId: '550e8400-e29b-41d4-a716-446655440001',
    startDate: '2024-03-01',
    endDate: '2024-11-30',
    description: 'Apoio pedagógico para alunos com dificuldades em disciplinas base (Português e Matemática).',
    plan: 'Aulas no contraturno, material didático simplificado e avaliações de progresso mensais.',
    participantsCount: 30
  }
];

export const mockTeachers: Teacher[] = [
  { id: '550e8400-e29b-41d4-a716-446655440000', name: 'Ricardo Mendes', subject: 'Matemática', email: 'ricardo@escola.com', photoUrl: 'https://picsum.photos/id/65/200', classes: ['3A', '2B'] },
  { id: '550e8400-e29b-41d4-a716-446655440001', name: 'Lúcia Ferreira', subject: 'Física', email: 'lucia@escola.com', photoUrl: 'https://picsum.photos/id/66/200', classes: ['2B'] },
  { id: '550e8400-e29b-41d4-a716-446655440002', name: 'Marcos Silva', subject: 'História', email: 'marcos@escola.com', photoUrl: 'https://picsum.photos/id/67/200', classes: ['1C'] },
  { id: '550e8400-e29b-41d4-a716-446655440003', name: 'Fernanda Rocha', subject: 'Biologia', email: 'fernanda@escola.com', photoUrl: 'https://picsum.photos/id/68/200', classes: ['3A', '1C'] },
];

export const mockStudents: Student[] = [
  { 
    id: '101', 
    name: 'Ana Silva', 
    classId: '3A', 
    photoUrl: 'https://picsum.photos/id/1011/200', 
    status: 'EM_SALA', 
    lastAccess: '08:05', 
    birthday: '2008-05-15',
    guardianName: 'Maria Silva',
    guardianPhone: '(11) 91234-5678',
    guardianEmail: 'maria@email.com',
    lastUpdated: '2024-03-11 10:00',
    updatedBy: 'Admin'
  },
  { 
    id: '102', 
    name: 'Bruno Santos', 
    classId: '3A', 
    photoUrl: 'https://picsum.photos/id/1012/200', 
    status: 'NA_ESCOLA', 
    lastAccess: '07:50', 
    birthday: '2007-11-20',
    guardianName: 'José Santos',
    guardianPhone: '(11) 92345-6789',
    guardianEmail: 'jose@email.com',
    lastUpdated: '2024-03-11 09:45',
    updatedBy: 'Ricardo Mendes'
  },
  { 
    id: '105', 
    name: 'Leticia Garcia', 
    classId: '3A', 
    photoUrl: 'https://picsum.photos/id/1027/200', 
    status: 'EM_SALA', 
    lastAccess: '07:55', 
    birthday: todayFormatted, // DINAMIC BIRTHDAY FOR DEMO
    guardianName: 'Fernanda Garcia',
    guardianPhone: '(11) 99887-7665',
    guardianEmail: 'fernanda@email.com',
    lastUpdated: '2024-03-11 08:30',
    updatedBy: 'Admin'
  },
  { 
    id: '103', 
    name: 'Carla Oliveira', 
    classId: '2B', 
    photoUrl: 'https://picsum.photos/id/1013/200', 
    status: 'SAIDA', 
    lastAccess: '-', 
    birthday: '2009-03-10',
    guardianName: 'Roberta Oliveira',
    guardianPhone: '(11) 93456-7890',
    guardianEmail: 'roberta@email.com',
    lastUpdated: '2024-03-10 17:00',
    updatedBy: 'Lúcia Ferreira'
  },
  { 
    id: '104', 
    name: 'Diego Lima', 
    classId: '3A', 
    photoUrl: 'https://picsum.photos/id/1014/200', 
    status: 'EM_SALA', 
    lastAccess: '08:15', 
    birthday: '2008-01-01',
    guardianName: 'Carlos Lima',
    guardianPhone: '(11) 94567-8901',
    guardianEmail: 'carlos@email.com',
    lastUpdated: '2024-03-11 08:15',
    updatedBy: 'Admin'
  },
];

export const mockClassrooms: Classroom[] = [
  { id: '3A', name: 'Sala 301 - Bloco A', capacity: 35, currentCount: 28, teacherId: '550e8400-e29b-41d4-a716-446655440000', subject: 'Matemática' },
  { id: '2B', name: 'Laboratório de Física', capacity: 20, currentCount: 15, teacherId: '550e8400-e29b-41d4-a716-446655440001', subject: 'Física' },
  { id: '1C', name: 'Sala 105 - Bloco B', capacity: 40, currentCount: 32, teacherId: '550e8400-e29b-41d4-a716-446655440002', subject: 'História' },
];

export const mockAnnouncements: Announcement[] = [
  { id: 'a1', title: 'Reunião de Pais', content: 'Próxima sexta-feira às 19h no auditório principal.', scheduledFor: '2024-05-20', category: 'EVENT' },
  { id: 'a2', title: 'Simulado ENEM', content: 'Inscrições abertas até o final desta semana.', scheduledFor: '2024-05-18', category: 'GENERAL' },
  { id: 'a3', title: 'Cardápio Especial', content: 'Hoje teremos sobremesa especial para celebrar o aniversário da escola.', scheduledFor: '2024-05-19', category: 'GENERAL' },
];

export const mockMenu: MenuDay = {
  day: 'Segunda-feira',
  mainDish: 'Arroz com Feijão e Frango Grelhado',
  side: 'Salada de Alface e Tomate',
  dessert: 'Maçã'
};

export const mockGrades: Grade[] = [
  { studentId: '101', subject: 'Matemática', value: 8.5, date: '2024-03-10', type: 'EXAM' },
  { studentId: '101', subject: 'Física', value: 7.0, date: '2024-03-12', type: 'EXAM' },
  { studentId: '102', subject: 'Matemática', value: 6.0, date: '2024-03-10', type: 'EXAM' },
  { studentId: '102', subject: 'História', value: 9.0, date: '2024-03-15', type: 'PROJECT' },
  { studentId: '105', subject: 'Matemática', value: 9.5, date: '2024-03-10', type: 'EXAM' },
  { studentId: '103', subject: 'Física', value: 5.5, date: '2024-03-12', type: 'EXAM' },
];

export const mockObservations: PedagogicalObservation[] = [
  { id: 'o1', studentId: '101', teacherId: '550e8400-e29b-41d4-a716-446655440000', content: 'Excelente participação nas aulas de matemática.', date: '2024-03-11', category: 'ACADEMIC' },
  { id: 'o2', studentId: '102', teacherId: '550e8400-e29b-41d4-a716-446655440000', content: 'Demonstrou dificuldade em álgebra, sugerido reforço.', date: '2024-03-12', category: 'ACADEMIC' },
  { id: 'o3', studentId: '103', teacherId: '550e8400-e29b-41d4-a716-446655440001', content: 'Faltou a duas aulas práticas consecutivas.', date: '2024-03-14', category: 'ATTENDANCE' },
];

export const mockFollowUps: PedagogicalFollowUp[] = [
  {
    id: 'f1',
    studentId: '101',
    date: '2026-03-05',
    action: 'Reunião com os pais para discutir dificuldades em matemática',
    outcome: 'Pais concordaram em matricular o aluno no reforço escolar',
    status: 'RESOLVED',
    responsibleId: '550e8400-e29b-41d4-a716-446655440000'
  },
  {
    id: 'f2',
    studentId: '102',
    date: '2026-03-10',
    action: 'Encaminhamento para psicopedagoga devido a desatenção recorrente',
    outcome: 'Aguardando primeira consulta',
    status: 'IN_PROGRESS',
    responsibleId: '550e8400-e29b-41d4-a716-446655440001'
  },
  {
    id: 'f3',
    studentId: '103',
    date: '2026-03-11',
    action: 'Monitoria individual para recuperação de notas do 1º bimestre',
    outcome: 'Em andamento, aluno demonstrando interesse',
    status: 'IN_PROGRESS',
    responsibleId: '550e8400-e29b-41d4-a716-446655440000'
  }
];
