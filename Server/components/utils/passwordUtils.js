const crypto = require('crypto');
const { promisify } = require('util');

const scrypt = promisify(crypto.scrypt);
const KEY_LENGTH = 64;

async function hashPassword(password) {
    const salt = crypto.randomBytes(16);
    const derivedKey = await scrypt(password, salt, KEY_LENGTH);
    return `scrypt$${salt.toString('hex')}$${derivedKey.toString('hex')}`;
}

function isHashedPassword(value) {
    return typeof value === 'string' && value.startsWith('scrypt$');
}

async function verifyPassword(password, storedPassword) {
    if (typeof storedPassword !== 'string') return false;

    if (!isHashedPassword(storedPassword)) {
        const submitted = Buffer.from(password);
        const stored = Buffer.from(storedPassword);
        return submitted.length === stored.length
            && crypto.timingSafeEqual(submitted, stored);
    }

    const [scheme, saltHex, keyHex, ...extra] = storedPassword.split('$');
    if (scheme !== 'scrypt' || !saltHex || !keyHex || extra.length > 0) {
        return false;
    }

    const salt = Buffer.from(saltHex, 'hex');
    const expectedKey = Buffer.from(keyHex, 'hex');
    if (salt.length !== 16 || expectedKey.length !== KEY_LENGTH) {
        return false;
    }

    const actualKey = await scrypt(password, salt, KEY_LENGTH);
    return crypto.timingSafeEqual(actualKey, expectedKey);
}

module.exports = { hashPassword, isHashedPassword, verifyPassword };
