const event_card_title = document.querySelector("#event_card_title_initial");
const event_card_text = document.querySelector("#event_card_text_initial")

event_card_text.innerHTML="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
event_card_title.innerHTML="Initial Title";

const event_card = document.querySelector(".event_card")
const event_card_field = document.querySelector("#event_card_field")

let username = ""
let user_response

document.querySelector("#intro_input").addEventListener("keydown", function(e){
    if(e.code=="Enter"){
        event_card_field.hidden = false;
        document.querySelector("#intro").hidden = true;
        username = this.value;
        console.log(username)
    }
})

//need to make a response and event request form, will do after some sleep
// form.addEventListener("submit", async (event) => {
//   event.preventDefault();
//   showMessage("");
//   submitButton.disabled = true;

//   try {
//     const data = await request(`/api/${mode}`, {
//       method: "POST",
//       body: JSON.stringify({
//         username: form.elements.username.value,
//         password: password.value
//       })
//     });
//     showSignedIn(data.user);
//   } catch (error) {
//     showMessage(error.message);
//   } finally {
//     submitButton.disabled = false;
//   }
// });


for (let i = 1; i<20;i++){
    create_new_card('tempimage');
}

function create_new_card(image){
    let newCard = document.createElement("div")
    newCard.classList.add("event_card")
    event_card_field.appendChild(newCard)
    let newCardTitle = document.createTextNode("temp new title")
    //newCardTitle.classList.add("event_card_title")
    newCard.appendChild(newCardTitle)
    let newCardImage = create_image("images/" + image + ".png", "temporary image", "temporary image")
    newCardImage.classList.add("event_card_image")
    newCard.appendChild(newCardImage)
    let newCardText = document.createTextNode("temp new card text")
    //newCardtext.classList.add("event_card_text")
    newCard.appendChild(newCardText)
    //event_card_field.appendChild(newCard)
}


function create_image(src, alt, title){
    let img = document.createElement('img');
    img.src = src;
    if ( alt != null ) img.alt = alt;
    if ( title != null ) img.title = title;
    return img;
}

fetch("/api/asdf")
  .then((res) => res.json())
  .then((data) => console.log(data.message))
  .catch((error) => console.error("Request failed:", error));