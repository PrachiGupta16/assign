// 1. Change Greeting Header on Button Click
    const greetBtn = document.getElementById('greetBtn');
    const nameInput = document.getElementById('nameInput');
    const greetingHeader = document.getElementById('greeting');

    greetBtn.addEventListener('click', function() {
      const name = nameInput.value.trim();
      if (name) {
        greetingHeader.textContent = `Hello, ${name}`;
      } else {
        greetingHeader.textContent = 'Hello';
      }
    });

    // 2. Change Box Background Color on Click
    const boxes = document.querySelectorAll('.box');

    boxes.forEach(function(box) {
      box.addEventListener('click', function() {
        const targetColor = box.getAttribute('data-color');
        box.style.backgroundColor = targetColor;

        // Dynamic text color for readability against dark/light backgrounds
        if (targetColor === 'yellow') {
          box.style.color = '#000000';
        } else {
          box.style.color = '#ffffff';
        }
      });
    });
