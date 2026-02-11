import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

        // SQL Query and function

// CREATE EXTENSION IF NOT EXISTS vector;


// CREATE TABLE questions (
//   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//   question_text TEXT NOT NULL,
//   embedding vector(768), 
//   created_at TIMESTAMP DEFAULT NOW()
// );


// CREATE INDEX ON questions USING ivfflat (embedding vector_cosine_ops)
// WITH (lists = 100);


// CREATE OR REPLACE FUNCTION match_questions(
//   query_embedding vector(768),
//   match_threshold float,
//   match_count int
// )
// RETURNS TABLE (
//   id UUID,
//   question_text TEXT,
//   similarity float
// )
// LANGUAGE plpgsql
// AS $$
// BEGIN
//   RETURN QUERY
//   SELECT
//     questions.id,
//     questions.question_text,
//     1 - (questions.embedding <=> query_embedding) AS similarity
//   FROM questions
//   WHERE 1 - (questions.embedding <=> query_embedding) > match_threshold
//   ORDER BY questions.embedding <=> query_embedding
//   LIMIT match_count;
// END;
// $$;