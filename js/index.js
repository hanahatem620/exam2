let menuIcon = document.querySelector("#menuIcon")
let exitIcon = document.querySelector("#exitIcon")
let blackNav = document.querySelector("#blackNav")
let sidenNav = document.querySelector(".sidenNav")
let header = document.querySelector("header")
let buttons = document.querySelectorAll("#v-pills-tab button")
let searchByName = document.querySelector(".byName")
let byNameResult = document.querySelector("#byNameResult")
let searchByletter = document.querySelector(".byletter")
let byLetterResult = document.querySelector("#byLetterResult")
let NameInput = document.querySelector("#NameInput")
let emailInput = document.querySelector("#emailInput")
let phoneInput = document.querySelector("#phoneInput")
let ageInput = document.querySelector("#ageInput")
let passInput = document.querySelector("#passInput")
let rePassInput = document.querySelector("#rePassInput")
let formBtn = document.querySelector(".formBtn")
let loader = document.querySelector(".loader")

let regex= {
    NameInput: { value: /^[a-z0-9_-]{3,15}$/,
         isValid : false },

    emailInput: { value: /^[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+$/, 
        isValid: false },

    phoneInput:{ value:/^(010|011|012|015)\d{8}$/, 
        isValid:false },

    ageInput: { value: /^(1[89]|[2-9][0-9])$/, 
        isValid:false },

    passInput:{ value:/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
         isValid: false },

    rePassInput:{ value:/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, 
        isValid: false }
}

function showLoader(){ loader.classList.remove("d-none") }
function hideLoader(){ loader.classList.add("d-none") }

menuIcon.addEventListener("click", () => {
    blackNav.classList.add("open")
    sidenNav.style.left = "200px"

    menuIcon.classList.add("d-none")
    exitIcon.classList.remove("d-none")
})

exitIcon.addEventListener("click", () =>{
    blackNav.classList.remove("open")
    menuIcon.classList.remove("d-none")

    exitIcon.classList.add("d-none")
    sidenNav.style.left = "0px"
})

async function homeMeals() {
    showLoader()
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`)    
    let data = await response.json()

    hideLoader()
    displayData(data.meals)
}
homeMeals()

async function getCategories() {
    showLoader()
    let categoriesResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    let categoriesData = await categoriesResponse.json()
    hideLoader()

    return categoriesData.categories;
}
getCategories()

async function getMealDetails(mealId){
    showLoader()
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
    let data = await response.json();
    hideLoader()

    showMealDetails(data.meals[0]);
}

async function getArea() {
    showLoader()
    let areaRes = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
    let areaData = await areaRes.json()
    hideLoader()

    displayAreas(areaData.meals);
}
getArea()

async function getIngred() {
    showLoader()
    let ingredRes = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
    let ingredData = await ingredRes.json()
    hideLoader()

    displayIngred(ingredData.meals)
}
getIngred()

function displayData(products , parentContainer = header){

    parentContainer.innerHTML = ""

    let container = document.createElement("div")
    container.classList.add("container")

    let row = document.createElement("div")
    row.classList.add("row")

    container.append(row)
    parentContainer.append(container)

    for (let i = 0; i < products.length; i++) {

        let col = document.createElement("div")
        col.classList.add("col-md-3")

        let card = document.createElement("div")
        card.classList.add("meal-card")
        card.style.cursor = "pointer"
        card.addEventListener("click", () => {
            getMealDetails(products[i].idMeal)
            document.querySelectorAll(".tab-pane").forEach(pane => pane.classList.remove("show", "active"))
            header.classList.add("d-none")
            document.querySelector(".mealsContent").classList.remove("d-none")
        })

        let img = document.createElement("img")
        img.src = products[i].strMealThumb
        img.classList.add("w-100", "mt-3", "rounded")

        let text = document.createElement("div")
        text.classList.add("meal-text")

        text.innerHTML = products[i].strMeal
        card.append(img, text)
        col.append(card)
        row.append(col)
    }
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-pane").forEach(pane => pane.classList.remove("show", "active"))

        let target = btn.dataset.bsTarget

        document.querySelector(target).classList.add("show", "active")
        document.querySelector(".mealsContent").classList.add("d-none")

        header.classList.add("d-none")
    })
})

searchByName.addEventListener("input", async() =>{

    let showData = searchByName.value
    if(!showData)
         return

    showLoader()

    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${showData}`)    
    let data = await response.json()
    hideLoader()

    byNameResult.innerHTML = ""
    if(data.meals)
         displayData(data.meals, byNameResult)
})

searchByletter.addEventListener("input", async() =>{

    let showLetter = searchByletter.value.charAt(0)
    searchByletter.value = showLetter

    if(!showLetter) 
        return
    showLoader()

    let letterResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${showLetter}`)
    let letterData = await letterResponse.json()
    
    hideLoader()
    byLetterResult.innerHTML = ""

    if(letterData.meals) displayData(letterData.meals , byLetterResult)
})

function showMealDetails(meal){
    let details = document.querySelector(".mealsContent .container")

    details.innerHTML = `
    <div class="row ms-3">
        <div class="col-md-4">
            <div class="mealsCard py-3">
                <img src="${meal.strMealThumb}" alt="" class="w-100 rounded bg-body-secondary">
                <h3 class="text-white">${meal.strMeal}</h3>
            </div>
        </div>
        <div class="col-md-8">
            <div class="mealsCardText py-3 text-white">
                <h3>Instructions</h3>
                <p>${meal.strInstructions}</p>
                <h3><span>Area: </span>${meal.strArea}</h3>
                <h3><span>Category:</span>${meal.strCategory}</h3>
                <h3><span>Recipes:</span></h3>
                <ul class="list-unstyled d-flex">
                    <li class="alert alert-info m-2 p-1">${meal.strMeasure1}</li>
                    <li class="alert alert-info m-2 p-1">${meal.strMeasure2}</li>
                    <li class="alert alert-info m-2 p-1">${meal.strMeasure3}</li>
                    <li class="alert alert-info m-2 p-1">${meal.strMeasure4}</li>
                </ul>
                <h3><span>Tags:</span></h3>
                <ul class="list-unstyled d-flex">
                    <li class="btn btn-success me-3"><a href="${meal.strSource}" class="text-white">Source</a></li>
                    <li class="btn btn-danger"><a href="${meal.strYoutube}" class="text-white">Youtube</a></li>
                </ul>
            </div>
        </div>
    </div>`
    document.querySelector(".mealsContent").classList.remove("d-none")
    header.classList.add("d-none")
}

async function displayCategory(){
    showLoader()

    let categories = await getCategories()

    hideLoader()

    let row = document.querySelector("#categoriesRow")
    row.innerHTML = ""

    categories.forEach(categ => {
        let col = document.createElement("div")
        col.classList.add("col-md-3", "mb-3")

        let card = document.createElement("div")
        card.classList.add("categoryCard")

        let img = document.createElement("img")
        img.src = categ.strCategoryThumb
        img.classList.add("w-100", "d-block")

        let overlay = document.createElement("div")
        overlay.classList.add("categOverlay")

        let h3 = document.createElement("h3")
        h3.textContent = categ.strCategory

        let parag = document.createElement("p")
        parag.textContent = categ.strCategoryDescription

        overlay.append(h3, parag)
        card.append(img, overlay)
        card.addEventListener("click", async () => {

            showLoader()
            let mealsContainer = document.querySelector(".mealsContent .container")
            mealsContainer.innerHTML = ""

            let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categ.strCategory}`)
            let data = await response.json()
            hideLoader()

            let container = document.createElement("div")
            container.classList.add("container")

            let rowMeals = document.createElement("div")
            rowMeals.classList.add("row")

            container.append(rowMeals)
            mealsContainer.append(container)

            data.meals.forEach(meal => {
                let colMeal = document.createElement("div")
                colMeal.classList.add("col-md-3")

                let mealCard = document.createElement("div")
                mealCard.classList.add("meal-card")
                mealCard.style.cursor = "pointer"
                mealCard.addEventListener("click", () => getMealDetails(meal.idMeal))

                let imgMeal = document.createElement("img")
                imgMeal.src = meal.strMealThumb
                imgMeal.classList.add("w-100", "mt-3", "rounded")

                let textMeal = document.createElement("div")
                textMeal.classList.add("meal-text")
                textMeal.innerHTML = meal.strMeal

                mealCard.append(imgMeal, textMeal)
                colMeal.append(mealCard)
                rowMeals.append(colMeal)
            })
            document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("show","active"))
            document.querySelector(".mealsContent").classList.remove("d-none")
            header.classList.add("d-none")
        })
        col.append(card)
        row.append(col)
    })
}
displayCategory()

function displayAreas(areas){
    let row = document.querySelector("#areaIcons")

    row.innerHTML = ""

    areas.forEach(area=>{
        let col = document.createElement("div")
        col.classList.add("col-md-3")

        let card = document.createElement("div")
        card.classList.add("area-card","text-center","mt-4")
        card.style.cursor="pointer"

        card.innerHTML = `<i class="fa-solid fa-house-laptop fs-1 text-white"></i>
                          <h5 class="text-white fs-1">${area.strArea}</h5>`
        card.addEventListener("click", async () => {
            showLoader()
            let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area.strArea}`)
            let data = await response.json()
            hideLoader()

            displayData(data.meals, document.querySelector(".mealsContent .container"))
            document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("show","active"))
            document.querySelector(".mealsContent").classList.remove("d-none")
            header.classList.add("d-none")
        })
        col.append(card)
        row.append(col)
    })
}

function displayIngred(ingrediant){
    let row = document.querySelector(".ingredIcon")
    row.innerHTML=""
    ingrediant.slice(0,20).forEach(ingred=>{
        let col = document.createElement("div")
        col.classList.add("col-md-3")

        let card = document.createElement("div")
        card.classList.add("ingrdCard","text-center","mt-4")
        card.style.cursor="pointer"
        
        let shortDesc = ingred.strDescription? ingred.strDescription.slice(0,100)+"..." :""
        card.innerHTML=`<i class="fa-solid fa-bowl-food text-white fs-1"></i>
                        <h5 class="text-white fs-1">${ingred.strIngredient}</h5>
                        <p class="text-white">${shortDesc}</p>`
        card.addEventListener("click", async ()=>{
            showLoader()
            let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingred.strIngredient}`)
            let data = await response.json()
            hideLoader()
            displayData(data.meals, document.querySelector(".mealsContent .container"))
            document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("show","active"))
            document.querySelector(".mealsContent").classList.remove("d-none")
            header.classList.add("d-none")
        })
        col.append(card)
        row.append(col)
    })
}

let inputs = ["NameInput","emailInput","phoneInput","ageInput","passInput","rePassInput"]
inputs.forEach(id=>{
    let input=document.getElementById(id)
    input.addEventListener("input",()=>validateInput(input))
})

function validateInput(element){
    let msgEl = element.nextElementSibling
    if(element.id === "rePassInput"){
        if(element.value === document.querySelector("#passInput").value && element.value !== ""){
            element.classList.add("is-valid")
            element.classList.remove("is-invalid")
            regex.rePassInput.isValid = true
            msgEl.classList.add("d-none")
        } else {
            element.classList.add("is-invalid")
            element.classList.remove("is-valid")
            regex.rePassInput.isValid = false
            msgEl.classList.remove("d-none")
        }
    } else {
        if(regex[element.id].value.test(element.value)){
            element.classList.add("is-valid")
            element.classList.remove("is-invalid")
            regex[element.id].isValid = true
            msgEl.classList.add("d-none")
        } else {
            element.classList.add("is-invalid")
            element.classList.remove("is-valid")
            regex[element.id].isValid = false
            msgEl.classList.remove("d-none")
        }
    }
    toggleAddBtn()
}

function toggleAddBtn(){
    let allValid = Object.values(regex).every(field=>field.isValid)
    formBtn.disabled = !allValid
}
