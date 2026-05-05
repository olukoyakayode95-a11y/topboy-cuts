import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&q=80', name: 'classic-fade.jpg' },
    { id: 2, url: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=600&q=80', name: 'beard-trim.jpg' },
    { id: 3, url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80', name: 'taper-fade.jpg' },
    { id: 4, url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80', name: 'low-fade.jpg' },
    { id: 5, url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80', name: 'pompadour.jpg' },
    { id: 6, url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=600&q=80', name: 'undercut.jpg' },
    { id: 7, url: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=600&q=80', name: 'quiff-style.jpg' },
    { id: 8, url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&q=80', name: 'buzz-cut.jpg' },
    { id: 9, url: 'https://images.unsplash.com/photo-1598520106830-8c45c2035460?w=600&q=80', name: 'textured-crop.jpg' },
    { id: 10, url: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80', name: 'side-part.jpg' },
    { id: 11, url: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=600&q=80', name: 'slick-back.jpg' },
    { id: 12, url: 'https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=600&q=80', name: 'french-crop.jpg' },
    { id: 13, url: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=600&q=80', name: 'crew-cut.jpg' },
    { id: 14, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', name: 'high-fade.jpg' },
    { id: 15, url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80', name: 'mohawk-fade.jpg' },
    { id: 16, url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80', name: 'comb-over.jpg' },
    { id: 17, url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80', name: 'ivy-league.jpg' },
    { id: 18, url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80', name: 'faux-hawk.jpg' },
    { id: 19, url: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=600&q=80', name: 'spiky-hair.jpg' },
    { id: 20, url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&q=80', name: 'messy-style.jpg' },
    { id: 21, url: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=600&q=80', name: 'skin-fade.jpg' },
    { id: 22, url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&q=80', name: 'bald-fade.jpg' },
    { id: 23, url: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=80', name: 'caesar-cut.jpg' },
    { id: 24, url: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=600&q=80', name: 'gentleman-style.jpg' }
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

    console.log('Starting image downloads...\n');

    for (const image of images) {
        const filepath = path.join(galleryDir, image.name);
        try {
            await downloadImage(image.url, filepath);
        } catch (error) {
            console.error(`✗ Error downloading ${image.name}:`, error.message);
        }
    }

    console.log('\n✓ All images downloaded successfully!');
    console.log('Images saved to: public/images/gallery/');
};

downloadAllImages();
