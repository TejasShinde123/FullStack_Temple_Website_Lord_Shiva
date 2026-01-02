// ===================================
// Temple Chatbot - AI Assistant
// ===================================

class TempleChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.templeKnowledge = this.initializeKnowledge();
        this.init();
    }

    // Initialize temple knowledge base
    initializeKnowledge() {
        return {
            temple: {
                name: "Tap Sidh Sidheshwar Mahadev Mandir",
                location: "Udgir, Latur District, Maharashtra, India",
                pincode: "413517",
                deity: "Lord Sidheshwar Mahadev (Lord Shiva)",
                significance: "A sacred temple known for spiritual attainment (Tap Sidh) and blessings of Lord Shiva. The temple is revered for granting spiritual siddhis and liberation.",
                history: "A temple with deep spiritual roots and historical significance in the Udgir region. It maintains ancient traditions and rituals passed down through generations."
            },
            timings: {
                morning: {
                    darshan: "6:00 AM - 12:00 PM",
                    aarti: "7:00 AM"
                },
                evening: {
                    darshan: "4:00 PM - 9:00 PM",
                    aarti: "7:00 PM"
                },
                special: "Extended timings on Mondays and festival days"
            },
            poojas: [
                {
                    name: "Rudrabhishek",
                    description: "Sacred abhishekam of Lord Shiva with holy materials including milk, water, honey, curd, and ghee",
                    benefits: "Brings peace, prosperity, and removes obstacles from life"
                },
                {
                    name: "Maha Aarti",
                    description: "Grand aarti ceremony with devotional hymns and offerings",
                    timings: "Morning 7:00 AM, Evening 7:00 PM"
                },
                {
                    name: "Bel Patra Puja",
                    description: "Traditional offering of sacred bel (bilva) leaves to Lord Shiva",
                    significance: "Bel leaves are extremely dear to Lord Shiva and bring his blessings"
                },
                {
                    name: "Laghu Rudrabhishek",
                    description: "Short form of Rudrabhishek for daily devotion",
                    duration: "Approximately 30 minutes"
                }
            ],
            festivals: [
                {
                    name: "Maha Shivaratri",
                    description: "The most significant festival celebrating Lord Shiva with night-long prayers, abhishekam, and special pujas. Devotees observe fasts and offer bel leaves.",
                    speciality: "Night-long vigil, special abhishekam every 3 hours"
                },
                {
                    name: "Shravan Month",
                    description: "The holy month dedicated to Lord Shiva (July-August). Special rituals performed every Monday.",
                    practices: "Devotees offer water and milk to Shivalinga, observe fasts"
                },
                {
                    name: "Pradosh Vrat",
                    description: "Celebrated twice a month on the 13th day of lunar fortnight",
                    timing: "Special evening prayers during twilight hours"
                },
                {
                    name: "Kartik Purnima",
                    description: "Sacred full moon day when the temple is beautifully decorated",
                    activities: "Special abhishekam, prayers, and lamp lighting"
                }
            ],
            rules: [
                "Maintain silence and sanctity within temple premises",
                "Dress modestly and respectfully",
                "Remove footwear before entering the main sanctum",
                "Photography may be restricted in certain areas",
                "Follow temple customs and traditions",
                "Mobile phones should be on silent mode"
            ],
            facilities: [
                "Parking facilities for devotees",
                "Prasad distribution counter",
                "Drinking water facilities",
                "Puja materials available at temple",
                "Accessibility for senior citizens",
                "Shoe keeping facility"
            ],
            howToReach: {
                byRoad: "Udgir is well-connected by road to major cities in Maharashtra and Karnataka. Regular bus services available.",
                byTrain: "Nearest railway station is Udgir Railway Station, well connected to major cities.",
                byAir: "Nearest airport is in Hyderabad (approximately 180 km). Taxi services available."
            },
            offerings: [
                "Flowers (especially white flowers)",
                "Bel patra (bilva leaves)",
                "Milk and water",
                "Fruits",
                "Coconut",
                "Incense and camphor"
            ],
            mantras: {
                main: "Om Namah Shivaya",
                translation: "I bow to Lord Shiva",
                mrityunjaya: "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat"
            }
        };
    }

    // Initialize chatbot
    init() {
        this.createChatbotUI();
        this.attachEventListeners();
        this.showWelcomeMessage();
    }

    // Create chatbot UI
    createChatbotUI() {
        const chatbotHTML = `
            <!-- Chatbot Toggle Button -->
            <button class="chatbot-toggle" id="chatbotToggle" aria-label="Open chatbot">
                <i class="fas fa-comments"></i>
                <span class="chatbot-notification" id="chatbotNotification">1</span>
            </button>

            <!-- Chatbot Container -->
            <div class="chatbot-container" id="chatbotContainer">
                <!-- Header -->
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <div class="chatbot-avatar">
                            🕉️
                        </div>
                        <div class="chatbot-title">
                            <h3>Temple Guide</h3>
                            <div class="chatbot-status">
                                <span class="status-indicator"></span>
                                <span>Online</span>
                            </div>
                        </div>
                    </div>
                    <button class="chatbot-close" id="chatbotClose" aria-label="Close chatbot">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <!-- Messages Area -->
                <div class="chatbot-messages" id="chatbotMessages">
                    <div class="chatbot-welcome">
                        <div class="om-icon">🕉️</div>
                        <h4>Har Har Mahadev! 🙏</h4>
                        <p>Welcome to Tap Sidh Sidheshwar Mahadev Mandir. I'm here to guide you with temple information, darshan timings, poojas, and festivals.</p>
                        <p><em>How may I assist you today, dear devotee?</em></p>
                    </div>
                </div>

                <!-- Typing Indicator -->
                <div class="typing-indicator" id="typingIndicator">
                    <div class="message-avatar">🕉️</div>
                    <div class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>

                <!-- Input Area -->
                <div class="chatbot-input-area">
                    <input 
                        type="text" 
                        class="chatbot-input" 
                        id="chatbotInput" 
                        placeholder="Ask about temple, timings, poojas..." 
                        autocomplete="off"
                    >
                    <button class="chatbot-send-btn" id="chatbotSend" aria-label="Send message">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    // Attach event listeners
    attachEventListeners() {
        const toggle = document.getElementById('chatbotToggle');
        const close = document.getElementById('chatbotClose');
        const send = document.getElementById('chatbotSend');
        const input = document.getElementById('chatbotInput');

        toggle.addEventListener('click', () => this.toggleChatbot());
        close.addEventListener('click', () => this.closeChatbot());
        send.addEventListener('click', () => this.sendMessage());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    // Toggle chatbot
    toggleChatbot() {
        const container = document.getElementById('chatbotContainer');
        const toggle = document.getElementById('chatbotToggle');
        const notification = document.getElementById('chatbotNotification');
        
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            container.classList.add('active');
            toggle.classList.add('active');
            notification.classList.remove('show');
            document.getElementById('chatbotInput').focus();
            
            // Show quick replies on first open
            if (this.messages.length === 0) {
                setTimeout(() => this.showQuickReplies(), 500);
            }
        } else {
            container.classList.remove('active');
            toggle.classList.remove('active');
        }
    }

    // Close chatbot
    closeChatbot() {
        const container = document.getElementById('chatbotContainer');
        const toggle = document.getElementById('chatbotToggle');
        
        container.classList.remove('active');
        toggle.classList.remove('active');
        this.isOpen = false;
    }

    // Show welcome message
    showWelcomeMessage() {
        setTimeout(() => {
            const notification = document.getElementById('chatbotNotification');
            notification.classList.add('show');
        }, 2000);
    }

    // Send message
    sendMessage() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();

        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Process and respond
        setTimeout(() => {
            this.hideTypingIndicator();
            this.processMessage(message);
        }, 1000 + Math.random() * 1000);
    }

    // Add message to chat
    addMessage(text, sender, includeBlessing = false) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        const messageHTML = `
            <div class="message ${sender}">
                <div class="message-avatar">
                    ${sender === 'bot' ? '🕉️' : '<i class="fas fa-user"></i>'}
                </div>
                <div class="message-content">
                    <div class="message-bubble">
                        ${text}
                        ${includeBlessing ? '<div class="blessing-message">' + this.getRandomBlessing() + '</div>' : ''}
                    </div>
                    <span class="message-time">${time}</span>
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        this.scrollToBottom();
        
        this.messages.push({ text, sender, time });
    }

    // Show typing indicator
    showTypingIndicator() {
        document.getElementById('typingIndicator').classList.add('show');
        this.scrollToBottom();
    }

    // Hide typing indicator
    hideTypingIndicator() {
        document.getElementById('typingIndicator').classList.remove('show');
    }

    // Scroll to bottom
    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbotMessages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Process user message
    processMessage(message) {
        const lowerMessage = message.toLowerCase();
        let response = '';
        let includeBlessing = true;

        // Greetings
        if (this.matchesAny(lowerMessage, ['hello', 'hi', 'hey', 'namaste', 'namaskar', 'om namah shivaya', 'har har mahadev'])) {
            response = this.getGreetingResponse();
        }
        // Temple information
        else if (this.matchesAny(lowerMessage, ['temple', 'about', 'information', 'location', 'address', 'where'])) {
            response = this.getTempleInfo();
        }
        // Darshan timings
        else if (this.matchesAny(lowerMessage, ['timing', 'time', 'darshan', 'open', 'close', 'hours', 'when'])) {
            response = this.getDarshanTimings();
        }
        // Aarti timings
        else if (this.matchesAny(lowerMessage, ['aarti', 'arti', 'prayer'])) {
            response = this.getAartiInfo();
        }
        // Poojas
        else if (this.matchesAny(lowerMessage, ['pooja', 'puja', 'ritual', 'abhishek', 'offering'])) {
            response = this.getPoojaInfo();
        }
        // Festivals
        else if (this.matchesAny(lowerMessage, ['festival', 'celebration', 'shivaratri', 'shravan', 'pradosh'])) {
            response = this.getFestivalInfo();
        }
        // How to reach
        else if (this.matchesAny(lowerMessage, ['reach', 'get there', 'direction', 'travel', 'transport'])) {
            response = this.getDirections();
        }
        // Rules
        else if (this.matchesAny(lowerMessage, ['rule', 'guideline', 'dress code', 'allow', 'restrict'])) {
            response = this.getRules();
        }
        // Facilities
        else if (this.matchesAny(lowerMessage, ['facility', 'facilities', 'parking', 'prasad', 'amenities'])) {
            response = this.getFacilities();
        }
        // Offerings
        else if (this.matchesAny(lowerMessage, ['offer', 'what to bring', 'material', 'flower', 'prasad'])) {
            response = this.getOfferingsInfo();
        }
        // Mantras
        else if (this.matchesAny(lowerMessage, ['mantra', 'chant', 'prayer', 'om namah shivaya'])) {
            response = this.getMantraInfo();
        }
        // Photos/Gallery
        else if (this.matchesAny(lowerMessage, ['photo', 'image', 'picture', 'gallery', 'see'])) {
            response = this.getGalleryInfo();
        }
        // Deity/Lord Shiva
        else if (this.matchesAny(lowerMessage, ['shiva', 'mahadev', 'deity', 'god', 'sidheshwar'])) {
            response = this.getDeityInfo();
        }
        // Thanks
        else if (this.matchesAny(lowerMessage, ['thank', 'thanks', 'dhanyawad', 'shukriya'])) {
            response = this.getThankYouResponse();
        }
        // Help
        else if (this.matchesAny(lowerMessage, ['help', 'assist', 'support', 'question'])) {
            response = this.getHelpInfo();
        }
        // Default response
        else {
            response = this.getDefaultResponse();
        }

        this.addMessage(response, 'bot', includeBlessing);
    }

    // Helper function to match keywords
    matchesAny(text, keywords) {
        return keywords.some(keyword => text.includes(keyword));
    }

    // Response generators
    getGreetingResponse() {
        const greetings = [
            "🙏 Har Har Mahadev, dear devotee! How may I guide you today?",
            "🙏 Om Namah Shivaya! Welcome to our sacred temple. What would you like to know?",
            "🙏 Namaskar! I'm here to help you with any information about our temple. Please feel free to ask.",
            "🙏 Divine blessings to you! How can I assist you with your temple visit?"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    getTempleInfo() {
        return `🛕 <strong>${this.templeKnowledge.temple.name}</strong><br><br>
                📍 <strong>Location:</strong> ${this.templeKnowledge.temple.location}<br>
                📮 <strong>PIN:</strong> ${this.templeKnowledge.temple.pincode}<br><br>
                🕉️ <strong>Deity:</strong> ${this.templeKnowledge.temple.deity}<br><br>
                ✨ <strong>Significance:</strong> ${this.templeKnowledge.temple.significance}<br><br>
                ${this.templeKnowledge.temple.history}`;
    }

    getDarshanTimings() {
        return `⏰ <strong>Darshan Timings</strong><br><br>
                🌅 <strong>Morning Darshan:</strong><br>
                ${this.templeKnowledge.timings.morning.darshan}<br>
                Morning Aarti: ${this.templeKnowledge.timings.morning.aarti}<br><br>
                🌙 <strong>Evening Darshan:</strong><br>
                ${this.templeKnowledge.timings.evening.darshan}<br>
                Evening Aarti: ${this.templeKnowledge.timings.evening.aarti}<br><br>
                ⭐ <strong>Special Note:</strong> ${this.templeKnowledge.timings.special}`;
    }

    getAartiInfo() {
        return `🔔 <strong>Aarti Timings</strong><br><br>
                🌅 <strong>Morning Aarti:</strong> ${this.templeKnowledge.timings.morning.aarti}<br>
                🌙 <strong>Evening Aarti:</strong> ${this.templeKnowledge.timings.evening.aarti}<br><br>
                The aarti is a beautiful ceremony filled with devotional hymns, incense, and lamp offerings to Lord Shiva. All devotees are welcome to participate.<br><br>
                Please arrive 10-15 minutes early to get a good viewing position.`;
    }

    getPoojaInfo() {
        let info = "🌺 <strong>Poojas & Rituals Offered</strong><br><br>";
        this.templeKnowledge.poojas.forEach((pooja, index) => {
            info += `${index + 1}. <strong>${pooja.name}:</strong><br>
                     ${pooja.description}<br>`;
            if (pooja.benefits) info += `<em>Benefits: ${pooja.benefits}</em><br>`;
            if (pooja.timings) info += `<em>Timings: ${pooja.timings}</em><br>`;
            if (pooja.significance) info += `<em>${pooja.significance}</em><br>`;
            info += "<br>";
        });
        info += "For booking special poojas, please visit the temple office or contact the temple administration.";
        return info;
    }

    getFestivalInfo() {
        let info = "🪔 <strong>Major Festivals Celebrated</strong><br><br>";
        this.templeKnowledge.festivals.forEach((festival, index) => {
            info += `${index + 1}. <strong>${festival.name}:</strong><br>
                     ${festival.description}<br>`;
            if (festival.speciality) info += `<em>Special: ${festival.speciality}</em><br>`;
            if (festival.practices) info += `<em>Practices: ${festival.practices}</em><br>`;
            if (festival.timing) info += `<em>Timing: ${festival.timing}</em><br>`;
            if (festival.activities) info += `<em>Activities: ${festival.activities}</em><br>`;
            info += "<br>";
        });
        return info;
    }

    getDirections() {
        return `🗺️ <strong>How to Reach</strong><br><br>
                🚗 <strong>By Road:</strong><br>
                ${this.templeKnowledge.howToReach.byRoad}<br><br>
                🚂 <strong>By Train:</strong><br>
                ${this.templeKnowledge.howToReach.byTrain}<br><br>
                ✈️ <strong>By Air:</strong><br>
                ${this.templeKnowledge.howToReach.byAir}<br><br>
                For detailed directions, please check the "Plan Your Visit" section on our website.`;
    }

    getRules() {
        let info = "📋 <strong>Temple Rules & Guidelines</strong><br><br>";
        this.templeKnowledge.rules.forEach((rule, index) => {
            info += `${index + 1}. ${rule}<br>`;
        });
        info += "<br>Following these guidelines helps maintain the sanctity and peaceful atmosphere of the temple. Thank you for your cooperation! 🙏";
        return info;
    }

    getFacilities() {
        let info = "🏛️ <strong>Temple Facilities</strong><br><br>";
        this.templeKnowledge.facilities.forEach((facility, index) => {
            info += `${index + 1}. ${facility}<br>`;
        });
        info += "<br>We strive to provide comfortable facilities for all our devotees. If you need any assistance, please don't hesitate to ask the temple staff.";
        return info;
    }

    getOfferingsInfo() {
        let info = "🌸 <strong>Recommended Offerings to Lord Shiva</strong><br><br>";
        this.templeKnowledge.offerings.forEach((offering, index) => {
            info += `${index + 1}. ${offering}<br>`;
        });
        info += "<br><em>Lord Shiva is pleased with simple, pure offerings made with devotion. Bel patra (bilva leaves) are especially dear to Him.</em><br><br>";
        info += "Puja materials are available at the temple premises for your convenience.";
        return info;
    }

    getMantraInfo() {
        return `🕉️ <strong>Sacred Mantras</strong><br><br>
                <strong>Panchakshari Mantra:</strong><br>
                "${this.templeKnowledge.mantras.main}"<br>
                <em>Meaning: ${this.templeKnowledge.mantras.translation}</em><br><br>
                <strong>Maha Mrityunjaya Mantra:</strong><br>
                "${this.templeKnowledge.mantras.mrityunjaya}"<br><br>
                <em>Chanting these sacred mantras with devotion brings peace, prosperity, and divine protection. You can chant them during your temple visit or in your daily prayers.</em>`;
    }

    getGalleryInfo() {
        return `📸 <strong>Temple Gallery</strong><br><br>
                🙏 You can view beautiful images of our temple, the divine deity, and festival celebrations in the <strong>Gallery section</strong> of our website.<br><br>
                The gallery includes:<br>
                • Temple exterior and architecture<br>
                • Main sanctum and deity<br>
                • Shivalinga<br>
                • Aarti ceremonies<br>
                • Festival celebrations<br>
                • Prayer halls<br><br>
                Please scroll to the Gallery section on the website to see all the divine images.`;
    }

    getDeityInfo() {
        return `🕉️ <strong>Lord Sidheshwar Mahadev</strong><br><br>
                Our temple is dedicated to <strong>Lord Sidheshwar Mahadev</strong>, a sacred manifestation of Lord Shiva.<br><br>
                <strong>Significance:</strong><br>
                • The name "Sidheshwar" represents Lord Shiva as the bestower of spiritual siddhis (powers)<br>
                • "Tap Sidh" refers to spiritual attainment through penance and meditation<br>
                • Devotees seek blessings for spiritual growth, peace, and liberation<br><br>
                <strong>Lord Shiva's Attributes:</strong><br>
                • Destroyer of evil and ignorance<br>
                • God of meditation and yoga<br>
                • Symbol of transformation and regeneration<br>
                • Compassionate and easily pleased by sincere devotion<br><br>
                Har Har Mahadev! 🙏`;
    }

    getThankYouResponse() {
        const responses = [
            "🙏 You're most welcome, dear devotee! May Lord Shiva bless you abundantly!",
            "🙏 It's my pleasure to serve you! Om Namah Shivaya!",
            "🙏 Always happy to help! May you be filled with peace and devotion.",
            "🙏 You're welcome! Har Har Mahadev! Feel free to ask if you need anything else."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    getHelpInfo() {
        return `🙏 <strong>How Can I Help You?</strong><br><br>
                I can assist you with information about:<br><br>
                🛕 Temple information and history<br>
                ⏰ Darshan and aarti timings<br>
                🌺 Poojas and rituals<br>
                🪔 Festivals and celebrations<br>
                📍 Location and directions<br>
                📋 Temple rules and guidelines<br>
                🏛️ Facilities available<br>
                🌸 Offerings to Lord Shiva<br>
                🕉️ Sacred mantras<br>
                📸 Temple gallery<br>
                🔱 Information about Lord Shiva<br><br>
                Please feel free to ask any question, and I'll be happy to guide you!`;
    }

    getDefaultResponse() {
        return `🙏 Dear devotee, I'd be happy to help you! I can provide information about:<br><br>
                • Temple timings and darshan<br>
                • Poojas and rituals<br>
                • Festivals<br>
                • How to reach the temple<br>
                • Temple rules and facilities<br>
                • Lord Shiva and sacred mantras<br><br>
                Could you please ask a more specific question? For example:<br>
                "What are the darshan timings?"<br>
                "Tell me about poojas"<br>
                "How do I reach the temple?"`;
    }

    // Show quick reply buttons
    showQuickReplies() {
        const quickReplies = [
            "Darshan timings",
            "About temple",
            "Poojas offered",
            "Festivals",
            "How to reach"
        ];

        const messagesContainer = document.getElementById('chatbotMessages');
        
        const quickRepliesHTML = `
            <div class="suggestions-container">
                <div class="suggestions-title">Quick questions:</div>
                <div class="quick-replies">
                    ${quickReplies.map(reply => 
                        `<button class="quick-reply-btn" onclick="templeChatbot.handleQuickReply('${reply}')">${reply}</button>`
                    ).join('')}
                </div>
            </div>
        `;

        messagesContainer.insertAdjacentHTML('beforeend', quickRepliesHTML);
        this.scrollToBottom();
    }

    // Handle quick reply click
    handleQuickReply(reply) {
        document.getElementById('chatbotInput').value = reply;
        this.sendMessage();
    }

    // Get random blessing
    getRandomBlessing() {
        const blessings = [
            "May Lord Shiva bless you and your family. 🙏",
            "May you be filled with peace and devotion. 🌸",
            "Har Har Mahadev! May all your prayers be answered. 🕉️",
            "Om Namah Shivaya! May you receive divine grace. 🙏",
            "May Lord Sidheshwar fulfill all your wishes. ✨",
            "May the blessings of Mahadev be with you always. 🔱"
        ];
        return blessings[Math.floor(Math.random() * blessings.length)];
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.templeChatbot = new TempleChatbot();
    console.log('🕉️ Temple Chatbot initialized - Om Namah Shivaya');
});