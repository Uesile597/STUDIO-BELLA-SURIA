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