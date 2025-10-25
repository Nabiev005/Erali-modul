document.addEventListener("DOMContentLoaded", () => {
  // Показываем страницу при загрузке
  document.body.classList.add("show");

  // Обрабатываем все ссылки
  const links = document.querySelectorAll("a[href]");
  links.forEach(link => {
    link.addEventListener("click", function(e) {
      const href = this.getAttribute("href");

      // Проверяем, что это локальная ссылка
      if (href && !href.startsWith("#") && !href.startsWith("http")) {
        e.preventDefault();
        document.body.classList.remove("show"); // запускаем fade out
        setTimeout(() => {
          window.location.href = href;
        }, 800); // время совпадает с transition
      }
    });
  });
});