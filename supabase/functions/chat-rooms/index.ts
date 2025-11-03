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
    const userId = url.searchParams.get('user_id')

    if (method === 'GET' && userId) {
      // Buscar chats do usuário
      const { data: userChats, error } = await supabaseClient
        .from('chat_participants')
        .select(`
          chat_id,
          chats!inner(
            id,
            name,
            type,
            avatar_url,
            description,
            created_at,
            updated_at
          )
        `)
        .eq('user_id', userId)

      if (error) throw error

      // Para cada chat, buscar última mensagem e contagem de não lidas
      const chatsWithDetails = await Promise.all(
        userChats.map(async (chatRel) => {
          const chat = chatRel.chats

          // Última mensagem
          const { data: lastMessage } = await supabaseClient
            .from('chat_messages')
            .select('content, created_at, sender:chat_users!sender_id(name)')
            .eq('chat_id', chat.id)
            .order('created_at', { ascending: false })
            .limit(1)
            .single()

          // Contagem de não lidas
          const { count: unreadCount } = await supabaseClient
            .from('chat_messages')
            .select('id', { count: 'exact' })
            .eq('chat_id', chat.id)
            .not('sender_id', 'eq', userId)
            .not('id', 'in', `(
              SELECT message_id FROM message_status 
              WHERE user_id = '${userId}' AND status = 'read'
            )`)

          // Participantes (para chats em grupo)
          const { data: participants } = await supabaseClient
            .from('chat_participants')
            .select(`
              user_id,
              chat_users!inner(id, name, avatar_url, status)
            `)
            .eq('chat_id', chat.id)

          return {
            ...chat,
            lastMessage: lastMessage?.content || '',
            lastMessageTime: lastMessage?.created_at || chat.created_at,
            lastMessageSender: lastMessage?.sender?.name || '',
            unreadCount: unreadCount || 0,
            participants: participants?.map(p => p.chat_users) || [],
            isOnline: participants?.some(p => p.chat_users.status === 'online') || false
          }
        })
      )

      return new Response(JSON.stringify({ chats: chatsWithDetails }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    if (method === 'POST') {
      const { name, type, avatar_url, description, created_by, participants } = await req.json()

      // Criar novo chat
      const { data: chat, error: chatError } = await supabaseClient
        .from('chats')
        .insert({
          name,
          type,
          avatar_url,
          description,
          created_by
        })
        .select()
        .single()

      if (chatError) throw chatError

      // Adicionar participantes
      const participantRecords = participants.map((userId: string) => ({
        chat_id: chat.id,
        user_id: userId,
        role: userId === created_by ? 'admin' : 'member'
      }))

      const { error: participantsError } = await supabaseClient
        .from('chat_participants')
        .insert(participantRecords)

      if (participantsError) throw participantsError

      return new Response(JSON.stringify({ chat }), {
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