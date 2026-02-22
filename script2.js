const mainEl = document.querySelector('main')
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || []

renderWatchlist()

function renderWatchlist() {

    if (watchlist.length === 0) {
        mainEl.innerHTML = `<h2>Your watchlist is looking a little empty...</h2>
                                <div class="add-movie">
                                    <i class="fa-solid fa-circle-plus"></i>
                                    <h3>Let's add some movies!</h3>
                                </div>`
        return
    }

    mainEl.innerHTML = watchlist.map((movie, index) => 
        `<div class="film">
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
                    <button class="remove-btn" data-index="${index}"><i class="fa-solid fa-circle-minus"></i>Remove</button>
                </div>

                <p class="plot">${movie.Plot}</p>
            </div>
        </div>
        <hr>
        `).join('')
}

mainEl.addEventListener('click', (e) => {

    const btn = e.target.closest('.remove-btn')
    if (!btn) return

    watchlist.splice(btn.dataset.index, 1)
    localStorage.setItem("watchlist", JSON.stringify(watchlist))
    renderWatchlist()
})
