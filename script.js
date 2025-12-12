let progress = {points: 0, completed: [], quiz_passed: {}};
let currentUser = 'user1';
let currentTopic = '';

const topics = {
    internet: {
        title: 'How the Web Works',
        content: `
            <h1>How the Web Works</h1>
            <h2>The Internet Basics</h2>
            <p>The internet is a global network of computers that communicate using standardized protocols. When you visit a website, your browser sends a request to a server, which responds with the webpage content.</p>
            
            <h2>Key Components</h2>
            <p><strong>Browser:</strong> Software that displays web pages (Chrome, Firefox, Safari)</p>
            <p><strong>Server:</strong> Computer that hosts websites and serves content</p>
            <p><strong>HTTP/HTTPS:</strong> Protocols for transferring web pages securely</p>
            <p><strong>DNS:</strong> System that translates domain names to IP addresses</p>
            
            <h2>How a Web Page Loads</h2>
            <p>1. You type a URL in your browser</p>
            <p>2. DNS resolves the domain to an IP address</p>
            <p>3. Browser sends HTTP request to the server</p>
            <p>4. Server responds with HTML, CSS, and JavaScript</p>
            <p>5. Browser renders the complete webpage</p>
            
            <h2>Quick Quiz</h2>
            <div class="quiz">
                <p><strong>1. What does DNS stand for?</strong></p>
                <label><input type="radio" name="internet-q1" value="a"> Domain Name System</label><br>
                <label><input type="radio" name="internet-q1" value="b"> Data Network Service</label><br>
                
                <p><strong>2. What protocol is used for secure web communication?</strong></p>
                <label><input type="radio" name="internet-q2" value="a"> HTTPS</label><br>
                <label><input type="radio" name="internet-q2" value="b"> FTP</label><br>
                
                <button onclick="checkQuiz('internet', ['a', 'a'])">Submit Quiz</button>
                <div id="internet-result"></div>
            </div>
        `
    },
    html: {
        title: 'HTML (Structure)',
        content: `
            <h1>HTML (Structure)</h1>
            <h2>Tags and Elements</h2>
            <p>HTML uses tags to structure content. Tags are enclosed in angle brackets and usually come in pairs - an opening tag and a closing tag.</p>
            
            <div class="try-it">
                <h2>Interactive Try-It</h2>
                <div class="editor-container">
                    <div class="editor">
                        <textarea id="htmlEditor" oninput="updatePreview()"><h1>Welcome!</h1>
<p>This is a paragraph.</p></textarea>
                    </div>
                    <div class="preview" id="htmlPreview"></div>
                </div>
            </div>
            
            <h2>Quick Quiz</h2>
            <div class="quiz">
                <p><strong>1. Which tag creates a heading?</strong></p>
                <label><input type="radio" name="html-q1" value="a"> &lt;h1&gt;</label><br>
                <label><input type="radio" name="html-q1" value="b"> &lt;head&gt;</label><br>
                
                <p><strong>2. Which tag creates a paragraph?</strong></p>
                <label><input type="radio" name="html-q2" value="a"> &lt;p&gt;</label><br>
                <label><input type="radio" name="html-q2" value="b"> &lt;para&gt;</label><br>
                
                <button onclick="checkQuiz('html', ['a', 'a'])">Submit Quiz</button>
                <div id="html-result"></div>
            </div>
        `
    },
    css: {
        title: 'CSS (Style)',
        content: `
            <h1>CSS (Style)</h1>
            <h2>Styling Web Pages</h2>
            <p>CSS controls how HTML elements look. You can change colors, fonts, spacing, and layout.</p>
            
            <div class="try-it">
                <h2>Interactive Try-It</h2>
                <div class="editor-container">
                    <div class="editor">
                        <textarea id="cssEditor" oninput="updateCSSPreview()">h1 { 
  color: blue; 
  text-align: center; 
}
p { 
  color: green; 
  font-size: 18px; 
}</textarea>
                    </div>
                    <div class="preview" id="cssPreview">
                        <h1>Styled Heading</h1>
                        <p>This paragraph has custom styling.</p>
                    </div>
                </div>
            </div>
            
            <h2>Quick Quiz</h2>
            <div class="quiz">
                <p><strong>1. Which property changes text color?</strong></p>
                <label><input type="radio" name="css-q1" value="a"> color</label><br>
                <label><input type="radio" name="css-q1" value="b"> background</label><br>
                
                <p><strong>2. Which property changes background color?</strong></p>
                <label><input type="radio" name="css-q2" value="a"> background-color</label><br>
                <label><input type="radio" name="css-q2" value="b"> text-color</label><br>
                
                <button onclick="checkQuiz('css', ['a', 'a'])">Submit Quiz</button>
                <div id="css-result"></div>
            </div>
        `
    },
    js: {
        title: 'JavaScript (Logic)',
        content: `
            <h1>JavaScript (Logic)</h1>
            <h2>Adding Interactivity</h2>
            <p>JavaScript makes web pages interactive by responding to user actions and manipulating content dynamically.</p>
            
            <div class="try-it">
                <h2>Interactive Try-It</h2>
                <div class="editor-container">
                    <div class="editor">
                        <textarea id="jsEditor" oninput="updateJSPreview()">function greet() {
  alert('Hello, World!');
}

function changeText() {
  document.getElementById('demo').innerHTML = 'Text changed!';
}</textarea>
                    </div>
                    <div class="preview" id="jsPreview">
                        <button onclick="greet()">Say Hello</button>
                        <button onclick="changeText()">Change Text</button>
                        <p id="demo">Original text</p>
                    </div>
                </div>
            </div>
            
            <h2>Quick Quiz</h2>
            <div class="quiz">
                <p><strong>1. Which function shows a popup message?</strong></p>
                <label><input type="radio" name="js-q1" value="a"> alert()</label><br>
                <label><input type="radio" name="js-q1" value="b"> console()</label><br>
                
                <p><strong>2. How do you select an element by ID?</strong></p>
                <label><input type="radio" name="js-q2" value="a"> document.getElementById()</label><br>
                <label><input type="radio" name="js-q2" value="b"> document.getElement()</label><br>
                
                <button onclick="checkQuiz('js', ['a', 'a'])">Submit Quiz</button>
                <div id="js-result"></div>
            </div>
        `
    },
    api: {
        title: 'APIs & Databases',
        content: `
            <h1>APIs & Databases</h1>
            <h2>Connecting Applications</h2>
            <p>APIs (Application Programming Interfaces) allow different software applications to communicate and share data.</p>
            
            <h2>REST API Basics</h2>
            <p><strong>GET:</strong> Retrieve data from server</p>
            <p><strong>POST:</strong> Send new data to server</p>
            <p><strong>PUT:</strong> Update existing data</p>
            <p><strong>DELETE:</strong> Remove data</p>
            
            <h2>JSON Data Format</h2>
            <p>APIs commonly use JSON (JavaScript Object Notation) to exchange data:</p>
            <p><code>{"name": "John", "age": 30, "city": "New York"}</code></p>
            
            <h2>Quick Quiz</h2>
            <div class="quiz">
                <p><strong>1. What does API stand for?</strong></p>
                <label><input type="radio" name="api-q1" value="a"> Application Programming Interface</label><br>
                <label><input type="radio" name="api-q1" value="b"> Advanced Program Interface</label><br>
                
                <p><strong>2. Which HTTP method retrieves data?</strong></p>
                <label><input type="radio" name="api-q2" value="a"> GET</label><br>
                <label><input type="radio" name="api-q2" value="b"> POST</label><br>
                
                <button onclick="checkQuiz('api', ['a', 'a'])">Submit Quiz</button>
                <div id="api-result"></div>
            </div>
        `
    }
};

function loadTopic(topic) {
    const topicOrder = ['internet', 'html', 'css', 'js', 'api'];
    const currentIndex = topicOrder.indexOf(topic);
    
    // Check if previous topics are completed
    if (currentIndex > 0) {
        const previousTopic = topicOrder[currentIndex - 1];
        if (!progress.completed.includes(previousTopic)) {
            alert(`Please complete "${topics[previousTopic].title}" first!`);
            return;
        }
    }
    
    currentTopic = topic;
    document.querySelectorAll('.topic').forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-topic="${topic}"]`).classList.add('active');
    document.getElementById('content').innerHTML = topics[topic].content + 
        `<button class="complete-btn" onclick="completeTopic()" ${progress.completed.includes(topic) ? 'disabled' : ''}>
            ${progress.completed.includes(topic) ? 'Completed ✓' : 'Complete Topic (+10 points)'}
        </button>`;
    
    if (topic === 'html') setTimeout(updatePreview, 100);
    if (topic === 'css') setTimeout(updateCSSPreview, 100);
    if (topic === 'js') setTimeout(updateJSPreview, 100);
}

function updatePreview() {
    const code = document.getElementById('htmlEditor').value;
    document.getElementById('htmlPreview').innerHTML = code;
}

function updateCSSPreview() {
    const css = document.getElementById('cssEditor').value;
    const preview = document.getElementById('cssPreview');
    let style = preview.querySelector('style');
    if (!style) {
        style = document.createElement('style');
        preview.appendChild(style);
    }
    style.textContent = css;
}

function updateJSPreview() {
    const js = document.getElementById('jsEditor').value;
    try {
        eval(js);
    } catch(e) {}
}

function completeTopic() {
    const quizPassed = progress.quiz_passed[currentTopic];
    if (!quizPassed) {
        alert('Please complete the quiz first!');
        return;
    }
    
    if (!progress.completed.includes(currentTopic)) {
        progress.completed.push(currentTopic);
        progress.points += 10;
        saveProgress();
        updateUI();
        showReward();
        loadTopic(currentTopic);
    }
}

function updateUI() {
    const level = progress.points >= 40 ? 'Expert' : progress.points >= 25 ? 'Advanced' : progress.points >= 10 ? 'Intermediate' : 'Beginner';
    document.getElementById('stats').textContent = `Points: ${progress.points} | ${level}`;
    
    const topicOrder = ['internet', 'html', 'css', 'js', 'api'];
    
    document.querySelectorAll('.topic').forEach(topic => {
        const topicName = topic.dataset.topic;
        const currentIndex = topicOrder.indexOf(topicName);
        
        if (progress.completed.includes(topicName)) {
            topic.classList.add('completed');
            topic.classList.remove('locked');
        } else if (currentIndex > 0 && !progress.completed.includes(topicOrder[currentIndex - 1])) {
            topic.classList.add('locked');
            topic.classList.remove('completed');
        } else {
            topic.classList.remove('locked', 'completed');
        }
    });
}

function showReward() {
    document.getElementById('reward').style.display = 'block';
}

function closeReward() {
    document.getElementById('reward').style.display = 'none';
}

function checkQuiz(topic, correctAnswers) {
    const result = document.getElementById(`${topic}-result`);
    let score = 0;
    
    for (let i = 0; i < correctAnswers.length; i++) {
        const selected = document.querySelector(`input[name="${topic}-q${i+1}"]:checked`);
        if (!selected) {
            result.innerHTML = '<p style="color: red;">Please answer all questions!</p>';
            return;
        }
        if (selected.value === correctAnswers[i]) {
            score++;
        }
    }
    
    if (score === correctAnswers.length) {
        result.innerHTML = `<p style="color: green;">✓ Perfect! ${score}/${correctAnswers.length} correct. You can now complete this topic.</p>`;
        progress.quiz_passed[topic] = true;
        saveProgress();
    } else {
        result.innerHTML = `<p style="color: red;">✗ ${score}/${correctAnswers.length} correct. Try again!</p>`;
    }
}

async function saveProgress() {
    await fetch('/api/save', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            username: currentUser,
            points: progress.points,
            completed: progress.completed,
            quiz_passed: progress.quiz_passed || {}
        })
    });
}

async function loadProgress() {
    const response = await fetch(`/api/load/${currentUser}`);
    const data = await response.json();
    progress = {
        points: data.points,
        completed: data.completed,
        quiz_passed: data.quiz_passed || {}
    };
    updateUI();
}

function restartApp() {
    progress = {points: 0, completed: [], quiz_passed: {}};
    saveProgress();
    location.reload();
}

loadProgress().then(() => {
    loadTopic('internet');
});