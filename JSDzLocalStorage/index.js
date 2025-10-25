document.addEventListener("DOMContentLoaded", () => 
{
    const form = document.getElementById('form');
    form.addEventListener("submit", (e)=> 
        {
            e.preventDefault();
            const data =
            {
                name: document.getElementById("fullname").value.trim(),
                email:document.getElementById("email").value.trim(),
                password:document.getElementById("password").value.trim(),
                country:document.getElementById("country").value.trim(),
                birthdate:document.getElementById("birthdate").value.trim(),
                message:document.getElementById("message").value.trim(),
                newsletter:document.getElementById("newsletter").value.trim(),
                terms: document.getElementById("terms").value.trim(),
                id:Date.now()
            };
            let info = JSON.parse(localStorage.getItem("information")) || [];
            const existingIndex = info.findIndex(p => p.id === info.id);
            if (existingIndex !== -1) 
            {
            info[existingIndex] = data;
            } 
            else 
            {
            info.push(data);
            }

            localStorage.setItem("information", JSON.stringify(info))
        });
});