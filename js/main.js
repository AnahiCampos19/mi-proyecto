document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const menuIcon = document.getElementById("menu-icon");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.createElement("div");

  // Crear un overlay dinámicamente
  overlay.className = "overlay";
  document.body.appendChild(overlay);

  // Manejar el clic en el botón hamburguesa
  hamburger.addEventListener("click", () => {
      sidebar.classList.toggle("show");
      overlay.classList.toggle("active");

      // Cambiar el icono entre 'fa-bars' y 'fa-times'
      if (sidebar.classList.contains("show")) {
          menuIcon.classList.remove("fa-bars");
          menuIcon.classList.add("fa-times");
      } else {
          menuIcon.classList.remove("fa-times");
          menuIcon.classList.add("fa-bars");
      }
  });

  // Cerrar el menú al hacer clic en el overlay
  overlay.addEventListener("click", () => {
      sidebar.classList.remove("show");
      overlay.classList.remove("active");
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
  });
});
