
module.exports = {
    errorHandler: (err, req, res, next) => {
        err.statusCode = err.statusCode || 500;
        err.status = err.status || 'error';

        // API selalu mengirim response JSON
        if (req.originalUrl.startsWith('/api/')) {
            return res.status(err.statusCode).json({
                status: err.status,
                message: err.message
            });
        }

        // Request halaman biasa menggunakan HTML
        if (req.accepts('html')) {
            return res.status(err.statusCode).send(
                `<script>alert("${err.message}"); window.history.back();</script>`
            );
        }

        res.status(err.statusCode).json({
            status: err.status,
            message: err.message
        });
    }
};
