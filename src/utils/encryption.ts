import CryptoJs from 'crypto-js'
import config from '../../config'

// Ensure there is a fallback or a loud error if the key is missing
const SECRET_KEY = config.encryptionKey || 'fallback-low-security-key';

export const encryptData = (data: any): string => {
    if (!data) return '';
    return CryptoJs.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
}

export const decryptData = (cipherText: string): any => {
    // If cipherText is empty or not a string, crypto-js will throw the 'words' error
    if (!cipherText || typeof cipherText !== 'string') return null;

    try {
        const bytes = CryptoJs.AES.decrypt(cipherText, SECRET_KEY);
        const decryptedText = bytes.toString(CryptoJs.enc.Utf8);
        
        // If decryption fails (wrong key), decryptedText will be empty
        if (!decryptedText) return null;
        
        return JSON.parse(decryptedText);
    } catch (error) {
        console.error('Decryption error:', error);
        return null;
    }
}

// import CryptoJs from 'crypto-js'
// import config from '../../config'

// const SECRET_KEY = config.encryptionKey

// export const encryptData = (data: any): string => {
//     return CryptoJs.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
// }

// export const decryptData = (cipherText: string): any => {
//     try{
//         const bytes = CryptoJs.AES.decrypt(cipherText, SECRET_KEY);
//         const decryptedText = bytes.toString(CryptoJs.enc.Utf8);
//         return decryptedText ? JSON.parse(decryptedText) : null;
//     }catch(error){
//         console.error('Decryption error:', error);
//         return null;
//     }
// }