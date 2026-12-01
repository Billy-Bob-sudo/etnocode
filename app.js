(function(){
  "use strict";

  /* ============ ДАННЫЕ: 2 НАРОДА ============ */
  var PEOPLE = [
    {
      id:"udmurty", name:"Удмурты", short:"Народ, который дал имя республике.", emblem:"🌾",
      greetings:"Удмурты говорят по-удмуртски. Дом у них называется «корка», а печь — «гур».",
      sections:[
        {ico:"🏠", t:"Дом и убранство", items:[
          "Традиционный дом удмуртов называется «корка». Внутри всё поделено на четыре части.",
          "Печь называют «гур». В ней готовят еду, пекут хлеб и пироги, а ещё лечили простуду и делали особый ритуал для гостей.",
          "Спальное место называлось «валес», а в красном углу стоял стол «жоко» и божница.",
          "В женской части дома висела люлька — «зыбка» для малыша.",
          "Вдоль стен стояли скамейки «усус», на которых сидели и спали.",
          "Потолочная балка — «мумькорос» (матица) — считалась границей пространства. За неё нельзя было ходить без приглашения.",
          "Дом удмурты воспринимали как живое существо: к нему относились бережно, как к члену семьи."
        ]},
        {ico:"🧶", t:"Одежда", items:[
          "Одежда была повседневной, праздничной и обрядовой. На севере носили трёхцветный костюм, на юге — узорчатую «пестрядь».",
          "Женский костюм: платье «дэрэм» с оборками, фартук «айшет» и нагрудное украшение «чыртывесь».",
          "Головные уборы невесты — айшон и покрывало «сюлык». Сюлык менял цвет после рождения ребёнка и до 45 лет.",
          "Девушки носили ботинки «ката», серьги-«пельгуы» и браслеты-«суйпоскес». Украшения были и оберегами.",
          "Мужчины носили рубахи в мелкую клетку, тёмные штаны, лапти, валенки или кожаную обувь, а старейшины — широкий пояс «зар».",
          "Красные и белые цвета в удмуртской одежде любили и считали, что узор на ткани — это «одежда земли»."
        ]},
        {ico:"🥧", t:"Блюда", items:[
          "Хлеб для удмуртов — священная еда. Невестку встречали хлебом с маслом, а мать жениха подавала гостям каравай.",
          "Табани — лепёшки из кислого теста на опаре. Пекут в печи на сковороде «таба» и смазывают топлёным маслом.",
          "Зырет — соус-загуститель из молока, муки и сырого яйца. Горячие табани обмакивали в зырет.",
          "Кокрок — пирожки из пельменного теста с начинками: калина с маком, пшеничная или гороховая каша. Их пекли в печи или духовке.",
          "Перепеч — блюдо для быта и встречи гостей. Тесто раскатывают, защипывают кружком и кладут начинку: рубленые грибы, капусту, лук и яйца.",
          "Перепечи пекут и с редькой, и с сырыми яйцами. Есть и старинный способ стряпания из листьев «колыс» с пестиками.",
          "Пелнянь (пельмени) — «хлебное ухо». Считается, что это слово пришло из удмуртского: «пель» — ухо, «нянь» — хлеб."
        ]},
        {ico:"🎉", t:"Традиции и обряды", items:[
          "За жизнь удмурты проводили три «свадьбы»: новорождённой, молодожёнов и похороны.",
          "На свадьбе новорождённой гости касались печи, мазали лоб сажей, а на столе были каша, каравай, перепечи и пирожки.",
          "Проводы в армию — «Армие келян»: призывник обходил родню, пел и плясал, а хозяйки дарили полотенца, которые он носил на плечах как шарф.",
          "Девушки пришивали ленты на пиджак или картуз, а новобранец забивал ленту с монетой в матицу. Друзья выводили его из дома спиной к выходу.",
          "Праздник Гербер — «после плуга» («геры» — плуг, «бере» — после). Собирали крупы по домам, старейшины молились о дожде и урожае.",
          "На Гербере ели общую кашу с жертвенным мясом, устраивали скачки верхом, борьбу, купание в реке и игры «удмуртский хоровод» и «ворота».",
          "Игры детей: удмуртский хоровод под песню «Вало но шур дурын», игра с платком, «Номер тырон» («считалки») и «Курица и коршун»."
        ]}
      ]
    },
    {
      id:"russkie", name:"Русские", short:"Один из самых многочисленных народов Удмуртии.", emblem:"🪆",
      greetings:"Русские говорят по-русски. Их традиционный дом — изба.",
      sections:[
        {ico:"🏠", t:"Дом и убранство", items:[
          "Изба — бревенчатый дом. Части дома называли как живые: чело, причелина, наличники, очелье.",
          "Порог в избе — граница миров: через него не здоровались и не передавали ничего, чтобы не навредить.",
          "Красный угол — самое почитаемое место для икон. Там ставили рушники и рассаживали самых уважаемых гостей.",
          "В красном углу стоял первый сноп урожая — для благополучия семьи.",
          "Печной угол — центр семьи. Печь считали живой и относились к ней уважительно.",
          "Стол — символ изобилия и центр притяжения семьи. По столу нельзя стучать кулаком, садиться на него или пускать животных.",
          "Во главе стола сидел самый старший член семьи. Говорили: «Хлеб на стол, так и стол — престол».",
          "При строительстве дома под святым углом клали монету для богатства, овечью шерсть для тепла и ладан для святости.",
          "Обряд новоселья — «влазины»: накануне в дом запускали петуха или кошку, чтобы проверить, безопасно ли жильё."
        ]},
        {ico:"🧶", t:"Одежда", items:[
          "Рубаха была оберегом: глухой ворот, длинные рукава ниже колена. Чем старше рубаха, тем больше в ней силы.",
          "Детям до 12 лет шили рубахи из одежды родителей. Одежда часто передавалась по наследству.",
          "Рубахи делились на повседневные и праздничные — праздничные украшали вышивкой. Женщины носили длинные рубахи под сарафан или юбку.",
          "Кушак (пояс) — обязательная часть одежды. Потерять пояс считалось позором, ходить без него — быть «распоясанным».",
          "В пояс вшивали молитвы, он был оберегом-защитником. Выражение «без креста, без пояса» — о человеке, потерявшем опору.",
          "Лапти — самая древняя обувь. Их плели из лыка молодой липы (деревце не толще 10 см), заготовленного осенью.",
          "Лапти крепили с помощью портянок (онучей) и верёвок — обор. Плели их без разницы, правая нога или левая.",
          "Поговорка о лаптях: «В дорогу идти — пять пар сплести». Летом лапти носили 4 дня, зимой — до 10.",
          "Для прочности лапти укрепляли «подковой». Одежда рассказывала о человеке — «по одёжке встречают»."
        ]},
        {ico:"🥧", t:"Блюда", items:[
          "Хлеб почитали больше всего — жизнь крестьян зависела от урожая.",
          "Каравай — обрядовое хлебобулочное изделие восточных славян. Его ломали руками, а не резали ножом.",
          "Каравай никогда не клали на голый стол — только на расшитый рушник с обережными символами.",
          "Каравай символизировал солнце — поэтому форма у него круглая.",
          "Каравай использовали в обрядах: выбирали жениха или невесту, благословляли молодожёнов, определяли, кто станет главным в семье — кто отломит больший кусок.",
          "Каша — одно из самых древних блюд, национальный символ наряду со щами.",
          "Пословицы о каше: «Кашу маслом не испортишь», «Сам заварил кашу, сам её и расхлёбывай».",
          "В старорусском языке слово «каша» значило то же, что и «пир». Недруга угощали кашей перед переговорами, а при рождении ребёнка звали родню на кашу.",
          "Каши были жидкие, рассыпчатые и «размазни», а заправляли их салом, мясом, рыбой, грибами, яйцами, горохом и зеленью.",
          "Популярно было блюдо «сочни с пшенной кашей» в Кировской области и Вятской губернии. Хлебом с солью встречали самых дорогих гостей."
        ]},
        {ico:"🎉", t:"Традиции и обряды", items:[
          "В красном углу ставили первый сноп урожая для благополучия семьи.",
          "Перед дальней дорогой гостя обязательно встречали за порогом, чтобы он был в безопасности.",
          "Нельзя было переговариваться через порог и смотреть по углам — так защищали путника.",
          "Простуженных младенцев лечили обрядом «перепекание»: клали в остывающую печь.",
          "После венчания молодая жена знакомилась с печью — обходила её трижды.",
          "Мужской угол («кут») был местом для ремесленных работ мужчин.",
          "Игра «Калечина-малечина»: на палец ставят палочку и стараются удержать её как можно дольше. В неё играл даже Юрий Гагарин в довоенную пору.",
          "В игре «Калечина-малечина» другие игроки вели счёт «часам» до вечера, а при падении палочки роль переходила по жребию.",
          "Усложнения игры: удержать палочку на локте, колене или мыске ноги.",
          "Крестьяне определяли время по тени от грабель на ладони во время сенокоса — так рождались народные забавы."
        ]}
      ]
    }
  ];

  /* Упрощённые слова для игры-находилки: 2 народа */
  var MATCH = [
    {item:"корка", target:"Удмурты", hint:"Так называется удмуртский дом."},
    {item:"табани", target:"Удмурты", hint:"Лепёшки из кислого теста, пекут в печи."},
    {item:"сюлык", target:"Удмурты", hint:"Покрывало невесты, меняет цвет."},
    {item:"перепеч", target:"Удмурты", hint:"Блюдо для гостей из защипнутого теста."},
    {item:"крезь", target:"Удмурты", hint:"Старинные гусли удмуртов."},
    {item:"изба", target:"Русские", hint:"Традиционный бревенчатый дом русских."},
    {item:"кушак", target:"Русские", hint:"Пояс, который было позорно потерять."},
    {item:"лапти", target:"Русские", hint:"Самая древняя обувь на Руси, из лыка липы."},
    {item:"каравай", target:"Русские", hint:"Круглый обрядовый хлеб, символ солнца."},
    {item:"Калечина-малечина", target:"Русские", hint:"Игра с палочкой на пальце."}
  ];

  var QUIZ = [
    {q:"Как называется традиционный удмуртский дом?", opts:["Изба","Корка","Матица"], a:1, hint:"Помнишь, у удмуртов своё слово для дома.", reward:"Корка"},
    {q:"Что такое «табани»?", opts:["Лепёшки из кислого теста","Валенки","Песня"], a:0, hint:"Их пекут в печи на сковороде «таба».", reward:"Табани"},
    {q:"Как называется удмуртское блюдо для встречи гостей?", opts:["Каравай","Перепеч","Щи"], a:1, hint:"Раскатанное тесто защипывают кружком.", reward:"Перепеч"},
    {q:"Что означает название праздника «Гербер»?", opts:["После плуга","Весна пришла","Первый хлеб"], a:0, hint:"«Геры» — плуг, «бере» — после.", reward:"Гербер"},
    {q:"Какой удмуртский обряд называют «третьей свадьбой»?", opts:["Проводы в армию","Похороны","Новоселье"], a:1, hint:"За жизнь проводят три «свадьбы».", reward:"Три свадьбы"},
    {q:"Что клали под угол русской избы для богатства?", opts:["Монету","Соль","Яблоко"], a:0, hint:"Металл — символ денег.", reward:"Монета"},
    {q:"Из чего плели лапти?", opts:["Из соломы","Из лыка липы","Из берёсты"], a:1, hint:"Молодые деревья липы заготавливали осенью.", reward:"Лыко"},
    {q:"Почему каравай пекут круглым?", opts:["Так удобно","Символ солнца","Символ луны"], a:1, hint:"Круг напоминает небесное светило.", reward:"Солнце"},
    {q:"Как назывался пояс у русских, обязательный в одежде?", opts:["Кушак","Куш","Ленты"], a:0, hint:"Его потеря считалась позором.", reward:"Кушак"},
    {q:"В какую игру, по преданию, играл Юрий Гагарин?", opts:["Лапта","Калечина-малечина","Салочки"], a:1, hint:"В ней нужно удержать палочку на пальце.", reward:"Калечина-малечина"}
  ];

  /* ============ СОСТОЯНИЕ ============ */
  var BADGES = [
    {id:"visit", ico:"🏛️", name:"Гость зала"},
    {id:"reg", ico:"📝", name:"Зарегистрирован"},
    {id:"readUdm",ico:"🌾", name:"Прочитал: удмурты"},
    {id:"readRus",ico:"🪆", name:"Прочитал: русские"},
    {id:"match", ico:"🎯", name:"Игрок-находилка"},
    {id:"quiz", ico:"🎓", name:"Проверено тестом"},
    {id:"done", ico:"🌟", name:"Мир исследован"}
  ];

  var state = loadState();
  var currentEnc = 0;
  var quizIndex = 0;
  var quizScore = 0;
  var inited = false;
  var welcomeShown = false;
  var navShown = false;

  function loadState(){
    try{
      var raw = localStorage.getItem("udm_elik_state_v2");
      if(raw) return JSON.parse(raw);
    }catch(e){}
    return freshState();
  }
  function freshState(){
    return { name:"", avatar:0, read:[], matchWins:0, quizDone:0, quizTotal:0, badgeUnlock:{visit:false,reg:false,readUdm:false,readRus:false,match:false,quiz:false,done:false}, startDate:new Date().toISOString() };
  }
  function save(){
    try{ localStorage.setItem("udm_elik_state_v2", JSON.stringify(state)); }catch(e){}
    renderProgress(); renderBadges(); renderPath(); renderBanner();
  }
  function unlock(b, quiet){
    if(!state.badgeUnlock[b]){
      state.badgeUnlock[b]=true;
      if(!quiet) elikSay("Ты получил значок: «"+badgeName(b)+"»! "+badgeComment(b), "happy");
    }
  }
  function badgeName(id){ for(var i=0;i<BADGES.length;i++) if(BADGES[i].id===id) return BADGES[i].name; return ""; }
  function badgeComment(id){
    return {visit:"Ты зашёл в зал!", reg:"Теперь твой путь сохранится", readUdm:"Дом, одежда, блюда удмуртов — прочитано!", readRus:"Быт русских — прочитано!", match:"Находилка пройдена", quiz:"Ты ответил в тесте", done:"Ты исследовал весь путь. Так держать!"}[id]||"";
  }
  function callName(){
    return state.name ? state.name : "друг";
  }

  /* ============ ЭЛИК: АВАТАР (SVG) ============ */
  /* Эмоции: wave (машет), happy (радуется), sad (грустит), idle (обычный) */
  function elikSVG(emotion){
    var eyes, brows, mouth;
    if(emotion==="wave"){
      eyes='<circle cx="40" cy="42" r="4" fill="#2b2b33"/><circle cx="60" cy="42" r="4" fill="#2b2b33"/>';
      brows='';
      mouth='<path d="M44 56 Q50 60 56 56" stroke="#c96f4a" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }else if(emotion==="happy"){
      eyes='<circle cx="40" cy="42" r="4" fill="#2b2b33"/><circle cx="60" cy="42" r="4" fill="#2b2b33"/>';
      brows='<path d="M35 35 Q40 31 45 35" stroke="#2b2b33" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M55 35 Q60 31 65 35" stroke="#2b2b33" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
      mouth='<path d="M42 54 Q50 64 58 54 Z" fill="#c96f4a"/>';
    }else if(emotion==="sad"){
      eyes='<circle cx="40" cy="43" r="4" fill="#2b2b33"/><circle cx="60" cy="43" r="4" fill="#2b2b33"/>';
      brows='<path d="M35 37 Q40 33 45 37" stroke="#2b2b33" stroke-width="2.5" fill="none" stroke-linecap="round" transform="rotate(20 40 35)"/><path d="M55 37 Q60 33 65 37" stroke="#2b2b33" stroke-width="2.5" fill="none" stroke-linecap="round" transform="rotate(-20 60 35)"/>';
      mouth='<path d="M43 60 Q50 53 57 60" stroke="#c96f4a" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }else{
      eyes='<circle cx="40" cy="42" r="4" fill="#2b2b33"/><circle cx="60" cy="42" r="4" fill="#2b2b33"/>';
      brows='';
      mouth='<path d="M44 56 Q50 60 56 56" stroke="#c96f4a" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    var arm = emotion==="wave" ? '<g><path d="M70 70 C80 62 84 46 82 28" stroke="#c96f4a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="80" cy="26" r="6" fill="#e8c39b"/></g>'
                                : '<g><path d="M30 72 C22 72 16 80 18 88" stroke="#c96f4a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M72 72 C80 72 86 80 84 88" stroke="#c96f4a" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
    return '<svg viewBox="0 0 100 104" xmlns="http://www.w3.org/2000/svg" focusable="false">'+
      '<circle cx="50" cy="50" r="34" fill="#f0c89b"/>'+
      '<path d="M22 40 C18 30 26 24 34 28 C36 20 44 16 50 20 C54 14 62 18 62 26 C70 24 76 30 72 40" fill="#6b4a2b"/>'+
      '<circle cx="50" cy="54" r="20" fill="#e8c39b"/>'+
      eyes+ brows+
      '<path d="M16 40 C10 42 8 48 12 52 M17 44 C13 46 12 50 15 53" stroke="#6b4a2b" stroke-width="2" fill="none" stroke-linecap="round"/>'+
      '<path d="M81 34 C86 36 88 44 84 48" stroke="#c96f4a" stroke-width="5" fill="none" stroke-linecap="round"/>'+
      mouth+
      arm+
    '</svg>';
  }
  function setElikEmotion(emotion, sayText){
    var ava=document.getElementById("elikAva");
    ava.innerHTML = elikSVG(emotion);
    if(sayText) document.getElementById("elikSay").textContent = sayText;
    ava.className = "elik-ava";
    void ava.offsetWidth;
    if(emotion==="wave") ava.classList.add("elik-wave");
    if(emotion==="happy") ava.classList.add("elik-happy");
    if(emotion==="sad") ava.classList.add("elik-sad");
  }

  /* ============ ЭЛИК: РЕЧЬ ============ */
  function elikSay(text, emotion){
    emotion = emotion || "idle";
    setElikEmotion(emotion, text);
  }
  function elikIdle(){
    if(!state.name){
      setElikEmotion("wave", "Привет! Я Элик. Зарегистрируйся — так твой путь сохранится, и я буду радовать тебя за успехи!");
    }else{
      setElikEmotion("wave", "Привет, "+state.name+"! Пойдём, покажу тебе быт и культуру Удмуртии.");
    }
  }

  /* ============ НАВИГАЦИЯ ============ */
  var navBtns = document.querySelectorAll(".nav-btn");
  function go(screen){
    // Без регистрации доступен только зал (и приветствие Элика).
    if(screen!=="hall" && !registered()){
      openModal();
      setElikEmotion("idle", "Сначала зарегистрируйся — и все разделы откроются!");
      return;
    }
    document.querySelectorAll(".screen").forEach(function(s){ s.classList.remove("active"); });
    var target = document.getElementById("screen-"+screen);
    if(target) target.classList.add("active");
    navBtns.forEach(function(b){
      b.setAttribute("aria-current", b.getAttribute("data-screen")===screen ? "page" : "false");
    });
    if(screen==="hall" && !welcomeShown){ welcomeShown=true; setTimeout(elikIdle, 150); }
    if(screen==="path"){ renderPath(); setElikEmotion("idle", callName()+", вот твой путь!"); }
    if(screen==="quiz"){ }
    window.scrollTo({top:0,behavior:"smooth"});
  }
  navBtns.forEach(function(b){ b.addEventListener("click", function(){ go(b.getAttribute("data-screen")); }); });
  document.querySelectorAll("[data-goto]").forEach(function(b){
    b.addEventListener("click", function(){ go(b.getAttribute("data-goto")); });
  });

  /* ============ РЕГИСТРАЦИЯ (модальное окно) ============ */
  function registered(){ return !!state.name; }
  function renderBanner(){
    var nameEl=document.getElementById("regName"), text=document.getElementById("regText"), btn=document.getElementById("regBtn");
    if(registered()){
      nameEl.textContent = state.name;
      text.textContent = "ты зарегистрирован. Элик рад!";
      btn.textContent="Сменить имя";
    }else{
      nameEl.textContent="Гость";
      text.textContent="Элик просит зарегистрироваться, чтобы твой путь сохранился.";
      btn.textContent="Зарегистрироваться";
    }
  }
  var regModal=document.getElementById("regModal"), regForm=document.getElementById("regForm"),
      regInput=document.getElementById("regNameInput"), regError=document.getElementById("regError");
  function openModal(isChange){
    regModal.classList.remove("hidden");
    regError.textContent="";
    regInput.value = isChange ? (state.name||"") : "";
    regInput.focus();
  }
  function closeModal(){
    regModal.classList.add("hidden");
  }
  regModal.addEventListener("click", function(e){ if(e.target===regModal) closeModal(); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeModal(); });
  regForm.addEventListener("submit", function(e){
    e.preventDefault();
    var v=regInput.value.trim();
    if(!v){
      regError.textContent="Введи имя, чтобы продолжить.";
      regInput.focus();
      return;
    }
    state.name=v;
    closeModal();
    unlock("reg");
    save();
    elikSay("Добро пожаловать, "+v+"! Твой путь сохранится. Пойдём исследовать Удмуртию?", "happy");
  });
  function doRegister(){
    openModal(registered());
  }
  document.getElementById("regBtn").addEventListener("click", doRegister);
  document.getElementById("editProfile").addEventListener("click", doRegister);

  /* ============ ПРОГРЕСС ============ */
  function actionsDone(){
    var a = 0, total = 5;
    if(state.read.indexOf("udmurty")>-1) a++;
    if(state.read.indexOf("russkie")>-1) a++;
    if(state.matchWins>0) a++;
    if(state.quizDone>0) a++;
    if(state.quizTotal>0 && state.quizDone>=state.quizTotal) a++;
    return {done:a, total:total};
  }
  function percent(){
    var d=actionsDone();
    return Math.round(d.done/d.total*100);
  }
  function renderProgress(){
    var p=percent(), fill=document.getElementById("progFill"), num=document.getElementById("progNum"), track=document.getElementById("progTrack");
    fill.style.width=p+"%";
    num.textContent=p+"%";
    track.setAttribute("aria-valuenow",p);
  }

  /* ============ ЗАЛ ============ */
  function renderHall(){
    var g=document.getElementById("peopleGrid");
    g.innerHTML="";
    PEOPLE.forEach(function(p,i){
      var el=document.createElement("button");
      el.className="card people-card";
      el.style.textAlign="left";
      el.innerHTML='<div class="emblem">'+p.emblem+'</div><h3>'+p.name+'</h3><p>'+p.short+'</p>';
      el.addEventListener("click",function(){ currentEnc=i; go("encyc"); renderEnc(); });
      g.appendChild(el);
    });
  }

  /* ============ ЭНЦИКЛОПЕДИЯ ============ */
  function renderDots(){
    var d=document.getElementById("encDots");
    d.innerHTML="";
    PEOPLE.forEach(function(p,i){
      var b=document.createElement("button");
      b.className="dot"+(i===currentEnc?" on":"");
      b.setAttribute("role","tab");
      b.setAttribute("aria-selected", i===currentEnc?"true":"false");
      b.setAttribute("aria-label", p.name);
      b.title=p.name;
      b.addEventListener("click",function(){ currentEnc=i; renderEnc(); });
      d.appendChild(b);
    });
  }
  function renderEnc(){
    var p=PEOPLE[currentEnc];
    document.getElementById("encPrev").disabled=currentEnc===0;
    document.getElementById("encNext").disabled=currentEnc===PEOPLE.length-1;
    var body=document.getElementById("encBody");
    var sec="";
    p.sections.forEach(function(s){
      var items = s.items.map(function(it){ return '<li><div class="ico">'+s.ico+'</div><div><span>'+it+'</span></div></li>'; }).join("");
      sec += '<h3 style="margin-top:18px">'+s.t+'</h3><ul class="fact-list">'+items+'</ul>';
    });
    body.innerHTML=
      '<h2 style="display:flex;align-items:center;gap:10px"><span>'+p.emblem+'</span>'+p.name+'</h2>'+
      '<p class="lead">'+p.short+'</p>'+
      '<div class="mother-tongue">'+p.greetings+'</div>'+
      sec;
    renderDots();
    revealRead(p);
  }
  function revealRead(p){
    if(inited && state.read.indexOf(p.id)===-1){
      state.read.push(p.id);
      save();
      if(p.id==="udmurty") unlock("readUdm");
      if(p.id==="russkie") unlock("readRus");
      if(state.read.length>=2){ unlock("done", true); elikSay("Ты прочитал оба народа! Загляни в тест — интересно, что запомнил.", "happy"); }
      else elikSay("Отличная страница, правда? Загляни в другие разделы «"+p.name+"».", "happy");
    }
  }
  document.getElementById("encPrev").addEventListener("click",function(){ if(currentEnc>0){currentEnc--;renderEnc();} });
  document.getElementById("encNext").addEventListener("click",function(){ if(currentEnc<PEOPLE.length-1){currentEnc++;renderEnc();} });

  /* ============ ИГРА ============ */
  var NATIONS = PEOPLE.map(function(p){ return p.name; });
  function renderMatch(){
    var stage=document.getElementById("matchStage");
    stage.innerHTML="";
    document.getElementById("matchMsg").textContent="Для каждого предмета выбери, к какому народу он относится. Можно менять ответы, пока не проверишь.";
    document.getElementById("matchAgain").disabled=true;
    var items=MATCH.slice();
    shuffle(items);
    var f=document.createDocumentFragment();
    items.forEach(function(m){
      var row=document.createElement("div");
      row.className="match-row";
      var it=document.createElement("div");
      it.className="match-item"; it.textContent=m.item;
      var ar=document.createElement("div"); ar.className="match-arrow"; ar.textContent="→";
      var wrap=document.createElement("div");
      var sel=document.createElement("select");
      sel.className="match-target";
      sel.setAttribute("aria-label","Выбери народ для «"+m.item+"»");
      sel.dataset.target=m.target;
      var ph=document.createElement("option"); ph.value=""; ph.textContent="Выбрать народ…"; sel.appendChild(ph);
      NATIONS.forEach(function(n){
        var o=document.createElement("option"); o.value=n; o.textContent=n; sel.appendChild(o);
      });
      sel.addEventListener("change", function(){
        it.style.outline="";
        if(sel.selectedIndex>0){
          sel.classList.add("filled");
          sel.classList.toggle("ok", sel.value===m.target);
          sel.classList.remove("wrong");
        } else {
          sel.classList.remove("filled","ok","wrong");
        }
        checkMatchDone(allSelDone());
      });
      wrap.appendChild(sel);
      var tip=document.createElement("button");
      tip.className="btn btn-soft tip-btn";
      tip.textContent="Подсказка";
      tip.setAttribute("aria-label","Подсказка для «"+m.item+"»");
      tip.addEventListener("click", function(){ setElikEmotion("idle", "Элик: «"+m.hint+"»"); });
      wrap.appendChild(tip);
      row.appendChild(it); row.appendChild(ar); row.appendChild(wrap);
      f.appendChild(row);
    });
    stage.appendChild(f);
  }
  function shuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; } }
  function allSelDone(){
    var sels=document.querySelectorAll("#matchStage .match-target");
    for(var i=0;i<sels.length;i++) if(sels[i].selectedIndex===0) return false;
    return true;
  }
  function checkMatchDone(done){
    if(!done){ document.getElementById("matchMsg").textContent="Ещё не все выбраны. Продолжай!"; return; }
    var sels=document.querySelectorAll("#matchStage .match-target");
    var right=0;
    for(var i=0;i<sels.length;i++) right += sels[i].value===sels[i].dataset.target ? 1 : 0;
    if(right===sels.length){
      state.matchWins=(state.matchWins||0)+1;
      unlock("match");
      save();
      document.getElementById("matchMsg").textContent="Отлично! Все пары верные.";
      document.getElementById("matchAgain").disabled=false;
      setElikEmotion("happy", "Ура! Все пары верные, "+callName()+"!");
    } else {
      for(var j=0;j<sels.length;j++){
        var ok=sels[j].value===sels[j].dataset.target;
        sels[j].classList.toggle("ok", ok);
        sels[j].classList.toggle("wrong", !ok);
      }
      document.getElementById("matchMsg").textContent="Пока верно "+right+" из "+sels.length+". Неверные подкрашены.";
      setElikEmotion("sad", "Не расстраивайся! Посмотри подсказки и попробуй ещё.");
    }
  }
  document.getElementById("matchAgain").addEventListener("click", renderMatch);

  /* ============ ТЕСТ ============ */
  function renderQuiz(){
    quizIndex=0; quizScore=0;
    document.getElementById("quizProg").textContent="Вопрос 1 из "+QUIZ.length;
    drawQuizQuestion();
  }
  function drawQuizQuestion(){
    var st=document.getElementById("quizStage"), q=QUIZ[quizIndex];
    document.getElementById("quizProg").textContent="Вопрос "+(quizIndex+1)+" из "+QUIZ.length;
    var html='<div class="quiz-q">'+q.q+'</div>';
    q.opts.forEach(function(o,i){
      html+='<button class="option" data-i="'+i+'">'+o+'</button>';
    });
    html+='<button class="btn btn-soft hint-btn" id="quizHintBtn">🔍 Подсказка Элика</button>';
    st.innerHTML=html;
    document.querySelectorAll("#quizStage .option").forEach(function(b){
      b.addEventListener("click",function(){ answerQuiz(b,q); });
    });
    document.getElementById("quizHintBtn").addEventListener("click", function(){
      setElikEmotion("idle", "Элик: «"+q.hint+"»");
    });
  }
  function answerQuiz(btn,q){
    var i=parseInt(btn.getAttribute("data-i"),10);
    var correct=i===q.a;
    state.quizTotal=(state.quizTotal||0)+1;
    if(correct){
      btn.classList.add("right");
      quizScore++;
      state.quizDone=(state.quizDone||0)+1;
      unlock("quiz");
      save();
      setElikEmotion("happy", "Правильно, "+callName()+"! Это «"+q.reward+"».");
      disableOptions();
      feedback(true);
      afterAnswer();
    } else {
      btn.classList.add("wrong");
      disableOptions();
      save();
      setElikEmotion("sad", "Рядом, но не совсем. Ошибки — это нормально, попробуй ещё. Я подскажу!");
      feedback(false);
      setTimeout(function(){
        document.querySelectorAll("#quizStage .option").forEach(function(b){ b.disabled=false; b.classList.remove("wrong"); });
        setElikEmotion("idle", "Давай попробуем ещё раз. Подсказка: «"+q.hint+"»");
      }, 900);
    }
  }
  function disableOptions(){
    document.querySelectorAll("#quizStage .option").forEach(function(b){ b.disabled=true; });
  }
  function feedback(good){
    var st=document.getElementById("quizStage");
    var fb=document.createElement("p");
    fb.className="quiz-feedback "+(good?"right":"wrong");
    fb.textContent=good?"Верно!":"Хм, попробуй ещё раз — я не сержусь.";
    st.appendChild(fb);
  }
  function afterAnswer(){
    var st=document.getElementById("quizStage");
    var b=document.createElement("button");
    b.className="btn btn-soft"; b.style.marginTop="8px";
    if(quizIndex<QUIZ.length-1){ b.textContent="Следующий вопрос →"; b.addEventListener("click",function(){ quizIndex++; drawQuizQuestion(); }); }
    else { b.textContent="Завершить тест"; b.addEventListener("click", finishQuiz); }
    st.appendChild(b);
  }
  function finishQuiz(){
    var total=state.quizTotal||0, done=state.quizDone||0;
    var pct=total>0?Math.round(done/total*100):0;
    save();
    var st=document.getElementById("quizStage");
    st.innerHTML='<div class="quiz-q">Тест завершён!</div><p style="font-weight:700;color:var(--good)">Ты ответил верно на '+done+' из '+total+'. Это '+pct+'%.</p><button class="btn btn-primary" id="quizRestart">Пройти ещё раз</button>';
    document.getElementById("quizRestart").addEventListener("click",renderQuiz);
    document.getElementById("quizProg").textContent="Готово!";
    if(total>0 && done>=total){ unlock("done"); setElikEmotion("happy","Ты прошёл весь тест без ошибок, "+callName()+"! Ты настоящий исследователь!"); }
    else setElikEmotion("happy","Тест пройден! "+pct+"% — хороший результат, можно повторить!");
  }

  /* ============ МОЙ ПУТЬ ============ */
  function renderBadges(){
    var g=document.getElementById("badgeGrid");
    g.innerHTML="";
    BADGES.forEach(function(b){
      var el=document.createElement("div");
      el.className="badge"+(state.badgeUnlock[b.id]?" on":"");
      el.innerHTML='<div class="b-ico">'+b.ico+'</div><div class="b-name">'+b.name+'</div>';
      el.setAttribute("aria-label", b.name + (state.badgeUnlock[b.id]?" — получен":" — ещё не получен"));
      g.appendChild(el);
    });
  }
  function renderPath(){
    document.getElementById("pName").textContent = state.name ? state.name : "Гость";
    document.getElementById("pAva").textContent = "🧑";
    var p=percent();
    var lines=[];
    if(state.read.length>0) lines.push("Прочитано народов: "+state.read.length+" из "+PEOPLE.length);
    if(state.matchWins>0) lines.push("Побед в находилке: "+state.matchWins);
    if(state.quizTotal>0) lines.push("Отвечено вопросов: "+state.quizDone+" из "+state.quizTotal);
    if(!state.name) lines.push("Элик просит зарегистрироваться, чтобы путь сохранился.");
    if(lines.length===0) lines.push("Пока пусто — загляни в зал!");
    if(p>=100) lines.push("Твой путь завершён!");
    document.getElementById("pathLog").innerHTML="<p style='margin:0'>"+lines.join("<br>")+"</p>";
    document.getElementById("pSummary").textContent = p>=100 ? "Полный исследователь!" : (p===0 ? "Начни с зала!" : "Прогресс: "+p+"%. Так держать!");
  }
  document.getElementById("showSourcesBtn").addEventListener("click", function(){
    var d=document.getElementById("sourcesInfo");
    if(d.style.display==="block"){ d.style.display="none"; }
    else {
      d.innerHTML="<strong>Как считаются проценты</strong><br>5 шагов: два народа из энциклопедии, игра, первый ответ теста и полное его прохождение. Повторы очков не добавляют. Данные хранятся только в твоём браузере.";
      d.style.display="block";
    }
  });
  document.getElementById("resetBtn").addEventListener("click", function(){
    if(confirm("Точно начать заново? Прогресс и имя сотрутся.")){
      try{ localStorage.removeItem("udm_elik_state_v2"); }catch(e){}
      state=freshState(); save(); renderMatch(); renderQuiz();
      if(navShown) elikSay("Как скажешь. Начнём заново!", "idle");
    }
  });

  /* ============ ИНИЦИАЛИЗАЦИЯ ============ */
  renderHall();
  renderEnc();
  renderMatch();
  renderQuiz();
  renderBadges();
  inited=true;
  renderProgress();
  renderPath();
  renderBanner();
  setElikEmotion("wave", "Привет! Я Элик, твой помощник. "+(state.name?state.name+", рад тебя видеть!":"Зарегистрируйся, и я покажу тебе путь!"));
  if(!state.badgeUnlock.visit){ setTimeout(function(){ unlock("visit", true); save(); }, 600); }

})();