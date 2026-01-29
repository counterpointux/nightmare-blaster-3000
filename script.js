/**
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║           NIGHTMARE BLASTER 3000 - JAVASCRIPT OF ULTIMATE SILLINESS       ║
 * ║                                                                           ║
 * ║   Warning: Reading this code may cause spontaneous laughter, confusion,   ║
 * ║   or an overwhelming desire to use more emoji in your variable names.     ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 */

// ============================================================================
// 🎭 THE GRAND MEME LIBRARY OF WONDERFULNESS
// ============================================================================
// These are placeholder URLs - replace with actual meme URLs or use a meme API
// Using picsum.photos for demo purposes (they're not memes but they work!)
const theMightyMemeVault = [
    {
        url: "https://placekitten.com/500/400",
        caption: "This kitten judges your nightmare with extreme disapproval 😾",
        tags: ["cats", "judgment", "fluffy"]
    },
    {
        url: "https://placekitten.com/501/400",
        caption: "Plot twist: Your nightmare is actually this cat's breakfast 🐱",
        tags: ["cats", "hungry", "revenge"]
    },
    {
        url: "https://placekitten.com/502/400",
        caption: "When your nightmare sees this cuteness, it simply evaporates ✨",
        tags: ["cats", "cute", "magic"]
    },
    {
        url: "https://placekitten.com/500/401",
        caption: "This cat has seen scarier things in its litter box 🚽",
        tags: ["cats", "unimpressed", "savage"]
    },
    {
        url: "https://placekitten.com/501/401",
        caption: "Your nightmare just got out-cuted. How does it feel? 😸",
        tags: ["cats", "victory", "smug"]
    },
    {
        url: "https://placekitten.com/502/401",
        caption: "Breaking News: Local nightmare defeated by aggressive purring 📰",
        tags: ["cats", "news", "purr"]
    },
    {
        url: "https://placekitten.com/500/402",
        caption: "This floof has absorbed your nightmare's power 💪",
        tags: ["cats", "powerful", "floof"]
    },
    {
        url: "https://placekitten.com/501/402",
        caption: "Nightmare? More like NICE-mare now! ...I'll see myself out 🚪",
        tags: ["cats", "puns", "dad-jokes"]
    },
    {
        url: "https://placekitten.com/502/402",
        caption: "Scientists confirm: This image is 100% nightmare-proof 🔬",
        tags: ["cats", "science", "facts"]
    },
    {
        url: "https://placekitten.com/500/403",
        caption: "Your nightmare's application to scare you has been DENIED 🚫",
        tags: ["cats", "denied", "bureaucracy"]
    },
    {
        url: "https://placekitten.com/501/403",
        caption: "This cat ate your nightmare for breakfast. With kibble. 🍽️",
        tags: ["cats", "breakfast", "nom"]
    },
    {
        url: "https://placekitten.com/502/403",
        caption: "Nightmare cancelled due to excessive adorableness 🎀",
        tags: ["cats", "cancelled", "adorable"]
    }
];

// ============================================================================
// 💫 THE SACRED COLLECTION OF SILLY TRANSFORMATION PHRASES
// ============================================================================
const nightmareNeutralizerPhrases = [
    "KAPOW! Your nightmare is now a confused hamster! 🐹",
    "WHOOOOSH! That nightmare just became a disco ball! 🪩",
    "BOING! Your scary dream turned into a bouncy castle! 🏰",
    "POOF! That monster is now a plate of spaghetti! 🍝",
    "ZAAAP! Your nightmare has been converted to pure giggles! 😂",
    "SPLAT! That bad dream is now a happy little cloud! ☁️",
    "KABOOM! Your fear has transformed into a dancing banana! 🍌",
    "WHAM! That nightmare is now wearing a tiny top hat! 🎩",
    "SWOOSH! Your scary monster became a sleepy puppy! 🐕",
    "PING! That nightmare just turned into a motivational poster! 📜",
    "BONK! Your bad dream is now a rubber duck! 🦆",
    "FWOMP! That scary thing became a cozy blanket! 🛋️",
    "YEET! Your nightmare has been launched into the sun! ☀️",
    "BLOOP! That fear is now a bubble bath! 🛁",
    "DING! Your nightmare just became pizza! 🍕"
];

// ============================================================================
// 🏆 THE HALL OF SHAME TRANSFORMATIONS
// ============================================================================
const nightmareToSillyTransformations = {
    "monster": "a confused hamster in a monster costume",
    "chase": "a friendly race with a sloth",
    "fall": "a gentle float into a pool of marshmallows",
    "teeth": "having too many smile options",
    "naked": "a very confident fashion statement",
    "late": "arriving fashionably on your own time",
    "test": "a pop quiz about pizza toppings",
    "dark": "a surprise party setup",
    "spider": "a tiny eight-legged dance instructor",
    "snake": "a very long noodle with eyes",
    "ghost": "a friend who's just shy",
    "demon": "a drama student in costume",
    "zombie": "someone who also needs coffee",
    "clown": "a very committed entertainer",
    "drown": "an unexpected spa treatment",
    "death": "a dramatic costume party guest",
    "blood": "spilled marinara sauce",
    "scream": "enthusiastic karaoke practice",
    "trapped": "an escape room adventure",
    "lost": "an unplanned adventure"
};

// ============================================================================
// 🎨 BLAST MODE CONFIGURATIONS
// ============================================================================
const blastModeConfig = {
    explosion: {
        emojis: ["💥", "🔥", "💫", "⭐", "✨"],
        colors: ["#ff6b6b", "#feca57", "#ff9f43", "#ff6b9d"],
        screenShake: true,
        sound: "boom"
    },
    rainbow: {
        emojis: ["🌈", "✨", "🦋", "🌸", "💖"],
        colors: ["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3", "#54a0ff", "#5f27cd"],
        screenShake: false,
        sound: "sparkle"
    },
    unicorn: {
        emojis: ["🦄", "✨", "🌈", "💜", "🎀"],
        colors: ["#ff9ff3", "#f368e0", "#c44dff", "#a29bfe"],
        screenShake: false,
        sound: "magic"
    },
    cats: {
        emojis: ["🐱", "😺", "😸", "🐾", "🐈"],
        colors: ["#ffeaa7", "#fab1a0", "#fd79a8", "#74b9ff"],
        screenShake: true,
        sound: "meow"
    }
};

// ============================================================================
// 🔧 DOM ELEMENT GRABBER 3000
// ============================================================================
const nightmareInput = document.getElementById("nightmareInput");
const blastButton = document.getElementById("blastButton");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");
const memeZone = document.getElementById("memeZone");
const memeContainer = document.getElementById("memeContainer");
const transformationMessage = document.getElementById("transformationMessage");
const moreMemes = document.getElementById("moreMemes");
const blastModes = document.getElementById("blastModes");
const hallOfShame = document.getElementById("hallOfShame");
const shameList = document.getElementById("shameList");
const sparkleContainer = document.getElementById("sparkleContainer");

// ============================================================================
// 🧠 THE BRAIN OF THE OPERATION (State Management, but make it silly)
// ============================================================================
let currentBlastMode = "explosion";
let defeatedNightmares = [];
let blastCount = 0;

// Konami code tracker (because why not?)
let konamiProgress = 0;
const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

// ============================================================================
// 🎮 EVENT LISTENERS - Where the magic begins!
// ============================================================================

// Input listener - watches for nightmare descriptions with the intensity of a cat watching a laser pointer
nightmareInput.addEventListener("input", function(e) {
    const nightmareText = e.target.value.trim();
    const hasNightmare = nightmareText.length > 0;

    blastButton.disabled = !hasNightmare;

    if (hasNightmare) {
        updateSpookinessLevel(nightmareText);
    } else {
        resetSpookinessLevel();
    }
});

// THE BLAST BUTTON - The most important button in the entire universe
blastButton.addEventListener("click", function() {
    if (nightmareInput.value.trim()) {
        initiateNightmareObliteration();
    }
});

// More memes button - for the insatiable meme hunger
moreMemes.addEventListener("click", function() {
    displayRandomMeme();
    createFloatingEmojis(5);
});

// Blast mode selection
document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        currentBlastMode = this.dataset.mode;
    });
});

// Konami code listener - Easter egg for the worthy
document.addEventListener("keydown", function(e) {
    if (e.keyCode === konamiCode[konamiProgress]) {
        konamiProgress++;
        if (konamiProgress === konamiCode.length) {
            activateDiscoMode();
            konamiProgress = 0;
        }
    } else {
        konamiProgress = 0;
    }
});

// ============================================================================
// 📊 SPOOKINESS LEVEL CALCULATOR (Highly Scientific™)
// ============================================================================
function updateSpookinessLevel(nightmareText) {
    // Our very scientific algorithm for calculating nightmare scariness
    let spookinessScore = 0;

    // Base score from length (longer = more elaborate nightmare = scarier?)
    spookinessScore += Math.min(nightmareText.length / 3, 30);

    // Check for scary keywords (this is VERY scientific)
    const scaryWords = [
        "monster", "demon", "death", "dead", "kill", "blood", "scary",
        "terrifying", "horrible", "nightmare", "chase", "fall", "teeth",
        "spider", "snake", "dark", "trapped", "drown", "ghost", "zombie",
        "clown", "murder", "scream", "shadow", "creature", "evil"
    ];

    const lowercaseText = nightmareText.toLowerCase();
    scaryWords.forEach(word => {
        if (lowercaseText.includes(word)) {
            spookinessScore += 15;
        }
    });

    // Cap it at 100
    spookinessScore = Math.min(spookinessScore, 100);

    // Update the meter
    strengthFill.style.width = spookinessScore + "%";

    // Update the text based on spookiness level
    let spookinessLabel;
    if (spookinessScore < 20) {
        spookinessLabel = "Mildly Unsettling 😐";
    } else if (spookinessScore < 40) {
        spookinessLabel = "Kinda Spooky 😨";
    } else if (spookinessScore < 60) {
        spookinessLabel = "Pretty Scary! 😱";
    } else if (spookinessScore < 80) {
        spookinessLabel = "VERY SPOOKY!! 👻";
    } else {
        spookinessLabel = "MAXIMUM NIGHTMARE!!! 💀";
    }

    strengthText.textContent = spookinessLabel;
}

function resetSpookinessLevel() {
    strengthFill.style.width = "0%";
    strengthText.textContent = "Waiting for nightmare...";
}

// ============================================================================
// 💥 THE NIGHTMARE OBLITERATION SEQUENCE
// ============================================================================
function initiateNightmareObliteration() {
    const nightmare = nightmareInput.value.trim();

    // Add blasting animation to button
    blastButton.classList.add("blasting");
    setTimeout(() => blastButton.classList.remove("blasting"), 500);

    // Play sound effect (or at least try to)
    playBlastSound();

    // Apply screen shake if enabled for this mode
    if (blastModeConfig[currentBlastMode].screenShake) {
        document.body.classList.add("screen-shake");
        setTimeout(() => document.body.classList.remove("screen-shake"), 500);
    }

    // Create visual effects
    createConfettiExplosion();
    createFloatingEmojis(10);

    // Display the meme
    displayRandomMeme();

    // Show transformation message
    showTransformationMessage();

    // Add to Hall of Shame
    addToHallOfShame(nightmare);

    // Show additional UI elements
    moreMemes.style.display = "inline-block";
    blastModes.style.display = "block";

    // Update blast count
    blastCount++;

    // Reset the meter dramatically
    animateSpookinessDecrease();

    // Clear the input for the next nightmare
    setTimeout(() => {
        nightmareInput.value = "";
        blastButton.disabled = true;
    }, 500);
}

// ============================================================================
// 🖼️ MEME DISPLAY SYSTEM
// ============================================================================
function displayRandomMeme() {
    // Get a random meme from our highly curated collection
    const randomMeme = theMightyMemeVault[Math.floor(Math.random() * theMightyMemeVault.length)];

    // Build the meme HTML
    const memeHTML = `
        <img
            src="${randomMeme.url}"
            alt="A meme so powerful it destroys nightmares"
            class="meme-image"
            onerror="this.src='https://via.placeholder.com/400x300/ff6b9d/ffffff?text=Meme+Loading...+🐱'"
        >
        <p class="meme-caption">${randomMeme.caption}</p>
    `;

    // Update the container
    memeContainer.innerHTML = memeHTML;
    memeContainer.classList.remove("visible", "explosion", "rainbow", "unicorn", "cats");

    // Trigger reflow for animation reset
    void memeContainer.offsetWidth;

    // Add the appropriate animation class
    memeContainer.classList.add("visible", currentBlastMode);
}

// ============================================================================
// ✨ TRANSFORMATION MESSAGE GENERATOR
// ============================================================================
function showTransformationMessage() {
    const randomPhrase = nightmareNeutralizerPhrases[
        Math.floor(Math.random() * nightmareNeutralizerPhrases.length)
    ];

    transformationMessage.textContent = randomPhrase;
    transformationMessage.style.animation = "none";
    void transformationMessage.offsetWidth;
    transformationMessage.style.animation = "message-wiggle 0.5s ease-out";
}

// ============================================================================
// 🏆 HALL OF SHAME MANAGER
// ============================================================================
function addToHallOfShame(nightmare) {
    // Find what the nightmare transformed into
    let transformation = "a fluffy bunny with googly eyes";

    const lowercaseNightmare = nightmare.toLowerCase();
    for (const [keyword, silly] of Object.entries(nightmareToSillyTransformations)) {
        if (lowercaseNightmare.includes(keyword)) {
            transformation = silly;
            break;
        }
    }

    // Add to our list
    defeatedNightmares.unshift({
        nightmare: nightmare.substring(0, 50) + (nightmare.length > 50 ? "..." : ""),
        transformation: transformation,
        timestamp: new Date()
    });

    // Keep only the last 5
    defeatedNightmares = defeatedNightmares.slice(0, 5);

    // Update the display
    updateHallOfShameDisplay();
}

function updateHallOfShameDisplay() {
    if (defeatedNightmares.length === 0) {
        hallOfShame.style.display = "none";
        return;
    }

    hallOfShame.style.display = "block";

    shameList.innerHTML = defeatedNightmares.map((item, index) => `
        <div class="shame-item" style="animation-delay: ${index * 0.1}s">
            <span class="shame-nightmare">${escapeHtml(item.nightmare)}</span>
            <span class="shame-arrow">➡️</span>
            <span class="shame-transformation">${item.transformation}</span>
        </div>
    `).join("");
}

// ============================================================================
// 🎊 CONFETTI EXPLOSION SYSTEM
// ============================================================================
function createConfettiExplosion() {
    const colors = blastModeConfig[currentBlastMode].colors;
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement("div");
            confetti.className = "confetti";

            // Random position at the center-ish of the screen
            confetti.style.left = (40 + Math.random() * 20) + "%";
            confetti.style.top = "40%";

            // Random color from the mode's palette
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            // Random shape
            const shapes = ["50%", "0%", "25%"];
            confetti.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)];

            // Random horizontal drift
            confetti.style.setProperty("--drift", (Math.random() - 0.5) * 200 + "px");

            sparkleContainer.appendChild(confetti);

            // Clean up after animation
            setTimeout(() => confetti.remove(), 3000);
        }, i * 20);
    }
}

// ============================================================================
// 🎈 FLOATING EMOJI CREATOR
// ============================================================================
function createFloatingEmojis(count) {
    const emojis = blastModeConfig[currentBlastMode].emojis;

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            const emoji = document.createElement("div");
            emoji.className = "floating-emoji";
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

            // Random horizontal position
            emoji.style.left = (10 + Math.random() * 80) + "%";
            emoji.style.bottom = "20%";

            document.body.appendChild(emoji);

            // Clean up after animation
            setTimeout(() => emoji.remove(), 2000);
        }, i * 100);
    }
}

// ============================================================================
// 📉 SPOOKINESS DECREASE ANIMATION
// ============================================================================
function animateSpookinessDecrease() {
    let currentWidth = parseFloat(strengthFill.style.width) || 0;

    const decreaseInterval = setInterval(() => {
        currentWidth -= 5;
        if (currentWidth <= 0) {
            currentWidth = 0;
            clearInterval(decreaseInterval);
            strengthText.textContent = "Nightmare DEFEATED! 🎉";
        }
        strengthFill.style.width = currentWidth + "%";
    }, 50);
}

// ============================================================================
// 🔊 SOUND EFFECTS (Using Web Audio API for maximum silliness)
// ============================================================================
function playBlastSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();

        // Create a fun sound based on blast mode
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        // Different sounds for different modes
        switch(currentBlastMode) {
            case "explosion":
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.3);
                oscillator.type = "sawtooth";
                break;
            case "rainbow":
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.3);
                oscillator.type = "sine";
                break;
            case "unicorn":
                oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.2);
                oscillator.type = "triangle";
                break;
            case "cats":
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
                oscillator.frequency.exponentialRampToValueAtTime(1000, audioContext.currentTime + 0.2);
                oscillator.type = "square";
                break;
        }

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        // If audio fails, we just blast in silence (like a ninja)
        console.log("🔇 Sound failed to play, but the nightmare was still defeated!");
    }
}

// ============================================================================
// 🕺 DISCO MODE (Konami Code Easter Egg)
// ============================================================================
function activateDiscoMode() {
    document.body.classList.add("disco-mode");
    createFloatingEmojis(20);

    // Create disco message
    const discoMessage = document.createElement("div");
    discoMessage.textContent = "🕺 DISCO MODE ACTIVATED! 💃";
    discoMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 3rem;
        font-family: 'Bangers', cursive;
        color: white;
        text-shadow: 0 0 20px #ff00ff;
        z-index: 9999;
        animation: pulse 0.5s infinite;
    `;
    document.body.appendChild(discoMessage);

    // Remove after 5 seconds
    setTimeout(() => {
        document.body.classList.remove("disco-mode");
        discoMessage.remove();
    }, 5000);
}

// ============================================================================
// 🛡️ UTILITY FUNCTIONS (The unsung heroes)
// ============================================================================
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================================
// 🎬 INITIALIZATION (The grand opening!)
// ============================================================================
console.log(`
╔═══════════════════════════════════════════════════════════════╗
║         🌙 NIGHTMARE BLASTER 3000 INITIALIZED! 🌙             ║
║                                                               ║
║   Tips:                                                       ║
║   - Enter the Konami Code for a surprise! (↑↑↓↓←→←→BA)       ║
║   - Try different blast modes for unique effects!             ║
║   - No nightmares were actually harmed in this process        ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`);

// Add a little sparkle when the page loads
window.addEventListener("load", () => {
    createFloatingEmojis(5);
});
