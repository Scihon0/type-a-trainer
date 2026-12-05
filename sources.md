# Sources and flags

Question bank: **364 general-knowledge questions** (data/gk.json, built 2026-12-05), plus English items (data/english.json, original practice material) and written-answer prompts (data/written.json).

## How the bank was made
- Six research agents (5 Dec 2026) searched the web and wrote one file each in `research/` following `research/SPEC.md`: every answer needs a source URL; current-affairs items need a date; anything unconfirmed or disputed was left out or asked only in a form all sources agree on.
- `tools/merge_bank.py` checks every item (source present, answer among the choices, dated current-affairs items) and drops duplicates where two agents asked the same fact.
- Claude then read through all items and removed or reworded a few (see 'Edits after review').
- **Limits:** Britannica and whc.unesco.org blocked automated reads, so some facts rest on search snippets cross-checked with Wikipedia, government or news pages. The web-search quota ran out near the end for several agents; items written after that use page fetches only. Wikipedia is used as a source for many items.
- **Re-check before 27 Dec:** office holders (dated in the app), the UN Secretary-General (successor not chosen as of 4 Dec 2026), the Cambodia–Thailand border situation, and economic forecasts.

## Edits after review
- cur-003 reworded: Cambodia *asked* the ICJ to rule on four temple areas (June 2025); the court has not opened a case.
- wh-030 (Traditional Khmer wedding, UNESCO 2026): confirmed on ich.unesco.org ('Inscribed in 2026 (21.COM)'); exact day and host city removed because they couldn't be confirmed.
- gov-019 note added: Sihanouk's 2004 abdication is dated 6 or 7 October in different sources.
- geo-010 (Oudong's province) left out: sources split between Kampong Speu and Kandal.
- 25 cross-topic duplicates removed (list in tools/merge_bank.py).

## What past exams look like
See `research/exam-style.md`. Short version: past Cambodian general-culture papers are 3–6 short written answers, not multiple choice. The app's 'Written answers' section practises that.

## History (62 questions, 64 sources)

- Wikipedia: <https://en.wikipedia.org/wiki/History_of_Cambodia> — hist-001, hist-002, hist-004, hist-007, hist-008, hist-010, hist-012, hist-016, hist-025, hist-026, hist-029, hist-035, hist-041, hist-043, hist-044
- Wikipedia: <https://en.wikipedia.org/wiki/Angkor> — hist-010, hist-012, hist-013, hist-014, hist-015, hist-016, hist-018, hist-022, hist-023
- Wikipedia: <https://en.wikipedia.org/wiki/French_protectorate_of_Cambodia> — hist-029, hist-030, hist-032, hist-033, hist-035, hist-036
- Britannica: <https://www.britannica.com/biography/Jayavarman-II> — hist-007, hist-008, hist-009
- Wikipedia: <https://en.wikipedia.org/wiki/Funan> — hist-001, hist-002, hist-003
- Wikipedia: <https://en.wikipedia.org/wiki/Norodom_Sihanouk> — hist-034, hist-040, hist-059
- Wikipedia: <https://en.wikipedia.org/wiki/Tuol_Sleng_Genocide_Museum> — hist-047, hist-048, hist-049
- Wikipedia: <https://en.wikipedia.org/wiki/Khmer_Rouge_Tribunal> — hist-048, hist-063, hist-064
- Britannica: <https://www.britannica.com/topic/the-Bayon> — hist-017, hist-018
- Britannica: <https://www.britannica.com/biography/Jayavarman-VII> — hist-017, hist-019
- Cambodia Ministry of Foreign Affairs and International Cooperation: <https://mfaic.gov.kh/Page/2021-04-01-Cambodia-s-Membership> — hist-061, hist-062
- Peace Accords Matrix, University of Notre Dame: <https://peaceaccords.nd.edu/implementation/powersharing-transitional-government-1993-8> — hist-056, hist-057
- Peace Accords Matrix, University of Notre Dame: <https://peaceaccords.nd.edu/implementation/constitutional-reform-1993-9> — hist-058, hist-059
- Radio Free Asia: <https://rfa.org/english/news/cambodia/khmerrouge-tribunal-09222022192908.html> — hist-064, hist-065
- Smithsonian Magazine: <https://www.smithsonianmag.com/history/passing-notes-157400693/> — hist-020, hist-021
- The Cambodia Daily: <https://english.cambodiadaily.com/?p=46825> — hist-036, hist-037
- United Nations Peacekeeping: <https://peacekeeping.un.org/mission/past/untacbackgr2.html> — hist-054, hist-055
- United Nations Press: <https://press.un.org/en/1999/19990430.sgsm6975.html> — hist-061, hist-062
- Wikipedia: <https://en.wikipedia.org/wiki/Chenla> — hist-003, hist-004
- Wikipedia: <https://en.wikipedia.org/wiki/Angkor_Wat> — hist-013, hist-027
- Wikipedia: <https://en.wikipedia.org/wiki/Fall_of_Angkor> — hist-022, hist-023
- Wikipedia: <https://en.wikipedia.org/wiki/Norodom_of_Cambodia> — hist-030, hist-031
- Wikipedia: <https://en.wikipedia.org/wiki/Sisowath_Monivong> — hist-033, hist-034
- Wikipedia: <https://en.wikipedia.org/wiki/Sangkum> — hist-039, hist-040
- Wikipedia: <https://en.wikipedia.org/wiki/1970_Cambodian_coup_d%27%C3%A9tat> — hist-041, hist-042
- Wikipedia: <https://en.wikipedia.org/wiki/Khmer_Republic> — hist-042, hist-043
- Wikipedia: <https://en.wikipedia.org/wiki/Democratic_Kampuchea> — hist-044, hist-045
- Wikipedia: <https://en.wikipedia.org/wiki/Cambodian_Memorial_Sites> — hist-047, hist-049
- Britannica: <https://www.britannica.com/place/Phnom-Penh> — hist-024
- Britannica: <https://www.britannica.com/biography/Henri-Mouhot> — hist-027
- Britannica: <https://www.britannica.com/topic/Indochinese-Union> — hist-032
- Britannica: <https://www.britannica.com/place/Cambodia/World-War-II-and-its-aftermath> — hist-037
- Britannica: <https://www.britannica.com/event/Geneva-Accords> — hist-038
- Britannica: <https://www.britannica.com/topic/Sangkum-Reastr-Niyum> — hist-039
- Britannica: <https://www.britannica.com/biography/Pol-Pot> — hist-046
- Cambodia Ministry of Foreign Affairs (ed.mfaic.gov.kh): <https://ed.mfaic.gov.kh/news/9> — hist-005
- History Today: <https://www.historytoday.com/miscellanies/angkor-empire%E2%80%99s-national-health-service> — hist-019
- History.com: <https://www.history.com/this-day-in-history/january-5/pol-pot-renames-cambodia> — hist-045
- History.com: <https://www.history.com/topics/cold-war/pol-pot> — hist-050
- Phnom Penh Post: <https://www.phnompenhpost.com/national/constitution-ratified> — hist-058
- Press and Quick Reaction Unit, Office of the Council of Ministers (pressocm.gov.kh): <https://pressocm.gov.kh/?p=46760> — hist-052
- TIME: <https://content.time.com/time/specials/packages/article/0,28804,2097426_2097427_2097449,00.html> — hist-050
- UN News: <https://news.un.org/en/story/2022/09/1127521> — hist-065
- UNESCO World Heritage Centre: <https://whc.unesco.org/en/list/1532/> — hist-005
- UNESCO World Heritage Centre: <https://whc.unesco.org/en/list/1667> — hist-011
- UNESCO World Heritage Centre: <https://whc.unesco.org/en/list/668/> — hist-014
- US Office of the Historian (FRUS): <https://history.state.gov/historicaldocuments/frus1952-54v16/comp2> — hist-038
- Wikipedia: <https://en.wikipedia.org/wiki/Jayavarman_II> — hist-009
- Wikipedia: <https://en.wikipedia.org/wiki/Koh_Ker> — hist-011
- Wikipedia: <https://en.wikipedia.org/wiki/Battle_of_Tonl%C3%A9_Sap> — hist-015
- Wikipedia: <https://en.wikipedia.org/wiki/Zhou_Daguan> — hist-020
- Wikipedia: <https://en.wikipedia.org/wiki/The_Customs_of_Cambodia> — hist-021
- Wikipedia: <https://en.wikipedia.org/wiki/Ponhea_Yat> — hist-024
- Wikipedia: <https://en.wikipedia.org/wiki/Fall_of_Longvek> — hist-025
- Wikipedia: <https://en.wikipedia.org/wiki/Oudong> — hist-026
- Wikipedia: <https://en.wikipedia.org/wiki/Ang_Duong> — hist-028
- Wikipedia: <https://en.wikipedia.org/wiki/Charles_Antoine_Fran%C3%A7ois_Thomson> — hist-031
- Wikipedia: <https://en.wikipedia.org/wiki/Heng_Samrin> — hist-053
- Wikipedia: <https://en.wikipedia.org/wiki/People%27s_Republic_of_Kampuchea> — hist-053
- Wikipedia: <https://en.wikipedia.org/wiki/1991_Paris_Peace_Agreements> — hist-054
- Wikipedia: <https://en.wikipedia.org/wiki/United_Nations_Transitional_Authority_in_Cambodia> — hist-055
- Wikipedia: <https://en.wikipedia.org/wiki/1993_Cambodian_general_election> — hist-056
- Wikipedia: <https://en.wikipedia.org/wiki/Norodom_Ranariddh> — hist-057
- timeanddate.com: <https://www.timeanddate.com/holidays/cambodia/victory-over-genocide-day> — hist-052

## Geography (59 questions, 22 sources)

- Wikipedia: <https://en.wikipedia.org/wiki/Provinces_of_Cambodia> — geo-001, geo-002, geo-003, geo-004, geo-005, geo-006, geo-007, geo-011, geo-012, geo-013, geo-014, geo-015, geo-016, geo-017, geo-018, geo-019, geo-020, geo-021, geo-022, geo-023, geo-024, geo-025, geo-026, geo-027, geo-028
- Wikipedia: <https://en.wikipedia.org/wiki/Cambodia> — geo-029, geo-030, geo-031, geo-033, geo-035, geo-036, geo-037, geo-057
- Wikipedia: <https://en.wikipedia.org/wiki/Geography_of_Cambodia> — geo-032, geo-034, geo-035, geo-042, geo-045, geo-058
- Wikipedia: <https://en.wikipedia.org/wiki/Tonl%C3%A9_Sap> — geo-051, geo-052, geo-053, geo-054, geo-056
- Wikipedia: <https://en.wikipedia.org/wiki/Tbong_Khmum_province> — geo-002, geo-003, geo-004, geo-022
- Wikipedia: <https://en.wikipedia.org/wiki/Phnom_Aural> — geo-036, geo-037, geo-039
- Wikipedia: <https://en.wikipedia.org/wiki/Chaktomuk> — geo-047, geo-048, geo-049
- Wikipedia: <https://en.wikipedia.org/wiki/Kampong_Thom_province> — geo-006, geo-020
- Wikipedia: <https://en.wikipedia.org/wiki/Kandal_province> — geo-008, geo-018
- Wikipedia: <https://en.wikipedia.org/wiki/Banteay_Meanchey_province> — geo-009, geo-021
- Wikipedia: <https://en.wikipedia.org/wiki/Kampong_Speu_province> — geo-019, geo-039
- Wikipedia: <https://en.wikipedia.org/wiki/Cardamom_Mountains> — geo-038, geo-040
- Wikipedia: <https://en.wikipedia.org/wiki/List_of_islands_of_Cambodia> — geo-043, geo-044
- Wikipedia: <https://en.wikipedia.org/wiki/Mekong> — geo-047, geo-049
- Wikipedia: <https://en.wikipedia.org/wiki/Demographics_of_Cambodia> — geo-059, geo-060
- National Institute of Statistics: <https://nis.gov.kh/index.php/en/> — geo-059
- Wikipedia: <https://en.wikipedia.org/wiki/Tbeng_Meanchey> — geo-016
- Wikipedia: <https://en.wikipedia.org/wiki/Takeo_province> — geo-017
- Wikipedia: <https://en.wikipedia.org/wiki/D%C3%A2ngr%C3%AAk_Mountains> — geo-041
- Wikipedia: <https://en.wikipedia.org/wiki/Stung_Treng_province> — geo-046
- Wikipedia: <https://en.wikipedia.org/wiki/Krati%C3%A9_province> — geo-050
- Wildlife Conservation Society Cambodia: <https://cambodia.wcs.org/About-Us/Latest-News/articleType/ArticleView/articleId/728/The-Tonle-Sap-Biosphere-Reserve.aspx> — geo-055

## World Heritage (26 questions, 23 sources)

- UNESCO World Heritage Centre: <https://whc.unesco.org/en/statesparties/kh> — wh-001, wh-009, wh-014, wh-018, wh-020, wh-021
- Wikipedia: <https://en.wikipedia.org/wiki/Angkor> — wh-003, wh-004, wh-007, wh-008
- Wikipedia: <https://en.wikipedia.org/wiki/Preah_Vihear_Temple> — wh-010, wh-011, wh-012, wh-013
- Ministry of Culture and Fine Arts (Cambodia): <https://mcfa.gov.kh/?p=5855> — wh-014, wh-015, wh-017
- Ministry of Culture and Fine Arts (Cambodia): <https://mcfa.gov.kh/?p=5861> — wh-018, wh-019, wh-020
- International Court of Justice: <https://www.icj-cij.org/case/151> — wh-012, wh-013
- Ministry of Culture and Fine Arts (Cambodia): <https://mcfa.gov.kh/?p=5851> — wh-009, wh-010
- Ministry of Culture and Fine Arts (Cambodia): <https://mcfa.gov.kh/?p=6485> — wh-021, wh-022
- UNESCO World Heritage Centre: <https://whc.unesco.org/en/news/70> — wh-003, wh-004
- Wikipedia: <https://en.wikipedia.org/wiki/Sambor_Prei_Kuk> — wh-015, wh-017
- The Star (Asia News Network): <https://www.thestar.com.my/aseanplus/aseanplus-news/2024/12/05/cambodia039s-traditional-woven-textile-krama-joins-unesco039s-intangible-cultural-heritage-list> — wh-029
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/RL/royal-ballet-of-cambodia-00060> — wh-023
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/RL/sbek-thom-khmer-shadow-theatre-00108> — wh-024
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/USL/chapei-dang-veng-01165> — wh-025
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/USL/lkhon-khol-wat-svay-andet-01374> — wh-026
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/RL/tugging-rituals-and-games-01080> — wh-027
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/RL/kun-lbokator-traditional-martial-arts-in-cambodia-01868> — wh-028
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/RL/cultural-practices-and-expressions-linked-to-krama-a-traditional-woven-textile-in-cambodia-02115> — wh-029
- UNESCO Intangible Cultural Heritage: <https://ich.unesco.org/en/RL/traditional-khmer-wedding-02325> — wh-030
- Wikipedia: <https://en.wikipedia.org/wiki/Bayon> — wh-007
- Wikipedia: <https://en.wikipedia.org/wiki/APSARA_National_Authority> — wh-008
- Wikipedia: <https://en.wikipedia.org/wiki/Koh_Ker> — wh-019
- Wikipedia: <https://en.wikipedia.org/wiki/Cambodian_Memorial_Sites> — wh-022

## Symbols & culture (47 questions, 25 sources)

- Wikipedia: National symbols of Cambodia: <https://en.wikipedia.org/wiki/National_symbols_of_Cambodia> — sym-005, sym-006, sym-007, sym-010, sym-011, sym-012, sym-013, sym-014, sym-015, sym-016, sym-017, sym-018, sym-019, sym-020, sym-023
- Andersen Cambodia (Sub-Decree 167 summary): <https://kh.andersen.com/publications/cambodia-sets-official-2026-public-holiday-schedule/> — sym-026, sym-027, sym-028, sym-029, sym-031, sym-032, sym-033, sym-034, sym-035
- Phnom Penh Post: <https://m.phnompenhpost.com/lift/saving-seven-symbols> — sym-012, sym-013, sym-014, sym-015, sym-016, sym-017, sym-018, sym-019, sym-020
- Wikipedia: Flag of Cambodia: <https://en.wikipedia.org/wiki/Flag_of_Cambodia> — sym-001, sym-002, sym-003, sym-004, sym-005, sym-006
- Wikipedia: Nokor Reach: <https://en.wikipedia.org/wiki/Nokor_Reach> — sym-007, sym-008, sym-009, sym-010
- Wikipedia: Cambodian New Year: <https://en.wikipedia.org/wiki/Cambodian_New_Year> — sym-034, sym-039, sym-040
- Agence Kampuchea Presse (AKP): <https://akp.gov.kh/post/detail/347356> — sym-032, sym-033
- Constitute Project: Constitution of Cambodia: <https://www.constituteproject.org/constitution/Cambodia_2008> — sym-011, sym-023
- Wikipedia: Buddhism in Cambodia: <https://en.wikipedia.org/wiki/Buddhism_in_Cambodia> — sym-024, sym-025
- Wikipedia: Cambodian riel: <https://en.wikipedia.org/wiki/Cambodian_riel> — sym-021, sym-022
- Wikipedia: Chuon Nath: <https://en.wikipedia.org/wiki/Chuon_Nath> — sym-008, sym-048
- DC-Cam Library: <https://library.dccam.org/poster/the-royal-kingdom-of-cambodia-marks-the-90th-birthday-of-her-majesty-norodom-monineath-sihanouk-june-18-2026/> — sym-035
- Flagmakers: <https://flagmakers.co.uk/flag-history/cambodia/> — sym-001
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2024/12/05/cambodia039s-traditional-woven-textile-krama-joins-unesco039s-intangible-cultural-heritage-list> — sym-041
- UNESCO ICH: Chapei Dang Veng: <https://ich.unesco.org/en/USL/chapei-dang-veng-01165> — sym-043
- UNESCO ICH: Krama: <https://ich.unesco.org/en/RL/02115> — sym-041
- UNESCO ICH: Royal Ballet of Cambodia: <https://ich.unesco.org/en/RL/royal-ballet-of-cambodia-00060> — sym-044
- UNESCO Intangible Cultural Heritage: Cambodia: <https://ich.unesco.org/en/state/cambodia-KH> — sym-044
- Wikipedia: Bon Om Touk: <https://en.wikipedia.org/wiki/Bon_Om_Touk> — sym-036
- Wikipedia: Khmer script: <https://en.wikipedia.org/wiki/Khmer_script> — sym-047
- Wikipedia: Pchum Ben: <https://en.wikipedia.org/wiki/Pchum_Ben> — sym-037
- Wikipedia: Royal Ploughing Ceremony: <https://en.wikipedia.org/wiki/Royal_Ploughing_Ceremony> — sym-038
- Wikipedia: Sampeah: <https://en.wikipedia.org/wiki/Sampeah> — sym-046
- Wikipedia: Sinn Sisamouth: <https://en.wikipedia.org/wiki/Sinn_Sisamouth> — sym-050
- Wikipedia: Vann Molyvann: <https://en.wikipedia.org/wiki/Vann_Molyvann> — sym-049

## Constitution & government (50 questions, 30 sources)

- Constitute Project: Constitution of Cambodia: <https://www.constituteproject.org/constitution/Cambodia_2008> — gov-003, gov-004, gov-005, gov-006, gov-007, gov-008, gov-009, gov-010, gov-011, gov-024, gov-029, gov-030, gov-032, gov-033, gov-034, gov-035, gov-041, gov-042
- Wikipedia: Norodom Sihamoni: <https://en.wikipedia.org/wiki/Norodom_Sihamoni> — gov-012, gov-013, gov-014, gov-015, gov-016
- Wikipedia: Senate (Cambodia): <https://en.wikipedia.org/wiki/Senate_(Cambodia)> — gov-022, gov-027, gov-029, gov-030, gov-031
- Wikipedia: Norodom Sihanouk: <https://en.wikipedia.org/wiki/Norodom_Sihanouk> — gov-002, gov-017, gov-018, gov-019
- Cambodianess: <https://cambodianess.com/article/official-results-for-the-2023-elections-cpp-120-seats-and-funcinpec-5-seats> — gov-023, gov-039, gov-040
- UNEP LEAP: Pentagonal Strategy Phase I: <https://leap.unep.org/en/countries/kh/national-legislation/pentagonal-strategy-phase-i-growth-employment-equity-efficiency> — gov-045, gov-046, gov-047
- Wikipedia: National Assembly (Cambodia): <https://en.wikipedia.org/wiki/National_Assembly_(Cambodia)> — gov-022, gov-023, gov-024
- Al Jazeera (22 Aug 2023): <https://www.aljazeera.com/news/2023/8/22/cambodian-parliamentarians-elect-hun-sens-son-hun-manet-as-new-pm> — gov-036, gov-037
- National Election Committee (NEC): <https://www.nec.gov.kh/english/content/press-release-election-communesangkat-councils-6th-mandate-be-held-sunday-6th-june-2027> — gov-043, gov-044
- Phnom Penh Post: <https://m.phnompenhpost.com/national-politics/manet-unveils-first-phase-pentagonal-strategy-goals> — gov-045, gov-047
- The Star (19 Nov 2026): <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/19/cambodia039s-national-assembly-president-urges-asean-parliaments-to-act-over-thai-occupation-displaced-civilians> — gov-025, gov-026
- The Star (3 Apr 2024): <https://www.thestar.com.my/aseanplus/aseanplus-news/2024/04/03/cambodia039s-ex-pm-hun-sen-elected-as-senate-president> — gov-027, gov-028
- WIPO Lex: Constitution of Cambodia: <https://www.wipo.int/wipolex/fr/legislation/details/5886> — gov-001, gov-002
- Wikipedia: Constitutional Council (Cambodia): <https://en.wikipedia.org/wiki/Constitutional_Council_(Cambodia)> — gov-033, gov-034
- Wikipedia: Hun Sen: <https://en.wikipedia.org/wiki/Hun_Sen> — gov-028, gov-038
- Wikipedia: Khuon Sudary: <https://en.wikipedia.org/wiki/Khuon_Sudary> — gov-025, gov-026
- Agence Kampuchea Presse (AKP): <https://akp.gov.kh/post/detail/359433> — gov-043
- Agence Kampuchea Presse (AKP): <https://akp.gov.kh/post/detail/342129> — gov-049
- Agence Kampuchea Presse (AKP): <https://vps.akp.gov.kh/post/detail/370645> — gov-050
- Al Jazeera: <https://www.aljazeera.com/news/2025/7/11/cambodia-passes-constitutional-change-allowing-govt-to-revoke-citizenship> — gov-049
- Cambodianess: <https://cambodianess.com/article/opposition-urges-freer-political-space-as-anfrel-reviews-pre-election-environment> — gov-044
- Cambodianess (5 Sep 2026): <https://cambodianess.com/article/moeys-to-strengthen-french-language-skills-of-primary-and-secondary-educators> — gov-050
- DC-Cam Library: <https://library.dccam.org/poster/the-royal-kingdom-of-cambodia-marks-the-90th-birthday-of-her-majesty-norodom-monineath-sihanouk-june-18-2026/> — gov-021
- JURIST: <https://www.jurist.org/news/2021/10/cambodia-parliament-adopts-constitutional-amendments-prohibiting-dual-citizenship-for-top-leaders/> — gov-048
- Official website of King Norodom Sihamoni: <https://norodomsihamoni.org/en/news/2026-08-27_1> — gov-012
- Peace Accords Matrix, Univ. of Notre Dame: <https://peaceaccords.nd.edu/implementation/constitutional-reform-1993-9> — gov-001
- Press and Quick Reaction Unit, Office of the Council of Ministers: <https://pressocm.gov.kh/en/archives/category/general-news/page/2> — gov-036
- Radio Free Asia: <https://www.rfa.org/english/news/cambodia/senate-election-result-02262024152200.html> — gov-031
- The Diplomat: <https://thediplomat.com/2021/10/cambodia-tweaks-constitution-to-block-dual-citizens-from-top-posts> — gov-048
- Wikipedia: Norodom Monineath: <https://en.wikipedia.org/wiki/Norodom_Monineath> — gov-020

## Society & civics (30 questions, 45 sources)

- Wikipedia: <https://en.wikipedia.org/wiki/Khmer_script> — civ-009, civ-011, civ-012
- Cambodianess: <https://www.cambodianess.com/article/cambodia-records-best-performance-as-games-set-to-close> — civ-033, civ-034
- PBS NewsHour: <https://www.pbs.org/newshour/world/helmet-use-cambodia> — civ-022, civ-023
- Phnom Penh Post: <https://www.phnompenhpost.com/national/traffic-law-fines-set> — civ-022, civ-023
- Wikipedia: <https://en.wikipedia.org/wiki/Buddhism_in_Cambodia> — civ-003, civ-004
- Wikipedia: <https://en.wikipedia.org/wiki/Chuon_Nath> — civ-013, civ-014
- AKP (Cambodian Red Cross pledge to Kantha Bopha, 2026): <https://akp.gov.kh/post/detail/371662> — civ-030
- Agence Kampuchea Presse (AKP): <https://www.akp.gov.kh/post/detail/387772> — civ-025
- Agence Kampuchea Presse (AKP): <https://akp.gov.kh/post/detail/330898> — civ-026
- Cambodianess: <https://cambodianess.com/article/bac-ii-exams-come-with-6-million-price-tag> — civ-017
- Conservation International: <https://cambodia.conservation.org/projects/prey-lang-wildlife-sanctuary> — civ-027
- Constitution of Cambodia (Constitute Project translation): <https://www.constituteproject.org/constitution/Cambodia_2008> — civ-016
- Flags of the World: <https://crwflags.com/fotw/flags/kh_rcs.html> — civ-024
- Global Child Exploitation Policy (legal research, citing Civil Code Art. 17): <https://www.globalchildexploitationpolicy.org/content/dam/gpp/legal-research/Cambodia%20-%20Legal%20Research.pdf> — civ-019
- KhSearch (2009 grade-9 top-student general culture paper): <https://legacy.khsearch.com/qna/2150> — civ-005
- KhSearch (2009 top-student exam asked why it is a holiday): <https://legacy.khsearch.com/qna/2150> — civ-007
- NPR: <https://www.npr.org/2020/09/25/916892377/hero-rat-wins-a-top-animal-award-for-sniffing-out-landmines> — civ-035
- Open Development Cambodia: <https://data.opendevelopmentcambodia.net/laws_record/labor-law> — civ-020
- PDSA: <https://www.pdsa.org.uk/what-we-do/animal-awards-programme/pdsa-gold-medal/magawa> — civ-035
- Phnom Penh Post: <https://www.phnompenhpost.com/national/buddhist-history> — civ-008
- Phnom Penh Post: <https://phnompenhpost.com/post-plus/chuon-nath-guardian-cambodian-culture> — civ-013
- Phnom Penh Post: <https://phnompenhpost.com/national/hun-many-lauds-contributions-successful-angkor-sangkran> — civ-026
- Phnom Penh Post: <https://m.phnompenhpost.com/national/irrawaddy-dolphin-dies-of-old-age-mekong-population-now-104> — civ-028
- Phnom Penh Post: <https://www.phnompenhpost.com/sport/pure-gold-44-year-medal-drought-broken> — civ-032
- SEAsite, Northern Illinois University: <https://seasite.niu.edu/khmer/overview/overview_text.htm> — civ-009
- Sithi (Cambodian Center for Human Rights): <https://sithi.org/laws/1997-03-13-labour-law> — civ-020
- Sithi (Cambodian Center for Human Rights): <https://sithi.org/laws/2005-10-24-law-on-the-prevention-of-domestic-violence-and-the-protection-of-victims> — civ-021
- Tokyo University of Foreign Studies, 'Education in Cambodia': <https://www.tufs.ac.jp/documents/collaboration/intlaffairs/calm/education_cambodia_en.pdf> — civ-015
- UN CEDAW report (Cambodia): <https://www.un.org/womenwatch/daw/cedaw/cedaw34/responses/KHMResponseEnglish.pdf> — civ-021
- WWF: <https://www.worldwildlife.org/press-releases/numbers-of-critically-endangered-mekong-river-dolphin-stable> — civ-028
- Wikipedia: <https://en.wikipedia.org/wiki/Refuge_(Buddhism)> — civ-005
- Wikipedia: <https://en.wikipedia.org/wiki/Five_precepts> — civ-006
- Wikipedia: <https://en.wikipedia.org/wiki/Vesak> — civ-007
- Wikipedia: <https://en.wikipedia.org/wiki/Buddhist_Institute_(Cambodia)> — civ-008
- Wikipedia: <https://en.wikipedia.org/wiki/Cambodian_Red_Cross> — civ-024
- Wikipedia: <https://en.wikipedia.org/wiki/Bun_Rany> — civ-025
- Wikipedia: <https://en.wikipedia.org/wiki/Prey_Lang_Wildlife_Sanctuary> — civ-027
- Wikipedia: <https://en.wikipedia.org/wiki/Beat_Richner> — civ-030
- Wikipedia: <https://en.wikipedia.org/wiki/Sorn_Seavmey> — civ-032
- Wikipedia: <https://en.wikipedia.org/wiki/2023_SEA_Games> — civ-033
- Wikipedia: <https://en.wikipedia.org/wiki/Cambodia_at_the_2023_SEA_Games> — civ-034
- World Health Organization: <https://www.who.int/cambodia/news/feature-stories/detail/going-the-last-mile-to-eliminate-malaria-in-cambodia> — civ-029
- World Health Organization (2026 feature): <https://www.who.int/palau/news/feature-stories/item/crossing-the-last-mile--cambodia-s-journey-towards-malaria-elimination> — civ-029
- World Law Digest: <https://www.worldlawdigest.com/legal-age/majority/cambodia> — civ-019
- Zakharov, 'The Angkor Borei Inscription K. 557/600' (Vostok Oriens, 2019): <https://vostokoriens.ru/articles/3432/217156> — civ-011

## Economy, ASEAN & China (50 questions, 83 sources)

- Wikipedia: ASEAN: <https://en.wikipedia.org/wiki/ASEAN> — eco-045, eco-048, eco-050
- AP via SunStar: <https://www.sunstar.com.ph/network/cambodia-breaks-ground-on-a-china-funded-canal-and-says-it-will-be-built-no-matter-the-cost> — eco-040, eco-041
- ASEAN Secretariat: <https://asean.org/rcep-agreement-enters-into-force/> — eco-023, eco-024
- ASEAN Secretariat: <https://asean.org/about-asean/> — eco-045, eco-050
- China Ministry of Foreign Affairs: <https://www.mfa.gov.cn/eng/zy/jj/2025/xjpdynmlxyjpzjxgsfw/202504/t20250418_11596461.html> — eco-031, eco-032
- People's Daily / Xinhua: <https://en.people.cn/n3/2022/1222/c90000-10187210.html> — eco-035, eco-036
- The Star / AFP: <https://www.thestar.com.my/aseanplus/aseanplus-news/2024/08/05/cambodia-pm-launches-canal-project-linking-mekong-river-to-sea> — eco-039, eco-042
- The Star / Xinhua (Apr 2026): <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/04/12/cambodia-launches-construction-of-funan-techo-canal-section-ii> — eco-040, eco-041
- Wikipedia: Expressways of Cambodia: <https://en.wikipedia.org/wiki/Expressways_of_Cambodia> — eco-035, eco-036
- AKP: <https://akp.gov.kh/post/detail/352732> — eco-011
- AKP: <https://akp.gov.kh/post/detail/357894> — eco-014
- AKP: <https://mail.akp.gov.kh/post/detail/367591> — eco-034
- ASEAN Secretariat: <https://asean.org/wp-content/uploads/2026/01/About-the-ASEAN-2026-Philippine-Chairship.pdf> — eco-052
- Al Jazeera: <https://www.aljazeera.com/economy/2020/2/12/eu-withdraws-cambodia-trade-benefits-over-human-rights> — eco-025
- Al Jazeera: <https://www.aljazeera.com/news/2025/10/26/dream-realised-east-timor-becomes-aseans-11th-member> — eco-051
- Belt and Road Portal (Xinhua column): <https://eng.yidaiyilu.gov.cn/p/0I1Q3UQ2.html> — eco-034
- CamTech policy brief on de-dollarisation (Dec 2025): <https://camtech.edu.kh/wp-content/uploads/2025/12/Policy_Brief_Dedollarization.pdf> — eco-005
- Cambodia Daily: <https://english.cambodiadaily.com/business/rcep-mega-trade-pact-enters-into-force-for-10-participating-countries-176241/> — eco-023
- Cambodia Ministry of Foreign Affairs: <https://mfaic.gov.kh/Page/2021-04-01-Cambodia-s-Chairmanship> — eco-049
- Cambodia Office of the Council of Ministers (Press OCM): <https://pressocm.gov.kh/en/archives/32888> — eco-029
- Cambodia Office of the Council of Ministers (Press OCM): <https://pressocm.gov.kh/en/archives/21663> — eco-055
- Cambodianess: <https://cambodianess.com/article/how-diamond-hexagon-cooperation-framework-boosts-cambodia-and-china-ties> — eco-030
- Central Banking: <https://www.centralbanking.com/fintech/cbdc/7705396/cambodia-officially-launches-quasi-cbdc> — eco-003
- China Daily (Mar 2016): <https://www.chinadaily.com.cn/world/2016-03/23/content_24045613.htm> — eco-055
- China Ministry of Commerce: <https://english.mofcom.gov.cn/News/SignificantNews/art/2022/art_6cccd42521174b11aec1cb4454e0e5d3.html> — eco-022
- China Ministry of Commerce FTA site: <https://fta.mofcom.gov.cn/topic/encambodia.shtml> — eco-021
- IMF (also 4.8% for 2025): <https://www.imf.org/en/news/articles/2025/11/25/pr25394-cambodia-imf-concludes-2025-article-iv-consultation> — eco-015
- IRRI News: <https://news.irri.org/2014/01/cambodia-rice-variety-named-worlds-best.html> — eco-010
- ISEAS: <https://www.iseas.edu.sg/articles-commentaries/iseas-perspective/2022-46-cambodia-china-free-trade-agreement-a-cambodian-perspective-by-vannarith-chheang/> — eco-022
- Jakarta Post: <https://www.thejakartapost.com/business/2025/08/01/thailand-cambodia-welcome-19-percent-us-tariff-.html> — eco-027
- Kathmandu Post / Xinhua: <https://kathmandupost.com/world/2024/11/07/cambodian-fragrant-rice-wins-world-s-best-rice-award-for-sixth-time> — eco-012
- Kathmandu Post / Xinhua (Nov 2024): <https://kathmandupost.com/world/2024/11/07/cambodian-fragrant-rice-wins-world-s-best-rice-award-for-sixth-time> — eco-010
- Khmer Times via Vietstock: <https://en.vietstock.vn/2026/01/cambodia-china-trade-hit-over-19b-in-2025-52000-627982.htm> — eco-008
- Khmer Times via Vietstock: <https://en.vietstock.vn/2026/01/rice-exports-exceed-940000-tonnes-in-2025-52000-627632.htm> — eco-012
- Khmer Times via Vietstock: <https://en.vietstock.vn/2026/03/agriculture-sector-contributes-16-to-cambodias-gdp-tina-says-52000-629501.htm> — eco-013
- Khmer Times via Vietstock (AMRO data): <https://en.vietstock.vn/2026/09/amro-warns-over-cambodias-834-dollarised-broad-money-52000-642458.htm> — eco-005
- Khmer Times via Vietstock (Cambodia Rice Federation): <https://en.vietstock.vn/2026/01/rice-exports-exceed-940000-tonnes-in-2025-52000-627632.htm> — eco-009
- Khmer Times via Vietstock (GDCE data): <https://en.vietstock.vn/2025/12/us-remains-cambodias-largest-export-market-as-shipments-top-11b-52000-626891.htm> — eco-007
- Manila Bulletin: <https://mb.com.ph/2025/11/19/ph-holds-national-launch-of-asean-2026-chairship-unveils-theme-navigating-our-future-together> — eco-052
- Modern Diplomacy: <https://moderndiplomacy.eu/2020/08/13/cambodia-loses-duty-free-access-to-the-eu-market-over-human-rights-concerns/> — eco-025
- Mongabay (Feb 2026): <https://news.mongabay.com/2026/02/farmers-fear-displacement-drought-flooding-tied-to-cambodias-funan-techo-canal/> — eco-042
- NPR: <https://www.npr.org/2025/04/17/nx-s1-5367700/chinas-xi-jinping-arrives-in-cambodia-to-wrap-up-3-nation-southeast-asia-tour> — eco-032
- New Straits Times: <https://www.nst.com.my/amp/news/nation/2025/10/1301993/updated-timor-leste-officially-becomes-11th-asean-member-state> — eco-051
- Observer Research Foundation: <https://orfonline.org/expert-speak/cambodia-chairs-asean-for-the-third-time> — eco-049
- Open Development Cambodia: <https://opendevelopmentcambodia.net/news/us-announces-reduction-in-cambodian-reciprocal-tariffs-down-to-36-from-initial-april-rate/> — eco-026
- People's Daily / Xinhua: <https://en.people.cn/n3/2024/0115/c90000-20121713.html> — eco-031
- Phnom Penh Post: <https://phnompenhpost.com/national/spokesman-explains-optimism-about-2030-2050-income-goals> — eco-018
- Radio Free Asia: <https://www.rfa.org/english/special-reports/chinacambodia/assets/relation.html> — eco-028
- Radio Free Asia: <https://rfa.org/english/news/cambodia/hun-manet-canal-launch-08052024034730.html> — eco-039
- Radio Free Asia: <https://rfa.org/english/cambodia/2025/04/07/cambodia-china-ream-naval-base/> — eco-043
- Security Council Report: <https://securitycouncilreport.org/un-documents/document/unmembers-ares995-x.php> — eco-053
- The Asian Banker: <https://theasianbanker.com/press-releases/alipay-launches-on-khqr,-facilitating-cross-border-mobile-payments-into-cambodia> — eco-004
- The Diplomat: <https://thediplomat.com/2025/04/cambodia-china-open-new-facilities-at-ream-naval-base> — eco-043
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2024/12/24/un-confirms-cambodia-to-shed-lower-developed-country-status-in-2029> — eco-017
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2022/05/27/rcep-best-example-of-open-inclusive-rules-based-trading-system-hun-sen> — eco-024
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2025/07/08/us-revises-trade-tariff-on-cambodia-to-36-per-cent> — eco-026
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2025/04/17/cambodia-and-china-infuse-new-energy-into-strategic-partnership> — eco-030
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2023/11/18/new-airport-serving-tourist-spot-angkor-wat-inaugurated> — eco-037
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2025/05/23/cambodia039s-new-impressive-new-international-airport-all-set-for-official-operation-on-sept-9> — eco-038
- The Star: <https://www.thestar.com.my/aseanplus/aseanplus-news/2025/10/10/cambodia039s-techo-international-airport-set-for-october-20-official-inauguration> — eco-038
- The Star / AP: <https://thestar.com.my/aseanplus/aseanplus-news/2023/10/17/cambodia-opens-a-new-airport-to-serve-angkor-wat-as-it-seeks-to-boost-tourist-arrivals> — eco-037
- The Star / Phnom Penh Post: <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/01/13/report-more-than-50-of-cambodias-imported-goods-now-chinese> — eco-008
- The Star / Phnom Penh Post: <https://thestar.com.my/aseanplus/aseanplus-news/2023/09/25/high-income-country-status-set-for-2050> — eco-018
- The Star / Xinhua: <https://www.thestar.com.my/aseanplus/aseanplus-news/2022/07/05/cambodia039s-central-bank-launches-khqr-code-payment-service-govt-to-promote-wider-use-of-mobile-retail-payments> — eco-004
- The Star / Xinhua: <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/01/20/cambodia-makes-us155bil-from-exports-of-garments-shoes-travel-goods-in-2025> — eco-006
- The Star / Xinhua: <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/01/02/cambodia039s-world-heritage-site-angkor-attracts-nearly-one-million-international-tourists-in-2025> — eco-014
- The Star / Xinhua: <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/10/07/world-bank-cuts-cambodia039s-2026-growth-forecast-to-35-amid-tourism-slump-high-fuel-costs> — eco-016
- The Star / Xinhua: <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/04/12/cambodia-launches-construction-of-funan-techo-canal-section-ii> — eco-033
- The Star / Xinhua: <https://www.thestar.com.my/aseanplus/aseanplus-news/2025/05/22/belt-and-road-initiative-backed-industrial-zone-in-cambodia-celebrates-entry-of-over-200-enterprises> — eco-044
- The Star / Xinhua (19 Jul 2026): <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/19/china-cambodia-ties-reach-a-new-high-as-both-countries-celebrate-68-years-of-friendship> — eco-028
- UN DESA: <https://www.un.org/development/desa/dpad/2024/graduation-of-cambodia-and-senegal-from-the-ldc-category> — eco-017
- UN Yearbook (Member States list): <https://www.un.org/sites/un2.un.org/files/webform/unyb_2015_36_appendix_i_2_cm_rbb.pdf> — eco-053
- USTR: <https://ustr.gov/about/policy-offices/press-office/fact-sheets/2025/october/fact-sheet-united-states-and-cambodia-reach-agreement-reciprocal-trade> — eco-027
- VietnamPlus: <https://en.vietnamplus.vn/cambodia-china-agree-on-strategic-partnership/24971.vnp> — eco-029
- VnExpress: <https://e.vnexpress.net/news/business/companies/vietnam-s-st25-rice-wins-world-s-best-rice-title-for-3rd-time-4962005.html> — eco-011
- WTO: <https://www.wto.org/english/news_e/news04_e/cambodia_148members_13oct04_e.htm> — eco-054
- WTO Regional Trade Agreements database: <https://rtais.wto.org/UI/PublicShowMemberRTAIDCard.aspx?rtaid=1092> — eco-021
- WTO accession page: <https://www.wto.org/english/thewto_e/acc_e/a1_cambodge_e.htm> — eco-054
- Wikipedia: Cambodian riel: <https://en.wikipedia.org/wiki/Cambodian_riel> — eco-001
- Wikipedia: List of ambassadors of China to Cambodia: <https://en.wikipedia.org/wiki/List_of_ambassadors_of_China_to_Cambodia> — eco-033
- World Bank: <https://www.worldbank.org/en/news/press-release/2025/12/11/strong-buffers-and-targeted-reforms-can-help-cambodia-withstand-economic-pressures-says-world-bank> — eco-015
- World Economic Forum: <https://www.weforum.org/stories/2021/08/cambodias-digital-currency-ishowing-other-central-banks-the-way/> — eco-003
- Wuxi city government: <https://en.wuxi.gov.cn/2025-02-21/c_1130325.htm> — eco-044

## Current affairs 2025–26 (40 questions, 72 sources)

- Al Jazeera: <https://www.aljazeera.com/news/2025/10/27/whats-in-the-thai-cambodia-peace-agreement-and-can-it-hold> — cur-007, cur-009
- FIFA: <https://inside.fifa.com/organisation/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey> — cur-046, cur-047
- NPR: <https://www.npr.org/2026/07/19/nx-s1-5899071/spain-2026-world-cup-champion> — cur-046, cur-047
- Press and Quick Reaction Unit, Office of the Council of Ministers (Cambodia): <https://pressocm.gov.kh/en/archives/111632> — cur-002, cur-003
- The Star (Malaysia): <https://www.thestar.com.my/aseanplus/aseanplus-news/2025/04/18/xi-jinping-concludes-visit-to-cambodia-at-the-end-of-a-three-nation-south-east-asia-tour> — cur-017, cur-018
- ASEAN Secretariat: <https://asean.org/chairmans-statement-of-the-46th-asean-summit> — cur-028
- ASEAN Secretariat: <https://asean.org/chairs-statement-of-the-48th-asean-summit/> — cur-032
- ASEAN Secretariat: <https://asean.org/kao-kim-hourn-takes-office-as-new-secretary-general-of-asean> — cur-033
- Agence Kampuchea Presse (AKP): <https://www.akp.gov.kh/post/detail/371180> — cur-037
- Al Jazeera: <https://www.aljazeera.com/news/2025/5/29/cambodia-pm-urges-calm-after-border-clash-with-thailand-leaves-soldier-dead> — cur-001
- Al Jazeera: <https://www.aljazeera.com/news/2025/7/28/thailand-cambodia-border-clashes-continue-before-malaysia-ceasefire-talks> — cur-006
- Al Jazeera: <https://www.aljazeera.com/news/2025/11/10/thailand-suspends-cambodia-peace-deal-after-landmine-blast> — cur-010
- Al Jazeera: <https://www.aljazeera.com/news/2025/12/27/thailand-and-cambodia-agree-on-ceasefire-cambodia-defence-ministry-says> — cur-012
- Al Jazeera: <https://www.aljazeera.com/news/2025/12/31/thailand-releases-18-cambodian-soldiers-as-ceasefire-holds> — cur-013
- Al Jazeera: <https://www.aljazeera.com/news/2025/8/29/thai-court-removes-prime-minister-paetongtarn-shinawatra-from-office> — cur-014
- Al Jazeera: <https://www.aljazeera.com/news/2025/7/12/sites-of-khmer-rouge-execution-torture-in-cambodia-added-to-unesco-list> — cur-035
- Bloomberg: <https://www.bloomberg.com/news/articles/2025-07-31/trump-sets-19-tariff-on-thailand-cambodia-after-peace-deal> — cur-024
- Bloomberg: <https://www.bloomberg.com/news/articles/2026-01-24/us-warship-visit-to-cambodia-base-shows-continued-warming-ties> — cur-025
- CBS News: <https://www.cbsnews.com/news/papal-conclave-2025-new-pope-chosen> — cur-043
- Cambodia Investment Review: <https://cambodiainvestmentreview.com/2026/01/23/cambodias-garment-footwear-and-travel-goods-exports-hit-15-5-billion-in-2025-as-regional-trade-drives-growth/> — cur-038
- Cambodian Embassy in Berlin (MFAIC): <https://recberlin.mfaic.gov.kh/en-us/0d908429-6744-4790-c330-08ddf10f8d98/techo-international-airport-kti-officially-opens> — cur-022
- Cambodianess: <https://www.cambodianess.com/index.php/article/kao-kim-hourn-takes-up-asean-secretary-general-position> — cur-033
- Dawn (Reuters): <https://www.dawn.com/news/1959916/thailand-launches-air-strikes-at-cambodia-as-border-tensions-reignite> — cur-011
- Free Malaysia Today: <https://www.freemalaysiatoday.com/category/nation/2025/10/26/thailand-cambodia-ink-kuala-lumpur-accord> — cur-007
- Janes: <https://www.janes.com/osint-insights/defence-news/defence/escalating-border-clashes-trigger-thai-air-force-strikes-into-cambodia> — cur-004
- Khaosod English: <https://www.khaosodenglish.com/politics/2025/06/16/thailand-criticizes-cambodias-icj-move-as-skipping-bilateral-talks/> — cur-003
- Khaosod English: <https://www.khaosodenglish.com/featured/2026/05/05/thai-cabinet-cancels-2001-mou-with-cambodia-ending-25-year-framework/> — cur-015
- Khmer Times: <https://www.khmertimeskh.com/501892670/thailand-scraps-maritime-agreement-with-cambodia-turns-to-unclos-framework/> — cur-015
- Khmer Times: <https://www.khmertimeskh.com/501905130/cambodia-enacts-conscription-law-requiring-two-years-of-military-service/> — cur-037
- Ministry of Foreign Affairs Malaysia: <https://www.kln.gov.my/web/guest/post/46th-asean-summit-plenary-opening-remarks-by-the-prime-minister-yab-dato-seri-anwar-bin-ibrahim> — cur-028
- Ministry of Foreign Affairs and International Cooperation (Cambodia): <https://ed.mfaic.gov.kh/news/12> — cur-022
- Ministry of Foreign Affairs and International Cooperation (Cambodia): <https://mfaic.gov.kh/posts/2025-07-17-Embassy-News-UNESCO-officially-inscribes-Cambodian-Memorial-Sites--From-the-Centers-of-Repression-to-Places-for-P-10-08-55> — cur-035
- Ministry of Foreign Affairs of Thailand: <https://www.mfa.go.th/en/content/joint-press-release-malaysia-cambodia-thailand-en> — cur-006
- Ministry of Foreign Affairs of Thailand: <https://www.mfa.go.th/en/content/statement-repatriation-soldiers-2> — cur-013
- Ministry of Foreign Affairs of the PRC: <https://www.mfa.gov.cn/mfa_eng/xw/zyxw/202504/t20250418_11596461.html> — cur-017
- NBC News: <https://www.nbcnews.com/world/asia/trump-thailand-cambodia-peace-deal-rcna239816> — cur-009
- NBC News: <https://www.nbcnews.com/world/asia/cambodia-extradites-alleged-scam-kingpin-chen-zhi-china-rcna252929> — cur-027
- NPR: <https://www.npr.org/2025/10/26/nx-s1-5586583/trump-ceasefire-ceremony-thailand-cambodia-malaysia-visit> — cur-008
- NPR: <https://www.npr.org/2025/08/29/nx-s1-5521908/thai-court-dismisses-prime-minister-compromising-phone-call-cambodia> — cur-014
- NPR (AP): <https://www.npr.org/2025/12/27/g-s1-103785/thailand-cambodia-new-ceasefire-agreement> — cur-012
- Nippon.com: <https://www.nippon.com/en/japan-data/h02869/> — cur-049
- PBS NewsHour (AP): <https://www.pbs.org/newshour/world/thailand-and-cambodia-agree-to-unconditional-ceasefire-to-end-border-fighting-malaysian-pm-says> — cur-005
- PBS NewsHour (AP): <https://www.pbs.org/newshour/world/cardinal-prevost-elected-next-pope-first-american-pontiff> — cur-043
- Philippine Daily Inquirer: <https://newsinfo.inquirer.net/2224186/asean-2026-at-a-glance-11-member-states-as-cebu-summit-opens-2> — cur-032
- Prime Minister of Australia: <https://www.pm.gov.au/media/cop-be-hosted-turkiye-australia-leading-negotiations> — cur-045
- Radio Free Asia: <https://www.rfa.org/english/cambodia/2025/05/28/cambodia-thailand-border-clash/> — cur-001
- Radio Free Asia: <https://www.rfa.org/english/cambodia/2025/06/16/cambodia-thailand-border-dispute-deepens/> — cur-002
- Shanghai Municipal Government: <https://english.shanghai.gov.cn/en-FAQs-StudyinShanghai/20251218/134bb78943f640519e2185ff83051f5d.html> — cur-041
- South China Morning Post: <https://www.scmp.com/news/asia/southeast-asia/article/3332191/thailand-suspends-trump-backed-peace-deal-cambodia-after-landmine-blasts> — cur-010
- The Japan Times: <https://japantimes.co.jp/news/2025/04/18/asia-pacific/politics/xi-jinping-cambodia-visit> — cur-018
- The Nation (Thailand): <https://www.nationthailand.com/news/asean/40056796> — cur-026
- The Star (Malaysia): <https://www.thestar.com.my/aseanplus/aseanplus-news/2025/07/24/thai-cambodia-border-clashes-escalate-after-thailand039s-f-16-jet-bombs-cambodian-targets> — cur-004
- The Star (Malaysia): <https://www.thestar.com.my/news/nation/2025/07/28/cambodia-and-thailand-agree-to-immediate-ceasefire-says-anwar> — cur-005
- The Star (Malaysia): <https://www.thestar.com.my/news/nation/2025/10/26/anwar-trump-witness-signing-of-thailand-cambodia-peace-pact> — cur-008
- The Star (Malaysia): <https://www.thestar.com.my/news/world/2025/12/08/thailand-launches-air-strikes-at-cambodia-as-border-tensions-reignite> — cur-011
- The Star (Malaysia): <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/01/09/china-accuses-extradited-billionaire-chen-zhi-of-running-a-crime-network-from-cambodia> — cur-027
- The Star (Malaysia): <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/01/20/cambodia-makes-us155bil-from-exports-of-garments-shoes-travel-goods-in-2025> — cur-038
- The Star (Reuters): <https://www.thestar.com.my/news/world/2025/12/10/games-cambodia-pulls-team-out-of-sea-games-in-thailand-over-border-conflict> — cur-016
- The Star (Xinhua): <https://www.thestar.com.my/aseanplus/aseanplus-news/2026/10/07/world-bank-cuts-cambodia039s-2026-growth-forecast-to-35-amid-tourism-slump-high-fuel-costs> — cur-039
- The Washington Post: <https://www.washingtonpost.com/world/2026/12/04/un-secretary-general-security-council-guterres/059b9604-efa0-11f1-9a60-dca748881cec_story.html> — cur-042
- UNFCCC: <https://unfccc.int/node/655397> — cur-045
- US Department of Justice: <https://www.justice.gov/opa/pr/chairman-prince-group-indicted-operating-cambodian-forced-labor-scam-compounds-engaged> — cur-026
- US Seventh Fleet: <https://www.c7f.navy.mil/Media/News/Display/Article/4388958/uss-cincinnati-arrives-in-ream-naval-base/> — cur-025
- USTR: <https://ustr.gov/about/policy-offices/press-office/fact-sheets/2025/october/fact-sheet-united-states-and-cambodia-reach-agreement-reciprocal-trade> — cur-024
- University of Marburg: <https://www.uni-marburg.de/de/international/profil/china-kompetenz-marburg/veranstaltungen/nachrichten/china-introduces-new-global-academic-assessment> — cur-041
- VnExpress International: <https://e.vnexpress.net/news/sports/cambodia-withdraws-from-sea-games-amid-escalating-tension-with-host-thailand-4992004.html> — cur-016
- Wikipedia: <https://en.wikipedia.org/wiki/2026_United_Nations_Secretary-General_selection> — cur-042
- Wikipedia: <https://en.wikipedia.org/wiki/2025_United_Nations_Climate_Change_Conference> — cur-044
- Wikipedia: <https://en.wikipedia.org/wiki/2026_Winter_Olympics> — cur-048
- Wikipedia: <https://en.wikipedia.org/wiki/2026_Asian_Games_medal_table> — cur-049
- Wikipedia: <https://en.wikipedia.org/wiki/Second_inauguration_of_Donald_Trump> — cur-050
- Xinhua: <https://english.news.cn/asiapacific/20261006/261573733cd44738b8a83c19645bbd81/c.html> — cur-039

# Flagged by the research agents (left out, softened, or corrected)

Copied from the notes files in `research/`. These are facts the agents found but did not trust enough to ask as written.

## history-notes.md: Flagged (left out, or asked only in a safe form)

- **Sihanouk's abdication date in 2004:** sources give 6 October or 7 October. I asked only for the year of Sihamoni's coronation (2004).
- **Founding month of the Sangkum:** Britannica says January 1955, Wikipedia says 22 March 1955 and UCA says 24 March 1955. I asked only for the year, with a note.
- **Day the PRK was proclaimed:** sources give 8, 10 or 19 January 1979. I left the date out and asked only who led it.
- **When Oudong became capital:** sources give 1601 or 1618 (Chey Chettha II). The year Phnom Penh became capital again is given as 1865 or 1866. The question says only "1860s".
- **Fall of Longvek:** most sources say 1594 and some say 1593. I used 1594 and added a note.
- **Koh Ker as capital:** sources give 921 or 928 as the start, and 941 or 944 as the end. I asked only about the king (Jayavarman IV).
- **Death toll under the Khmer Rouge:** estimates run from 1.2 to 2.8 million. The question uses the band "about 1.5 to 2 million", with a note that 1.7 million is often cited.
- **Number of S-21 prisoners:** estimates run from about 15,000 to 18,063 (UNESCO file). I did not ask for the number.
- **Jayavarman II's death date:** sources give 835 or 850. Not asked.
- **Number of Jayavarman VII's hospitals:** Britannica says "more than 100", while inscriptions and History Today give 102. The answer is "More than 100", with a note.
- **The 1177 Cham sack:** Michael Vickery questions the event. It is kept because it is the standard textbook account, with a note added.
- **When the ECCC ended:** Wikipedia says December 2022, and the ECCC's own reports say residual functions began on 1 January 2023 for an initial 3 years. The residual phase may change, so I did not ask about the "closure date". I asked about the 22 Sep 2022 final judgment instead.
- **Sambor Prei Kuk inscription criteria:** UNESCO lists (ii)(iii)(vi) and MCFA lists (ii)(iii)(iv). Not asked.
- **Khmer spellings (`km`):** I could not confirm most of them from a source, so I left them out. The exception is អង្គរវត្ត, from the spec example. A search result also gave Sambor Prei Kuk as សំបូរព្រៃគុហ៍, not the spelling I first had in mind, which shows why unchecked Khmer was left out.
- **Phnom Kulen / Mahendraparvata:** the 2020 UNESCO status seemed to be the Tentative List, not inscription. Not asked.

## geo-heritage-notes.md: New since the brief (important)

- **Traditional Khmer wedding** was inscribed on the ICH Representative List on **2 Dec 2026** (21.COM, Xiamen, China). It is Cambodia's 8th ICH element (wh-030). Expect this as a current-affairs question.
- **Krama** was inscribed in **2024** (19.COM). Nothing Cambodian was inscribed in 2025.
- **Cambodian Memorial Sites** were inscribed on **11 July 2025** (47th session, Paris). Cambodia has 5 World Heritage properties. The UNESCO Cambodia page shows no 2026 World Heritage inscription.
- Khmer New Year (Mohasangkran) is a pending ICH nomination, not inscribed.
- **Preah Vihear province capital**: Wikipedia now names it Preah Vihear (town). Tbeng Meanchey redirects there, so both are accepted and a note is shown. The brief's "Tbeng Meanchey" is the old name.

## geo-heritage-notes.md: Flagged (left out or softened)

- **Coastline length**: sources give 443, 440 or 435 km. The question asks "about 440 km" and adds a note.
- **Phnom Aural height**: 1,813 m (most), 1,810 m, and some lower (1,771 m; the Cardamom infobox gives 1,740 m). The question asks "about 1,810 m" and adds a note.
- **Mekong length in Cambodia**: 486 km in the text vs 500 km in the infobox. The question asks "about 500 km" and adds a note. The Mekong's total length (4,350 vs 4,909 km) was left out.
- **Land border lengths**: two sets of figures (Vietnam 1,158/1,228; Thailand 817/803; Laos 555/541). Only "Vietnam is the longest" was used.
- **Tonle Sap size**: wet-season maximum given as 16,000, about 24,605 or about 26,000 km². No size number was asked. The peak month (Oct/Nov) was also left out.
- **Tonle Sap Biosphere Reserve**: designated 1997, joined the UNESCO network June 1998, royal decree 2001. The question uses 1997 and adds a note.
- **Preah Vihear inscription date**: Ministry of Culture says 7 July 2008, other sources say 8 July. Only the year is asked, with a note.
- **Koh Ker capital years**: 928–941 (Ministry) vs 928–944 (Wikipedia). Only the king and century are used. The height and tiers of Prasat Prang were also left out.
- **M-13 prison location**: Wikipedia says Kampong Chhnang. The Ministry says it is on the Kampong Speu / Kampong Chhnang border. No province question was written.
- **Sambor Prei Kuk criteria**: UNESCO decision says (ii)(iii)(vi), the Ministry says (ii)(iii)(iv). Not asked.
- **Bayon number of faces**: about 200 or 216. Not asked.
- **Angkor Wat conversion to Buddhism**: dates disagree. Not asked.
- **Ramsar sites**: could not open the Ramsar list (502 error, then the search limit ran out). No Ramsar questions were written.
- **Population date**: the census reference day for 2019 could not be confirmed. The item says "2019 census" with date null and a note with the NIS 2024 projection. NIS also shows 17.28 million for 2024, labelled a projection, possibly from the inter-censal survey. That figure was not used as a census number.
- **Royal Ballet "Masterpiece" wording**: UNESCO says "originally proclaimed in 2003". The question says "first proclaimed by UNESCO".
- **Lkhon Khol province** (Kandal) is not stated by UNESCO, so it was not asked. **Chapei string count** is also not stated by UNESCO, so it was not asked.

## sym-gov-notes.md: Flagged (left out, or changed from the brief)

- **"2024 reduction of public holidays"**: I found no 2024 cut. The big cut came in 2019, for 2020: from 28 days down to 22. That cut dropped Meak Bochea, Paris Peace Agreements Day, Human Rights Day, Children's Day and the National Day of Remembrance, and shortened the King's birthday to one day. 2026 has 21 days, one fewer than 2025. 2027 is reported as 22 days, but that report's page title did not match its text, so I left 2027 out. Peace Day (29 Dec) was created by a sub-decree dated 1 Jan 2024.
- **Number of 2026 holidays**: AKP says 21. Andersen's headline says "22 paid days", but its own list adds up to 21, so I used 21 and added a note. The date of Sub-Decree 167 also differs: Andersen gives 18 Sep 2025, KB Prasac gives 5 Aug 2025, and the AKP article is dated 5 Sep 2025. The question does not ask for the date.
- **Visak Bochea 2026** falls on 1 May, the same day as Labour Day, so they count as one holiday. I wrote no question on this.
- **Rumduol scientific name**: the decree translation and older sources give *Mitrella mesnyi* (sometimes spelled *Metrella*). Wikipedia links *Sphaerocoryne lefevrei*. Left out.
- **Who composed the anthem's music**: sources disagree. Some credit Chuon Nath with words and music; others credit Prince Norodom Suramarit with palace musicians (Jekyll, Perruchot). The Thai-studies paper says it may have been a royal anthem before 1953. I only asked about the lyricist (Chuon Nath) and the folk-tune basis, with a note.
- **Flag colour meanings**: not fixed in law. Wikipedia gives red = nation/bravery and blue = King/liberty. FOTW gives red = courage, blue = territory, white = purity. One question on blue = King, with a note.
- **Kouprey**: Wikipedia says the last confirmed wild sighting was in 1969; the Phnom Penh Post (2012) says 1983. Wikipedia also says Sihanouk named it national animal in 1960, before the 2005 decree. Left out.
- **Riel**: first introduced in **1953**, not 1955. Reintroduced 20 Mar 1980. No question on the first year.
- **Number of ministries**: the 2023 royal decree is reported as 30 ministers with ministries (VietnamPlus, Focus Cambodia), but CamboJA says 28 ministries. Left out. Deputy PMs were 10 in Aug 2023; I found no clear 2026 source, so left out.
- **"2022 amendment: PM must be Khmer-born with only Cambodian nationality"**: the nationality rule came from the **Oct 2021** amendment (gov-049). The July/Aug 2022 amendment changed how the PM is chosen and raised the no-confidence threshold from 30 to 42 MPs. I found no "Khmer-born" requirement.
- **Supreme Patriarchs**: Tep Vong died on 26 Feb 2024. A May 2025 report calls Non Nget Great Supreme Patriarch, but the Wikipedia infobox says the post is vacant. Bour Kry heads the Thammayut. I could not confirm the status in Dec 2026, so left out.
- **Constitutional Council President** (Im Chhun Lim, since 2016, per Wikipedia): not checked for 2026, so left out.
- **Oldest dated Khmer inscription**: 611 or 612 AD (Angkor Borei), depending on the source. Left out.
- **Sampeah hand heights** for monks and the King: sources disagree. I kept only the general rule (higher hands mean more respect).
- **Traditional Khmer wedding (UNESCO)**: the committee was still deciding at its 21st session in Xiamen (30 Nov to 5 Dec 2026). No result had been published when I checked. **Check after 5 Dec**: if it is inscribed, it becomes a strong current-affairs question. Khmer New Year (Mohasangkran) is also a pending nomination.
- **Royal Council of the Throne** has 9 members. I counted this from the list in Article 13; it was not stated as a number in any source. I did not use it as a question, though gov-011 asks about one member.
- **King's full regnal title**: no source I could confirm. Left out.
- Article numbers: I only cited articles whose numbers are stable (1, 4, 5, 7, 10, 13, 14, 17, 30, 34, 43, 76, 78, 134, 137, 145). The 1999 and 2014 amendments renumbered the Senate chapter, so I did not cite Senate article numbers.
- My web search quota ran out partway through. The last few culture facts (riel, Vann Molyvann, Sinn Sisamouth, festivals, UNESCO elements) were checked by opening Wikipedia and UNESCO pages directly, so most of them have one source only.

## economy-notes.md: Corrections to the brief

- **Siem Reap Angkor International Airport**: commercial flights began **16 Oct 2023**; official inauguration **16 Nov 2023** (not December).
- **Techo International Airport**: commercial operations began **9 Sep 2025**; official inauguration **20 Oct 2025** (it was first planned for July 2025).
- **LMC co-chair**: Thailand, not Cambodia, co-chaired the first meeting (Sanya, 23 Mar 2016). Cambodia (Hun Sen) co-chaired the **2nd Leaders' Meeting in Phnom Penh, 10 Jan 2018**.
- **WTO**: Cambodia was the **148th** member (13 Oct 2004). Nepal joined first (147th, Apr 2004). Cambodia was the first LDC to *finish negotiations* (2003).
- **Funan Techo cost**: US$1.7 bn at launch; a 2026 report gives a revised ~US$1.17 bn (the item notes this). The first section has made little visible progress; Section II (151.6 km) was launched 11 Apr 2026.
- **Rice award 2023**: Cambodia did **not** win in 2023 (Vietnam's ST25 did). The wins were 2012, 2013, 2014, 2018, 2022, 2024 and 2025 (shared with Vietnam's ST25).
- **US tariff path**: 49% (2 Apr 2025), then 36% (letter of 7 Jul 2025), then 19% (1 Aug 2025), written into the Agreement on Reciprocal Trade (Oct 2025).

## economy-notes.md: Flagged (left out)

- **Expressway length**: 187.05 km (ministry) vs about 190 km / 190.6 km (other sources). It is kept with "About 187 km" against far-apart distractors, plus a note.
- **Largest market for milled rice in 2025**: for the full year the CRF gives the EU first (339,417 t), ahead of ASEAN and China. An 11-month AKP report said China was largest. This was left out because the answer depends on the period.
- **Total exports 2025**: GDCE gives US$30.14 bn, another government page gives US$31.28 bn. No question was written.
- **Exact share of riel vs dollar in loans**: no clear current figure, so left out. The "83% of broad money" figure appears only in an explanation.
- **Cambodia as the EU's largest bicycle supplier**: the 24% share is based on older (2022) data, and I could not open the Feb 2025 article. Left out.
- **Number of documents signed during Xi's Apr 2025 visit**: "37" was not confirmed; China's MFA says "over 30". It appears only in an explanation, as "more than 30".
- **SSEZ founding year**: sources say 2007 or 2008. The question asks only about the province (Jiangsu).
- **Action Plan on the Community with a Shared Future**: a 2024–2028 plan exists, but its signing date is unclear (one source says 15 Sep 2023). The first (2019–2023) plan could not be verified before the search budget ran out. No question was written.
- **Cassava (about US$690 m in 2025) and natural rubber (about US$604 m in 2025)**: the full-year figures come from single secondary reports with unclear scope. Left out.
- **Chinese ambassador**: Wang Wenbin is confirmed in post up to April 2026 news (no replacement reported). I found no November 2026 confirmation, and the item carries a note saying so.
- **Khmer terms**: only រៀល, ផ្ការំដួល and អាស៊ាន were added. Other names (Funan Techo, Bakong) were left without Khmer because no source was checked.

## current-notes.md: Flagged (left out or caveated)

- **UN Secretary-General successor**: not chosen as of 4 Dec 2026. The 10th straw poll on 30 Nov had Rebeca Grynspan (Costa Rica) leading with 11 "encourage" votes. The General Assembly may appoint someone before 27 Dec. cur-042 asks only about Guterres, whose term ends 31 Dec 2026, and carries a note. **Re-check the news before the exam.**
- **Current border status** (late 2026): the ceasefire of 27 Dec 2025 is monitored by ASEAN observers, but land crossings stay closed and land-border talks have stalled. Maritime talks under UNCLOS made progress in Kuala Lumpur (24–27 Nov 2026). Left out because it is still changing.
- **What happened to the four temples**: Wikipedia says Thai forces have held Ta Krabey, Prasat Khnar and Ta Moan Thom since December 2025. Only one source says this and it is politically disputed, so I left it out. The ICJ has not opened a case, because Thailand does not accept the court's jurisdiction. Crisis Group reports that on 12 Apr 2026 Hun Manet said Cambodia would focus on direct talks instead. I put this in a note rather than a question.
- **Cambodia's UNCLOS compulsory conciliation notice** (2 Jun 2026): only one source (Wikipedia), not confirmed.
- **US tariffs after Feb 2026**: the US Supreme Court struck down the IEEPA tariffs (20 Feb 2026). A temporary 10% Section 122 tariff followed, then a reported 10% Section 301 "forced labour" tariff from 24 Jul 2026. Sources conflict on the details, so I asked only about the 2025 rates (49% announced, then 19%) and added a note.
- **49% tariff (Apr 2025)**: backed by Wikipedia and a tariff tracker, not a primary source. I am confident it is correct.
- **Death tolls and displacement figures** for July and December 2025: these vary a lot between sources, so there are no questions on them.
- **Techo airport runways**: sources disagree (one runway vs three), so this was left out.
- **Funan Techo progress percentage**: no reliable figure; reports say Section I has stalled and Chinese funding is uncertain.
- **2025 SEA Games medals won by Cambodia** before it withdrew: not found.
- **Grade 12 (Bac II) 2026 pass rate (84.06%)**: from one secondary site only, so left out. No confirmed MoEYS policy news was found beyond Hang Chuon Naron still being minister and the Education Strategic Plan 2024–2028.
- **ASEAN chair 2027 = Singapore**: in one Inquirer snippet only, and not in the 49th Summit chair's statement, so left out. The statement does say **Timor-Leste will chair ASEAN in 2029** (good bonus fact, not used).
- **Prince Bank liquidation (Jan 2026)** and the **Khmer Rouge denial law (Feb 2025)**: Wikipedia only.
- **2026 World Cup "first with 48 teams"**: well known, but I removed the claim because no source I opened states it.

## exam-style.md: Flagged (found but left out, or asked only partly)

- **Chuon Nath dictionary year:** sources give 1938 (first edition) or 1967 (often called "first edition", in fact a later one). Only the compiler is asked.
- **Khmer vowel count:** sources differ (16 dependent / 15 independent on Wikipedia vs 23-24 dependent / 12 independent elsewhere). Left out.
- **Helmet fine amount:** 15,000 riel (2015 sub-decree) vs 60,000 riel (later report). Left out.
- **Oldest inscription:** one site gives 612; the scholarly sources say 611. 611 is used, with a note.
- **Malaria:** the 2025 target year is asked; no WHO malaria-free certification found as of 2026. Hun Manet's "no local P. falciparum since 2024" differs from WHO's "end-2023".
- **Irrawaddy dolphin count:** 104 vs 105 (2024); only mentioned in an explanation, not asked.
- **Prey Lang area:** 431,683 ha (2016) vs 489,663 ha (enlarged) vs ~3,600 km² (Wikipedia). Not asked.
- **Angkor Sankranta:** began in 2013, but some years were skipped or scaled down; only the province is asked.
- **Not verified (web-search quota ran out):** National Culture Day (3 March), Cambodia's UN peacekeeping since 2006, Cardamom National Park (2016), median age (2019 census), polio/measles elimination years. Left out.
- **Overlap:** Pchum Ben, national symbols, Preah Vihear and history items were left to the other agents; they appear here only as exam-style examples.
