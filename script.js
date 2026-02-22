const form = document.querySelector("form")
const searchInput = document.getElementById('search-input')
const apiKey = 'b3c32894'
const mainEl = document.querySelector('main')

let watchlist = JSON.parse(localStorage.getItem('watchlist')) || []
let moviesInfo = []

form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const searchValue = encodeURIComponent(searchInput.value.trim())
    if (!searchValue) return
    mainEl.innerHTML = '<h2>Loading...</h2>'
    await getFilms(searchValue)
})

async function getFilms(searchValue) {
    const res = await fetch(`http://www.omdbapi.com/?apikey=${apiKey}&s=${searchValue}&plot=short&r=json`)
    const data = await res.json()

    if (!data.Search) {
        mainEl.innerHTML = '<h2>Unable to find what you’re looking for. Please try another search.</h2>'
        return
    }

    moviesInfo = await Promise.all( 
        data.Search.map(movie =>
            fetch(`http://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(movie.Title)}&plot=short`)
                .then(res => res.json())
        )
    )

    render()
}

function render() {

    mainEl.innerHTML = moviesInfo.map((movie, index) => {
        const alreadyAdded = watchlist.some(item => item.imdbID === movie.imdbID)
        return `<div class="film">
            <img src="${movie.Poster}" alt="film-cover">
            <div class="film-info">
                <div class="title-rate">
                    <h2 class="movie-title">${movie.Title}</h2>
                    <div class='rating'>
                        <i class="fa-solid fa-star"></i>
                        <span class="rate">${movie.imdbRating}</span>
                    </div>
                </div>

                <div class="time-genre">
                    <span>${movie.Runtime}</span>
                    <span>${movie.Genre}</span>
                    <button class="add-to-watchlist-btn" 
                            data-id="${movie.imdbID}" 
                            ${alreadyAdded ? "disabled" : ""}>
                            ${alreadyAdded ? "Added" : `<i class="fa-solid fa-circle-plus"></i>Watchlist`}
                    </button>
                </div>

                <p class="plot">${movie.Plot}</p>
            </div>
        </div>
        <hr>
        `
    }).join('')

    // mainEl.style.marginTop = '60px'
}

mainEl.addEventListener('click', (e) => {

    const btn = e.target.closest('.add-to-watchlist-btn')
    if (!btn) return 

    const movie = moviesInfo.find(m => m.imdbID === btn.dataset.id)
    if (!movie) return

    watchlist.push(movie)
    localStorage.setItem('watchlist', JSON.stringify(watchlist))

    btn.textContent ='Added'
    btn.disabled = true
    btn.classList += 'added'
})


