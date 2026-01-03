let datepicker1 = new Datepicker("#datepicker1");
let datepicker2 = new Datepicker("#datepicker2");
const btnShowLong = document.getElementById("showBlockOn");
const btnCloseLong = document.getElementById("showBlockOff");
const btnShowShort = document.getElementById("showLineOn");
const btnCloseShort = document.getElementById("showLineOff");
const conteinerWrapList = document.getElementById("#list");

let arrItems = [
  {
    img: "./img/img1.png",
    time: "Today",
    time_likes: 123,
    time_comments: 31,
    date_hystory: "09-08-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-04-2025",
  },
  {
    img: "./img/img2.png",
    time: "Today",
    time_likes: 103,
    time_comments: 58,
    date_hystory: "09-10-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-05-2025",
  },
  {
    img: "./img/img3.png",
    time: "Today",
    time_likes: 188,
    time_comments: 21,
    date_hystory: "09-08-2025",
    date_hystory_like: 61,
    date_hystory_comments: 82,
    date_update: "11-04-2025",
  },
  {
    img: "./img/img4.png",
    time: "Today",
    time_likes: 123,
    time_comments: 31,
    date_hystory: "09-08-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-04-2025",
  },
  {
    img: "./img/img5.png",
    time: "Today",
    time_likes: 103,
    time_comments: 58,
    date_hystory: "09-10-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-05-2025",
  },
  {
    img: "./img/img6.png",
    time: "Today",
    time_likes: 188,
    time_comments: 21,
    date_hystory: "09-08-2025",
    date_hystory_like: 61,
    date_hystory_comments: 82,
    date_update: "11-04-2025",
  },
  {
    img: "./img/img7.png",
    time: "Today",
    time_likes: 123,
    time_comments: 31,
    date_hystory: "09-08-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-04-2025",
  },
  {
    img: "./img/img8.png",
    time: "Today",
    time_likes: 103,
    time_comments: 58,
    date_hystory: "09-10-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-05-2025",
  },
  {
    img: "./img/img1.png",
    time: "Today",
    time_likes: 188,
    time_comments: 21,
    date_hystory: "09-08-2025",
    date_hystory_like: 61,
    date_hystory_comments: 82,
    date_update: "11-04-2025",
  },
  {
    img: "./img/img2.png",
    time: "Today",
    time_likes: 123,
    time_comments: 31,
    date_hystory: "09-08-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-04-2025",
  },
  {
    img: "./img/img3.png",
    time: "Today",
    time_likes: 103,
    time_comments: 58,
    date_hystory: "09-10-2025",
    date_hystory_like: 31,
    date_hystory_comments: 22,
    date_update: "11-05-2025",
  },
  {
    img: "./img/img4.png",
    time: "Today",
    time_likes: 188,
    time_comments: 21,
    date_hystory: "09-08-2025",
    date_hystory_like: 61,
    date_hystory_comments: 82,
    date_update: "11-04-2025",
  },
];

function renderListItem(isLong) {
  conteinerWrapList.textContent = "";
 
if(isLong){
    conteinerWrapList.classList.add("wrapperListInline");
    conteinerWrapList.classList.remove("wrapperListBlock");
}
else{
conteinerWrapList.classList.remove("wrapperListInline");
    conteinerWrapList.classList.add("wrapperListBlock");
}

    



//   isLong
//     ? conteinerWrapList.classList.toggle("wrapperListInline")
//     : conteinerWrapList.classList.toggle("wrapperListBlock");
  arrItems.forEach((item) => {
    let wrapItem = document.createElement("div");
    isLong
      ? wrapItem.classList.toggle("inlineItem")
      : wrapItem.classList.toggle("blockItem");
    // wrapItem.classList.add("inlineItem");

    let imgItem = document.createElement("img");
    imgItem.src = item.img;
    isLong
      ? imgItem.classList.toggle("imgItem_inline")
      : imgItem.classList.toggle("imgItem_block");

    let infoWrapItem = document.createElement("div");
    infoWrapItem.classList.add("nfoWrapItem_inline"); //today and date

    let infoTimeInfoItem = document.createElement("div"); //today
    infoTimeInfoItem.classList.add("infoTimeInfoItem");

    let wrapSocialTime = document.createElement("div");
    let textTime = document.createElement("div");
    textTime.textContent = item.time;

    let SocialTime = document.createElement("div");
    SocialTime.classList.add("wrapSocialTime");
    isLong
      ? (SocialTime.style.display = "flex")
      : (SocialTime.style.display = "block");

    let wrapSocialTimeLike = document.createElement("div");
    wrapSocialTimeLike.classList.add("social_inline_icon");
    let infoTimeLike = document.createElement("img");
    infoTimeLike.src = "/img/like.png";
    let infoTimeLikeNum = document.createElement("div");
    infoTimeLikeNum.textContent = item.time_likes;
    wrapSocialTimeLike.append(infoTimeLike, infoTimeLikeNum);

    let wrapSocialTimeComments = document.createElement("div");
    wrapSocialTimeComments.classList.add("social_inline_icon");
    let infoTimeComments = document.createElement("img");
    infoTimeComments.src = "/img/comment.png";
    let infoTimeCommentsNum = document.createElement("div");
    infoTimeCommentsNum.textContent = item.time_comments;
    wrapSocialTimeComments.append(infoTimeComments, infoTimeCommentsNum);
    SocialTime.append(wrapSocialTimeLike, wrapSocialTimeComments);
    wrapSocialTime.append(textTime, SocialTime);

    infoTimeInfoItem.append(wrapSocialTime);

    let infoDateInfoItem = document.createElement("div"); //date

    let wrapSocialDate = document.createElement("div");
    let textDate = document.createElement("div");
    textDate.textContent = item.date_hystory;

    let SocialDate = document.createElement("div");
    SocialDate.classList.add("wrapSocialDate");
    isLong
      ? (SocialDate.style.display = "flex")
      : (SocialDate.style.display = "block");

    let wrapSocialDateLike = document.createElement("div");
    wrapSocialDateLike.classList.add("social_inline_icon");
    let infoDateLike = document.createElement("img");
    infoDateLike.src = "./img/like.png";
    let infoDateLikeNum = document.createElement("div");
    infoDateLikeNum.textContent = item.date_hystory_like;
    wrapSocialDateLike.append(infoDateLike, infoDateLikeNum);

    let wrapSocialDateComments = document.createElement("div");
    wrapSocialDateComments.classList.add("social_inline_icon");
    let infoDateComments = document.createElement("img");
    infoDateComments.src = "./img/comment.png";
    let infoDateCommentsNum = document.createElement("div");
    infoDateCommentsNum.textContent = item.date_hystory_comments;
    wrapSocialDateComments.append(infoDateComments, infoDateCommentsNum);
    SocialDate.append(wrapSocialDateLike, wrapSocialDateComments);
    wrapSocialDate.append(textDate, SocialDate);

    infoDateInfoItem.append(wrapSocialDate);

    infoWrapItem.append(infoTimeInfoItem, infoDateInfoItem);

    let wrapImgUpload = document.createElement("div"); //img upload
    wrapImgUpload.classList.add("inlineItem_imgUpload");
    let textImgUpload = document.createElement("div");
    textImgUpload.textContent = "Image upload";
    textImgUpload.classList.add("img_uploadText");
    let dateImgUpload = document.createElement("div");
    dateImgUpload.textContent = item.date_update;
    dateImgUpload.style.fontSize = "14px";
    wrapImgUpload.append(textImgUpload, dateImgUpload);

    wrapItem.append(imgItem, infoWrapItem, wrapImgUpload); //common

    //render

    conteinerWrapList.append(wrapItem);
  });
}

renderListItem(true);

function ShowLong() {
  renderListItem(true);
  btnShowLong.style.display = "inline";
  btnCloseLong.style.display = "none";
  btnShowShort.style.display = "none";
  btnCloseShort.style.display = "inline";
}
function showSmall() {
  renderListItem(false);

  btnShowLong.style.display = "none";
  btnCloseLong.style.display = "inline";
  btnShowShort.style.display = "inline";
  btnCloseShort.style.display = "none";
}

btnShowLong.onclick = ShowLong;
btnCloseLong.onclick = ShowLong;
btnCloseShort.onclick = showSmall;
btnShowShort.onclick = showSmall;
