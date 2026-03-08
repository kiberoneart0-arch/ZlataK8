// Анимация падающих лепестков
function createPetals() {
    const petalCount = 30;
    for (let i = 0; i < petalCount; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            petal.style.left = Math.random() * 100 + 'vw';
            petal.style.width = (Math.random() * 10 + 10) + 'px';
            petal.style.height = (Math.random() * 10 + 10) + 'px';
            petal.style.animationDuration = (Math.random() * 3 + 2) + 's';
            document.body.appendChild(petal);
            
            // Удаляем лепесток после анимации
            setTimeout(() => {
                petal.remove();
            }, 5000);
        }, i * 200);
    }
}

// Игра "Собери букет"
class FlowerGame {
    constructor() {
        this.score = 0;
        this.maxScore = 10;
        this.flowers = ['??', '??', '??', '??', '??', '??'];
        this.gameArea = document.getElementById('gameArea');
        this.flowersContainer = document.getElementById('flowersContainer');
        this.scoreElement = document.getElementById('score');
        this.restartBtn = document.getElementById('restartBtn');
        this.vase = document.getElementById('vase');
        
        this.init();
    }
    
    init() {
        this.restartBtn.addEventListener('click', () => this.restart());
        this.startGame();
    }
    
    startGame() {
        this.score = 0;
        this.updateScore();
        this.flowersContainer.innerHTML = '';
        this.restartBtn.classList.add('hidden');
        
        // Создаем цветы
        for (let i = 0; i < this.maxScore; i++) {
            this.createFlower();
        }
    }
    
    createFlower() {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        flower.textContent = this.flowers[Math.floor(Math.random() * this.flowers.length)];
        
        // Случайная позиция
        const left = Math.random() * 80 + 10; // 10-90%
        const top = Math.random() * 60 + 10;  // 10-70%
        
        flower.style.left = left + '%';
        flower.style.top = top + '%';
        flower.style.animationDelay = Math.random() * 2 + 's';
        
        flower.addEventListener('click', () => this.collectFlower(flower));
        
        this.flowersContainer.appendChild(flower);
    }
    
    collectFlower(flower) {
        // Анимация сбора
        const vaseRect = this.vase.getBoundingClientRect();
        const flowerRect = flower.getBoundingClientRect();
        
        flower.style.transition = 'all 0.5s ease';
        flower.style.left = (vaseRect.left - flowerRect.left + vaseRect.width/2) + 'px';
        flower.style.top = (vaseRect.top - flowerRect.top) + 'px';
        flower.style.transform = 'scale(0.5)';
        flower.style.opacity = '0';
        
        setTimeout(() => {
            flower.remove();
            this.score++;
            this.updateScore();
            
            if (this.score >= this.maxScore) {
                this.winGame();
            }
        }, 500);
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
    
    winGame() {
        setTimeout(() => {
            alert('?? Ура! Букет собран! Мама будет в восторге! ??');
            this.restartBtn.classList.remove('hidden');
        }, 300);
    }
    
    restart() {
        this.startGame();
    }
}

// Запуск при загрузке
document.addEventListener('DOMContentLoaded', () => {
    createPetals();
    new FlowerGame();
    
    // Повторяем лепестки каждые 5 секунд
    setInterval(createPetals, 5000);
});