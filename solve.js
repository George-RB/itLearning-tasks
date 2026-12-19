const crypto = require('crypto');
const AdmZip = require('adm-zip');

const EMAIL = "g.kartavenko@inbox.ru";

try {
    const zip = new AdmZip("D:/solutions/task2.zip");
    const zipEntries = zip.getEntries();

    let hashes = [];

    for (let entry of zipEntries) {
        if (!entry.isDirectory) {
            const buffer = entry.getData();
            const hash = crypto.createHash('sha3-256').update(buffer).digest('hex');
            hashes.push(hash);
        }
    }
    
    if (hashes.length !== 256) {
        throw new Error(`Найдено ${hashes.length} файлов`);
    }

    function getSortKey(hash) {
        let product = 1n;
        for (let i = 0; i < hash.length; i++) {
            const hexVal = parseInt(hash[i], 16);
            product *= BigInt(hexVal + 1);
        }
        return product;
    }

    const withKeys = hashes.map(h => ({ h, k: getSortKey(h) }));
    withKeys.sort((a, b) => (a.k < b.k ? -1 : a.k > b.k ? 1 : 0));
    const sortedHashes = withKeys.map(x => x.h);

    const concatenatedString = sortedHashes.join('') + EMAIL;

    const finalHash = crypto.createHash('sha3-256').update(concatenatedString, 'utf8').digest('hex');

    console.log(finalHash);


} catch (err) {
    console.error("ОШИБКА", err.message);
}