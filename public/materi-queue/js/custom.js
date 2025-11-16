// Initialize Reveal.js
Reveal.initialize({
    // Display settings
    width: 1280,
    height: 720,
    margin: 0.04,
    
    // Display controls in the bottom right corner
    controls: true,
    
    // Display a presentation progress bar
    progress: true,
    
    // Display the page number of the current slide
    slideNumber: 'c/t',
    
    // Add the current slide number to the URL hash
    hash: true,
    
    // Push each slide change to the browser history
    history: true,
    
    // Enable keyboard shortcuts for navigation
    keyboard: true,
    
    // Enable the slide overview mode
    overview: true,
    
    // Vertical centering of slides
    center: true,
    
    // Enables touch navigation on devices with touch input
    touch: true,
    
    // Loop the presentation
    loop: false,
    
    // Change the presentation direction to be RTL
    rtl: false,
    
    // Randomizes the order of slides each time the presentation loads
    shuffle: false,
    
    // Turns fragments on and off globally
    fragments: true,
    
    // Flags whether to include the current fragment in the URL
    fragmentInURL: true,
    
    // Flags if the presentation is running in an embedded mode
    embedded: false,
    
    // Flags if we should show a help overlay when the questionmark key is pressed
    help: true,
    
    // Flags if speaker notes should be visible to all viewers
    showNotes: false,
    
    // Global override for autoplaying embedded media (video/audio/iframe)
    autoPlayMedia: null,
    
    // Number of milliseconds between automatically proceeding to the next slide
    autoSlide: 0,
    
    // Stop auto-sliding after user input
    autoSlideStoppable: true,
    
    // Enable slide navigation via mouse wheel
    mouseWheel: false,
    
    // Hide cursor if inactive
    hideInactiveCursor: true,
    
    // Time before cursor is hidden (in ms)
    hideCursorTime: 5000,
    
    // Hides the address bar on mobile devices
    hideAddressBar: true,
    
    // Opens links in an iframe preview overlay
    previewLinks: false,
    
    // Transition style
    transition: 'slide', // none/fade/slide/convex/concave/zoom
    
    // Transition speed
    transitionSpeed: 'default', // default/fast/slow
    
    // Transition style for full page slide backgrounds
    backgroundTransition: 'fade', // none/fade/slide/convex/concave/zoom
    
    // Number of slides away from the current that are visible
    viewDistance: 3,
    
    // Parallax background image
    parallaxBackgroundImage: '',
    
    // Parallax background size
    parallaxBackgroundSize: '',
    
    // Number of pixels to move the parallax background per slide
    parallaxBackgroundHorizontal: null,
    parallaxBackgroundVertical: null,
    
    // The display mode that will be used to show slides
    display: 'block',
    
    // Plugins
    plugins: [
        RevealHighlight,
        RevealNotes,
        RevealZoom
    ]
});

// Custom keyboard shortcuts
Reveal.addKeyBinding({ keyCode: 72, key: 'H', description: 'Go to home slide' }, () => {
    Reveal.slide(0);
});

// Add custom event listeners
Reveal.on('slidechanged', event => {
    // Log slide changes (for analytics or debugging)
    console.log('Slide changed to:', event.indexh, event.indexv);
});

// Add print functionality
document.addEventListener('keydown', (event) => {
    if (event.key === 'p' || event.key === 'P') {
        window.print();
    }
});

// Add fullscreen toggle
document.addEventListener('keydown', (event) => {
    if (event.key === 'f' || event.key === 'F') {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }
});

// Console welcome message
console.log('%c🎓 Materi Queue - Struktur Data', 'color: #1565C0; font-size: 20px; font-weight: bold;');
console.log('%c📅 Tanggal: 01 Desember 2025', 'color: #666; font-size: 14px;');
console.log('%c\nKeyboard Shortcuts:', 'color: #1565C0; font-size: 16px; font-weight: bold;');
console.log('→ / Space : Next slide');
console.log('← : Previous slide');
console.log('ESC / O : Overview mode');
console.log('F : Fullscreen');
console.log('P : Print');
console.log('H : Home slide');
console.log('? : Help');

// Add slide counter animation
Reveal.on('ready', event => {
    console.log('%c✅ Presentation ready!', 'color: #4CAF50; font-size: 16px; font-weight: bold;');
    console.log(`Total slides: ${Reveal.getTotalSlides()}`);
});

// Add progress tracking
let visitedSlides = new Set();

Reveal.on('slidechanged', event => {
    const slideId = `${event.indexh}-${event.indexv}`;
    visitedSlides.add(slideId);
    
    const progress = (visitedSlides.size / Reveal.getTotalSlides() * 100).toFixed(1);
    console.log(`Progress: ${progress}% (${visitedSlides.size}/${Reveal.getTotalSlides()} slides visited)`);
});

// Add timer functionality
let startTime = Date.now();

setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    
    // Update timer in console (optional)
    // console.log(`Time elapsed: ${minutes}:${seconds.toString().padStart(2, '0')}`);
}, 60000); // Update every minute

// Add code copy functionality
document.addEventListener('DOMContentLoaded', () => {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach((block, index) => {
        // Create copy button
        const button = document.createElement('button');
        button.innerHTML = '📋 Copy';
        button.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 5px 10px;
            background: #1565C0;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 12px;
            opacity: 0;
            transition: opacity 0.3s;
        `;
        
        // Add button to code block parent
        const pre = block.parentElement;
        pre.style.position = 'relative';
        
        pre.addEventListener('mouseenter', () => {
            button.style.opacity = '1';
        });
        
        pre.addEventListener('mouseleave', () => {
            button.style.opacity = '0';
        });
        
        button.addEventListener('click', () => {
            const code = block.textContent;
            navigator.clipboard.writeText(code).then(() => {
                button.innerHTML = '✅ Copied!';
                setTimeout(() => {
                    button.innerHTML = '📋 Copy';
                }, 2000);
            });
        });
        
        pre.appendChild(button);
    });
});

// Add slide notes for presenter
const slideNotes = {
    0: "Slide pembuka - Perkenalkan diri dan topik",
    1: "Jelaskan agenda pembelajaran hari ini",
    2: "Definisi Queue - tekankan konsep FIFO",
    3: "Berikan analogi real-world yang mudah dipahami",
    4: "Jelaskan operasi dasar Queue",
    5: "Implementasi dengan Array - jelaskan kelebihan dan kekurangan",
    6: "Demo kode Array - jalankan contoh",
    7: "Implementasi dengan Linked List - jelaskan keuntungan",
    8: "Demo kode Linked List",
    9: "Circular Queue - solusi untuk wasted space",
    10: "Demo Circular Queue dengan visualisasi",
    11: "Aplikasi Queue di dunia nyata",
    12: "Studi kasus - diskusikan dengan mahasiswa",
    13: "Tugas praktikum - jelaskan requirements",
    14: "Kesimpulan dan Q&A"
};

// Log presenter notes
Reveal.on('slidechanged', event => {
    const slideIndex = event.indexh;
    if (slideNotes[slideIndex]) {
        console.log(`%c📝 Presenter Note: ${slideNotes[slideIndex]}`, 'color: #FF9800; font-style: italic;');
    }
});
