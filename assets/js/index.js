let apodData = {}
let apodTitle = document.getElementById("apod-title")
let apodDate = document.getElementById("apod-date")
let apodDateInput = document.getElementById("apod-date-input")
let apodExplanation = document.getElementById("apod-explanation")
let apodCopyright = document.getElementById("apod-copyright")
let apodDateDetails = document.getElementById("apod-date-detail")
let apodDateInfo = document.getElementById("apod-date-info")
let apodMediaType = document.getElementById("apod-media-type")
let apodImage = document.getElementById("apod-image")
let zoomingBtn = document.getElementById("zoomingBtn")
let todayApodBtn = document.getElementById("today-apod-btn")
let loadDateBtn = document.getElementById("load-date-btn")
let apodDateSpan = document.querySelector(".date-input-wrapper span")

function formatDate(date) {
    let dateObject = new Date(date)
    return dateObject.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    })
}

function showData() {
    apodTitle.innerHTML = `${apodData.title}`
    apodDate.innerHTML = `Astronomy Picture of the Day - ${formatDate(apodData.date)}`
    apodDateDetails.innerHTML = formatDate(apodData.date)
    apodDateInfo.innerHTML = formatDate(apodData.date)
    apodDateSpan.innerHTML = formatDate(apodData.date)
    apodExplanation.innerHTML = `${apodData.explanation}`
    apodCopyright.innerHTML = `<i class="fa-solid fa-copyright"></i> Copyright: ${apodData.copyright || "NASA"}`
    apodMediaType.innerHTML = `${apodData.media_type}`
    apodImage.src = apodData.url
}

async function getLatestApod() {
    let today = new Date()
    let year = today.getFullYear()
    let month = String(today.getMonth() + 1).padStart(2, "0")
    let day = String(today.getDate()).padStart(2, "0")
    let todayDate = `${year}-${month}-${day}`
    try {
        let nasaData = await fetch(`https://api.nasa.gov/planetary/apod?api_key=LFlMfhIzOfT3gCykMbPbche768mmKvzzzklt0c7X&date=${todayDate}`)
        if (nasaData.ok) {
            apodData = await nasaData.json()
            apodDateInput.value = todayDate
            apodDateInput.max = todayDate
            showData()
            return
        }
        today.setDate(today.getDate() - 1)
        year = today.getFullYear()
        month = String(today.getMonth() + 1).padStart(2, "0")
        day = String(today.getDate()).padStart(2, "0")
        let yesterdayDate = `${year}-${month}-${day}`
        let yesterdayData = await fetch(`https://api.nasa.gov/planetary/apod?api_key=LFlMfhIzOfT3gCykMbPbche768mmKvzzzklt0c7X&date=${yesterdayDate}`)
        if (yesterdayData.ok) {
            apodData = await yesterdayData.json()
            apodDateInput.value = yesterdayDate
            apodDateInput.max = todayDate
            showData()
            return
        }
        console.log("No APOD data for today or yesterday")
    } catch (error) {
        console.log(error)
    }
}

async function updateDate() {
    let newDate = apodDateInput.value
    if (!newDate) {
        return
    }
    try {
        let nasaData = await fetch(`https://api.nasa.gov/planetary/apod?api_key=LFlMfhIzOfT3gCykMbPbche768mmKvzzzklt0c7X&date=${newDate}`)
        if (!nasaData.ok) {
            let errorData = await nasaData.json()
            throw new Error(errorData.msg)
        }
        apodData = await nasaData.json()
        showData()
    } catch (error) {
        console.log(error.message)
    }
}

apodDateInput.addEventListener("change", function () {
    apodDateSpan.innerHTML = formatDate(apodDateInput.value)
})

zoomingBtn.addEventListener("click", function () {
    if (apodData.hdurl) {
        window.open(apodData.hdurl, "_blank")
    }
})

todayApodBtn.addEventListener("click", function () {
    getLatestApod()
})

loadDateBtn.addEventListener("click", function () {
    updateDate()
})

getLatestApod()

// MOBILE SIDEBAR
let sidebar = document.getElementById("sidebar")
let sidebarToggle = document.getElementById("sidebar-toggle")

sidebarToggle.addEventListener("click", function () {
    sidebar.classList.toggle("sidebar-open")
})

document.addEventListener("click", function (e) {
    if (sidebar.classList.contains("sidebar-open") && !sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
        sidebar.classList.remove("sidebar-open")
    }
})

// SECOND PAGE LAUNCH TRIPS
let todayInSpace = document.getElementById("today-in-space")
let launches = document.getElementById("launches")
let planets = document.getElementById("planets")
let asideBtns = document.querySelectorAll(".nav-link")

asideBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        console.log(btn.dataset.section)
        asideBtns.forEach(function (button) {
            button.classList.remove("bg-blue-500/10", "text-blue-400")
            button.classList.add("text-slate-300", "hover:bg-slate-800")
        })
        todayInSpace.classList.add("hidden")
        launches.classList.add("hidden")
        planets.classList.add("hidden")
        let targetSection = document.getElementById(btn.dataset.section)
        targetSection.classList.remove("hidden")
        sidebar.classList.remove("sidebar-open")
        btn.classList.remove("text-slate-300")
        btn.classList.add("bg-blue-500/10", "text-blue-400")
    })
})

let launchesData = {}
let launchesGrid = document.getElementById("launches-grid")
let featuredLaunch = document.getElementById("featured-launch")

async function launchesTrips() {
    try {
        let tripsInfo = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`)
        if (!tripsInfo.ok) {
            throw new Error("Failed to fetch launches")
        }
        launchesData = await tripsInfo.json()
        showLaunches()
        featuredTrip()
    } catch (error) {
        console.log(error)
    }
}

function featuredTrip() {
    let cartona = ""
    let launchZero = launchesData.results[0]
    cartona += `
                  <div
            class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
            <div
              class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
            </div>
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
              <div class="flex flex-col justify-between">
                <div>
                  <div class="flex items-center gap-3 mb-4">
                    <span
                      class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                      <i class="fas fa-star"></i>
                      Featured Launch
                    </span>
                    <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                    ${launchZero.status?.abbrev || "TBD"}
                    </span>
                  </div>
                  <h3 class="text-3xl font-bold mb-3 leading-tight">
                    ${launchZero.name}
                  </h3>
                  <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                    <div class="flex items-center gap-2">
                      <i class="fas fa-building"></i>
                      <span>${launchZero.launch_service_provider?.name || "SpaceX"}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-rocket"></i>
                      <span>Starship</span>
                    </div>
                  </div>
                  <div class="grid xl:grid-cols-2 gap-4 mb-6">
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-calendar"></i>
                        Launch Date
                      </p>
                      <p class="font-semibold">${formatFeaturedDate(launchZero.net)}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-clock"></i>
                        Launch Time
                      </p>
                      <p class="font-semibold">${formatTime(launchZero.net)} UTC</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-map-marker-alt"></i>
                        Location
                      </p>
                      <p class="font-semibold text-sm">${launchZero.pad?.location?.name || "UnKnown"}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-globe"></i>
                        Country
                      </p>
                      <p class="font-semibold">${launchZero.pad?.location?.country?.name || "USA"}</p>
                    </div>
                  </div>
                  <p class="text-slate-300 leading-relaxed mb-6">
                    ${launchZero.mission?.description || "No mission description available."}
                  </p>
                </div>
                <div class="flex flex-col md:flex-row gap-3">
                  <button
                    class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                    <i class="fas fa-info-circle"></i>
                    View Full Details
                  </button>
                  <div class="icons self-end md:self-center">
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="far fa-heart"></i>
                    </button>
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="fas fa-bell"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative">
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                  <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                  <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                    <img src="${launchZero.image.image_url}" class="w-full h-full object-cover" alt="${launchZero.name}" onerror="this.src='./assets/images/launch-placeholder.png'">
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
    featuredLaunch.innerHTML = cartona
}

function formatFeaturedDate(date) {
    let dateObject = new Date(date)

    return dateObject.toLocaleDateString("en-US", {
        timeZone: "UTC",
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    })
}

function showLaunches() {
    let box = ""
    for (let i = 1; i < launchesData.results.length; i++) {
        let launch = launchesData.results[i]
        box += `
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
                <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                    <img src="${launch.image.image_url}" class="w-full h-full object-cover" alt="${launch.name}" onerror="this.src='./assets/images/launch-placeholder.png'">
                    <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                            ${launch.status?.abbrev || "TBD"}
                        </span>
                    </div>
                </div>
                <div class="p-5">
                    <div class="mb-3">
                        <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                            ${launch.name}
                        </h4>
                        <p class="text-sm text-slate-400 flex items-center gap-2">
                            <i class="fas fa-building text-xs"></i>
                            ${launch.launch_service_provider?.name || "Unknown"}
                        </p>
                    </div>
                    <div class="space-y-2 mb-4">
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-calendar text-slate-500 w-4"></i>
                            <span class="text-slate-300">${formatDate(launch.net)}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-clock text-slate-500 w-4"></i>
                            <span class="text-slate-300">${formatTime(launch.net)} UTC</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-rocket text-slate-500 w-4"></i>
                            <span class="text-slate-300">${launch.rocket?.configuration?.name || "Unknown"}</span>
                        </div>
                        <div class="flex items-center gap-2 text-sm">
                            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                            <span class="text-slate-300 line-clamp-1">${launch.pad?.location?.name || "Unknown"}</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                        <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                            Details
                        </button>
                        <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `
    }
    launchesGrid.innerHTML = box
}

function formatTime(date) {
    let dateObject = new Date(date)
    return dateObject.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    })
}

launchesTrips()

// THIRD PAGE PLANETS
let planetsData = {}
let planetCard = document.querySelectorAll(".planet-card")
let planetsGrid = document.getElementById("planets-grid")
let planetDetailImage = document.getElementById("planet-detail-image")
let planetDetailName = document.getElementById("planet-detail-name")
let planetDetailDescription = document.getElementById("planet-detail-description")
let planetDistance = document.getElementById("planet-distance")
let planetRadius = document.getElementById("planet-radius")
let planetMass = document.getElementById("planet-mass")
let planetDensity = document.getElementById("planet-density")
let planetOrbitalPeriod = document.getElementById("planet-orbital-period")
let planetRotation = document.getElementById("planet-rotation")
let planetMoons = document.getElementById("planet-moons")
let planetGravity = document.getElementById("planet-gravity")
let planetDiscoverer = document.getElementById("planet-discoverer")
let planetDiscoveryDate = document.getElementById("planet-discovery-date")
let planetBodyType = document.getElementById("planet-body-type")
let planetVolume = document.getElementById("planet-volume")
let planetFacts = document.getElementById("planet-facts")
let planetPerihelion = document.getElementById("planet-perihelion")
let planetAphelion = document.getElementById("planet-aphelion")
let planetEccentricity = document.getElementById("planet-eccentricity")
let planetInclination = document.getElementById("planet-inclination")
let planetAxialTilt = document.getElementById("planet-axial-tilt")
let planetTemp = document.getElementById("planet-temp")
let planetEscape = document.getElementById("planet-escape")


async function planetsOrbs() {
    try {
        let planetsInfo = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`)
        if (!planetsInfo.ok) {
            throw new Error("Failed to fetch launches")
        }
        planetsData = await planetsInfo.json()
        console.log(planetsData)
    } catch (error) {
        console.log(error)
    }
}

planetCard.forEach(planet => {
    planet.addEventListener("click", function () {
        let planetId = planet.dataset.planetId
        let chosenPlanet = planetsData.bodies.find(function (body) {
            return body.englishName.toLowerCase() === planetId.toLowerCase()
        })
        console.log(chosenPlanet)
        planetDetailImage.src = chosenPlanet.image
        planetDetailName.innerHTML = chosenPlanet.englishName
        planetDetailDescription.innerHTML = chosenPlanet.description
        planetDistance.innerHTML = `${Number((chosenPlanet.semimajorAxis / 1000000).toFixed(1))}M km`
        planetRadius.innerHTML = `${chosenPlanet.meanRadius} km`
        planetMass.innerHTML = `${chosenPlanet.mass.massValue} × 10^${chosenPlanet.mass.massExponent} kg`
        planetDensity.innerHTML = `${Number(chosenPlanet.density.toFixed(2))} g/cm³`
        planetOrbitalPeriod.innerHTML = `${chosenPlanet.sideralOrbit} days`
        planetRotation.innerHTML = `${Number(chosenPlanet.sideralRotation.toFixed(2))} hours`
        planetMoons.innerHTML = chosenPlanet.moons.length
        planetGravity.innerHTML = `${chosenPlanet.gravity} m/s²`
        planetDiscoverer.innerHTML = chosenPlanet.discoveredBy || "Known since antiquity"
        planetDiscoveryDate.innerHTML = chosenPlanet.discoveryDate || "Ancient times"
        planetBodyType.innerHTML = chosenPlanet.bodyType
        planetVolume.innerHTML = `${chosenPlanet.vol.volValue} × 10^15 km³`
        planetFacts.innerHTML = `
                        <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Mass: ${chosenPlanet.mass.massValue} × 10^${chosenPlanet.mass.massExponent} kg</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Surface gravity: ${chosenPlanet.gravity} m/s²</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Density: ${chosenPlanet.density} g/cm³</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Axial tilt: ${chosenPlanet.axialTilt}°</span>
                </li>
        `
        planetPerihelion.innerHTML = `${Number((chosenPlanet.perihelion / 1000000).toFixed(1))}M km`
        planetAphelion.innerHTML = `${Number((chosenPlanet.aphelion / 1000000).toFixed(1))}M km`
        planetEccentricity.innerHTML = Number(chosenPlanet.eccentricity.toFixed(4))
        planetInclination.innerHTML = `${Number(chosenPlanet.inclination.toFixed(2)) <= 0.00 ? "N/A" : `${Number(chosenPlanet.inclination.toFixed(2))}°`}`
        planetAxialTilt.innerHTML = `${chosenPlanet.axialTilt}°`
        planetTemp.innerHTML = `${chosenPlanet.avgTemp}°C`
        planetEscape.innerHTML = `${Number((chosenPlanet.escape / 1000))} km/s`
    })
})
planetsOrbs()
