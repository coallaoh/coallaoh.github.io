// Authors data in JSON format
const authorsData = {
  "authors": [
    {"id":"william_f_shen","name":"William F. Shen","url":"https://scholar.google.com/citations?user=ZWmipDcAAAAJ","isMe":false},
    {
      "id": "sunwoo_kim",
      "name": "Sunwoo Kim",
      "url": "https://uilab.kr/?p=/members",
      "isMe": false
    },
    {
      "id": "alice_oh",
      "name": "Alice Oh",
      "url": "https://aliceoh9.github.io/",
      "isMe": false
    },
    {
      "id": "alexander_rubinstein",
      "name": "Alexander Rubinstein",
      "url": "https://arubique.github.io/",
      "isMe": false,
      "startYear": 2022,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "ameya_prabhu",
      "name": "Ameya Prabhu",
      "url": "https://ameya.prabhu.be/",
      "isMe": false
    },
    {
      "id": "andrea_dittadi",
      "name": "Andrea Dittadi",
      "url": "https://addtt.github.io/",
      "isMe": false
    },
    {
      "id": "andrew_gallagher",
      "name": "Andrew Gallagher",
      "url": "https://research.google/people/AndrewGallagher/",
      "isMe": false
    },
    {
      "id": "animesh_garg",
      "name": "Animesh Garg",
      "url": "https://animesh.garg.tech/",
      "isMe": false
    },
    {
      "id": "ankit_sonthalia",
      "name": "Ankit Sonthalia",
      "url": "https://ankitsonthalia.com/",
      "isMe": false,
      "startYear": 2024,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "anna_khoreva",
      "name": "Anna Khoreva",
      "url": "https://www.linkedin.com/in/anna-khoreva/",
      "isMe": false
    },
    {
      "id": "anna_rohrbach",
      "name": "Anna Rohrbach",
      "url": "https://anna-rohrbach.net/",
      "isMe": false
    },
    {
      "id": "arnas_uselis",
      "name": "Arnas Uselis",
      "url": "https://oshapio.github.io/",
      "isMe": false,
      "startYear": 2023,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "atsushi_yamashita",
      "name": "Atsushi Yamashita",
      "url": "http://www.robot.t.u-tokyo.ac.jp/~yamashita/",
      "isMe": false
    },
    {
      "id": "blint_mucsnyi",
      "name": "Bálint Mucsányi",
      "url": "https://bmucsanyi.github.io/",
      "isMe": false,
      "startYear": 2023,
      "endYear": 2024,
      "type": "master"
    },
    {
      "id": "bernt_schiele",
      "name": "Bernt Schiele",
      "url": "https://www.mpi-inf.mpg.de/departments/computer-vision-and-machine-learning/people/bernt-schiele",
      "isMe": false
    },
    {
      "id": "bobby_bhattacharjee",
      "name": "Bobby Bhattacharjee",
      "url": "https://www.cs.umd.edu/people/bobby",
      "isMe": false
    },
    {
      "id": "byeongho_heo",
      "name": "Byeongho Heo",
      "url": "https://sites.google.com/view/byeongho-heo/home",
      "isMe": false
    },
    {
      "id": "byoung_tak_zhang",
      "name": "Byoung-Tak Zhang",
      "url": "https://bi.snu.ac.kr/~btzhang/",
      "isMe": false
    },
    {
      "id": "daecheol_woo",
      "name": "Daecheol Woo",
      "url": "https://toc.yonsei.ac.kr/members.html",
      "isMe": false
    },
    {
      "id": "damien_teney",
      "name": "Damien Teney",
      "url": "https://www.damienteney.info/",
      "isMe": false
    },
    {
      "id": "dante_chun",
      "name": "Dante Chun",
      "aliases": ["Seonghyeok Chun"],
      "url": "https://github.com/1000ship",
      "isMe": false
    },
    {
      "id": "darina_koishigarina",
      "name": "Darina Koishigarina",
      "url": "https://stai-lab.org/member/darina/",
      "isMe": false,
      "supervision": [
        {
          "startYear": 2025,
          "endYear": null,
          "type": "phd"
        },
        {
          "startYear": 2024,
          "endYear": 2025,
          "type": "master"
        }
      ]
    },
    {
      "id": "dennis_ulmer",
      "name": "Dennis Ulmer",
      "url": "https://dennisulmer.eu/",
      "isMe": false,
      "startYear": 2023,
      "endYear": 2023,
      "type": "intern"
    },
    {
      "id": "diane_larlus",
      "name": "Diane Larlus",
      "url": "https://dlarlus.github.io/",
      "isMe": false
    },
    {
      "id": "donghyeon_kwon",
      "name": "Donghyeon Kwon",
      "url": "https://kinux98.github.io/",
      "isMe": false
    },
    {
      "id": "dongjun_hwang",
      "name": "Dongjun Hwang",
      "url": "https://dongjunhwang.github.io/",
      "isMe": false
    },
    {
      "id": "dongyoon_han",
      "name": "Dongyoon Han",
      "url": "https://sites.google.com/site/dyhan0920/",
      "isMe": false
    },
    {
      "id": "edgar_tretschk",
      "name": "Edgar Tretschk",
      "url": "https://scholar.google.com/citations?user=FoklOeEAAAAJ",
      "isMe": false,
      "startYear": 2017,
      "endYear": 2018,
      "type": "master"
    },
    {
      "id": "ehsan_abbasnejad",
      "name": "Ehsan Abbasnejad",
      "url": "https://ehsanabb.github.io/",
      "isMe": false
    },
    {
      "id": "elif_akata",
      "name": "Elif Akata",
      "url": "https://eliaka.github.io/",
      "isMe": false,
      "startYear": 2022,
      "endYear": 2023,
      "type": "phd"
    },
    {
      "id": "elisa_nguyen",
      "name": "Elisa Nguyen",
      "url": "https://elisanguyen.github.io/",
      "isMe": false,
      "startYear": 2022,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "enkelejda_kasneci",
      "name": "Enkelejda Kasneci",
      "url": "https://www.edu.sot.tum.de/hctl/prof-dr-enkelejda-kasneci/",
      "isMe": false
    },
    {
      "id": "eric_schulz",
      "name": "Eric Schulz",
      "url": "https://www.helmholtz-munich.de/en/hca/eric-schulz",
      "isMe": false
    },
    {
      "id": "eunji_kim",
      "name": "Eunji Kim",
      "url": "https://sites.google.com/snu.ac.kr/eunjikim",
      "isMe": false
    },
    {
      "id": "evgenii_kortukov",
      "name": "Evgenii Kortukov",
      "url": "https://kortukov.github.io/",
      "isMe": false,
      "startYear": 2023,
      "endYear": 2024,
      "type": "master"
    },
    {
      "id": "florian_schroff",
      "name": "Florian Schroff",
      "url": "https://www.florian-schroff.de/",
      "isMe": false
    },
    {
      "id": "geewook_kim",
      "name": "Geewook Kim",
      "url": "http://geewook.kim/",
      "isMe": false
    },
    {
      "id": "hajime_asama",
      "name": "Hajime Asama",
      "url": "http://www.robot.t.u-tokyo.ac.jp/asamalab/Asama_page/top_a_e.html",
      "isMe": false
    },
    {
      "id": "haritz_puerto",
      "name": "Haritz Puerto",
      "url": "https://haritzpuerto.github.io/",
      "isMe": false,
      "startYear": 2024,
      "endYear": 2024,
      "type": "intern"
    },
    {
      "id": "heejin_do",
      "name": "Heejin Do",
      "url": "https://doheejin.github.io/about_me/",
      "isMe": false
    },
    {
      "id": "hoyeon_chang",
      "name": "Hoyeon Chang",
      "url": "https://hoyeonchang.github.io/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "co-advised-phd"
    },
    {
      "id": "jaehui_hwang",
      "name": "Jaehui Hwang",
      "url": "https://j-h-hwang.github.io/",
      "isMe": false
    },
    {
      "id": "hazel_kim",
      "name": "Hazel Kim",
      "url": "https://hazelhkim.github.io/",
      "isMe": false
    },
    {
      "id": "hwalsuk_lee",
      "name": "Hwalsuk Lee",
      "url": "https://github.com/hwalsuklee",
      "isMe": false
    },
    {
      "id": "hwanjun_song",
      "name": "Hwanjun Song",
      "url": "https://songhwanjun.github.io/",
      "isMe": false
    },
    {
      "id": "hwaran_lee",
      "name": "Hwaran Lee",
      "url": "https://hwaranlee.github.io/",
      "isMe": false
    },
    {
      "id": "hyeon_woo_nam",
      "name": "Hyeon-Woo Nam",
      "url": "https://scholar.google.com/citations?user=1jQ1FNUAAAAJ",
      "isMe": false
    },
    {
      "id": "hyojin_bahng",
      "name": "Hyojin Bahng",
      "url": "https://hjbahng.github.io/",
      "isMe": false,
      "startYear": 2019,
      "endYear": 2019,
      "type": "intern"
    },
    {
      "id": "hyun_oh_song",
      "name": "Hyun Oh Song",
      "url": "https://mllab.snu.ac.kr/hyunoh/",
      "isMe": false
    },
    {
      "id": "hyunjung_shim",
      "name": "Hyunjung Shim",
      "url": "https://kaist-cvml.github.io/",
      "isMe": false
    },
    {
      "id": "inwoo_hwang",
      "name": "Inwoo Hwang",
      "url": "https://iwhwang.github.io/",
      "isMe": false
    },
    {
      "id": "iro_laina",
      "name": "Iro Laina",
      "url": "https://irolaina.github.io/",
      "isMe": false
    },
    {
      "id": "jae_myung_kim",
      "name": "Jae Myung Kim",
      "url": "https://jaemyung-kim.github.io/",
      "isMe": false,
      "startYear": 2021,
      "endYear": 2021,
      "type": "intern"
    },
    {
      "id": "jaegul_choo",
      "name": "Jaegul Choo",
      "url": "https://sites.google.com/site/jaegulchoo/",
      "isMe": false
    },
    {
      "id": "jaehyun_pahk",
      "name": "Jaehyun Pahk",
      "url": "https://suhakwak.github.io/team.html",
      "isMe": false
    },
    {
      "id": "jaejun_yoo",
      "name": "Jaejun Yoo",
      "url": "https://lait-unist.ai/",
      "isMe": false
    },
    {
      "id": "jang_hyun_kim",
      "name": "Jang-Hyun Kim",
      "url": "https://janghyun1230.github.io/",
      "isMe": false
    },
    {
      "id": "jean_y_song",
      "name": "Jean Y. Song",
      "url": "https://jyskwon.github.io/",
      "isMe": false
    },
    {
      "id": "jeong_won_cha",
      "name": "Jeong-Won Cha",
      "url": "https://cwnu-airlab.github.io/",
      "isMe": false
    },
    {
      "id": "jeonghun_baek",
      "name": "Jeonghun Baek",
      "url": "http://jeonghunbaek.net/",
      "isMe": false
    },
    {
      "id": "jin_hwa_kim",
      "name": "Jin-Hwa Kim",
      "url": "http://wityworks.com/",
      "isMe": false
    },
    {
      "id": "jinhyung_kim",
      "name": "Jinhyung Kim",
      "url": "https://scholar.google.com/citations?user=HPd_1LMAAAAJ",
      "isMe": false
    },
    {
      "id": "jinkyoo_park",
      "name": "Jinkyoo Park",
      "url": "http://silab.kaist.ac.kr/",
      "isMe": false
    },
    {
      "id": "jinuk_kim",
      "name": "Jinuk Kim",
      "url": "https://jinukkim.me/",
      "isMe": false
    },
    {
      "id": "jiyan_pan",
      "name": "Jiyan Pan",
      "url": "https://www.linkedin.com/in/jiyanpan/",
      "isMe": false
    },
    {
      "id": "johannes_bertram",
      "name": "Johannes Bertram",
      "url": "https://institute-tue.ellis.eu/mls/en/people/c0743e6a-681e-42a1-b6f7-cf8588bf4b5f",
      "isMe": false
    },
    {
      "id": "john_joon_young_chung",
      "name": "John Joon Young Chung",
      "url": "https://johnr0.github.io/",
      "isMe": false
    },
    {
      "id": "joonhyun_jeong",
      "name": "Joonhyun Jeong",
      "url": "https://bestdeveloper691.github.io/",
      "isMe": false
    },
    {
      "id": "joseph_roth",
      "name": "Joseph Roth",
      "url": "https://scholar.google.com/citations?user=87I45JsAAAAJ",
      "isMe": false
    },
    {
      "id": "julian_coda_forno",
      "name": "Julian Coda-Forno",
      "url": "https://juliancodaforno.github.io/",
      "isMe": false
    },
    {
      "id": "jung_woo_ha",
      "name": "Jung-Woo Ha",
      "url": "https://aidljwha.wordpress.com/",
      "isMe": false
    },
    {
      "id": "jungbeom_lee",
      "name": "Jungbeom Lee",
      "url": "https://visionai.korea.ac.kr/",
      "isMe": false
    },
    {
      "id": "junsuk_choe",
      "name": "Junsuk Choe",
      "url": "https://junsukchoe.github.io/",
      "isMe": false,
      "startYear": 2019,
      "endYear": 2019,
      "type": "intern"
    },
    {
      "id": "junyeop_lee",
      "name": "Junyeop Lee",
      "url": "https://www.linkedin.com/in/junyeop-lee-7489aab7/",
      "isMe": false
    },
    {
      "id": "juwon_kang",
      "name": "Juwon Kang",
      "url": "https://scholar.google.com/citations?user=nwN9X2UAAAAJ",
      "isMe": false
    },
    {
      "id": "kevin_murphy",
      "name": "Kevin Murphy",
      "url": "https://research.google/people/KevinMurphy/",
      "isMe": false
    },
    {
      "id": "lin_yong",
      "name": "Lin Yong",
      "url": "https://linyongver.github.io/Website/",
      "isMe": false
    },
    {
      "id": "lion_schulz",
      "name": "Lion Schulz",
      "url": "https://sites.google.com/view/lionschulz/home",
      "isMe": false
    },
    {
      "id": "liqian_ma",
      "name": "Liqian Ma",
      "url": "http://charliememory.github.io/",
      "isMe": false
    },
    {
      "id": "luc_van_gool",
      "name": "Luc Van Gool",
      "url": "https://insait.ai/prof-luc-van-gool/",
      "isMe": false
    },
    {
      "id": "luca_scimeca",
      "name": "Luca Scimeca",
      "url": "https://lucascimeca.com/",
      "isMe": false
    },
    {
      "id": "marcus_rohrbach",
      "name": "Marcus Rohrbach",
      "url": "https://rohrbach.vision/",
      "isMe": false
    },
    {
      "id": "mario_fritz",
      "name": "Mario Fritz",
      "url": "https://cispa.de/en/people/mario.fritz",
      "isMe": false
    },
    {
      "id": "mark_collier",
      "name": "Mark Collier",
      "url": "https://scholar.google.com/citations?user=U4rBrcgAAAAJ",
      "isMe": false
    },
    {
      "id": "martin_gubri",
      "name": "Martin Gubri",
      "url": "https://gubri.eu/",
      "isMe": false,
      "startYear": 2023,
      "endYear": null,
      "type": "postdoc"
    },
    {
      "id": "matthias_bethge",
      "name": "Matthias Bethge",
      "url": "https://bethgelab.org/",
      "isMe": false
    },
    {
      "id": "max_augustin",
      "name": "Max Augustin",
      "url": "https://scholar.google.com/citations?user=f82UrTYAAAAJ",
      "isMe": false,
      "startYear": 2017,
      "endYear": 2018,
      "type": "master"
    },
    {
      "id": "michael_kirchhof",
      "name": "Michael Kirchhof",
      "url": "https://stai-lab.org/member/michael/",
      "isMe": false,
      "startYear": 2022,
      "endYear": 2024,
      "type": "co-advised-phd"
    },
    {
      "id": "michael_poli",
      "name": "Michael Poli",
      "url": "https://zymrael.github.io/",
      "isMe": false,
      "startYear": 2021,
      "endYear": 2021,
      "type": "intern"
    },
    {
      "id": "minjoon_seo",
      "name": "Minjoon Seo",
      "url": "https://seominjoon.github.io/",
      "isMe": false
    },
    {
      "id": "minsuk_chang",
      "name": "Minsuk Chang",
      "url": "https://minsukchang.com/",
      "isMe": false
    },
    {
      "id": "muhammad_ferjad_naeem",
      "name": "Muhammad Ferjad Naeem",
      "url": "https://ferjad.github.io/",
      "isMe": false,
      "startYear": 2019,
      "endYear": 2019,
      "type": "intern"
    },
    {
      "id": "nayeong_kim",
      "name": "Nayeong Kim",
      "url": "https://nayeong-v-kim.github.io/",
      "isMe": false
    },
    {
      "id": "paarijaat_aditya",
      "name": "Paarijaat Aditya",
      "url": "https://www.nokia.com/people/paarijaat-aditya/",
      "isMe": false
    },
    {
      "id": "peter_druschel",
      "name": "Peter Druschel",
      "url": "https://people.mpi-sws.org/~druschel/",
      "isMe": false
    },
    {
      "id": "qianru_sun",
      "name": "Qianru Sun",
      "url": "https://qianrusun.com/",
      "isMe": false
    },
    {
      "id": "rafael_sampaio_de_rezende",
      "name": "Rafael Sampaio de Rezende",
      "url": "https://scholar.google.com/citations?user=vraI3IkAAAAJ",
      "isMe": false
    },
    {
      "id": "rijurekha_sen",
      "name": "Rijurekha Sen",
      "url": "http://www.cse.iitd.ernet.in/~rijurekha/",
      "isMe": false
    },
    {
      "id": "rodrigo_benenson",
      "name": "Rodrigo Benenson",
      "url": "https://research.google/people/rodrigobenenson/",
      "isMe": false
    },
    {
      "id": "sangdoo_yun",
      "name": "Sangdoo Yun",
      "url": "https://sangdooyun.github.io/",
      "isMe": false
    },
    {
      "id": "sanghyuk_chun",
      "name": "Sanghyuk Chun",
      "url": "https://sanghyukchun.github.io/home/",
      "isMe": false
    },
    {
      "id": "sangjun_lee",
      "name": "Sangjun Lee",
      "url": "https://bi.snu.ac.kr/members/sangjun-lee.html",
      "isMe": false
    },
    {
      "id": "seong_joon_oh",
      "name": "Seong Joon Oh",
      "url": "",
      "isMe": true
    },
    {
      "id": "seonghyeon_kim",
      "name": "Seonghyeon Kim",
      "url": "https://rosinality.github.io/",
      "isMe": false
    },
    {
      "id": "siwon_kim",
      "name": "Siwon Kim",
      "url": "https://sites.google.com/view/siwonkim",
      "isMe": false,
      "startYear": 2023,
      "endYear": 2023,
      "type": "intern"
    },
    {
      "id": "siyu_tang",
      "name": "Siyu Tang",
      "url": "https://inf.ethz.ch/people/person-detail.MjYyNzgw.TGlzdC8zMDQsLTg3NDc3NjI0MQ==.html",
      "isMe": false
    },
    {
      "id": "sohyun_lee",
      "name": "Sohyun Lee",
      "url": "https://sohyun-l.github.io/",
      "isMe": false
    },
    {
      "id": "song_park",
      "name": "Song Park",
      "url": "https://8uos.github.io/",
      "isMe": false
    },
    {
      "id": "stefano_massaroli",
      "name": "Stefano Massaroli",
      "url": "https://github.com/massastrello",
      "isMe": false
    },
    {
      "id": "suha_kwak",
      "name": "Suha Kwak",
      "url": "https://suhakwak.github.io/",
      "isMe": false
    },
    {
      "id": "sungrae_park",
      "name": "Sungrae Park",
      "url": "https://scholar.google.com/citations?user=bMxlLWQAAAAJ",
      "isMe": false
    },
    {
      "id": "sungroh_yoon",
      "name": "Sungroh Yoon",
      "url": "http://data.snu.ac.kr/index.php/people/",
      "isMe": false
    },
    {
      "id": "tae_hyun_oh",
      "name": "Tae-Hyun Oh",
      "url": "https://ami.kaist.ac.kr/members/tae-hyun-oh",
      "isMe": false
    },
    {
      "id": "tommaso_green",
      "name": "Tommaso Green",
      "url": "https://green-t.io/",
      "isMe": false,
      "startYear": 2025,
      "endYear": 2025,
      "type": "intern"
    },
    {
      "id": "tong_tong_wu",
      "name": "Tong Tong Wu",
      "url": "https://www.urmc.rochester.edu/biostat/people/faculty/wu-tongtong.aspx",
      "isMe": false
    },
    {
      "id": "tribhuvanesh_orekondy",
      "name": "Tribhuvanesh Orekondy",
      "url": "https://tribhuvanesh.github.io/",
      "isMe": false
    },
    {
      "id": "wonjae_kim",
      "name": "Wonjae Kim",
      "url": "https://wonjae.kim/",
      "isMe": false
    },
    {
      "id": "yang_zhang",
      "name": "Yang Zhang",
      "url": "https://yangzhangalmo.github.io/",
      "isMe": false
    },
    {
      "id": "yannis_kalantidis",
      "name": "Yannis Kalantidis",
      "url": "https://www.skamalas.com/",
      "isMe": false
    },
    {
      "id": "yo_sub_han",
      "name": "Yo-Sub Han",
      "url": "http://toc.yonsei.ac.kr/~emmous/",
      "isMe": false
    },
    {
      "id": "yoshua_bengio",
      "name": "Yoshua Bengio",
      "url": "https://yoshuabengio.org/",
      "isMe": false
    },
    {
      "id": "youngjoon_yoo",
      "name": "Youngjoon Yoo",
      "url": "https://yjyoo3312.github.io/",
      "isMe": false
    },
    {
      "id": "youngjung_uh",
      "name": "Youngjung Uh",
      "url": "https://sites.google.com/site/youngjunguh",
      "isMe": false
    },
    {
      "id": "yu_ji_kim",
      "name": "Yu-Ji Kim",
      "url": "https://ug-kim.github.io/",
      "isMe": false
    },
    {
      "id": "yujin_jeong",
      "name": "Yujin Jeong",
      "url": "https://eugene6923.github.io/",
      "isMe": false
    },
    {
      "id": "yunhyeok_kwak",
      "name": "Yunhyeok Kwak",
      "url": "https://yun-kwak.github.io/",
      "isMe": false
    },
    {
      "id": "yunjey_choi",
      "name": "Yunjey Choi",
      "url": "https://yunjey.github.io/",
      "isMe": false
    },
    {
      "id": "zeynep_akata",
      "name": "Zeynep Akata",
      "url": "https://www.eml-munich.de/people/zeynep-akata",
      "isMe": false
    },
    {
      "id": "benjamin_raible",
      "name": "Benjamin Raible",
      "url": "https://openreview.net/profile?id=~Benjamin_Raible1",
      "isMe": false
    },
    {
      "id": "ahmed_heakl",
      "name": "Ahmed Heakl",
      "url": "https://ahmedheakl.github.io/",
      "isMe": false,
      "startYear": 2025,
      "endYear": 2025,
      "type": "intern"
    },
    {
      "id": "salman_khan",
      "name": "Salman Khan",
      "url": "https://salman-h-khan.github.io/",
      "isMe": false
    },
    {
      "id": "stefano_woerner",
      "name": "Stefano Woerner",
      "url": "https://stai-lab.org/member/stefano/",
      "isMe": false,
      "startYear": 2023,
      "endYear": 2025,
      "type": "co-advised-phd"
    },
    {
      "id": "christian_f_baumgartner",
      "name": "Christian F. Baumgartner",
      "url": "https://baumgach.github.io/",
      "isMe": false
    },
    {
      "id": "philipp_davydov",
      "name": "Philipp Davydov",
      "url": "https://stai-lab.org/member/philipp/",
      "isMe": false,
      "startYear": 2025,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "minyoung_lee",
      "name": "Minyoung Lee",
      "url": "https://mymy-young.github.io/",
      "isMe": false
    },
    {
      "id": "yeji_park",
      "name": "Yeji Park",
      "url": "https://yejipark-m.github.io/",
      "isMe": false
    },
    {
      "id": "yejin_kim",
      "name": "Yejin Kim",
      "url": "https://sites.google.com/view/yejin-c-kim/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "luca_fuger",
      "name": "Luca Füger",
      "url": "https://stai-lab.org/member/luca/",
      "isMe": false,
      "startYear": 2025,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "adam_golinski",
      "name": "Adam Golinski",
      "url": "http://adamgol.me/",
      "isMe": false
    },
    {
      "id": "eeshan_gunesh_dhekane",
      "name": "Eeshan Gunesh Dhekane",
      "url": "https://www.linkedin.com/in/eeshan-gunesh-dhekane-05677482/",
      "isMe": false
    },
    {
      "id": "arno_blaas",
      "name": "Arno Blaas",
      "url": "https://scholar.google.com/citations?user=xMCznYUAAAAJ",
      "isMe": false
    },
    {
      "id": "sinead_williamson",
      "name": "Sinead Williamson",
      "url": "https://sinead.github.io/",
      "isMe": false
    },
    {
      "id": "lennart_bramlage",
      "name": "Lennart Bramlage",
      "url": "https://stai-lab.org/member/lennart/",
      "isMe": false,
      "startYear": 2024,
      "endYear": null,
      "type": "co-advised-phd"
    },
    {
      "id": "benjamin_leo_raible",
      "name": "Benjamin Leo Raible",
      "url": "",
      "isMe": false,
      "startYear": 2024,
      "endYear": 2024,
      "type": "master"
    },
    {
      "id": "anastasiia_alekseeva",
      "name": "Anastasiia Alekseeva",
      "url": "https://stai-lab.org/member/anastasiia/",
      "isMe": false,
      "startYear": 2024,
      "endYear": 2024,
      "type": "master"
    },
    {
      "id": "albert_catalan_tatjer",
      "name": "Albert Catalan Tatjer",
      "url": "https://aldakata.github.io/",
      "isMe": false,
      "startYear": 2024,
      "endYear": 2025,
      "type": "master"
    },
    {
      "id": "bora_kargi",
      "name": "Bora Kargi",
      "url": "https://kargibora.github.io/",
      "isMe": false,
      "startYear": 2025,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "fabian_morelli",
      "name": "Fabian Morelli",
      "url": "https://stai-lab.org/member/fabian/",
      "isMe": false,
      "startYear": 2025,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "cornelius_emde",
      "name": "Cornelius Emde",
      "url": "https://cemde.github.io/",
      "isMe": false,
      "startYear": 2025,
      "endYear": 2025,
      "type": "intern"
    },
    {
      "id": "anmol_goel",
      "name": "Anmol Goel",
      "url": "https://www.goel.ai/",
      "isMe": false,
      "startYear": 2025,
      "endYear": 2025,
      "type": "intern"
    },
    {
      "id": "elena_sofia_ruzzetti",
      "name": "Elena Sofia Ruzzetti",
      "url": "https://scholar.google.com/citations?user=XRi2_woAAAAJ",
      "isMe": false,
      "startYear": 2026,
      "endYear": 2026,
      "type": "intern"
    },
    {
      "id": "sohyung_kim",
      "name": "Sohyung Kim",
      "url": "https://stai-lab.org/member/sohyung/",
      "isMe": false,
      "startYear": 2025,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "bryan_truong",
      "name": "Bryan Truong",
      "url": "https://stai-lab.org/member/bryan/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "hyeonbin_hwang",
      "name": "Hyeonbin Hwang",
      "url": "https://hbin0701.github.io/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "ji_hwan_lim",
      "name": "Ji Hwan Lim",
      "url": "",
      "isMe": false,
      "startYear": 2025,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "yerang_kim",
      "name": "Yerang Kim",
      "url": "https://01tilinfinity.github.io/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "dohyun_kim",
      "name": "Dohyun Kim",
      "url": "https://stai-lab.org/member/dohyun/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "viacheslav_sinii",
      "name": "Viacheslav Sinii",
      "url": "https://stai-lab.org/member/viacheslav-sinii/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "seungwon_park",
      "name": "Seungwon Park",
      "url": "https://stai-lab.org/member/seungwon/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "intern"
    },
    {
      "id": "sunghyun_park",
      "name": "Sunghyun Park",
      "url": "",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "intern"
    },
    {
      "id": "junho_jeong",
      "name": "Junho Jeong",
      "url": "https://stai-lab.org/member/junho/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "intern"
    },
    {
      "id": "daeun_park",
      "name": "Daeun Park",
      "url": "https://stai-lab.org/member/daeun/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "intern"
    },
    {
      "id": "sam_lee",
      "name": "Sam Lee",
      "url": "https://samlee.ch/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "intern"
    },
    {
      "id": "yunjae_won",
      "name": "Yunjae Won",
      "url": "https://yunjae-won.github.io/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "co-advised-phd"
    },
    {
      "id": "jihyeok_jung",
      "name": "Jihyeok Jung",
      "url": "https://jhcor.notion.site/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "seokwon_jung",
      "name": "Seokwon Jung",
      "url": "https://seokwonjung-jay.github.io/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "master"
    },
    {
      "id": "sangwoo_park",
      "name": "Sangwoo Park",
      "url": "https://sw-programmer.github.io/sangwoopark.github.io/",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "woongyeong_yeo",
      "name": "Woongyeong Yeo",
      "url": "https://wgcyeo.github.io/",
      "isMe": false
    },
    {
      "id": "seanie_lee",
      "name": "Seanie Lee",
      "url": "https://seanie12.github.io/",
      "isMe": false
    },
    {
      "id": "yumin_choi",
      "name": "Yumin Choi",
      "url": "https://dozi01.github.io/",
      "isMe": false
    },
    {
      "id": "hyomin_lee",
      "name": "Hyomin Lee",
      "url": "https://pwnhyo.kr/about/",
      "isMe": false
    },
    {
      "id": "kangsan_kim",
      "name": "Kangsan Kim",
      "url": "https://kangsankim07.github.io/",
      "isMe": false
    },
    {
      "id": "jinheon_baek",
      "name": "Jinheon Baek",
      "url": "https://jinheonbaek.github.io/",
      "isMe": false
    },
    {
      "id": "sung_ju_hwang",
      "name": "Sung Ju Hwang",
      "url": "http://www.sungjuhwang.com/",
      "isMe": false
    },
    {
      "id": "shuman_peng",
      "name": "Shuman Peng",
      "url": "https://sites.google.com/view/shumanp",
      "isMe": false,
      "startYear": 2026,
      "endYear": null,
      "type": "phd"
    },
    {
      "id": "martin_ester",
      "name": "Martin Ester",
      "url": "https://sites.google.com/view/esterlab",
      "isMe": false
    },
    {
      "id": "piotr_komorowski",
      "name": "Piotr Komorowski",
      "url": "https://scholar.google.com/citations?user=HGaHq9IAAAAJ",
      "isMe": false
    },
    {
      "id": "florian_klein",
      "name": "Florian Klein",
      "url": "https://www.linkedin.com/in/florian-klein-76a40a25a/",
      "isMe": false
    },
    {
      "id": "paula_engl",
      "name": "Paula Engl",
      "url": "https://openreview.net/profile?id=~Paula_Engl1",
      "isMe": false
    },
    {
      "id": "gabriele_sarti",
      "name": "Gabriele Sarti",
      "url": "https://gsarti.com/",
      "isMe": false
    },
    {
      "id": "sebastian_lapuschkin",
      "name": "Sebastian Lapuschkin",
      "url": "https://iphome.hhi.de/lapuschkin/",
      "isMe": false
    },
    {
      "id": "wojciech_samek",
      "name": "Wojciech Samek",
      "url": "https://iphome.hhi.de/samek/",
      "isMe": false
    },
    {
      "id": "yanpeng_zhao",
      "name": "Yanpeng Zhao",
      "url": "https://scholar.google.com/citations?user=-T9FigIAAAAJ"
    },
    {
      "id": "yonatan_bitton",
      "name": "Yonatan Bitton",
      "url": "https://yonatanbitton.github.io/"
    },
    {
      "id": "paul_gavrikov",
      "name": "Paul Gavrikov",
      "url": "https://paulgavrikov.github.io/"
    },
    {
      "id": "muhammad_bilal",
      "name": "Muhammad Bilal"
    },
    {
      "id": "julia_grabinski",
      "name": "Julia Grabinski",
      "url": "https://scholar.google.com/citations?user=V9ry9KcAAAAJ"
    },
    {
      "id": "hilde_kuehne",
      "name": "Hilde Kuehne",
      "url": "https://hildekuehne.github.io/"
    },
    {
      "id": "bernard_ghanem",
      "name": "Bernard Ghanem",
      "url": "https://ivul.kaust.edu.sa/"
    }
  ]
};

// Support both Node/CommonJS and browser environments
if (typeof module !== 'undefined' && module.exports) {
  module.exports = authorsData;
} else {
  window.authorsData = authorsData;
}
