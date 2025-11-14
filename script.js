document.addEventListener('DOMContentLoaded', function() {
    const heading = document.querySelector('h1');
    const body = document.body;
    const changeButton = document.getElementById('changeButton');
    const resetButton = document.getElementById('resetButton');
    
    const greetings = ['こんにちは', 'こんばんは', 'おはよう'];
    const backgrounds = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',  // こんにちは - 紫系
        'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',  // こんばんは - 暗い青系
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'   // おはよう - ピンク/オレンジ系
    ];
    let currentIndex = 0;
    
    function updateDisplay() {
        heading.textContent = greetings[currentIndex];
        body.style.background = backgrounds[currentIndex];
    }
    
    changeButton.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % greetings.length;
        updateDisplay();
    });
    
    resetButton.addEventListener('click', function() {
        currentIndex = 0;
        updateDisplay();
    });
});

