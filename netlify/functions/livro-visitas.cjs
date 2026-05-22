const { json, requireSupabaseConfig, supabaseFetch } = require('./supabase-client.cjs')

exports.handler = async (event) => {
    const configError = requireSupabaseConfig()

    if (configError) {
        return configError
    }

    if (event.httpMethod === 'GET') {
        const limite = Math.min(Number(event.queryStringParameters?.limite) || 5, 10)
        const query = new URLSearchParams({
            select: 'nome,mensagem,criado_em',
            order: 'criado_em.desc',
            limit: String(limite)
        })

        const resposta = await supabaseFetch(`/rest/v1/livro_visitas?${query}`)
        const data = await resposta.json()

        return json(resposta.status, data)
    }

    if (event.httpMethod === 'POST') {
        const body = JSON.parse(event.body || '{}')
        const nome = String(body.nome || '').trim()
        const mensagem = String(body.mensagem || '').trim()

        if (!nome || !mensagem || mensagem.length > 300) {
            return json(400, {
                error: 'Nome e mensagem sao obrigatorios. A mensagem deve ter no maximo 300 caracteres.'
            })
        }

        const resposta = await supabaseFetch('/rest/v1/livro_visitas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Prefer: 'return=minimal'
            },
            body: JSON.stringify({
                nome,
                mensagem
            })
        })

        if (!resposta.ok) {
            return json(resposta.status, await resposta.json())
        }

        return json(201, {
            ok: true
        })
    }

    return json(405, {
        error: 'Metodo nao permitido.'
    })
}
