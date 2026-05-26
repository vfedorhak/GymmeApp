import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://otsjzjyacwdeqzsclgvp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im90c2p6anlhY3dkZXF6c2NsZ3ZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc2OTM5NDUsImV4cCI6MjA2MzI2OTk0NX0.7Fk44SCd1W5WzJHVm1ToKHNV6pMgsiJL2sadLwvGZ18';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);