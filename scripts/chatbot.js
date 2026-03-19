/**
 * Neko-Kacho Chatbot Logic
 */

const steps = [
    { field: 'company', message: 'お疲れ様です！アドモデコドの猫課長です。まずは、貴社名（またはお名前）を教えていただけますか？' },
    { field: 'name', message: 'ありがとうございます！担当者様のお名前も伺えますでしょうか？' },
    { field: 'email', message: '承知いたしました。最後に、ご連絡用のメールアドレスを入力してください。猫課長から折り返し詳細を連絡します！' },
    { field: 'submit', message: 'ありがとうございます！ただいま送信しています…少々お待ちください。' }
];

let currentStep = 0;
let userData = {};
let chatStarted = false;

function toggleChat() {
    const window = document.getElementById('chatbot-window');
    if (window.style.display === 'flex') {
        window.style.display = 'none';
    } else {
        window.style.display = 'flex';
        if (!chatStarted) {
            startChat();
            chatStarted = true;
        }
    }
}

function startChat() {
    addMessage(steps[0].message, 'ai');
}

function addMessage(text, type) {
    const chatBody = document.getElementById('chat-body');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble bubble-${type}`;
    bubble.innerText = text;
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
}

async function handleSend() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    // User message
    addMessage(text, 'user');
    input.value = '';

    // Store data
    userData[steps[currentStep].field] = text;

    currentStep++;

    if (currentStep < steps.length - 1) {
        // Next AI question
        setTimeout(() => {
            addMessage(steps[currentStep].message, 'ai');
        }, 800);
    } else {
        // Submit step
        addMessage(steps[currentStep].message, 'ai');
        await submitData();
    }
}

async function submitData() {
    console.log('Submitting lead data:', userData);
    
    // EmailJS logic (Placeholder)
    // In actual use, user needs to set serviceId, templateId, publicKey
    try {
        // Check if emailjs is defined (loaded from script tag)
        if (typeof emailjs !== 'undefined') {
            await emailjs.send("service_xxx", "template_xxx", {
                company: userData.company,
                from_name: userData.name,
                reply_to: userData.email,
                message: "Web無料相談の予約希望（猫課長チャット経由）"
            });
            addMessage('無事に送信されました！追って担当よりご連絡差し上げます。引き続きよろしくお願いいたします。', 'ai');
        } else {
             // Mock success
             setTimeout(() => {
                addMessage('【デモモード】送信完了しました！実運用時はEmailJSのAPIキー設定が必要です。', 'ai');
             }, 1500);
        }
    } catch (error) {
        console.error('EmailJS Error:', error);
        addMessage('申し訳ありません、送信中にエラーが発生しました。時間を置いて再度お試しいただくか、直接メールでお問い合わせください。', 'ai');
    }
}

// Handle Enter Key
document.getElementById('chat-input')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});
