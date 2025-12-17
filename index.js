// ===== Tabs - Improved Version =====
document.addEventListener('DOMContentLoaded', function() {
  const tabs = document.querySelectorAll('.tab-link');
  const contents = document.querySelectorAll('.choco-content');
  
  // Set default active tab on page load
  function setInitialActiveTab() {
    // Check if any tab is already active in HTML
    const activeTab = document.querySelector('.tab-link.active');
    
    if (!activeTab && tabs.length > 0) {
      // If no active tab, activate the first one
      tabs[0].classList.add('active');
      const firstTarget = tabs[0].getAttribute('data-target');
      if (firstTarget) {
        document.getElementById(firstTarget)?.classList.add('active');
      }
    } else if (activeTab) {
      // If there's an active tab in HTML, activate its content
      const target = activeTab.getAttribute('data-target');
      if (target) {
        document.getElementById(target)?.classList.add('active');
      }
    }
  }

  // Initialize tabs on page load
  setInitialActiveTab();

  // Tab switching functionality
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Deactivate all tabs and contents
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      
      // Activate clicked tab
      tab.classList.add('active');
      
      // Activate corresponding content
      const target = tab.getAttribute('data-target');
      if (target) {
        document.getElementById(target)?.classList.add('active');
      }
    });
  });

  const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // تغيير الأيقونة بين ☰ و ✖
  if (navLinks.classList.contains("active")) {
    menuToggle.textContent = "✖";
  } else {
    menuToggle.textContent = "☰";
  }
});
});