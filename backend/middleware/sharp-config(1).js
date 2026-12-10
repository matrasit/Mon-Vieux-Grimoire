const sharp = require('sharp');
const path = require('path');
const crypto = require('crypto');

module.exports = async (req, res, next) => {
    if (!req.file) {
        return next();
    }
    try {
        const filename = `${crypto.randomUUID()}.webp`;
        const outputPath = path.join(__dirname, '../images', filename);

        await sharp(req.file.buffer)
            .resize({ width: 600, withoutEnlargement: true })
            .webp({ quality: 80 })
            .toFile(outputPath);
        req.file.filename = filename;
        next();
    } catch (error) {
        res.status(400).json({ error: 'Erreur lors du traitement de l’image.' });
    }
};