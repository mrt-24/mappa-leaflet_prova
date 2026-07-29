// ======================================================
// QUADERNI OPERAI
// Leaflet + MarkerCluster
// ======================================================


// ----------------------------
// MAPPA
// ----------------------------

const map = L.map("map");


L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(map);


const cluster = L.markerClusterGroup();

const bounds = [];



// ----------------------------
// COLORI MARKER
// ----------------------------

const colori = {

    "L1":"blue",
    "L2":"green",
    "L3":"orange",
    "L4":"violet",
    "L5":"red",
    "L6":"yellow",
    "L7":"black",
    "L8":"grey"

};



// ----------------------------
// ICONE
// ----------------------------

function creaIcona(colore){

    return new L.Icon({

        iconUrl:
        `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${colore}.png`,

        shadowUrl:
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

        iconSize:[25,41],

        iconAnchor:[12,41],

        popupAnchor:[1,-34],

        shadowSize:[41,41]

    });

}



// ----------------------------
// DATI
// ----------------------------

fetch("data/dati.json")

.then(r=>r.json())

.then(data=>{


    data.forEach(p=>{


        // colore in base alla legenda L1-L8

        const colore =
            colori[p.legenda] || "grey";



        const marker = L.marker(

            [p.lat,p.lng],

            {

                icon:creaIcona(colore)

            }

        );



        // recupera informazioni intervento

        const intervento = interventi[p.legenda];



        let immagine = "";

        let descrizione = "";



        if(intervento){

            descrizione = intervento.nome;


            immagine = `

            <br>

            <img 

            src="${intervento.immagine}"

            width="250"

            style="margin-top:10px">

            `;

        }



        const popup = `


<div class="popup">


<h2>

${p.codice}

</h2>



<table>


<tr>

<td>Pagina</td>

<td>${p.pagina}</td>

</tr>



<tr>

<td>Data</td>

<td>${p.data}</td>

</tr>



<tr>

<td>Via</td>

<td>${p.via}</td>

</tr>



<tr>

<td>Legenda</td>

<td>${p.legenda}</td>

</tr>



</table>



<p>

${p.operazione}

</p>



<h3>

Tipo intervento:

${p.legenda}

</h3>



<p>

${descrizione}

</p>



${immagine}



<br><br>



<a

class="popup-button"

href="${p.link}"

target="_blank">

Apri documento

</a>



</div>


`;



        marker.bindPopup(popup);



        cluster.addLayer(marker);



        bounds.push([p.lat,p.lng]);


    });



    map.addLayer(cluster);



    map.fitBounds(bounds);


});