let currentSong = new Audio()
let play = document.getElementById('playbtn')
let progressBar = document.querySelector('.seekbar')
let previous = document.getElementById('prevbtn')
let next = document.getElementById('nextbtn')
let songName = []
let currentSongIndex = 0
let ham = document.querySelector('.invi-menu')
let left_box = document.querySelector('.left-box')
let close = document.querySelector('.close')

function conSM(timeInSeconds) {
    const totalSeconds = Math.floor(timeInSeconds)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    const formattedSeconds = seconds < 10 ? '0' + seconds : seconds
    return `${minutes}:${formattedSeconds}`
}

const playMusic = (track, pause = false) => {
    currentSong.src = "http://127.0.0.1:5500/songs/" + track + '.mp3'
    currentSongIndex = songName.indexOf(track)
    console.log(currentSongIndex)
    if (!pause) {
        currentSong.play()
        play.src = 'files//pause.svg'
    }

    document.querySelector('.songInfo').innerHTML = track
    document.querySelector('.songDuration').innerText = "00:00 / 00:00"

}

const getSongs = async () => {
    let songs = await fetch('http://127.0.0.1:5500/songs/')
    let response = await songs.text()

    let div = document.createElement('div')
    div.innerHTML = response
    let sl = div.getElementsByTagName('a')
    let song1 = sl[3].querySelector('.name').innerText.replace('.mp3', '')
    playMusic(song1, true)

    let songlist = document.querySelector('.songplaylist')
    for (let i = 3; i < sl.length; i++) {
        let song = sl[i]
        let songName = song.firstChild.innerText
        let songLink = song.getAttribute('href').replaceAll('%20', ' ').split('/')

        let playlist = document.createElement('li')
        playlist.classList.add('songlist')
        playlist.innerHTML = `
        <img class="invert p2" src="files//music.svg" alt="">
        <div class='info'>
            <p>${songLink[2].replace('.mp3', '')}</p>
        </div>
        <div class="playnow">
            <p>play now</p>
            <img src="files//play-2.svg" style="height: 20px; width: 20px;" alt="hello" class="invert p2">
        </div> `
        songlist.appendChild(playlist)
    }
    Array.from(document.querySelector('.songplaylist').getElementsByTagName('li')).forEach(element => {
        element.addEventListener('click', function () {
            let s1 = element.querySelector('.info').firstElementChild.innerHTML.trim()
            playMusic(s1)
        })
    })
    document.addEventListener('keydown', (event) => {
        if (event.code === 'ArrowRight') {
            currentSong.currentTime += 10;
        } else if (event.code === 'ArrowLeft') {
            currentSong.currentTime -= 10;
        } else if (event.code === 'Space') {
            event.preventDefault();
            if (currentSong.paused) {
                currentSong.play();
                play.src = 'files//pause.svg';
            } else {
                currentSong.pause();
                play.src = 'files//play-2.svg';
            }
        }
    });
    play.addEventListener('click', function () {
        if (currentSong.paused) {
            currentSong.play()
            play.src = 'files//pause.svg'
        } else {
            currentSong.pause()
            play.src = 'files//play-2.svg'
        }
    })
    currentSong.addEventListener('timeupdate', () => {
        document.querySelector('.songDuration').innerHTML = `${conSM(currentSong.currentTime)}/${conSM(currentSong.
            duration)}`
        progressBar.value = (currentSong.currentTime / currentSong.
            duration) * 100
    })
    currentSong.addEventListener('ended', () => {
        if (currentSongIndex < songName.length - 1) {
            playMusic(songName[currentSongIndex + 1]);
        } else {
            play.src = 'files//play-2.svg'; // reset button
        }
    });
    progressBar.addEventListener("input", () => {
        currentSong.currentTime = (progressBar.value / 100) * currentSong.duration;

    })
    previous.addEventListener('click', () => {
        if (currentSongIndex > 0) {
            playMusic(songName[currentSongIndex - 1]);
        }
    });
    next.addEventListener('click', () => {
        if (currentSongIndex < songName.length) {
            playMusic(songName[currentSongIndex + 1]);

        }
    });

    Array.from(document.querySelector('.songplaylist').getElementsByTagName('li')).forEach(element => {
        let s1 = element.querySelector('.info').firstElementChild.innerHTML.trim()
        songName.push(s1)
    })
    ham.addEventListener('click', () => {
        left_box.style.left = '0vw'
        left_box.style.zIndex = '1'
        console.log('clicked')
    })
    close.addEventListener('click', () => {
        left_box.style.left = '-100%'
        left_box.style.zIndex = '-1'
    })
}

const main = async () => {
    let getS = await getSongs()
    return getS

}
main()
