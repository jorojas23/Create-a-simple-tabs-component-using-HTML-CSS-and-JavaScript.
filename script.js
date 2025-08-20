const tabs = document.querySelectorAll(".tabs>a")
const tabsContent = document.querySelectorAll(".content-tabs>div")
tabs.forEach((tab, index) => {
    tab.addEventListener("click", (e) => {
        e.preventDefault()
        tabsContent.forEach((tabContent) => {
            tabContent.classList.remove("active-tab")
        })
        tabs.forEach((tab) => {
            tab.classList.remove("active")
        })
        tabs[index].classList.add("active")

        tabsContent[index].classList.add("active-tab")

    })
})

