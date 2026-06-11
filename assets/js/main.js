/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();
// Chatbot Functionality
// ========================
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotBadge = document.getElementById('chatbotBadge');

let chatbotOpen = false;

// Chatbot responses database
const chatbotResponses = {
    'hello': 'Hi there! 👋 How can I help you today?',
    'hi': 'Hello! 👋 What would you like to know?',
    'hey': 'Hey! 😊 Feel free to ask me anything!',
    
    'projects': 'Mohammed has completed 50+ projects! Check the Projects section to see featured work including:\n• E-Commerce Platform\n• Task Management App\n• Analytics Dashboard',
    'project': 'Mohammed has completed 50+ projects! Check the Projects section to see featured work including:\n• E-Commerce Platform\n• Task Management App\n• Analytics Dashboard',
    
    'skills': 'Mohammed is skilled in:\n• Frontend: React, Vue.js, JavaScript, TypeScript\n• Backend: Node.js, Python, Express\n• Tools: Docker, AWS, Git, Figma',
    'skill': 'Mohammed is skilled in:\n• Frontend: React, Vue.js, JavaScript, TypeScript\n• Backend: Node.js, Python, Express\n• Tools: Docker, AWS, Git, Figma',
    
    'experience': 'Mohammed has 5+ years of development experience:\n• Senior Full Stack Developer (2022-Present)\n• Full Stack Developer (2020-2022)\n• Bachelor in Computer Science',
    'work': 'Mohammed has 5+ years of development experience:\n• Senior Full Stack Developer (2022-Present)\n• Full Stack Developer (2020-2022)\n• Bachelor in Computer Science',
    
    'contact': 'You can reach Mohammed at:\n📧 mohammedshazan888@gmail.com\n📞 7795074171\n📍 Bangalore, India',
    'email': 'Contact: mohammedshazan888@gmail.com',
    'phone': 'Contact: 7795074171',
    
    'react': 'Mohammed is proficient in React! He has built several React-based projects including e-commerce platforms and analytics dashboards.',
    'vue': 'Mohammed has experience with Vue.js! He has developed task management apps and other interactive applications using Vue.',
    'python': 'Mohammed is experienced with Python for backend development!',
    'node': 'Mohammed is skilled in Node.js for building scalable backend applications!',
    
    'testimonials': 'Check the Testimonials section to see what clients say about working with Mohammed!',
    'certification': 'Mohammed has several certifications:\n🏆 React Pro\n🏆 AWS Developer\n🏆 JavaScript Expert',
    
    'help': 'I can help you with:\n• Projects\n• Skills\n• Experience\n• Contact info\n• Technologies\n• Ask anything!',
    'what can you do': 'I can help you with:\n• Projects\n• Skills\n• Experience\n• Contact info\n• Technologies\n• Ask anything!',
    
    'thank you': 'You\'re welcome! 😊',
    'thanks': 'Happy to help! 😊',
    'bye': 'Goodbye! Feel free to chat again! 👋',
    'goodbye': 'See you later! 👋'
};

function toggleChatbot() {
    chatbotOpen = !chatbotOpen;
    if (chatbotOpen) {
        chatbotContainer.classList.add('open');
        chatbotInput.focus();
        chatbotBadge.style.display = 'none';
    } else {
        chatbotContainer.classList.remove('open');
    }
}

function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    if (isUser) {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${escapeHtml(text)}</p>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
    }
    
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getBotResponse(userInput) {
    const input = userInput.toLowerCase().trim();
    
    // Check for exact matches first
    if (chatbotResponses[input]) {
        return chatbotResponses[input];
    }
    
    // Check for partial matches
    for (const [key, response] of Object.entries(chatbotResponses)) {
        if (input.includes(key)) {
            return response;
        }
    }
    
    // Default responses
    const defaultResponses = [
        'That\'s interesting! 🤔 You might want to check the projects or skills section for more details.',
        'Great question! 💡 Feel free to explore different sections or ask me about projects, skills, or contact info.',
        'I\'m here to help! 😊 Try asking about projects, skills, experience, or how to contact Mohammed.',
        'That\'s a good point! You can also reach out to Mohammed directly through the contact form.',
        'Interesting! 🎯 Want to know more about Mohammed\'s work or skills?'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function sendMessage() {
    const message = chatbotInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, true);
    chatbotInput.value = '';
    
    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <p><span class="typing-dots">
                <span style="display: inline-block; width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%; animation: bounce 1.4s infinite;"></span>
                <span style="display: inline-block; width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%; animation: bounce 1.4s infinite 0.2s;"></span>
                <span style="display: inline-block; width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%; animation: bounce 1.4s infinite 0.4s;"></span>
            </span></p>
        </div>
    `;
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    
    // Simulate bot response delay
    setTimeout(() => {
        chatbotMessages.removeChild(typingDiv);
        const response = getBotResponse(message);
        addMessage(response, false);
    }, 600);
}

// Event listeners
chatbotToggle.addEventListener('click', toggleChatbot);
chatbotClose.addEventListener('click', toggleChatbot);

chatbotSend.addEventListener('click', sendMessage);
chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Initialize chatbot
document.addEventListener('DOMContentLoaded', () => {
    // Chatbot is already initialized in HTML
});
