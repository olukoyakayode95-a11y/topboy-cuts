import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const url = 'https://images.pexels.com/photos/8683531/pexels-photo-8683531.jpeg';
const filepath = path.join(__dirname, 'public', 'images', 'team', 'marcus-johnson.jpg');

https.get(url, (response) => {
    const fileStream = fs.createWriteStream(filepath);
    response.pipe(fileStream);
    fileStream.on('finish', () => {
        fileStream.close();
        console.log('✓ Marcus image downloaded successfully!');
    });
}).on('error', (err) => {
    console.error('Error:', err.message);
});
