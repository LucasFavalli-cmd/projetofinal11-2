

export function errorMiddleware(erro, req, res, next) {
    console.error("Erro na API:", erro);

    const status = erro.status || erro.statusCode || 500;

    res.status(status).json({
        mensagem: status >= 500
            ? "Ocorreu um erro interno no servidor."
            : "Requisição inválida. Verifique os dados enviados."
    });
}
