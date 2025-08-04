const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("resultDiv");
const movieInput = document.getElementById("movieInput");

searchBtn.addEventListener("click", getMovieData);
movieInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getMovieData();
    }
});

async function getMovieData() {
    const movieName = movieInput.value.trim();

    if (movieName === "") {
        resultDiv.innerHTML = `<p class="text-danger text-muted">❌ Please enter a movie name!</p>`;
        return;
    }

    resultDiv.innerHTML = `
        <div class="d-flex flex-column align-items-center justify-content-center text-muted">
            <div class="spinner-border text-primary mb-2" role="status"></div>
            <span>Loading movie info...</span>
        </div>`;

    try {
        const res = await fetch(`http://www.omdbapi.com/?t=${movieName}&apikey=bd819ec3`);
        const data = await res.json();

        if (data.Response === "False") {
            resultDiv.innerHTML = `<p class="text-danger text-center fs-5">❌ ${data.Error}</p>`;
            return;
        }

        displayMovie(data);

    } catch (err) {
        resultDiv.innerHTML = `<p class="text-danger text-center fs-5">❌ Something went wrong. Please try again.</p>`;
    }
}

function displayMovie(data) {
    const { Title, Year, Poster, Genre, Director, Plot, imdbRating } = data;

    resultDiv.innerHTML = `
        <div class="card shadow-sm p-4">
            <img src="${Poster}" alt="Poster of ${Title}" class="img-fluid mb-3 align-self-center" style="max-width: 200px;">
            <h3 class="fw-bold text-capitalize">${Title}</h3>
            <div class="text-muted">
                <p class="mb-1"><strong>🎬 Director:</strong> ${Director} &nbsp;&nbsp</p>
                <p class="mb-1"><strong>📅 Year:</strong> ${Year} &nbsp;&nbsp</p>
                <p class="mb-1"><strong>🎭 Genre:</strong> ${Genre} &nbsp;&nbsp</p>
                <p class="mb-3"><strong>⭐ IMDB Rating:</strong> ${imdbRating} &nbsp;&nbsp</p>
            </div>
            <p><strong>📝 Plot:</strong> ${Plot}</p>
        </div>`;
}
