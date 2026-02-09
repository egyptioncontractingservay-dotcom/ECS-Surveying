// ============================================
// ECS Supabase Configuration
// ============================================

const SUPABASE_URL = 'https://eoullpkxydcsbiseszmx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvdWxscGt4eWRjc2Jpc2Vzem14Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzNzI0NDIsImV4cCI6MjA4NTk0ODQ0Mn0.dQgbztb9Gdelg8nEwNYY33N-4xY9svylEJuAaiCDtWc';

// Initialize Supabase Client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
