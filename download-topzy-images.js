import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// WARNING: These images belong to Topzy Cut Hair Studio
// Make sure you have permission to use them before downloading
const images = [
    { id: 1, url: 'https://www.topzycuthairstudio.com/images/gallery/04708d6810c57e8949e388487f94e05eb2550087.png', name: 'topzy-1.png' },
    { id: 2, url: 'https://www.topzycuthairstudio.com/images/gallery/f8f0ddc0e88ea1fbca3277da3fb444175b1cb691.png', name: 'topzy-2.png' },
    { id: 3, url: 'https://www.topzycuthairstudio.com/images/gallery/35855ac8c5c16191cfe6e096c06c8c7166fb28a4.png', name: 'topzy-3.png' },
    { id: 4, url: 'https://www.topzycuthairstudio.com/images/gallery/73998e42ecbeebdeeb8b8a3d76e6d4e98cdafcdd.png', name: 'topzy-4.png' },
    { id: 5, url: 'https://www.topzycuthairstudio.com/images/gallery/e7be651eb386f1edf9849b7b14bb3ba2cd6e8209.png', name: 'topzy-5.png' },
    { id: 6, url: 'https://www.topzycuthairstudio.com/images/gallery/df6aeaa029288853fcf3ce196b1da421f26a4102.png', name: 'topzy-6.png' },
    { id: 7, url: 'https://www.topzycuthairstudio.com/images/gallery/82586bd41c86f073781dadeefd38dee1d09c15de.png', name: 'topzy-7.png' },
    { id: 8, url: 'https://www.topzycuthairstudio.com/images/gallery/0b06774c547955c8c8641546e4e8c7721bdad7a6.png', name: 'topzy-8.png' },
    { id: 9, url: 'https://www.topzycuthairstudio.com/images/gallery/6d123ee7199e11761207b163a48839bff19547a8.png', name: 'topzy-9.png' },
    { id: 10, url: 'https://www.topzycuthairstudio.com/images/gallery/42180fae1f59a51b9df311a80c07713522f17d44.png', name: 'topzy-10.png' },
    { id: 11, url: 'https://www.topzycuthairstudio.com/images/gallery/ff77f923eac8198d12c0c07beeda89369b9a3bd6.png', name: 'topzy-11.png' },
    { id: 12, url: 'https://www.topzycuthairstudio.com/images/gallery/de84bcfbfb9c5290dffc586170c08705f8db2848.png', name: 'topzy-12.png' }
];

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        https.get(url, (response) => {
            if (response.statusCode === 200) {
                const fileStream = fs.createWriteStream(filepath);
                response.pipe(fileStream);
                fileStream.on('finish', () => {
                    fileStream.close();
                    console.log(`✓ Downloaded: ${path.basename(filepath)}`);
                    resolve();
                });
            } else {
                reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
            }
        }).on('error', (err) => {
            reject(err);
        });
    });
};

const downloadAllImages = async () => {
    const galleryDir = path.join(__dirname, 'public', 'images', 'gallery');

    if (!fs.existsSync(galleryDir)) {
        fs.mkdirSync(galleryDir, { recursive: true });
    }

    console.log('⚠️  WARNING: Make sure you have permission to use these images!');
    console.log('Starting image downloads...\n');

    for (const image of images) {
        const filepath = path.join(galleryDir, image.name);
        try {
            await downloadImage(image.url, filepath);
        } catch (error) {
            console.error(`✗ Error downloading ${image.name}:`, error.message);
        }
    }

    console.log('\n✓ Download complete!');
    console.log('Images saved to: public/images/gallery/');
};

downloadAllImages();
