
const runawayBtn = document.getElementById('runawayBtn')


runawayBtn.addEventListener('mouseover', async function () {



    const screenHeight = window.innerHeight
    const screenWidth = window.innerWidth

    const randomY = Math.floor(Math.random() * (screenHeight - 100))
    const randomX = Math.floor(Math.random() * (screenWidth - 200))

    runawayBtn.style.top = randomY + 'px'
    runawayBtn.style.left = randomX + 'px'

    console.log('მაუსის კორდინატებ:', randomX, randomY)
})