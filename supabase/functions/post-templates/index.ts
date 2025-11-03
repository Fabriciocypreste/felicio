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

    if (method === 'GET') {
      const category = url.searchParams.get('category')
      const search = url.searchParams.get('search')

      let query = supabaseClient
        .from('post_templates')
        .select('*')
        .order('usage_count', { ascending: false })

      if (category) {
        query = query.eq('category', category)
      }

      if (search) {
        query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%,tags.cs.{${search}}`)
      }

      const { data: templates, error } = await query

      if (error) throw error

      return new Response(JSON.stringify({ templates }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    if (method === 'POST') {
      const { template_id, search_query } = await req.json()

      // Buscar o template
      const { data: template, error: templateError } = await supabaseClient
        .from('post_templates')
        .select('*')
        .eq('id', template_id)
        .single()

      if (templateError) throw templateError

      // Incrementar contador de uso
      await supabaseClient
        .from('post_templates')
        .update({ usage_count: template.usage_count + 1 })
        .eq('id', template_id)

      // Simular busca no banco de imagens (aqui você integraria com seu banco real)
      const searchResults = await searchImageDatabase(search_query || template.search_query)

      // Gerar prompt otimizado baseado no template
      const optimizedPrompt = generateOptimizedPrompt(template, searchResults)

      return new Response(JSON.stringify({ 
        template,
        searchResults,
        optimizedPrompt,
        generatedImages: searchResults.slice(0, 3) // Primeiras 3 imagens como resultado
      }), {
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

// Função para simular busca no banco de imagens
async function searchImageDatabase(query: string) {
  // Aqui você faria a busca real no seu banco de imagens
  // Por enquanto, retornamos resultados simulados baseados na query
  const baseImages = [
    {
      url: `https://readdy.ai/api/search-image?query=${encodeURIComponent(query + ' professional institutional Vila Velha government')}&width=800&height=600&seq=db1&orientation=landscape`,
      description: `Imagem institucional: ${query}`,
      tags: query.split(' ').slice(0, 3),
      relevance: 0.95
    },
    {
      url: `https://readdy.ai/api/search-image?query=${encodeURIComponent(query + ' modern design clean layout municipal')}&width=800&height=600&seq=db2&orientation=landscape`,
      description: `Design moderno: ${query}`,
      tags: query.split(' ').slice(1, 4),
      relevance: 0.87
    },
    {
      url: `https://readdy.ai/api/search-image?query=${encodeURIComponent(query + ' community people Vila Velha Brazil')}&width=800&height=600&seq=db3&orientation=landscape`,
      description: `Comunidade: ${query}`,
      tags: query.split(' ').slice(0, 2),
      relevance: 0.82
    }
  ]

  return baseImages
}

// Função para gerar prompt otimizado
function generateOptimizedPrompt(template: any, searchResults: any[]) {
  const basePrompt = template.prompt_template || template.description
  const topResult = searchResults[0]
  
  const optimizedPrompt = `${basePrompt}, estilo ${template.style || 'profissional'}, alta qualidade, design limpo e moderno, cores institucionais da Prefeitura de Vila Velha, elementos visuais ${topResult?.tags?.join(', ') || ''}, composição equilibrada, tipografia clara`

  return optimizedPrompt
}