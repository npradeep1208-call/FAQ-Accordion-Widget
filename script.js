

document.addEventListener("DOMContentLoaded", () => {
  const accordion = document.getElementById("faqAccordion");
  if (!accordion) return;

  const searchInput = document.getElementById("faqSearch");
  const multiOpen = accordion.dataset.multi === "true"; 
  const items = Array.from(accordion.querySelectorAll(".faq-item"));

  
  items.forEach((item, index) => {
    const btn = item.querySelector(".faq-toggle");
    const panel = item.querySelector(".faq-panel");
    const panelInner = panel.querySelector(".panel-inner");

    if (!btn.id) btn.id = `faq-toggle-${index+1}`;
    if (!panel.id) panel.id = `faq-panel-${index+1}`;

  
    btn.setAttribute("aria-controls", panel.id);
    panel.setAttribute("aria-labelledby", btn.id);

   
    panel.style.height = "0px";

 
    btn.addEventListener("click", () => toggleItem(item, true));

    
    btn.addEventListener("keydown", (e) => handleHeaderKeydown(e, index));

    
    const ro = new ResizeObserver(() => {
      if (item.classList.contains("open")) {
        
        const contentH = panelInner.offsetHeight;
        panel.style.height = contentH + "px";
      }
    });
    ro.observe(panelInner);
  });

  
  function toggleItem(item, userInitiated = false) {
    const btn = item.querySelector(".faq-toggle");
    const panel = item.querySelector(".faq-panel");
    const panelInner = panel.querySelector(".panel-inner");
    const isOpen = item.classList.contains("open");

    if (isOpen) {
      
      const currentHeight = panelInner.offsetHeight;
    
      panel.style.height = currentHeight + "px";
      
      void panel.offsetHeight;
      panel.style.height = "0px";
      item.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    
      panel.addEventListener("transitionend", function handler(e) {
        if (e.propertyName === "height") panel.hidden = true;
        panel.removeEventListener("transitionend", handler);
      });
    } else {
     
      if (!multiOpen) {
        items.forEach((other) => {
          if (other !== item && other.classList.contains("open")) {
            closeItemImmediate(other);
          }
        });
      }
      panel.hidden = false;
      item.classList.add("open");
    
      const contentH = panelInner.offsetHeight;
      panel.style.height = contentH + "px";
      btn.setAttribute("aria-expanded", "true");

    
      panel.addEventListener("transitionend", function handler(e) {
        if (e.propertyName === "height") {
          
          panel.style.height = "auto";
          panel.removeEventListener("transitionend", handler);
        }
      });
    }

    
    if (userInitiated) btn.focus();
  }

  
  function closeItemImmediate(item) {
    const btn = item.querySelector(".faq-toggle");
    const panel = item.querySelector(".faq-panel");
    const panelInner = panel.querySelector(".panel-inner");
    
    item.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    panel.hidden = true;

    panel.style.height = "0px";
  }

 
  function handleHeaderKeydown(e, index) {
    const key = e.key;
    const btns = items.map(i => i.querySelector(".faq-toggle"));
    let targetIndex = null;

    if (key === "ArrowDown") {
      e.preventDefault();
      targetIndex = (index + 1) % btns.length;
      btns[targetIndex].focus();
    } else if (key === "ArrowUp") {
      e.preventDefault();
      targetIndex = (index - 1 + btns.length) % btns.length;
      btns[targetIndex].focus();
    } else if (key === "Home") {
      e.preventDefault();
      btns[0].focus();
    } else if (key === "End") {
      e.preventDefault();
      btns[btns.length - 1].focus();
    } else if (key === "Enter" || key === " ") {
     
      e.preventDefault();
      items[index].querySelector(".faq-toggle").click();
    }
  }

 
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      items.forEach(item => {
        const text = item.querySelector(".panel-inner").innerText.toLowerCase() +
                     item.querySelector(".faq-toggle").innerText.toLowerCase();
        const match = q === "" || text.includes(q);
        item.style.display = match ? "" : "none";
      });
    });
  }
});
