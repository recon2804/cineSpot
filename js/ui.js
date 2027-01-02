import { data } from "./movies.js"

//=== Film card render ===//
export const renderFilm = () => {
    const filmContainer = document.getElementById("film-catalog-container")
    filmContainer.innerHTML=""

    data.forEach( (oneFilm) => {
        filmContainer.innerHTML += `
        <article class="movie-card">
            <img src=${oneFilm.poster} alt=${oneFilm.title}
            <p>${oneFilm.title} </p>
            <p>${oneFilm.year} </p>
            <p>${oneFilm.genre} </p>
            <button class="film-detail">Zobrazit detail</button>
        </article> `
    })
}

export const filmDetailModal = () => {
    const filmDetailButtons = document.querySelectorAll(".film-detail")
    const modalWindow = document.getElementById("modal-container")
    
    filmDetailButtons.forEach( (oneButton) => {
        oneButton.addEventListener("click", () => {
            modalWindow.innerHTML =""

            modalWindow.innerHTML += `
            <div class="modal-container-content">
                <div class="modal-content-heading">
                    <p>DETAIL FILMU</p>
                    <p> X </p>
                </div>

                <div class="modal-content-template">
                    <div>
                        <img src="#" alt="">
                    <div>

                    <div>
                        <div>
                            <p></p>
                            <span>★</span><p></p><span> / 10</span>
                            <p></p>
                            <hr>
                        </div>

                        <div>
                            <p>Režije</p>
                            <p></p>
                            <p>O filmu<p>
                            <p>
                        </div>
                    </div>
                </div>

                <button id="close-detail">Zavřít detail</button>
            </div>
            `
            modalWindow.showModal()
        })
    })
}