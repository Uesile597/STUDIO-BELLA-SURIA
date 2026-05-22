const { json, requireSupabaseConfig, supabaseFetch } = require('./supabase-client.cjs')

exports.handler = async (event) => {
    const configError = requireSupabaseConfig()

    if (configError) {
        return configError
    }

    if (event.httpMethod === 'GET') {
        const query = new URLSearchParams({
            select: 'total',
            id: 'eq.geral'
        })

        const resposta = await supabaseFetch(`/rest/v1/metricas_livro_visitas?${query}`)
        const data = await resposta.json()

        return json(resposta.status, {
            total: data[0]?.total || 0
        })
    }

    if (event.httpMethod === 'POST') {
        const resposta = await supabaseFetch('/rest/v1/rpc/incrementar_curtida_livro_visitas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: '{}'
        })

        if (!resposta.ok) {
            return json(resposta.status, await resposta.json())
        }

        return json(200, {
            total: await resposta.json()
        })
    }

    return json(405, {
        error: 'Metodo nao permitido.'
    })
}
