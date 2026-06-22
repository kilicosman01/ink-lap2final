const quizData = [
    {
        q: "1- Aşağıdakilerden hangisi Atatürk Dönemi'ndeki dış politikanın temel ilkelerinden biri değildir?",
        options: {
            A: "A) Lozan Antlaşması'ndan kalan sorunları çözümlemek",
            B: "B) Uluslar arası barışa ve antlaşmalara katkıda bulunmak",
            C: "C) Misak-ı Milli sınırlarını korumak",
            D: "D) II. Dünya Savaşı öncesinde Müttefik grubuyla ittifak kurmak",
            E: "E) Uluslar arası hukuka ve devletlerin eşitliği ilkesine saygılı olmak"
        }, answer: "D"
    },
    {
        q: "2- Aşağıdakilerden hangisi Balkan ve Sadabat Paktlarının ortak özelliklerinden biridir?",
        options: {
            A: "A) Bölgesel güvenlik işbirliğini öngörmeleri",
            B: "B) Alman saldırılarını önlemek için kurulmaları",
            C: "C) Milletler Cemiyetinin öncülüğünde kurulmaları",
            D: "D) Karşılıklı ekonomik işbirliğini geliştirmek",
            E: "E) Fransa'nın Koruyuculuğunda bu paktları oluşması"
        }, answer: "A"
    },
    {
        q: "3- Aşağıdaki olaylardan hangisi Musul Meselesi'nde Türk tarafını zayıf düşürmüştür?",
        options: {
            A: "A) Menemen Olayı",
            B: "B) Şeyh Bedrettin İsyanı",
            C: "C) 31 Mart Vakası",
            D: "D) Şeyh Sait İsyanı",
            E: "E) Kabotaj Olayı"
        }, answer: "D"
    },
    {
        q: "4- Tevhid-i Tedrisat Kanunu ile gerçekleştirilmek istenen aşağıdakilerden hangisidir?",
        options: {
            A: "A) Azınlık okullarının sayısının sınıflandırılması",
            B: "B) Halkın eğitime katkısının arttırılması",
            C: "C) Devletin ekonomik yükünün azaltılması",
            D: "D) Mesleki eğitimin özendirilmesi",
            E: "E) Eğitim işlerinin tek elden yönlendirilmesi"
        }, answer: "E"
    },
    {
        q: "5- Türkiye Cumhuriyeti Devleti'nin, Milletler Cemiyetinin büyük devletlerin çıkarlarına hizmet eden bir kuruluş haline geldiğini bilmesine rağmen bu cemiyete üye olmasının temel amacı aşağıdakilerden hangisi olabilir?",
        options: {
            A: "A) Ege adaları meselesine çözüm bulmak",
            B: "B) Sınırların güvenliğini sağlamak",
            C: "C) Barış yanlısı bir devlet olduğunu göstermek",
            D: "D) Büyük devletlerin dostluğunu kazanmak",
            E: "E) Rusya'nın saldırgan politikasını önlemek"
        }, answer: "C"
    },
    {
        q: "6- Cumhuriyet Dönemi'nde görülen gelişmelerden bazıları şunlardır:<br><br>I. Çok partili hayata geçilmesi<br>II. Halifeliğin kaldırılması<br>III. Türk Tarih Kurumu'nun açılması<br>IV. Medeni Kanunun kabul edilmesi<br>V. Soyadı Kanunu'nun kabul edilmesi<br><br>Bu gelişmelerden hangileri \"laik devlet düzenini\" gerçekleştirmeye yöneliktir?",
        options: {
            A: "A) IV ve V",
            B: "B) II ve III",
            C: "C) II ve IV",
            D: "D) I ve III",
            E: "E) I, III ve V"
        }, answer: "C"
    },
    {
        q: "7- <br>I- TBMM'nin açılması<br>II- Türk Tarih Kurumu'nun kurulması<br><br>Bu gelişmeler hangi iki ilkenin gereği olarak ortaya çıkmıştır?",
        options: {
            A: "A) Cumhuriyetçilik-Milliyetçilik",
            B: "B) Milli egemenlik-Milliyetçilik",
            C: "C) Demokrasi-Halkçılık",
            D: "D) Cumhuriyetçilik-Halkçılık",
            E: "E) Bağımsızlık-Devletçilik"
        }, answer: "A"
    },
    {
        q: "8- \"Hayat bir ilerleme ve dinamizm kaynağıdır. İnsan ona kendini uydurmak mecburiyetindedir.\" Atatürk'ün bu sözüyle hangi ilke arasında bir paralellik vardır?",
        options: {
            A: "A) Milliyetçilik",
            B: "B) İnkılâpçılık",
            C: "C) Devletçilik",
            D: "D) Laiklik",
            E: "E) Halkçılık"
        }, answer: "B"
    },
    {
        q: "9- Atatürk döneminde tek partili yönetimden çok partili yönetime geçme girişimleri olmuştur. Bu girişimler aşağıdakilerden hangisini gerçekleştirmeyi amaçlamıştır?",
        options: {
            A: "A) Meclisteki siyasi anlaşmazlıkları azaltmak",
            B: "B) Devlet hizmetlerinin yürütülmesini kolaylaştırmak",
            C: "C) Cumhuriyet yönetimine karşı olanları belirlemek",
            D: "D) Dış devletlerin yönetimine karşı olanları belirlemek",
            E: "E) Halkın istek ve görüşlerinin Meclise daha çok yansımasını sağlamak"
        }, answer: "E"
    },
    {
        q: "10- Cumhuriyet döneminde çıkartılan ve evlenme, boşanma, miras gibi aile hukukunu ilgilendiren konuları düzenleyen yasa hangisidir?",
        options: {
            A: "A) Medeni Kanun",
            B: "B) Mecelle",
            C: "C) Teşkilat-ı Esasiye",
            D: "D) Kanun-i Esasi",
            E: "E) Umur-ı Belediye"
        }, answer: "A"
    },
    {
        q: "11- Erzurum Kongresi'nde, \"Milli Meclis'in derhal toplanmasına ve hükümet işlerinin meclisin denetimi altında yürütülmesine çalışılacaktır\" kararı alınmıştır. Bu karar aşağıdakilerden hangisini gösterir?",
        options: {
            a: "a) Anayasa'da değişiklik yapılması gerektiğini",
            b: "b) Milli egemenliğe önem verildiğini",
            c: "c) Hükümet üyelerinin Meclis içinden seçildiğini",
            d: "d) Milletvekili seçimlerinin yenilenmesi gerektiğini",
            e: "e) İstanbul Hükümeti'nin Anlaşma devletlerine tepki gösterdiğini"
        }, answer: "b"
    },
    {
        q: "12- Aşağıdakilerden hangisi Milli Mücadele döneminde kurulan milli cemiyetlerden biri değildir?",
        options: {
            a: "a) Vilayet-i Şarkiye Müdafaa-i Hukuk Cemiyeti",
            b: "b) Trakya-Paşaeli Müdafaa-i Hukuk Cemiyeti",
            c: "c) İngiliz Muhipleri Cemiyeti",
            d: "d) Trabzon Muhafaza-i Hukuk-i Milliye Cemiyeti",
            e: "e) İzmir Müdafaa-i Hukuk-u Osmaniye Cemiyeti"
        }, answer: "c"
    },
    {
        q: "13- Mondros Ateşkes Antlaşması'nın hangi maddesi, Doğu Anadolu'da Ermeni Devleti'nin kurulması için bir hazırlığın olduğunu kanıtlar?",
        options: {
            a: "a) Orduların terhis edilmesi",
            b: "b) Tüm ulaşım ve haberleşme araçlarının İtilaf Devletleri'nin denetimine bırakılması",
            c: "c) Vilayet-i Sitte'de (Altı vilayet) bir karışıklık çıkarsa bu bölgenin işgal edilmesi",
            d: "d) Toros tünellerinin İtilaf Devletleri tarafından denetlenmesi",
            e: "e) İtilaf Devletleri'nin güvenliği tehdit edici stratejik noktaları işgal edebilmesi"
        }, answer: "c"
    },
    {
        q: "14- Mustafa Kemal Paşa, anayurdun parçalanması tehlikesi karşısında ülke çapında bir kongre yaparak Müdafaa-i Hukuk ve Redd-i İlhak cemiyetlerini birleştirmiştir. Bu yolla ulaşılmak istenen amaç aşağıdakilerden hangisidir?",
        options: {
            a: "a) Cumhuriyeti ilan etmek",
            b: "b) Yeni bir anayasa hazırlamak",
            c: "c) Halifeliği kaldırmak",
            d: "d) Kurtuluş Savaşını tek elden yönetmek",
            e: "e) Saltanatı kaldırmak"
        }, answer: "d"
    },
    {
        q: "15- Sivas Kongresi'nde manda sorununda tartışmalara yol açmıştır. Manda yönetiminin reddedilmesinin nedeni aşağıdakilerden hangisidir?",
        options: {
            a: "a) İstanbul Hükümeti'nin manda isteğine tepkisiz kalması",
            b: "b) İstanbul Hükümeti'nin kongreye açıkça cephe alması",
            c: "c) Manda yönetiminin iyi bilinmemesi",
            d: "d) İngiliz ve Amerikan mandasını isteyenler arasında görüş birliği sağlanması",
            e: "e) Manda yönetiminin bağımsızlığa ters düşmesi"
        }, answer: "e"
    },
    {
        q: "16- İlk Kadın Mitingi nerede yapılmıştır?",
        options: {
            a: "a) Zonguldak",
            b: "b) İstanbul",
            c: "c) Kastamonu",
            d: "d) Bilecik",
            e: "e) İzmir"
        }, answer: "c"
    },
    {
        q: "17- Aşağıdakilerden hangisinde İzmir'in işgalini protesto etmek için mitinglerde konuşanlar doğru olarak verilmiştir?",
        options: {
            a: "a) Halide Edib-Hamdullah Suphi",
            b: "b) Ahmed Adnan Saygun-Cemal Reşit Rey",
            c: "c) Ahmet Hamdi Tanpınar-Peyami Safa",
            d: "d) Halide Edib-Ahmet Hamdi Tanpınar",
            e: "e) Ahmet Hamdi Tanpınar-Cemal Reşit Rey"
        }, answer: "a"
    },
    {
        q: "18- Paris Barış Konferansı daha sonuçlanmadan hangi bölgenin Yunanlarca işgaline izin verilmiştir?",
        options: {
            a: "a) Antalya",
            b: "b) Adana",
            c: "c) İzmir",
            d: "d) İstanbul",
            e: "e) Edirne"
        }, answer: "c"
    },
    {
        q: "19- Birinci Dünya Savaşı'nın sonunu getiren antlaşmaları oluşturmak için toplanan konferans aşağıdakilerden hangisidir?",
        options: {
            a: "a) Londra Konferansı",
            b: "b) Paris Barış Konferansı",
            c: "c) Milletler Cemiyeti Konferansı",
            d: "d) İstanbul Konferansı",
            e: "e) Berlin Konferansı"
        }, answer: "b"
    },
    {
        q: "20- Türk milletinin Mondros Mütarekesi sonrasında başlayan işgallere tepkisi aşağıdakilerden hangisidir?",
        options: {
            a: "a) Manda ve himaye sistemini savunmak",
            b: "b) İtilaf devletleri askerlerine boyun eğmek",
            c: "c) İşgal olmayan yerlere gitmek",
            d: "d) Müdafaa-i Hukuk Cemiyetleri kurmak",
            e: "e) İtilaf devletleri ile birlikte hareket etmek"
        }, answer: "d"
    }
];

let currentQueue = [];
let wrongQueue = [];
let currentIndex = 0;
let isReviewMode = false;
let answered = false;

function startQuiz() {
    document.getElementById('result-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';
    
    currentQueue = Array.from(Array(quizData.length).keys());
    wrongQueue = [];
    currentIndex = 0;
    isReviewMode = false;
    
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    document.getElementById('next-btn').style.display = 'none';
    
    if (currentIndex >= currentQueue.length) {
        if (wrongQueue.length > 0) {
            currentQueue = [...wrongQueue];
            wrongQueue = [];
            currentIndex = 0;
            isReviewMode = true;
            alert("Bu tur bitti! Şimdi yanlış cevapladığınız soruları tekrar çözeceksiniz.");
        } else {
            document.getElementById('quiz-screen').style.display = 'none';
            document.getElementById('result-screen').style.display = 'block';
            return;
        }
    }

    const qId = currentQueue[currentIndex];
    const qData = quizData[qId];

    const statusText = isReviewMode ? 
        `Yanlışları Çözme Modu - Kalan Soru: ${currentQueue.length}` : 
        `Soru ${currentIndex + 1} / ${currentQueue.length}`;
    document.getElementById('status-text').innerText = statusText;

    document.getElementById('question-text').innerHTML = qData.q;
    const optionsList = document.getElementById('options-list');
    optionsList.innerHTML = '';

    for (const [key, value] of Object.entries(qData.options)) {
        const li = document.createElement('li');
        li.className = 'option';
        li.innerHTML = value;
        li.onclick = () => selectOption(li, key, qData.answer, qId);
        optionsList.appendChild(li);
    }
}

function selectOption(element, selectedKey, correctKey, questionId) {
    if (answered) return;
    answered = true;

    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.add('disabled'));

    if (selectedKey === correctKey) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
        options.forEach(opt => {
            const optKey = opt.innerHTML.split(')')[0].trim();
            if (optKey === correctKey || optKey.toLowerCase() === correctKey.toLowerCase()) {
                 opt.classList.add('correct');
            }
        });
        wrongQueue.push(questionId);
    }

    document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQuestion() {
    currentIndex++;
    loadQuestion();
}

// Uygulamayı başlat
startQuiz();