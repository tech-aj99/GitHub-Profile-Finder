let searchBtn = document.getElementById("searchBtn");
let usernameinp = document.getElementById("username");
let card = document.getElementById("profile");

function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`).then((raw) => {
        if(!raw.ok) throw new Error("User not found.");
        return raw.json();
    });
}

function getRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos`).then((raw) =>{
        if(!raw.ok) throw new Error("Failed to fetch repos...");
        return raw.json();
    });
}

function decorateProfileData(details){
    console.log(details);
   let data = `<img src="${details.avatar_url}" alt="GitHub Avatar" width="120" style="border-radius: 50%; margin-bottom: 15px;" />
      <h3>${details.name}</h3>
      <p><strong>Bio:</strong>${details.bio}</p>
      <p><strong>Location:</strong>${details.location}</p>
      <p><strong>Public Repos:</strong>${details.public_repos}</p>
      <p><strong>Followers:</strong>${details.followers}</p>
      <p><strong>Following:</strong>${details.following}</p>
      <p><strong>Company:</strong>${details.company}</p>`

      card.innerHTML = data;
}



searchBtn.addEventListener("click",function(event){
    event.preventDefault();    // prevent from reload
    let username = usernameinp.value.trim();
    if(username.length > 0){
        getProfileData(username).then((data) => {
            decorateProfileData(data);
        });
    }
    else{
        alert("error displayed");
    }
});



