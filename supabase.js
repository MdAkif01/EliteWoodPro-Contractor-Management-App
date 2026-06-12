import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://tmaxpnljrcvolwlxqpeg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_xgxDs3ujVMow9Y8w9F4a1Q_OO6mt...';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);