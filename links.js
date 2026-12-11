// links.js
const myLinks = [
  {
    id: "twitch",
    name: "Twitch",
    url: "https://www.twitch.tv/voiceinsidegalaxy",
    type: "icon",
    iconClass: "fa-brands fa-twitch",
    colorClass: "bg-twitch"
  },
  {
    id: "vigmarket",
    name: "VIG Market",
    url: "https://t.me/voiceinsidegalaxy_bot",
    type: "svg",
    svgPath: "M28.908,12.571a.952.952,0,0,0-.1-.166,3.146,3.146,0,0,0-.118-.423c-.006-.016-.012-.032-.02-.048L25.917,5.6A1,1,0,0,0,25,5H7a1,1,0,0,0-.917.6l-2.77,6.381a2.841,2.841,0,0,0,0,2.083A4.75,4.75,0,0,0,6,16.609V27a1,1,0,0,0,1,1H25a1,1,0,0,0,1-1V16.609a4.749,4.749,0,0,0,2.687-2.543,2.614,2.614,0,0,0,.163-.655A1.057,1.057,0,0,0,28.908,12.571ZM13,26V20h2v6Zm4,0V20h2v6Zm7,0H21V19a1,1,0,0,0-1-1H12a1,1,0,0,0-1,1v7H8V17a5.2,5.2,0,0,0,4-1.8,5.339,5.339,0,0,0,8,0A5.2,5.2,0,0,0,24,17Zm2.837-12.7A3.015,3.015,0,0,1,24,15a2.788,2.788,0,0,1-3-2.5,1,1,0,0,0-2,0A2.788,2.788,0,0,1,16,15a2.788,2.788,0,0,1-3-2.5,1,1,0,0,0-2,0A2.788,2.788,0,0,1,8,15a3.016,3.016,0,0,1-2.838-1.7.836.836,0,0,1,0-.571L7.656,7H24.344l2.477,5.7A.858.858,0,0,1,26.837,13.3Z",
    colorClass: "bg-boosty"
  },
  {
    id: "donatepay",
    name: "DonatePay",
    url: "https://new.donatepay.ru/donate/voiceinsidegalaxy",
    type: "icon",
    iconClass: "fa-solid fa-dollar-sign",
    colorClass: "bg-donatepay"
  },
  {
    id: "telegram",
    name: "Telegram",
    url: "https://t.me/voiceinsideglxy",
    type: "svg",
    svgPath: "M129.362 93.057q-16.659 6.93-66.588 28.682-8.107 3.225-8.494 6.308c-.436 3.475 3.916 4.844 9.842 6.707l.12.038q1.155.361 2.377.756c5.83 1.895 13.672 4.113 17.749 4.201q5.547.12 12.382-4.574 46.65-31.491 48.162-31.833c.711-.162 1.696-.365 2.364.228.668.594.602 1.718.531 2.019-.431 1.838-17.512 17.718-26.351 25.936l-.074.068c-2.717 2.526-4.64 4.315-5.037 4.726-.894.93-1.807 1.81-2.684 2.655-5.415 5.221-9.477 9.136.226 15.53 4.649 3.064 8.373 5.6 12.085 8.128l.031.02c4.064 2.768 8.119 5.53 13.365 8.968 1.336.876 2.613 1.787 3.856 2.673 4.731 3.372 8.981 6.402 14.232 5.919 3.051-.281 6.202-3.149 7.803-11.706 3.782-20.221 11.218-64.035 12.936-82.09.15-1.582-.039-3.606-.191-4.495-.152-.888-.47-2.155-1.625-3.092-1.368-1.11-3.48-1.344-4.424-1.328-4.295.076-10.884 2.367-42.593 15.556",
    colorClass: "bg-telegram"
  },
  {
    id: "tiktok",
    name: "TikTok",
    url: "https://www.tiktok.com/@voice.inside.galaxy?_r=1&_t=ZN-9BjDHAW3i46",
    type: "icon",
    iconClass: "fa-brands fa-tiktok",
    colorClass: "bg-tiktok"
  },
  {
    id: "youtube",
    name: "YouTube",
    url: "https://youtube.com/@v.i.galaxy",
    type: "icon",
    iconClass: "fa-brands fa-youtube",
    colorClass: "bg-youtube"
  },
  {
    id: "spotify",
    name: "Spotify",
    url: "https://open.spotify.com/user/313rqoqvjkmruuufizzlne3kd5gm",
    type: "icon",
    iconClass: "fa-brands fa-spotify",
    colorClass: "bg-spotify"
  },
  {
    id: "applemusic",
    name: "Apple Music",
    url: "https://music.apple.com/",
    type: "icon",
    iconClass: "fa-brands fa-apple",
    colorClass: "bg-apple"
  },
  {
    id: "linemusic",
    name: "Line Music",
    url: "https://music.line.me/",
    type: "svg",
    svgPath: "M16.8828,10.5772a2.2166,2.2166,0,0,1,1.796-2.1859L38.3524,4.5427a2.2168,2.2168,0,0,1,2.6055,1.7434 M16.8828,15.8362a2.2166,2.2166,0,0,1,1.796-2.1859L38.3524,9.8018A2.2167,2.2167,0,0,1,41,11.9775 L41.0002,11.9775 L40.9694,31.9134 M16.8828,15.8362 L16.8828,38.5534 M11.9464,38.5534 a4.9466,4.9466 0 1,0 9.8932,0 a4.9466,4.9466 0 1,0 -9.8932,0 M36.0228,31.9134 a4.9466,4.9466 0 1,0 9.8932,0 a4.9466,4.9466 0 1,0 -9.8932,0",
    colorClass: "bg-linemusic"
  }
];