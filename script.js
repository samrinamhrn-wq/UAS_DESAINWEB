document.addEventListener("DOMContentLoaded", function() {
    const greeting = document.getElementById("greetingText");
    if (greeting) {
        const jam = new Date().getHours(); 
        let pesan = "";

        if (jam >= 5 && jam < 11) {
            pesan = "☀️ Selamat Pagi, Sweet Lovers!";
        } else if (jam >= 11 && jam < 15) {
            pesan = "🌤️ Selamat Siang, Sweet Lovers!";
        } else if (jam >= 15 && jam < 18) {
            pesan = "🌥️ Selamat Sore, Sweet Lovers!";
        } else {
            pesan = "🌙 Selamat Malam, Sweet Lovers!";
        }
        
        greeting.innerText = pesan;
    }
});