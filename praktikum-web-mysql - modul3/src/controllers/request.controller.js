const RequestService = require('../services/request.service');
const AppError = require('../utils/app-error.util');
class RequestController {
    async submitProposal(req, res, next) {
        try {
            const { title, author_name, reason } = req.body;
            const userId = req.session.user.id;
            await RequestService.createRequest(userId, title, author_name, reason);
            res.redirect('/dashboard');
        } catch (error) { next(error); }
    }

    // Fungsi admin untuk memperbarui status usulan buku
    async updateStatus(req, res, next) {
        try {
            // Mengambil ID dari URL dan status dari request body
            const { id } = req.params;
            const { status } = req.body;

            // Memastikan status hanya approved atau rejected
            if (!['approved', 'rejected'].includes(status)) {
                return next(new AppError(
                    'Status harus approved atau rejected',
                    400
                ));
            }

            // Memanggil Service untuk memperbarui status
            const updated = await RequestService.updateRequestStatus(
                id,
                status
            );

            // Jika usulan tidak ditemukan
            if (!updated) {
                return next(new AppError('Usulan buku tidak ditemukan', 404));
            }

            // Mengirim response jika berhasil
            res.status(200).json({
                status: 'success',
                message: 'Status usulan buku berhasil diperbarui'
            });

        } catch (error) {
            next(error);
        }
    }

}
module.exports = new RequestController();
