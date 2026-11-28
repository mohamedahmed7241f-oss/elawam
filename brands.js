const additionalBrands = [
  {
    id: "nissan",
    name: "نيسان",
    models: [
      { name: "نيسان باترول", imageQuery: "Nissan Patrol Y62", price: "من 65,000 دولار", speed: "210 كم/ساعة" },
      { name: "نيسان Z", imageQuery: "Nissan Z RZ34", price: "من 43,000 دولار", speed: "250 كم/ساعة" }
    ]
  },
  {
    id: "hyundai",
    name: "هيونداي",
    models: [
      { name: "هيونداي إلنترا N", imageQuery: "Hyundai Elantra N", price: "من 35,000 دولار", speed: "250 كم/ساعة" },
      { name: "هيونداي توسان", imageQuery: "Hyundai Tucson 2025", price: "من 30,000 دولار", speed: "210 كم/ساعة" }
    ]
  },
  {
    id: "kia",
    name: "كيا",
    models: [
      { name: "كيا K8", imageQuery: "Kia K8", price: "من 38,000 دولار", speed: "240 كم/ساعة" },
      { name: "كيا سبورتاج", imageQuery: "Kia Sportage 2025", price: "من 28,000 دولار", speed: "200 كم/ساعة" }
    ]
  },
  {
    id: "ford",
    name: "فورد",
    models: [
      { name: "فورد موستانج", imageQuery: "Ford Mustang 2025", price: "من 32,000 دولار", speed: "250 كم/ساعة" },
      { name: "فورد برونكو", imageQuery: "Ford Bronco 2025", price: "من 40,000 دولار", speed: "190 كم/ساعة" }
    ]
  },
  {
    id: "chevrolet",
    name: "شيفروليه",
    models: [
      { name: "شيفروليه كورفيت", imageQuery: "Chevrolet Corvette C8", price: "من 70,000 دولار", speed: "312 كم/ساعة" },
      { name: "شيفروليه تاهو", imageQuery: "Chevrolet Tahoe 2025", price: "من 60,000 دولار", speed: "180 كم/ساعة" }
    ]
  },
  {
    id: "lexus",
    name: "لكزس",
    models: [
      { name: "لكزس ES", imageQuery: "Lexus ES 2025", price: "من 43,000 دولار", speed: "210 كم/ساعة" },
      { name: "لكزس RX", imageQuery: "Lexus RX 2025", price: "من 50,000 دولار", speed: "200 كم/ساعة" }
    ]
  },
  {
    id: "jeep",
    name: "جيب",
    models: [
      { name: "جيب رانجلر", imageQuery: "Jeep Wrangler 2025", price: "من 35,000 دولار", speed: "180 كم/ساعة" },
      { name: "جيب جراند شيروكي", imageQuery: "Jeep Grand Cherokee 2025", price: "من 40,000 دولار", speed: "210 كم/ساعة" }
    ]
  },
  {
    id: "tesla",
    name: "تسلا",
    models: [
      { name: "تسلا موديل 3", imageQuery: "Tesla Model 3 2025", price: "من 39,000 دولار", speed: "262 كم/ساعة" },
      { name: "تسلا موديل Y", imageQuery: "Tesla Model Y 2025", price: "من 44,000 دولار", speed: "250 كم/ساعة" }
    ]
  },
  {
    id: "volkswagen",
    name: "فولكس فاجن",
    models: [
      { name: "فولكس فاجن جولف GTI", imageQuery: "Volkswagen Golf GTI", price: "من 33,000 دولار", speed: "250 كم/ساعة" },
      { name: "فولكس فاجن تيجوان", imageQuery: "Volkswagen Tiguan 2025", price: "من 30,000 دولار", speed: "210 كم/ساعة" }
    ]
  },
  {
    id: "volvo",
    name: "فولفو",
    models: [
      { name: "فولفو XC90", imageQuery: "Volvo XC90 2025", price: "من 58,000 دولار", speed: "180 كم/ساعة" },
      { name: "فولفو EX30", imageQuery: "Volvo EX30", price: "من 35,000 دولار", speed: "180 كم/ساعة" }
    ]
  },
  {
    id: "mazda",
    name: "مازدا",
    models: [
      { name: "مازدا CX-5", imageQuery: "Mazda CX-5", price: "من 29,000 دولار", speed: "210 كم/ساعة" },
      { name: "مازدا MX-5", imageQuery: "Mazda MX-5 Miata", price: "من 30,000 دولار", speed: "220 كم/ساعة" }
    ]
  },
  {
    id: "subaru",
    name: "سوبارو",
    models: [
      { name: "سوبارو WRX", imageQuery: "Subaru WRX", price: "من 32,000 دولار", speed: "215 كم/ساعة" },
      { name: "سوبارو فورستر", imageQuery: "Subaru Forester 2025", price: "من 29,000 دولار", speed: "200 كم/ساعة" }
    ]
  },
  {
    id: "mitsubishi",
    name: "ميتسوبيشي",
    models: [
      { name: "ميتسوبيشي أوتلاندر", imageQuery: "Mitsubishi Outlander 2025", price: "من 28,000 دولار", speed: "200 كم/ساعة" },
      { name: "ميتسوبيشي إكليبس كروس", imageQuery: "Mitsubishi Eclipse Cross", price: "من 27,000 دولار", speed: "200 كم/ساعة" }
    ]
  },
  {
    id: "renault",
    name: "رينو",
    models: [
      { name: "رينو داستر", imageQuery: "Dacia Renault Duster 2025", price: "من 20,000 دولار", speed: "180 كم/ساعة" },
      { name: "رينو ميجان E-Tech", imageQuery: "Renault Megane E-Tech", price: "من 38,000 دولار", speed: "160 كم/ساعة" }
    ]
  },
  {
    id: "peugeot",
    name: "بيجو",
    models: [
      { name: "بيجو 3008", imageQuery: "Peugeot 3008 2025", price: "من 35,000 دولار", speed: "210 كم/ساعة" },
      { name: "بيجو 408", imageQuery: "Peugeot 408", price: "من 34,000 دولار", speed: "220 كم/ساعة" }
    ]
  },
  {
    id: "mclaren",
    name: "ماكلارين",
    models: [
      { name: "ماكلارين 750S", imageQuery: "McLaren 750S", price: "من 325,000 دولار", speed: "332 كم/ساعة" },
      { name: "ماكلارين أرتورا", imageQuery: "McLaren Artura", price: "من 240,000 دولار", speed: "330 كم/ساعة" }
    ]
  },
  {
    id: "aston-martin",
    name: "أستون مارتن",
    models: [
      { name: "أستون مارتن DB12", imageQuery: "Aston Martin DB12", price: "من 245,000 دولار", speed: "325 كم/ساعة" },
      { name: "أستون مارتن DBX707", imageQuery: "Aston Martin DBX707", price: "من 240,000 دولار", speed: "310 كم/ساعة" }
    ]
  },
  {
    id: "bentley",
    name: "بنتلي",
    models: [
      { name: "بنتلي كونتيننتال GT", imageQuery: "Bentley Continental GT", price: "من 250,000 دولار", speed: "335 كم/ساعة" },
      { name: "بنتلي بنتايجا", imageQuery: "Bentley Bentayga", price: "من 200,000 دولار", speed: "306 كم/ساعة" }
    ]
  },
  {
    id: "rolls-royce",
    name: "رولز رويس",
    models: [
      { name: "رولز رويس جوست", imageQuery: "Rolls-Royce Ghost", price: "من 350,000 دولار", speed: "250 كم/ساعة" },
      { name: "رولز رويس كولينان", imageQuery: "Rolls-Royce Cullinan", price: "من 400,000 دولار", speed: "250 كم/ساعة" }
    ]
  },
  {
    id: "bugatti",
    name: "بوغاتي",
    models: [
      { name: "بوغاتي شيرون", imageQuery: "Bugatti Chiron", price: "من 3,000,000 دولار", speed: "420 كم/ساعة" },
      { name: "بوغاتي توربيون", imageQuery: "Bugatti Tourbillon", price: "من 4,000,000 دولار", speed: "أكثر من 400 كم/ساعة" }
    ]
  },
  {
    id: "land-rover",
    name: "لاند روفر",
    models: [
      { name: "لاند روفر ديفندر", imageQuery: "Land Rover Defender 2025", price: "من 60,000 دولار", speed: "191 كم/ساعة" },
      { name: "رنج روفر سبورت", imageQuery: "Range Rover Sport 2025", price: "من 85,000 دولار", speed: "250 كم/ساعة" }
    ]
  },
  {
    id: "mini",
    name: "ميني",
    models: [
      { name: "ميني كوبر S", imageQuery: "Mini Cooper S", price: "من 33,000 دولار", speed: "240 كم/ساعة" },
      { name: "ميني كونتري مان", imageQuery: "Mini Countryman 2025", price: "من 38,000 دولار", speed: "225 كم/ساعة" }
    ]
  },
  {
    id: "suzuki",
    name: "سوزوكي",
    models: [
      { name: "سوزوكي سويفت سبورت", imageQuery: "Suzuki Swift Sport", price: "من 25,000 دولار", speed: "210 كم/ساعة" },
      { name: "سوزوكي جيمني", imageQuery: "Suzuki Jimny", price: "من 28,000 دولار", speed: "140 كم/ساعة" }
    ]
  },
  {
    id: "byd",
    name: "بي واي دي",
    models: [
      { name: "BYD سيل U", imageQuery: "BYD Seal U SUV", price: "من 25,000 دولار", speed: "180 كم/ساعة" },
      { name: "BYD تانغ", imageQuery: "BYD Tang 2025", price: "من 38,000 دولار", speed: "180 كم/ساعة" }
    ]
  },
  {
    id: "mg",
    name: "إم جي",
    models: [
      { name: "إم جي RX5", imageQuery: "MG RX5 2025", price: "من 20,000 دولار", speed: "180 كم/ساعة" },
      { name: "إم جي 5", imageQuery: "MG 5 2025", price: "من 16,000 دولار", speed: "180 كم/ساعة" }
    ]
  },
  {
    id: "chery",
    name: "شيري",
    models: [
      { name: "شيري تيجو 8 برو", imageQuery: "Chery Tiggo 8 Pro 2025", price: "من 27,000 دولار", speed: "200 كم/ساعة" },
      { name: "شيري أريزو 6 برو", imageQuery: "Chery Arrizo 6 Pro 2025", price: "من 18,000 دولار", speed: "180 كم/ساعة" }
    ]
  },
  {
    id: "suzuki",
    name: "سوزوكي",
    models: [
      { name: "سوزوكي جيمني", imageQuery: "Suzuki Jimny 2025", price: "من 23,000 دولار", speed: "145 كم/ساعة" },
      { name: "سوزوكي فيتارا", imageQuery: "Suzuki Vitara 2025", price: "من 22,000 دولار", speed: "190 كم/ساعة" }
    ]
  },
  {
    id: "geely",
    name: "جيلي",
    models: [
      { name: "جيلي كول راي", imageQuery: "Geely Coolray 2025", price: "من 18,000 دولار", speed: "195 كم/ساعة" },
      { name: "جيلي مونجارو", imageQuery: "Geely Monjaro 2025", price: "من 30,000 دولار", speed: "210 كم/ساعة" }
    ]
  },
  {
    id: "land-rover",
    name: "لاند روفر",
    models: [
      { name: "رنج روفر سبورت", imageQuery: "Range Rover Sport 2025", price: "من 85,000 دولار", speed: "250 كم/ساعة" },
      { name: "ديفندر 110", imageQuery: "Land Rover Defender 110 2025", price: "من 60,000 دولار", speed: "191 كم/ساعة" }
    ]
  },
  {
    id: "mini",
    name: "ميني",
    models: [
      { name: "ميني كوبر S", imageQuery: "Mini Cooper S 2025", price: "من 34,000 دولار", speed: "240 كم/ساعة" },
      { name: "ميني كاونترمان", imageQuery: "Mini Countryman 2025", price: "من 38,000 دولار", speed: "220 كم/ساعة" }
    ]
  },
  {
    id: "infiniti",
    name: "إنفينيتي",
    models: [
      { name: "إنفينيتي QX80", imageQuery: "Infiniti QX80 2025", price: "من 82,000 دولار", speed: "210 كم/ساعة" },
      { name: "إنفينيتي QX60", imageQuery: "Infiniti QX60 2025", price: "من 50,000 دولار", speed: "190 كم/ساعة" }
    ]
  },
  {
    id: "gmc",
    name: "جي إم سي",
    models: [
      { name: "جي إم سي يوكون", imageQuery: "GMC Yukon 2025", price: "من 70,000 دولار", speed: "180 كم/ساعة" },
      { name: "جي إم سي سييرا", imageQuery: "GMC Sierra 2025", price: "من 48,000 دولار", speed: "180 كم/ساعة" }
    ]
  },
  {
    id: "cadillac",
    name: "كاديلاك",
    models: [
      { name: "كاديلاك إسكاليد", imageQuery: "Cadillac Escalade 2025", price: "من 85,000 دولار", speed: "210 كم/ساعة" },
      { name: "كاديلاك CT5-V", imageQuery: "Cadillac CT5-V Blackwing", price: "من 93,000 دولار", speed: "320 كم/ساعة" }
    ]
  },
  {
    id: "jaguar",
    name: "جاكوار",
    models: [
      { name: "جاكوار F-PACE", imageQuery: "Jaguar F-Pace 2024", price: "من 57,000 دولار", speed: "250 كم/ساعة" },
      { name: "جاكوار F-TYPE", imageQuery: "Jaguar F-Type 2024", price: "من 75,000 دولار", speed: "275 كم/ساعة" }
    ]
  },
  {
    id: "alfa-romeo",
    name: "ألفا روميو",
    models: [
      { name: "ألفا روميو جوليا", imageQuery: "Alfa Romeo Giulia Quadrifoglio", price: "من 80,000 دولار", speed: "307 كم/ساعة" },
      { name: "ألفا روميو ستيلفيو", imageQuery: "Alfa Romeo Stelvio Quadrifoglio", price: "من 90,000 دولار", speed: "283 كم/ساعة" }
    ]
  },
  {
    id: "maserati",
    name: "مازيراتي",
    models: [
      { name: "مازيراتي جريكالي", imageQuery: "Maserati Grecale 2025", price: "من 64,000 دولار", speed: "240 كم/ساعة" },
      { name: "مازيراتي ليفانتي", imageQuery: "Maserati Levante 2024", price: "من 90,000 دولار", speed: "267 كم/ساعة" }
    ]
  },
  {
    id: "genesis",
    name: "جينيسيس",
    models: [
      { name: "جينيسيس GV80", imageQuery: "Genesis GV80 2025", price: "من 58,000 دولار", speed: "240 كم/ساعة" },
      { name: "جينيسيس G70", imageQuery: "Genesis G70 2025", price: "من 42,000 دولار", speed: "240 كم/ساعة" }
    ]
  },
  {
    id: "cupra",
    name: "كوبرا",
    models: [
      { name: "كوبرا فورمنتور", imageQuery: "Cupra Formentor 2025", price: "من 40,000 دولار", speed: "250 كم/ساعة" },
      { name: "كوبرا ليون", imageQuery: "Cupra Leon 2025", price: "من 38,000 دولار", speed: "250 كم/ساعة" }
    ]
  },
  {
    id: "opel",
    name: "أوبل",
    models: [
      { name: "أوبل أسترا", imageQuery: "Opel Astra 2025", price: "من 25,000 دولار", speed: "220 كم/ساعة" },
      { name: "أوبل جراند لاند", imageQuery: "Opel Grandland 2025", price: "من 30,000 دولار", speed: "210 كم/ساعة" }
    ]
  },
  {
    id: "citroen",
    name: "سيتروين",
    models: [
      { name: "سيتروين C5 إير كروس", imageQuery: "Citroen C5 Aircross 2025", price: "من 32,000 دولار", speed: "195 كم/ساعة" },
      { name: "سيتروين C4", imageQuery: "Citroen C4 2025", price: "من 25,000 دولار", speed: "180 كم/ساعة" }
    ]
  },
  {
    id: "dacia",
    name: "داسيا",
    models: [
      { name: "داسيا داستر", imageQuery: "Dacia Duster 2025", price: "من 18,000 دولار", speed: "180 كم/ساعة" },
      { name: "داسيا سانديرو", imageQuery: "Dacia Sandero 2025", price: "من 15,000 دولار", speed: "175 كم/ساعة" }
    ]
  },
  {
    id: "skoda",
    name: "سكودا",
    models: [
      { name: "سكودا كودياك", imageQuery: "Skoda Kodiaq 2025", price: "من 35,000 دولار", speed: "210 كم/ساعة" },
      { name: "سكودا أوكتافيا", imageQuery: "Skoda Octavia 2025", price: "من 28,000 دولار", speed: "250 كم/ساعة" }
    ]
  },
  {
    id: "seat",
    name: "سيات",
    models: [
      { name: "سيات أتيكا", imageQuery: "Seat Ateca 2025", price: "من 28,000 دولار", speed: "210 كم/ساعة" },
      { name: "سيات ليون", imageQuery: "Seat Leon 2025", price: "من 27,000 دولار", speed: "250 كم/ساعة" }
    ]
  },
  {
    id: "polestar",
    name: "بولستار",
    models: [
      { name: "بولستار 2", imageQuery: "Polestar 2 2025", price: "من 49,000 دولار", speed: "205 كم/ساعة" },
      { name: "بولستار 3", imageQuery: "Polestar 3 2025", price: "من 73,000 دولار", speed: "210 كم/ساعة" }
    ]
  },
  {
    id: "lotus",
    name: "لوتس",
    models: [
      { name: "لوتس إليتر", imageQuery: "Lotus Emira", price: "من 96,000 دولار", speed: "290 كم/ساعة" },
      { name: "لوتس إيليز", imageQuery: "Lotus Elise", price: "من 55,000 دولار", speed: "241 كم/ساعة" }
    ]
  },
  {
    id: "pagani",
    name: "باغاني",
    models: [
      { name: "باغاني هوراكان", imageQuery: "Pagani Huayra R", price: "من 3,000,000 دولار", speed: "350 كم/ساعة" },
      { name: "باغاني Utopia", imageQuery: "Pagani Utopia", price: "من 2,500,000 دولار", speed: "380 كم/ساعة" }
    ]
  },
  {
    id: "koenigsegg",
    name: "كوينجسيج",
    models: [
      { name: "كوينجسيج جيسكو", imageQuery: "Koenigsegg Jesko Absolut", price: "من 3,400,000 دولار", speed: "أكثر من 500 كم/ساعة" },
      { name: "كوينجسيج جيميرا", imageQuery: "Koenigsegg Gemera", price: "من 1,700,000 دولار", speed: "400 كم/ساعة" }
    ]
  }
];

const brandNavigation = document.getElementById("brand-navigation");
const categoryNavigation = document.getElementById("category-navigation");
const brandSections = document.getElementById("more-brand-sections");

if (!brandNavigation || !categoryNavigation || !brandSections) {
  throw new Error("تعذر العثور على عناصر عرض ماركات السيارات.");
}

additionalBrands.forEach((brand, index) => {
  const number = String(index + 9).padStart(2, "0");
  const navLink = document.createElement("a");
  navLink.href = `#${brand.id}`;
  navLink.textContent = brand.name;
  brandNavigation.append(navLink);

  const categoryLink = document.createElement("a");
  categoryLink.href = `#${brand.id}`;
  categoryLink.append(document.createTextNode(`${brand.name} `));
  const count = document.createElement("span");
  count.textContent = "02";
  categoryLink.append(count);
  categoryNavigation.append(categoryLink);

  const section = document.createElement("section");
  section.className = "car-category";
  section.id = brand.id;

  const cards = brand.models.map((model) => `
    <article class="car-card">
      <div class="card-inner">
        <div class="card-front">
          <img data-image-query="${model.imageQuery}" alt="سيارة ${model.name}" loading="lazy" decoding="async">
          <span class="car-type">${brand.name}</span>
          <div class="car-name"><h4>${model.name}</h4><span>2025</span></div>
        </div>
        <div class="card-back">
          <span class="back-label">${brand.name} · 2025</span>
          <h4>${model.name}</h4>
          <div class="car-spec"><span>السعر التقريبي</span><strong>${model.price}</strong></div>
          <div class="car-spec"><span>السرعة القصوى</span><strong>${model.speed}</strong></div>
          <span class="flip-hint">ارجع بالماوس للصورة <span aria-hidden="true">↶</span></span>
        </div>
      </div>
    </article>
  `).join("");

  section.innerHTML = `
    <div class="category-heading">
      <div><span class="category-number">${number}</span><h3>${brand.name}</h3></div>
    </div>
    <div class="car-grid">${cards}</div>
  `;
  brandSections.append(section);
});

async function loadMatchingImage(image) {
  const status = image.parentElement.querySelector(".image-loading");
  const query = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: image.dataset.imageQuery,
    gsrnamespace: "6",
    gsrlimit: "1",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "1000",
    format: "json",
    origin: "*"
  });

  try {
    let response;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      response = await fetch(`https://commons.wikimedia.org/w/api.php?${query}`);
      if (response.status !== 429 && response.status < 500) {
        break;
      }

      if (attempt === 2) {
        throw new Error(`Wikimedia Commons returned HTTP ${response.status}`);
      }

      const retryAfter = Number(response.headers.get("Retry-After")) * 1000;
      await new Promise((resolve) => setTimeout(resolve, retryAfter || (attempt + 1) * 1000));
    }

    if (!response.ok) {
      throw new Error(`Wikimedia Commons returned HTTP ${response.status}`);
    }

    const data = await response.json();
    const page = Object.values(data.query?.pages || {})[0];
    const imageInfo = page?.imageinfo?.[0];
    if (!imageInfo?.thumburl || !imageInfo.descriptionurl) {
      throw new Error(`No matching image found for "${image.dataset.imageQuery}"`);
    }

    image.addEventListener("load", () => status?.remove(), { once: true });
    image.addEventListener("error", () => {
      image.removeAttribute("src");
      if (status) {
        status.textContent = "تعذر عرض صورة هذه السيارة.";
        status.classList.add("image-loading-error");
      }
    }, { once: true });
    image.src = imageInfo.thumburl;

    const credit = document.createElement("a");
    credit.className = "image-credit";
    credit.href = imageInfo.descriptionurl;
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    credit.textContent = "مصدر الصورة: Wikimedia Commons";
    image.closest(".card-inner").querySelector(".card-back").append(credit);
  } catch (error) {
    console.error("تعذر تحميل صورة مطابقة للسيارة:", error);
    if (status) {
      status.textContent = "تعذر تحميل صورة مطابقة؛ تحقق من اتصال الإنترنت.";
      status.classList.add("image-loading-error");
    }
  }
}

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      observer.unobserve(entry.target);
      imageLookupQueue = imageLookupQueue
        .then(() => new Promise((resolve) => setTimeout(resolve, 300)))
        .then(() => loadMatchingImage(entry.target));
    }
  });
}, { rootMargin: "200px" });

let imageLookupQueue = Promise.resolve();

document.querySelectorAll("img[data-image-query]:not([src])").forEach((image) => {
  const status = document.createElement("span");
  status.className = "image-loading";
  status.setAttribute("role", "status");
  status.textContent = "جاري تحميل صورة السيارة...";
  image.parentElement.append(status);
  imageObserver.observe(image);
});
