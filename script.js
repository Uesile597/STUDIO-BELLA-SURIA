const btn_cabelo = document.getElementById('cabelo')
const btn_unha = document.getElementById('unhas')
const btn_depilacao = document.getElementById('depilacao')
const btn_estetica = document.getElementById('estetica')
const btn_menu = document.querySelector('.button-menu')
const sombra = document.querySelector('.sombra')
const menu_mobile = document.querySelector('.menu-mobile')
const btn_secao = document.querySelectorAll('.menu-mobile-a')
let estado_cabelo = false
let estado_unhas = false
let estado_depilacao = false
let estado_estetica = false

btn_menu.addEventListener('click', () => {
    sombra.classList.toggle('ativo')
    menu_mobile.classList.toggle('ativo')
})

sombra.addEventListener('click', () => {
    sombra.classList.remove('ativo')
    menu_mobile.classList.remove('ativo')
})

btn_secao.forEach((botao) => {
    botao.addEventListener('click', () => {
        sombra.classList.remove('ativo')
        menu_mobile.classList.remove('ativo')
    })
})

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const id = entry.target.id
        const underline = document.getElementById(`underline-${id}`)

        if (entry.isIntersecting) {
            underline.style.display = 'block'
        } else {
            underline.style.display = 'none'
        }
    })
}, {
    threshold: 0.8
})

const secoes = [
    document.getElementById('sobre-nos'),
    document.getElementById('servicos'),
    document.getElementById('depoimentos'),
    document.getElementById('livro-visitas'),
    document.getElementById('faq'),
    document.getElementById('footer')
]

secoes.forEach(secao => {
    if (secao) {
        observer.observe(secao)
    }
})

document.addEventListener("DOMContentLoaded", function () {
    estado_cabelo = true
    btn_cabelo.style.background = 'rgb(83, 38, 0)';
    btn_cabelo.style.color = 'rgb(255, 255, 255)';

    for (i = 1; i <= 6; i++) {
        document.getElementById(`unhas${i}`).style.display = 'none'
    }

    for (i = 1; i <= 8; i++) {
        document.getElementById(`depilacao${i}`).style.display = 'none'
    }

    for (i = 1; i <= 7; i++) {
        document.getElementById(`estetica${i}`).style.display = 'none'
    }
})

btn_cabelo.addEventListener('click', function () {
    estado_cabelo = true

    if (estado_unhas) {
        estado_unhas = false
        btn_unha.style.background = '';
        btn_unha.style.color = '';

        for (i = 1; i <= 6; i++) {
            document.getElementById(`unhas${i}`).style.display = 'none'
        }
    }

    if (estado_depilacao) {
        estado_depilacao = false
        btn_depilacao.style.background = '';
        btn_depilacao.style.color = '';

        for (i = 1; i <= 8; i++) {
            document.getElementById(`depilacao${i}`).style.display = 'none'
        }
    }

    if (estado_estetica) {
        estado_estetica = false
        btn_estetica.style.background = '';
        btn_estetica.style.color = '';

        for (i = 1; i <= 7; i++) {
            document.getElementById(`estetica${i}`).style.display = 'none'
        }
    }

    btn_cabelo.style.background = 'rgb(83, 38, 0)';
    btn_cabelo.style.color = 'rgb(255, 255, 255)';

    for (i = 1; i <= 9; i++) {
        document.getElementById(`cabelo${i}`).style.display = ""
    }

    for (i = 1; i <= 6; i++) {
        document.getElementById(`unhas${i}`).style.display = 'none'
    }

    for (i = 1; i <= 8; i++) {
        document.getElementById(`depilacao${i}`).style.display = 'none'
    }

    for (i = 1; i <= 7; i++) {
        document.getElementById(`estetica${i}`).style.display = 'none'
    }
})

btn_unha.addEventListener('click', function () {
    estado_unhas = true

    if (estado_cabelo) {
        estado_cabelo = false
        btn_cabelo.style.background = '';
        btn_cabelo.style.color = '';

        for (i = 1; i <= 9; i++) {
            document.getElementById(`cabelo${i}`).style.display = 'none'
        }
    }

    if (estado_depilacao) {
        estado_depilacao = false
        btn_depilacao.style.background = '';
        btn_depilacao.style.color = '';

        for (i = 1; i <= 8; i++) {
            document.getElementById(`depilacao${i}`).style.display = 'none'
        }
    }

    if (estado_estetica) {
        estado_estetica = false
        btn_estetica.style.background = '';
        btn_estetica.style.color = '';

        for (i = 1; i <= 7; i++) {
            document.getElementById(`estetica${i}`).style.display = 'none'
        }
    }

    btn_unha.style.background = 'rgb(83, 38, 0)';
    btn_unha.style.color = 'rgb(255, 255, 255)';

    for (i = 1; i <= 6; i++) {
        document.getElementById(`unhas${i}`).style.display = ""
    }

    for (i = 1; i <= 9; i++) {
        document.getElementById(`cabelo${i}`).style.display = 'none'
    }

    for (i = 1; i <= 8; i++) {
        document.getElementById(`depilacao${i}`).style.display = 'none'
    }

    for (i = 1; i <= 7; i++) {
        document.getElementById(`estetica${i}`).style.display = 'none'
    }
})

btn_depilacao.addEventListener('click', function () {
    estado_depilacao = true

    if (estado_cabelo) {
        estado_cabelo = false
        btn_cabelo.style.background = '';
        btn_cabelo.style.color = '';

        for (i = 1; i <= 9; i++) {
            document.getElementById(`cabelo${i}`).style.display = 'none'
        }
    }

    if (estado_unhas) {
        estado_unhas = false
        btn_unha.style.background = '';
        btn_unha.style.color = '';

        for (i = 1; i <= 6; i++) {
            document.getElementById(`unhas${i}`).style.display = 'none'
        }
    }

    if (estado_estetica) {
        estado_estetica = false
        btn_estetica.style.background = '';
        btn_estetica.style.color = '';

        for (i = 1; i <= 7; i++) {
            document.getElementById(`estetica${i}`).style.display = 'none'
        }
    }

    btn_depilacao.style.background = 'rgb(83, 38, 0)';
    btn_depilacao.style.color = 'rgb(255, 255, 255)';

    for (i = 1; i <= 8; i++) {
        document.getElementById(`depilacao${i}`).style.display = ''
    }

    for (i = 1; i <= 9; i++) {
        document.getElementById(`cabelo${i}`).style.display = 'none'
    }

    for (i = 1; i <= 6; i++) {
        document.getElementById(`unhas${i}`).style.display = 'none'
    }

    for (i = 1; i <= 7; i++) {
        document.getElementById(`estetica${i}`).style.display = 'none'
    }
})

btn_estetica.addEventListener('click', function () {
    estado_estetica = true

    if (estado_cabelo) {
        estado_cabelo = false
        btn_cabelo.style.background = '';
        btn_cabelo.style.color = '';

        for (i = 1; i <= 9; i++) {
            document.getElementById(`cabelo${i}`).style.display = 'none'
        }
    }

    if (estado_unhas) {
        estado_unhas = false
        btn_unha.style.background = '';
        btn_unha.style.color = '';

        for (i = 1; i <= 6; i++) {
            document.getElementById(`unhas${i}`).style.display = 'none'
        }
    }

    if (estado_depilacao) {
        estado_depilacao = false
        btn_depilacao.style.background = '';
        btn_depilacao.style.color = '';

        for (i = 1; i <= 8; i++) {
            document.getElementById(`depilacao${i}`).style.display = 'none'
        }
    }

    btn_estetica.style.background = 'rgb(83, 38, 0)';
    btn_estetica.style.color = 'rgb(255, 255, 255)';

    for (i = 1; i <= 7; i++) {
        document.getElementById(`estetica${i}`).style.display = ''
    }

    for (i = 1; i <= 9; i++) {
        document.getElementById(`cabelo${i}`).style.display = 'none'
    }

    for (i = 1; i <= 6; i++) {
        document.getElementById(`unhas${i}`).style.display = 'none'
    }

    for (i = 1; i <= 8; i++) {
        document.getElementById(`depilacao${i}`).style.display = 'none'
    }
})

const limiteMensagensVisitas = 5
const chaveLikeLocalStorage = 'bella-suria-livro-visitas-curtido'

const elementosLivroVisitas = {
    form: document.getElementById('form-visita'),
    nome: document.getElementById('nome-visita'),
    mensagem: document.getElementById('mensagem-visita'),
    contador: document.getElementById('contador-mensagem'),
    status: document.getElementById('status-visita'),
    lista: document.getElementById('lista-visitas'),
    botaoLike: document.getElementById('botao-like'),
    totalCurtidas: document.getElementById('total-curtidas'),
    enviar: document.getElementById('enviar-visita')
}

function mostrarStatusVisita(mensagem) {
    if (elementosLivroVisitas.status) {
        elementosLivroVisitas.status.textContent = mensagem
    }
}

function formatarDataVisita(dataTexto) {
    const data = dataTexto ? new Date(dataTexto) : new Date()

    return data.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

function atualizarBotaoLikeJaCurtido() {
    if (!elementosLivroVisitas.botaoLike) {
        return
    }

    const jaCurtiu = localStorage.getItem(chaveLikeLocalStorage) === 'sim'

    if (jaCurtiu) {
        elementosLivroVisitas.botaoLike.classList.add('curtido')
        elementosLivroVisitas.botaoLike.disabled = true
        elementosLivroVisitas.botaoLike.querySelector('span').textContent = 'Voce ja curtiu ❤️'
    }
}

function renderizarMensagensVisitas(mensagens) {
    if (!elementosLivroVisitas.lista) {
        return
    }

    elementosLivroVisitas.lista.innerHTML = ''

    if (!mensagens || mensagens.length === 0) {
        const vazio = document.createElement('p')
        vazio.className = 'mensagem-vazia'
        vazio.textContent = 'Ainda nao ha mensagens. Seja a primeira pessoa a deixar um carinho.'
        elementosLivroVisitas.lista.appendChild(vazio)
        return
    }

    mensagens.forEach(visita => {
        const card = document.createElement('article')
        const nome = document.createElement('h4')
        const mensagem = document.createElement('p')
        const criadoEm = document.createElement('time')

        card.className = 'mensagem-visita'
        nome.textContent = visita.nome
        mensagem.textContent = visita.mensagem
        criadoEm.textContent = formatarDataVisita(visita.criado_em)

        card.appendChild(nome)
        card.appendChild(mensagem)
        card.appendChild(criadoEm)
        elementosLivroVisitas.lista.appendChild(card)
    })
}

async function iniciarLivroVisitas() {
    if (!elementosLivroVisitas.form || !elementosLivroVisitas.botaoLike) {
        return
    }

    atualizarBotaoLikeJaCurtido()

    elementosLivroVisitas.mensagem.addEventListener('input', () => {
        elementosLivroVisitas.contador.textContent = `${elementosLivroVisitas.mensagem.value.length}/300`
    })

    try {
        async function carregarMensagensVisitas() {
            // A funcao Netlify busca no Supabase sem expor credenciais no navegador.
            const resposta = await fetch(`/.netlify/functions/livro-visitas?limite=${limiteMensagensVisitas}`)

            if (!resposta.ok) {
                elementosLivroVisitas.lista.innerHTML = '<p class="mensagem-vazia">Nao foi possivel carregar as mensagens agora.</p>'
                return
            }

            const data = await resposta.json()
            renderizarMensagensVisitas(data)
        }

        async function carregarCurtidas() {
            const resposta = await fetch('/.netlify/functions/livro-visitas-curtidas')

            if (resposta.ok) {
                const data = await resposta.json()
                elementosLivroVisitas.totalCurtidas.textContent = data.total || 0
            }
        }

        await carregarMensagensVisitas()
        await carregarCurtidas()

        elementosLivroVisitas.form.addEventListener('submit', async (event) => {
            event.preventDefault()

            const nome = elementosLivroVisitas.nome.value.trim()
            const mensagem = elementosLivroVisitas.mensagem.value.trim()

            if (!nome || !mensagem) {
                mostrarStatusVisita('Preencha seu nome e sua mensagem antes de enviar.')
                return
            }

            if (mensagem.length > 300) {
                mostrarStatusVisita('A mensagem deve ter no maximo 300 caracteres.')
                return
            }

            elementosLivroVisitas.enviar.disabled = true
            mostrarStatusVisita('Enviando sua mensagem...')

            try {
                const resposta = await fetch('/.netlify/functions/livro-visitas', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        nome,
                        mensagem
                    })
                })

                if (!resposta.ok) {
                    throw new Error('Falha ao enviar mensagem.')
                }

                elementosLivroVisitas.form.reset()
                elementosLivroVisitas.contador.textContent = '0/300'
                mostrarStatusVisita('Mensagem enviada com carinho. Obrigada!')
                await carregarMensagensVisitas()
            } catch (erro) {
                mostrarStatusVisita('Nao foi possivel enviar agora. Verifique as regras do Supabase.')
            } finally {
                elementosLivroVisitas.enviar.disabled = false
            }
        })

        elementosLivroVisitas.botaoLike.addEventListener('click', async () => {
            if (localStorage.getItem(chaveLikeLocalStorage) === 'sim') {
                atualizarBotaoLikeJaCurtido()
                return
            }

            elementosLivroVisitas.botaoLike.disabled = true

            try {
                const resposta = await fetch('/.netlify/functions/livro-visitas-curtidas', {
                    method: 'POST'
                })

                if (!resposta.ok) {
                    throw new Error('Falha ao curtir.')
                }

                const data = await resposta.json()
                localStorage.setItem(chaveLikeLocalStorage, 'sim')
                elementosLivroVisitas.totalCurtidas.textContent = data.total || Number(elementosLivroVisitas.totalCurtidas.textContent) + 1
                atualizarBotaoLikeJaCurtido()
            } catch (erro) {
                elementosLivroVisitas.botaoLike.disabled = false
                mostrarStatusVisita('Nao foi possivel registrar sua curtida agora.')
            }
        })
    } catch (erro) {
        mostrarStatusVisita('Nao foi possivel iniciar o Livro de Visitas agora.')
    }
}

document.addEventListener('DOMContentLoaded', iniciarLivroVisitas)
