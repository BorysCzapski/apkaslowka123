import { createClient } from '@supabase/supabase-js'


const supabaseUrl = 'https://yrpmtyirfggrszpxwqhu.supabase.co'
const supabaseKey = 'sb_publishable_vbA3EQ4ZBzHXBVgRRIGaMw_o0g6xfF4'

export const supabase = createClient(supabaseUrl, supabaseKey)