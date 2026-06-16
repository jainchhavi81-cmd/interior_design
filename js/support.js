document.addEventListener('DOMContentLoaded', () => {
  // 1. FAQ Accordion Toggle
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');

      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        // Smoothly adjust maxHeight to inner height
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // 2. Mock Live Chat Widget Logic
  const chatBubble = document.querySelector('.chat-bubble');
  const chatWidget = document.querySelector('.chat-widget');
  const chatSendBtn = document.querySelector('.chat-send-btn');
  const chatInput = document.querySelector('.chat-input');
  const chatMessages = document.querySelector('.chat-messages');

  if (chatBubble && chatWidget) {
    // Open/Close Chat console
    chatBubble.addEventListener('click', () => {
      chatWidget.classList.toggle('open');
    });

    // Send Message Actions
    const handleSendMessage = () => {
      const msgText = chatInput.value.trim();
      if (!msgText) return;

      // Append User message
      appendMessage(msgText, 'user');
      chatInput.value = '';

      // Auto scroll to bottom
      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Delayed bot response simulation
      setTimeout(() => {
        const botReply = getBotResponse(msgText);
        appendMessage(botReply, 'bot');
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);
    };

    if (chatSendBtn) chatSendBtn.addEventListener('click', handleSendMessage);
    if (chatInput) {
      chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          handleSendMessage();
        }
      });
    }

    function appendMessage(text, sender) {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble-msg ${sender}`;
      bubble.textContent = text;
      chatMessages.appendChild(bubble);
    }

    function getBotResponse(query) {
      const text = query.toLowerCase();
      
      if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
        return "Hi there! Welcome to Bhumi Designs. How can I help you design your space today?";
      }
      if (text.includes('price') || text.includes('pricing') || text.includes('cost') || text.includes('package')) {
        return "Our design packages start at $1,200 for basic layouts. You can view our structural packages on our Packages page or calculate a direct estimate using our interactive Budget Calculator!";
      }
      if (text.includes('consultation') || text.includes('book') || text.includes('meet')) {
        return "We offer free 30-minute virtual design consultations! You can book directly using the scheduler calendar on our Support or Contact pages.";
      }
      if (text.includes('portfolio') || text.includes('project') || text.includes('work')) {
        return "We've completed over 150+ residential and commercial transformations. Check out our high-quality project gallery on the Portfolio page!";
      }
      if (text.includes('kitchen') || text.includes('bedroom') || text.includes('office')) {
        return "We specialize in modular kitchens, boutique bedrooms, and creative office designs. Feel free to explore our specialized services under the Services tab!";
      }
      
      // General default fallback
      return "Thanks for reaching out! A design consultant from Bhumi Designs will connect with you shortly. For immediate assistance, you can click the WhatsApp icon on the bottom right!";
    }
  }
});
