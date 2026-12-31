/* Image sizes, so the page keeps its shape while photos load */
const SIZES = {
 "photo/pwc-banner": [
  960,
  1280
 ],
 "photo/pwc-team": [
  752,
  1003
 ],
 "photo/pwc-office": [
  752,
  943
 ],
 "photo/persada-speech": [
  752,
  1129
 ],
 "photo/persada-opening": [
  767,
  510
 ],
 "photo/persada-token": [
  767,
  510
 ],
 "photo/pal-medal": [
  767,
  574
 ],
 "photo/pal-presenting": [
  767,
  508
 ],
 "photo/pal-team": [
  767,
  574
 ],
 "photo/apa-2024-rostrum": [
  752,
  1003
 ],
 "photo/apa-2024-mic": [
  752,
  1003
 ],
 "photo/fye-2024-committee": [
  767,
  574
 ],
 "photo/myfundaction": [
  767,
  430
 ],
 "photo/deans-list": [
  767,
  510
 ],
 "photo/rkk-team": [
  1427,
  1500
 ],
 "cert/deans-list-2025": [
  752,
  1149
 ],
 "cert/micpa-2025": [
  752,
  1064
 ],
 "cert/bdo-visit-2025": [
  729,
  515
 ],
 "cert/apa-2025": [
  752,
  1065
 ],
 "cert/pwc-visit-2025": [
  744,
  526
 ],
 "photo/dell-presentation": [
  1280,
  960
 ],
 "photo/dell-team": [
  1080,
  810
 ],
 "photo/dell-graduation": [
  1280,
  960
 ],
 "photo/dell-building": [
  960,
  1280
 ],
 "photo/dell-farewell": [
  1125,
  1500
 ],
 "photo/dell-interns": [
  960,
  1280
 ],
 "photo/dell-raya": [
  960,
  1280
 ],
 "photo/cima-som": [
  1500,
  1125
 ],
 "photo/cima-office": [
  1500,
  1125
 ],
 "photo/pwc-powerbi": [
  1500,
  839
 ],
 "photo/cpa-day-selfie": [
  1500,
  1125
 ],
 "photo/cpa-day-committee": [
  1500,
  1001
 ],
 "photo/masc-2025": [
  1500,
  1125
 ],
 "photo/apa-2025-hall": [
  1500,
  1000
 ],
 "photo/apa-2025-panel": [
  1500,
  1000
 ],
 "photo/apa-2025-backdrop": [
  1125,
  1500
 ],
 "photo/som-committee": [
  1500,
  1125
 ],
 "photo/som-committee-fun": [
  1500,
  1125
 ],
 "photo/cpa-penang-group": [
  1500,
  1000
 ],
 "photo/cpa-penang-mentors": [
  1500,
  1000
 ],
 "photo/apa-2024-emcee": [
  1500,
  844
 ],
 "photo/apa-2024-committee": [
  1500,
  844
 ],
 "photo/fye-2024-hall": [
  1500,
  844
 ],
 "photo/persada-group": [
  1280,
  853
 ],
 "photo/persada-certificate": [
  1280,
  853
 ],
 "photo/releaf-cover": [
  1022,
  574
 ],
 "photo/acca-game-selfie": [
  1500,
  1125
 ],
 "photo/acca-game-cheque": [
  1125,
  1500
 ],
 "photo/cima-cheque": [
  1500,
  1000
 ],
 "photo/cima-prize": [
  1500,
  1125
 ],
 "photo/dabc-stage": [
  1280,
  960
 ],
 "photo/dabc-awards": [
  1500,
  1125
 ],
 "photo/dabc-day2": [
  1125,
  1500
 ],
 "photo/acca-2025-cheque": [
  1125,
  1500
 ],
 "photo/afles-speaking": [
  1500,
  1000
 ],
 "photo/afles-stage": [
  1500,
  1000
 ],
 "photo/afles-malaysia": [
  1500,
  1125
 ],
 "photo/afles-delegates": [
  1500,
  1000
 ],
 "photo/afles-udjo": [
  1500,
  1000
 ],
 "photo/afles-campus": [
  1500,
  1000
 ],
 "photo/rkk-2024": [
  1500,
  844
 ],
 "cert/afles-2025": [
  1022,
  721
 ],
 "cert/masc-2025": [
  1022,
  721
 ],
 "cert/pitch-final-2025": [
  1500,
  1061
 ],
 "cert/dell-cfo-ai": [
  1500,
  1173
 ],
 "cert/dell-cisa-standards": [
  1500,
  1159
 ],
 "cert/dell-cisa-planning": [
  1500,
  1159
 ],
 "cert/dell-cisa-execution": [
  1500,
  1159
 ],
 "cert/dell-audit-automation": [
  1500,
  1159
 ],
 "cert/dell-ai-auditing": [
  1500,
  1159
 ],
 "cert/dell-data-analytics": [
  1500,
  1159
 ],
 "cert/dell-responsible-ai": [
  1500,
  1159
 ],
 "cert/dell-data-literacy": [
  1500,
  1159
 ],
 "cert/dell-business-acumen": [
  1500,
  1159
 ],
 "cert/emcee-2024": [
  1500,
  1061
 ],
 "cert/afles-2026": [
  1500,
  1061
 ],
 "cert/usm-closed-2026": [
  1500,
  1061
 ],
 "cert/mia-future-2025": [
  752,
  531
 ],
 "cert/acca-game-2026": [
  1500,
  1061
 ],
 "cert/apa-2024": [
  1059,
  1500
 ],
 "cert/aut-2026": [
  1500,
  1016
 ],
 "cert/case4impact-2026": [
  1500,
  1061
 ],
 "cert/cima-2026": [
  1061,
  1500
 ],
 "cert/cpa-penang-2024": [
  1500,
  1062
 ],
 "cert/dabc-2025-final": [
  1159,
  1500
 ],
 "cert/dabc-2025-merit": [
  1159,
  1500
 ],
 "cert/dabc-2025-s2": [
  1159,
  1500
 ],
 "cert/dabc-2026-s1": [
  1061,
  1500
 ],
 "cert/dell-visit-2024": [
  1500,
  1062
 ],
 "cert/dtc-2025": [
  1061,
  1500
 ],
 "cert/dtc-2026": [
  1061,
  1500
 ],
 "cert/facilitator-2023": [
  1061,
  1500
 ],
 "cert/fye-2024": [
  1500,
  1062
 ],
 "cert/fye-2025": [
  1500,
  1061
 ],
 "cert/ias10-2024": [
  1405,
  994
 ],
 "cert/ias16-2024": [
  1405,
  994
 ],
 "cert/ias8-2024": [
  1405,
  994
 ],
 "cert/icaew-sustainability-2026": [
  1061,
  1500
 ],
 "cert/icaew-unit1-2026": [
  1061,
  1500
 ],
 "cert/icaew-2024": [
  1500,
  1062
 ],
 "cert/icpm-2025": [
  1500,
  1159
 ],
 "cert/icpm-hk-2025": [
  1500,
  1159
 ],
 "cert/mecar-2023": [
  1064,
  1500
 ],
 "cert/mia-communicate-2026": [
  783,
  554
 ],
 "cert/padjadjaran-2025": [
  1500,
  1061
 ],
 "cert/pal-2023": [
  1061,
  1500
 ],
 "cert/pwc-powerbi-2026": [
  1500,
  1061
 ],
 "cert/secretary-2025": [
  1286,
  909
 ],
 "cert/som-2023": [
  1500,
  1061
 ],
 "cert/treasurer-2023": [
  1061,
  1500
 ],
 "cert/udemy-azure-2025": [
  1500,
  1116
 ],
 "cert/udemy-llm-2025": [
  1500,
  1116
 ],
 "cert/yef-2026": [
  1500,
  1061
 ],
 "photo/acca-2025": [
  1500,
  1220
 ],
 "photo/acca-game-lecturer": [
  1500,
  1125
 ],
 "photo/acca-game-team": [
  1125,
  1500
 ],
 "photo/afles-angklung": [
  1500,
  1269
 ],
 "photo/afles-sate": [
  1500,
  1125
 ],
 "photo/afles-tmii": [
  1500,
  1000
 ],
 "photo/apa-2025": [
  1500,
  1146
 ],
 "photo/apa-portrait": [
  1500,
  1126
 ],
 "photo/badminton": [
  1125,
  1500
 ],
 "photo/bdo-visit": [
  1500,
  1125
 ],
 "photo/cima-champions": [
  1125,
  1500
 ],
 "photo/cima-winners": [
  1500,
  1125
 ],
 "photo/cpa-day-2025": [
  1500,
  1000
 ],
 "photo/cpa-day-team": [
  1500,
  1000
 ],
 "photo/cpa-network": [
  1500,
  1125
 ],
 "photo/dabc-final": [
  1125,
  1500
 ],
 "photo/dell-coffee": [
  800,
  600
 ],
 "photo/dell-excel": [
  1500,
  1125
 ],
 "photo/dell-leaders": [
  1500,
  1125
 ],
 "photo/dell-siewsim": [
  1500,
  844
 ],
 "photo/deloitte-team": [
  1500,
  1500
 ],
 "photo/gbs-intel": [
  1500,
  1125
 ],
 "photo/som-interaction": [
  1500,
  1125
 ],
 "photo/tribute-award": [
  1500,
  1125
 ],
 "photo/tribute-group": [
  1500,
  1125
 ],
 "photo/dell-project-talk": [
  480,
  640
 ],
 "photo/dell-introduction": [
  1280,
  960
 ],
 "photo/dell-certificate": [
  1280,
  960
 ],
 "photo/dell-staff-pass": [
  960,
  1280
 ],
 "photo/pal-group": [
  640,
  474
 ],
 "photo/fye-2024-team": [
  1280,
  960
 ],
 "photo/secretary-poster": [
  1080,
  1080
 ],
 "photo/afles-hall": [
  1280,
  853
 ],
 "photo/som-rostrum": [
  720,
  1280
 ],
 "photo/tribute-friends": [
  600,
  800
 ],
 "photo/deans-list-stage": [
  810,
  1080
 ],
 "photo/paw-winner": [
  711,
  788
 ],
 "photo/apa-2025-badge": [
  960,
  1280
 ],
 "photo/apa-2025-poster": [
  800,
  800
 ],
 "photo/som-poster": [
  800,
  800
 ],
 "photo/cpa-penang-poster": [
  1280,
  1280
 ],
 "photo/badminton-award": [
  1280,
  960
 ],
 "photo/badminton-team": [
  960,
  1280
 ],
 "photo/pitch-team": [
  800,
  600
 ],
 "photo/pitch-group": [
  1280,
  914
 ],
 "photo/nabsies-group": [
  1411,
  942
 ],
 "photo/nabsies-hall": [
  1411,
  942
 ],
 "photo/nabsies-session": [
  1411,
  942
 ],
 "photo/afles-presenting": [
  853,
  1280
 ],
 "photo/dell-interns-building": [
  1280,
  960
 ],
 "photo/fye-2024-poster": [
  800,
  800
 ],
 "photo/apa-2024-poster": [
  800,
  800
 ],
 "photo/afles-certificate": [
  1280,
  853
 ],
 "photo/gt-visit-team": [
  1280,
  960
 ],
 "photo/gt-visit-friends": [
  960,
  1280
 ],
 "photo/gt-visit-values": [
  1280,
  960
 ],
 "photo/gt-visit-group": [
  430,
  283
 ],
 "photo/deloitte-visit-group": [
  430,
  283
 ],
 "photo/deloitte-visit-talk": [
  430,
  284
 ],
 "photo/ey-visit-group": [
  342,
  184
 ],
 "photo/ey-visit-office": [
  462,
  154
 ],
 "photo/yyc-visit-group": [
  1500,
  1125
 ],
 "photo/yyc-visit-certificate": [
  1125,
  1500
 ],
 "photo/yyc-visit-office": [
  1500,
  1125
 ],
 "photo/yyc-visit-talk": [
  960,
  1280
 ],
 "photo/dell-visit-group": [
  512,
  372
 ],
 "photo/dell-visit-alumnus": [
  773,
  1031
 ],
 "photo/dell-visit-frame": [
  773,
  1031
 ],
 "photo/deloitte-visit-office": [
  770,
  576
 ],
 "photo/gt-visit-selfie": [
  787,
  589
 ],
 "photo/gt-visit-reception": [
  770,
  680
 ],
 "photo/pwc-visit-group": [
  325,
  225
 ],
 "photo/pwc-visit-certificate": [
  347,
  240
 ],
 "photo/nabsies-friends": [
  787,
  589
 ],
 "cert/deloitte-visit-2025": [
  787,
  555
 ],
 "cert/yyc-visit-2024": [
  787,
  555
 ],
 "photo/deloitte-visit-host": [
  770,
  1027
 ]
};
