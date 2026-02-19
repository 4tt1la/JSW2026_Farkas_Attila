document.addEventListener("DOMContentLoaded", () => {
    
    const chips = document.querySelectorAll('.filter');
    const sections = document.querySelectorAll('.szekcio');

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const category = chip.dataset.category;

            sections.forEach(section => {
                if (category === 'all' || section.id === category) {
                    section.style.display = 'block';
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });

    const form = document.getElementById('calcForm');
    const dialog = document.getElementById('resultDialog');
    const resultText = document.getElementById('resultText');
    const closeBtn = document.getElementById('closeBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const h = parseFloat(document.getElementById('hosszusag').value);
        const sz = parseFloat(document.getElementById('szelesseg').value);
        const m = parseFloat(document.getElementById('magassag').value);

        if (h > 0 && sz > 0 && m > 0) {
            const eredmeny = h * sz * m;
            resultText.innerHTML = `Maximum <strong>${eredmeny} cm<sup>3</sup></strong> térkitöltőre lenne szükséged.`;
            dialog.showModal();
            form.reset();
        } else {
            alert("Kérlek, csak 0-nál nagyobb számokat adj meg!");
        }
    });

    closeBtn.addEventListener('click', () => {
        dialog.close();
    });
});