const DEFAULTS = {
  maxWidth: 1400,
  maxHeight: 1400,
  quality: 0.82,
  mimeType: 'image/jpeg'
};

export const processImageFile = (file, options = {}) => {
  const opts = { ...DEFAULTS, ...options };
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file provided.'));
    if (!file.type || !file.type.startsWith('image/')) {
      return reject(new Error(`"${file.name || 'file'}" is not an image.`));
    }
    if (file.size > 25 * 1024 * 1024) {
      return reject(new Error(`"${file.name}" is larger than 25 MB.`));
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Could not read "${file.name}".`));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error(`Could not decode "${file.name}".`));
      img.onload = () => {
        try {
          const { width, height } = img;
          let newW = width, newH = height;
          if (width > opts.maxWidth) {
            newW = opts.maxWidth;
            newH = Math.round((height / width) * opts.maxWidth);
          }
          if (newH > opts.maxHeight) {
            newH = opts.maxHeight;
            newW = Math.round((newW / newH) * opts.maxHeight);
          }
          const canvas = document.createElement('canvas');
          canvas.width = newW;
          canvas.height = newH;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Canvas not supported.');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, newW, newH);
          ctx.drawImage(img, 0, 0, newW, newH);
          const dataUrl = canvas.toDataURL(opts.mimeType, opts.quality);
          const base64Part = dataUrl.split(',')[1] || '';
          const approxBytes = Math.round((base64Part.length * 3) / 4);
          resolve({
            dataUrl,
            width: newW,
            height: newH,
            sizeBytes: approxBytes,
            originalSizeBytes: file.size,
            originalName: file.name || 'image'
          });
        } catch (err) {
          reject(new Error(`Could not process "${file.name}".`));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
};

export const formatBytes = bytes => {
  if (!bytes || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const totalImageBytes = images => {
  if (!Array.isArray(images)) return 0;
  return images.reduce((sum, img) => {
    const url = img?.image_url || '';
    if (!url.startsWith('data:')) return sum;
    const idx = url.indexOf(',');
    if (idx < 0) return sum;
    return sum + Math.round(((url.length - idx - 1) * 3) / 4);
  }, 0);
};