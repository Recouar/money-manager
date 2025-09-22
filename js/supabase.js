// 导入 Supabase SDK
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// 替换为你的 Supabase 项目信息（从 Project Settings → API 获取）
const supabaseUrl = 'https://uiqtrkcmwabzdkyyvsou.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpcXRya2Ntd2FiemRreXl2c291Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg1MTA4NzcsImV4cCI6MjA3NDA4Njg3N30.sFySCTe1I-r1gx60ttfOnNcYTQijoR04TVdG5Fn421E';

// 创建 Supabase 客户端
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
