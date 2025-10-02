let userCard= document.getElementById("card");
let btn= document.getElementById("btn");
btn.addEventListener("click",function(e){
  e.preventDefault();
    fetch("https://randomuser.me/api/")
    .then(response => response.json())
     .then(data => {
          let user = data.results[0];
          userCard.innerHTML = `
            <img src="${user.picture.large}" alt="User Image"><br>
            <h2>${user.name.first} ${user.name.last}</h2>
            <p>Email: ${user.email}</p>
            <p>Location: ${user.location.city}, ${user.location.country}</p>
          `;
        })
        .catch(error => {
          userCard.innerHTML = "<p>Failed to load user 😢</p>";
          console.error("Error:", error);
        });
});