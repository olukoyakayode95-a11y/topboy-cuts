# How to Add Your Own Gallery Images

Since the images from topzycuthairstudio.com are copyrighted, you'll need to add your own images manually.

## Option 1: Download Images from Topzy Cut (If You Have Permission)

If you have permission to use those images, follow these steps:

1. Visit https://www.topzycuthairstudio.com/gallery
2. Right-click on each image and select "Save image as..."
3. Save all images to: `vite-project/public/images/gallery/`
4. Name them: `image-1.jpg`, `image-2.jpg`, etc.

## Option 2: Use Your Own Images

1. Take photos of your own haircuts/barbershop work
2. Save them to: `vite-project/public/images/gallery/`
3. Name them: `image-1.jpg`, `image-2.jpg`, etc.

## Option 3: Use Stock Photos (Current Setup)

The gallery currently uses free stock photos from Unsplash which are already downloaded and working.

## Update the Gallery Component

After adding your images, update `src/components/Gallery.vue`:

```javascript
const galleryItems = [
  { id: 1, category: 'Style Name', image: '/images/gallery/image-1.jpg' },
  { id: 2, category: 'Style Name', image: '/images/gallery/image-2.jpg' },
  // ... add more images
]
```

## Important Legal Note

⚠️ **Copyright Warning**: Do not use images from other websites without permission. This could result in:
- Legal action
- Copyright infringement claims
- Fines and penalties

Always use:
- Your own photos
- Licensed stock photos
- Images you have explicit permission to use
