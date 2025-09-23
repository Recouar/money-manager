// Supabase 配置信息
const supabaseUrl = 'https://uiqtrkcmwabzdkyyvsou.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpcXRya2Ntd2FiemRreXl2c291Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg1MTA4NzcsImV4cCI6MjA3NDA4Njg3N30.sFySCTe1I-r1gx60ttfOnNcYTQijoR04TVdG5Fn421E';

// 使用 Supabase 官方浏览器版本
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// 创建 Supabase 客户端，添加更多连接选项
const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    detectSessionInUrl: true
  },
  global: {
    headers: {
      'apikey': supabaseAnonKey
    }
  },
  db: {
    schema: 'public'
  }
});

// 导出客户端
export { supabase };