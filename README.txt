SILOVÝ DENÍK – instalovatelná aplikace (PWA)

SOUBORY (každý má jednu úlohu, aktualizují se nezávisle)
  index.html, app.js, tw.css, style.css, fonts*, ikony   aplikace (vzhled a chování)
  sync.js                                                 načítání dat jídelníčku (soubor + Google tabulka)
  config.js                                               nastavení (adresa Google skriptu)
  sw.js                                                   offline režim

NASAZENÍ NA GITHUB PAGES
  Nahraj obsah složky do kořene repozitáře (přepiš soubory) a potvrď Commit. Telefon si novou verzi stáhne při dalším otevření.

CO SE PŘI AKTUALIZACI NEMĚNÍ
  Tréninky, šablony, vlastní cviky, rozpracovaný trénink, vlastní jídla a potraviny a nastavení jsou uložené v zařízení
  a aktualizace aplikace (app.js, sync.js, index.html …) je nikdy nepřepíše.
  Před první změnou po aktualizaci aplikace se uloží záloha dat; v ⚙ Nastavení ji jde jedním tlačítkem obnovit.
  Data jídelníčku se mění jen tehdy, když spustíš ↻ Aktualizovat (příp. automaticky,
  je-li nastavená adresa tabulky). Přepíšou se jen jídla, potraviny a cíle z tabulky/souboru, vlastní jídla zůstanou.

JÍDELNÍČEK
  Data jídelníčku nejsou v repozitáři (je veřejný). Aplikace je načte z Google tabulky přes skript:
  adresu skriptu (končí /exec) si každý zadá v ⚙ Nastavení a pak použije ↻ Aktualizovat v Jídelníčku.
  Adresu nedávej do config.js ani do žádného souboru v repozitáři – sdílej ji jen s lidmi, kterým patří.

NASTAVENÍ GOOGLE SKRIPTU (soubor Code.gs mimo repozitář)
  1) Tabulka → Rozšíření → Apps Script → vlož obsah Code.gs. Zkouška: funkce testBuild_ → má vypsat 40 jídel.
  2) Nasadit → Nové nasazení → Webová aplikace → Spustit jako: Já, Přístup: Kdokoli. Zkopíruj adresu končící /exec.
