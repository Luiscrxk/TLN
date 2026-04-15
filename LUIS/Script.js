function addReview(){
    const input = document.getElementById("review-input");
    const container = document.getElementById("reviews-container");

    const text = input.value.trim();

    if(text === "") return;

    // Crear reseña
    const p = document.createElement("p");
    p.textContent = text;

    container.appendChild(p);

    // Guardar en localStorage
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    reviews.push(text);
    localStorage.setItem("reviews", JSON.stringify(reviews));

    // Limpiar input
    input.value = "";
}

window.addEventListener("load", () => {
    const container = document.getElementById("reviews-container");
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    reviews.forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        container.appendChild(p);
    });
});
function renderReviews(){
    const container = document.getElementById("reviews-container");
    container.innerHTML = "";

    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    reviews.slice(-3).forEach((review, index) => { // 🔥 SOLO 3
        const div = document.createElement("div");
        div.classList.add("review-item");

        div.innerHTML = `
            <p><strong>${review.name}:</strong> ${review.text}</p>
            <button onclick="deleteReview(${index})">Eliminar</button>
        `;

        container.appendChild(div);
    });
}