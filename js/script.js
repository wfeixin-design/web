/* 阿滿紅豆冰 互動腳本 */
document.addEventListener('DOMContentLoaded', () => {

  // 1. 手機端漢堡選單控制
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  // 2. 冰品點餐試算器邏輯
  const BASE_PRICE = 40;
  let quantity = 1;

  const qtyText = document.getElementById('qtyText');
  const totalPriceEl = document.getElementById('totalPrice');
  const minusBtn = document.getElementById('minusBtn');
  const plusBtn = document.getElementById('plusBtn');
  const toppingCbs = document.querySelectorAll('.topping-cb');
  const orderBtn = document.getElementById('orderBtn');

  function calculateTotal() {
    let toppingTotal = 0;
    toppingCbs.forEach(cb => {
      if (cb.checked) {
        toppingTotal += parseInt(cb.value, 10);
      }
    });
    const finalPrice = (BASE_PRICE + toppingTotal) * quantity;
    totalPriceEl.textContent = finalPrice;
  }

  minusBtn.addEventListener('click', () => {
    if (quantity > 1) {
      quantity--;
      qtyText.textContent = quantity;
      calculateTotal();
    }
  });

  plusBtn.addEventListener('click', () => {
    quantity++;
    qtyText.textContent = quantity;
    calculateTotal();
  });

  toppingCbs.forEach(cb => {
    cb.addEventListener('change', calculateTotal);
  });

  orderBtn.addEventListener('click', () => {
    const total = totalPriceEl.textContent;
    alert(`🎉 預訂成功！\n您共點了 ${quantity} 碗「招牌紅豆冰」（含加購配料）。\n總計金額：NT$ ${total}\n歡迎造訪鹿港老街時前來店內享用！`);
  });

  // 3. 店狗互動彩蛋
  const dogCard = document.getElementById('dogCard');
  let barks = 0;
  const barksList = [
    "汪！歡迎光臨阿滿紅豆冰！🐶",
    "汪汪！今天天氣真好，適合來一碗古早味冰品！🍧",
    "汪！店裡的紅豆都是阿滿精心熬煮的喔！✨"
  ];

  dogCard.addEventListener('click', () => {
    const message = barksList[barks % barksList.length];
    barks++;
    alert(`🐾 阿滿店狗對你說：\n"${message}"`);
  });

  // 4. 回頂部按鈕與導覽高亮
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.style.display = 'block';
    } else {
      backToTopBtn.style.display = 'none';
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
