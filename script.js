// Wrap everything so script runs after DOM is ready
document.addEventListener('DOMContentLoaded', () => {


  /* ===========================
     TAB SYSTEM (Updated for Welcome)
  ============================*/


  const tabs = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-pane');


  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {


      // Remove active from all
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));


      // Activate clicked tab + matching pane
      tab.classList.add('active');
      if (panes[index]) {
        panes[index].classList.add('active');
      }
    });
  });

  /* ===========================
     MODAL SYSTEM (Members Tab)
  ============================*/

  const modal = document.getElementById("memberModal");
  const modalContent = document.querySelector(".modal-content");
  const modalImage = document.getElementById("modalImage");
  const modalName = document.getElementById("modalName");
  const modalRole = document.getElementById("modalRole");
  const modalDescription = document.getElementById("modalDescription");
  const modalClose = document.querySelector(".modal-close");

  // All member images
  const memberImgs = document.querySelectorAll('.member-img');

  memberImgs.forEach(img => {
    img.addEventListener('click', () => {
      // Fill modal with member details
      modalImage.src = img.src;
      modalImage.alt = img.dataset.name || "Member image";

      modalName.textContent = img.dataset.name || "";
      modalRole.textContent = img.dataset.role || "";
      modalDescription.textContent = img.dataset.desc || "";

      // Show modal
      modal.style.display = "flex";

      // Prevent background scrolling
      document.body.style.overflow = "hidden";
    });
  });

  // Close modal function
  const closeModal = () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
  };

  // Close when clicking X
  modalClose.addEventListener('click', closeModal);

  // Close when clicking outside modal content
  modal.addEventListener('click', (event) => {
    if (!modalContent.contains(event.target)) {
      closeModal();
    }
  });

  // Close with ESC key
  window.addEventListener('keydown', (event) => {
    if (event.key === "Escape" && modal.style.display === "flex") {
      closeModal();
    }
  });

});