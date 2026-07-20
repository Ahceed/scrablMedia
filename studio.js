// sidebar controls
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleIcon = document.getElementById('toggle-icon');
    sidebar.classList.toggle('collapsed');
    
    // Update icon direction
    icon.setAttribute('data-lucide', sidebar.classList.contains('collapsed') ? 'chevron-right' : 'chevron-left');
    lucide.createIcons();
}
 
        // Pull Brand Voice from Onboarding Data
function syncBrandVoice() {
    const userData = JSON.parse(localStorage.getItem('scrabl_user') || '{}');
    const previewEl = document.getElementById('voice-preview');
    
    if (userData.niche && userData.personality) {
        previewEl.innerText = `${userData.personality} in ${userData.niche}`;
    } else {
        previewEl.innerText = "General Mode (No DNA found)";
    }
}

function loadUserProfile() {
    const userData = JSON.parse(localStorage.getItem('scrabl_user') || '{}');
    const nameEl = document.getElementById('user-display-name');
    const handleEl = document.getElementById('user-display-handle');
    const avatarEl = document.getElementById('avatar-circle');
    const name = userData.name || 'Guest Creator';
    const email = userData.email || 'guest@scrabl.ai';
    const initials = name.split(' ').filter(Boolean).map(word => word[0]).join('').substring(0, 2).toUpperCase() || 'SC';

    if (nameEl) nameEl.innerText = name;
    if (handleEl) {
        const userHandle = userData.name
            ? `@${userData.name.split(' ')[0].toLowerCase()}_s`
            : `@${email.split('@')[0].toLowerCase()}_s`;
        handleEl.innerText = userHandle;
    }
    if (avatarEl) avatarEl.innerText = initials;
}


// This handles the "I want to generate" chips and "Vibe" cards in the sidebar
document.querySelectorAll('.chip, .vibe-card').forEach(button => {
    button.addEventListener('click', function() {
        // If it's a vibe card, ensure only one is active at a time
        if (this.classList.contains('vibe-card')) {
            this.parentElement.querySelectorAll('.vibe-card').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            console.log("Vibe shifted to:", this.getAttribute('data-vibe'));
        } 
        // If it's a generator chip, allow multiple selections (Toggle)
        else if (this.classList.contains('chip')) {
            this.classList.toggle('active');
        }
    });
});


// MATRIX SELECTION LOGIC
let constructData = { title: "", hook: "", description: "", caption: "", hashtags: "" };

document.querySelectorAll('.m-chip').forEach(chip => {
    chip.addEventListener('click', function() {
        const row = this.closest('.matrix-row');
        if (!row) return; 
        
        const type = row.getAttribute('data-type');
        row.querySelectorAll('.m-chip').forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        
        constructData[type] = this.innerText;
        rebuildFinalConstruct();
    });
});

function rebuildFinalConstruct() {
    const preview = document.getElementById('construct-preview');
    const html = `
        ${constructData.title ? `<div class="c-title">${constructData.title}</div>` : ''}
        ${constructData.hook ? `<div class="c-hook">${constructData.hook}</div>` : ''}
        ${constructData.description ? `<div class="c-desc">${constructData.description}</div>` : ''}
        ${constructData.caption ? `<div class="c-caption">${constructData.caption}</div>` : ''}
        ${constructData.hashtags ? `<div class="c-tags">${constructData.hashtags}</div>` : ''}
    `;
    preview.innerHTML = html || '<p style="color:#444;">Awaiting assembly...</p>';
}

// 2. Simple PDF Download (Native Browser Print)
document.getElementById('download-pdf').addEventListener('click', function() {
    const content = document.getElementById('final-output-display').innerHTML;
    const win = window.open('', '', 'height=700,width=700');
    win.document.write('<html><head><title>Scrabl Output</title>');
    win.document.write('<style>body { font-family: sans-serif; padding: 40px; line-height: 1.6; }</style>');
    win.document.write('</head><body>');
    win.document.write(content);
    win.document.write('</body></html>');
    win.document.close();
    win.print();
});

// Function to show the Scrabl-styled popup
function showScrablNotification(title, message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `scrabl-toast ${type}`;
    
    const iconName = type === 'success' ? 'check-circle' : 'alert-circle';
    
    toast.innerHTML = `
        <i data-lucide="${iconName}" class="toast-icon"></i>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    lucide.createIcons(); 

    setTimeout(() => toast.classList.add('show'), 100);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 600);
    }, 4000);
}

// Updated Copy Listener[cite: 8]
document.getElementById('copy-text').addEventListener('click', function() {
    const text = document.getElementById('final-output-display').innerText;
    
    // Check if there is actual generated text, not just the placeholder[cite: 8]
    if (text && !text.includes("Your generated signal")) {
        navigator.clipboard.writeText(text).then(() => {
            // Trigger the Auth-style popup
            showScrablNotification('Copied to Clipboard', 'Your content is ready to be shared.', 'success');
        });
    } else {
        showScrablNotification('Nothing to Copy', 'Generate some content first!', 'error');
    }
});

// UI ELEMENTS
        const dropZone = document.getElementById('drop-zone');
        const fileInput = document.getElementById('file-input');
        const imgPreview = document.getElementById('image-preview');
        const uploadPrompt = document.getElementById('upload-prompt');
        const ocrOutput = document.getElementById('ocr-output');
        const btnScrabl = document.getElementById('btn-scrabl');
        const engineLoader = document.getElementById('engine-loader');
        const statusText = document.getElementById('status-text');
        const resultStage = document.getElementById('result-stage');
        const emptyState = document.getElementById('empty-state');

        // OCR LOGIC (Tesseract.js)
        async function performOCR(file) {
            ocrOutput.innerText = "Extracting intelligence...";
            const result = await Tesseract.recognize(file, 'eng');
            ocrOutput.innerText = result.data.text.replace(/\n\s*\n/g, '\n').trim();
        }

        // UPLOAD HANDLING
        dropZone.addEventListener('click', () => fileInput.click());
        
        fileInput.addEventListener('change', e => {
            const file = e.target.files[0];
            if (file) handleFile(file);
        });

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('active');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('active');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('active');
            const file = e.dataTransfer.files[0];
            if (file) handleFile(file);
        });

        function handleFile(file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imgPreview.src = e.target.result;
                imgPreview.style.display = 'block';
                uploadPrompt.style.display = 'none';
                performOCR(file);
            };
            reader.readAsDataURL(file);
        }

        // GEMINI GENERATION LOGIC
        const userDirectionEl = document.getElementById('short-note');
        const systemStatusEl = document.getElementById('system-msg');
        const BACKEND_API_BASE = 'http://localhost:5000';

        const VIBE_DEFINITIONS = {
            viral: 'Scroll-Stopper. Focus on extreme curiosity and high energy.',
            deep: 'Deep Dive. Focus on intellectual depth and expert storytelling.',
            warm: 'Relatable. Focus on empathy, community, and human emotion.',
            minimal: 'Cold Truth. The Lagos Gold signature. Minimalist, blunt, and authoritative.'
        };

        function getSelectedVibe() {
            const activeVibe = document.querySelector('.vibe-card.active, .vibe-btn.active');
            return activeVibe?.getAttribute('data-vibe') || 'warm';
        }

        function getVibeDefinition(key) {
            return VIBE_DEFINITIONS[key] || 'Elite, premium content with a polished Lagos Gold edge.';
        }

        function updateSystemStatus(value) {
            if (systemStatusEl) systemStatusEl.innerText = value;
            if (statusText) statusText.innerText = value;
        }

        function normalizeItems(source) {
            if (!source) return [];
            if (Array.isArray(source)) return source.map(String).map(item => item.trim()).filter(Boolean);
            if (typeof source === 'string') return source.split(/\r?\n/).map(item => item.trim()).filter(Boolean);
            return [];
        }

        function normalizeHashtags(values) {
            return normalizeItems(values).map(tag => tag.startsWith('#') ? tag : `#${tag.replace(/^#+/, '')}`);
        }

        function parseGeminiResponse(raw) {
            const parsed = { hooks: [], description: [], strategy: [], hashtags: [] };
            if (!raw) return parsed;

            const cleaned = raw.replace(/[\u2028\u2029]/g, '').trim();
            const codeBlockMatch = cleaned.match(/```(?:json(?:\r?\n)?)?([\s\S]*?)```/i);
            const payload = codeBlockMatch ? codeBlockMatch[1].trim() : cleaned;

            try {
                const json = JSON.parse(payload);
                if (Array.isArray(json)) {
                    json.forEach(item => {
                        if (item.signal) parsed.hooks.push(String(item.signal).trim());
                        if (item.hook) parsed.hooks.push(String(item.hook).trim());
                        if (item.description) parsed.description.push(String(item.description).trim());
                        if (item.strategy) parsed.strategy.push(String(item.strategy).trim());
                        if (item.hashtags) parsed.hashtags.push(...normalizeHashtags(item.hashtags));
                    });
                } else {
                    parsed.hooks = normalizeItems(json.hooks || json.signals || json.hooks);
                    parsed.description = normalizeItems(json.description || json.descriptions);
                    parsed.strategy = normalizeItems(json.strategy || json.strategies);
                    parsed.hashtags = normalizeHashtags(json.hashtags);
                }

                return {
                    hooks: parsed.hooks.slice(0, 3),
                    description: parsed.description.slice(0, 3),
                    strategy: parsed.strategy.slice(0, 3),
                    hashtags: parsed.hashtags.slice(0, 7)
                };
            } catch (jsonError) {
                const sections = { hooks: [], description: [], strategy: [], hashtags: [] };
                let current = null;
                const lines = payload.split(/\r?\n/).map(line => line.trim()).filter(Boolean);

                lines.forEach(line => {
                    const lower = line.toLowerCase();
                    if (/^hooks?[:\-]/.test(lower) || /^signals?[:\-]/.test(lower)) { current = 'hooks'; return; }
                    if (/^description[s]?[:\-]/.test(lower)) { current = 'description'; return; }
                    if (/^strategy[:\-]/.test(lower)) { current = 'strategy'; return; }
                    if (/^hashtags?[:\-]/.test(lower)) { current = 'hashtags'; return; }

                    if (current === 'hashtags') {
                        normalizeHashtags(line.split(/[,;]+/)).forEach(tag => sections.hashtags.push(tag));
                    } else if (current) {
                        sections[current].push(line.replace(/^[\-•\d\.)\s]+/, '').trim());
                    }
                });

                return {
                    hooks: sections.hooks.slice(0, 3),
                    description: sections.description.slice(0, 3),
                    strategy: sections.strategy.slice(0, 3),
                    hashtags: sections.hashtags.slice(0, 7)
                };
            }
        }

        function appendToFinal(button) {
            const card = button.closest('.result-card');
            if (!card) return;
            const content = card.querySelector('.content')?.innerText || '';
            const title = card.querySelector('.card-tag')?.innerText || 'Result';
            const finalOutput = document.getElementById('final-output-display');
            if (!finalOutput) return;

            const placeholder = finalOutput.querySelector('.placeholder-text');
            if (placeholder) placeholder.remove();

            const block = document.createElement('div');
            block.className = 'final-snippet';
            block.innerHTML = `
                <strong>${title}</strong>
                <p>${content}</p>
            `;
            finalOutput.appendChild(block);
        }

        window.appendToFinal = appendToFinal;

        async function renderGeminiSections(sections) {
            resultStage.innerHTML = '';

            const sectionMap = [
                { title: 'HOOKS', items: sections.hooks },
                { title: 'DESCRIPTION', items: sections.description },
                { title: 'STRATEGY', items: sections.strategy },
                { title: 'HASHTAGS', items: sections.hashtags }
            ];

            for (const section of sectionMap) {
                const card = document.createElement('div');
                card.className = 'result-card';
                card.innerHTML = `
                    <span class="card-tag">${section.title}</span>
                    <div class="content"></div>
                    <button class="send-btn" onclick="appendToFinal(this)" title="Send">
                        <i data-lucide="arrow-right"></i>
                    </button>
                `;
                resultStage.appendChild(card);

                const contentDiv = card.querySelector('.content');
                const combinedText = section.items.join('\n\n') || 'No result generated.';
                if (contentDiv) {
                    await typeText(contentDiv, combinedText);
                }
            }

            lucide.createIcons();
        }

        async function generateScrablIntelligence() {
            const userNote = userDirectionEl?.value.trim() || '';
            const ocrContext = ocrOutput?.innerText.trim() || '';
            const activeVibeKey = getSelectedVibe();
            const currentVibeDefinition = getVibeDefinition(activeVibeKey);

            resultStage.innerHTML = '';
            emptyState.style.display = 'none';
            engineLoader.classList.add('show');
            btnScrabl.disabled = true;
            updateSystemStatus('Connecting...');

            const PROMPT = `
You are the SCRABL Intelligence Engine. Transform the following inputs into premium social media assets.

### BRAND CONTEXT:
- **Style:** Lagos Gold (Elite, minimalist, premium).
- **Current Creative Vibe:** ${activeVibeKey.toUpperCase()}
- **Directive:** ${currentVibeDefinition}

### INPUT DATA:
1. RAW IDEA: "${userNote}"
2. UPLOAD CONTEXT (OCR): "${ocrContext}"

### YOUR TASK:
Generate 4 sections of content. Use the UPLOAD CONTEXT for the facts and the RAW IDEA for the goal. Strictly follow the ${activeVibeKey} tone.

[HOOKS]
(3 variations)

[DESCRIPTION]
(High-retention caption)

[STRATEGY]
(Why this specific vibe works for this content)

[HASHTAGS]
(6 hyper-targeted tags)

NO conversational filler. Start directly with [HOOKS].
`;

            try {
                updateSystemStatus('Assembling...');

                const response = await fetch(`${BACKEND_API_BASE}/api/gemini/generate`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ systemPrompt: '', userPrompt: PROMPT, selectedVibe: activeVibeKey })
                });

                let data;
                try {
                    data = await response.json();
                } catch (jsonErr) {
                    const text = await response.text().catch(() => 'Unable to read response body');
                    throw new Error(`Backend returned invalid JSON: ${text}`);
                }
                if (!response.ok) {
                    console.error('Gemini proxy failed response:', data);
                    const errorMessage = data.error || 'Gemini proxy failed';
                    throw new Error(errorMessage);
                }

                const rawText = data.rawText || data.sections?.rawText || data.output?.[0]?.content || '';
                const sections = parseGeminiResponse(rawText);

                if (!sections.hooks.length && !sections.description.length && !sections.strategy.length && !sections.hashtags.length) {
                    throw new Error('Gemini returned no usable sections.');
                }

                await renderGeminiSections(sections);
                updateSystemStatus('Signal Assembled');

                if (typeof window.recordProjectToVault === 'function') {
                    window.recordProjectToVault();
                }
            } catch (error) {
                const message = error?.message || 'Unknown Gemini error';
                if (message.includes('429')) {
                    showScrablNotification('Rate Limit Hit', 'Gemini free tier rate limit reached. Wait then retry.', 'error');
                    updateSystemStatus('Rate limited');
                } else {
                    showScrablNotification('Generation Failed', message, 'error');
                    updateSystemStatus('Error');
                }
            } finally {
                engineLoader.classList.remove('show');
                btnScrabl.disabled = false;
            }
        }

        btnScrabl.addEventListener('click', generateScrablIntelligence);

        function typeText(element, text) {
            return new Promise(resolve => {
                let charIdx = 0;
                const speed = 25;
                function type() {
                    if (charIdx < text.length) {
                        element.innerHTML = text.substring(0, charIdx + 1) + '<span class="cursor"></span>';
                        charIdx++;
                        setTimeout(type, speed);
                    } else {
                        element.innerHTML = text; // Remove cursor
                        resolve();
                    }
                }
                type();
            });
        }

        // Ensure icons load on page start
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    syncBrandVoice(); // Initialize your brand voice data
    loadUserProfile();
});

window.onload = () => {
    syncBrandVoice();
    loadUserProfile();
    lucide.createIcons();
};

// Sidebar toggle & Lucide initialization
lucide.createIcons();