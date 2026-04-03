/**
 * URL Path Converter Logic
 */

const inputPath = document.getElementById('input-path');
const outputPath = document.getElementById('output-path');
const protocolRadios = document.querySelectorAll('input[name="mac-protocol"]');
const copyBtn = document.getElementById('copy-btn');
const copyStatus = document.getElementById('copy-status');
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// --- Conversion Logic ---

function convertPath() {
    let raw = inputPath.value.trim();
    let converted = '';

    if (!raw) {
        outputPath.value = '';
        return;
    }

    // Detect direction based on slashes
    // Simple heuristic: if it has backslashes, assume Windows path.
    // If it has forward slashes and starts with // or smb:// or just /, assume URL/Unix.
    // However, the requirements say "Convert Windows backslash paths to forward slash URLs and vice versa".

    const hasBackslash = raw.includes('\\');
    const hasForwardSlash = raw.includes('/');
    
    // Default to Windows -> URL if mixed or unclear, unless it looks strongly like a URL (starts with /, http, smb)
    let isWindowsToUrl = true;
    if (hasForwardSlash && !hasBackslash) {
        isWindowsToUrl = false;
    } else if (raw.startsWith('//') || raw.startsWith('smb://') || raw.startsWith('afp://') || raw.startsWith('http://') || raw.startsWith('https://')) {
        isWindowsToUrl = false;
    } else if (hasBackslash) {
        isWindowsToUrl = true;
    }

    if (isWindowsToUrl) {
        // Windows to URL
        // 1. Replace all \ with /
        converted = raw.replace(/\\/g, '/');
        
        // 2. Handle Protocol option
        const selectedProto = document.querySelector('input[name="mac-protocol"]:checked').value;
        
        if (selectedProto === 'smb' || selectedProto === 'afp') {
            // Remove existing starting slashes to prepend protocol cleanly
            converted = converted.replace(/^\/+/, '');
            converted = selectedProto + '://' + converted;
        } else {
            // "none" selected. Ensure it starts with // for UNC paths if it was \\
            // original replace logic preserved it as //
        }
    } else {
        // URL to Windows
        // 1. Strip protocol if present (smb://, afp://, http://, etc.)
        // We only really care about stripping smb:/afp: for the specific requirement
        let temp = raw;
        
        if (temp.toLowerCase().startsWith('smb:')) {
            temp = temp.substring(4); // remove "smb:"
        } else if (temp.toLowerCase().startsWith('afp:')) {
            temp = temp.substring(4); // remove "afp:"
        }
        
        // Remove leading slashes from protocol part (e.g. // from smb://)
        // Check if we stripped smb: which leaves //server...
        // Or if input was //server...
        
        // The goal: smb://server/share -> \\server\share
        // //server/share -> \\server\share
        
        // Replace all / with \
        converted = temp.replace(/\//g, '\\');
        
        // Ensure it starts with \\ for UNC look if it was a server path
        // If it started with // or smb://, it should now start with \\
        // The replace might have made it \\\\ if we didn't strip carefully?
        
        // Let's refine:
        // Input: smb://server/share
        // Remove smb: -> //server/share
        // Replace / -> \ -> \\server\share. Correct.
        
        // Input: //server/share
        // Replace / -> \ -> \\server\share. Correct.
    }

    outputPath.value = converted;
}

// --- Event Listeners ---

inputPath.addEventListener('input', convertPath);

// On paste, convert and then copy automatically
inputPath.addEventListener('paste', () => {
    setTimeout(() => {
        convertPath();
        copyBtn.click();
    }, 50);
});

protocolRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        savePreferences();
        convertPath();
        
        // Automatically copy to clipboard if there is an output
        if (outputPath.value) {
            copyBtn.click();
        }
    });
});

// --- Clipboard ---

copyBtn.addEventListener('click', async () => {
    if (!outputPath.value) return;

    try {
        await navigator.clipboard.writeText(outputPath.value);
        showCopyStatus();
    } catch (err) {
        console.error('Failed to copy', err);
        // Fallback or alert?
        outputPath.select();
        document.execCommand('copy');
        showCopyStatus();
    }
});

function showCopyStatus() {
    copyStatus.style.display = 'inline'; // ensure it takes space
    // Force reflow
    void copyStatus.offsetWidth; 
    copyStatus.classList.add('visible');
    
    copyBtn.innerText = 'Copied!';
    
    setTimeout(() => {
        copyStatus.classList.remove('visible');
        copyBtn.innerText = 'Copy to Clipboard';
        setTimeout(() => {
             copyStatus.style.display = 'none';
        }, 300);
    }, 2000);
}

// --- Dark Mode ---

function toggleDarkMode(forceLight) {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const newTheme = forceLight || isDark ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    themeToggle.innerText = newTheme === 'dark' ? 'Switch To Light Mode' : 'Switch To Dark Mode';
    
    localStorage.setItem('theme', newTheme);
}

themeToggle.addEventListener('click', (e) => {
    e.preventDefault();
    toggleDarkMode();
});

// --- Init & Persistence ---

function savePreferences() {
    const selectedProto = document.querySelector('input[name="mac-protocol"]:checked').value;
    localStorage.setItem('mac_protocol', selectedProto);
}

function loadPreferences() {
    // Theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
        themeToggle.innerText = savedTheme === 'dark' ? 'Switch To Light Mode' : 'Switch To Dark Mode';
    }

    // Protocol check
    const savedProto = localStorage.getItem('mac_protocol');
    if (savedProto) {
        const radioToSelect = document.querySelector(`input[name="mac-protocol"][value="${savedProto}"]`);
        if (radioToSelect) {
            radioToSelect.checked = true;
        }
    }
}

// Initialize
loadPreferences();
// Trigger conversion if there happens to be value (e.g. reload preserve?) 
// Browsers sometimes preserve form values on reload.
if (inputPath.value) convertPath();

// Automatically focus the input path on page load
inputPath.focus();
