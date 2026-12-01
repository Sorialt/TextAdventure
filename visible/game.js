const event_card_title = document.querySelector("#event_card_title_initial");
event_card_title.innerHTML="Initial Title";
const event_card_text = document.querySelector("#event_card_text_initial")
event_card_text.innerHTML="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."

const event_card = document.querySelector(".event_card")

const event_card_field = document.querySelector("#event_card_field")

let newCard = document.createElement("div")
newCard.classList.add("event_card")
event_card_field.appendChild(newCard)
let newCardTitle = document.createTextNode("temp new title")
newCard.appendChild(newCardTitle)
let newCardImage = document.create
//event_card_field.appendChild(newCard)


function create_image(src, alt, title){
    let img = document.createElement('img');
    img.src = src;
    if ( alt != null ) img.alt = alt;
    if ( title != null ) img.title = title;
    return img;
}




