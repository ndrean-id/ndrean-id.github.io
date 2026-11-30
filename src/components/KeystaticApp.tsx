import { useEffect } from 'react';
import { Keystatic } from '@keystatic/core/ui';
import config from '../../keystatic.config';

function showWebPNotification(
  originalName: string,
  origBytes: number,
  newName: string,
  newBytes: number
) {
  try {
    const origKB = (origBytes / 1024).toFixed(0);
    const newKB = (newBytes / 1024).toFixed(0);
    const savedPct = Math.max(0, Math.round(((origBytes - newBytes) / origBytes) * 100));

    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999999;
      background: #090d16;
      color: #f8fafc;
      border: 1px solid #10b981;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.6), 0 0 16px rgba(16, 185, 129, 0.35);
      border-radius: 12px;
      padding: 14px 18px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 13px;
      line-height: 1.4;
      display: flex;
      align-items: center;
      gap: 12px;
      pointer-events: none;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      transform: translateY(20px);
      opacity: 0;
    `;
    toast.innerHTML = `
      <div style="background: rgba(16, 185, 129, 0.2); color: #34d399; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: bold; flex-shrink: 0;">✓</div>
      <div>
        <div style="font-weight: 600; color: #34d399; margin-bottom: 2px;">Auto-Convert WebP Berhasil!</div>
        <div style="color: #cbd5e1; font-size: 12px;">
          ${originalName} (${origKB} KB) ➔ <strong>${newName}</strong> (${newKB} KB)
          <span style="color: #10b981; font-weight: bold; margin-left: 4px;">(Hemat ${savedPct}%)</span>
        </div>
      </div>
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  } catch (e) {
    // Ignore notification errors
  }
}

function convertImageFileToWebP(
  file: File,
  maxDimension: number = 1920,
  quality: number = 0.85
): Promise<File> {
  // Never convert SVGs (they are vector icons)
  if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
    return Promise.resolve(file);
  }

  // If already WebP and lightweight (< 500 KB), no need to re-encode
  if (
    (file.type === 'image/webp' || file.name.toLowerCase().endsWith('.webp')) &&
    file.size < 500 * 1024
  ) {
    return Promise.resolve(file);
  }

  return new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return resolve(file);
    }

    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;

      // Scale down if exceeds maxDimension while preserving aspect ratio
      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve(file);
            return;
          }

          const originalName = file.name;
          const dotIdx = originalName.lastIndexOf('.');
          const baseName = dotIdx !== -1 ? originalName.slice(0, dotIdx) : originalName;
          const cleanBaseName = baseName
            .toLowerCase()
            .replace(/[^a-z0-9_-]/g, '-')
            .replace(/-+/g, '-');
          const newName = `${cleanBaseName || 'image'}.webp`;

          const webpFile = new File([blob], newName, {
            type: 'image/webp',
            lastModified: Date.now(),
          });

          console.info(
            `[Keystatic WebP Auto-Converter] "${file.name}" (${(file.size / 1024).toFixed(1)} KB) ➔ "${newName}" (${(webpFile.size / 1024).toFixed(1)} KB)`
          );

          showWebPNotification(file.name, file.size, newName, webpFile.size);

          resolve(webpFile);
        },
        'image/webp',
        quality
      );
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      console.warn('[Keystatic WebP Auto-Converter] Image load failed, using original file:', err);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

function installWebPInterceptor() {
  if (typeof window === 'undefined' || (window as any).__keystatic_webp_interceptor_installed) {
    return;
  }
  (window as any).__keystatic_webp_interceptor_installed = true;

  const originalClick = HTMLInputElement.prototype.click;

  HTMLInputElement.prototype.click = function (this: HTMLInputElement, ...args: any[]) {
    if (this.type === 'file' && (!this.accept || this.accept.includes('image'))) {
      const currentOnChange = this.onchange;
      if (currentOnChange && !(currentOnChange as any).__is_webp_wrapped) {
        const wrapped = async function (this: HTMLInputElement, event: Event) {
          if (this.files && this.files.length > 0) {
            try {
              const dt = new DataTransfer();
              let hasConversion = false;
              for (let i = 0; i < this.files.length; i++) {
                const file = this.files[i];
                if (file && file.type.startsWith('image/') && file.type !== 'image/svg+xml') {
                  const webpFile = await convertImageFileToWebP(file);
                  dt.items.add(webpFile);
                  hasConversion = true;
                } else {
                  dt.items.add(file);
                }
              }
              if (hasConversion) {
                this.files = dt.files;
              }
            } catch (err) {
              console.warn('[Keystatic WebP Auto-Converter] Error converting files on change:', err);
            }
          }
          return currentOnChange.call(this, event);
        };
        (wrapped as any).__is_webp_wrapped = true;
        this.onchange = wrapped;
      }
    }
    return originalClick.apply(this, args);
  };

  const desc =
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'onchange') ||
    Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'onchange');

  if (desc && desc.set && desc.configurable) {
    const originalSet = desc.set;
    const originalGet = desc.get;

    Object.defineProperty(HTMLInputElement.prototype, 'onchange', {
      get() {
        return originalGet ? originalGet.call(this) : undefined;
      },
      set(handler) {
        if (!handler || typeof handler !== 'function' || (handler as any).__is_webp_wrapped) {
          return originalSet.call(this, handler);
        }

        const wrapped = async function (this: HTMLInputElement, event: Event) {
          if (this.type === 'file' && (!this.accept || this.accept.includes('image')) && this.files?.length) {
            try {
              const dt = new DataTransfer();
              let hasConversion = false;
              for (let i = 0; i < this.files.length; i++) {
                const file = this.files[i];
                if (file && file.type.startsWith('image/') && file.type !== 'image/svg+xml') {
                  const webpFile = await convertImageFileToWebP(file);
                  dt.items.add(webpFile);
                  hasConversion = true;
                } else {
                  dt.items.add(file);
                }
              }
              if (hasConversion) {
                this.files = dt.files;
              }
            } catch (err) {
              console.warn('[Keystatic WebP Auto-Converter] Error converting files in setter:', err);
            }
          }
          return handler.call(this, event);
        };

        (wrapped as any).__is_webp_wrapped = true;
        return originalSet.call(this, wrapped);
      },
      configurable: true,
      enumerable: true,
    });
  }
}

if (typeof window !== 'undefined') {
  installWebPInterceptor();

  if (
    window.location.pathname.startsWith('/keystatic/') &&
    window.location.pathname.length > '/keystatic/'.length &&
    window.location.pathname.endsWith('/')
  ) {
    const cleanPath = window.location.pathname.replace(/\/+$/, '');
    const cleanUrl = window.location.origin + cleanPath + window.location.search + window.location.hash;
    window.history.replaceState(null, '', cleanUrl);
  }
}

export default function KeystaticApp() {
  useEffect(() => {
    installWebPInterceptor();
  }, []);

  return <Keystatic config={config} />;
}
