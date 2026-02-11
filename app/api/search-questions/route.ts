import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '../../../lib/Supabase';
import { generateEmbedding } from '../../../lib/Embeddings';

export async function POST(request: NextRequest) {
  try {
    const { question, matchThreshold = 0.5, matchCount = 5 } = await request.json();

    
    if (!question || typeof question !== 'string' || question.trim() === '') {
      return NextResponse.json(
        { error: 'Question text is required and must be a non-empty string' },
        { status: 400 }
      );
    }


    const queryEmbedding = await generateEmbedding(question.trim());


    const { data, error } = await supabase.rpc('match_questions', {
      query_embedding: queryEmbedding,
      match_threshold: matchThreshold,
      match_count: matchCount
    });

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to search questions' },
        { status: 500 }
      );
    }


    if (!data || data.length === 0) {
      return NextResponse.json({
        success: true,
        data: [],
        message: 'No similar questions found'
      });
    }

    return NextResponse.json({
      success: true,
      data: data.map((item: any) => ({
        id: item.id,
        question: item.question_text,
        similarity: Math.round(item.similarity * 100) / 100 // Round to 2 decimals
      }))
    });

  } catch (error) {
    console.error('Error in search-questions API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}