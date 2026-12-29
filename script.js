
const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

billingToggle.addEventListener("change", function () {

    prices.forEach(function (price) {

        if (billingToggle.checked) {
            const yearlyPrice = price.dataset.year;
            price.textContent = "$" + yearlyPrice;
        } else {
            const monthlyPrice = price.dataset.month;
            price.textContent = "$" + monthlyPrice;
        }

    });

});
