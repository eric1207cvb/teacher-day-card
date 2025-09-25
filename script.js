// 顯示感謝功能
function showGratitude() {
    const gratitudeDisplay = document.getElementById('gratitudeDisplay');
    const gratitudeMessages = [
        '謝謝老師！',
        '老師辛苦了！',
        '感恩有您！',
        '老師最棒！',
        '愛您！'
    ];
    const gratitudeEmojis = ['🙏', '💖', '🌟', '🌸', '💕', '✨', '🌺', '💝'];
    
    // 清空之前的內容
    gratitudeDisplay.innerHTML = '';
    
    // 創建感謝訊息動畫
    gratitudeEmojis.forEach((emoji, index) => {
        setTimeout(() => {
            const gratitudeItem = document.createElement('div');
            gratitudeItem.className = 'gratitude-item';
            gratitudeItem.textContent = emoji;
            gratitudeDisplay.appendChild(gratitudeItem);
        }, index * 300);
    });
    
    // 2秒後顯示感謝文字
    setTimeout(() => {
        const messageDiv = document.createElement('div');
        messageDiv.style.fontSize = '1.8rem';
        messageDiv.style.color = '#e91e63';
        messageDiv.style.fontWeight = 'bold';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.marginTop = '20px';
        messageDiv.style.animation = 'fadeIn 1s ease-in';
        
        const randomMessage = gratitudeMessages[Math.floor(Math.random() * gratitudeMessages.length)];
        messageDiv.textContent = randomMessage;
        
        gratitudeDisplay.appendChild(messageDiv);
    }, 2400);
    
    // 創建全屏感謝特效
    createFullScreenGratitude();
}

// 創建全屏感謝特效
function createFullScreenGratitude() {
    const emojis = ['🙏', '💖', '🌟', '🌸', '💕', '✨', '🌺', '💝', '❤️', '🦋'];
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.position = 'fixed';
            emoji.style.fontSize = '2rem';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '999';
            emoji.style.left = Math.random() * window.innerWidth + 'px';
            emoji.style.top = '-50px';
            
            document.body.appendChild(emoji);
            
            emoji.animate([
                { 
                    transform: 'translateY(0px) rotate(0deg)', 
                    opacity: 0.8 
                },
                { 
                    transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, 
                    opacity: 0 
                }
            ], {
                duration: 4000 + Math.random() * 2000,
                easing: 'linear'
            }).onfinish = () => {
                emoji.remove();
            };
        }, i * 150);
    }
}

// 創建愛心特效
function createHeartEffect(x, y) {
    const hearts = ['💖', '💕', '💗', '💓', '💝'];
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.fontSize = '1.5rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            
            document.body.appendChild(heart);
            
            const angle = (i / 8) * 2 * Math.PI;
            const distance = 80 + Math.random() * 40;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            heart.animate([
                { 
                    transform: 'translate(0, 0) scale(1)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${endX}px, ${endY}px) scale(0)`, 
                    opacity: 0 
                }
            ], {
                duration: 1500 + Math.random() * 500,
                easing: 'ease-out'
            }).onfinish = () => {
                heart.remove();
            };
        }, i * 100);
    }
}

// 隨機愛心飄落
function createRandomHearts() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.fontSize = '1.5rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '998';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = '-50px';
    
    document.body.appendChild(heart);
    
    heart.animate([
        { 
            transform: 'translateY(0px) rotate(0deg)', 
            opacity: 0.7 
        },
        { 
            transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`, 
            opacity: 0 
        }
    ], {
        duration: 6000 + Math.random() * 2000,
        easing: 'linear'
    }).onfinish = () => {
        heart.remove();
    };
}

// 每4秒創建隨機愛心
setInterval(createRandomHearts, 4000);

// 點擊創建愛心特效
document.addEventListener('click', function(e) {
    if (e.target.tagName !== 'BUTTON') {
        createHeartEffect(e.pageX, e.pageY);
    }
});

// 照片點擊特效
document.addEventListener('DOMContentLoaded', function() {
    const photo = document.querySelector('.main-photo');
    if (photo) {
        photo.addEventListener('click', function(e) {
            // 創建特殊的星星特效
            createPhotoClickEffect(e.pageX, e.pageY);
        });
    }
});

// 照片點擊星星特效
function createPhotoClickEffect(x, y) {
    const sparkles = ['✨', '🌟', '💫', '⭐'];
    
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'absolute';
            sparkle.style.fontSize = '1.8rem';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            
            document.body.appendChild(sparkle);
            
            const angle = (i / 12) * 2 * Math.PI;
            const distance = 100 + Math.random() * 50;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            sparkle.animate([
                { 
                    transform: 'translate(0, 0) scale(1) rotate(0deg)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${endX}px, ${endY}px) scale(0) rotate(360deg)`, 
                    opacity: 0 
                }
            ], {
                duration: 1800,
                easing: 'ease-out'
            }).onfinish = () => {
                sparkle.remove();
            };
        }, i * 80);
    }
}

// 添加 fadeIn 動畫
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// 頁面載入動畫
window.addEventListener('load', function() {
    const elements = document.querySelectorAll('.photo-container, .message-card, .thank-btn');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 300 + 500);
    });
});/
/ 煙火效果
function createFireworks() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.position = 'fixed';
            firework.style.width = '4px';
            firework.style.height = '4px';
            firework.style.background = colors[Math.floor(Math.random() * colors.length)];
            firework.style.borderRadius = '50%';
            firework.style.pointerEvents = 'none';
            firework.style.zIndex = '1000';
            
            const startX = Math.random() * window.innerWidth;
            const startY = window.innerHeight;
            const endX = startX + (Math.random() - 0.5) * 400;
            const endY = Math.random() * window.innerHeight * 0.5;
            
            firework.style.left = startX + 'px';
            firework.style.top = startY + 'px';
            
            document.body.appendChild(firework);
            
            // 上升階段
            firework.animate([
                { 
                    transform: `translate(0, 0) scale(1)`,
                    opacity: 1
                },
                { 
                    transform: `translate(${endX - startX}px, ${endY - startY}px) scale(2)`,
                    opacity: 1
                }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => {
                // 爆炸階段
                createFireworkExplosion(endX, endY, colors[Math.floor(Math.random() * colors.length)]);
                firework.remove();
            };
        }, i * 100);
    }
}

// 煙火爆炸效果
function createFireworkExplosion(x, y, color) {
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = color;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '999';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        document.body.appendChild(particle);
        
        const angle = (i / 15) * 2 * Math.PI;
        const distance = 100 + Math.random() * 100;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;
        
        particle.animate([
            { 
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            { 
                transform: `translate(${endX}px, ${endY}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1500,
            easing: 'ease-out'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

// 派對模式
function startParty() {
    // 改變背景顏色
    document.body.style.animation = 'partyBackground 0.5s ease infinite alternate';
    
    // 創建派對元素
    const partyEmojis = ['🎉', '🎊', '🎈', '🌟', '✨', '🎆', '🎇', '🎁', '🍰', '🎵'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.innerHTML = partyEmojis[Math.floor(Math.random() * partyEmojis.length)];
            emoji.style.position = 'fixed';
            emoji.style.fontSize = '2rem';
            emoji.style.pointerEvents = 'none';
            emoji.style.zIndex = '999';
            emoji.style.left = Math.random() * window.innerWidth + 'px';
            emoji.style.top = '-50px';
            
            document.body.appendChild(emoji);
            
            emoji.animate([
                { 
                    transform: 'translateY(0px) rotate(0deg) scale(1)',
                    opacity: 1
                },
                { 
                    transform: `translateY(${window.innerHeight + 100}px) rotate(720deg) scale(0.5)`,
                    opacity: 0
                }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'linear'
            }).onfinish = () => {
                emoji.remove();
            };
        }, i * 100);
    }
    
    // 5秒後恢復正常背景
    setTimeout(() => {
        document.body.style.animation = 'gradientShift 8s ease infinite';
    }, 5000);
}

// 添加派對背景動畫
const partyStyle = document.createElement('style');
partyStyle.textContent = `
    @keyframes partyBackground {
        0% { background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4); }
        25% { background: linear-gradient(45deg, #feca57, #ff9ff3, #54a0ff, #5f27cd); }
        50% { background: linear-gradient(45deg, #00d2d3, #ff9ff3, #54a0ff, #feca57); }
        75% { background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4); }
        100% { background: linear-gradient(45deg, #feca57, #ff9ff3, #54a0ff, #5f27cd); }
    }
`;
document.head.appendChild(partyStyle);

// 增強的隨機元素
function createEnhancedRandomElements() {
    const elements = ['💖', '🌟', '✨', '🎈', '🌈', '🦋', '🌸', '💫'];
    const element = document.createElement('div');
    element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
    element.style.position = 'fixed';
    element.style.fontSize = '1.5rem';
    element.style.pointerEvents = 'none';
    element.style.zIndex = '998';
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = '-50px';
    
    document.body.appendChild(element);
    
    element.animate([
        { 
            transform: 'translateY(0px) rotate(0deg) scale(1)',
            opacity: 0.8
        },
        { 
            transform: `translateY(${window.innerHeight + 100}px) rotate(360deg) scale(0.5)`,
            opacity: 0
        }
    ], {
        duration: 5000 + Math.random() * 3000,
        easing: 'linear'
    }).onfinish = () => {
        element.remove();
    };
}

// 每2秒創建隨機元素
setInterval(createEnhancedRandomElements, 2000);

// 增強的點擊效果
document.addEventListener('click', function(e) {
    if (e.target.tagName !== 'BUTTON') {
        // 創建彩色爆炸效果
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '8px';
            particle.style.height = '8px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            particle.style.left = e.pageX + 'px';
            particle.style.top = e.pageY + 'px';
            
            document.body.appendChild(particle);
            
            const angle = (i / 12) * 2 * Math.PI;
            const distance = 50 + Math.random() * 50;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            particle.animate([
                { 
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                { 
                    transform: `translate(${endX}px, ${endY}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => {
                particle.remove();
            };
        }
    }
});

// 滑鼠移動追蹤效果
let mouseTrail = [];
document.addEventListener('mousemove', function(e) {
    if (mouseTrail.length > 10) {
        const oldTrail = mouseTrail.shift();
        if (oldTrail && oldTrail.parentNode) {
            oldTrail.remove();
        }
    }
    
    const trail = document.createElement('div');
    trail.style.position = 'absolute';
    trail.style.width = '6px';
    trail.style.height = '6px';
    trail.style.background = '#ff9ff3';
    trail.style.borderRadius = '50%';
    trail.style.pointerEvents = 'none';
    trail.style.zIndex = '997';
    trail.style.left = e.pageX + 'px';
    trail.style.top = e.pageY + 'px';
    
    document.body.appendChild(trail);
    mouseTrail.push(trail);
    
    trail.animate([
        { opacity: 0.8, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(0)' }
    ], {
        duration: 1000,
        easing: 'ease-out'
    }).onfinish = () => {
        if (trail.parentNode) {
            trail.remove();
        }
    };
});