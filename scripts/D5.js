/* ESERCIZIO 1
      Scrivi una funzione per cambiare il titolo della pagina in qualcos'altro
   */

const changeTitle = function () {
    const titolo = document.getElementsByTagName("h1")
    console.log("titolo", titolo)
    for (let i = 0; i < titolo.length; i++) {
        titolo[i].innerText = "Ho cambiato il titolo"
    }
}
changeTitle()

/* ESERCIZIO 2
 Scrivi una funzione per aggiungere al titolo della pagina una classe "myHeading"
*/

const addClassToTitle = function () {
    const addTitle = document.querySelector("h1")
    addTitle.setAttribute("class", "myHeading")

    console.log(addTitle)
}

addClassToTitle()

/* ESERCIZIO 3
 Scrivi una funzione che cambi il testo dei p figli di un div
*/

const changePcontent = function () {
    const findP = document.querySelectorAll("body p")
    console.log(findP)
    for (let i = 0; i < findP.length; i++) {
        findP[i].innerText = "Cambiamo tutti i paragrafi"
    }
}

changePcontent()

/* ESERCIZIO 4
 Scrivi una funzione che cambi la proprietà href di ogni link (tranne quello nel footer) con il valore https://www.google.com
*/

const changeUrls = function () {
    const link = document.querySelectorAll("a:not(footer a)")
    link.forEach(link => {
        link.href = "https://www.google.com"
    })
    console.log(link)
}

changeUrls()

/* ESERCIZIO 5
 Scrivi una funzione che aggiunga un nuovo elemento lista alla seconda lista non ordinata
*/

const addToTheSecond = function () {
    const secondUl = document.getElementById("secondList")
    console.log(secondUl)
    const newElement = document.createElement("li")
    newElement.innerText = "NUOVO ELEMENTO"
    secondUl.appendChild(newElement)
}
addToTheSecond()

/* ESERCIZIO 6
 Scrivi una funzione che aggiunga un paragrafo al primo div
*/

const addParagraph = function () {
    const tuttiIDiv = document.getElementsByTagName("div")
    console.log(tuttiIDiv)

    const newParagraph = document.createElement("p")
    newParagraph.innerText = "questo è un nuovo paragrafo"

    for (let i = 0; i < tuttiIDiv.length; i++) {
        tuttiIDiv[0].appendChild(newParagraph)
    }
}
addParagraph()

/* ESERCIZIO 7
 Scrivi una funzione che faccia scomparire la prima lista non ordinata
*/

const hideFirstUl = function () {
    const removeUl = document.getElementById("firstList")
    removeUl.style.display = "none"
}

hideFirstUl()

/* ESERCIZIO 8 
 Scrivi una funzione che renda verde il background di ogni lista non ordinata
*/

const paintItGreen = function () {
    const tutteLeUl = document.getElementsByTagName("ul")
    console.log(tutteLeUl)
    for (let i = 0; i < tutteLeUl.length; i++) {
        tutteLeUl[i].style.backgroundColor = "green"
    }
}
paintItGreen()
/* ESERCIZIO 9
 Scrivi una funzione che rimuova l'ultima lettera dall'h1 ogni volta che l'utente lo clicca
*/

const makeItClickable = function () {
    const title = document.getElementsByTagName("h1")
    console.log(title)

    for (let i = 0; i < title.length; i++) {
        title[i].addEventListener("click", () => {
            const testo = title[i].textContent
            if (testo.length > 0) {
                title[i].textContent = testo.slice(0, -1)
            }
        })
    }
}
makeItClickable()

/* ESERCIZIO 10
 Crea una funzione che, al click sul footer, riveli l'URL del link interno come contenuto di un alert()
*/

const revealFooterLink = function () {
    const link = document.querySelector("footer a")
    console.log(link)
    link.addEventListener("click", () => {
        alert(`URL del link nel footer: ${link.href}`)
    })
}
revealFooterLink()

/* ESERCIZIO 11
 Crea una funzione che crei una tabella nell'elemento con id "tableArea". 
 La tabella avrà 5 elementi e questa struttura: immagine, nome prodotto, quantità, prezzo
*/

const generateTable = function () {
    const divTable = document.getElementById("tableArea")

    const tabella = document.createElement("table")

    tabella.innerHTML = `
    <tr>
      <th>IMMAGINE</th>
      <th>NOME PRODOTTO</th>
      <th>QUANTITA'</th>
      <th>PREZZO</th>
    </tr>  
    <tr>
    <td>immagine</td>
    <td>nome prodotto</td>
    <td>quantità</td>
    <td>prezzo</td>
  </tr>  
   <tr>
    <td>immagine</td>
    <td>nome prodotto</td>
    <td>quantità</td>
    <td>prezzo</td>
  </tr>  
   <tr>
    <td>immagine</td>
    <td>nome prodotto</td>
    <td>quantità</td>
    <td>prezzo</td>
  </tr>  
   <tr>
    <td>immagine</td>
    <td>nome prodotto</td>
    <td>quantità</td>
    <td>prezzo</td>
  </tr>  
    
    `
    divTable.appendChild(tabella)
    const celle = tabella.querySelectorAll("th,td")
    celle.forEach(cella => {
        cella.style.border = "1px solid black"
    })

}

generateTable()
/* ESERCIZIO 12
 Crea una funzione che aggiunga una riga alla tabella precedentemente creata e fornisca i dati necessari come parametri
*/

const addRow = function () {
    const divTable = document.getElementById("tableArea table")
    console.log(divTable)
    const nuovaRiga = document.createElement("tr")
    nuovaRiga.inn
}

addRow()
/* ESERCIZIO 14
Crea una funzione che nasconda le immagini della tabella quando eseguita
*/

const hideAllImages = function () {
    const immagini = document.querySelectorAll("tableArea table immagine")
    console.log(immagini)
    immagini.forEach(immagine => {
        immagine.style.display = "none"
    })

}

hideAllImages()
/* EXTRA ESERCIZIO 15
Crea una funzione che cambi il colore del h2 con id "changeMyColor" con un colore random ad ogni click ricevuto
*/

const changeColorWithRandom = function () {
    const sottoTitolo = document.getElementById("changeMyColor")
    console.log(sottoTitolo)
    sottoTitolo.addEventListener("click", () => {
        const coloreCasuale = "#" + Math.floor(Math.random() * 16777215).toString(16)
        sottotitolo.style.color = coloreCasuale
    })
}
changeColorWithRandom()