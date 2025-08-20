import { LearningModule, InteractiveElement } from '../types';

// Utility function to format currency in VND
const formatVND = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

// Enhanced learning modules with improved accessibility, error handling, and modern features
export const learningModules: LearningModule[] = [
  {
    id: 'financial-basics',
    title: 'Financial Basics for Teens',
    description: 'Master money management with engaging, interactive lessons and games!',
    icon: '💰',
    pointsReward: 250,
    requiredLevel: 1,
    image: 'https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&w=800',
    difficulty: 'beginner',
    completionCriteria: {
      lessonsRequired: 5,
      minimumQuizScore: 70
    },
    rewards: {
      title: 'Basic Financier',
      badge: '🎖️',
      virtualWallet: true,
      coins: { min: 200, max: 250 }
    },
    lessons: [
      {
        id: 'what-is-money',
        title: '💵 What is Money?',
        content: `
          <div class="lesson-container" role="main" aria-label="What is Money lesson">
            <div class="fun-header">
              <h2>🎉 Dive into the World of Money! 💰</h2>
              <p class="fun-intro">Explore what money is, its history, and how it works in our lives!</p>
            </div>

            <div class="visual-section">
              <div class="money-definition-card">
                <h3>🤔 What is Money?</h3>
                <div class="definition-box">
                  <p><strong>Money</strong> is a tool that simplifies:</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Buy items">🛒 <strong>Buying</strong> goods and services</li>
                    <li aria-label="Save money">💾 <strong>Saving</strong> for future goals</li>
                    <li aria-label="Give to others">🎁 <strong>Giving</strong> to help others</li>
                    <li aria-label="Measure value">📊 <strong>Measuring</strong> value of items</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="history-section">
              <h3>📜 History of Money</h3>
              <div class="timeline">
                <div class="timeline-item">
                  <span class="timeline-icon">🔄</span>
                  <p><strong>Barter System:</strong> Trading goods directly, like food for tools.</p>
                </div>
                <div class="timeline-item">
                  <span class="timeline-icon">🐚</span>
                  <p><strong>Early Money:</strong> Seashells, metals, and other valuables.</p>
                </div>
                <div class="timeline-item">
                  <span class="timeline-icon">🪙</span>
                  <p><strong>Coins & Paper:</strong> Invented in ancient China and spread worldwide.</p>
                </div>
                <div class="timeline-item">
                  <span class="timeline-icon">💳</span>
                  <p><strong>Modern Money:</strong> Digital currencies, cards, and e-wallets.</p>
                </div>
              </div>
            </div>

            <div class="interactive-section">
              <h3>🎮 Explore Types of Money!</h3>
              <div class="money-types-grid" role="grid" aria-label="Types of money grid">
                <button class="money-card cash-card" role="gridcell" aria-label="Cash Money - Physical bills and coins" onclick="showMoneyInfo('cash')">
                  <div class="money-icon">💵</div>
                  <h4>Cash Money</h4>
                  <p>Physical bills and coins!</p>
                  <div class="hover-info">
                    <p>💡 <strong>Fun Fact:</strong> Paper money started in China over 1,000 years ago!</p>
                  </div>
                </button>
                <button class="money-card digital-card" role="gridcell" aria-label="Digital Money - Money in apps and cards" onclick="showMoneyInfo('digital')">
                  <div class="money-icon">💳</div>
                  <h4>Digital Money</h4>
                  <p>Money in apps and cards!</p>
                  <div class="hover-info">
                    <p>💡 <strong>Fun Fact:</strong> Over 80% of money today is digital!</p>
                  </div>
                </button>
                <button class="money-card bank-card" role="gridcell" aria-label="Bank Money - Money in bank accounts" onclick="showMoneyInfo('bank')">
                  <div class="money-icon">🏦</div>
                  <h4>Bank Money</h4>
                  <p>Money in bank accounts!</p>
                  <div class="hover-info">
                    <p>💡 <strong>Fun Fact:</strong> Banks can grow your money with interest!</p>
                  </div>
                </button>
              </div>
            </div>

            <div class="video-section">
              <h3>📽️ Watch: If There Were No Money!</h3>
              <div class="video-player">
                <video controls aria-label="Animation about a world without money">
                  <source src="no-money-animation.mp4" type="video/mp4">
                  Your browser does not support the video tag.
                </video>
                <p class="video-caption">Imagine a world without money!</p>
              </div>
            </div>

            <div class="activity-section">
              <h3>🎯 Money Matching Game</h3>
              <div class="matching-game" role="region" aria-label="Money type matching game">
                <p>Match the money type to its use!</p>
                <div class="game-board" role="group">
                  <div class="match-item" data-type="cash" draggable="true" aria-label="Cash Money">💵 Cash</div>
                  <div class="match-item" data-type="digital" draggable="true" aria-label="Digital Money">💳 Digital</div>
                  <div class="match-item" data-type="bank" draggable="true" aria-label="Bank Money">🏦 Bank</div>
                  <div class="match-target" data-use="vending" aria-label="Vending Machines drop zone">Vending Machines</div>
                  <div class="match-target" data-use="online" aria-label="Online Shopping drop zone">Online Shopping</div>
                  <div class="match-target" data-use="savings" aria-label="Savings Account drop zone">Savings Account</div>
                </div>
                <div class="game-feedback" id="match-feedback" role="alert"></div>
                <div class="game-score" id="match-score">Score: 0/3</div>
                <button class="reset-game" onclick="resetMatchingGame()">Reset Game</button>
              </div>
            </div>

            <div class="fun-facts-section">
              <h3>🌟 Cool Money Facts!</h3>
              <div class="facts-carousel" role="region" aria-label="Money facts carousel">
                <div class="fact-card" role="article">
                  <div class="fact-icon">🐚</div>
                  <p>Ancient people used <strong>seashells</strong> as money!</p>
                </div>
                <div class="fact-card" role="article">
                  <div class="fact-icon">🧀</div>
                  <p><strong>Cheese</strong> was once used as currency!</p>
                </div>
                <div class="fact-card" role="article">
                  <div class="fact-icon">💎</div>
                  <p>A coin sold for <strong>${formatVND(18900000)}</strong>!</p>
                </div>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">💡</span>
                  <p>Money is a <strong>tool</strong> for exchanging value</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🔄</span>
                  <p>Money evolved from <strong>barter to digital</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🎯</span>
                  <p>Understanding money leads to <strong>smart decisions</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .fun-intro {
              font-size: 18px;
              margin-top: 10px;
              opacity: 0.9;
            }

            .visual-section, .history-section {
              margin: 30px 0;
            }

            .timeline {
              display: flex;
              flex-direction: column;
              gap: 15px;
            }

            .timeline-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            }

            .timeline-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .money-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .interactive-section {
              margin: 30px 0;
            }

            .money-types-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
              margin: 20px 0;
            }

            .money-card {
              background: white;
              border-radius: 15px;
              padding: 20px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              cursor: pointer;
              transition: all 0.3s ease;
              position: relative;
              overflow: hidden;
              border: none;
              font-size: 16px;
            }

            .money-card:hover, .money-card:focus {
              transform: translateY(-5px);
              box-shadow: 0 8px 25px rgba(0,0,0,0.15);
              outline: 2px solid var(--primary-color);
            }

            .cash-card { border-left: 5px solid var(--primary-color); }
            .digital-card { border-left: 5px solid var(--secondary-color); }
            .bank-card { border-left: 5px solid var(--accent-color); }

            .money-icon {
              font-size: 48px;
              margin-bottom: 10px;
            }

            .hover-info {
              position: absolute;
              bottom: 0;
              left: 0;
              right: 0;
              background: rgba(0,0,0,0.9);
              color: white;
              padding: 15px;
              transform: translateY(100%);
              transition: transform 0.3s ease;
            }

            .money-card:hover .hover-info, .money-card:focus .hover-info {
              transform: translateY(0);
            }

            .video-section {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .video-player video {
              width: 100%;
              max-height: 400px;
              border-radius: 10px;
              background: black;
            }

            .video-caption {
              text-align: center;
              margin-top: 10px;
              font-style: italic;
              color: var(--text-color);
            }

            .activity-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .game-board {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
              gap: 15px;
              margin-top: 20px;
            }

            .match-item, .match-target {
              background: white;
              padding: 15px;
              border-radius: 10px;
              text-align: center;
              cursor: grab;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              transition: transform 0.2s ease;
            }

            .match-item:hover, .match-target:hover,
            .match-item:focus, .match-target:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .match-target.drag-over {
              border: 2px dashed var(--primary-color);
              background: rgba(76, 175, 80, 0.1);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .game-score {
              margin-top: 10px;
              text-align: center;
              font-weight: bold;
            }

            .reset-game {
              margin-top: 10px;
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .fun-facts-section {
              margin: 30px 0;
            }

            .facts-carousel {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .fact-card {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 20px;
              border-radius: 15px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .fact-icon {
              font-size: 36px;
              margin-bottom: 10px;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .money-card,
            .high-contrast .fact-card,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .money-types-grid, .facts-carousel, .game-board {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .money-card, .match-item, .match-target {
                transition: none;
              }
              .hover-info {
                transform: none;
                position: static;
                background: transparent;
                color: inherit;
              }
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = \`game-feedback \${status}\`;
            }

            // Show money info with accessibility
            function showMoneyInfo(type) {
              const messages = {
                cash: 'Cash is physical money you can hold, like bills and coins!',
                digital: 'Digital money is stored electronically, like in mobile apps or cards!',
                bank: 'Bank money is safely stored in accounts and can grow with interest!'
              };
              const feedback = document.getElementById('match-feedback');
              if (feedback) updateLiveRegion(feedback, messages[type] || 'Unknown type', 'info');
            }

            // Reset matching game
            function resetMatchingGame() {
              const board = document.querySelector('.game-board');
              const items = document.querySelectorAll('.match-item');
              const targets = document.querySelectorAll('.match-target');
              const feedback = document.getElementById('match-feedback');
              const score = document.getElementById('match-score');
              items.forEach(item => board.appendChild(item));
              targets.forEach(target => target.innerHTML = '');
              if (feedback) updateLiveRegion(feedback, 'Game reset!', 'info');
              if (score) score.textContent = 'Score: 0/3';
              matchedCount = 0;
            }

            // Initialize drag-and-drop with error handling
            let matchedCount = 0;
            document.addEventListener('DOMContentLoaded', () => {
              const items = document.querySelectorAll('.match-item');
              const targets = document.querySelectorAll('.match-target');
              const feedback = document.getElementById('match-feedback');
              const score = document.getElementById('match-score');
              const correctMatches = {
                cash: 'vending',
                digital: 'online',
                bank: 'savings'
              };

              if (!feedback || !score) {
                console.error('Feedback or score element missing');
                return;
              }

              items.forEach(item => {
                item.addEventListener('dragstart', (e) => {
                  if (e.dataTransfer) {
                    e.dataTransfer.setData('text/plain', item.getAttribute('data-type'));
                  }
                });

                // Keyboard support
                item.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.setAttribute('aria-grabbed', 'true');
                  }
                });
              });

              targets.forEach(target => {
                target.addEventListener('dragover', (e) => {
                  e.preventDefault();
                  target.classList.add('drag-over');
                });

                target.addEventListener('dragleave', () => {
                  target.classList.remove('drag-over');
                });

                target.addEventListener('drop', (e) => {
                  e.preventDefault();
                  target.classList.remove('drag-over');
                  const type = e.dataTransfer?.getData('text/plain');
                  if (!type) return;

                  const item = document.querySelector(\`.match-item[data-type="\${type}"]\`);
                  if (!item) return;

                  if (correctMatches[type] === target.getAttribute('data-use')) {
                    target.appendChild(item);
                    matchedCount++;
                    score.textContent = \`Score: \${matchedCount}/3\`;
                    if (matchedCount === 3) {
                      updateLiveRegion(feedback, '🎉 Perfect! All matches are correct!', 'success');
                    } else {
                      updateLiveRegion(feedback, '✅ Correct match!', 'success');
                    }
                  } else {
                    updateLiveRegion(feedback, '❌ Try again! That match isn\\'t quite right.', 'error');
                  }
                });

                // Keyboard drop support
                target.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const grabbedItem = document.querySelector('.match-item[aria-grabbed="true"]');
                    if (grabbedItem) {
                      const type = grabbedItem.getAttribute('data-type');
                      if (correctMatches[type] === target.getAttribute('data-use')) {
                        target.appendChild(grabbedItem);
                        matchedCount++;
                        score.textContent = \`Score: \${matchedCount}/3\`;
                        grabbedItem.setAttribute('aria-grabbed', 'false');
                        if (matchedCount === 3) {
                          updateLiveRegion(feedback, '🎉 Perfect! All matches are correct!', 'success');
                        } else {
                          updateLiveRegion(feedback, '✅ Correct match!', 'success');
                        }
                      } else {
                        updateLiveRegion(feedback, '❌ Try again! That match isn\\'t quite right.', 'error');
                      }
                    }
                  }
                });
              });

              // Initialize high contrast mode
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.money-card').forEach(card => {
                  card.classList.add('high-contrast');
                });
              }
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 50,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'money-purpose',
              question: 'What is the main purpose of money?',
              options: [
                'To decorate your wallet',
                'To exchange for goods and services',
                'To make noise when you shake it',
                'To collect endlessly'
              ],
              correctAnswer: 1,
              explanation: 'Money is a tool for exchanging goods and services, saving, and giving!',
              points: 10
            },
            {
              id: 'money-types',
              question: 'Which is NOT a type of money?',
              options: [
                'Cash (bills and coins)',
                'Digital money (e-wallets)',
                'Bank money (accounts)',
                'Chocolate coins'
              ],
              correctAnswer: 3,
              explanation: 'Chocolate coins aren\'t real money! Cash, digital, and bank money are valid forms.',
              points: 10
            },
            {
              id: 'money-history',
              question: 'What did people use before modern money?',
              options: [
                'Seashells and valuable items',
                'Random rocks',
                'Tree leaves',
                'Nothing at all'
              ],
              correctAnswer: 0,
              explanation: 'Before coins and bills, people used seashells, metals, and other items as money!',
              points: 10
            },
            {
              id: 'money-evolution',
              question: 'What replaced bartering?',
              options: [
                'Credit cards',
                'Money as a medium of exchange',
                'Gift cards',
                'Online banking'
              ],
              correctAnswer: 1,
              explanation: 'Money replaced bartering to make trading easier and more efficient.',
              points: 10
            },
            {
              id: 'money-use',
              question: 'Which money type is best for online shopping?',
              options: [
                'Cash',
                'Coins',
                'Digital money',
                'Checks'
              ],
              correctAnswer: 2,
              explanation: 'Digital money, like cards or e-wallets, is ideal for online shopping.',
              points: 10
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'needs-vs-wants',
        title: '🤔 Needs vs Wants',
        content: `
          <div class="lesson-container" role="main" aria-label="Needs vs Wants lesson">
            <div class="fun-header">
              <h2>🎯 Needs vs Wants Quest! 🛒</h2>
              <p class="fun-intro">Learn to tell apart what you need from what you want!</p>
            </div>

            <div class="concept-explanation">
              <div class="needs-section">
                <div class="concept-card needs-card">
                  <h3>🏠 NEEDS - Must Haves!</h3>
                  <div class="concept-content">
                    <p><strong>Needs</strong> are essentials for survival and well-being.</p>
                    <div class="examples-grid" role="grid" aria-label="Needs examples">
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">🍎</span>
                        <p><strong>Food</strong><br>Nutrition for your body</p>
                      </div>
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">🏠</span>
                        <p><strong>Shelter</strong><br>A safe place to live</p>
                      </div>
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">👕</span>
                        <p><strong>Clothing</strong><br>Protection and warmth</p>
                      </div>
                      <div class="example-item need-item" role="gridcell">
                        <span class="example-icon">📚</span>
                        <p><strong>Education</strong><br>Knowledge for your future</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="wants-section">
                <div class="concept-card wants-card">
                  <h3>🎮 WANTS - Nice to Haves!</h3>
                  <div class="concept-content">
                    <p><strong>Wants</strong> are fun but not essential for living.</p>
                    <div class="examples-grid" role="grid" aria-label="Wants examples">
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">🎮</span>
                        <p><strong>Video Games</strong><br>Fun but not necessary</p>
                      </div>
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">👟</span>
                        <p><strong>Designer Shoes</strong><br>Stylish but optional</p>
                      </div>
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">🍕</span>
                        <p><strong>Pizza Daily</strong><br>Tasty but not a must</p>
                      </div>
                      <div class="example-item want-item" role="gridcell">
                        <span class="example-icon">📱</span>
                        <p><strong>Latest Phone</strong><br>Cool but not essential</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="interactive-game">
              <h3>🎯 Drag & Drop Challenge</h3>
              <p>Sort items into Needs or Wants!</p>
              <div class="sorting-game" role="region" aria-label="Needs vs Wants sorting game">
                <div class="items-to-sort" role="group">
                  <div class="sortable-item" data-type="need" draggable="true" aria-label="Milk - Need">🥛 Milk</div>
                  <div class="sortable-item" data-type="want" draggable="true" aria-label="Candy - Want">🍭 Candy</div>
                  <div class="sortable-item" data-type="need" draggable="true" aria-label="Medicine - Need">🏥 Medicine</div>
                  <div class="sortable-item" data-type="want" draggable="true" aria-label="Concert Ticket - Want">🎪 Concert Ticket</div>
                  <div class="sortable-item" data-type="need" draggable="true" aria-label="School Supplies - Need">✏️ School Supplies</div>
                  <div class="sortable-item" data-type="want" draggable="true" aria-label="Makeup - Want">💄 Makeup</div>
                </div>
                <div class="sorting-jars" role="group">
                  <div class="jar needs-jar">
                    <h4>🏠 NEEDS JAR</h4>
                    <div class="jar-content" id="needs-jar" data-category="need" role="region" aria-label="Needs drop zone"></div>
                  </div>
                  <div class="jar wants-jar">
                    <h4>🎮 WANTS JAR</h4>
                    <div class="jar-content" id="wants-jar" data-category="want" role="region" aria-label="Wants drop zone"></div>
                  </div>
                </div>
                <div class="game-feedback" id="sort-feedback" role="alert"></div>
                <div class="game-score" id="sort-score">Score: 0/6</div>
                <button class="reset-game" onclick="resetSortingGame()">Reset Game</button>
              </div>
            </div>

            <div class="scenario-game">
              <h3>🛍️ Scenario: What Would You Buy with ${formatVND(100000)}?</h3>
              <p>Choose wisely between needs and wants!</p>
              <div class="scenario-options" role="radiogroup" aria-label="Spending scenario options">
                <label>
                  <input type="radio" name="scenario" value="need" onclick="handleScenario('need')">
                  Buy school books (Need)
                </label>
                <label>
                  <input type="radio" name="scenario" value="want" onclick="handleScenario('want')">
                  Buy new video game (Want)
                </label>
              </div>
              <div class="scenario-feedback" id="scenario-feedback" role="alert"></div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🏠</span>
                  <p><strong>Needs</strong> are essential for survival</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🎮</span>
                  <p><strong>Wants</strong> are nice but optional</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🧠</span>
                  <p>Prioritize needs for <strong>smart spending</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .concept-explanation {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin: 30px 0;
            }

            .concept-card {
              padding: 25px;
              border-radius: 15px;
              color: white;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .needs-card {
              background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
            }

            .wants-card {
              background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
            }

            .examples-grid {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 10px;
              margin-top: 15px;
            }

            .example-item {
              background: rgba(255,255,255,0.1);
              padding: 10px;
              border-radius: 10px;
              text-align: center;
            }

            .example-icon {
              font-size: 24px;
              display: block;
            }

            .interactive-game {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .items-to-sort {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
              gap: 15px;
              margin-bottom: 20px;
            }

            .sortable-item {
              background: white;
              padding: 15px;
              border-radius: 10px;
              text-align: center;
              cursor: grab;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              transition: transform 0.2s ease;
            }

            .sortable-item:hover, .sortable-item:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .sorting-jars {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
            }

            .jar {
              background: rgba(255,255,255,0.5);
              padding: 20px;
              border-radius: 15px;
            }

            .jar-content {
              min-height: 200px;
              border: 2px dashed #ccc;
              border-radius: 10px;
              padding: 10px;
            }

            .jar-content.drag-over {
              border-color: var(--primary-color);
              background: rgba(76, 175, 80, 0.1);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .game-score {
              margin-top: 10px;
              text-align: center;
              font-weight: bold;
            }

            .reset-game {
              margin-top: 10px;
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .scenario-game {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .scenario-options {
              display: flex;
              flex-direction: column;
              gap: 10px;
            }

            .scenario-options label {
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .scenario-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
            }

            .scenario-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .scenario-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .concept-card,
            .high-contrast .jar,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .concept-explanation, .sorting-jars {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .sortable-item {
                transition: none;
              }
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = \`game-feedback \${status}\`;
            }

            // Reset sorting game
            function resetSortingGame() {
              const itemsContainer = document.querySelector('.items-to-sort');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('sort-feedback');
              const score = document.getElementById('sort-score');
              const items = document.querySelectorAll('.sortable-item');
              items.forEach(item => itemsContainer.appendChild(item));
              jars.forEach(target => target.innerHTML = '');
              if (feedback) updateLiveRegion(feedback, 'Game reset!', 'info');
              if (score) score.textContent = 'Score: 0/6';
              sortedCount = 0;
            }

            // Handle scenario choice
            function handleScenario(choice) {
              const feedback = document.getElementById('scenario-feedback');
              if (!feedback) return;
              if (choice === 'need') {
                feedback.textContent = 'Great choice! Prioritizing needs is smart spending.';
                feedback.className = 'scenario-feedback success';
              } else {
                feedback.textContent = 'Remember, wants are fun but needs come first!';
                feedback.className = 'scenario-feedback error';
              }
            }

            // Initialize drag-and-drop
            let sortedCount = 0;
            document.addEventListener('DOMContentLoaded', () => {
              const items = document.querySelectorAll('.sortable-item');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('sort-feedback');
              const score = document.getElementById('sort-score');

              if (!feedback || !score) {
                console.error('Feedback or score element missing');
                return;
              }

              items.forEach(item => {
                item.addEventListener('dragstart', (e) => {
                  if (e.dataTransfer) {
                    e.dataTransfer.setData('text/plain', item.getAttribute('data-type'));
                    e.dataTransfer.setData('text/item-id', item.getAttribute('aria-label'));
                  }
                });

                // Keyboard support
                item.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.setAttribute('aria-grabbed', 'true');
                  }
                });
              });

              jars.forEach(jar => {
                jar.addEventListener('dragover', (e) => {
                  e.preventDefault();
                  jar.classList.add('drag-over');
                });

                jar.addEventListener('dragleave', () => {
                  jar.classList.remove('drag-over');
                });

                jar.addEventListener('drop', (e) => {
                  e.preventDefault();
                  jar.classList.remove('drag-over');
                  const type = e.dataTransfer?.getData('text/plain');
                  if (!type) return;

                  const item = document.querySelector(\`.sortable-item[data-type="\${type}"]\`);
                  if (!item) return;

                  if (type === jar.getAttribute('data-category')) {
                    jar.appendChild(item);
                    sortedCount++;
                    score.textContent = \`Score: \${sortedCount}/6\`;
                    if (sortedCount === 6) {
                      updateLiveRegion(feedback, '🎉 All items sorted correctly!', 'success');
                    } else {
                      updateLiveRegion(feedback, '✅ Correct!', 'success');
                    }
                  } else {
                    updateLiveRegion(feedback, '❌ Wrong jar! Try again.', 'error');
                  }
                });

                // Keyboard drop support
                jar.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const grabbedItem = document.querySelector('.sortable-item[aria-grabbed="true"]');
                    if (grabbedItem) {
                      const type = grabbedItem.getAttribute('data-type');
                      if (type === jar.getAttribute('data-category')) {
                        jar.appendChild(grabbedItem);
                        sortedCount++;
                        score.textContent = \`Score: \${sortedCount}/6\`;
                        grabbedItem.setAttribute('aria-grabbed', 'false');
                        if (sortedCount === 6) {
                          updateLiveRegion(feedback, '🎉 All items sorted correctly!', 'success');
                        } else {
                          updateLiveRegion(feedback, '✅ Correct!', 'success');
                        }
                      } else {
                        updateLiveRegion(feedback, '❌ Wrong jar! Try again.', 'error');
                      }
                    }
                  }
                });
              });

              // High contrast mode
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.concept-card, .jar').forEach(el => {
                  el.classList.add('high-contrast');
                });
              }
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 30,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'needs-definition',
              question: 'What are needs?',
              options: [
                'Fun items',
                'Essentials for survival',
                'Expensive toys',
                'Optional gadgets'
              ],
              correctAnswer: 1,
              explanation: 'Needs are essentials like food, shelter, clothing, and education.',
              points: 6
            },
            {
              id: 'wants-definition',
              question: 'What are wants?',
              options: [
                'Must-haves for living',
                'Nice-to-haves that are optional',
                'Things you need daily',
                'School supplies'
              ],
              correctAnswer: 1,
              explanation: 'Wants are fun but not essential, like video games or designer shoes.',
              points: 6
            },
            {
              id: 'example-need',
              question: 'Which is a need?',
              options: [
                'Latest smartphone',
                'Food',
                'Video game',
                'Concert ticket'
              ],
              correctAnswer: 1,
              explanation: 'Food is a basic need for nutrition.',
              points: 6
            },
            {
              id: 'example-want',
              question: 'Which is a want?',
              options: [
                'Clothing',
                'Shelter',
                'Designer shoes',
                'Education'
              ],
              correctAnswer: 2,
              explanation: 'Designer shoes are stylish but not essential.',
              points: 6
            },
            {
              id: 'priority',
              question: 'What should you buy first?',
              options: [
                'Wants',
                'Needs',
                'Both at the same time',
                'Neither'
              ],
              correctAnswer: 1,
              explanation: 'Always prioritize needs over wants for responsible spending.',
              points: 6
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'saving-money',
        title: '💰 What is Saving?',
        content: `
          <div class="lesson-container" role="main" aria-label="What is Saving lesson">
            <div class="fun-header">
              <h2>🎉 Start Saving Smart! 💰</h2>
              <p class="fun-intro">Learn why saving is important and how to do it!</p>
            </div>

            <div class="concept-explanation">
              <div class="saving-definition-card">
                <h3>🤔 What is Saving?</h3>
                <div class="definition-box">
                  <p><strong>Saving</strong> means keeping some money aside instead of spending it all.</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Future goals">🎯 <strong>Future Goals:</strong> Like buying books or gifts</li>
                    <li aria-label="Emergencies">🚨 <strong>Emergencies:</strong> For unexpected needs</li>
                    <li aria-label="Growth">📈 <strong>Growth:</strong> Money can grow with interest</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="model-section">
              <h3>🛍️ The 3-Jar Saving Model</h3>
              <div class="jars-grid" role="grid" aria-label="3-Jar model">
                <div class="jar-card spend-jar" role="gridcell">
                  <div class="jar-icon">🛒</div>
                  <h4>Spend</h4>
                  <p>For daily needs and wants</p>
                </div>
                <div class="jar-card save-jar" role="gridcell">
                  <div class="jar-icon">💰</div>
                  <h4>Save</h4>
                  <p>For future goals</p>
                </div>
                <div class="jar-card give-jar" role="gridcell">
                  <div class="jar-icon">🎁</div>
                  <h4>Give</h4>
                  <p>To help others</p>
                </div>
              </div>
            </div>

            <div class="activity-section">
              <h3>🎨 Draw Your Savings Jar</h3>
              <p>Imagine and "draw" your savings goal!</p>
              <div class="drawing-tool" role="region" aria-label="Savings jar drawing tool">
                <canvas id="savings-canvas" width="300" height="300" aria-label="Draw your savings jar here"></canvas>
                <div class="tool-controls">
                  <button onclick="clearCanvas()">Clear</button>
                  <button onclick="saveDrawing()">Save Drawing</button>
                </div>
              </div>
            </div>

            <div class="math-activity">
              <h3>🧮 Math Challenge</h3>
              <p>If you save ${formatVND(10000)} each week, how much in 1 month (4 weeks)?</p>
              <input type="number" id="math-input" aria-label="Enter your answer">
              <button onclick="checkMath()">Check Answer</button>
              <div class="math-feedback" id="math-feedback" role="alert"></div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">💡</span>
                  <p>Saving is <strong>keeping money</strong> for later</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🛒</span>
                  <p>Use 3 jars: <strong>Spend, Save, Give</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">📈</span>
                  <p>Set <strong>goals</strong> to save effectively</p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .concept-explanation {
              margin: 30px 0;
            }

            .saving-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .model-section {
              margin: 30px 0;
            }

            .jars-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .jar-card {
              background: white;
              border-radius: 15px;
              padding: 20px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              transition: all 0.3s ease;
            }

            .jar-card:hover, .jar-card:focus {
              transform: translateY(-5px);
              box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            }

            .spend-jar { border-left: 5px solid var(--accent-color); }
            .save-jar { border-left: 5px solid var(--primary-color); }
            .give-jar { border-left: 5px solid var(--secondary-color); }

            .jar-icon {
              font-size: 48px;
              margin-bottom: 10px;
            }

            .activity-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            #savings-canvas {
              border: 2px solid #ccc;
              background: white;
              cursor: crosshair;
            }

            .tool-controls {
              margin-top: 10px;
              display: flex;
              gap: 10px;
            }

            .tool-controls button {
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .math-activity {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              text-align: center;
            }

            .math-activity input {
              margin: 10px;
              padding: 10px;
              width: 100px;
            }

            .math-activity button {
              padding: 10px 20px;
              background: var(--primary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .math-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
            }

            .math-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .math-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .jar-card,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .jars-grid {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .jar-card {
                transition: none;
              }
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = \`math-feedback \${status}\`;
            }

            // Clear canvas
            function clearCanvas() {
              const canvas = document.getElementById('savings-canvas');
              const ctx = canvas.getContext('2d');
              ctx.clearRect(0, 0, canvas.width, canvas.height);
            }

            // Save drawing (simulate with localStorage base64)
            function saveDrawing() {
              const canvas = document.getElementById('savings-canvas');
              localStorage.setItem('savingsDrawing', canvas.toDataURL());
              alert('Drawing saved!');
            }

            // Check math answer
            function checkMath() {
              const input = document.getElementById('math-input');
              const feedback = document.getElementById('math-feedback');
              if (!input || !feedback) return;
              const answer = parseInt(input.value);
              if (answer === 40000) {
                updateLiveRegion(feedback, '✅ Correct! ${formatVND(40000)} in 1 month.', 'success');
              } else {
                updateLiveRegion(feedback, '❌ Try again! Hint: 10,000 x 4 = ?', 'error');
              }
            }

            // Initialize canvas drawing
            document.addEventListener('DOMContentLoaded', () => {
              const canvas = document.getElementById('savings-canvas');
              if (!canvas) return;
              const ctx = canvas.getContext('2d');
              let drawing = false;

              canvas.addEventListener('mousedown', () => drawing = true);
              canvas.addEventListener('mouseup', () => drawing = false);
              canvas.addEventListener('mousemove', (e) => {
                if (drawing) {
                  ctx.lineTo(e.offsetX, e.offsetY);
                  ctx.stroke();
                }
              });

              // Touch support
              canvas.addEventListener('touchstart', () => drawing = true);
              canvas.addEventListener('touchend', () => drawing = false);
              canvas.addEventListener('touchmove', (e) => {
                if (drawing) {
                  const touch = e.touches[0];
                  const rect = canvas.getBoundingClientRect();
                  ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
                  ctx.stroke();
                }
              });

              // Load saved drawing if exists
              const saved = localStorage.getItem('savingsDrawing');
              if (saved) {
                const img = new Image();
                img.src = saved;
                img.onload = () => ctx.drawImage(img, 0, 0);
              }

              // High contrast
              if (document.body.classList.contains('high-contrast')) {
                canvas.style.border = '2px solid #fff';
                canvas.style.background = '#1a1a1a';
              }
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 40,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'saving-definition',
              question: 'What is saving?',
              options: [
                'Spending all money',
                'Keeping some money aside',
                'Giving away money',
                'Borrowing money'
              ],
              correctAnswer: 1,
              explanation: 'Saving means not spending all your money and keeping some for later.',
              points: 8
            },
            {
              id: 'saving-importance',
              question: 'Why is saving important?',
              options: [
                'To spend more',
                'For future goals and emergencies',
                'To lose money',
                'To hide money'
              ],
              correctAnswer: 1,
              explanation: 'Saving helps achieve goals and handle unexpected needs.',
              points: 8
            },
            {
              id: '3-jar-model',
              question: 'What are the 3 jars in the saving model?',
              options: [
                'Spend, Save, Eat',
                'Spend, Save, Give',
                'Buy, Sell, Trade',
                'Need, Want, Borrow'
              ],
              correctAnswer: 1,
              explanation: 'The 3 jars are for spending, saving, and giving.',
              points: 8
            },
            {
              id: 'saving-goal',
              question: 'What is a good saving goal?',
              options: [
                'Buy candy every day',
                'Buy books or gifts',
                'Spend on games only',
                'Give all money away'
              ],
              correctAnswer: 1,
              explanation: 'Good goals include buying books or saving for gifts.',
              points: 8
            },
            {
              id: 'math-saving',
              question: 'If you save 10,000 VND per week, how much in 4 weeks?',
              options: [
                '20,000 VND',
                '30,000 VND',
                '40,000 VND',
                '50,000 VND'
              ],
              correctAnswer: 2,
              explanation: '10,000 x 4 = 40,000 VND.',
              points: 8
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'budgeting',
        title: '📊 Personal Budgeting',
        content: `
          <div class="lesson-container" role="main" aria-label="Personal Budgeting lesson">
            <div class="fun-header">
              <h2>🎉 Master Your Money Plan! 📊</h2>
              <p class="fun-intro">Learn how to budget your pocket money wisely!</p>
            </div>

            <div class="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="5">
              <div class="progress-fill" style="width: 0%"></div>
              <span class="progress-text">Lessons Completed: 0/5</span>
            </div>

            <div class="visual-section">
              <div class="budget-definition-card">
                <h3>🤔 What is Budgeting?</h3>
                <div class="definition-box">
                  <p><strong>Budgeting</strong> is planning how to spend, save, and give your money.</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Track money">📈 <strong>Track</strong> income and expenses</li>
                    <li aria-label="Make decisions">🧠 <strong>Make smart</strong> choices</li>
                    <li aria-label="Achieve goals">🎯 <strong>Achieve</strong> financial goals</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="rule-section">
              <h3>🔢 The 50/30/20 Rule</h3>
              <div class="rule-grid" role="grid" aria-label="50/30/20 rule breakdown">
                <div class="rule-card needs-rule" role="gridcell">
                  <div class="rule-icon">🏠</div>
                  <h4>50% Needs</h4>
                  <p>Essentials like food and school</p>
                </div>
                <div class="rule-card wants-rule" role="gridcell">
                  <div class="rule-icon">🎮</div>
                  <h4>30% Wants</h4>
                  <p>Fun things like toys</p>
                </div>
                <div class="rule-card savings-rule" role="gridcell">
                  <div class="rule-icon">💰</div>
                  <h4>20% Savings</h4>
                  <p>For future goals</p>
                </div>
              </div>
              <p class="example">Example: With ${formatVND(100000)}/week - ${formatVND(50000)} needs, ${formatVND(30000)} wants, ${formatVND(20000)} savings.</p>
            </div>

            <div class="interactive-section">
              <h3>🎮 Budget Jar Challenge</h3>
              <p>Drag money into the right jars based on the 50/30/20 rule!</p>
              <div class="budget-game" role="region" aria-label="Budget jar game">
                <div class="money-pile" role="group">
                  <div class="money-item" data-amount="50000" draggable="true" aria-label="50,000 VND">💵 ${formatVND(50000)}</div>
                  <div class="money-item" data-amount="30000" draggable="true" aria-label="30,000 VND">💵 ${formatVND(30000)}</div>
                  <div class="money-item" data-amount="20000" draggable="true" aria-label="20,000 VND">💵 ${formatVND(20000)}</div>
                </div>
                <div class="budget-jars" role="group">
                  <div class="jar needs-jar">
                    <h4>🏠 Needs (50%)</h4>
                    <div class="jar-content" data-category="needs" role="region" aria-label="Needs jar drop zone"></div>
                  </div>
                  <div class="jar wants-jar">
                    <h4>🎮 Wants (30%)</h4>
                    <div class="jar-content" data-category="wants" role="region" aria-label="Wants jar drop zone"></div>
                  </div>
                  <div class="jar savings-jar">
                    <h4>💰 Savings (20%)</h4>
                    <div class="jar-content" data-category="savings" role="region" aria-label="Savings jar drop zone"></div>
                  </div>
                </div>
                <div class="game-feedback" id="budget-feedback" role="alert"></div>
                <div class="game-score" id="budget-score">Score: 0/3</div>
                <button class="reset-game" onclick="resetBudgetGame()">Reset Game</button>
              </div>
            </div>

            <div class="balance-game">
              <h3>⚖️ Balance Your Spending</h3>
              <p>Adjust sliders to balance your budget for ${formatVND(100000)}.</p>
              <div class="sliders">
                <label>Needs: <input type="range" min="0" max="100000" step="1000" id="needs-slider" oninput="updateBalance()"></label>
                <label>Wants: <input type="range" min="0" max="100000" step="1000" id="wants-slider" oninput="updateBalance()"></label>
                <label>Savings: <input type="range" min="0" max="100000" step="1000" id="savings-slider" oninput="updateBalance()"></label>
              </div>
              <div class="balance-feedback" id="balance-feedback">Total: ${formatVND(0)}</div>
            </div>

            <div class="tips-section">
              <h3>💡 Budgeting Tips</h3>
              <div class="tips-grid" role="list">
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">📝</span>
                  <p>Track every expense</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">🧐</span>
                  <p>Review monthly</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">🎯</span>
                  <p>Set clear goals</p>
                </div>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">📊</span>
                  <p>Budgeting is <strong>planning</strong> your money</p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🔢</span>
                  <p>Use 50/30/20 rule for <strong>balance</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🧠</span>
                  <p>Track and adjust for <strong>success</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --accent-color: #FF9800;
              --text-color: #333;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .progress-bar {
              background: #eee;
              border-radius: 10px;
              height: 20px;
              margin: 20px 0;
              position: relative;
              overflow: hidden;
            }

            .progress-fill {
              background: var(--primary-color);
              height: 100%;
              transition: width 0.5s ease;
            }

            .progress-text {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              color: #fff;
              font-weight: bold;
            }

            .visual-section {
              margin: 30px 0;
            }

            .budget-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .rule-section {
              margin: 30px 0;
            }

            .rule-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .rule-card {
              background: white;
              border-radius: 15px;
              padding: 20px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
              transition: all 0.3s ease;
            }

            .rule-card:hover, .rule-card:focus {
              transform: translateY(-5px);
              box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            }

            .needs-rule { border-left: 5px solid var(--primary-color); }
            .wants-rule { border-left: 5px solid var(--accent-color); }
            .savings-rule { border-left: 5px solid var(--secondary-color); }

            .rule-icon {
              font-size: 48px;
              margin-bottom: 10px;
            }

            .example {
              text-align: center;
              margin-top: 20px;
              font-style: italic;
            }

            .interactive-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .money-pile {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
              gap: 15px;
              margin-bottom: 20px;
            }

            .money-item {
              background: white;
              padding: 15px;
              border-radius: 10px;
              text-align: center;
              cursor: grab;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              transition: transform 0.2s ease;
            }

            .money-item:hover, .money-item:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .budget-jars {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 20px;
            }

            .jar {
              background: rgba(255,255,255,0.5);
              padding: 20px;
              border-radius: 15px;
            }

            .jar-content {
              min-height: 100px;
              border: 2px dashed #ccc;
              border-radius: 10px;
              padding: 10px;
            }

            .jar-content.drag-over {
              border-color: var(--primary-color);
              background: rgba(76, 175, 80, 0.1);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .game-score {
              margin-top: 10px;
              text-align: center;
              font-weight: bold;
            }

            .reset-game {
              margin-top: 10px;
              padding: 10px 20px;
              background: var(--secondary-color);
              color: white;
              border: none;
              border-radius: 5px;
              cursor: pointer;
            }

            .balance-game {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .sliders {
              display: flex;
              flex-direction: column;
              gap: 15px;
            }

            .sliders label {
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .sliders input[type="range"] {
              flex: 1;
            }

            .balance-feedback {
              margin-top: 15px;
              text-align: center;
              font-weight: bold;
            }

            .balance-feedback.balanced {
              color: var(--primary-color);
            }

            .balance-feedback.over {
              color: #f44336;
            }

            .tips-section {
              margin: 30px 0;
            }

            .tips-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .tip-card {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 20px;
              border-radius: 15px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .tip-icon {
              font-size: 32px;
              display: block;
              margin-bottom: 10px;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .budget-definition-card, .high-contrast .tip-card, .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .rule-grid, .budget-jars, .tips-grid {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .progress-fill, .rule-card, .money-item {
                transition: none;
              }
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = \`game-feedback \${status}\`;
            }

            // Reset budget game
            function resetBudgetGame() {
              const pile = document.querySelector('.money-pile');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('budget-feedback');
              const score = document.getElementById('budget-score');
              const items = document.querySelectorAll('.money-item');
              items.forEach(item => pile.appendChild(item));
              jars.forEach(jar => jar.innerHTML = '');
              if (feedback) updateLiveRegion(feedback, 'Game reset!', 'info');
              if (score) score.textContent = 'Score: 0/3';
              budgetedCount = 0;
            }

            // Update balance
            function updateBalance() {
              const needs = document.getElementById('needs-slider').value;
              const wants = document.getElementById('wants-slider').value;
              const savings = document.getElementById('savings-slider').value;
              const total = parseInt(needs) + parseInt(wants) + parseInt(savings);
              const feedback = document.getElementById('balance-feedback');
              feedback.textContent = \`Total: \${formatVND(total)}\`;
              if (total === 100000) {
                feedback.className = 'balance-feedback balanced';
                feedback.textContent += ' - Perfect balance!';
              } else if (total > 100000) {
                feedback.className = 'balance-feedback over';
                feedback.textContent += ' - Over budget!';
              } else {
                feedback.className = 'balance-feedback';
              }
            }

            // Initialize drag-and-drop
            let budgetedCount = 0;
            document.addEventListener('DOMContentLoaded', () => {
              const items = document.querySelectorAll('.money-item');
              const jars = document.querySelectorAll('.jar-content');
              const feedback = document.getElementById('budget-feedback');
              const score = document.getElementById('budget-score');
              const correctAllocations = {
                50000: 'needs',
                30000: 'wants',
                20000: 'savings'
              };

              if (!feedback || !score) {
                console.error('Feedback or score element missing');
                return;
              }

              items.forEach(item => {
                item.addEventListener('dragstart', (e) => {
                  if (e.dataTransfer) {
                    e.dataTransfer.setData('text/plain', item.getAttribute('data-amount'));
                  }
                });

                item.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    item.setAttribute('aria-grabbed', 'true');
                  }
                });
              });

              jars.forEach(jar => {
                jar.addEventListener('dragover', (e) => {
                  e.preventDefault();
                  jar.classList.add('drag-over');
                });

                jar.addEventListener('dragleave', () => {
                  jar.classList.remove('drag-over');
                });

                jar.addEventListener('drop', (e) => {
                  e.preventDefault();
                  jar.classList.remove('drag-over');
                  const amount = e.dataTransfer?.getData('text/plain');
                  if (!amount) return;

                  const item = document.querySelector(\`.money-item[data-amount="\${amount}"]\`);
                  if (!item) return;

                  if (correctAllocations[amount] === jar.getAttribute('data-category')) {
                    jar.appendChild(item);
                    budgetedCount++;
                    score.textContent = \`Score: \${budgetedCount}/3\`;
                    if (budgetedCount === 3) {
                      updateLiveRegion(feedback, '🎉 Budget balanced perfectly!', 'success');
                    } else {
                      updateLiveRegion(feedback, '✅ Good allocation!', 'success');
                    }
                  } else {
                    updateLiveRegion(feedback, '❌ Wrong jar! Check the rule.', 'error');
                  }
                });

                jar.addEventListener('keydown', (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const grabbedItem = document.querySelector('.money-item[aria-grabbed="true"]');
                    if (grabbedItem) {
                      const amount = grabbedItem.getAttribute('data-amount');
                      if (correctAllocations[amount] === jar.getAttribute('data-category')) {
                        jar.appendChild(grabbedItem);
                        budgetedCount++;
                        score.textContent = \`Score: \${budgetedCount}/3\`;
                        grabbedItem.setAttribute('aria-grabbed', 'false');
                        if (budgetedCount === 3) {
                          updateLiveRegion(feedback, '🎉 Budget balanced perfectly!', 'success');
                        } else {
                          updateLiveRegion(feedback, '✅ Good allocation!', 'success');
                        }
                      } else {
                        updateLiveRegion(feedback, '❌ Wrong jar! Check the rule.', 'error');
                      }
                    }
                  }
                });
              });

              // Load progress
              const progress = JSON.parse(localStorage.getItem('progressTracker') || '{}');
              const completed = progress['financial-basics']?.completedLessons || 0;
              const progressFill = document.querySelector('.progress-fill');
              const progressText = document.querySelector('.progress-text');
              if (progressFill && progressText) {
                progressFill.style.width = \`\${(completed / 5) * 100}%\`;
                progressText.textContent = \`Lessons Completed: \${completed}/5\`;
              }

              // High contrast
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.rule-card').forEach(card => {
                  card.classList.add('high-contrast');
                });
              }
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 50,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'budget-definition',
              question: 'What is a budget?',
              options: [
                'A way to spend all your money',
                'A plan for managing money',
                'A type of bank account',
                'A way to borrow money'
              ],
              correctAnswer: 1,
              explanation: 'A budget is a plan to manage your income, spending, and savings.',
              points: 10
            },
            {
              id: 'budget-purpose',
              question: 'Why is budgeting important?',
              options: [
                'To spend more on wants',
                'To track and control money',
                'To give money away',
                'To hide your money'
              ],
              correctAnswer: 1,
              explanation: 'Budgeting helps you track and control your money for smart decisions.',
              points: 10
            },
            {
              id: 'budget-rule',
              question: 'What is the 50/30/20 rule?',
              options: [
                '50% wants, 30% needs, 20% savings',
                '50% needs, 30% wants, 20% savings',
                '50% savings, 30% needs, 20% wants',
                '50% needs, 30% savings, 20% wants'
              ],
              correctAnswer: 1,
              explanation: 'The 50/30/20 rule allocates 50% to needs, 30% to wants, and 20% to savings.',
              points: 10
            },
            {
              id: 'budget-tracking',
              question: 'What should you track in a budget?',
              options: [
                'Only your wants',
                'Income and expenses',
                'Only your savings',
                'Nothing'
              ],
              correctAnswer: 1,
              explanation: 'Track both income and expenses to stay in control.',
              points: 10
            },
            {
              id: 'budget-adjust',
              question: 'How often should you adjust your budget?',
              options: [
                'Never',
                'Monthly',
                'Once a year',
                'Every day'
              ],
              correctAnswer: 1,
              explanation: 'Adjust your budget monthly to reflect changes in income or expenses.',
              points: 10
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      },
      {
        id: 'making-money',
        title: '💼 Where Does Money Come From?',
        content: `
          <div class="lesson-container" role="main" aria-label="Where Does Money Come From lesson">
            <div class="fun-header">
              <h2>🎉 Earn Your Way to Success! 💼</h2>
              <p class="fun-intro">Discover how money is earned through work and effort!</p>
            </div>

            <div class="progress-bar" role="progressbar" aria-valuenow="0" aria-valuemin="0" aria-valuemax="5">
              <div class="progress-fill" style="width: 0%"></div>
              <span class="progress-text">Lessons Completed: 0/5</span>
            </div>

            <div class="visual-section">
              <div class="earning-definition-card">
                <h3>🤔 Where Does Money Come From?</h3>
                <div class="definition-box">
                  <p><strong>Money</strong> comes from:</p>
                  <ul class="fun-list" role="list">
                    <li aria-label="Work">🔨 <strong>Work:</strong> Jobs and chores</li>
                    <li aria-label="Helping">🤝 <strong>Helping Others:</strong> Like babysitting</li>
                    <li aria-label="Learning">📚 <strong>Learning:</strong> Rewards for good grades</li>
                    <li aria-label="Being Given">🎁 <strong>Being Given:</strong> Allowances or gifts</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="interactive-section">
              <h3>🎮 Roleplay Earning Game</h3>
              <p>Choose a task, earn money, then decide to spend or save!</p>
              <div class="roleplay-game" role="region" aria-label="Roleplay earning game">
                <div class="tasks" role="group">
                  <button class="task-button" data-task="dishes" data-earn="10" onclick="performTask('dishes')">🧽 Wash Dishes (+10 coins)</button>
                  <button class="task-button" data-task="homework" data-earn="20" onclick="performTask('homework')">📚 Do Homework (+20 coins)</button>
                  <button class="task-button" data-task="help" data-earn="15" onclick="performTask('help')">🤝 Help Friend (+15 coins)</button>
                </div>
                <div class="earned-coins" id="earned-coins">Earned: 0 coins</div>
                <div class="decision">
                  <button onclick="decide('spend')">Spend</button>
                  <button onclick="decide('save')">Save</button>
                </div>
                <div class="game-feedback" id="roleplay-feedback" role="alert"></div>
              </div>
            </div>

            <div class="video-section">
              <h3>📽️ Watch: Teens Earning Money!</h3>
              <div class="video-player">
                <video controls aria-label="Animation about teens earning money" loading="lazy">
                  <source src="earning-animation.mp4" type="video/mp4">
                  <p>Your browser does not support the video tag. Please try another browser.</p>
                </video>
                <p class="video-caption">See how teens can earn their own money!</p>
              </div>
            </div>

            <div class="earning-tips">
              <h3>💡 Earning Tips for Teens</h3>
              <div class="tips-grid" role="list">
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">🔍</span>
                  <h4>Find Your Skills</h4>
                  <p>Use what you’re good at, like tutoring!</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">📢</span>
                  <h4>Advertise</h4>
                  <p>Tell friends or post flyers for jobs!</p>
                </div>
                <div class="tip-card" role="listitem">
                  <span class="tip-icon">💪</span>
                  <h4>Work Hard</h4>
                  <p>Be reliable to get more opportunities.</p>
                </div>
              </div>
            </div>

            <div class="key-takeaways">
              <h3>🎯 Key Takeaways</h3>
              <div class="takeaway-grid" role="list">
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">💼</span>
                  <p>Money comes from <strong>work and effort</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🤝</span>
                  <p>Earn by <strong>helping and learning</strong></p>
                </div>
                <div class="takeaway-item" role="listitem">
                  <span class="takeaway-icon">🧠</span>
                  <p>Decide wisely: <strong>spend or save</strong></p>
                </div>
              </div>
            </div>
          </div>

          <style>
            :root {
              --primary-color: #4CAF50;
              --secondary-color: #2196F3;
              --bg-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            .lesson-container {
              max-width: 900px;
              margin: 0 auto;
              padding: 20px;
              font-family: 'Arial', sans-serif;
              background: #f9f9f9;
            }

            .fun-header {
              text-align: center;
              background: var(--bg-gradient);
              color: white;
              padding: 30px;
              border-radius: 20px;
              margin-bottom: 30px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .progress-bar {
              background: #eee;
              border-radius: 10px;
              height: 20px;
              margin: 20px 0;
              position: relative;
              overflow: hidden;
            }

            .progress-fill {
              background: var(--primary-color);
              height: 100%;
              transition: width 0.5s ease;
            }

            .progress-text {
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              color: #fff;
              font-weight: bold;
            }

            .visual-section {
              margin: 30px 0;
            }

            .earning-definition-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .definition-box {
              background: rgba(255,255,255,0.1);
              padding: 20px;
              border-radius: 10px;
              margin-top: 15px;
            }

            .fun-list {
              list-style: none;
              padding: 0;
            }

            .fun-list li {
              padding: 10px 0;
              font-size: 16px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .interactive-section {
              background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .tasks {
              display: flex;
              flex-wrap: wrap;
              gap: 15px;
              margin-bottom: 20px;
            }

            .task-button {
              padding: 15px;
              background: white;
              border-radius: 10px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
              cursor: pointer;
              transition: transform 0.2s ease;
            }

            .task-button:hover, .task-button:focus {
              transform: scale(1.05);
              outline: 2px solid var(--primary-color);
            }

            .earned-coins {
              text-align: center;
              font-weight: bold;
              margin-bottom: 10px;
            }

            .decision {
              display: flex;
              justify-content: center;
              gap: 20px;
            }

            .decision button {
              padding: 10px 20px;
              border-radius: 5px;
              cursor: pointer;
              color: white;
            }

            .decision button:first-child {
              background: var(--accent-color);
            }

            .decision button:last-child {
              background: var(--primary-color);
            }

            .game-feedback {
              margin-top: 15px;
              padding: 10px;
              border-radius: 10px;
              text-align: center;
              transition: all 0.3s ease;
            }

            .game-feedback.success {
              background: rgba(76, 175, 80, 0.2);
              color: var(--primary-color);
            }

            .game-feedback.error {
              background: rgba(244, 67, 54, 0.2);
              color: #f44336;
            }

            .video-section {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 25px;
              border-radius: 15px;
              margin: 30px 0;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .video-player video {
              width: 100%;
              max-height: 400px;
              border-radius: 10px;
              background: black;
            }

            .video-caption {
              text-align: center;
              margin-top: 10px;
              font-style: italic;
              color: var(--text-color);
            }

            .earning-tips {
              margin: 30px 0;
            }

            .tips-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
              gap: 20px;
            }

            .tip-card {
              background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
              padding: 20px;
              border-radius: 15px;
              text-align: center;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .tip-icon {
              font-size: 32px;
              display: block;
              margin-bottom: 10px;
            }

            .key-takeaways {
              background: var(--bg-gradient);
              color: white;
              padding: 25px;
              border-radius: 15px;
              box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            }

            .takeaway-grid {
              display: grid;
              gap: 15px;
              margin-top: 20px;
            }

            .takeaway-item {
              display: flex;
              align-items: center;
              background: rgba(255,255,255,0.1);
              padding: 15px;
              border-radius: 10px;
            }

            .takeaway-icon {
              font-size: 24px;
              margin-right: 15px;
            }

            .high-contrast .lesson-container {
              background: #000;
              color: #fff;
            }

            .high-contrast .earning-definition-card,
            .high-contrast .tip-card,
            .high-contrast .takeaway-item {
              background: #1a1a1a;
              border: 2px solid #fff;
            }

            @media (max-width: 768px) {
              .tasks {
                flex-direction: column;
              }
              .tips-grid {
                grid-template-columns: 1fr;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .progress-fill, .task-button {
                transition: none;
              }
            }
          </style>

          <script>
            // Utility function to update ARIA live regions
            function updateLiveRegion(element, message, status = 'info') {
              if (!element) return;
              element.textContent = message;
              element.setAttribute('aria-live', 'assertive');
              element.className = \`game-feedback \${status}\`;
            }

            let totalEarned = 0;

            // Perform task
            function performTask(task) {
              const button = event.target;
              const earn = parseInt(button.getAttribute('data-earn'));
              totalEarned += earn;
              const earned = document.getElementById('earned-coins');
              const feedback = document.getElementById('roleplay-feedback');
              earned.textContent = \`Earned: \${totalEarned} coins\`;
              updateLiveRegion(feedback, \`You earned \${earn} coins for \${task}!\`, 'success');
            }

            // Decide spend or save
            function decide(choice) {
              const feedback = document.getElementById('roleplay-feedback');
              if (totalEarned === 0) {
                updateLiveRegion(feedback, 'Earn some coins first!', 'error');
                return;
              }
              if (choice === 'save') {
                updateLiveRegion(feedback, 'Smart choice! Saving builds your future.', 'success');
              } else {
                updateLiveRegion(feedback, 'Enjoy spending, but remember to save some!', 'info');
              }
              totalEarned = 0;
              document.getElementById('earned-coins').textContent = 'Earned: 0 coins';
            }

            document.addEventListener('DOMContentLoaded', () => {
              // Load progress
              const progress = JSON.parse(localStorage.getItem('progressTracker') || '{}');
              const completed = progress['financial-basics']?.completedLessons || 0;
              const progressFill = document.querySelector('.progress-fill');
              const progressText = document.querySelector('.progress-text');
              if (progressFill && progressText) {
                progressFill.style.width = \`\${(completed / 5) * 100}%\`;
                progressText.textContent = \`Lessons Completed: \${completed}/5\`;
              }

              // High contrast
              if (document.body.classList.contains('high-contrast')) {
                document.querySelectorAll('.task-button').forEach(btn => {
                  btn.style.background = '#1a1a1a';
                  btn.style.color = '#fff';
                });
              }
            });
          </script>
        `,
        type: 'interactive',
        pointsReward: 40,
        duration: 20,
        quiz: {
          questions: [
            {
              id: 'money-source',
              question: 'Where does money come from?',
              options: [
                'Trees',
                'Work and effort',
                'Sky',
                'Magic'
              ],
              correctAnswer: 1,
              explanation: 'Money is earned through work, helping, and learning.',
              points: 8
            },
            {
              id: 'earning-example',
              question: 'Which is a way to earn money?',
              options: [
                'Sleeping',
                'Washing dishes',
                'Watching TV',
                'Eating candy'
              ],
              correctAnswer: 1,
              explanation: 'Doing chores like washing dishes can earn you money.',
              points: 8
            },
            {
              id: 'given-vs-earned',
              question: 'What is the difference between given and earned money?',
              options: [
                'Given is free, earned from work',
                'Both are the same',
                'Earned is free, given from work',
                'No difference'
              ],
              correctAnswer: 0,
              explanation: 'Earned money comes from your effort, given is from others.',
              points: 8
            },
            {
              id: 'decision-after-earning',
              question: 'After earning, what should you do?',
              options: [
                'Spend all',
                'Save some',
                'Lose it',
                'Ignore it'
              ],
              correctAnswer: 1,
              explanation: 'Always consider saving some of what you earn.',
              points: 8
            },
            {
              id: 'earning-earning-tip',
              question: 'How can you earn more?',
              options: [
                'Be lazy',
                'Work hard and be reliable',
                'Avoid tasks',
                'Spend more'
              ],
              correctAnswer: 1,
              explanation: 'Working hard and being reliable leads to more opportunities.',
              points: 8
            }
          ],
          passingScore: 70,
          maxAttempts: 3
        }
      }
    ]
  }
];