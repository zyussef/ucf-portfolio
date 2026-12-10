
    // The grayscale wave background is drawn with the built-in Canvas API.
    // No libraries or paid assets are needed.
    (() => {
      const canvas = document.getElementById('wave-bg');
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;
      let width = 0, height = 0;
      const resize = () => {
        // Draw at reduced resolution for subtle blocky/8-bit edges.
        width = Math.max(200, Math.ceil(window.innerWidth / 3));
        height = Math.max(130, Math.ceil(window.innerHeight / 3));
        canvas.width = width;
        canvas.height = height;
        draw(0);
      };
      function draw(t) {
        const time = 0;
        ctx.fillStyle = '#f6f6f4';
        ctx.fillRect(0, 0, width, height);
        // A soft white-to-grey vertical wash keeps text legible above the waves.
        const wash = ctx.createLinearGradient(0, height * .2, 0, height);
        wash.addColorStop(0, 'rgba(255,255,255,0)');
        wash.addColorStop(1, 'rgba(170,170,170,.14)');
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, width, height);
        const layers = 15;
        for (let layer = 0; layer < layers; layer++) {
          const ratio = layer / (layers - 1);
          const baseline = height * (0.42 + ratio * .76);
          const amplitude = (9 + ratio * 16) * Math.min(1.35, height / 215);
          const shift = time * (0.38 + ratio * .16);
          const gray = Math.round(234 - ratio * 79);
          ctx.fillStyle = `rgb(${gray},${gray},${gray})`;
          ctx.beginPath();
          ctx.moveTo(0, height);
          for (let x = 0; x <= width + 3; x += 3) {
            const nx = x / Math.max(1,width);
            const y = baseline
              + Math.sin(nx * Math.PI * (2.1 + ratio * 1.6) + shift + layer * .52) * amplitude
              + Math.sin(nx * Math.PI * 5.5 - shift * 1.3 + layer * .83) * amplitude * .26;
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width, height);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,.48)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        // Light pixel dithering in the bottom third.
        ctx.fillStyle = 'rgba(255,255,255,.1)';
        for (let y = Math.floor(height * .68); y < height; y += 5) {
          for (let x = (y % 2) * 2; x < width; x += 7) {
            if ((x + y * 3) % 5 < 2) ctx.fillRect(x, y, 1, 1);
          }
        }
      }
      window.addEventListener('resize', resize, { passive: true });
      resize();
    })();
