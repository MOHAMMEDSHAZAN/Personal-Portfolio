# Adding Images to Your Portfolio

Your portfolio is now enhanced with image support! Here's how to add your photos:

## Image Folder Structure

All images should be placed in the `images/` folder:

```
Personal Portfolio/
├── images/
│   ├── avatar.jpg (or .png)
│   ├── about.jpg (or .png)
│   ├── project1.jpg (or .png)
│   ├── project2.jpg (or .png)
│   ├── project3.jpg (or .png)
│   ├── gallery1.jpg (or .png)
│   ├── gallery2.jpg (or .png)
│   ├── gallery3.jpg (or .png)
│   ├── gallery4.jpg (or .png)
│   ├── gallery5.jpg (or .png)
│   └── gallery6.jpg (or .png)
```

## Image Requirements

### Avatar Image (For Hero Section)
- **File**: `images/avatar.jpg` or `images/avatar.png`
- **Purpose**: Your profile picture in the hero section
- **Recommended Size**: 400x400px (square)
- **Format**: JPG, PNG, or WebP

### About Section Image
- **File**: `images/about.jpg` or `images/about.png`
- **Purpose**: Image next to your about text
- **Recommended Size**: 350x350px (square)
- **Format**: JPG, PNG, or WebP

### Project Images (3 Required)
- **Files**: `images/project1.jpg`, `images/project2.jpg`, `images/project3.jpg`
- **Purpose**: Showcase your project work
- **Recommended Size**: 500x300px (landscape)
- **Format**: JPG, PNG, or WebP

### Gallery Images (6 Recommended)
- **Files**: `images/gallery1.jpg` through `images/gallery6.jpg`
- **Purpose**: Show your creative work and projects
- **Recommended Size**: 500x500px (square)
- **Format**: JPG, PNG, or WebP

## How to Add Images

1. **Prepare your images**: Resize them to the recommended dimensions for best performance
2. **Place files in the `images/` folder**: Copy your images into the folder
3. **Match the filenames**: Use the exact filenames listed above
4. **No code changes needed**: The portfolio will automatically display your images

## Fallback Behavior

If an image file is missing:
- The portfolio will automatically show a colored placeholder with an icon
- Your content remains visible and functional
- No errors will appear in the console

## Image Optimization Tips

For best performance:
- Use JPEG for photography (smaller file size)
- Use PNG for graphics with transparency
- Optimize images to be under 200KB each
- Consider using WebP format for modern browsers

## Editing Image References

If you want to use different filenames:
1. Open `index.html`
2. Find the `src="images/..."` attributes
3. Update the filename to match your image
4. Save and refresh the browser

## Example File Paths

```html
<!-- Avatar -->
<img src="images/avatar.jpg" alt="Mohamed" class="avatar-img">

<!-- About Section -->
<img src="images/about.jpg" alt="About" class="about-img">

<!-- Projects -->
<img src="images/project1.jpg" alt="E-Commerce Platform" class="project-img">

<!-- Gallery -->
<img src="images/gallery1.jpg" alt="Gallery 1">
```

## Testing Your Portfolio

1. Save your images in the `images/` folder
2. Refresh your browser at `http://localhost:8000`
3. All images should appear automatically
4. If an image doesn't show, check:
   - Filename matches exactly (case-sensitive)
   - File is in the `images/` folder
   - File format is JPG, PNG, or WebP

Enjoy showcasing your work! 🎨
