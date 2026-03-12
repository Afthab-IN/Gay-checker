document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const facade = document.getElementById('facade');
    const loadingScreen = document.getElementById('loading-screen');
    const choiceScreen = document.getElementById('choice-screen');
    const revealScreen = document.getElementById('reveal-screen');
    const progressBar = document.getElementById('progress-bar');
    const loadingStatus = document.getElementById('loading-status');
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const nameInput = document.getElementById('user-name');

    const statuses = [
        "Initializing Neural Engine...",
        "Connecting to Global IQ Database...",
        "Scanning facial symmetry...",
        "Analyzing browser history for cognitive patterns...",
        "Cross-referencing SOCIAL_PROFILE_ID: SUJAY_001",
        "Deep mapping amygdala responses...",
        "Calculating spatial awareness...",
        "Finalizing intelligence quotient calculation...",
        "Success: Pattern matched."
    ];

    // Stage 1 to Stage 2
    startBtn.addEventListener('click', () => {
        if (!nameInput.value) {
            alert('Please enter a name to initialize scan.');
            return;
        }
        
        transition(facade, loadingScreen);
        startFakeLoading();
    });

    function transition(from, to) {
        from.classList.remove('active');
        setTimeout(() => {
            to.classList.add('active');
        }, 500);
    }

    function startFakeLoading() {
        let progress = 0;
        let statusIndex = 0;

        const interval = setInterval(() => {
            progress += Math.random() * 2;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => transition(loadingScreen, choiceScreen), 1000);
            }
            progressBar.style.width = `${progress}%`;

            if (progress > (statusIndex * (100 / statuses.length))) {
                loadingStatus.innerText = statuses[statusIndex];
                statusIndex++;
            }
        }, 100);
    }

    // Stage 3: The Annoying Button
    const moveButton = () => {
        const x = Math.random() * (window.innerWidth - 150);
        const y = Math.random() * (window.innerHeight - 100);
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    };

    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent accidental click on first touch
        moveButton();
    });

    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert("You cannot escape the science. Access Denied.");
    });

    yesBtn.addEventListener('click', () => {
        transition(choiceScreen, revealScreen);
        playReveal();
    });

    function playReveal() {
        // Add more chaotic elements via JS if needed
        const audio = new Audio('https://www.myinstants.com/media/sounds/rick-roll.mp3'); // A classic annoying sound
        audio.loop = true;
        
        // Try to play audio, might need user interaction (the click on Yes counts)
        audio.play().catch(e => console.log("Audio block", e));

        // Randomly change background color for extra headache
        setInterval(() => {
            document.body.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        }, 100);
        
        // Shake the screen more
        document.body.style.animation = "shake 0.05s infinite";
    }
});
