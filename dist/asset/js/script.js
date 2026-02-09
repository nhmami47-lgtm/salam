//النافذة الجانبية للسة
  const cart = document.getElementById("cartSidebar");
  const overlay = document.getElementById("overlay");

  function toggleCart() {
    cart.classList.toggle("translate-x-full");
    overlay.classList.toggle("hidden");
  }

  document.getElementById("cartBtn").addEventListener("click", toggleCart);

  // الموبايل
  const menu = document.getElementById("menu");
  document.getElementById("mobileBtn").onclick = () => {
    menu.classList.toggle("hidden");
  };


//سلايدر
  let index = 0;
  const slider = document.getElementById("slider");

  function showSlide() {
    slider.style.transform = `translateX(-${index * 100}%)`;
  }

  function nextSlide() {
    index = (index + 1) % 3;
    showSlide();
  }

  function prevSlide() {
    index = (index - 1 + 3) % 3;
    showSlide();
  }

  // تشغيل تلقائي
  setInterval(nextSlide, 4000);


//لتفعيل التاب
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // إزالة تفعيل جميع الأزرار
      tabButtons.forEach(b => b.classList.remove("border-green-700", "text-green-700"));
      tabButtons.forEach(b => b.classList.add("border-transparent", "text-gray-700"));

      // إخفاء كل الـ Tabs
      tabContents.forEach(tc => tc.classList.add("hidden"));

      // تفعيل الزر الحالي والتاب
      btn.classList.add("border-green-700", "text-green-700");
      btn.classList.remove("border-transparent", "text-gray-700");

      const tab = btn.dataset.tab;
      document.getElementById(tab).classList.remove("hidden");
    });
  });


  // اضبط الوقت النهائي للعدّاد (مثال: 5 أيام من الآن)
  const countDownDate = new Date();
  countDownDate.setDate(countDownDate.getDate() + 5);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2,"0");
    document.getElementById("hours").innerText = hours.toString().padStart(2,"0");
    document.getElementById("minutes").innerText = minutes.toString().padStart(2,"0");
    document.getElementById("seconds").innerText = seconds.toString().padStart(2,"0");

    if(distance < 0){
      clearInterval(countdownInterval);
      document.getElementById("days").innerText = "00";
      document.getElementById("hours").innerText = "00";
      document.getElementById("minutes").innerText = "00";
      document.getElementById("seconds").innerText = "00";
    }
  }

  const countdownInterval = setInterval(updateCountdown, 1000);
  updateCountdown();





