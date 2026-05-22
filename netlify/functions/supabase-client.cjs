const SUPABASE_URL = process.env.SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY

function json(statusCode, body) {
    return {
        statusCode,
        headers: {
            'Content-Type': 'application/json; charset=utf-8'
        },
        body: JSON.stringify(body)
    }
}

function requireSupabaseConfig() {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        return json(500, {
            error: 'Configure SUPABASE_URL e SUPABASE_ANON_KEY nas variaveis de ambiente da Netlify.'
        })
    }

    return null
}

async function supabaseFetch(path, options = {}) {
    return fetch(`${SUPABASE_URL.replace(/\/$/, '')}${path}`, {
        ...options,
        headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            ...options.headers
        }
    })
}

module.exports = {
    json,
    requireSupabaseConfig,
    supabaseFetch
}
