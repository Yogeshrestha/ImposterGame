const words = [
    "सगरमाथा", "लुम्बिनी", "बुद्ध", "प्रित्वी नारायण शाह", "राजेश हमाल", "दयाहाङ राई", "सारु भक्त", "नरेश भट्टराई", "मेलिना राई", "सुशील कोइराला",
    "पशुपतिनाथ", "स्वयम्भूनाथ", "काठमाडौं", "पोखरा", "ललितपुर", "भक्तपुर", "दरबार स्क्वायर", "सागरमाथा राष्ट्रिय निकुञ्ज", "अन्नपूर्ण", "गौतम बुद्ध",
    "मनिषा कोइराला", "करीस्मा मानन्धर", "अनुप बराल", "जितेन्द्र", "मह जोडी", "फेवा ताल", "रारा ताल", "कोशी नदी", "गण्डकी नदी", "कर्णाली नदी",
    "मकालु", "ल्होत्से", "चोयु", "धौलागिरी", "माछापुच्छ्रे", "कञ्चनजङ्घा", "लाङटाङ", "रोल्वालिङ", "गोर्खा", "पाल्पा",
    "सिंह", "हात्ती", "बाघ", "कुकुर", "बिरालो", "फूल", "गिटार", "घर", "आइसक्रिम", "जंगल", "चङ्गा", "सूर्य", "पर्वत", "कापी", "समुद्र", "पियानो",
    "रानी", "इन्द्रेणी", "रुख", "मोबाइल", "डाक्टर", "राजनीतिज्ञ", "किसान", "कलाकार", "जर्नालिस्ट", "ब्याग", "सुटकेस", "कपडा", "जुत्ता", "रेस्टुरेन्ट",
    "होटल", "कुक", "वेटर", "खाना", "पानी", "चिया", "दूध", "रोटी", "माछा", "मासु", "तरकारी", "फलफूल", "सब्जी", "दाल", "भात", "मिठाई",
    "कुकुर", "बिरालो", "गाई", "भैंसी", "बाख्रा", "कुखुरा", "हाँस", "माछा", "सर्प", "चरा", "हवाईजहाज", "कार", "बस", "ट्रक", "साइकल", "मोटरसाइकल",
    "टेलिभिजन", "कम्प्युटर", "फोन", "क्यामरा", "घडी", "किताब", "कलम", "कापी", "स्कूल", "कलेज", "विद्यालय", "शिक्षक", "विद्यार्थी", "पुस्तकालय",
    "हस्पिटल", "दवाखाना", "बजार", "पसल", "किराना", "फेन्सी", "बैंक", "पोस्ट अफिस", "पुलिस", "फायरब्रिगेड", "अम्बुलेन्स", "ट्रेन", "जहाज", "रेल",
    "पार्क", "बगैंचा", "फुटबल", "क्रिकेट", "बास्केटबल", "टेनिस", "ब्याडमिन्टन", "स्विमिङ", "रनिङ", "वाकिङ", "डान्स", "गायन", "नाच", "संगीत",
    "चित्र", "पेन्टिङ", "स्कल्प्चर", "फोटोग्राफी", "मुभी", "सिनेमा", "थिएटर", "कन्सर्ट", "फेस्टिवल", "त्योहार", "दशैं", "तिहार", "होली", "ईद",
    "क्रिसमस", "नयाँ वर्ष", "जन्मदिन", "विवाह", "ब्रतबन्ध", "अन्त्येष्टि", "पूजा", "प्रार्थना", "मन्दिर", "गुम्बा", "मस्जिद", "चर्च", "गुरुद्वारा"
];

let numPlayers = 4;
let numImposters = 1;
let players = [];
let currentPlayerIndex = 0;

const playerSelect = document.getElementById('player-select');
const imposterSelect = document.getElementById('imposter-select');
const game = document.getElementById('game');
const numPlayersInput = document.getElementById('num-players');
const numImpostersInput = document.getElementById('num-imposters');
const nextToImposterBtn = document.getElementById('next-to-imposter');
const startGameBtn = document.getElementById('start-game');
const backToPlayersBtn = document.getElementById('back-to-players');
const revealBtn = document.getElementById('reveal-btn');
const card = document.getElementById('card');
const cardText = document.getElementById('card-text');
const playerNumber = document.getElementById('player-number');
const nextPlayerBtn = document.getElementById('next-player');
const restartBtn = document.getElementById('restart');

nextToImposterBtn.addEventListener('click', () => {
    numPlayers = parseInt(numPlayersInput.value);
    if (numPlayers < 3 || numPlayers > 10) {
        alert('Number of players must be between 3 and 10');
        return;
    }
    playerSelect.classList.remove('active');
    imposterSelect.classList.add('active');
});

backToPlayersBtn.addEventListener('click', () => {
    imposterSelect.classList.remove('active');
    playerSelect.classList.add('active');
});

startGameBtn.addEventListener('click', () => {
    numImposters = parseInt(numImpostersInput.value);
    if (numImposters < 1 || numImposters > 2) {
        alert('Number of imposters must be 1 or 2');
        return;
    }
    if (numImposters > numPlayers) {
        alert('Number of imposters cannot exceed number of players');
        return;
    }
    generatePlayers();
    imposterSelect.classList.remove('active');
    game.classList.add('active');
    showCurrentPlayer();
});

revealBtn.addEventListener('click', () => {
    cardText.textContent = players[currentPlayerIndex].card;
    card.classList.remove('hidden');
    revealBtn.classList.add('hidden');
    nextPlayerBtn.classList.remove('hidden');
});

nextPlayerBtn.addEventListener('click', () => {
    currentPlayerIndex++;
    if (currentPlayerIndex < numPlayers) {
        showCurrentPlayer();
        card.classList.add('hidden');
        revealBtn.classList.remove('hidden');
        nextPlayerBtn.classList.add('hidden');
    } else {
        // Game over, show restart
        nextPlayerBtn.classList.add('hidden');
        restartBtn.classList.remove('hidden');
    }
});

restartBtn.addEventListener('click', () => {
    location.reload();
});

function generatePlayers() {
    players = [];
    const imposterIndices = [];
    while (imposterIndices.length < numImposters) {
        const index = Math.floor(Math.random() * numPlayers);
        if (!imposterIndices.includes(index)) {
            imposterIndices.push(index);
        }
    }
    const commonWord = words[Math.floor(Math.random() * words.length)];
    for (let i = 0; i < numPlayers; i++) {
        if (imposterIndices.includes(i)) {
            players.push({ card: 'You are the Imposter!' });
        } else {
            players.push({ card: commonWord });
        }
    }
}

function showCurrentPlayer() {
    playerNumber.textContent = `Player ${currentPlayerIndex + 1}`;
}
