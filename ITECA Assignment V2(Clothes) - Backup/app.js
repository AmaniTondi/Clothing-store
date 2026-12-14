// const wrapper = document.querySelector(".sliderWrapper");
// const menuItems = document.querySelectorAll(".menuItem");
// console.log(wrapper);

// const products =[
//     {
//         id: 1,
//         title: "Inhale Summers",
//         price: 2500,
//         colors: [
//             {
//                 code: "White",
//                 img: "Placeholder image puma Inhale Summers.png",
//             },
//             {
//                 code: "red",
//                 img: "Placeholder Puma x Asap Inhale.jpeg"
//             },
//         ],
//     },
//     {
//         id: 2,
//         title: "1960R",
//         price: 2500,
//         colors: [
//             {
//                 code: "White",
//                 img: "Placeholder New_Balance_1906R.jpg",
//             },
//             {
//                 code: "black",
//                 img: "Placeholder Puma x Asap Inhale.jpeg"
//             }, 
//         ],
//     },
//     {
//         id: 3,
//         title: "Spiridon",
//         price: 2500,
//         colors: [
//             {
//                 code: "White",
//                 img: "Placeholder Nike x stussy Spiridon.jpeg",
//             },
//             {
//                 code: "black",
//                 img: "Placeholder Puma x Asap Inhale.jpeg"
//             },
//         ],
//     },
//     {
//         id: 4,
//         title: "Wave Rider",
//         price: 2500,
//         colors: [
//             {
//                 code: "White",
//                 img: "Placeholder Yeezy.png",
//             },
//             {
//                 code: "blue",
//                 img: "Placeholder Yeezy blue.png"
//             },
//         ],
//     },
//     {
//         id: 5,
//         title: "Nano X5",
//         price: 2400,
//         colors: [
//             {
//                 code: "White",
//                 img: "Placeholder Reebok nano x5.jpg",
//             },
//             {
//                 code: "pink",
//                 img: "Placeholder Puma x Asap Inhale.jpeg"
//             },
//         ],
//     }
// ];

// let choosenProduct = products[0]

// const currentProductImg = document.querySelector(".productImg");
// const currentProductTitle = document.querySelector(".productTitle");
// const currentProductPrice = document.querySelector(".productPrice");
// const currentProductColours = document.querySelectorAll(".color");
// const currentProductSizes = document.querySelectorAll(".size");

// menuItems.forEach((item,index)=>{
//     item.addEventListener("click" , () => {
//         //Change the current slide 
//         wrapper.style.transform = `translateX(${-124 * index}vw)`;
    
//         //change the chosen product
//         choosenProduct = products[index]

//         //change texts of currentProduct
//         currentProductTitle.textContent = choosenProduct.title;
//         currentProductPrice.textContent = "R"+choosenProduct.price;
//         currentProductImg.src = choosenProduct.colors[0].img

//         //New colors
//         currentProductColours.forEach((color,index)=>{
//             color.style.backgroundColor  = choosenProduct.colors[index].code;
//         });
//     });
// });

// currentProductColours.forEach((color,index)=>{
//     color.addEventListener("click",()=>{
//         currentProductImg.src = choosenProduct.colors[index].img
//     })
// })

// currentProductSizes.forEach((size,index)=>{
//     size.addEventListener("click",()=>{
//         currentProductSizes.forEach((size)=>{
//             size.style.backgroundColor="white";
//             size.style.color="black";            
//         }); 
//         size.style.backgroundColor="black"
//         size.style.color="white" 
//     })
// })

// const productButton = document.querySelector(".productButton");
// const payment = document.querySelector(".payment");
// const close = document.querySelector(".close");

// productButton.addEventListener("click",()=>{
//     payment.style.display="flex"
// })
// close.addEventListener("click",()=>{
//     payment.style.display="none"
// })

var mainImg = document.getElementById("mainImage");
var smallImg = document.getElementsByClassName("smallImage")

smallImg[0].onclick = function(){
    mainImg.src = smallImg[0].src;
}
