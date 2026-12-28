import { useRef, useState } from 'react';
import { Upload, Trash2, Star } from 'lucide-react';
import { processImageFile, formatBytes, totalImageBytes } from '../../utils/imageProcessing.js';
import './ImageUploader.css';

const LIMIT_WARN_BYTES = 3 * 1024 * 1024; // warn past ~3 MB total

export default function ImageUploader({ images, onChange, disabled }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleFiles = async fileList => {
    if (!fileList || fileList.length === 0) return;
    setBusy(true);
    setErrors([]);
    const nextImages = [...(images || [])];
    const newErrors = [];
    for (const file of Array.from(fileList)) {
      try {
        const processed = await processImageFile(file);
        const id = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        nextImages.push({
          id,
          image_url: processed.dataUrl,
          display_order: nextImages.length,
          sizeBytes: processed.sizeBytes,
          originalName: processed.originalName,
          width: processed.width,
          height: processed.height
        });
      } catch (err) {
        newErrors.push(err.message || `Could not process "${file.name}".`);
      }
    }
    if (nextImages.length !== (images || []).length) {
      onChange(nextImages.map((img, i) => ({ ...img, display_order: i })));
    }
    if (newErrors.length) setErrors(newErrors);
    setBusy(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const onInputChange = e => {
    handleFiles(e.target.files);
  };

  const onDrop = e => {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    handleFiles(e.dataTransfer.files);
  };

  const onDragOver = e => {
    e.preventDefault();
    if (!disabled) setDragging(true);
  };

  const onDragLeave = () => setDragging(false);

  const removeAt = idx => {
    const next = images.filter((_, i) => i !== idx);
    onChange(next.map((img, i) => ({ ...img, display_order: i })));
  };

  const makeCover = idx => {
    if (idx === 0) return;
    const next = [...images];
    const [picked] = next.splice(idx, 1);
    next.unshift(picked);
    onChange(next.map((img, i) => ({ ...img, display_order: i })));
  };

  const total = totalImageBytes(images || []);
  const overLimit = total > LIMIT_WARN_BYTES;

  return (
    <div className="iu">
      <div
        className={`iu__drop${dragging ? ' iu__drop--active' : ''}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={onInputChange}
          disabled={disabled || busy}
          aria-label="Upload images"
        />
        <div className="iu__drop-inner">
          <Upload size={22} />
          <div className="iu__drop-title">
            {busy ? 'Processing images…' : 'Drop images here or click to browse'}
          </div>
          <div className="iu__drop-sub">
            Multiple files allowed · auto-resized to 1400px max · JPEG
          </div>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="iu__errors">
          <strong>Some files could not be added</strong>
          <ul>
            {errors.map((msg, i) => <li key={i}>{msg}</li>)}
          </ul>
        </div>
      )}

      {images && images.length > 0 && (
        <>
          <div className={`iu__size${overLimit ? ' iu__size--warn' : ''}`}>
            <span>{images.length} {images.length === 1 ? 'image' : 'images'}</span>
            <span>
              {formatBytes(total)}
              {overLimit ? ' · close to localStorage limit' : ''}
            </span>
          </div>
          <div className="iu__grid">
            {images.map((img, i) => (
              <div
                key={img.id || i}
                className={`iu__item${i === 0 ? ' iu__item--cover' : ''}`}
              >
                <img src={img.image_url} alt={`Image ${i + 1}`} />
                {i === 0 && <span className="iu__cover-badge">Cover</span>}
                <div className="iu__item-actions">
                  {i > 0 && (
                    <button
                      type="button"
                      className="iu__icon-btn"
                      onClick={() => makeCover(i)}
                      title="Set as cover"
                      aria-label="Set as cover"
                    >
                      <Star size={14} />
                    </button>
                  )}
                  <button
                    type="button"
                    className="iu__icon-btn iu__icon-btn--danger"
                    onClick={() => removeAt(i)}
                    title="Remove"
                    aria-label="Remove image"
                    disabled={disabled}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                {img.sizeBytes ? (
                  <div className="iu__item-meta">{formatBytes(img.sizeBytes)}</div>
                ) : null}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}