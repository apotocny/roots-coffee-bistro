
// Hamburger menü

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Menüyü kapat" : "Menüyü aç"
    );

});

// Bağlantıya tıklandığında mobil menüyü kapat

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Menüyü aç");

    });

});

// Dijital menü kategori filtreleme

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        menuCards.forEach(card => {

            if (category === "all" ||
                card.dataset.category === category) {

                card.style.display = "";

            } else {

                card.style.display = "none";

            }

        });

    });

});

// Rezervasyon - Geçmiş tarihleri engelleme

const reservationDate = document.getElementById("reservation-date");

const today = new Date();

const year = today.getFullYear();

const month = String(today.getMonth() + 1).padStart(2, "0");

const day = String(today.getDate()).padStart(2, "0");

const minDate = `${year}-${month}-${day}`;

reservationDate.min = minDate;

// Rezervasyon - Telefon numarası doğrulama

const reservationPhone = document.getElementById("reservation-phone");

function validateReservationPhone() {

    const phone = reservationPhone.value.replace(/\s/g, "");

    const phonePattern = /^05[0-9]{9}$/;

    if (phone === "" || phonePattern.test(phone)) {

        reservationPhone.setCustomValidity("");

    } else {

        reservationPhone.setCustomValidity(
            "Lütfen 05 ile başlayan 11 haneli bir telefon numarası giriniz."
        );

    }

}

reservationPhone.addEventListener("input", validateReservationPhone);

reservationPhone.addEventListener("blur", () => {

    validateReservationPhone();

    reservationPhone.reportValidity();

});

// Rezervasyon - Ad Soyad doğrulama

const reservationName = document.getElementById("reservation-name");

function validateReservationName() {

    const name = reservationName.value.trim();

    if (name === "") {
        reservationName.setCustomValidity(
            "Lütfen adınızı ve soyadınızı giriniz."
        );
    } else {
        reservationName.setCustomValidity("");
    }
}

// Rezervasyon - Geçmiş saat doğrulama

const reservationTime = document.getElementById("reservation-time");

function validateReservationTime() {

    const selectedDate = reservationDate.value;
    const selectedTime = reservationTime.value;

    reservationTime.setCustomValidity("");

    if (selectedDate === "" || selectedTime === "") {
        return;
    }

    const selectedDateTime = new Date(
        `${selectedDate}T${selectedTime}`
    );

    const now = new Date();

    if (selectedDateTime <= now) {
        reservationTime.setCustomValidity(
            "Lütfen ileri bir tarih ve saat seçiniz."
        );
    }
}

// Rezervasyon - Dinamik buton kontrolü

const reservationForm = document.getElementById("reservation-form");

const reservationButton = reservationForm.querySelector(".reservation-btn");

function updateReservationButton() {

    validateReservationName();

    validateReservationPhone();

    validateReservationTime();

    reservationButton.disabled = !reservationForm.checkValidity();

}

reservationForm.addEventListener("input", updateReservationButton);

reservationForm.addEventListener("change", updateReservationButton);

// Rezervasyon - Onay ekranını göster

reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    updateReservationButton();

    if (!reservationForm.checkValidity()) {
        reservationForm.reportValidity();
        return;
    }

    const name = document.getElementById("reservation-name").value.trim();
    const date = reservationDate.value;
    const time = document.getElementById("reservation-time").value;
    const guests = document.getElementById("reservation-guests").value;

    successMessage.textContent =
        `Sayın ${name}, demo rezervasyon formunuz başarıyla tamamlandı.`;

    successDate.textContent = date.split("-").reverse().join(".");
    successTime.textContent = time;
    successGuests.textContent = `${guests} Kişi`;

    reservationForm.hidden = true;
    reservationSuccess.hidden = false;

    reservationSuccess.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Sayfa açıldığında formu kontrol et

updateReservationButton();

// Rezervasyon - Onay ekranı bağlantıları

const reservationSuccess = document.getElementById("reservation-success");

const successMessage = document.getElementById("success-message");

const successDate = document.getElementById("success-date");

const successTime = document.getElementById("success-time");

const successGuests = document.getElementById("success-guests");

const newReservationButton = document.getElementById("new-reservation-btn");

// Rezervasyon - Yeni rezervasyon oluştur

newReservationButton.addEventListener("click", () => {

    reservationForm.reset();

    reservationSuccess.hidden = true;
    reservationForm.hidden = false;

    updateReservationButton();

    reservationForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Yukarı Çık Butonu

const backToTopButton = document.getElementById("back-to-top");

function updateBackToTopButton() {

    backToTopButton.hidden = window.scrollY <= 400;

}

window.addEventListener("scroll", updateBackToTopButton);

updateBackToTopButton();

// Yukarı Çık - Tıklama işlemi

backToTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
document.querySelectorAll(".date-time-wrapper").forEach(wrapper => {
    const input = wrapper.querySelector("input");

    function updatePlaceholder() {
        wrapper.classList.toggle("has-value", input.value !== "");
    }

    input.addEventListener("input", updatePlaceholder);
    input.addEventListener("change", updatePlaceholder);
    input.addEventListener("blur", updatePlaceholder);

    input.form?.addEventListener("reset", () => {
        setTimeout(updatePlaceholder, 0);
    });

    updatePlaceholder();
});