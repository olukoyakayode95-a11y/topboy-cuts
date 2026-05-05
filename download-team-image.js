import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const url = 'https://images.pexels.com/photos/6616678/pexels-photo-6616678.jpeg';
const filepath = path.join(__dirname, 'public', 'images', 'team', 'james-wilson.jpg');

https.get(url, (response) => {
    const fileStream = fs.createWriteStream(filepath);
    response.pipe(fileStream);
    fileStream.on('finish', () => {
        fileStream.close();
        console.log('✓ James image downloaded successfully!');
    });
}).on('error', (err) => {
    console.error('Error:', err.message);
});
