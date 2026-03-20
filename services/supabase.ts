
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://swxiffwdoynektwkmdcm.supabase.co';
const supabaseAnonKey = 'sb_publishable_PhLommsswSMLOgaHDqGFNw_zgQQ9A2N';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper to map database snake_case to frontend camelCase
export const mapStudentFromDb = (dbStudent: any) => ({
  id: dbStudent.id,
  name: dbStudent.name,
  classId: dbStudent.class_id,
  photoUrl: dbStudent.photo_url,
  status: dbStudent.status,
  lastAccess: dbStudent.last_access,
  birthday: dbStudent.birthday,
  guardianName: dbStudent.guardian_name,
  guardianPhone: dbStudent.guardian_phone,
  guardianEmail: dbStudent.guardian_email,
});

export const mapStudentToDb = (student: any) => ({
  id: student.id,
  name: student.name,
  class_id: student.classId,
  photo_url: student.photoUrl,
  status: student.status,
  last_access: student.lastAccess,
  birthday: student.birthday,
  guardian_name: student.guardianName,
  guardian_phone: student.guardianPhone,
  guardian_email: student.guardianEmail,
});

export const mapClassToDb = (classroom: any) => ({
  id: classroom.id,
  name: classroom.name,
  capacity: classroom.capacity,
  teacher_id: classroom.teacherId,
  room_id: classroom.id, // Simplificação para o mock
});

export const mapTeacherToDb = (teacher: any) => ({
  id: teacher.id,
  name: teacher.name,
  subject: teacher.subject,
  email: teacher.email,
});
