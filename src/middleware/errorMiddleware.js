const errorMiddleware = (err, req, res, next) =>{
    let error = { ...err };
    error.message = err.message;

    console.error('error from middleware', err);
    if (err.name === 'CastError') {
        const message = 'Resources can not be found';
        error = new Error(message);
        error.statusCode = 404;
    }

    if(err.code === 11000) {
        const message = 'Duplicate field value entered';
        error = new Error(message);
        error.statusCode = 400
    } 

    if (err.name === 'ValidationError') {
        message = Object.value(err.errors).map(error => error.message);
        error = new Error (message);
        error.statusCode = 400
    }

}

export default errorMiddleware;