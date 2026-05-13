let gelirler = JSON.parse(localStorage.getItem("gelirler")) || {};
let giderler = JSON.parse(localStorage.getItem("giderler")) || {};

const aktifAySelect = document.getElementById("aktifAy");

const bugun = new Date();
const mevcutYil = bugun.getFullYear();
const mevcutAy = String(bugun.getMonth() + 1).padStart(2,"0");

const aylar = [
    "Ocak","Şubat","Mart","Nisan","Mayıs","Haziran",
    "Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"
];

for(let yil = mevcutYil; yil <= mevcutYil + 10; yil++){

    aylar.forEach((ay,index)=>{

        const ayNo = String(index + 1).padStart(2,"0");
        const option = document.createElement("option");

        option.value = `${yil}-${ayNo}`;
        option.textContent = `${ay} ${yil}`;

        if(yil === mevcutYil && ayNo === mevcutAy){
            option.selected = true;
        }

        aktifAySelect.appendChild(option);

    });

}

function kaydet(){

    localStorage.setItem("gelirler", JSON.stringify(gelirler));
    localStorage.setItem("giderler", JSON.stringify(giderler));

}

function aktifDonem(){

    return aktifAySelect.value;

}

function paraFormatla(deger){

    return Number(deger).toLocaleString("tr-TR",{
        minimumFractionDigits:2,
        maximumFractionDigits:2
    }) + " ₺";

}

function tarihFormatla(){

    return new Date().toLocaleDateString("tr-TR",{
        day:"numeric",
        month:"long",
        year:"numeric"
    });

}

function gelirEkle(){

    const ad = document.getElementById("gelirAdi").value;
    const fiyat = parseFloat(document.getElementById("gelirFiyat").value);
    const kategori = document.getElementById("gelirKategori").value;
    const kdv = parseFloat(document.getElementById("gelirKdvOrani").value);

    if(!ad || !fiyat) return;

    const donem = aktifDonem();

    if(!gelirler[donem]){
        gelirler[donem] = [];
    }

    gelirler[donem].push({
        ad,
        fiyat,
        kategori,
        kdv,
        tarih:tarihFormatla()
    });

    document.getElementById("gelirAdi").value = "";
    document.getElementById("gelirFiyat").value = "";

    kaydet();
    listele();

}

function giderEkle(){

    const ad = document.getElementById("giderAdi").value;
    const fiyat = parseFloat(document.getElementById("giderFiyat").value);
    const kategori = document.getElementById("giderKategori").value;
    const kdv = parseFloat(document.getElementById("giderKdvOrani").value);

    if(!ad || !fiyat) return;

    const donem = aktifDonem();

    if(!giderler[donem]){
        giderler[donem] = [];
    }

    giderler[donem].push({
        ad,
        fiyat,
        kategori,
        kdv,
        tarih:tarihFormatla()
    });

    document.getElementById("giderAdi").value = "";
    document.getElementById("giderFiyat").value = "";

    kaydet();
    listele();

}

function gelirSil(index){

    const donem = aktifDonem();

    gelirler[donem].splice(index,1);

    kaydet();
    listele();

}

function giderSil(index){

    const donem = aktifDonem();

    giderler[donem].splice(index,1);

    kaydet();
    listele();

}

function accordionToggle(el){

    el.classList.toggle("active");

}

function listele(){

    const donem = aktifDonem();

    const gelirListe = document.getElementById("gelirListesi");
    const giderListe = document.getElementById("giderListesi");

    gelirListe.innerHTML = "";
    giderListe.innerHTML = "";

    let toplamGelir = 0;
    let toplamGider = 0;

    let cikanKdv = 0;
    let girenKdv = 0;

    const aktifGelirler = gelirler[donem] || [];
    const aktifGiderler = giderler[donem] || [];

    aktifGelirler.forEach((item,index)=>{

        toplamGelir += item.fiyat;

        const kdvTutar = (item.fiyat * item.kdv) / 100;

        cikanKdv += kdvTutar;

        gelirListe.innerHTML += `

        <div class="accordion-item">

            <div class="accordion-header" onclick="accordionToggle(this.parentElement)">

                <div class="accordion-left">
                    <strong>${item.ad}</strong>
                </div>

                <div class="accordion-price">

                    <button class="delete-btn" onclick="event.stopPropagation(); gelirSil(${index})">
                        ×
                    </button>

                    <div class="price">
                        ${paraFormatla(item.fiyat)}
                    </div>

                    <div class="arrow">
                        ▼
                    </div>

                </div>

            </div>

            <div class="accordion-content">

                <div class="content-inner">

                    <p>Kategori: ${item.kategori}</p>
                    <p>Dönem: ${donem}</p>
                    <p>Tarih: ${item.tarih}</p>

                    <p class="kdv-highlight">
                        KDV (%${item.kdv}): ${paraFormatla(kdvTutar)}
                    </p>

                </div>

            </div>

        </div>

        `;

    });

    aktifGiderler.forEach((item,index)=>{

        toplamGider += item.fiyat;

        const kdvTutar = (item.fiyat * item.kdv) / 100;

        girenKdv += kdvTutar;

        giderListe.innerHTML += `

        <div class="accordion-item">

            <div class="accordion-header" onclick="accordionToggle(this.parentElement)">

                <div class="accordion-left">
                    <strong>${item.ad}</strong>
                </div>

                <div class="accordion-price">

                    <button class="delete-btn" onclick="event.stopPropagation(); giderSil(${index})">
                        ×
                    </button>

                    <div class="price">
                        ${paraFormatla(item.fiyat)}
                    </div>

                    <div class="arrow">
                        ▼
                    </div>

                </div>

            </div>

            <div class="accordion-content">

                <div class="content-inner">

                    <p>Kategori: ${item.kategori}</p>
                    <p>Dönem: ${donem}</p>
                    <p>Tarih: ${item.tarih}</p>

                    <p class="kdv-highlight">
                        KDV (%${item.kdv}): ${paraFormatla(kdvTutar)}
                    </p>

                </div>

            </div>

        </div>

        `;

    });

    const netDurum = toplamGelir - toplamGider;
    const odenecekKdv = cikanKdv - girenKdv;

    document.getElementById("toplamGelir").textContent = paraFormatla(toplamGelir);
    document.getElementById("toplamGider").textContent = paraFormatla(toplamGider);
    document.getElementById("netDurum").textContent = paraFormatla(netDurum);
    document.getElementById("cikanKdv").textContent = paraFormatla(cikanKdv);
    document.getElementById("girenKdv").textContent = paraFormatla(girenKdv);
    document.getElementById("odenecekKdv").textContent = paraFormatla(odenecekKdv);

    const netElement = document.getElementById("netDurum");

    if(netDurum < 0){
        netElement.classList.add("negative");
        netElement.classList.remove("positive");
    }else{
        netElement.classList.add("positive");
        netElement.classList.remove("negative");
    }

    const kdvElement = document.getElementById("odenecekKdv");

    if(odenecekKdv < 0){
        kdvElement.classList.add("positive");
        kdvElement.classList.remove("negative");
    }else{
        kdvElement.classList.add("negative");
        kdvElement.classList.remove("positive");
    }

}

aktifAySelect.addEventListener("change",()=>{

    listele();

});

listele();
function jsonIndir(){

    const veri = {

        gelirler,
        giderler

    };

    const jsonStr =
    JSON.stringify(veri,null,2);

    const blob =
    new Blob([jsonStr],{

        type:"application/json"

    });

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href = url;

    a.download =
    "muhasebe-yedek.json";

    a.click();

    URL.revokeObjectURL(url);

}