export default function errorHandler(err, req, res, next) {
    let status = 500;
    let message = "Erro interno do servidor";

    if (err.name === "ValidationError") {
        status = 400;
        message = "Erro de validação";
    } else if (err.name === "CastError" && err.kind === "ObjectId") {
        status = 400;
        message = "ID inválido";
    }

    return res.status(status).json({
        error: message,
        details: err.message    
    });
}
