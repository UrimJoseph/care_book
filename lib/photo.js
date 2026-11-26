// Crops an uploaded image to a 256px square and returns it as a data URL
export function resizePhoto(f) {
  return new Promise((resolve, reject) => {
    if (!/^image\//.test(f.type)) return reject(new Error('Please choose an image file.'));
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const m = Math.min(im.width, im.height);
        const c = document.createElement('canvas');
        c.width = c.height = 256;
        c.getContext('2d').drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 256, 256);
        resolve(c.toDataURL('image/jpeg', 0.85));
      };
      im.onerror = () => reject(new Error('Could not read that image.'));
      im.src = r.result;
    };
    r.readAsDataURL(f);
  });
}
