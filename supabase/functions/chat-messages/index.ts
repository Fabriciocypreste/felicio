import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { method } = req
    const url = new URL(req.url)
    const chatId = url.searchParams.get('chat_id')

    if (method === 'GET' && chatId) {
      // Buscar mensagens do chat
      const { data: messages, error } = await supabaseClient
        .from('chat_messages')
        .select(`
          *,
          sender:chat_users!sender_id(id, name, avatar_url),
          reactions:message_reactions(emoji, user_id, chat_users!user_id(name)),
          reply_to:chat_messages!reply_to_id(content, sender:chat_users!sender_id(name))
        `)
        .eq('chat_id', chatId)
        .order('created_at', { ascending: true })

      if (error) throw error

      return new Response(JSON.stringify({ messages }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    if (method === 'POST') {
      const { chat_id, sender_id, type, content, caption, file_size, file_url, reply_to_id } = await req.json()

      // Inserir nova mensagem
      const { data: message, error } = await supabaseClient
        .from('chat_messages')
        .insert({
          chat_id,
          sender_id,
          type: type || 'text',
          content,
          caption,
          file_size,
          file_url,
          reply_to_id
        })
        .select(`
          *,
          sender:chat_users!sender_id(id, name, avatar_url)
        `)
        .single()

      if (error) throw error

      // Buscar participantes do chat para criar status de mensagem
      const { data: participants } = await supabaseClient
        .from('chat_participants')
        .select('user_id')
        .eq('chat_id', chat_id)
        .neq('user_id', sender_id)

      // Criar status 'delivered' para outros participantes
      if (participants && participants.length > 0) {
        const statusRecords = participants.map(p => ({
          message_id: message.id,
          user_id: p.user_id,
          status: 'delivered'
        }))

        await supabaseClient
          .from('message_status')
          .insert(statusRecords)
      }

      return new Response(JSON.stringify({ message }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    if (method === 'PUT') {
      const { message_id, user_id, status } = await req.json()

      // Atualizar status da mensagem
      const { error } = await supabaseClient
        .from('message_status')
        .upsert({
          message_id,
          user_id,
          status,
          timestamp: new Date().toISOString()
        })

      if (error) throw error

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    return new Response('Method not allowed', { status: 405, headers: corsHeaders })

  } catch (error) {
    console.error('Error:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})