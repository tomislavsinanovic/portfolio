function sidebar() {
    const sidebar=document.querySelector(".sidebar");
    sidebar.style.display = "flex";
}
function sakrij() {
    const sidebar=document.querySelector(".sidebar");
    sidebar.style.display = "none";
}
/*document.addEventListener("DOMContentLoaded", function() {
    const prozor = document.getElementById("prompt");
    const submitBtn = document.getElementById("ok");
    const output = document.getElementById("output");
    const ime = document.getElementById("ime");

    submitBtn.addEventListener("click", function() {
        const name = ime.value.trim();
        const spolInput = document.querySelector('input[name="spol"]:checked');
        let spol = "musko";
            if (spolInput) {
                spol = spolInput.value;
                }
        let pozdrav = "Dobrodošao";
            if (spol === "zensko") {
                pozdrav = "Dobrodošla";
                }
            if (name) {
                output.textContent = pozdrav + ", " + name + "!";
                } else {
                    output.textContent = "Dobro došao/la!";
                }
                prozor.style.display = "none";
                document.querySelector(".hero-text h1").classList.add("crta");
    });
});*/
const form = document.getElementById("contact-form");
const statusForme = document.getElementById("form-status");

form.addEventListener("submit", async function(event) {
    event.preventDefault(); // Sprječava standardno osvježavanje stranice
    
    const data = new FormData(event.target);
    
    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: data,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            statusForme.innerHTML = "Hvala! Vaša poruka je uspješno poslana.";
            statusForme.style.color = "green"; // Možeš prilagoditi stil kroz CSS
            form.reset(); // Čisti formu nakon slanja
        } else {
            const errorData = await response.json();
            if (errorData.hasOwnProperty('errors')) {
                statusForme.innerHTML = errorData.errors.map(error => error.message).join(", ");
            } else {
                statusForme.innerHTML = "Ups! Dogodio se problem pri slanju.";
            }
            statusForme.style.color = "red";
        }
    } catch (error) {
        statusForme.innerHTML = "Ups! Došlo je do mrežne greške.";
        statusForme.style.color = "red";
    }
});

