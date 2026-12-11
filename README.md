# Lunathion

Skin e script del forum **Lunathion** (lunathionprovegdr.forumfree.it), un GDR play by forum a
**Crescent City**: Lunathion, anno **15026 dell'Era dei Vanir** (l'anno segue il calendario vero, piu'
tredicimila: nel 2027 sara' il 15027). Un'ambientazione originale nel mondo di Crescent City di
Sarah J. Maas, solo con personaggi originali. Sistema casalingo: **Forgiati nella Primaluce**, da
Blades in the Dark.

Il motore (barra in alto, pannelli, piu' personaggi per account con "Chi scrive?", Tocca a te,
calendario delle giocate, registro dei personaggi, profilo, la tagboard come chat) deriva da quello di
Shadowhunters Rebirth, Spyiconic, Incantatio, Excelsior e Oltre la Foschia; identita' grafica,
homepage, scheda, mappa, sistema e funzioni sono nuovi. Una sola barra in alto, nessun secondo menu.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `lun-boot.js` | Avvio: dati salvati, tema, ingresso riservato (la Porta del Cuore chiusa per chi non ha un account) | Riquadro "in cima", per primo |
| `lun.css` | Tutta la grafica del forum (Notte di primaluce e Sole di Valbara), homepage compresa | Riquadro "in cima" |
| `lun.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | - |
| `content/` | I testi dei sei libri del Codice di Lunathion | - |

## L'identita'

- **Notte di primaluce** (predefinita): inchiostro viola-notte, oro di primaluce e il quarzo iridescente
  delle Porte. **Sole di Valbara** (giorno): travertino, inchiostro e oro; la testata diventa il tramonto.
- Sotto la barra corre la **linea di primaluce**, con le gemme delle sette Porte: la corrente la percorre
  e si scalda dove passa il cursore. **Le Porte** (pulsante nella barra o Alt+P) aprono un arco di quarzo
  con tutte le destinazioni. Il **telefono** nella barra (o Alt+I) apre la chat della citta' e i messaggi privati.
- Le sezioni sono **fotogrammi delle telecamere** della citta': la gemma della loro Porta, il sigillo
  dentro un arco, la scritta CAM e il punto rosso che lampeggia.
- I ritratti stanno **dentro l'arco di una Porta**; la scheda e' il **documento d'identita' della
  Repubblica**, con il sigillo olografico e la banda leggibile dalle macchine.
- Caratteri: Italiana (il nome della citta'), Marcellus (titoli), Newsreader (testo), Manrope (etichette).
- Foto da Unsplash; la citta', la mappa, le Porte, i sigilli e i simboli sono disegnati in codice.

## La homepage

Lunathion di notte, disegnata in codice: le cinque torri del Comitium, cupole, campanili, cipressi e palme,
finestre accese, il lungofiume con i lampioni e la **Porta del Cuore** in quarzo. La linea di primaluce
attraversa le sette Porte; **"Tocca la Porta"** (o un clic sull'arco) la accende tutta. Stelle, la luna e
ogni tanto un angelo che passa. A destra il **telefono**: ora di Lunathion, alba e tramonto, luna, cielo
(Open-Meteo, senza chiavi) e l'**allerta del Comitium**. Poi il **notiziario**, le **cronache del 15026**
(cinque fasi), il Bollettino come notifiche, le ultime attivita' con la chat, chi e' in citta', lo staff,
gli ultimi arrivi, **le quattro Case** (quanti personaggi per Casa e per specie) e **la mappa della
Mezzaluna**: un medaglione art deco con l'Istros a mezzaluna, i sette quartieri, le sette Porte sulla linea
di energia, zoom con la rotella o con +, trascinamento, e la voce di ogni luogo con le giocate aperte.

Nel riquadro homepage: `data-lun-offset="13000"` (quanto si aggiunge all'anno vero), `data-lun-alert="3"`
(allerta da 1 a 5), `data-lun-phase="3"` (fase delle cronache da 1 a 5); le notizie sono le righe `<li>`
di `<ul class="lun-news-l">`. La mappa si rigenera con `tools/mapgen.py` (non pubblicato).

## Il sistema: Forgiati nella Primaluce

Regolamento casalingo basato su **Blades in the Dark** (Forged in the Dark).

- **Quattro attributi con i nomi delle Case, dodici azioni** da 0 a 4: *Terra e Sangue* (Combattere,
  Sfondare, Comandare), *Cielo e Aria* (Muoversi, Mirare, Scrutare), *Molte Acque* (Persuadere, Legare,
  Ingannare), *Fiamma e Ombra* (Studiare, Congegnare, Incanalare).
- **Sforzo** da 0 a 9, la **Natura** della propria specie da 0 a 4 (Tenacia, Sangue misto, Furia, Tempesta,
  Bestia, Bilancio, Marea, Radici, Scintilla, Fame, Abisso) e fino a quattro **Cicatrici**.
- **Vocazioni**: Legionario, Ausiliario, Investigatore, Antiquario, Guaritore, Contrabbandiere, Mistico,
  Ribelle (blocco `VILL` in `lun.js`). **Talenti**: sei per vocazione (`LUN_TALENTI`).
- **Dadi nei post**: `[tira 2d Persuadere rischiosa]`, `[resisti 3d Terra]`, `[fortuna 2d]`,
  `[ingaggio 2d]`, `[orologio 3/6 La pattuglia]`. Il risultato dipende dal numero del messaggio.

## Le schede

Una scheda e' il primo messaggio di una discussione in Schede approvate (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Soprannome, Ritratto, Volto, Specie, Drop, Vocazione, Famiglia,
Professione, Grado, Eta', Quartiere, Legame, Mentore, Sfogo, Citazione, le dodici azioni, Sforzo, Natura,
Cicatrici, Talenti, Doni, Equipaggiamento, Moodboard, Interpretato da. Parti del racconto (in grassetto):
Aspetto, Carattere, Storia, Segreti, Legami. Il modello e' nel Libro VI del Codice.

Ogni account puo' avere fino a **6 personaggi** (`pgLimit` in `WG_CONFIG`).

## Il Codice

Le discussioni della sezione Il Codice si scrivono in BBCode semplice e la skin le impagina: una riga
tutta in grassetto e' un capitolo, il corsivo prima del primo capitolo e' l'introduzione, `- ` e' un elenco,
`Nota:`, `Attenzione:`, `Importante:`, `Esempio:`, `Consiglio:`, `In breve:` sono riquadri,
`[tabella: dadi|azioni|vocazioni|talenti|nature|case|sigilli]` sono tabelle automatiche, `[code]` e' un
modello da copiare. L'ordine dei libri e' nel blocco `MANUAL` di `lun.js`.

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (tre volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Niente loghi, illustrazioni o mappe ufficiali della saga: citta', mappa, Porte e sigilli sono disegni originali.
- Nessun testo dei libri copiato: tutto e' scritto con parole nostre.
- Forgiati nella Primaluce: basato su Blades in the Dark (One Seven Design, John Harper), licenza Creative
  Commons Attribuzione 3.0 (http://creativecommons.org/licenses/by/3.0/). Testi scritti con parole nostre.
- Foto da Unsplash (licenza Unsplash).

Codice di Skylark. Tutti i diritti riservati.
