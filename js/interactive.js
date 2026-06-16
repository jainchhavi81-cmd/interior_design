document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. INTERACTIVE ROOM COLOR VISUALIZER
  // ==========================================
  const swatchButtons = document.querySelectorAll('.swatch-btn');
  const visualizerOverlay = document.querySelector('.visualizer-overlay');
  const swatchNameDisplay = document.querySelector('.swatch-name');

  if (swatchButtons.length > 0 && visualizerOverlay) {
    swatchButtons.forEach(swatch => {
      swatch.addEventListener('click', () => {
        // Active status
        swatchButtons.forEach(btn => btn.classList.remove('active'));
        swatch.classList.add('active');

        // Extract values
        const hexColor = swatch.getAttribute('data-color');
        const colorName = swatch.getAttribute('data-name');

        // Apply tint
        visualizerOverlay.style.backgroundColor = hexColor;
        
        // Update label text
        if (swatchNameDisplay) {
          swatchNameDisplay.textContent = `Selected Palette: ${colorName} (${hexColor})`;
        }
      });
    });
  }

  // ==========================================
  // 2. PROJECT COST CALCULATOR
  // ==========================================
  const areaSlider = document.getElementById('calc-area');
  const areaDisplay = document.getElementById('calc-area-val');
  const roomTypeSelect = document.getElementById('calc-room-type');
  const styleCards = document.querySelectorAll('.calc-radio-card');
  const materialsSelect = document.getElementById('calc-materials');

  // Outputs
  const outDesignFee = document.getElementById('out-design-fee');
  const outMaterials = document.getElementById('out-materials');
  const outExecution = document.getElementById('out-execution');
  const outTotal = document.getElementById('out-total');
  const outTimeline = document.getElementById('out-timeline');

  if (areaSlider && outTotal) {
    // Area slider label updater
    areaSlider.addEventListener('input', () => {
      if (areaDisplay) areaDisplay.textContent = areaSlider.value;
      calculateBudget();
    });

    if (roomTypeSelect) roomTypeSelect.addEventListener('change', calculateBudget);
    if (materialsSelect) materialsSelect.addEventListener('change', calculateBudget);

    styleCards.forEach(card => {
      card.addEventListener('click', () => {
        styleCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        
        const radio = card.querySelector('input[type="radio"]');
        if (radio) {
          radio.checked = true;
        }
        calculateBudget();
      });
    });

    function calculateBudget() {
      const area = parseFloat(areaSlider.value);
      
      // Multipliers
      let roomTypeMultiplier = 1.0;
      if (roomTypeSelect) {
        roomTypeMultiplier = parseFloat(roomTypeSelect.value) || 1.0;
      }

      let styleMultiplier = 1.0;
      const activeStyleCard = document.querySelector('.calc-radio-card.active input[type="radio"]');
      if (activeStyleCard) {
        styleMultiplier = parseFloat(activeStyleCard.value) || 1.0;
      }

      let materialMultiplier = 1.0;
      if (materialsSelect) {
        materialMultiplier = parseFloat(materialsSelect.value) || 1.0;
      }

      // Base Rates (per sq ft)
      const baseDesignRate = 12; // $12 per sq ft base
      const baseMaterialRate = 45; // $45 per sq ft base
      const baseExecutionRate = 30; // $30 per sq ft base

      // Formulas
      const designFee = area * baseDesignRate * roomTypeMultiplier * styleMultiplier;
      const materialsFee = area * baseMaterialRate * roomTypeMultiplier * styleMultiplier * materialMultiplier;
      const executionFee = area * baseExecutionRate * roomTypeMultiplier * styleMultiplier;
      
      const totalBudget = designFee + materialsFee + executionFee;

      // Timeline Estimation
      let timelineText = '4 - 6 Weeks';
      if (area > 2500 || styleMultiplier > 2.0) {
        timelineText = '12 - 16 Weeks';
      } else if (area > 1200 || styleMultiplier > 1.2) {
        timelineText = '8 - 10 Weeks';
      } else if (area < 400) {
        timelineText = '3 - 4 Weeks';
      }

      // Set output labels
      if (outDesignFee) outDesignFee.textContent = `$${Math.round(designFee).toLocaleString()}`;
      if (outMaterials) outMaterials.textContent = `$${Math.round(materialsFee).toLocaleString()}`;
      if (outExecution) outExecution.textContent = `$${Math.round(executionFee).toLocaleString()}`;
      if (outTotal) outTotal.textContent = `$${Math.round(totalBudget).toLocaleString()}`;
      if (outTimeline) outTimeline.textContent = timelineText;
    }

    // Run initial computation
    calculateBudget();
  }

  // ==========================================
  // 3. AI ROOM INSPIRATION GENERATOR
  // ==========================================
  const aiGenerateBtn = document.getElementById('ai-generate-btn');
  const aiOutputContainer = document.getElementById('ai-output-container');
  const aiRoomSelect = document.getElementById('ai-room-type');
  const aiStyleSelect = document.getElementById('ai-style');
  const aiColorSelect = document.getElementById('ai-color-mood');

  // Sample Moodboard Databases
  const moodboards = {
    'living-room': {
      'minimalist': {
        palette: ['#FAF8F5', '#EAE3D9', '#5F7065', '#1C1917'],
        palettenames: ['Alabaster Warmth', 'Earthy Linen', 'Muted Sage Accent', 'Charcoal Base'],
        tips: ['Focus on low-profile furniture to expand spatial boundaries.', 'Integrate sheer linen drapes to capture natural morning rays.', 'Use a large, textured bouclé area rug to anchor the glass coffee table.'],
        img: 'assets/hero_bg.png'
      },
      'japandi': {
        palette: ['#F4F0EA', '#D6D0C7', '#C5A880', '#262422'],
        palettenames: ['Wabi Sabi Cream', 'Natural Rattan', 'Muted Bronze Oak', 'Soot Black'],
        tips: ['Blend clean Scandinavian lines with organic Japanese accents.', 'Incorporate a low platform lounge sofa in ivory linen.', 'Style with raw ceramic vases, dry bamboo stalks, and sliding paper screen panels.'],
        img: 'assets/hero_bg.png'
      },
      'gen-z': {
        palette: ['#B87C68', '#EAE3D9', '#5F7065', '#C5A880'],
        palettenames: ['Earthy Clay', 'Cozy Oatmeal', 'Soft Sage', 'Brass Accents'],
        tips: ['Layer vintage retro rugs under modern modular chairs.', 'Mount warm brass shelves with climbing houseplants.', 'Set up color-changing smart LED backlights behind floating credenzas.'],
        img: 'assets/hero_bg.png'
      }
    },
    'workspace': {
      'minimalist': {
        palette: ['#FAF8F5', '#FAF8F5', '#5F7065', '#121110'],
        palettenames: ['Pure Cotton', 'Glass Reflection', 'Sage Focus', 'Dark Slate'],
        tips: ['Adopt a cantilever glass desk to minimize visual clutter.', 'Install dynamic lighting that matches circadian cycles.', 'Keep desk accessories strictly concealed in side cabinet columns.'],
        img: 'assets/office_project.png'
      },
      'japandi': {
        palette: ['#FAF8F5', '#C5A880', '#EAE3D9', '#262422'],
        palettenames: ['Birchwood Veneer', 'Straw Mat Rattan', 'Light Alabaster', 'Smoked Oak'],
        tips: ['Choose an ergonomic task chair wrapped in natural beige linen.', 'Utilize floating oak shelves with built-in warm spotlighting.', 'Place a miniature zen desktop garden or dwarf bonsai near the window.'],
        img: 'assets/office_project.png'
      },
      'gen-z': {
        palette: ['#B87C68', '#EAE3D9', '#5F7065', '#262422'],
        palettenames: ['Terracotta Focus', 'Recycled Canvas', 'Digital Sage', 'Matte Black'],
        tips: ['Drape acoustic felt wall panels in geometric patterns.', 'Install vertical pegboards for creative mood boards.', 'Use high-growth foliage like Monstera to create a fresh video call background.'],
        img: 'assets/office_project.png'
      }
    },
    'kitchen': {
      'minimalist': {
        palette: ['#FAF8F5', '#EAE3D9', '#5F7065', '#1C1917'],
        palettenames: ['Alabaster Panel', 'Oatmeal Grout', 'Sage Cabinets', 'Obsidian Stone'],
        tips: ['Use handleless cabinet facades for absolute flat surfaces.', 'Select monolithic quartz slabs for seamless island countertops.', 'Conceal all large utility appliances behind integrated pantry doors.'],
        img: 'assets/kitchen_project.png'
      },
      'japandi': {
        palette: ['#F4F0EA', '#C5A880', '#EAE3D9', '#262422'],
        palettenames: ['Washed Cream', 'Warm Oak Slats', 'Travertine Tile', 'Dark Bronze'],
        tips: ['Expose open timber floating shelves for everyday stoneware.', 'Choose matte black faucets to contrast with raw oak drawers.', 'Arrange a counter bar featuring woven cane tall stools.'],
        img: 'assets/kitchen_project.png'
      },
      'gen-z': {
        palette: ['#B87C68', '#EAE3D9', '#5F7065', '#C5A880'],
        palettenames: ['Terracotta Backsplash', 'Vanilla Terrazzo', 'Sage Island', 'Brass Drawer Pulls'],
        tips: ['Lay a colorful terrazzo tile floor or dynamic backsplash.', 'Install glass cabinet panels displaying aesthetic cups and glasses.', 'Hang hanging bronze pots alongside dangling indoor herb gardens.'],
        img: 'assets/kitchen_project.png'
      }
    }
  };

  if (aiGenerateBtn && aiOutputContainer) {
    aiGenerateBtn.addEventListener('click', () => {
      // Show loading state
      aiOutputContainer.innerHTML = `
        <div style="text-align: center; color: var(--text-secondary);">
          <svg class="spinner" width="40" height="40" viewBox="0 0 50 50" style="animation: rotate 1s linear infinite; margin-bottom: 1rem;">
            <circle cx="25" cy="25" r="20" fill="none" stroke="var(--accent-sage)" stroke-width="5" stroke-dasharray="80, 200" stroke-dashoffset="0" stroke-linecap="round"></circle>
          </svg>
          <p style="font-family: var(--font-subheading); font-weight: 500;">AI Engine synthesizing mood board...</p>
        </div>
      `;

      // Simulate API generation delay
      setTimeout(() => {
        const roomType = aiRoomSelect.value;
        // Map any extra selections to fallback categories
        const roomKey = moodboards[roomType] ? roomType : 'living-room';
        const styleKey = aiStyleSelect.value || 'minimalist';
        const data = moodboards[roomKey][styleKey] || moodboards[roomKey]['minimalist'];

        // Build HTML for the mood board output
        let paletteHTML = '';
        data.palette.forEach((color, idx) => {
          paletteHTML += `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="width: 24px; height: 24px; border-radius: 50%; background-color: ${color}; border: 1px solid var(--border-color); display: inline-block;"></span>
              <div>
                <div style="font-size: 0.75rem; font-weight: 700; color: var(--text-primary);">${data.palettenames[idx]}</div>
                <div style="font-size: 0.65rem; color: var(--text-tertiary);">${color}</div>
              </div>
            </div>
          `;
        });

        let tipsHTML = '';
        data.tips.forEach(tip => {
          tipsHTML += `
            <li style="margin-bottom: 0.75rem; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4;">
              ${tip}
            </li>
          `;
        });

        aiOutputContainer.innerHTML = `
          <div style="width: 100%; display: grid; grid-template-columns: 1.2fr 1fr; gap: 2rem; align-items: stretch; animation: fadeIn 0.5s ease-in-out;">
            <div>
              <div style="position: relative; border-radius: var(--border-radius-md); overflow: hidden; height: 280px; box-shadow: var(--shadow-md); margin-bottom: 1.5rem;">
                <img src="${data.img}" alt="Generated Room Mood" style="width: 100%; height: 100%; object-fit: cover;">
                <div style="position: absolute; bottom: 0; left: 0; width: 100%; padding: 1.5rem; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); color: #FAF8F5;">
                  <h4 style="font-family: var(--font-heading); text-transform: capitalize; color: #FAF8F5;">${styleKey} ${roomType.replace('-', ' ')}</h4>
                  <p style="font-size: 0.8rem; opacity: 0.9;">Curated aesthetic concepts by Bhumi Designs AI</p>
                </div>
              </div>
              
              <h4 style="font-size: 1rem; margin-bottom: 0.75rem;">Design Insights & Rules:</h4>
              <ul style="padding-left: 1.25rem;">
                ${tipsHTML}
              </ul>
            </div>

            <div style="display: flex; flex-direction: column; justify-content: space-between; background-color: var(--bg-secondary); border-radius: var(--border-radius-md); padding: 1.5rem; border: 1px solid var(--border-color);">
              <div>
                <h4 style="font-size: 1rem; margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Color Palette</h4>
                <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 2rem;">
                  ${paletteHTML}
                </div>
              </div>

              <div style="background-color: var(--bg-primary); border-radius: var(--border-radius-sm); padding: 1rem; border: 1px solid var(--border-light); text-align: center;">
                <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.75rem;">Love this aesthetic? Let's implement it in your home.</p>
                <button class="btn btn-accent-sage btn-sm btn-pill" onclick="document.getElementById('consultation-modal').classList.add('open')">Claim Moodboard & Book</button>
              </div>
            </div>
          </div>
        `;
      }, 1500);
    });
  }
});

// CSS Animations helper for spinners and fade-ins
const styleNode = document.createElement('style');
styleNode.innerHTML = `
  @keyframes rotate { 100% { transform: rotate(360deg); } }
  .spinner { transform-origin: center center; }
`;
document.head.appendChild(styleNode);
