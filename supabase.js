import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://usqgiivdedbpptpmvkvn.supabase.co/rest/v1/'
const SUPABASE_KEY = 'sb_publishable_MdZfKtsjN5uZSvtJFBehjA_SLGXUx5_'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
)
