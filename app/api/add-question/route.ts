import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '../../../lib/Supabase';
import { generateEmbedding } from '../../../lib/Embeddings';

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json();

    
    if (!question || typeof question !== 'string' || question.trim() === '') {
      return NextResponse.json(
        { error: 'Question text is required and must be a non-empty string' },
        { status: 400 }
      );
    }

   
    const embedding = await generateEmbedding(question.trim());
    console.log(embedding.length)
   
    const { data, error } = await supabase
      .from('questions')
      .insert({
        question_text: question.trim(),
        embedding: embedding
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json(
        { error: 'Failed to save question to database' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: data.id,
        question: data.question_text
      }
    });

  } catch (error) {
    console.error('Error in add-question API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}