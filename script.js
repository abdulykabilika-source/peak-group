const form = document.querySelector(".quote-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = form.querySelector("input[type='text']").value;
    const phone = form.querySelector("input[type='tel']").value;
    const service = form.querySelector("select").value;
    const message = form.querySelector("textarea").value;

    const whatsappMessage =
        "Hello Peak Group,%0A%0A" +
        "Name: " + name + "%0A" +
        "Phone: " + phone + "%0A" +
        "Service: " + service + "%0A" +
        "Order Details: " + message;

    const whatsappNumber = "255612291302";

    const whatsappURL =
        "https://wa.me/" + whatsappNumber + "?text=" + whatsappMessage;

    window.open(whatsappURL, "_blank");
});