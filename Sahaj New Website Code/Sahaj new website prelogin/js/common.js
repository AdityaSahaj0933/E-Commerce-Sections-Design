// jquery for header and footer loading
$(function () {
    $("#header").load("header.html");
    $("#footer").load("footer.html");
});

//logic for FAQ section starts
window.onload = () => {
    let visibleArea = document.getElementsByClassName("blockquote");
    let figure = document.getElementsByClassName("faq-figure");
    let writtenpart = document.getElementsByClassName("answer");
    let frqBtn = document.getElementsByClassName("arrow");
    let text = document.getElementsByClassName("text");
    let isOpen = false;

    for (let index = 0; index < visibleArea.length; index++) {
        visibleArea[index].addEventListener("click", (e) => {
            if (isOpen) {
                writtenpart[index].style.display = "none"
                frqBtn[index].style.backgroundColor = "#fff"
                figure[index].style.background = "white"
                frqBtn[index].style.transform = "rotate(0deg)"
                figure[index].style.borderRadius = "8px"
                isOpen = false
            }
            else {
                writtenpart[index].style.display = "block"
                frqBtn[index].style.backgroundColor = "rgb(243, 234, 188)"
                figure[index].style.background = "rgb(243, 234, 188)"
                figure[index].style.borderRadius = "8px"
                text[index].style.color = "black"
                frqBtn[index].style.transform = "rotate(-180deg)"

                isOpen = true
            }

        })
    }
}
    //logic for FAQ section end