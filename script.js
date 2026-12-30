// ==========================================
// TAKIMLAR VE AVRUPA MAÇLARI
// ==========================================

const teams = [
  {
    id: "sivasspor", name: "Sivasspor", short: "SVS",
    city: "Sivas", founded: 1967, logo: "logos/sivasspor.png",
    best: "Avrupa Konferans Ligi Son 16 (2022-23)",
    matches: [
      {season:"2008",tournament:"InterToto Kupası",round:"2.Tur",opponent:"Grbalj",score:"2-2 / 1-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2008",tournament:"InterToto Kupası",round:"3. Tur",opponent:"Braga",score:"0-2 / 0-3",venues:["İç saha","Deplasman"],status:"M"},
      {season:"2009-10",tournament:"Şampiyonlar Ligi",round:"3. Ön Eleme",opponent:"Anderlecht",score:"0-5 / 3-1",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2009-10",tournament:"Avrupa Ligi",round:"Play-off",opponent:"Shaktar Donetsk",score:"0-3 / 0-2",venues:["İç saha","Deplasman"],status:"M"},
      {season:"2020-21",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Villarreal",score:"3-5",venues:["Deplasman"],status:"M"},
      {season:"2020-21",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"M. Tel Aviv",score:"1-2",venues:["İç saha"],status:"M"},
      {season:"2020-21",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Karabağ",score:"2-0",venues:["İç saha"],status:"G"},
      {season:"2020-21",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Karabağ",score:"3-2",venues:["Deplasman"],status:"G"},
      {season:"2020-21",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Villareal",score:"0-1",venues:["İç saha"],status:"M"},
      {season:"2020-21",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"M. Tel Aviv",score:"0-1",venues:["Deplasman"],status:"G"},
      {season:"2021-22",tournament:"Konferans Ligi",round:"2. Ön Eleme",opponent:"Petrocub",score:"1-0 / 1-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2021-22",tournament:"Konferans Ligi",round:"3. Ön Eleme",opponent:"Dinamo Batumi",score:"1-1 / 2-1",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2021-22",tournament:"Konferans Ligi",round:"Play-off",opponent:"Kopenhag",score:"1-2 / 0-5",venues:["İç saha","Deplasman"],status:"M"},
      {season:"2022-23",tournament:"Avrupa Ligi",round:"Play-off",opponent:"Malmö",score:"1-3 / 0-2",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"G Grubu",opponent:"Slavia Prag",score:"1-1",venues:["İç saha"],status:"B"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"G Grubu",opponent:"CFR Cluj",score:"1-0",venues:["Deplasman"],status:"G"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"G Grubu",opponent:"Ballkani",score:"3-4",venues:["İç saha"],status:"M"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"G Grubu",opponent:"Ballkani",score:"2-1",venues:["Deplasman"],status:"G"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"G Grubu",opponent:"CFR Cluj",score:"3-0",venues:["İç saha"],status:"G"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"G Grubu",opponent:"Slavia Prag",score:"1-1",venues:["Deplasman"],status:"B"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"Son 16",opponent:"Fiorentina",score:"0-1 / 1-4",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"bursaspor",name:"Bursaspor",short:"BRS",city:"Bursa",founded:1963,
    logo:"logos/bursaspor.png",
    best:"Kupa Galipleri Kupası Çeyrek Final (1974-75)",
    matches:[
      {season:"1974-75",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Finn Harps",score:"4-2 / 0-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"1974-75",tournament:"Kupa Galipleri Kupası",round:"2. Tur",opponent:"Dundee United",score:"0-0 / 1-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"1974-75",tournament:"Kupa Galipleri Kupası",round:"Çeyrek Final",opponent:"Dinamo Kiev",score:"0-1 / 0-2",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1986-87",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Ajax",score:"0-2 / 0-5",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1995",tournament:"InterToto Kupası",round:"10. Grup 1. Maç",opponent:"Wimbledon",score:"4-0",venues:["Deplasman"],status:"G"},
      {season:"1995",tournament:"InterToto Kupası",round:"10. Grup 2. Maç",opponent:"Beitar Jeruselam",score:"2-0",venues:["İç saha"],status:"G"},
      {season:"1995",tournament:"InterToto Kupası",round:"10. Grup 3. Maç",opponent:"Charleroi",score:"2-0",venues:["Deplasman"],status:"G"},
      {season:"1995",tournament:"InterToto Kupası",round:"10. Grup 4. Maç",opponent:"MFK Kosice",score:"1-1",venues:["İç saha"],status:"B"},
      {season:"1995",tournament:"InterToto Kupası",round:"Son 16",opponent:"OFI",score:"2-1",venues:["İç saha"],status:"G"},
      {season:"1995",tournament:"InterToto Kupası",round:"Çeyrek Final",opponent:"Karlsruher",score:"2-2",venues:["İç saha"],status:"M",note:"UZ: 3-3, PEN: 5-6"},
      {season:"2010-11",tournament:"Şampiyonlar Ligi",round:"C Grubu",opponent:"Valencia",score:"0-4",venues:["İç saha"],status:"M"},
      {season:"2010-11",tournament:"Şampiyonlar Ligi",round:"C Grubu",opponent:"Rangers",score:"0-1",venues:["Deplasman"],status:"M"},
      {season:"2010-11",tournament:"Şampiyonlar Ligi",round:"C Grubu",opponent:"Manchester United",score:"0-1",venues:["Deplasman"],status:"M"},
      {season:"2010-11",tournament:"Şampiyonlar Ligi",round:"C Grubu",opponent:"Manchester United",score:"0-3",venues:["İç saha"],status:"M"},
      {season:"2010-11",tournament:"Şampiyonlar Ligi",round:"C Grubu",opponent:"Valencia",score:"1-6",venues:["Deplasman"],status:"M"},
      {season:"2010-11",tournament:"Şampiyonlar Ligi",round:"C Grubu",opponent:"Rangers",score:"1-1",venues:["İç saha"],status:"B"},
      {season:"2011-12",tournament:"Avrupa Ligi",round:"3. Ön Eleme",opponent:"Gomel",score:"2-1 / 3-1",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2011-12",tournament:"Avrupa Ligi",round:"Play-off",opponent:"Anderlecht",score:"1-2 / 2-2",venues:["İç saha","Deplasman"],status:"M"},
      {season:"2012-13",tournament:"Avrupa Ligi",round:"3. Ön Eleme",opponent:"KuPS",score:"0-1 / 6-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2012-13",tournament:"Avrupa Ligi",round:"Play-off",opponent:"Twente",score:"3-1 / 1-3",venues:["İç saha","Deplasman"],status:"G",note:"UZATMALAR: 4-1"},
      {season:"2013-14",tournament:"Avrupa Ligi",round:"3. Ön Eleme",opponent:"Vojvodina",score:"2-2 / 0-3",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2014-15",tournament:"Avrupa Ligi",round:"3. Ön Eleme",opponent:"Chikhura Sachkhere",score:"0-0 / 0-0",venues:["İç saha","Deplasman"],status:"M",note:"PENALTILAR: 4-1"}
    ]
  },
  {
    id:"konyaspor",name:"Konyaspor",short:"KNY",city:"Konya",founded:1922,
    logo:"logos/konyaspor.png",
    best:"Avrupa Ligi Grup Aşaması (2016-17, 2017-18)",
    matches:[
      {season:"2016-17",tournament:"Avrupa Ligi",round:"H Grubu",opponent:"Shakhtar Donetsk",score:"0-1",venues:["İç saha"],status:"M"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"H Grubu",opponent:"Gent",score:"0-2",venues:["Deplasman"],status:"M"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"H Grubu",opponent:"Braga",score:"1-1",venues:["İç saha"],status:"B"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"H Grubu",opponent:"Braga",score:"1-3",venues:["Deplasman"],status:"M"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"H Grubu",opponent:"Shakhtar Donetsk",score:"0-4",venues:["Deplasman"],status:"M"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"H Grubu",opponent:"Gent",score:"0-1",venues:["İç saha"],status:"M"},
      {season:"2017-18",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Marsilya",score:"0-1",venues:["Deplasman"],status:"M"},
      {season:"2017-18",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Vitória Guimarães",score:"2-1",venues:["İç saha"],status:"G"},
      {season:"2017-18",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Salzburg",score:"0-2",venues:["İç saha"],status:"M"},
      {season:"2017-18",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Salzburg",score:"0-0",venues:["Deplasman"],status:"B"},
      {season:"2017-18",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Marsilya",score:"1-1",venues:["İç saha"],status:"B"},
      {season:"2017-18",tournament:"Avrupa Ligi",round:"I Grubu",opponent:"Vitória Guimarães",score:"1-1",venues:["Deplasman"],status:"B"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"2. Ön Eleme",opponent:"BATE Borisov",score:"3-0 / 2-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2022-23",tournament:"Konferans Ligi",round:"3. Ön Eleme",opponent:"Vaduz",score:"1-1 / 2-4",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"goztepe",name:"Göztepe",short:"GÖZ",city:"İzmir",founded:1925,
    logo:"logos/goztepe.png",
    best:"Fuar Şehirleri Kupası Yarı Final (1968-69)",
    matches:[
      {season:"1964-65",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"Petrolul Ploieşti",score:"0-1 / 1-2",status:"M"},
      {season:"1965-66",tournament:"Fuar Şehirleri Kupası",round:"2. Tur",opponent:"TSV 1860 Münih",score:"2-1 / 1-9",status:"M"},
      {season:"1966-67",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"Bologna",score:"1-2 / 1-3",status:"M"},
      {season:"1967-68",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"Royal Antwerp",score:"2-1 / 0-0",status:"M"},
      {season:"1967-68",tournament:"Fuar Şehirleri Kupası",round:"2. Tur",opponent:"Atletico Madrid",score:"0-2 / 3-0",status:"M"},
      {season:"1967-68",tournament:"Fuar Şehirleri Kupası",round:"3. Tur",opponent:"Vojvodina",score:"0-1 / 0-1",status:"M"},
      {season:"1968-69",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"Marsilya",score:"2-0 / 0-2",status:"M"},
      {season:"1968-69",tournament:"Fuar Şehirleri Kupası",round:"2. Tur",opponent:"Arges Pitesti",score:"3-0 / 2-3",status:"M"},
      {season:"1968-69",tournament:"Fuar Şehirleri Kupası",round:"3. Tur",opponent:"OFK Beograd",score:"1-3 / 2-0",status:"M"},
      {season:"1968-69",tournament:"Fuar Şehirleri Kupası",round:"Çeyrek Final",opponent:"Hamburger SV",score:"3-0 / 3-0",venues:["İç saha","Deplasman"],status:"G",notes:["HÜKMEN","HÜKMEN"]},
      {season:"1968-69",tournament:"Fuar Şehirleri Kupası",round:"Yarı Final",opponent:"Ujpesti Dozsa",score:"1-4 / 0-4",status:"M"},
      {season:"1969-70",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"US Lüksemburg",score:"3-0 / 2-3",status:"G"},
      {season:"1969-70",tournament:"Fuar Şehirleri Kupası",round:"2. Tur",opponent:"Cardiff City",score:"3-0 / 0-1",status:"G"},
      {season:"1969-70",tournament:"Fuar Şehirleri Kupası",round:"Çeyrek Final",opponent:"AS Roma",score:"0-2 / 0-0",status:"M"},
      {season:"1970-71",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"US Lüksemburg",score:"5-0 / 0-1",status:"G"},
      {season:"1970-71",tournament:"Kupa Galipleri Kupası",round:"2. Tur",opponent:"Gornik Zabrze",score:"0-1 / 0-3",status:"M"}
    ]
  },
  {
    id:"genclerbirligi",name:"Gençlerbirliği",short:"GB",city:"Ankara",founded:1923,
    logo:"logos/gençlerbirliği.png",
    best:"UEFA Kupası Son 16 (2003-04)",
    matches:[
      {season:"1987-88",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Dinamo Minsk",score:"0-2 / 1-2",venues:["Deplasman","İç saha"],status:"M"},
      {season:"1995",tournament:"InterToto Kupası",round:"11. Grup",opponent:"Hapoel Petah Tikva",score:"4-0",venues:["İç saha"],status:"G"},
      {season:"1995",tournament:"InterToto Kupası",round:"11. Grup",opponent:"Strasbourg",score:"1-4",venues:["Deplasman"],status:"M"},
      {season:"1995",tournament:"InterToto Kupası",round:"11. Grup",opponent:"Floriana",score:"3-0",venues:["İç saha"],status:"G"},
      {season:"1995",tournament:"InterToto Kupası",round:"11. Grup",opponent:"Wacker Innsbruck",score:"2-3",venues:["Deplasman"],status:"M"},
      {season:"2001-02",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Halmstad",score:"1-1 / 0-1",venues:["İç saha","Deplasman"],status:"M"},
      {season:"2003-04",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Blackburn Rovers",score:"3-1 / 1-1",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2003-04",tournament:"UEFA Kupası",round:"2. Tur",opponent:"Sporting CP",score:"1-1 / 3-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2003-04",tournament:"UEFA Kupası",round:"3. Tur",opponent:"Parma",score:"1-0 / 3-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2003-04",tournament:"UEFA Kupası",round:"Son 16",opponent:"Valencia",score:"1-0 / 0-2",venues:["İç saha","Deplasman"],status:"M"},
      {season:"2004-05",tournament:"UEFA Kupası",round:"2. Ön Eleme",opponent:"Rijeka",score:"1-0 / 1-2",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2004-05",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Egaleo",score:"0-1 / 1-1",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"eskisehirspor",name:"Eskişehirspor",short:"ESK",city:"Eskişehir",founded:1965,
    logo:"logos/eskişehirspor.png",
    best:"Avrupa Ligi 3. Ön Eleme Turu (2012-13)",
    matches:[
      {season:"1970-71",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"Sevilla",score:"0-1 / 3-1",venues:["Deplasman","İç saha"],status:"G"},
      {season:"1970-71",tournament:"Fuar Şehirleri Kupası",round:"2. Tur",opponent:"Twente",score:"3-2 / 1-6",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1971-72",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Mikkeli",score:"0-0 / 4-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"1971-72",tournament:"Kupa Galipleri Kupası",round:"2. Tur",opponent:"Dinamo Moskova",score:"0-1 / 0-1",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1972-73",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Fiorentina",score:"1-2 / 0-3",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1973-74",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Köln",score:"0-0 / 0-2",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1975-76",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Levski Sofya",score:"0-3 / 1-4",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2012-13",tournament:"Avrupa Ligi",round:"2. Ön Eleme",opponent:"St. Johnstone",score:"2-0 / 1-1",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2012-13",tournament:"Avrupa Ligi",round:"3. Ön Eleme",opponent:"Marsilya",score:"1-1 / 0-3",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"denizlispor",name:"Denizlispor",short:"DNZ",city:"Denizli",founded:1966,
    logo:"logos/denizlispor.png",
    best:"UEFA Kupası Son 16 (2002-03)",
    matches:[
      {season:"2001",tournament:"InterToto Kupası",round:"1. Tur",opponent:"Celik Zenica",score:"0-1 / 3-5",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2002-03",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Lorient",score:"2-0 / 1-3",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2002-03",tournament:"UEFA Kupası",round:"2. Tur",opponent:"Sparta Prag",score:"0-1 / 2-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2002-03",tournament:"UEFA Kupası",round:"3. Tur",opponent:"Olympique Lyon",score:"0-0 / 1-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2002-03",tournament:"UEFA Kupası",round:"Son 16",opponent:"FC Porto",score:"1-6 / 2-2",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"ankaragucu",name:"MKE Ankaragücü",short:"AGÜ",city:"Ankara",founded:1910,
    logo:"logos/ankaragucu.png",
    best:"Kupa Galipleri Kupası 1. Tur (1972-73, 1981-82)",
    matches:[
      {season:"1972-73",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Leeds United",score:"1-1 / 0-1",venues:["İç saha","Deplasman"],status:"B"},
      {season:"1973-74",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Rangers",score:"0-2 / 0-4",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1981-82",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"SKA Khabarovsk",score:"0-3 / 0-2",venues:["Deplasman","İç saha"],status:"M"},
      {season:"1999-00",tournament:"UEFA Kupası",round:"Ön Eleme Turu",opponent:"B36 Torshavn",score:"1-0 / 1-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"1999-00",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Atlético Madrid",score:"0-3 / 1-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2002-03",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Deportivo Alavés",score:"1-2 / 0-3",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"adana-demirspor",name:"Adana Demirspor",short:"ADS",city:"Adana",founded:1940,
    logo:"logos/adanademirspor.png",
    best:"Konferans Ligi Play-Off (2023-24)",
    matches:[
      {season:"2023-24",tournament:"Konferans Ligi",round:"2. Ön Eleme",opponent:"CFR Cluj",score:"1-1 / 2-1",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2023-24",tournament:"Konferans Ligi",round:"3. Ön Eleme",opponent:"Osijek",score:"5-1 / 2-3",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2023-24",tournament:"Konferans Ligi",round:"Play-Off",opponent:"Genk",score:"1-2 / 1-0",venues:["Deplasman","İç saha"],status:"M",note:"PENALTILAR: 4-5"}
    ]
  },
  {
    id:"gaziantepspor",name:"Gaziantepspor",short:"GZP",city:"Gaziantep",founded:1969,
    logo:"logos/gaziantepspor.png",
    best:"UEFA Kupası 3. Tur (2003-04)",
    matches:[
      {season:"1996",tournament:"InterToto Kupası",round:"10. Grup 1. Maç",opponent:"Groningen",score:"1-1",venues:["Deplasman"],status:"B"},
      {season:"1996",tournament:"InterToto Kupası",round:"10. Grup 2. Maç",opponent:"Vasas",score:"3-2",venues:["İç saha"],status:"G"},
      {season:"1996",tournament:"InterToto Kupası",round:"10. Grup 3. Maç",opponent:"Lierse",score:"0-1",venues:["Deplasman"],status:"M"},
      {season:"1996",tournament:"InterToto Kupası",round:"10. Grup 4. Maç",opponent:"Trans Narva",score:"0-0",venues:["İç saha"],status:"B"},
      {season:"2000-01",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Deportivo Alavés",score:"0-0 / 3-4",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2001-02",tournament:"UEFA Kupası",round:"Ön Eleme",opponent:"Zimbru",score:"0-0 / 4-1",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2001-02",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Hapoel Tel Aviv",score:"0-1 / 1-1",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2003-04",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Hapoel Tel Aviv",score:"1-0 / 0-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2003-04",tournament:"UEFA Kupası",round:"2. Tur",opponent:"Lens",score:"3-0 / 3-1",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2003-04",tournament:"UEFA Kupası",round:"3. Tur",opponent:"AS Roma",score:"1-0 / 0-2",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2011-12",tournament:"Avrupa Ligi",round:"2. Eleme Turu",opponent:"Minsk",score:"1-1 / 4-1",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2011-12",tournament:"Avrupa Ligi",round:"3. Eleme Turu",opponent:"Legia Varşova",score:"0-1 / 0-0",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"kocaelispor",name:"Kocaelispor",short:"KOC",city:"Kocaeli",founded:1966,
    logo:"logos/kocaelispor.png",
    best:"InterToto Kupası 3. Tur (1999)",
    matches:[
      {season:"1993-94",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Sporting CP",score:"0-0 / 0-2",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1996",tournament:"InterToto Kupası",round:"11. Grup 1. Maç",opponent:"CSKA Sofya",score:"1-3",venues:["İç saha"],status:"M"},
      {season:"1996",tournament:"InterToto Kupası",round:"11. Grup 2. Maç",opponent:"Strasbourg",score:"1-1",venues:["Deplasman"],status:"B"},
      {season:"1996",tournament:"InterToto Kupası",round:"11. Grup 3. Maç",opponent:"Hibernians",score:"5-3",venues:["İç saha"],status:"G"},
      {season:"1996",tournament:"InterToto Kupası",round:"11. Grup 4. Maç",opponent:"Ural",score:"0-2",venues:["Deplasman"],status:"M"},
      {season:"1997-98",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Național Bükreş",score:"2-0 / 1-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"1997-98",tournament:"Kupa Galipleri Kupası",round:"2. Tur",opponent:"Lokomotiv Moskova",score:"1-2 / 0-0",venues:["Deplasman","İç saha"],status:"M"},
      {season:"1999",tournament:"InterToto Kupası",round:"2. Tur",opponent:"Ventsplis",score:"1-1 / 2-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"1999",tournament:"InterToto Kupası",round:"3. Tur",opponent:"MSV Duisburg",score:"0-3 / 0-0",venues:["İç saha","Deplasman"],status:"M"},
      {season:"2000",tournament:"InterToto Kupası",round:"1. Tur",opponent:"Atlantas",score:"0-1 / 1-0",venues:["İç saha","Deplasman"],status:"M",note:"PENALTILAR: 5-3"},
      {season:"2002-03",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Ferencvaros",score:"0-4 / 0-1",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"altay",name:"Altay",short:"ALT",city:"İzmir",founded:1914,
    logo:"logos/altay.png",
    best:"InterToto Kupası 3. Tur (1998)",
    matches:[
      {season:"1962-63",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"AS Roma",score:"2-3 / 1-10",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1967-68",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Standard Liège",score:"2-3 / 0-0",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1968-69",tournament:"Kupa Galipleri Kupası",round:"1. Tur",opponent:"Lyn Oslo",score:"3-1 / 1-4",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1969-70",tournament:"Fuar Şehirleri Kupası",round:"1. Tur",opponent:"Carl Zeiss Jena",score:"0-1 / 0-0",venues:["Deplasman","İç saha"],status:"M"},
      {season:"1977-78",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Carl Zeiss Jena",score:"1-5 / 4-1",venues:["Deplasman","İç saha"],status:"M"},
      {season:"1980-81",tournament:"Kupa Galipleri Kupası",round:"Ön Eleme",opponent:"Benfica",score:"0-0 / 0-4",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1998",tournament:"InterToto Kupası",round:"1. Tur",opponent:"Shamrock Rovers",score:"3-1 / 2-3",venues:["İç saha","Deplasman"],status:"G"},
      {season:"1998",tournament:"InterToto Kupası",round:"2. Tur",opponent:"Diosgyör",score:"1-1 / 1-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"1998",tournament:"InterToto Kupası",round:"3. Tur",opponent:"Bastia",score:"0-2 / 3-2",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"ankaraspor",name:"Ankaraspor (Osmanlıspor)",short:"ANK",city:"Ankara",founded:1978,
    logo:"logos/ankaraspor.png",
    best:"Avrupa Ligi Son 32 Turu (2016-17)",
    matches:[
      {season:"2005",tournament:"InterToto Kupası",round:"2. Tur",opponent:"Spartak Dubnica",score:"0-4 / 1-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"2. Ön Eleme",opponent:"Zimbru",score:"2-2 / 5-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"3. Ön Eleme",opponent:"Nömme Kalju",score:"1-0 / 2-0",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"Play-Off",opponent:"Midtjylland",score:"1-0 / 2-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"L Grubu",opponent:"Steau Bükreş",score:"2-0",venues:["İç saha"],status:"G"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"L Grubu",opponent:"Zürih",score:"1-2",venues:["Deplasman"],status:"M"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"L Grubu",opponent:"Villarreal",score:"2-2",venues:["İç saha"],status:"B"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"L Grubu",opponent:"Villareal",score:"2-1",venues:["Deplasman"],status:"G"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"L Grubu",opponent:"Steau Bükreş",score:"1-2",venues:["Deplasman"],status:"M"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"L Grubu",opponent:"Zürih",score:"2-0",venues:["İç saha"],status:"G"},
      {season:"2016-17",tournament:"Avrupa Ligi",round:"Son 32",opponent:"Olympiakos",score:"0-0 / 0-3",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"kayserispor",name:"Kayserispor",short:"KYS",city:"Kayseri",founded:1966,
    logo:"logos/kayserispor.png",
    best:"InterToto Şampiyonluğu (2006)",
    matches:[
      {season:"2006",tournament:"InterToto Kupası",round:"2. Tur",opponent:"SC Sopron",score:"3-3 / 1-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2006",tournament:"InterToto Kupası",round:"3. Tur",opponent:"Larissa",score:"0-0 /2-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2006",tournament:"InterToto Kupası",round:"2. Eleme Turu",opponent:"Tirana",score:"2-0 / 3-1",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2006-07",tournament:"UEFA Kupası",round:"1. Tur",opponent:"AZ Alkmaar",score:"2-3 / 1-1",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2008-09",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Paris SG",score:"1-2 / 0-0",venues:["İç saha","İç saha"],status:"G"},    
    ]
  },
  {
    id:"samsunspor",name:"Samsunspor",short:"SAM",city:"Samsun",founded:1965,logo:"logos/samsunspor.png",
    best:"InterToto Kupası Yarı Final (1997)",
    matches:[
      {season:"1997",tournament:"InterToto Kupası",round:"6. Grup 1. Maç",opponent:"Odense",score:"2-0",venues:["İç saha"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"6. Grup 2. Maç",opponent:"Kaunas",score:"1-0",venues:["Deplasman"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"6. Grup 3. Maç",opponent:"Leiftur",score:"3-0",venues:["İç saha"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"6. Grup 4. Maç",opponent:"Hamburger SV",score:"1-3",venues:["Deplasman"],status:"M"},
      {season:"1997",tournament:"InterToto Kupası",round:"2. Tur",opponent:"Lyngby Boldklub",score:"3-0 / 1-3",venues:["İç saha","Deplasman"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"3. Tur",opponent:"Crystal Palace",score:"2-0 / 2-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"Yarı Final",opponent:"Werder Bremen",score:"0-3 / 0-3",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2025-26",tournament:"Avrupa Ligi",round:"Play-Off",opponent:"Panathinaikos",score:"1-2 / 0-0",venues:["Deplasman","İç saha"],status:"M"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Lig Aşaması",opponent:"Legia Varşova",score:"1-0",venues:["Deplasman"],status:"G"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Lig Aşaması",opponent:"Dinamo Kiev",score:"3-0",venues:["İç saha"],status:"G"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Lig Aşaması",opponent:"Hamrun",score:"3-0",venues:["İç saha"],status:"G"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Lig Aşaması",opponent:"Breidablik",score:"2-2",venues:["Deplasman"],status:"B"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Lig Aşaması",opponent:"AEK Atina",score:"1-2",venues:["İç saha"],status:"M"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Lig Aşaması",opponent:"Mainz 05",score:"0-2",venues:["Deplasman"],status:"M"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Son 16 Turu Play-Off",opponent:"Shkendija",score:"1-0 / 4-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2025-26",tournament:"Konferans Ligi",round:"Son 16",opponent:"Rayo Vallecano",score:"1-3 / 1-0",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"malatyaspor",name:"Malatyaspor",short:"MLT",city:"Malatya",founded:1966,logo:"logos/malatyaspor.png",
    best:"UEFA Kupası 1. Tur (2002-03)",
    matches:[
      {season:"2002-03",tournament:"UEFA Kupası",round:"1.Tur",opponent:"Basel",score:"0-2 / 2-0",venues:["İç saha","Deplasman"],status:"M",note:"UZATMALAR: 1-2"}
    ]
  },
  {
    id:"antalyaspor",name:"Antalyaspor",short:"ANT",city:"Antalya",founded:1966,logo:"logos/antalyaspor.png",
    best:"UEFA Kupası Elemeleri 1. Tur (2000-01)",
    matches:[
      {season:"1996",tournament:"InterToto Kupası",round:"7. Grup 1. Maç",opponent:"Basel",score:"2-5",venues:["İç saha"],status:"M"},
      {season:"1996",tournament:"InterToto Kupası",round:"7. Grup 2. Maç",opponent:"Ataka Aura Minsk",score:"3-0",venues:["Deplasman"],status:"G"},
      {season:"1996",tournament:"InterToto Kupası",round:"7. Grup 3. Maç",opponent:"Rotor Volgograd",score:"2-1",venues:["İç saha"],status:"G"},
      {season:"1996",tournament:"InterToto Kupası",round:"7. Grup 4. Maç",opponent:"Shaktar Donetsk",score:"0-1",venues:["Deplasman"],status:"M"},
      {season:"1997",tournament:"InterToto Kupası",round:"11. Grup 1. Maç",opponent:"Celje",score:"1-1",venues:["Deplasman"],status:"B"},
      {season:"1997",tournament:"InterToto Kupası",round:"11. Grup 2. Maç",opponent:"Maccabi Haifa",score:"0-2",venues:["İç saha"],status:"M"},
      {season:"1997",tournament:"InterToto Kupası",round:"11. Grup 3. Maç",opponent:"Nizjni Novgorod",score:"1-0",venues:["Deplasman"],status:"M"},
      {season:"1997",tournament:"InterToto Kupası",round:"11. Grup 4. Maç",opponent:"FK Proleter",score:"0-1",venues:["İç saha"],status:"G"},
      {season:"2000-01",tournament:"UEFA Kupası",round:"Ön Eleme Turu",opponent:"Kapaz",score:"2-0 / 5-0",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2000-01",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Werder Bremen",score:"2-0 / 0-6",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"karabükspor",name:"Kardemir Karabükspor",short:"KAR",city:"Karabük",founded:1969,logo:"logos/karabukspor.png",
    best:"Avrupa Ligi Play-Off (2014-15)",
    matches:[
      {season:"2014-15",tournament:"Avrupa Ligi",round:"3.Tur",opponent:"Rosenborg",score:"0-0 / 1-1",venues:["İç saha","Deplasman"],status:"G"},
      {season:"2014-15",tournament:"Avrupa Ligi",round:"Play-Off",opponent:"Saint Etienne",score:"1-0 / 0-1",venues:["İç saha","Deplasman"],status:"M",note:"PENALTILAR: 5-3"}
    ]
  },
  {
    id:"erciyesspor",name:"Kayseri Erciyesspor",short:"ERC",city:"Kayseri",founded:1966,logo:"logos/kayserierciyes.png",
    best:"UEFA Kupası Play-Off (2007-08)",
    matches:[
      {season:"2007-08",tournament:"UEFA Kupası",round:"2. Eleme Turu",opponent:"Maccabi Tel Aviv",score:"1-1 / 3-1",venues:["Deplasman","İç saha"],status:"G"},
      {season:"2007-08",tournament:"UEFA Kupası",round:"Play-Off",opponent:"Atletico Madrid",score:"0-4 / 0-5",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"adanaspor",name:"Adanaspor",short:"ADN",city:"Adana",founded:1954,logo:"logos/adanaspor.png",
    best:"UEFA Kupası 1. Tur (1977, 1979, 1982)",
    matches:[
      {season:"1976-77",tournament:"UEFA Kupası",round:"1.Tur",opponent:"Salzburg",score:"0-5 / 2-0",venues:["Deplasman","İç saha"],status:"M"},
      {season:"1978-79",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Honved",score:"0-6 / 2-2",venues:["Deplasman","İç saha"],status:"M"},
      {season:"1981-82",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Inter",score:"1-3 / 1-4",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"istanbulspor",name:"İstanbulspor",short:"İST",city:"İstanbul",founded:1926,logo:"logos/istanbulspor.png",
    best:"InterToto Kupası Yarı Final (1997)",
    matches:[
      {season:"1997",tournament:"InterToto Kupası",round:"7. Grup 1. Maç",opponent:"Universitate Riga",score:"5-1",venues:["Deplasman"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"7. Grup 2. Maç",opponent:"Vasas SC",score:"2-0",venues:["İç saha"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"7. Grup 3. Maç",opponent:"Werder Bremen",score:"0-0",venues:["Deplasman"],status:"B"},
      {season:"1997",tournament:"InterToto Kupası",round:"7. Grup 4. Maç",opponent:"Östers IF",score:"3-2",venues:["İç saha"],status:"G"},
      {season:"1997",tournament:"InterToto Kupası",round:"Yarı Final",opponent:"Olympique Lyon",score:"2-1 / 0-2",venues:["İç saha","Deplasman"],status:"M"},
      {season:"1998-99",tournament:"UEFA Kupası",round:"2. Ön Eleme Turu",opponent:"Argeş Piteşti",score:"0-2 / 4-2",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"sakaryaspor",name:"Sakaryaspor",short:"SAK",city:"Sakarya",founded:1965,logo:"logos/sakaryaspor.png",
    best:"Kupa Galipleri Kupası 2. Tur (1988-89)",
    matches:[
      {season:"1988-89",tournament:"Kupa Galipleri Kupası",round:"1.Tur",opponent:"Bekescsabai",score:"2-0 / 0-1",venues:["İç saha","Deplasman"],status:"G"},
      {season:"1988-89",tournament:"Kupa Galipleri Kupası",round:"2. Tur",opponent:"Eintracht Frankfurt",score:"1-3 / 0-3",venues:["Deplasman","İç saha"],status:"M"}
    ]
  },
  {
    id:"orduspor",name:"Orduspor",short:"ORD",city:"Ordu",founded:1967,logo:"logos/orduspor.png",
    best:"UEFA Kupası 1. Tur (1979-80)",
    matches:[
      {season:"1979-80",tournament:"UEFA Kupası",round:"1.Tur",opponent:"Banik Ostrava",score:"2-0 / 0-6",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"akhisarspor",name:"Akhisarspor",short:"AKH",city:"Manisa",founded:1970,logo:"logos/akhisarspor.png",
    best:"Avrupa Ligi Grup Aşaması (2018-19)",
    matches:[
      {season:"2018-19",tournament:"Avrupa Ligi",round:"J Grubu",opponent:"Krasnodar",score:"0-1",venues:["İç saha"],status:"M"},
      {season:"2018-19",tournament:"Avrupa Ligi",round:"J Grubu",opponent:"Standard Liege",score:"1-2",venues:["Deplasman"],status:"M"},
      {season:"2018-19",tournament:"Avrupa Ligi",round:"J Grubu",opponent:"Sevilla",score:"0-6",venues:["Deplasman"],status:"M"},
      {season:"2018-19",tournament:"Avrupa Ligi",round:"J Grubu",opponent:"Sevilla",score:"2-3",venues:["İç saha"],status:"M"},
      {season:"2018-19",tournament:"Avrupa Ligi",round:"J Grubu",opponent:"Krasnodar",score:"1-2",venues:["Deplasman"],status:"M"},
      {season:"2018-19",tournament:"Avrupa Ligi",round:"J Grubu",opponent:"Standar Liege",score:"0-0",venues:["İç saha"],status:"B"}
    ]
  },
  {
    id:"mersinidmanyurdu",name:"Mersin İdman Yurdu",short:"MİY",city:"Mersin",founded:1925,logo:"logos/mersinidman.png",
    best:"Kupa Galipleri Kupası 1. Tur (1983-84)",
    matches:[
      {season:"1983-84",tournament:"Kupa Galipleri Kupası",round:"1.Tur",opponent:"Spartak Varna",score:"0-0 / 0-1",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"alanyaspor",name:"Alanyaspor",short:"ALN",city:"Antalya",founded:1948,logo:"logos/alanyaspor.png",
    best:"Avrupa Ligi 3. Ön Eleme Turu (2020-21)",
    matches:[
      {season:"2020-21",tournament:"Avrupa Ligi",round:"3. Ön Eleme Turu",opponent:"Rosenborg",score:"0-1",venues:["Deplasman"],status:"M"}
    ]
  },
  {
    id:"boluspor",name:"Boluspor",short:"BOL",city:"Bolu",founded:1965,logo:"logos/boluspor.png",
    best:"UEFA Kupası 1. Tur (1974-75)",
    matches:[
      {season:"1974-75",tournament:"UEFA Kupası",round:"1. Tur",opponent:"Dinamo Bükreş",score:"0-1 / 0-3",venues:["İç saha","Deplasman"],status:"M"}
    ]
  },
  {
    id:"yenimalatyaspor",name:"Yeni Malatyaspor",short:"YMS",city:"Malatya",founded:1986,logo:"logos/yenimalatyaspor.png",
    best:"Avrupa Ligi 3. Ön Eleme Turu (2019-20)",
    matches:[
      {season:"2019-20",tournament:"Avrupa Ligi",round:"2. Ön Eleme Turu",opponent:"Olimpija Ljubljana",score:"2-2 / 1-0",venues:["İç saha","İç saha"],status:"G"},
      {season:"2019-20",tournament:"Avrupa Ligi",round:"3. Ön Eleme Turu",opponent:"Partizan",score:"1-3 / 1-0",venues:["Deplasman","İç saha"],status:"M"}
    ]
  }
];

// ==========================================
// SAHA BİLGİLERİ
// ==========================================

const venueData = {
  konyaspor: {
    "Shakhtar Donetsk (Ukrayna)": ["İç saha","Deplasman"],
    "Braga (Portekiz)": ["İç saha","Deplasman"],
    "Marseille (Fransa)": ["İç saha","Deplasman"],
    "Vitória Guimarães (Portekiz)": ["İç saha","Deplasman"],
    "BATE Borisov (Belarus)": ["İç saha","Deplasman"],
    "Vaduz (Lihtenştayn)": ["Deplasman","İç saha"]
  },
  goztepe: {
    "Petrolul Ploieşti": ["İç saha","Deplasman"],
    "TSV 1860 Münih": ["İç saha","Deplasman"],
    "Bologna": ["İç saha","Deplasman"],
    "Royal Antwerp": ["Deplasman","İç saha"],
    "Atletico Madrid": ["İç saha","Deplasman"],
    "Vojvodina": ["Deplasman","İç saha"],
    "Marsilya": ["İç saha","Deplasman"],
    "Arges Pitesti": ["İç saha","Deplasman"],
    "OFK Beograd": ["Deplasman","İç saha"],
    "Hamburger SV": ["İç saha","Deplasman"],
    "Ujpesti Dozsa": ["İç saha","Deplasman"],
    "US Lüksemburg": ["İç saha","Deplasman"],
    "Cardiff City": ["İç saha","Deplasman"],
    "AS Roma": ["Deplasman","İç saha"],
    "Gornik Zabrze": ["İç saha","Deplasman"]
  },
  genclerbirligi: {
    "Blackburn Rovers (İngiltere)": ["İç saha","Deplasman"],
    "Sporting CP (Portekiz)": ["Deplasman","İç saha"],
    "Parma (İtalya)": ["İç saha","Deplasman"],
    "Valencia (İspanya)": ["İç saha","Deplasman"]
  },
  eskisehirspor: {
    "Sevilla (İspanya)": ["İç saha","Deplasman"],
    "Twente (Hollanda)": ["İç saha","Deplasman"],
    "Mikkeli (Finlandiya)": ["Deplasman","İç saha"],
    "Dinamo Moskova (SSCB)": ["İç saha","Deplasman"],
    "St. Johnstone (İskoçya)": ["İç saha","Deplasman"],
    "Marseille (Fransa)": ["İç saha","Deplasman"]
  },
  denizlispor: {
    "Lorient (Fransa)": ["İç saha","Deplasman"],
    "Sparta Prag (Çekya)": ["Deplasman","İç saha"],
    "Olympique Lyon (Fransa)": ["Deplasman","İç saha"],
    "FC Porto (Portekiz)": ["İç saha","Deplasman"]
  },
  ankaragucu: {
    "Leeds United (İngiltere)": ["İç saha","Deplasman"],
    "SKA Rostov (SSCB)": ["Deplasman","İç saha"],
    "Atlético Madrid (İspanya)": ["İç saha","Deplasman"],
    "Deportivo Alavés (İspanya)": ["İç saha","Deplasman"]
  },
  "adana-demirspor": {
    "CFR Cluj (Romanya)": ["Deplasman","İç saha"],
    "Osijek (Hırvatistan)": ["İç saha","Deplasman"],
    "Genk (Belçika)": ["İç saha","Deplasman"]
  },
  gaziantepspor: {
    "Deportivo Alavés (İspanya)": ["İç saha","Deplasman"],
    "Lens (Fransa)": ["İç saha","Deplasman"],
    "AS Roma (İtalya)": ["İç saha","Deplasman"]
  },
  kocaelispor: {
    "Sporting CP (Portekiz)": ["İç saha","Deplasman"],
    "Național Bükreş (Romanya)": ["İç saha","Deplasman"],
    "Lokomotiv Moskova (Rusya)": ["İç saha","Deplasman"]
  },
  altay: {
    "Standard Liège (Belçika)": ["İç saha","Deplasman"],
    "Carl Zeiss Jena (D. Almanya)": ["İç saha","Deplasman"],
    "Benfica (Portekiz)": ["İç saha","Deplasman"]
  }
};

teams.forEach(team => {
  team.matches.forEach(match => {
    if (!match.venues) {
      match.venues = venueData[team.id]?.[match.opponent] || [];
    }
  });
});

// ==========================================
// LOGO
// ==========================================

function createLogoHTML(team) {
  return `
    <img
      src="${team.logo || `logos/${team.id}.png`}"
      alt="${team.name} logosu"
      loading="lazy"
      onerror="this.outerHTML='<div class=\\'logo-fallback\\'>${team.short}</div>'"
    />
  `;
}

// ==========================================
// MAÇLARI AYRI SATIRLARA AYIR
// SKORU SAHA DURUMUNA GÖRE DÜZENLE
// ==========================================

function expandMatches(matches, teamName) {
  const rows = [];

  matches.forEach(match => {
    const parts = String(match.score)
      .split("/")
      .map(s => s.trim())
      .filter(Boolean);

    parts.forEach((part, idx) => {
      const cleanScore = part.replace(/\(P\)/i, "").trim();
      const [a, b] = cleanScore.split("-").map(Number);

      let legStatus = match.status;
      if (Number.isFinite(a) && Number.isFinite(b)) {
        if (a > b) legStatus = "G";
        else if (a < b) legStatus = "M";
        else legStatus = "B";
      }

      const venue = match.venues?.[idx];
      let fixture;
      let displayScore = part;

      if (venue === "İç saha") {
        fixture = `${teamName} ${part} ${match.opponent}`;
      } else if (venue === "Deplasman") {
        const reversedScore = part.replace(/^(\d+)-(\d+)(.*)$/, "$2-$1$3");
        displayScore = reversedScore;
        fixture = `${match.opponent} ${reversedScore} ${teamName}`;
      } else {
        fixture = `${teamName} - ${match.opponent}`;
      }

      const legNote = Array.isArray(match.notes)
        ? (match.notes[idx] || "")
        : (match.noteAllLegs ? (match.note || "") : (idx === parts.length - 1 ? (match.note || "") : ""));

      rows.push({
        ...match,
        legLabel: parts.length > 1 ? `${idx + 1}. Maç` : "Tek Maç",
        displayScore,
        legStatus,
        fixture,
        venue: venue || "Belirtilmedi",
        note: legNote
      });
    });
  });

  return rows;
}

// ==========================================
// DOM
// ==========================================

const teamsGrid = document.getElementById("teamsGrid");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");

const teamModal = document.getElementById("teamModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalBtn = document.getElementById("closeModal");

const modalLogo = document.getElementById("modalLogo");
const modalTeamName = document.getElementById("modalTeamName");
const modalTeamMeta = document.getElementById("modalTeamMeta");
const modalBestAchievement = document.getElementById("modalBestAchievement");
const modalStats = document.getElementById("modalStats");

const tournamentFilter = document.getElementById("tournamentFilter");
const seasonFilter = document.getElementById("seasonFilter");
const matchesTableBody = document.getElementById("matchesTableBody");

let activeTeam = null;

// ==========================================
// GENEL REKORLAR
// ==========================================

function parseTeamGoals(match) {
  const clean = String(match.displayScore).replace(/\(P\)/i, "").trim();
  const parts = clean.split("-").map(Number);
  if (parts.length !== 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) {
    return null;
  }
  if (match.venue === "Deplasman") {
    return { scored: parts[1], conceded: parts[0] };
  }
  return { scored: parts[0], conceded: parts[1] };
}

function formatFixtureRecord(teamName, record) {
  const rawScore = String(record.score).trim();
  if (record.venue === "Deplasman") {
    return { score: rawScore, meta: `${record.opponent} - ${teamName}` };
  }
  return { score: rawScore, meta: `${teamName} - ${record.opponent}` };
}

function renderArchiveRecords() {
  const teamSummaries = teams.map(team => {
    const expanded = expandMatches(team.matches, team.name);
    let wins = 0;
    let goalsFor = 0;

    expanded.forEach(m => {
      if (m.legStatus === "G") wins += 1;
      const g = parseTeamGoals(m);
      if (g) goalsFor += g.scored;
    });

    const playedUcl = team.matches.some(m =>
      String(m.tournament).toLocaleLowerCase("tr-TR").includes("şampiyonlar ligi")
    );

    return { team, matchCount: expanded.length, wins, goalsFor, playedUcl, expanded };
  });

  const mostWins = [...teamSummaries].sort((a, b) => b.wins - a.wins || b.matchCount - a.matchCount)[0];
  document.getElementById("recordMostWinsTeam").textContent = mostWins ? mostWins.team.name : "-";
  document.getElementById("recordMostWinsValue").textContent = mostWins ? `${mostWins.wins} Galibiyet` : "-";

  const mostGoals = [...teamSummaries].sort((a, b) => b.goalsFor - a.goalsFor || b.matchCount - a.matchCount)[0];
  document.getElementById("recordMostGoalsTeam").textContent = mostGoals ? mostGoals.team.name : "-";
  document.getElementById("recordMostGoalsValue").textContent = mostGoals ? `${mostGoals.goalsFor} Gol` : "-";

  let biggestWin = null;
  let biggestLoss = null;

  teamSummaries.forEach(({ team, expanded }) => {
    expanded.forEach(m => {
      const g = parseTeamGoals(m);
      if (!g) return;
      const diff = g.scored - g.conceded;
      const singleScore = String(m.displayScore).trim();

      if (diff > 0 && (!biggestWin || diff > biggestWin.diff)) {
        biggestWin = {
          teamName: team.name,
          diff,
          record: { opponent: m.opponent, score: singleScore, venue: m.venue }
        };
      }
      if (diff < 0 && (!biggestLoss || diff < biggestLoss.diff)) {
        biggestLoss = {
          teamName: team.name,
          diff,
          record: { opponent: m.opponent, score: singleScore, venue: m.venue }
        };
      }
    });
  });

  const winRecord = biggestWin ? formatFixtureRecord(biggestWin.teamName, biggestWin.record) : null;
  const lossRecord = biggestLoss ? formatFixtureRecord(biggestLoss.teamName, biggestLoss.record) : null;

  document.getElementById("recordBiggestWinScore").textContent = winRecord ? winRecord.score : "-";
  document.getElementById("recordBiggestWinMeta").textContent = winRecord ? winRecord.meta : "-";

  document.getElementById("recordBiggestLossScore").textContent = lossRecord ? lossRecord.score : "-";
  document.getElementById("recordBiggestLossMeta").textContent = lossRecord ? lossRecord.meta : "-";

  const uclTeams = teamSummaries
    .filter(t => t.playedUcl)
    .map(t => t.team.name);

  document.getElementById("recordUclCount").textContent = `${uclTeams.length} Kulüp`;
  document.getElementById("recordUclTeams").textContent = uclTeams.length ? uclTeams.join(", ") : "-";
}

// ==========================================
// TAKIM KARTLARI (EN ÇOK MAÇTAN EN AZA)
// ==========================================

function renderTeams(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("tr-TR");

  const filtered = teams
    .filter(
      team =>
        team.name.toLocaleLowerCase("tr-TR").includes(query) ||
        team.city.toLocaleLowerCase("tr-TR").includes(query)
    )
    .sort((a, b) => {
      const countA = expandMatches(a.matches, a.name).length;
      const countB = expandMatches(b.matches, b.name).length;
      if (countB !== countA) return countB - countA;
      return a.name.localeCompare(b.name, "tr-TR");
    });

  teamsGrid.innerHTML = "";

  if (!filtered.length) {
    noResult.classList.remove("hidden");
    return;
  }

  noResult.classList.add("hidden");

  filtered.forEach(team => {
    const matchCount = expandMatches(team.matches, team.name).length;
    const card = document.createElement("div");
    card.className = "team-card";
    card.innerHTML = `
      <div class="team-logo">${createLogoHTML(team)}</div>
      <h3>${team.name}</h3>
      <span class="team-city">${team.city} • ${team.founded}</span>
      <span class="team-pill">${matchCount} Avrupa Maçı</span>
    `;
    card.addEventListener("click", () => openModal(team));
    teamsGrid.appendChild(card);
  });
}

// ==========================================
// TAKIM MODALI
// ==========================================

function openModal(team) {
  activeTeam = team;

  modalLogo.innerHTML = createLogoHTML(team);
  modalTeamName.textContent = team.name;
  modalTeamMeta.textContent = `${team.city} • Kuruluş: ${team.founded}`;
  modalBestAchievement.textContent = `En Büyük Başarı: ${team.best}`;

  const all = expandMatches(team.matches, team.name);
  const wins = all.filter(m => m.legStatus === "G").length;
  const draws = all.filter(m => m.legStatus === "B").length;
  const losses = all.filter(m => m.legStatus === "M").length;

  modalStats.innerHTML = `
    <div class="stat-box"><strong>${all.length}</strong><span>Maç</span></div>
    <div class="stat-box"><strong style="color:var(--win)">${wins}</strong><span>Galibiyet</span></div>
    <div class="stat-box"><strong style="color:var(--draw)">${draws}</strong><span>Beraberlik</span></div>
    <div class="stat-box"><strong style="color:var(--loss)">${losses}</strong><span>Mağlubiyet</span></div>
  `;

  const tournaments = [...new Set(team.matches.map(m => m.tournament))];
  tournamentFilter.innerHTML = '<option value="all">Tüm Turnuvalar</option>';
  tournaments.forEach(tournament => {
    const option = document.createElement("option");
    option.value = tournament;
    option.textContent = tournament;
    tournamentFilter.appendChild(option);
  });

  const seasons = [...new Set(team.matches.map(m => m.season))];
  seasonFilter.innerHTML = '<option value="all">Tüm Sezonlar</option>';
  seasons.forEach(season => {
    const option = document.createElement("option");
    option.value = season;
    option.textContent = season;
    seasonFilter.appendChild(option);
  });

  renderMatches();
  teamModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

// ==========================================
// MAÇ TABLOSU
// ==========================================

function renderMatches() {
  if (!activeTeam) return;

  const selectedTournament = tournamentFilter.value;
  const selectedSeason = seasonFilter.value;

  const filtered = activeTeam.matches.filter(match => {
    const tournamentMatch =
      selectedTournament === "all" ||
      match.tournament === selectedTournament;

    const seasonMatch =
      selectedSeason === "all" ||
      match.season === selectedSeason;

    return tournamentMatch && seasonMatch;
  });

  const expanded = expandMatches(filtered, activeTeam.name);
  matchesTableBody.innerHTML = "";

  if (!expanded.length) {
    matchesTableBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center;color:var(--text-muted)">
          Seçilen filtreye uygun maç bulunamadı.
        </td>
      </tr>
    `;
    return;
  }

  const statusLabels = {
    G: "Galibiyet",
    B: "Beraberlik",
    M: "Mağlubiyet"
  };

  expanded.forEach(match => {
    const row = document.createElement("tr");
    const noteHTML = match.note
      ? `<div style="font-size:0.78rem;color:var(--loss);margin-top:3px">${match.note}</div>`
      : "";

    row.innerHTML = `
      <td><strong>${match.season}</strong></td>
      <td>${match.tournament}</td>
      <td>${match.round} <small style="color:var(--text-muted)">(${match.legLabel})</small></td>
      <td>
        <strong class="fixture-name">${match.fixture}</strong>
        ${noteHTML}
      </td>
      <td>
        <span class="result-badge result-${match.legStatus}">
          ${statusLabels[match.legStatus] || "Belirtilmedi"}
        </span>
      </td>
    `;
    matchesTableBody.appendChild(row);
  });
}

// ==========================================
// MODALI KAPAT
// ==========================================

function closeModal() {
  teamModal.classList.add("hidden");
  document.body.style.overflow = "";
  activeTeam = null;
}

// ==========================================
// OLAYLAR
// ==========================================

searchInput.addEventListener("input", e => renderTeams(e.target.value));
tournamentFilter.addEventListener("change", renderMatches);
seasonFilter.addEventListener("change", renderMatches);

closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !teamModal.classList.contains("hidden")) {
    closeModal();
  }
});

// ==========================================
// İLK YÜKLEME
// ==========================================

renderArchiveRecords();
renderTeams();