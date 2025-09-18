document.addEventListener('DOMContentLoaded', function() {
    // Loading screen logic
    const loadingScreen = document.getElementById('loading');
    const mainContent = document.getElementById('main-content');

    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            mainContent.style.display = 'block';
            // Trigger animation
            setTimeout(() => {
                mainContent.style.opacity = '1';
                mainContent.style.transform = 'translateY(0)';
            }, 100);
        }, 500); // Wait for fade out
    }, 1500); // Show loading for 1.5 seconds

    const surpriseBtn = document.getElementById('surprise-btn');
    const surpriseDiv = document.getElementById('surprise');
    const typedMessage = document.getElementById('typed-message');
    const timeLeft = document.getElementById('time-left');

    // Typing effect for the message
    const message = "Happy Birthday, Nainika(Nano)❤️! Tum sabse beautiful aur amazing person ho! Tum mujhe har pal bahut zyada khush karte ho! Tumhari smile mere life ko super bright aur happy bana deti hai! Tumhe infinite happiness, endless joy aur saare dreams true hone ki bohot bohot wishes! 🎉💖";
    let index = 0;
    function typeWriter() {
        if (index < message.length) {
            typedMessage.innerHTML += message.charAt(index);
            index++;
            setTimeout(typeWriter, 50);
        }
    }
    typeWriter();

    // Countdown to midnight
    function updateCountdown() {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        const diff = midnight - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        timeLeft.textContent = `${hours}h ${minutes}m ${seconds}s`;
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    surpriseBtn.addEventListener('click', function() {
        surpriseDiv.classList.toggle('show');
        if (surpriseDiv.classList.contains('show')) {
            surpriseBtn.textContent = 'Surprise Hide Karo';
        } else {
            surpriseBtn.textContent = 'Special Surprise ke liye Click karo!';
        }
    });

    // Add some confetti effect on load
    createConfetti();

    // Continuous floating hearts
    setInterval(createHeart, 2000);

    // Add click interactions for cartoon characters
    const cartoonBoy = document.querySelector('.cartoon-boy');
    const cartoonGirl = document.querySelector('.cartoon-girl');
    const partyPopper = document.querySelector('.party-popper');

    cartoonBoy.addEventListener('click', () => {
        createExtraConfetti();
        showMessage('Happy Birthday from your best friend! 🎉');
    });

    cartoonGirl.addEventListener('click', () => {
        createExtraConfetti();
        showMessage('MNK, you\'re amazing! 💖');
    });

    partyPopper.addEventListener('click', () => {
        createExtraConfetti();
        showMessage('Party time! 🎊');
    });

    function createConfetti() {
        const confettiContainer = document.createElement('div');
        confettiContainer.style.position = 'fixed';
        confettiContainer.style.top = '0';
        confettiContainer.style.left = '0';
        confettiContainer.style.width = '100%';
        confettiContainer.style.height = '100%';
        confettiContainer.style.pointerEvents = 'none';
        confettiContainer.style.zIndex = '1000';
        document.body.appendChild(confettiContainer);

        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = getRandomColor();
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animation = 'fall ' + (Math.random() * 3 + 2) + 's linear infinite';
            confettiContainer.appendChild(confetti);
        }

        setTimeout(() => {
            confettiContainer.remove();
        }, 5000);
    }

    function getRandomColor() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    function createExtraConfetti() {
        const extraConfetti = document.createElement('div');
        extraConfetti.style.position = 'fixed';
        extraConfetti.style.top = '0';
        extraConfetti.style.left = '0';
        extraConfetti.style.width = '100%';
        extraConfetti.style.height = '100%';
        extraConfetti.style.pointerEvents = 'none';
        extraConfetti.style.zIndex = '1000';
        document.body.appendChild(extraConfetti);

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '8px';
            confetti.style.height = '8px';
            confetti.style.background = getRandomColor();
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animation = 'fall ' + (Math.random() * 2 + 1) + 's linear infinite';
            extraConfetti.appendChild(confetti);
        }

        setTimeout(() => {
            extraConfetti.remove();
        }, 3000);
    }

    function showMessage(message) {
        // Remove existing message if any
        const existingMessage = document.querySelector('.popup-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = 'popup-message';
        messageDiv.textContent = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '50%';
        messageDiv.style.left = '50%';
        messageDiv.style.transform = 'translate(-50%, -50%)';
        messageDiv.style.background = 'rgba(102, 126, 234, 0.9)';
        messageDiv.style.color = 'white';
        messageDiv.style.padding = '20px 30px';
        messageDiv.style.borderRadius = '15px';
        messageDiv.style.fontSize = '1.2em';
        messageDiv.style.fontWeight = 'bold';
        messageDiv.style.zIndex = '2000';
        messageDiv.style.animation = 'popup 0.5s ease-out';

        document.body.appendChild(messageDiv);

        setTimeout(() => {
            messageDiv.style.animation = 'popdown 0.5s ease-in';
            setTimeout(() => {
                messageDiv.remove();
            }, 500);
        }, 2000);
    }
});

// Add CSS for confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh);
        }
    }
`;
document.head.appendChild(style);