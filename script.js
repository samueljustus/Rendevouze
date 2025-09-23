
const cardData = [

    {
        title: "ISWIS Live show",
        date: "sun, oct 3",
        time: "6pm",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        imgSrc: "img/what-i-said.svg",
        imgAlt: "ISWIS Live show image",
        detailsLink: "#"
    },


    {
        title: "Basket Mouth Live",
        date: "fri, oct 8",
        time: "8pm",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        imgSrc: "img/basket.svg",
        imgAlt: "Basket Mouth Live image",
        detailsLink: "#"
    },


    {
        title: "Nativ5 Live show",
        date: "sat, oct 9",
        time: "7pm",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        imgSrc: "img/nativ5.svg",
        imgAlt: "Nativ5 Live show image",
        detailsLink: "#"
    }
]


const displayCards = (data) => {
    const container = document.getElementById('event-cards');
    const card = document.createElement('div');
    card.className = "max-w-[421px] border-2 border-[#E0E0E0] rounded-lg";

    const imgDiv = document.createElement('div');
    const img = document.createElement('img');
    img.src = data.imgSrc;
    img.alt = data.imgAlt   ;
    imgDiv.appendChild(img);
    card.appendChild(imgDiv);

    const contentDiv = document.createElement('div');
    contentDiv.className = "px-4 py-4";
    const title = document.createElement('h2');
    title.className = "font-bold";
    title.textContent = data.title;
    contentDiv.appendChild(title);
    const date = document.createElement('p');
    date.className = "text-[13px] font-medium";
    date.innerHTML = `${data.date} <span><img class="inline" src="img/Ellipse 1.svg" alt="circle elipse"></span> ${data.time}`;
    contentDiv.appendChild(date);
    const description = document.createElement('p');
    description.className = "mt-3 text-[13px]";
    description.textContent = data.description;
    contentDiv.appendChild(description);
    const viewDetails = document.createElement('p');
    viewDetails.className = "py-5 text-[#7a3eae]";
    viewDetails.innerHTML = 'View details <span><img class="inline text-[#7a3eae]" src="img/Arrow--up-right.svg" alt="arrow up right"></span>';
    contentDiv.appendChild(viewDetails);
    card.appendChild(contentDiv);
    container.appendChild(card);

};

cardData.map((data) => {
    return displayCards(data);
})










