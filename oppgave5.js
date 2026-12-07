class Handlelistekontroller {
    #navninput;
    #kvantuminput;
    #viningselement;
    #handleliste = new Map() //oppretter handleliste,
    constructor(felt1, felt2) {
        this.#navninput = felt1.getElementsByTagName("input")[0];
        this.#kvantuminput = felt1.getElementsByTagName("input")[1];
        this.#viningselement = felt2.getElementsByTagName("tbody")[0];
        felt1.querySelector("#Nullstill").addEventListener(
            "click",
            () => {
                this.Nullstill()
            }
        );
        felt1.querySelector("button").addEventListener(
            "click",
            () => {
                this.#registrervare()
            }
        );
    }

    #registrervare() {
        const navn = this.#navninput.value // henter navnet på produktet bruker har fylt inn i feltet navn,
        const kvantum = this.#kvantuminput.value // henter antall bruker har fylt inn,
        if (navn == "" || kvantum == "") { // sjekker om inputfeltet for navn og kvantum er tomt,
            return;
        }
        if (this.#handleliste.has(navn) == true) { // undersøker om varenavnet finnes som nøkkel i handlelisten,
            const gammelkvantum = this.#handleliste.get(navn) // vist varen finnes fra før vi oppretter ny -
            // variabel som da blir den gammel vare fordi den finnes fra før,
            const nykvantum = Number(gammelkvantum) + Number(kvantum); // bruker Number til å konvertere -
            this.#handleliste.set(navn, nykvantum) // legger inn nye verdier inn for kvantum og evt navn vist -
        }// ikke der fra før,
        else {
            this.#handleliste.set(navn, Number(kvantum))
        }

        this.#viningselement.innerText = ""; // tømmer handlelisten som vises,
        for (const vare of this.#handleliste) {
            const rad = this.#viningselement.insertRow() // oppretter ny tabellrad for hver-
            // vare som finnes i handlelisten,
            const celle1 = rad.insertCell() // oppretter celle 1 i raden,
            const celle2 = rad.insertCell() // oppretter celle 2 i raden,
            celle1.innerText = vare[0]; // putte inn verdi inn i celle,
            celle2.innerText = vare[1];


        }
    }

    Nullstill() {
        this.#handleliste.clear()
        this.#viningselement.innerText = "";
    }



    /*
    Legg inn kode her som leser data fra felt 1
    og viser resultatet i felt 2.
    */

}
const felt1 = document.getElementById("registrering");
const felt2 = document.getElementById("visning");
new Handlelistekontroller(felt1, felt2);