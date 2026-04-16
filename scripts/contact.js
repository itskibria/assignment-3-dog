const btn = document.getElementById("submit-button");

btn.addEventListener("click", function(e) {
    e.preventDefault();

    const main = document.getElementById("contact-page");

    main.innerHTML = "";

    const message = document.createElement("p");
    message.textContent = "Thank you for your message";

    message.style.fontSize = "24px";
    message.style.textAlign = "center";
    message.style.marginTop = "100px";

    main.appendChild(message);
});