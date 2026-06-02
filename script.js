


console.log('Helo vrot') // кансоль

const modal = document.querySelector('.cookies-wrap') //ищем элементы
const closeButton = document.querySelector('.cookies-close');
const acceptButton = document.querySelector('.cookies-accept')
const loginButton = document.querySelector('.vxod')
const headerActions = document.querySelector('header .actions')
const releaseWrap = document.querySelector('.release-wrap')

const modal2 = document.querySelector('.release-page-wrap')
const closeReleaseButton = document.querySelector('.release-page-close')

const releaseWrapImg = modal2.querySelector('img')
const releaseWrapType = document.querySelector('.release-page-type')
const releaseWrapArtist = document.querySelector('.release-page-artist')
const releaseWrapName = document.querySelector('.release-page-imya')
const releaseWrapGenre = document.querySelector('.release-page-genre')
const releaseWrapYear = document.querySelector('.release-page-year')
const releaseWrapDescription = document.querySelector('.release-page-description')
const releaseWrapTracklist = document.querySelector('.release-page-tracklist')

//закрываем кукис
function closeCookies() { 
    modal.classList.add('disabled')
}

//отключаем логин баттон
function disableLoginButton(isDisabled) {
    if (isDisabled) {
        loginButton.style.display = 'none'
    } else {
        loginButton.style.display = ''
    }
}

//создаём аккикон
function createAccIcon() {
    let icon = document.createElement('div')
    icon.classList.add('account-icon')
    icon.addEventListener('click', () => {
        disableLoginButton(false)
        icon.style.display = 'none'
    })
    headerActions.append(icon)
}

//задаём кнопке закрывалку
closeButton.addEventListener('click', () => {
    closeCookies()
})

//задаём кнопке принималке закрывалку
acceptButton.addEventListener('click', () => {
    closeCookies()
    /*alert('мёртвая папа(')*/
})

//задаём кнопке войти вхождение
loginButton.addEventListener('click', () => {
    /*alert('войдено')*/
    createAccIcon()
    disableLoginButton(true)
})

//релизовый массив
const releaseArr = [
    {
        img_src:"https://cdn-images.dzcdn.net/images/cover/ee18a74cbf47b045ea28937129735ecc/500x500.jpg", 
        type:"album",
        artist:"Grim Salvo",
        name:"VOIDSTAR",
        genre:"Shadow Rap",
        year:"2024",
        description:"25 июля 2024 года состоялся релиз совместного альбома Grim Salvo и Witchouse 40k под названием VOIDST★R - масштабного 12-трекового проекта, над которым артисты работали с 2020 года. Концепция альбома строится вокруг символики пустоты, мистики и архаичных образов - от названия (VOIDSTAR - «звезда пустоты») до отсылок в треках (например, «BAPHOMET» отсылает к оккультной иконографии).",
        tracklist: ['Beyond the Scarlet Curtain', 'THE GIVER', 'Blessed is the Swarm', 'QUEEN LEECH']
        
    },
    {
        img_src:"https://sun9-47.userapi.com/s/v1/ig2/myrpRbTWO-2pcKjHO3S1HWSYDN_gqo1RzTHVxorAi_JxUJU5BIxVegO9cR6X0L74JLLkkprRr7Bo473K30XNEl8G.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080,1200x1200&from=bu&u=U-_9a3C-HdfF9-3Uu5ebXRnCHf0sQPCXVccBnqc8Lhw&cs=1200x0",
        type:"album",
        artist:"GODHANDUSA",
        name:"IGNORANCE IS BLISS",
        genre:"Hip-Hop",
        year:"2025",
        description: 'Дуэт GODHANDUSA (GONDA и MONGO) представил новый микстейп Ignorance Is Bliss (The Mixtape) - продолжение творческой линии после успешной трилогии GODHAND. Релиз вышел 30 июля 2025 года на лейбле Eye and Hand Society. Проект демонстрирует фирменный подход артистов к музыке: загадочность, символизм и смешение жанров. Исполнители сознательно выстраивают образ вокруг анонимности - скрывают лица и искажают голоса в записях, что добавляет релизу особую атмосферу.',
        tracklist: ['AMBULANCE', 'YOU ALREADY KNOW', 'WHAT IT IS HOE?!', 'ASSHOLE']
    }
]

//создаём карточку релиза
function createRelease(releaseInfo, index){
    if (releaseInfo) {
        //присваиваем music div
        let music = document.createElement('div')
        music.classList.add('music')
        music.setAttribute('id', index)
        //присваиваем img ссылку
        let img = document.createElement('img')
        img.setAttribute('src', releaseInfo?.img_src)
        
        //вытягиваем из массива в модалку при открытии
        img.addEventListener('click', () => {
            releaseWrapImg.setAttribute('src', releaseInfo?.img_src)
            releaseWrapType.innerHTML = releaseInfo.type
            releaseWrapArtist.innerHTML = releaseInfo.artist
            releaseWrapName.innerHTML = releaseInfo.name
            releaseWrapGenre.innerHTML = releaseInfo.genre
            releaseWrapYear.innerHTML = releaseInfo.year
            releaseWrapDescription.innerHTML = releaseInfo.description

            for (let i = 0; i < releaseInfo.tracklist.length; i++) {
                const tracklistElement = releaseInfo.tracklist[i];
                let trackLink = document.createElement('a')
                trackLink.innerHTML = tracklistElement
                releaseWrapTracklist.append(trackLink)
            }
            modal2.classList.remove('disabled')
            
        })
        music.append(img)

        
        let type = document.createElement('span')
        type.classList.add('release-type')
        type.innerHTML = releaseInfo?.type
        music.append(type)
    
        let artist = document.createElement('span')
        artist.classList.add('release-artist')
        artist.innerHTML = releaseInfo?.artist
        music.append(artist)
    
        let name = document.createElement('span')
        name.classList.add('release-name')
        name.innerHTML = releaseInfo?.name
        music.append(name)
    
        let genre = document.createElement('span')
        genre.classList.add('release-genre')
        genre.innerHTML = releaseInfo?.genre
        music.append(genre)
    
        let year = document.createElement('span')
        year.classList.add('release-year')
        year.innerHTML = releaseInfo?.year
        music.append(year)
    
        releaseWrap.append(music)
    }
}

//рэндэр для перетягивания из массива в карточку
function renderList() {
    for (let i = 0; i < releaseArr.length; i++) {
        const release = releaseArr[i];
        createRelease(release, i)
        
    }

}



renderList()

//функция закрывалка карточки
function closeReleasePage() {
    modal2.classList.add('disabled')
    let trackLinkList = releaseWrapTracklist.querySelectorAll('a')
    for (let index = 0; index < trackLinkList.length; index++) {
        const element = trackLinkList[index];
        element.remove() 
        
    }
}
//мультикласс
closeReleasePage()
closeReleaseButton.addEventListener('click', () => {
    closeReleasePage()
})



// loginButton.addEventListener('click', () => {
//     /*alert('войдено')*/
//     createAccIcon()
//     disableLoginButton(true)
// })
