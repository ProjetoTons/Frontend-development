// UTILS.JS — Validacoes do cadastro

function validarNome(nome) {
    return nome.length > 2
}

function validarEmail(email) {
    return email.includes('@')
}

function validarSenha(senha) {
    return senha.length >= 8
        && /[A-Z]/.test(senha)
        && /[a-z]/.test(senha)
        && /[^A-Za-z0-9]/.test(senha)
}

function validarSenhasIguais(senha, confirmar) {
    return senha === confirmar
}
