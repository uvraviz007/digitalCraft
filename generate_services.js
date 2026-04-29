const fs = require('fs');
const path = require('path');

const htmlTemplate = (title, desc) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Digital Craft</title>
    <!-- Modern stylish fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../style.css">
</head>
<body>
    <nav id="navbar" class="scrolled">
        <div class="logo">&lt;/&gt; digitalCraft</div>
        <ul class="nav-links">
            <li><a href="../index.html">Home</a></li>
            <li><a href="../index.html#services">Expertise</a></li>
            <li><a href="../index.html#work">Work</a></li>
        </ul>
        <div class="nav-actions">
            <button id="theme-toggle" class="theme-btn" aria-label="Toggle theme">
                <span id="theme-icon">🌙</span>
            </button>
            <a href="../index.html#contact" class="btn btn-primary">Start a Project</a>
        </div>
    </nav>

    <header class="hero" id="service-hero" style="min-height: 70vh; display: flex; align-items: center; justify-content: center; text-align: left; padding: 2rem;">
        <div class="hero-content" style="max-width: 900px; width: 100%;">
            <br><br><br>
            <h1 style="font-size: 4rem;">${title}</h1>
            <p style="max-width: 800px; margin-bottom: 3rem; font-size: 1.25rem;">${desc}</p>
            
            <div style="background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; padding: 2rem; margin-bottom: 3rem;">
                <h3 style="margin-bottom: 1rem;">Why this service?</h3>
                <p>This is where you can write fully formatted custom HTML, add lists, images, or any extra details specific to ${title}.</p>
            </div>

            <div class="hero-actions" style="justify-content: flex-start;">
                <a href="../index.html#contact" class="btn btn-primary">Discuss this service</a>
                <a href="../index.html#services" class="btn btn-secondary">Back to Services</a>
            </div>
            <br><br>
        </div>
    </header>

    <footer>
        <div class="container footer-content">
            <div class="logo">&lt;/&gt; digitalCraft</div>
            <p>&copy; 2026 DigitalCraft Studio. All rights reserved.</p>
            <div class="socials">
                <a href="#">Twitter</a>
                <a href="#">LinkedIn</a>
                <a href="#">Dribbble</a>
            </div>
        </div>
    </footer>

    <script src="../script.js"></script>
</body>
</html>`;

const services = {
    'ai-agents': { title: 'AI Agents', desc: 'I build intelligent AI agents that can automate tasks, interact with users, and handle complex workflows. These agents are designed using modern technologies like APIs, machine learning, and natural language processing to improve efficiency and reduce manual work.' },
    'ai-chatbots': { title: 'AI Chatbots', desc: 'We build intelligent conversational interfaces that go beyond basic FAQs. Deploying on your website, WhatsApp, or Telegram, these chatbots understand natural language, interpret intent, and integrate with your CRM to handle customer support 24/7 without human intervention.' },
    'voice-assistants': { title: 'Voice Assistants', desc: 'Voice is the future of accessibility. We develop custom voice-controlled web applications and assistants using state-of-the-art speech recognition and synthesis APIs. This empowers your users to navigate, command, and interact entirely hands-free.' },
    'automation-bots': { title: 'Automation Bots', desc: 'Stop losing time on repetitive tasks. We design Python and API-driven automation bots that scrape data, generate automated reports, handle bulk email communications, and sync your databases continuously so your team can focus on creative work.' },
    'chrome-extensions': { title: 'Chrome Extensions', desc: 'Enhance your daily workflow with tailor-made Chrome extensions. Whether you need custom scraping tools, CRM integrations that sit right in your browser, or productivity boosters, we build lightweight and secure extensions tailored to your needs.' },
    'web-applications': { title: 'Web Applications', desc: 'We engineer robust, full-stack web applications using the MERN stack. Expect highly scalable architectures, lightning-fast response times, and premium modern UIs that run smoothly across all devices and platforms.' }
};

if (!fs.existsSync('services')){
    fs.mkdirSync('services');
}

for (const [slug, data] of Object.entries(services)) {
    fs.writeFileSync(path.join('services', slug + '.html'), htmlTemplate(data.title, data.desc));
}

// Clean up old dynamically driven service file
if (fs.existsSync('service.html')) {
    fs.unlinkSync('service.html');
}

console.log("Services generated successfully.");
