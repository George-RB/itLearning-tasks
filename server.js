const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

function getGCD(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function getLCM(a, b) {
    return (a * b) / getGCD(a, b);
}

function isNaturalNumber(str) {
    return /^[1-9]\d*$/.test(str);
}

const EMAIL_PATH = 'g_kartavenko_inbox_ru';

app.get(`/${EMAIL_PATH}`, (req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    const xStr = req.query.x;
    const yStr = req.query.y;

    if (!isNaturalNumber(xStr) || !isNaturalNumber(yStr)) {
        return res.send('NaN');
    }

    try {
        const x = BigInt(xStr);
        const y = BigInt(yStr);
        const result = getLCM(x, y);
        return res.send(result.toString());
    } catch (error) {
        return res.send('NaN');
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});