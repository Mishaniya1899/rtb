async function getUsers() {
    try {
   
        const res = await fetch("https://jsonplaceholder.typicode.com/comments")
        const data = await res.json()
        

        document.querySelector(".users").innerHTML = "";

        data.forEach(comment => { 
            document.querySelector(".users").innerHTML += `
                <div class="users-card">
                    <!-- У комментариев есть name, email и body -->
                    <h2>${comment.name}</h2>
                    <p><strong>Email:</strong> ${comment.email}</p>
                    <p>${comment.body.slice(0, 100)}...</p> 
                    <a href="mailto:${comment.email}">Ответить автору</a>
                </div>`
        });
        
    } catch (error) {
        console.error("Ошибка при получении данных");
    }
}
getUsers()