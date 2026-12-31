window.BENCHMARK_DATA = {
  "lastUpdate": 1798755824819,
  "repoUrl": "https://github.com/DongLung/repomix",
  "entries": {
    "Repomix Performance": [
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e1fc1a4951a3c18780c94802159137797a61343",
          "message": "Merge pull request #1349 from yamadashy/fix/perf-benchmark-no-cancel\n\nfix(ci): Disable cancel-in-progress for perf benchmark",
          "timestamp": "2026-03-29T00:36:26+09:00",
          "tree_id": "d16f9e864be9c3f932098d3248103a25b820c5cf",
          "url": "https://github.com/DongLung/repomix/commit/3e1fc1a4951a3c18780c94802159137797a61343"
        },
        "date": 1774736881596,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1575,
            "range": "±91",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1532ms, Q3: 1623ms\nAll times: 1444, 1484, 1499, 1508, 1511, 1524, 1526, 1532, 1537, 1541, 1541, 1548, 1555, 1556, 1564, 1575, 1582, 1585, 1587, 1590, 1594, 1598, 1623, 1655, 1673, 1738, 1745, 1760, 1868, 2040ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 2686,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2677ms, Q3: 2697ms\nAll times: 2668, 2671, 2672, 2673, 2676, 2677, 2677, 2680, 2682, 2682, 2686, 2688, 2690, 2695, 2696, 2697, 2699, 2700, 2701, 2707ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 3816,
            "range": "±82",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3766ms, Q3: 3848ms\nAll times: 3717, 3721, 3729, 3755, 3757, 3766, 3771, 3786, 3786, 3813, 3816, 3818, 3819, 3823, 3831, 3848, 3850, 3856, 3871, 3934ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81fc9ebd9e094c97882a893f766e898c70dc3b2d",
          "message": "Merge pull request #1354 from yamadashy/chore/pr-resolve-outdated-auto-reply\n\nchore(agents): Skip confirmation and auto-reply on pr-resolve-outdated",
          "timestamp": "2026-03-29T23:08:07+09:00",
          "tree_id": "887b25858afed1fd09c61ab878862e899fe6a885",
          "url": "https://github.com/DongLung/repomix/commit/81fc9ebd9e094c97882a893f766e898c70dc3b2d"
        },
        "date": 1774822973443,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1488,
            "range": "±148",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1447ms, Q3: 1595ms\nAll times: 1389, 1407, 1410, 1412, 1412, 1416, 1420, 1447, 1450, 1451, 1462, 1472, 1479, 1479, 1488, 1488, 1499, 1512, 1518, 1523, 1543, 1593, 1595, 1651, 1739, 1747, 1754, 1791, 1830, 1838ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 2489,
            "range": "±59",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2460ms, Q3: 2519ms\nAll times: 2426, 2432, 2448, 2451, 2456, 2460, 2461, 2462, 2474, 2477, 2489, 2490, 2493, 2513, 2517, 2519, 2526, 2532, 2536, 2539ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 3173,
            "range": "±251",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3098ms, Q3: 3349ms\nAll times: 3076, 3081, 3089, 3092, 3093, 3098, 3099, 3111, 3126, 3129, 3173, 3180, 3187, 3219, 3285, 3349, 3478, 3508, 3879, 4604ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8f24b75550514c8c95d60fd2932a92b142f3bd3",
          "message": "Merge pull request #1359 from yamadashy/perf/overlap-security-processing-metrics\n\nperf(core): Overlap security check, file processing, and metrics with output generation",
          "timestamp": "2026-03-31T23:37:19+09:00",
          "tree_id": "d51c32ae3bb051cbab5da166b1ed2753ca9b7f8c",
          "url": "https://github.com/DongLung/repomix/commit/c8f24b75550514c8c95d60fd2932a92b142f3bd3"
        },
        "date": 1774995934626,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1339,
            "range": "±98",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1305ms, Q3: 1403ms\nAll times: 1273, 1277, 1292, 1299, 1303, 1304, 1304, 1305, 1308, 1316, 1316, 1322, 1325, 1329, 1332, 1339, 1355, 1389, 1389, 1393, 1402, 1403, 1403, 1415, 1450, 1455, 1456, 1510, 1526, 1526ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 2286,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2279ms, Q3: 2291ms\nAll times: 2255, 2259, 2265, 2271, 2272, 2279, 2281, 2282, 2284, 2285, 2286, 2286, 2286, 2287, 2288, 2291, 2294, 2333, 2624, 2731ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2745,
            "range": "±25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2728ms, Q3: 2753ms\nAll times: 2716, 2720, 2722, 2724, 2726, 2728, 2735, 2737, 2737, 2738, 2745, 2747, 2748, 2748, 2750, 2753, 2762, 2784, 2865, 2881ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d6e224a94df25c1bd06b23455296a70561266d8",
          "message": "Merge pull request #1356 from yamadashy/perf/cache-empty-dir-paths\n\nperf(core): Cache empty directory paths to avoid redundant file search",
          "timestamp": "2026-04-02T00:26:39+09:00",
          "tree_id": "9f39d41e3bdcf3870204b7a48ffc12e284484cde",
          "url": "https://github.com/DongLung/repomix/commit/9d6e224a94df25c1bd06b23455296a70561266d8"
        },
        "date": 1775082435765,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1345,
            "range": "±221",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1254ms, Q3: 1475ms\nAll times: 1224, 1234, 1242, 1242, 1246, 1249, 1253, 1254, 1273, 1284, 1317, 1320, 1324, 1327, 1335, 1345, 1350, 1358, 1371, 1392, 1435, 1444, 1475, 1504, 1510, 1576, 1613, 1676, 1776, 1973ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 2184,
            "range": "±31",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2174ms, Q3: 2205ms\nAll times: 2140, 2158, 2159, 2168, 2171, 2174, 2178, 2181, 2181, 2183, 2184, 2187, 2188, 2188, 2200, 2205, 2212, 2215, 2223, 2265ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2608,
            "range": "±38",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2584ms, Q3: 2622ms\nAll times: 2559, 2568, 2574, 2577, 2583, 2584, 2585, 2600, 2601, 2602, 2608, 2610, 2613, 2619, 2621, 2622, 2629, 2640, 2647, 2677ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a16edefa163b84f007671ca64330a0f66757b63",
          "message": "Merge pull request #1380 from yamadashy/perf/batch-security-check-tasks\n\nperf(security): Batch security check tasks to reduce IPC overhead",
          "timestamp": "2026-04-04T00:56:53+09:00",
          "tree_id": "8f7ec3a0e4c7089a5894a97423abada05fca30a3",
          "url": "https://github.com/DongLung/repomix/commit/2a16edefa163b84f007671ca64330a0f66757b63"
        },
        "date": 1775255042971,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1290,
            "range": "±93",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1240ms, Q3: 1333ms\nAll times: 1167, 1168, 1176, 1190, 1201, 1223, 1231, 1240, 1241, 1260, 1268, 1272, 1277, 1280, 1280, 1290, 1292, 1293, 1298, 1299, 1303, 1314, 1333, 1367, 1379, 1498, 1516, 1574, 1624, 1854ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1992,
            "range": "±43",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1969ms, Q3: 2012ms\nAll times: 1930, 1933, 1961, 1962, 1964, 1969, 1977, 1978, 1980, 1991, 1992, 1992, 1996, 1999, 2001, 2012, 2024, 2031, 2058, 2058ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2471,
            "range": "±66",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2425ms, Q3: 2491ms\nAll times: 2382, 2396, 2405, 2414, 2419, 2425, 2427, 2435, 2441, 2454, 2471, 2474, 2477, 2484, 2487, 2491, 2507, 2518, 2570, 2877ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "208f492ef967a0c683ffe627089c3baf5f279128",
          "message": "Merge pull request #1394 from yamadashy/chore/remove-tower-sponsorship\n\nchore(sponsors): remove Tower sponsorship",
          "timestamp": "2026-04-05T01:09:52+09:00",
          "tree_id": "66c0283cea5cc8168a718a10870c4f3691c2d678",
          "url": "https://github.com/DongLung/repomix/commit/208f492ef967a0c683ffe627089c3baf5f279128"
        },
        "date": 1775341359864,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1371,
            "range": "±179",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1324ms, Q3: 1503ms\nAll times: 1266, 1275, 1295, 1297, 1299, 1306, 1317, 1324, 1325, 1337, 1342, 1347, 1350, 1358, 1359, 1371, 1386, 1389, 1413, 1449, 1449, 1450, 1503, 1516, 1567, 1582, 1585, 1633, 1673, 1946ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 2084,
            "range": "±31",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2069ms, Q3: 2100ms\nAll times: 2033, 2035, 2040, 2042, 2054, 2069, 2069, 2071, 2075, 2080, 2084, 2086, 2089, 2090, 2094, 2100, 2103, 2108, 2125, 2127ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2530,
            "range": "±51",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2494ms, Q3: 2545ms\nAll times: 2471, 2476, 2482, 2484, 2487, 2494, 2497, 2502, 2518, 2520, 2530, 2535, 2538, 2538, 2542, 2545, 2545, 2555, 2559, 2565ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "129cfbe9f587607e143de9f89f73226a5548f364",
          "message": "Merge pull request #1410 from yamadashy/perf/use-brotli-for-cache-compression\n\nperf(server): Switch cache compression from deflate to Brotli",
          "timestamp": "2026-04-06T02:16:48+09:00",
          "tree_id": "09b733d02acec7336e3f13eca2e60fea343ae642",
          "url": "https://github.com/DongLung/repomix/commit/129cfbe9f587607e143de9f89f73226a5548f364"
        },
        "date": 1775427762659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1164,
            "range": "±97",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1134ms, Q3: 1231ms\nAll times: 1099, 1117, 1126, 1127, 1127, 1128, 1133, 1134, 1134, 1136, 1137, 1142, 1146, 1152, 1162, 1164, 1177, 1179, 1191, 1194, 1194, 1221, 1231, 1237, 1253, 1255, 1298, 1325, 1419, 1476ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1869,
            "range": "±37",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1855ms, Q3: 1892ms\nAll times: 1834, 1837, 1838, 1851, 1852, 1855, 1859, 1864, 1864, 1866, 1869, 1873, 1877, 1885, 1890, 1892, 1895, 1897, 1903, 1905ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2411,
            "range": "±37",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2397ms, Q3: 2434ms\nAll times: 2371, 2379, 2385, 2386, 2394, 2397, 2400, 2401, 2406, 2411, 2411, 2415, 2419, 2426, 2430, 2434, 2438, 2451, 2453, 2471ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a645d86637bab9cb670a7a297944039384000f5",
          "message": "Merge pull request #1425 from yamadashy/chore/improve-claude-md\n\nchore(agents): Improve CLAUDE.md clarity and conciseness",
          "timestamp": "2026-04-06T23:24:46+09:00",
          "tree_id": "bc3d4c5050625f199762755f04bc43ac27f3f858",
          "url": "https://github.com/DongLung/repomix/commit/6a645d86637bab9cb670a7a297944039384000f5"
        },
        "date": 1775514375168,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1217,
            "range": "±98",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1190ms, Q3: 1288ms\nAll times: 1150, 1176, 1176, 1178, 1180, 1182, 1185, 1190, 1193, 1193, 1194, 1198, 1199, 1205, 1211, 1217, 1217, 1238, 1246, 1249, 1262, 1278, 1288, 1301, 1316, 1345, 1395, 1402, 1402, 1435ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1884,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1877ms, Q3: 1896ms\nAll times: 1843, 1854, 1860, 1871, 1872, 1877, 1881, 1881, 1882, 1882, 1884, 1884, 1884, 1886, 1891, 1896, 1899, 1906, 1910, 1922ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2480,
            "range": "±53",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2460ms, Q3: 2513ms\nAll times: 2420, 2435, 2439, 2453, 2453, 2460, 2465, 2471, 2479, 2479, 2480, 2485, 2488, 2496, 2504, 2513, 2539, 2543, 2564, 2659ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eafa70a7ca875f6737a86349397d3233c2d9fa13",
          "message": "Merge pull request #1430 from yamadashy/dependabot/npm_and_yarn/npm_and_yarn-8578f1e909\n\nchore(deps): Bump the npm_and_yarn group across 3 directories with 3 updates",
          "timestamp": "2026-04-08T22:37:37+09:00",
          "tree_id": "3d87db94a20a0f2feff45bacc1f036810046d91c",
          "url": "https://github.com/DongLung/repomix/commit/eafa70a7ca875f6737a86349397d3233c2d9fa13"
        },
        "date": 1775687397406,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 2538,
            "range": "±492",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2317ms, Q3: 2809ms\nAll times: 2134, 2162, 2198, 2229, 2236, 2251, 2284, 2317, 2337, 2341, 2364, 2388, 2389, 2406, 2452, 2538, 2556, 2558, 2579, 2713, 2766, 2778, 2809, 2829, 2836, 2865, 2876, 2922, 3166, 3885ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1788,
            "range": "±40",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1764ms, Q3: 1804ms\nAll times: 1735, 1737, 1759, 1760, 1764, 1764, 1768, 1773, 1774, 1785, 1788, 1789, 1795, 1799, 1800, 1804, 1805, 1831, 1835, 1885ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2250,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 19 runs\nQ1: 2228ms, Q3: 2263ms\nAll times: 2189, 2221, 2223, 2226, 2228, 2241, 2244, 2244, 2246, 2250, 2251, 2251, 2258, 2261, 2263, 2264, 2270, 2273, 2294ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c05836ac8442587ce16dd21a5dd15d4848277052",
          "message": "Merge pull request #1455 from yamadashy/fix/codecov-badge-token\n\ndocs(readme): Fix Codecov badge token",
          "timestamp": "2026-04-11T19:46:51+09:00",
          "tree_id": "aa9e743ad7e9c905a1d1981714aeb535d54893e6",
          "url": "https://github.com/DongLung/repomix/commit/c05836ac8442587ce16dd21a5dd15d4848277052"
        },
        "date": 1775946222725,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1203,
            "range": "±190",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1161ms, Q3: 1351ms\nAll times: 1095, 1133, 1141, 1150, 1157, 1159, 1160, 1161, 1162, 1164, 1175, 1180, 1183, 1183, 1183, 1203, 1205, 1209, 1225, 1257, 1266, 1266, 1351, 1383, 1385, 1389, 1402, 1403, 1428, 1532ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1882,
            "range": "±44",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1857ms, Q3: 1901ms\nAll times: 1839, 1843, 1844, 1853, 1854, 1857, 1858, 1865, 1869, 1875, 1882, 1891, 1894, 1895, 1898, 1901, 1904, 1923, 1935, 1978ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2384,
            "range": "±219",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2311ms, Q3: 2530ms\nAll times: 2245, 2289, 2298, 2298, 2310, 2311, 2326, 2340, 2348, 2354, 2384, 2426, 2486, 2508, 2514, 2530, 2608, 2623, 2881, 3174ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4c356f73251746c2cc3edcc68dbe19204aa1e950",
          "message": "Merge pull request #1457 from yamadashy/perf/fast-output-tokenization\n\nperf(core): Skip redundant full-output tokenization via wrapper-extraction fast path (-13.2%)",
          "timestamp": "2026-04-13T00:20:10+09:00",
          "tree_id": "905174e4806045dbff1efb20decd1259331b2189",
          "url": "https://github.com/DongLung/repomix/commit/4c356f73251746c2cc3edcc68dbe19204aa1e950"
        },
        "date": 1776032572077,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1105,
            "range": "±141",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1042ms, Q3: 1183ms\nAll times: 988, 997, 1004, 1016, 1020, 1022, 1037, 1042, 1082, 1083, 1085, 1086, 1091, 1094, 1099, 1105, 1111, 1124, 1125, 1148, 1149, 1158, 1183, 1204, 1207, 1244, 1253, 1258, 1268, 1273ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1606,
            "range": "±54",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1571ms, Q3: 1625ms\nAll times: 1546, 1551, 1553, 1556, 1564, 1571, 1573, 1594, 1596, 1603, 1606, 1612, 1619, 1619, 1620, 1625, 1639, 1643, 1661, 1663ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2080,
            "range": "±146",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2011ms, Q3: 2157ms\nAll times: 1986, 1994, 2005, 2010, 2011, 2011, 2041, 2061, 2062, 2076, 2080, 2088, 2089, 2100, 2110, 2157, 2262, 2266, 2282, 2332ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c01d6951c6494ef226637bb83d5c70cd7e0716f",
          "message": "Merge pull request #1467 from yamadashy/perf/prefetch-sort-data\n\nperf(core): Prefetch git sort data to overlap with file search and collection",
          "timestamp": "2026-04-15T00:41:41+09:00",
          "tree_id": "cba49da97f353c479f12fcb5d8418cbefe43c759",
          "url": "https://github.com/DongLung/repomix/commit/1c01d6951c6494ef226637bb83d5c70cd7e0716f"
        },
        "date": 1776205924731,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1254,
            "range": "±136",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1180ms, Q3: 1316ms\nAll times: 919, 930, 1031, 1047, 1131, 1138, 1172, 1180, 1182, 1201, 1202, 1213, 1230, 1230, 1235, 1254, 1272, 1274, 1281, 1283, 1306, 1310, 1316, 1326, 1332, 1334, 1340, 1391, 1394, 1419ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1601,
            "range": "±54",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1575ms, Q3: 1629ms\nAll times: 1552, 1565, 1569, 1574, 1574, 1575, 1575, 1577, 1578, 1587, 1601, 1602, 1611, 1617, 1624, 1629, 1631, 1654, 1665, 1676ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2553,
            "range": "±49",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2512ms, Q3: 2561ms\nAll times: 2423, 2494, 2504, 2504, 2506, 2512, 2526, 2537, 2539, 2548, 2553, 2555, 2557, 2560, 2560, 2561, 2576, 2579, 2607, 2848ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c55528df3718b5adb0952da0a72efcb7772cc482",
          "message": "Merge pull request #1469 from yamadashy/perf/reduce-module-overhead\n\nperf(core): Remove redundant minimatch and parallelize wrapper tokenization",
          "timestamp": "2026-04-15T22:24:43+09:00",
          "tree_id": "435703feb2ba6845db791f74a54749dcaf047bb4",
          "url": "https://github.com/DongLung/repomix/commit/c55528df3718b5adb0952da0a72efcb7772cc482"
        },
        "date": 1776292249295,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 905,
            "range": "±85",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 896ms, Q3: 981ms\nAll times: 870, 872, 885, 887, 891, 895, 895, 896, 896, 901, 901, 903, 903, 905, 905, 905, 912, 919, 939, 940, 945, 957, 981, 987, 998, 1006, 1018, 1107, 1115, 1124ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1421,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1409ms, Q3: 1432ms\nAll times: 1401, 1402, 1403, 1404, 1407, 1409, 1410, 1411, 1412, 1414, 1421, 1423, 1429, 1430, 1431, 1432, 1433, 1438, 1453, 1464ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2012,
            "range": "±46",
            "unit": "ms",
            "extra": "Median of 19 runs\nQ1: 1989ms, Q3: 2035ms\nAll times: 1958, 1962, 1983, 1983, 1989, 1992, 1994, 1996, 2005, 2012, 2012, 2014, 2028, 2031, 2035, 2043, 2059, 2800, 4332ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2de8219ecf8a2283b38883aeffc38da980a588f",
          "message": "Merge pull request #1493 from yamadashy/feat/observability-phase2\n\nfeat(server): Log pack options and validation reject reasons",
          "timestamp": "2026-04-18T23:17:47+09:00",
          "tree_id": "e643bd20dca6c1428c334812f554f5e42269ab71",
          "url": "https://github.com/DongLung/repomix/commit/f2de8219ecf8a2283b38883aeffc38da980a588f"
        },
        "date": 1776551005760,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1449,
            "range": "±388",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1267ms, Q3: 1655ms\nAll times: 1022, 1044, 1063, 1135, 1177, 1222, 1231, 1267, 1276, 1290, 1299, 1343, 1406, 1431, 1442, 1449, 1490, 1490, 1514, 1578, 1609, 1625, 1655, 1663, 1722, 1778, 1790, 2034, 2036, 2069ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1624,
            "range": "±25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1614ms, Q3: 1639ms\nAll times: 1580, 1594, 1601, 1605, 1609, 1614, 1615, 1618, 1619, 1622, 1624, 1627, 1635, 1637, 1638, 1639, 1639, 1645, 1652, 1652ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1918,
            "range": "±37",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1895ms, Q3: 1932ms\nAll times: 1883, 1886, 1891, 1892, 1893, 1895, 1896, 1898, 1908, 1910, 1918, 1923, 1924, 1929, 1929, 1932, 1933, 1936, 1942, 1945ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6dc0b0d446074771f9a1f1f7e2cffbac470dc137",
          "message": "Merge pull request #1497 from yamadashy/refactor/website-server-valibot\n\nrefactor(server): Migrate request validation from zod to valibot",
          "timestamp": "2026-04-19T22:46:59+09:00",
          "tree_id": "189208a3ecb34e596c518fe9bedd60c7d1f9305c",
          "url": "https://github.com/DongLung/repomix/commit/6dc0b0d446074771f9a1f1f7e2cffbac470dc137"
        },
        "date": 1776637404913,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 911,
            "range": "±90",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 877ms, Q3: 967ms\nAll times: 861, 863, 864, 871, 874, 875, 877, 877, 880, 881, 883, 892, 901, 902, 910, 911, 925, 934, 934, 943, 946, 948, 967, 973, 997, 1014, 1028, 1035, 1079, 1325ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1558,
            "range": "±66",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1515ms, Q3: 1581ms\nAll times: 1476, 1488, 1493, 1512, 1513, 1515, 1538, 1556, 1557, 1558, 1558, 1558, 1563, 1571, 1575, 1581, 1586, 1595, 1602, 1610ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1865,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1858ms, Q3: 1893ms\nAll times: 1844, 1845, 1846, 1849, 1853, 1858, 1858, 1864, 1865, 1865, 1865, 1868, 1870, 1886, 1888, 1893, 1898, 1903, 1915, 1916ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "99ea7d2de7a5730498cac249c70f520e485cd92a",
          "message": "Merge pull request #1505 from yamadashy/chore/temp-disable-website-auto-pack\n\nchore(website): Temporarily disable auto-pack on repo query param",
          "timestamp": "2026-04-24T00:44:21+09:00",
          "tree_id": "87a8740ca2718ea06aada55e42ae49584c201325",
          "url": "https://github.com/DongLung/repomix/commit/99ea7d2de7a5730498cac249c70f520e485cd92a"
        },
        "date": 1776983441798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1212,
            "range": "±236",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1055ms, Q3: 1291ms\nAll times: 946, 952, 968, 970, 1008, 1034, 1053, 1055, 1055, 1097, 1128, 1134, 1163, 1167, 1204, 1212, 1215, 1230, 1245, 1252, 1269, 1286, 1291, 1312, 1312, 1337, 1370, 1405, 1419, 1460ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1478,
            "range": "±33",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1467ms, Q3: 1500ms\nAll times: 1460, 1461, 1466, 1466, 1466, 1467, 1468, 1471, 1473, 1477, 1478, 1481, 1481, 1492, 1496, 1500, 1504, 1516, 1517, 1520ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1859,
            "range": "±40",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1843ms, Q3: 1883ms\nAll times: 1814, 1815, 1827, 1828, 1842, 1843, 1844, 1856, 1857, 1858, 1859, 1866, 1867, 1872, 1877, 1883, 1908, 1926, 2085, 2126ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3ea06cb1080fa18ad421b4886f7e5deba06998cb",
          "message": "Merge pull request #1513 from yamadashy/dependabot/npm_and_yarn/browser/npm_and_yarn-87d6b5a2fd\n\nchore(deps): Bump the npm_and_yarn group across 2 directories with 1 update",
          "timestamp": "2026-04-25T20:07:33+09:00",
          "tree_id": "d387086ba4496e01b616543a304cfa0fd133a83f",
          "url": "https://github.com/DongLung/repomix/commit/3ea06cb1080fa18ad421b4886f7e5deba06998cb"
        },
        "date": 1777155828962,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 995,
            "range": "±111",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 958ms, Q3: 1069ms\nAll times: 866, 879, 879, 889, 950, 950, 952, 958, 961, 968, 982, 985, 987, 993, 994, 995, 998, 999, 999, 1000, 1013, 1033, 1069, 1109, 1114, 1185, 1193, 1208, 1304, 1500ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1515,
            "range": "±33",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1498ms, Q3: 1531ms\nAll times: 1459, 1480, 1482, 1487, 1487, 1498, 1500, 1502, 1503, 1508, 1515, 1516, 1521, 1527, 1527, 1531, 1535, 1575, 1587, 1590ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1919,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 19 runs\nQ1: 1899ms, Q3: 1931ms\nAll times: 1894, 1899, 1899, 1899, 1899, 1904, 1905, 1907, 1913, 1919, 1924, 1927, 1931, 1931, 1931, 1936, 1938, 1947, 1953ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "committer": {
            "email": "koukun0120@gmail.com",
            "name": "Kazuki Yamada",
            "username": "yamadashy"
          },
          "distinct": true,
          "id": "7dfd2b96657cc88ff60b8ec1fd88b467aa1f8aba",
          "message": "1.14.0",
          "timestamp": "2026-04-26T23:04:36+09:00",
          "tree_id": "32caaa33ce128e019313d6503d78fe49367f33c5",
          "url": "https://github.com/DongLung/repomix/commit/7dfd2b96657cc88ff60b8ec1fd88b467aa1f8aba"
        },
        "date": 1777242336557,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1728,
            "range": "±154",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1627ms, Q3: 1781ms\nAll times: 1287, 1476, 1545, 1558, 1576, 1602, 1611, 1627, 1636, 1643, 1668, 1682, 1687, 1694, 1716, 1728, 1734, 1738, 1740, 1745, 1745, 1756, 1781, 1814, 1836, 1871, 1883, 1910, 1962, 2027ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1444,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1432ms, Q3: 1461ms\nAll times: 1401, 1408, 1409, 1414, 1416, 1432, 1435, 1436, 1437, 1442, 1444, 1445, 1445, 1445, 1449, 1461, 1488, 1500, 1511, 1520ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 2258,
            "range": "±311",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2069ms, Q3: 2380ms\nAll times: 1778, 1787, 1798, 1801, 1835, 2069, 2214, 2223, 2231, 2252, 2258, 2274, 2277, 2341, 2363, 2380, 2386, 2418, 2419, 3063ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01dc21737fd4531eddb204ccb7e3cf28d188e043",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-04-30T06:33:46+08:00",
          "tree_id": "5a02c96a3f72c02f459aaf39b1f5b2e46979fb50",
          "url": "https://github.com/DongLung/repomix/commit/01dc21737fd4531eddb204ccb7e3cf28d188e043"
        },
        "date": 1777502239878,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1092,
            "range": "±198",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 969ms, Q3: 1167ms\nAll times: 847, 877, 878, 881, 891, 930, 967, 969, 976, 989, 990, 1013, 1030, 1044, 1084, 1092, 1094, 1132, 1143, 1143, 1158, 1162, 1167, 1178, 1183, 1193, 1209, 1267, 1276, 1298ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1364,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1348ms, Q3: 1376ms\nAll times: 1335, 1336, 1344, 1345, 1347, 1348, 1357, 1357, 1360, 1362, 1364, 1368, 1372, 1375, 1375, 1376, 1380, 1382, 1383, 1392ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1974,
            "range": "±97",
            "unit": "ms",
            "extra": "Median of 19 runs\nQ1: 1930ms, Q3: 2027ms\nAll times: 1879, 1892, 1913, 1928, 1930, 1947, 1951, 1959, 1968, 1974, 1979, 1980, 1997, 2023, 2027, 2059, 2116, 2122, 2411ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6764017b953fe08105e58e864aa2303eca1e511b",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-01T06:32:08+08:00",
          "tree_id": "d94fd2a6bab89f43b201cc6132c3dc7ddf64894c",
          "url": "https://github.com/DongLung/repomix/commit/6764017b953fe08105e58e864aa2303eca1e511b"
        },
        "date": 1777588556463,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 940,
            "range": "±73",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 889ms, Q3: 962ms\nAll times: 845, 851, 852, 874, 875, 881, 886, 889, 891, 900, 901, 911, 930, 930, 935, 940, 940, 941, 942, 953, 959, 960, 962, 963, 981, 1040, 1087, 1126, 1153, 1180ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1374,
            "range": "±34",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1357ms, Q3: 1391ms\nAll times: 1322, 1338, 1350, 1353, 1354, 1357, 1362, 1365, 1368, 1373, 1374, 1375, 1376, 1383, 1384, 1391, 1392, 1403, 1417, 1479ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1598,
            "range": "±30",
            "unit": "ms",
            "extra": "Median of 19 runs\nQ1: 1590ms, Q3: 1620ms\nAll times: 1569, 1575, 1581, 1589, 1590, 1592, 1595, 1596, 1596, 1598, 1603, 1605, 1614, 1619, 1620, 1708, 1734, 1885, 2014ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "69eb0c0e29c24b000d99602d33db23c84eeed2f7",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-03T06:24:36+08:00",
          "tree_id": "cec232e9ea931e5c5d231658a2539748d1da30ed",
          "url": "https://github.com/DongLung/repomix/commit/69eb0c0e29c24b000d99602d33db23c84eeed2f7"
        },
        "date": 1777760794612,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 848,
            "range": "±90",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 823ms, Q3: 913ms\nAll times: 794, 805, 813, 813, 815, 816, 823, 823, 825, 830, 833, 839, 840, 842, 844, 848, 862, 876, 880, 881, 894, 895, 913, 920, 921, 928, 947, 996, 1004, 1026ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1382,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1372ms, Q3: 1393ms\nAll times: 1351, 1357, 1361, 1365, 1370, 1372, 1374, 1377, 1378, 1378, 1382, 1385, 1385, 1386, 1393, 1393, 1405, 1412, 1423, 1425ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1860,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1851ms, Q3: 1874ms\nAll times: 1834, 1836, 1839, 1847, 1850, 1851, 1851, 1852, 1854, 1858, 1860, 1861, 1869, 1870, 1874, 1874, 1878, 1882, 1924, 1928ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4ced52d5b4773454b9f63c41cf1bac17f0748d6",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-04T06:25:15+08:00",
          "tree_id": "ff7d3e72fd1dbf6e16b1f90f21de4e6b1b3af93f",
          "url": "https://github.com/DongLung/repomix/commit/f4ced52d5b4773454b9f63c41cf1bac17f0748d6"
        },
        "date": 1777847460189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 7515,
            "range": "±1103",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 6845ms, Q3: 7948ms\nAll times: 6185, 6365, 6495, 6570, 6607, 6735, 6764, 6845, 6943, 6966, 7149, 7297, 7354, 7388, 7456, 7515, 7609, 7624, 7726, 7753, 7766, 7872, 7948, 8019, 8094, 8211, 8222, 8365, 8452, 8667ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 4402,
            "range": "±384",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 4054ms, Q3: 4438ms\nAll times: 4011, 4023, 4034, 4038, 4048, 4054, 4070, 4084, 4086, 4369, 4402, 4408, 4421, 4434, 4434, 4438, 4445, 4449, 4454, 4477ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1845,
            "range": "±65",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1820ms, Q3: 1885ms\nAll times: 1804, 1806, 1808, 1814, 1818, 1820, 1823, 1828, 1829, 1837, 1845, 1846, 1848, 1866, 1880, 1885, 1891, 1907, 1934, 1937ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "395b520db2bf8492c8324ccd9e5cf87108fc77c8",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-06T06:32:58+08:00",
          "tree_id": "b25fd0248c063a34531eb527e54ded121bab5208",
          "url": "https://github.com/DongLung/repomix/commit/395b520db2bf8492c8324ccd9e5cf87108fc77c8"
        },
        "date": 1778020776286,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1198,
            "range": "±115",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1161ms, Q3: 1276ms\nAll times: 972, 1067, 1079, 1118, 1121, 1156, 1158, 1161, 1162, 1163, 1181, 1190, 1193, 1194, 1196, 1198, 1201, 1232, 1235, 1242, 1250, 1259, 1276, 1279, 1304, 1313, 1380, 1440, 1446, 1562ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1393,
            "range": "±33",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1380ms, Q3: 1413ms\nAll times: 1365, 1368, 1373, 1378, 1379, 1380, 1383, 1388, 1390, 1393, 1393, 1394, 1394, 1397, 1401, 1413, 1423, 1425, 1443, 1449ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1818,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1815ms, Q3: 1839ms\nAll times: 1769, 1798, 1807, 1813, 1814, 1815, 1816, 1817, 1817, 1818, 1818, 1827, 1829, 1831, 1838, 1839, 1855, 1860, 1862, 1874ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef7fea00115ed3610cba087eb172a08f8fde91b8",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-07T06:29:12+08:00",
          "tree_id": "01b750aa212658cce3cbc004558584657d90cd08",
          "url": "https://github.com/DongLung/repomix/commit/ef7fea00115ed3610cba087eb172a08f8fde91b8"
        },
        "date": 1778106829224,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1534,
            "range": "±191",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1447ms, Q3: 1638ms\nAll times: 1183, 1231, 1302, 1386, 1415, 1415, 1421, 1447, 1453, 1455, 1468, 1479, 1483, 1512, 1530, 1534, 1554, 1562, 1569, 1577, 1599, 1616, 1638, 1685, 1688, 1694, 1872, 1890, 1907, 2457ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1427,
            "range": "±40",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1415ms, Q3: 1455ms\nAll times: 1399, 1401, 1405, 1409, 1415, 1415, 1421, 1421, 1423, 1425, 1427, 1427, 1438, 1438, 1446, 1455, 1475, 1479, 1502, 1541ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1780,
            "range": "±34",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1771ms, Q3: 1805ms\nAll times: 1746, 1747, 1749, 1763, 1769, 1771, 1772, 1772, 1776, 1777, 1780, 1798, 1802, 1803, 1805, 1805, 1810, 1818, 1819, 1830ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "998cb4fff239238d091949290b71f23222b29820",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-10T06:26:45+08:00",
          "tree_id": "0500dfca24e09dcac988d9f24bcb2dbf49f1c6e4",
          "url": "https://github.com/DongLung/repomix/commit/998cb4fff239238d091949290b71f23222b29820"
        },
        "date": 1778365746475,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 828,
            "range": "±30",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 820ms, Q3: 850ms\nAll times: 803, 803, 813, 814, 814, 814, 815, 820, 821, 821, 825, 825, 826, 826, 827, 828, 831, 837, 842, 843, 846, 849, 850, 859, 867, 893, 904, 953, 975, 980ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1335,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1318ms, Q3: 1346ms\nAll times: 1308, 1313, 1314, 1315, 1317, 1318, 1320, 1321, 1325, 1328, 1335, 1341, 1343, 1343, 1346, 1346, 1347, 1358, 1363, 1387ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1744,
            "range": "±33",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1724ms, Q3: 1757ms\nAll times: 1710, 1718, 1718, 1719, 1723, 1724, 1729, 1740, 1743, 1744, 1744, 1748, 1749, 1750, 1755, 1757, 1764, 1769, 1774, 1783ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eda465237e27e3b1b9b0a64ddd93b6d244988580",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-11T06:28:52+08:00",
          "tree_id": "3127d54a54fa0cc20c2cb0cea6dcef6c29f97d4d",
          "url": "https://github.com/DongLung/repomix/commit/eda465237e27e3b1b9b0a64ddd93b6d244988580"
        },
        "date": 1778452308454,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 815,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 805ms, Q3: 828ms\nAll times: 786, 791, 798, 802, 803, 804, 805, 805, 810, 810, 811, 811, 813, 814, 815, 815, 818, 818, 819, 820, 820, 826, 828, 828, 833, 834, 834, 843, 844, 1138ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1420,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1410ms, Q3: 1431ms\nAll times: 1381, 1386, 1399, 1400, 1402, 1410, 1413, 1414, 1416, 1418, 1420, 1421, 1423, 1424, 1424, 1431, 1435, 1454, 1460, 1468ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1786,
            "range": "±36",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1779ms, Q3: 1815ms\nAll times: 1752, 1754, 1757, 1769, 1772, 1779, 1781, 1785, 1786, 1786, 1786, 1791, 1797, 1812, 1813, 1815, 1818, 1818, 1819, 1834ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b09099522d8457fd39dd555e63c7ce4fd8ee9053",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-17T06:28:14+08:00",
          "tree_id": "09d215cfa38e00f25452cad23e714a3a6a71ef5d",
          "url": "https://github.com/DongLung/repomix/commit/b09099522d8457fd39dd555e63c7ce4fd8ee9053"
        },
        "date": 1778970670117,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 781,
            "range": "±161",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 696ms, Q3: 857ms\nAll times: 595, 628, 642, 661, 668, 676, 677, 696, 706, 716, 729, 731, 734, 735, 750, 781, 787, 810, 816, 820, 825, 833, 857, 869, 883, 899, 901, 964, 967, 1014ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 738,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 729ms, Q3: 748ms\nAll times: 719, 721, 722, 726, 729, 729, 732, 733, 734, 734, 738, 739, 739, 741, 743, 748, 749, 753, 758, 808ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1240,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1236ms, Q3: 1252ms\nAll times: 1218, 1228, 1228, 1231, 1232, 1236, 1236, 1238, 1239, 1240, 1240, 1244, 1246, 1247, 1248, 1252, 1257, 1261, 1265, 1278ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4cb609fca78f5879543d7eb86c6e8b4607a3194b",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-22T06:41:52+08:00",
          "tree_id": "546861c642c4b824ae7cd45fa1b806ecbe62a351",
          "url": "https://github.com/DongLung/repomix/commit/4cb609fca78f5879543d7eb86c6e8b4607a3194b"
        },
        "date": 1779403520782,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 458,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 449ms, Q3: 473ms\nAll times: 440, 442, 445, 447, 448, 448, 448, 449, 450, 451, 452, 452, 456, 456, 457, 458, 461, 462, 463, 465, 470, 471, 473, 482, 485, 495, 497, 568, 593, 635ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 739,
            "range": "±64",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 723ms, Q3: 787ms\nAll times: 713, 713, 713, 716, 719, 723, 724, 727, 735, 736, 739, 740, 743, 745, 765, 787, 830, 835, 843, 848ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1057,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1044ms, Q3: 1072ms\nAll times: 1032, 1040, 1042, 1042, 1044, 1044, 1046, 1046, 1047, 1050, 1057, 1061, 1068, 1070, 1071, 1072, 1075, 1076, 1081, 1120ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4639eb6859754de4b40761cb065be0b68dd3d17",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-25T06:32:41+08:00",
          "tree_id": "adeca105d532dbb3b400a85779e37cc3bb102bec",
          "url": "https://github.com/DongLung/repomix/commit/f4639eb6859754de4b40761cb065be0b68dd3d17"
        },
        "date": 1779662100327,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 464,
            "range": "±95",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 440ms, Q3: 535ms\nAll times: 427, 433, 434, 435, 436, 437, 439, 440, 441, 441, 445, 448, 451, 455, 463, 464, 467, 470, 470, 479, 489, 511, 535, 542, 545, 549, 571, 626, 679, 803ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 780,
            "range": "±37",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 763ms, Q3: 800ms\nAll times: 755, 756, 758, 761, 763, 763, 770, 772, 779, 779, 780, 782, 786, 789, 791, 800, 801, 802, 804, 805ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1147,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1138ms, Q3: 1152ms\nAll times: 1108, 1113, 1127, 1133, 1135, 1138, 1140, 1142, 1142, 1146, 1147, 1148, 1149, 1149, 1150, 1152, 1159, 1159, 1170, 1179ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c99f1a946d16d820d5415ef11ab0aba3efb85d1",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-26T06:34:42+08:00",
          "tree_id": "e82b0c850042b780859aa9443932a14fa2b43ddf",
          "url": "https://github.com/DongLung/repomix/commit/8c99f1a946d16d820d5415ef11ab0aba3efb85d1"
        },
        "date": 1779748642394,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 463,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 449ms, Q3: 472ms\nAll times: 442, 442, 444, 445, 447, 448, 449, 449, 449, 452, 452, 457, 458, 458, 460, 463, 467, 468, 469, 471, 471, 472, 472, 477, 480, 482, 485, 488, 492, 501ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 771,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 762ms, Q3: 785ms\nAll times: 751, 752, 756, 759, 761, 762, 763, 763, 763, 764, 771, 772, 774, 782, 785, 785, 786, 787, 787, 803ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1057,
            "range": "±25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1041ms, Q3: 1066ms\nAll times: 1031, 1032, 1032, 1035, 1040, 1041, 1043, 1045, 1047, 1055, 1057, 1058, 1060, 1063, 1065, 1066, 1066, 1067, 1067, 1122ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44ab3e6b1886a174c40c8aa968e311d45d3ddabf",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-27T06:40:56+08:00",
          "tree_id": "2f42c3a6896c51d9050505e043ff4ee4561699a0",
          "url": "https://github.com/DongLung/repomix/commit/44ab3e6b1886a174c40c8aa968e311d45d3ddabf"
        },
        "date": 1779835369307,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 440,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 436ms, Q3: 459ms\nAll times: 428, 429, 429, 433, 433, 435, 435, 436, 436, 437, 437, 437, 437, 438, 438, 440, 442, 443, 443, 444, 453, 454, 459, 460, 472, 476, 489, 494, 501, 527ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 774,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 761ms, Q3: 781ms\nAll times: 749, 750, 756, 758, 758, 761, 765, 765, 766, 770, 774, 774, 777, 777, 778, 781, 786, 788, 788, 788ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1116,
            "range": "±72",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1098ms, Q3: 1170ms\nAll times: 1088, 1093, 1094, 1095, 1097, 1098, 1102, 1102, 1102, 1113, 1116, 1120, 1157, 1166, 1168, 1170, 1232, 1317, 1342, 1369ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01749d94da4066aa7b814f4b9b6dee42ef199881",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-28T06:47:12+08:00",
          "tree_id": "c96b5d33a4f6312deefd2f54153a57951ada19ec",
          "url": "https://github.com/DongLung/repomix/commit/01749d94da4066aa7b814f4b9b6dee42ef199881"
        },
        "date": 1779922164022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 864,
            "range": "±99",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 804ms, Q3: 903ms\nAll times: 713, 719, 750, 765, 771, 798, 802, 804, 814, 818, 828, 829, 846, 856, 857, 864, 871, 873, 874, 883, 891, 892, 903, 904, 911, 911, 933, 972, 1070, 1108ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 630,
            "range": "±118",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 578ms, Q3: 696ms\nAll times: 558, 558, 569, 576, 576, 578, 583, 590, 593, 609, 630, 659, 685, 693, 694, 696, 701, 702, 720, 754ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 598,
            "range": "±8",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 593ms, Q3: 601ms\nAll times: 580, 587, 590, 590, 591, 593, 594, 595, 596, 598, 598, 598, 599, 600, 601, 601, 602, 607, 612, 618ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b08f9f62fd2ec0e6993aabad85035dba00334a5",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-05-31T06:33:13+08:00",
          "tree_id": "b1d6282aab3efc630ecb3ac4d250788aa2957021",
          "url": "https://github.com/DongLung/repomix/commit/0b08f9f62fd2ec0e6993aabad85035dba00334a5"
        },
        "date": 1780180517497,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 470,
            "range": "±27",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 463ms, Q3: 490ms\nAll times: 452, 456, 459, 460, 460, 460, 460, 463, 464, 464, 464, 465, 465, 466, 467, 470, 472, 476, 478, 479, 482, 485, 490, 497, 503, 505, 506, 510, 527, 575ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 799,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 796ms, Q3: 809ms\nAll times: 791, 792, 794, 795, 795, 796, 797, 798, 799, 799, 799, 801, 805, 806, 807, 809, 809, 811, 815, 822ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1147,
            "range": "±113",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1123ms, Q3: 1236ms\nAll times: 1096, 1109, 1115, 1119, 1121, 1123, 1139, 1142, 1142, 1144, 1147, 1159, 1162, 1165, 1231, 1236, 1262, 1291, 1295, 1311ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "397828612ba4c46d4dd98a3093ed8f7bdc800185",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-04T06:54:49+08:00",
          "tree_id": "a3a0d9d8a04400c366e50739b9f5cfd9d94e5466",
          "url": "https://github.com/DongLung/repomix/commit/397828612ba4c46d4dd98a3093ed8f7bdc800185"
        },
        "date": 1780527546215,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 638,
            "range": "±77",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 606ms, Q3: 683ms\nAll times: 534, 568, 586, 586, 592, 601, 605, 606, 608, 609, 621, 625, 630, 631, 638, 638, 642, 644, 648, 650, 659, 671, 683, 686, 698, 723, 748, 760, 800, 890ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 861,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 856ms, Q3: 873ms\nAll times: 839, 842, 846, 850, 856, 856, 858, 858, 859, 860, 861, 865, 871, 871, 872, 873, 874, 877, 879, 880ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1135,
            "range": "±41",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1111ms, Q3: 1152ms\nAll times: 1097, 1099, 1101, 1109, 1110, 1111, 1111, 1113, 1119, 1127, 1135, 1142, 1146, 1148, 1148, 1152, 1155, 1180, 1184, 1187ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41e62a42d99b0861ad0a6b88f79d0b2969e83e5b",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-06T06:38:13+08:00",
          "tree_id": "38e4ced9ab1fb4008cfba49300e440d5f6901de0",
          "url": "https://github.com/DongLung/repomix/commit/41e62a42d99b0861ad0a6b88f79d0b2969e83e5b"
        },
        "date": 1780699334929,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 489,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 482ms, Q3: 499ms\nAll times: 468, 471, 474, 478, 480, 480, 481, 482, 482, 483, 484, 485, 486, 487, 487, 489, 489, 490, 491, 493, 493, 497, 499, 500, 501, 505, 508, 512, 545, 547ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 841,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 836ms, Q3: 852ms\nAll times: 821, 828, 831, 831, 835, 836, 836, 837, 838, 840, 841, 847, 850, 851, 851, 852, 861, 864, 873, 877ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1150,
            "range": "±63",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1134ms, Q3: 1197ms\nAll times: 1100, 1125, 1130, 1132, 1133, 1134, 1140, 1142, 1145, 1149, 1150, 1150, 1158, 1160, 1163, 1197, 1203, 1205, 1461, 1630ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9dac3daf44deb4ffed9f46003c087b82a8f1c28",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-08T06:35:01+08:00",
          "tree_id": "0f9a330968372237c5335d0717c3b2158eb81bbe",
          "url": "https://github.com/DongLung/repomix/commit/d9dac3daf44deb4ffed9f46003c087b82a8f1c28"
        },
        "date": 1780871826158,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 495,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 483ms, Q3: 504ms\nAll times: 474, 475, 476, 478, 480, 481, 483, 483, 483, 486, 486, 487, 487, 488, 492, 495, 495, 498, 498, 499, 502, 503, 504, 504, 508, 508, 526, 534, 550, 561ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 843,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 834ms, Q3: 852ms\nAll times: 811, 828, 829, 831, 832, 834, 835, 838, 839, 840, 843, 844, 844, 846, 849, 852, 856, 861, 861, 878ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1212,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1202ms, Q3: 1219ms\nAll times: 1185, 1190, 1196, 1200, 1202, 1202, 1204, 1207, 1208, 1210, 1212, 1213, 1214, 1214, 1219, 1219, 1223, 1226, 1227, 1237ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab51cbc5e79f75b42e44c4d3688ab4301459d9e4",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-14T06:35:22+08:00",
          "tree_id": "ece2c7d7f1dbbd10ee344d655b360cf0649220b9",
          "url": "https://github.com/DongLung/repomix/commit/ab51cbc5e79f75b42e44c4d3688ab4301459d9e4"
        },
        "date": 1781390289722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 546,
            "range": "±107",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 507ms, Q3: 614ms\nAll times: 480, 491, 494, 498, 498, 501, 504, 507, 510, 512, 513, 515, 538, 539, 545, 546, 554, 564, 570, 571, 589, 596, 614, 651, 657, 688, 697, 736, 792, 799ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 762,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 756ms, Q3: 769ms\nAll times: 742, 749, 749, 751, 752, 756, 758, 760, 761, 761, 762, 762, 765, 765, 765, 769, 776, 778, 787, 868ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 678,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 673ms, Q3: 686ms\nAll times: 666, 669, 669, 672, 672, 673, 673, 674, 676, 677, 678, 678, 682, 683, 684, 686, 687, 687, 688, 709ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1d80dbf3eae197da084446e3f226980cadf299c",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-15T06:38:12+08:00",
          "tree_id": "ccf6bd0d6a35035a8f9f78612082ba91562e4a74",
          "url": "https://github.com/DongLung/repomix/commit/d1d80dbf3eae197da084446e3f226980cadf299c"
        },
        "date": 1781476899920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 483,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 478ms, Q3: 490ms\nAll times: 467, 469, 474, 475, 475, 475, 475, 478, 478, 478, 478, 479, 481, 482, 482, 483, 484, 484, 486, 486, 490, 490, 490, 499, 499, 501, 503, 518, 545, 578ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 810,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 803ms, Q3: 827ms\nAll times: 784, 787, 798, 799, 803, 803, 804, 806, 808, 809, 810, 810, 813, 820, 825, 827, 827, 834, 836, 861ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 837,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 817ms, Q3: 849ms\nAll times: 806, 807, 809, 811, 816, 817, 822, 830, 833, 837, 837, 837, 841, 841, 846, 849, 854, 856, 866, 877ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ee850f3c60625e8377cd4ff484c697310f6a0ec",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-18T06:47:48+08:00",
          "tree_id": "cdefc0641fa153bbef64c3f76568e7f8ed075223",
          "url": "https://github.com/DongLung/repomix/commit/1ee850f3c60625e8377cd4ff484c697310f6a0ec"
        },
        "date": 1781736640340,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 501,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 487ms, Q3: 509ms\nAll times: 472, 474, 480, 485, 485, 487, 487, 487, 488, 489, 489, 490, 491, 496, 497, 501, 501, 504, 504, 506, 507, 507, 509, 517, 518, 528, 534, 569, 596, 626ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 851,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 843ms, Q3: 858ms\nAll times: 821, 831, 832, 837, 839, 843, 843, 845, 849, 850, 851, 854, 855, 856, 857, 858, 865, 872, 876, 892ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1127,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1113ms, Q3: 1142ms\nAll times: 1096, 1102, 1107, 1108, 1108, 1113, 1117, 1118, 1121, 1122, 1127, 1128, 1129, 1130, 1133, 1142, 1143, 1146, 1148, 1152ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9842ef46ec16545506d203c37f8f3b98f0299cdf",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-19T06:50:49+08:00",
          "tree_id": "9bf73568e26cc5f0740cd3273ca86fc233183e7d",
          "url": "https://github.com/DongLung/repomix/commit/9842ef46ec16545506d203c37f8f3b98f0299cdf"
        },
        "date": 1781823340161,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 512,
            "range": "±33",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 504ms, Q3: 537ms\nAll times: 485, 490, 493, 500, 500, 502, 502, 504, 506, 507, 507, 507, 508, 511, 512, 512, 514, 519, 523, 523, 528, 530, 537, 541, 548, 549, 553, 556, 608, 626ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 860,
            "range": "±30",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 850ms, Q3: 880ms\nAll times: 831, 843, 844, 847, 849, 850, 850, 851, 855, 857, 860, 861, 874, 875, 877, 880, 883, 884, 895, 1179ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1160,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1153ms, Q3: 1165ms\nAll times: 1134, 1137, 1138, 1141, 1150, 1153, 1154, 1154, 1154, 1156, 1160, 1161, 1162, 1162, 1164, 1165, 1168, 1174, 1175, 1186ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bec64b70927cc17753d1923e6f9a9a957490ddb",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-21T06:38:07+08:00",
          "tree_id": "a3b242d39c68a8b54d4e585e796b54dd4fcd7215",
          "url": "https://github.com/DongLung/repomix/commit/5bec64b70927cc17753d1923e6f9a9a957490ddb"
        },
        "date": 1781995218300,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 553,
            "range": "±51",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 532ms, Q3: 583ms\nAll times: 498, 518, 520, 523, 523, 524, 527, 532, 534, 534, 539, 546, 546, 551, 552, 553, 564, 564, 566, 574, 575, 576, 583, 600, 602, 604, 619, 622, 636, 722ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 842,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 836ms, Q3: 849ms\nAll times: 820, 824, 826, 828, 829, 836, 837, 839, 841, 842, 842, 842, 847, 847, 848, 849, 855, 856, 863, 906ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1133,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1123ms, Q3: 1145ms\nAll times: 1097, 1105, 1110, 1116, 1119, 1123, 1126, 1126, 1127, 1128, 1133, 1138, 1139, 1143, 1145, 1145, 1146, 1153, 1168, 1183ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7db64f503ae265dbd8b1cbf0b31c24c5fc5a0f09",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-22T06:38:12+08:00",
          "tree_id": "912dc1acf2d96ef0ce452465fe8818ad2ab58688",
          "url": "https://github.com/DongLung/repomix/commit/7db64f503ae265dbd8b1cbf0b31c24c5fc5a0f09"
        },
        "date": 1782081760809,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 503,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 497ms, Q3: 514ms\nAll times: 485, 487, 488, 488, 490, 493, 496, 497, 497, 497, 499, 499, 500, 501, 501, 503, 504, 506, 508, 509, 509, 511, 514, 516, 517, 518, 522, 523, 525, 575ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 904,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 893ms, Q3: 916ms\nAll times: 868, 882, 886, 888, 891, 893, 900, 901, 903, 903, 904, 904, 907, 909, 909, 916, 922, 927, 951, 1054ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1239,
            "range": "±36",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1231ms, Q3: 1267ms\nAll times: 1203, 1213, 1215, 1220, 1229, 1231, 1231, 1233, 1234, 1237, 1239, 1242, 1244, 1254, 1260, 1267, 1295, 1296, 1654, 2212ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46d032de0ca4537c05c41ae60f91094859090f21",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-28T06:35:01+08:00",
          "tree_id": "532d0ad17d9ba066d929e4cc3757ef33ee9f4d42",
          "url": "https://github.com/DongLung/repomix/commit/46d032de0ca4537c05c41ae60f91094859090f21"
        },
        "date": 1782599886252,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 698,
            "range": "±106",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 635ms, Q3: 741ms\nAll times: 569, 596, 608, 615, 621, 630, 633, 635, 641, 642, 653, 661, 661, 683, 684, 698, 699, 709, 729, 730, 734, 736, 741, 757, 757, 797, 828, 842, 866, 999ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 879,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 872ms, Q3: 886ms\nAll times: 857, 858, 859, 865, 867, 872, 873, 875, 876, 879, 879, 880, 880, 881, 881, 886, 887, 890, 893, 929ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1251,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1236ms, Q3: 1268ms\nAll times: 1198, 1218, 1223, 1234, 1236, 1236, 1240, 1244, 1246, 1246, 1251, 1252, 1258, 1261, 1265, 1268, 1270, 1273, 1283, 1285ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3941ba1ec912c837333a15d822eb71c0143bdd5e",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-29T06:34:57+08:00",
          "tree_id": "3158e9d25099bbb6695afac4fdac48406e6d67a5",
          "url": "https://github.com/DongLung/repomix/commit/3941ba1ec912c837333a15d822eb71c0143bdd5e"
        },
        "date": 1782686304009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 523,
            "range": "±57",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 507ms, Q3: 564ms\nAll times: 497, 498, 501, 504, 504, 505, 506, 507, 507, 508, 509, 510, 513, 515, 521, 523, 524, 534, 536, 542, 546, 546, 564, 573, 583, 592, 595, 626, 632, 664ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 836,
            "range": "±31",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 827ms, Q3: 858ms\nAll times: 817, 819, 821, 822, 825, 827, 830, 831, 831, 832, 836, 839, 840, 850, 852, 858, 858, 865, 877, 925ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1066,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1059ms, Q3: 1075ms\nAll times: 1046, 1051, 1054, 1055, 1057, 1059, 1060, 1061, 1063, 1063, 1066, 1069, 1070, 1070, 1073, 1075, 1077, 1082, 1083, 1114ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a42ce7fd8759b5a30ee37d034ed22ae5b50f24fd",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-06-30T06:34:56+08:00",
          "tree_id": "31978f67610fcea67b6c3432e995e8fb426ebb9a",
          "url": "https://github.com/DongLung/repomix/commit/a42ce7fd8759b5a30ee37d034ed22ae5b50f24fd"
        },
        "date": 1782772832559,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 733,
            "range": "±98",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 695ms, Q3: 793ms\nAll times: 589, 607, 624, 643, 661, 681, 687, 695, 703, 703, 704, 709, 724, 725, 725, 733, 735, 746, 749, 753, 774, 791, 793, 813, 813, 819, 835, 841, 867, 906ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 789,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 777ms, Q3: 801ms\nAll times: 766, 770, 771, 772, 776, 777, 778, 778, 778, 787, 789, 793, 794, 796, 799, 801, 801, 805, 815, 815ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 920,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 910ms, Q3: 927ms\nAll times: 896, 901, 905, 905, 909, 910, 911, 918, 919, 920, 920, 922, 924, 925, 926, 927, 928, 929, 951, 970ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0ee7c66124b77343855b5a3bf13699a2589c030e",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-01T06:41:03+08:00",
          "tree_id": "e918b1347dd141aba65698cecfcfda6a0bdaa176",
          "url": "https://github.com/DongLung/repomix/commit/0ee7c66124b77343855b5a3bf13699a2589c030e"
        },
        "date": 1782859627219,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 521,
            "range": "±95",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 505ms, Q3: 600ms\nAll times: 474, 495, 495, 497, 497, 501, 502, 505, 505, 510, 512, 513, 515, 517, 517, 521, 525, 527, 529, 553, 570, 576, 600, 605, 611, 617, 622, 628, 629, 647ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 892,
            "range": "±30",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 879ms, Q3: 909ms\nAll times: 865, 868, 869, 877, 878, 879, 880, 882, 886, 889, 892, 892, 893, 896, 899, 909, 911, 918, 929, 970ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1169,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1157ms, Q3: 1180ms\nAll times: 1149, 1149, 1154, 1155, 1157, 1157, 1159, 1161, 1161, 1164, 1169, 1170, 1173, 1173, 1175, 1180, 1180, 1186, 1196, 1208ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b63260f3bde39a8cc7d523a946bb5b2342e6411f",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-02T06:41:02+08:00",
          "tree_id": "4df8cfcc27c01eeb34f3b5fff52e407e41f41b81",
          "url": "https://github.com/DongLung/repomix/commit/b63260f3bde39a8cc7d523a946bb5b2342e6411f"
        },
        "date": 1782945874975,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 609,
            "range": "±123",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 567ms, Q3: 690ms\nAll times: 534, 542, 547, 548, 560, 564, 566, 567, 572, 572, 576, 585, 590, 602, 605, 609, 618, 625, 629, 646, 669, 679, 690, 707, 739, 750, 767, 806, 810, 870ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 822,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 808ms, Q3: 831ms\nAll times: 797, 800, 802, 804, 805, 808, 812, 813, 814, 816, 822, 822, 823, 826, 827, 831, 832, 833, 862, 864ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 954,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 942ms, Q3: 966ms\nAll times: 916, 925, 929, 934, 941, 942, 945, 946, 948, 953, 954, 955, 959, 959, 961, 966, 1067, 1089, 1091, 1100ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54371cde6fedf0fa6cbdc9143b3e2420c977aa3c",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-05T06:31:46+08:00",
          "tree_id": "11a90c9621886194d7802ce27072bdf79e62c25f",
          "url": "https://github.com/DongLung/repomix/commit/54371cde6fedf0fa6cbdc9143b3e2420c977aa3c"
        },
        "date": 1783204451045,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 637,
            "range": "±252",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 544ms, Q3: 796ms\nAll times: 510, 517, 519, 524, 531, 536, 543, 544, 546, 561, 562, 567, 578, 603, 631, 637, 746, 747, 763, 765, 783, 784, 796, 798, 816, 839, 860, 885, 928, 1081ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 928,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 916ms, Q3: 932ms\nAll times: 900, 906, 908, 910, 911, 916, 918, 922, 923, 926, 928, 930, 931, 931, 931, 932, 933, 940, 953, 1024ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1283,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1269ms, Q3: 1291ms\nAll times: 1244, 1251, 1263, 1266, 1267, 1269, 1271, 1274, 1275, 1281, 1283, 1286, 1287, 1289, 1289, 1291, 1291, 1293, 1300, 1307ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d7ee27e8ec15f370273a842baa57894fd324d905",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-06T06:32:37+08:00",
          "tree_id": "6ea66f8a426dbf10298a99821d705d261dc27581",
          "url": "https://github.com/DongLung/repomix/commit/d7ee27e8ec15f370273a842baa57894fd324d905"
        },
        "date": 1783291044909,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 520,
            "range": "±69",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 496ms, Q3: 565ms\nAll times: 485, 488, 489, 490, 491, 491, 496, 496, 502, 504, 510, 510, 513, 513, 516, 520, 521, 524, 527, 530, 531, 551, 565, 569, 572, 583, 618, 629, 769, 1002ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 893,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 881ms, Q3: 904ms\nAll times: 854, 859, 867, 877, 881, 881, 884, 886, 887, 893, 893, 893, 894, 895, 897, 904, 904, 908, 927, 930ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1232,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1222ms, Q3: 1240ms\nAll times: 1207, 1210, 1215, 1216, 1218, 1222, 1225, 1229, 1229, 1230, 1232, 1234, 1234, 1234, 1240, 1240, 1242, 1250, 1266, 1274ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0a06cce2cfdf89eacdc55f07f9b11595a3605ee",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-10T06:43:13+08:00",
          "tree_id": "04196f6bc36e5c76dfe9ee93e97446575d697fa5",
          "url": "https://github.com/DongLung/repomix/commit/d0a06cce2cfdf89eacdc55f07f9b11595a3605ee"
        },
        "date": 1783637358329,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 698,
            "range": "±130",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 627ms, Q3: 757ms\nAll times: 554, 576, 586, 596, 602, 610, 614, 627, 632, 650, 652, 652, 662, 681, 698, 698, 706, 713, 717, 721, 725, 727, 757, 777, 782, 862, 863, 880, 1050, 1092ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 873,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 870ms, Q3: 883ms\nAll times: 848, 862, 864, 869, 869, 870, 870, 872, 873, 873, 873, 875, 875, 879, 881, 883, 884, 886, 890, 901ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1146,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1139ms, Q3: 1157ms\nAll times: 1120, 1122, 1125, 1130, 1134, 1139, 1140, 1142, 1144, 1144, 1146, 1147, 1151, 1153, 1156, 1157, 1177, 1185, 1185, 1237ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3f5b6444eb06e0e8f42e27b9e8de8428182b804",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-12T06:29:10+08:00",
          "tree_id": "2fc038955aa549e37b3eaef847aeaae9f934c17d",
          "url": "https://github.com/DongLung/repomix/commit/a3f5b6444eb06e0e8f42e27b9e8de8428182b804"
        },
        "date": 1783809224524,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 526,
            "range": "±66",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 505ms, Q3: 571ms\nAll times: 492, 501, 502, 502, 504, 504, 505, 505, 506, 510, 511, 511, 513, 518, 524, 526, 532, 534, 539, 539, 545, 562, 571, 576, 583, 585, 586, 612, 623, 719ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 833,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 829ms, Q3: 844ms\nAll times: 818, 821, 825, 827, 828, 829, 830, 831, 831, 833, 833, 835, 836, 839, 844, 844, 849, 856, 889, 899ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1244,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1226ms, Q3: 1258ms\nAll times: 1214, 1219, 1222, 1222, 1224, 1226, 1228, 1232, 1232, 1238, 1244, 1246, 1247, 1252, 1252, 1258, 1259, 1265, 1275, 1294ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bceb589f6a57ef415becb0ec72843b9620f0d730",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-13T06:29:27+08:00",
          "tree_id": "743194fdb2db65b21bcd27fc1444028a12602732",
          "url": "https://github.com/DongLung/repomix/commit/bceb589f6a57ef415becb0ec72843b9620f0d730"
        },
        "date": 1783895484565,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 863,
            "range": "±190",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 817ms, Q3: 1007ms\nAll times: 746, 770, 778, 796, 812, 813, 816, 817, 817, 821, 834, 845, 854, 856, 857, 863, 883, 896, 909, 937, 941, 982, 1007, 1016, 1024, 1044, 1088, 1100, 1176, 1199ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 696,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 685ms, Q3: 720ms\nAll times: 674, 677, 680, 683, 684, 685, 686, 688, 689, 693, 696, 697, 705, 716, 717, 720, 720, 725, 749, 766ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1274,
            "range": "±10",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1270ms, Q3: 1280ms\nAll times: 1254, 1256, 1258, 1262, 1269, 1270, 1270, 1271, 1271, 1272, 1274, 1275, 1279, 1280, 1280, 1280, 1285, 1286, 1299, 1300ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a479e341813f670b3d816ccbd6b65686541a9820",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-16T06:32:43+08:00",
          "tree_id": "423e9674870813f860676fa9713ea18cd382b1ea",
          "url": "https://github.com/DongLung/repomix/commit/a479e341813f670b3d816ccbd6b65686541a9820"
        },
        "date": 1784154976377,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 890,
            "range": "±138",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 817ms, Q3: 955ms\nAll times: 740, 744, 747, 783, 792, 796, 799, 817, 817, 818, 822, 838, 848, 879, 889, 890, 892, 899, 904, 910, 925, 949, 955, 965, 1025, 1047, 1067, 1112, 1176, 1253ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 879,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 875ms, Q3: 892ms\nAll times: 860, 863, 865, 866, 867, 875, 875, 876, 878, 879, 879, 884, 887, 891, 891, 892, 894, 906, 907, 907ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 900,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 892ms, Q3: 909ms\nAll times: 885, 889, 890, 891, 891, 892, 894, 894, 898, 900, 900, 900, 901, 903, 909, 909, 909, 910, 913, 940ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "028c65cac1d16e9aa87a1a51b6f5fb57b440740d",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-19T06:29:48+08:00",
          "tree_id": "bd63c87bf7a93c3638f3b92c8e872e7e2a959dbf",
          "url": "https://github.com/DongLung/repomix/commit/028c65cac1d16e9aa87a1a51b6f5fb57b440740d"
        },
        "date": 1784414008293,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 536,
            "range": "±69",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 507ms, Q3: 576ms\nAll times: 489, 491, 496, 497, 498, 505, 505, 507, 518, 519, 523, 528, 528, 532, 533, 536, 539, 546, 551, 553, 568, 570, 576, 583, 598, 608, 609, 623, 630, 666ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 902,
            "range": "±103",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 886ms, Q3: 989ms\nAll times: 864, 864, 879, 884, 885, 886, 888, 888, 888, 895, 902, 903, 908, 930, 956, 989, 1018, 1025, 1055, 1058ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1250,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1239ms, Q3: 1263ms\nAll times: 1219, 1222, 1231, 1235, 1236, 1239, 1240, 1247, 1249, 1249, 1250, 1254, 1260, 1262, 1262, 1263, 1264, 1267, 1268, 1269ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f78fc894df0f10e3291fc55ca7e6865b4cf7511f",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-20T06:30:18+08:00",
          "tree_id": "04d8c59fae0fb4dd84ecaba66ca03d0b7157780b",
          "url": "https://github.com/DongLung/repomix/commit/f78fc894df0f10e3291fc55ca7e6865b4cf7511f"
        },
        "date": 1784500400992,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 541,
            "range": "±42",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 522ms, Q3: 564ms\nAll times: 495, 511, 514, 518, 519, 520, 520, 522, 524, 525, 528, 528, 529, 534, 537, 541, 545, 547, 553, 560, 560, 563, 564, 564, 568, 578, 578, 615, 677, 681ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 921,
            "range": "±61",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 908ms, Q3: 969ms\nAll times: 886, 896, 902, 907, 907, 908, 910, 914, 920, 921, 921, 927, 928, 931, 933, 969, 1004, 1016, 1052, 1065ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1077,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1067ms, Q3: 1081ms\nAll times: 1053, 1058, 1061, 1062, 1064, 1067, 1069, 1070, 1070, 1070, 1077, 1077, 1079, 1079, 1079, 1081, 1083, 1089, 1092, 1112ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "83838248f38a6ff4eaa6fe09548c412baf3ca856",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-22T06:31:04+08:00",
          "tree_id": "94573bbf49f3756071cee7309b2d504fd39e22af",
          "url": "https://github.com/DongLung/repomix/commit/83838248f38a6ff4eaa6fe09548c412baf3ca856"
        },
        "date": 1784673203772,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 871,
            "range": "±67",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 836ms, Q3: 903ms\nAll times: 787, 797, 802, 818, 819, 821, 821, 836, 845, 846, 847, 847, 850, 858, 870, 871, 876, 882, 883, 886, 893, 900, 903, 919, 973, 992, 996, 1031, 1094, 1144ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 685,
            "range": "±51",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 664ms, Q3: 715ms\nAll times: 652, 653, 659, 659, 662, 664, 665, 668, 670, 679, 685, 694, 703, 712, 713, 715, 718, 733, 743, 781ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1197,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1183ms, Q3: 1203ms\nAll times: 1169, 1174, 1180, 1182, 1182, 1183, 1186, 1188, 1191, 1192, 1197, 1197, 1198, 1198, 1200, 1203, 1204, 1206, 1211, 1233ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "85aabf53fa9090aff5b228c750088da9a3e1e838",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-23T06:33:47+08:00",
          "tree_id": "ea03969e937f99b5686dc311a901339dc4b971e0",
          "url": "https://github.com/DongLung/repomix/commit/85aabf53fa9090aff5b228c750088da9a3e1e838"
        },
        "date": 1784759784981,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 976,
            "range": "±113",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 935ms, Q3: 1048ms\nAll times: 818, 858, 865, 919, 920, 920, 930, 935, 938, 949, 951, 959, 960, 963, 973, 976, 978, 985, 1009, 1016, 1020, 1026, 1048, 1078, 1081, 1133, 1137, 1169, 1232, 1342ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 831,
            "range": "±10",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 827ms, Q3: 837ms\nAll times: 812, 821, 822, 825, 825, 827, 829, 829, 829, 831, 831, 831, 832, 832, 835, 837, 838, 839, 844, 849ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 940,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 933ms, Q3: 945ms\nAll times: 920, 924, 925, 928, 929, 933, 934, 936, 939, 939, 940, 941, 941, 942, 942, 945, 947, 949, 951, 988ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50565f8f39e287e612e390023af4967d751dbffd",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-26T06:31:22+08:00",
          "tree_id": "d5bc1586ec5031069eb810bb1fc3e3564917b4dc",
          "url": "https://github.com/DongLung/repomix/commit/50565f8f39e287e612e390023af4967d751dbffd"
        },
        "date": 1785018869531,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 545,
            "range": "±50",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 535ms, Q3: 585ms\nAll times: 526, 527, 531, 531, 533, 534, 534, 535, 535, 535, 536, 537, 544, 544, 544, 545, 559, 563, 567, 573, 573, 583, 585, 611, 614, 627, 628, 631, 686, 732ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 889,
            "range": "±53",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 869ms, Q3: 922ms\nAll times: 855, 861, 864, 864, 868, 869, 872, 876, 876, 885, 889, 891, 893, 894, 903, 922, 994, 999, 1009, 1020ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1289,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1281ms, Q3: 1305ms\nAll times: 1270, 1270, 1273, 1278, 1281, 1281, 1283, 1284, 1285, 1285, 1289, 1291, 1296, 1301, 1302, 1305, 1307, 1308, 1324, 1346ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00682ea6ce4b97bd198fdb1e573b54ebfb6ca67b",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-07-27T06:32:00+08:00",
          "tree_id": "2f91e0f2b062477275c0204b77d7f9674b94df37",
          "url": "https://github.com/DongLung/repomix/commit/00682ea6ce4b97bd198fdb1e573b54ebfb6ca67b"
        },
        "date": 1785105453131,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 653,
            "range": "±158",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 569ms, Q3: 727ms\nAll times: 553, 557, 558, 561, 561, 564, 566, 569, 570, 591, 592, 606, 607, 619, 650, 653, 687, 689, 695, 699, 710, 724, 727, 729, 734, 746, 776, 777, 786, 803ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 918,
            "range": "±45",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 904ms, Q3: 949ms\nAll times: 896, 898, 899, 901, 901, 904, 909, 911, 912, 913, 918, 919, 920, 921, 928, 949, 1057, 1060, 1062, 1083ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1278,
            "range": "±11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1273ms, Q3: 1284ms\nAll times: 1256, 1260, 1266, 1269, 1271, 1273, 1274, 1276, 1276, 1277, 1278, 1279, 1281, 1283, 1283, 1284, 1287, 1293, 1297, 1310ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53de8c574d2e69a29782fb9afedb19148f70870e",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-02T06:31:05+08:00",
          "tree_id": "45fa0dc1503bd205d4e404509b8904bfe59f2402",
          "url": "https://github.com/DongLung/repomix/commit/53de8c574d2e69a29782fb9afedb19148f70870e"
        },
        "date": 1785623755559,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 654,
            "range": "±126",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 576ms, Q3: 702ms\nAll times: 548, 558, 565, 566, 566, 568, 570, 576, 590, 602, 608, 614, 619, 640, 642, 654, 668, 674, 678, 688, 694, 696, 702, 722, 783, 854, 864, 870, 878, 1033ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 962,
            "range": "±75",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 954ms, Q3: 1029ms\nAll times: 937, 943, 950, 951, 953, 954, 957, 958, 960, 961, 962, 963, 968, 998, 1008, 1029, 1053, 1058, 1061, 1111ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1218,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1210ms, Q3: 1245ms\nAll times: 1194, 1202, 1206, 1209, 1209, 1210, 1212, 1216, 1216, 1217, 1218, 1219, 1220, 1223, 1233, 1245, 1250, 1260, 1269, 1456ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d84cb616d96cf3700bf60b1e185dc64746bc7f2a",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-05T06:35:08+08:00",
          "tree_id": "5a28d723093840b67ae1ce90b5e1f06d4a536a88",
          "url": "https://github.com/DongLung/repomix/commit/d84cb616d96cf3700bf60b1e185dc64746bc7f2a"
        },
        "date": 1785883116841,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 821,
            "range": "±158",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 769ms, Q3: 927ms\nAll times: 651, 663, 683, 692, 707, 725, 764, 769, 776, 783, 795, 800, 818, 818, 820, 821, 845, 864, 868, 870, 881, 900, 927, 931, 942, 1002, 1030, 1039, 1120, 1124ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 931,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 920ms, Q3: 943ms\nAll times: 904, 910, 910, 916, 919, 920, 923, 924, 925, 930, 931, 936, 937, 938, 942, 943, 952, 965, 971, 997ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1220,
            "range": "±25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1206ms, Q3: 1231ms\nAll times: 1179, 1196, 1198, 1204, 1204, 1206, 1209, 1209, 1210, 1215, 1220, 1222, 1225, 1230, 1231, 1231, 1239, 1261, 1303, 1427ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d464d343bd48f2c953457dbf231f8810d4a5724e",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-07T08:12:48+08:00",
          "tree_id": "4c318d2a44562cf05617c5ef4a02c121d5143694",
          "url": "https://github.com/DongLung/repomix/commit/d464d343bd48f2c953457dbf231f8810d4a5724e"
        },
        "date": 1786061886582,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 949,
            "range": "±88",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 892ms, Q3: 980ms\nAll times: 846, 850, 862, 863, 871, 878, 888, 892, 895, 901, 915, 922, 924, 939, 941, 949, 949, 955, 956, 959, 964, 968, 980, 985, 1007, 1050, 1075, 1099, 1114, 1158ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 878,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 870ms, Q3: 882ms\nAll times: 862, 865, 867, 869, 869, 870, 872, 873, 873, 874, 878, 879, 880, 881, 882, 882, 885, 890, 906, 959ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1289,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1281ms, Q3: 1296ms\nAll times: 1263, 1272, 1277, 1278, 1281, 1281, 1284, 1286, 1286, 1288, 1289, 1291, 1292, 1294, 1294, 1296, 1298, 1299, 1309, 1310ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b1284c5f9649ec3042c5d49d7093cfab51f2655",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-09T06:19:36+08:00",
          "tree_id": "6d20808ed2d317fd4d3c23434614e67eba59ec9f",
          "url": "https://github.com/DongLung/repomix/commit/8b1284c5f9649ec3042c5d49d7093cfab51f2655"
        },
        "date": 1786227784960,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 573,
            "range": "±57",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 560ms, Q3: 617ms\nAll times: 548, 548, 553, 553, 559, 559, 560, 560, 562, 562, 565, 566, 566, 569, 573, 573, 577, 579, 582, 587, 599, 605, 617, 629, 634, 648, 652, 665, 684, 751ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 693,
            "range": "±33",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 682ms, Q3: 715ms\nAll times: 665, 667, 671, 673, 676, 682, 682, 685, 687, 693, 693, 699, 702, 705, 713, 715, 729, 733, 757, 809ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1315,
            "range": "±37",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1300ms, Q3: 1337ms\nAll times: 1286, 1287, 1291, 1293, 1299, 1300, 1310, 1311, 1313, 1313, 1315, 1320, 1321, 1329, 1330, 1337, 1340, 1343, 1356, 1358ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8712460df8567d1d6c061fbb1bb1047164ad0b92",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-10T06:20:20+08:00",
          "tree_id": "5a716e32c4ddffe738e0a1a959a49cd470ca0722",
          "url": "https://github.com/DongLung/repomix/commit/8712460df8567d1d6c061fbb1bb1047164ad0b92"
        },
        "date": 1786314231114,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 782,
            "range": "±174",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 678ms, Q3: 852ms\nAll times: 544, 562, 562, 616, 649, 671, 676, 678, 688, 711, 745, 764, 767, 773, 781, 782, 791, 795, 810, 816, 827, 833, 852, 879, 881, 890, 907, 917, 938, 953ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 865,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 858ms, Q3: 874ms\nAll times: 844, 851, 853, 857, 858, 858, 858, 861, 862, 864, 865, 865, 866, 868, 871, 874, 874, 881, 914, 1031ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1506,
            "range": "±175",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1400ms, Q3: 1575ms\nAll times: 1322, 1322, 1332, 1352, 1354, 1400, 1413, 1473, 1486, 1505, 1506, 1508, 1533, 1555, 1568, 1575, 1626, 1725, 1869, 1996ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "858b2b8747de1aac6e7d03b7779b9ce21a97421f",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-12T06:25:32+08:00",
          "tree_id": "53226d596754db8851ffee90f72e2a29f7c692b9",
          "url": "https://github.com/DongLung/repomix/commit/858b2b8747de1aac6e7d03b7779b9ce21a97421f"
        },
        "date": 1786487525587,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 567,
            "range": "±38",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 544ms, Q3: 582ms\nAll times: 535, 537, 538, 540, 540, 541, 542, 544, 548, 550, 552, 553, 554, 561, 563, 567, 567, 571, 572, 572, 576, 576, 582, 598, 644, 649, 659, 671, 672, 681ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 939,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 931ms, Q3: 950ms\nAll times: 909, 912, 914, 917, 930, 931, 932, 934, 934, 936, 939, 940, 944, 946, 949, 950, 951, 952, 957, 962ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1322,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1314ms, Q3: 1337ms\nAll times: 1297, 1302, 1306, 1306, 1314, 1314, 1316, 1318, 1318, 1321, 1322, 1323, 1328, 1329, 1330, 1337, 1343, 1347, 1349, 1371ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7853b4940c1e7475cf450ffeac4a5c9d567afd4",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-16T06:24:27+08:00",
          "tree_id": "2510df8461dd29d9ed2276ba29ff1d8b5029530a",
          "url": "https://github.com/DongLung/repomix/commit/c7853b4940c1e7475cf450ffeac4a5c9d567afd4"
        },
        "date": 1786832970830,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 848,
            "range": "±186",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 721ms, Q3: 907ms\nAll times: 589, 644, 645, 672, 673, 676, 719, 721, 774, 785, 835, 837, 837, 842, 843, 848, 848, 851, 860, 882, 889, 890, 907, 909, 950, 1004, 1077, 1143, 1158, 1209ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 973,
            "range": "±60",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 960ms, Q3: 1020ms\nAll times: 925, 944, 947, 952, 953, 960, 963, 963, 963, 964, 973, 973, 976, 979, 993, 1020, 1059, 1060, 1096, 1120ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 969,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 953ms, Q3: 976ms\nAll times: 939, 945, 950, 951, 951, 953, 959, 962, 967, 969, 969, 970, 971, 972, 975, 976, 984, 990, 994, 994ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "831a30d21a0e29ec4b253b23770141c91702eca9",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-19T06:19:10+08:00",
          "tree_id": "20485ba094b37062f27498f32396e9d61560d1bb",
          "url": "https://github.com/DongLung/repomix/commit/831a30d21a0e29ec4b253b23770141c91702eca9"
        },
        "date": 1787091781421,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 859,
            "range": "±84",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 822ms, Q3: 906ms\nAll times: 731, 769, 772, 779, 787, 801, 813, 822, 837, 838, 844, 850, 853, 858, 858, 859, 863, 873, 881, 885, 895, 904, 906, 930, 945, 958, 962, 1000, 1031, 1100ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 922,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 914ms, Q3: 938ms\nAll times: 892, 901, 902, 904, 906, 914, 915, 916, 917, 921, 922, 922, 924, 934, 936, 938, 1040, 1050, 1065, 1080ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1195,
            "range": "±33",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1176ms, Q3: 1209ms\nAll times: 1149, 1163, 1164, 1166, 1173, 1176, 1180, 1184, 1193, 1194, 1195, 1197, 1197, 1200, 1207, 1209, 1259, 1303, 1309, 1553ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d9f788e5b5fa6a2b3cb29ef59dfa96df3200532",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-23T06:18:35+08:00",
          "tree_id": "f5b0ded45cc7566686e8185c0d7117102c4b1d82",
          "url": "https://github.com/DongLung/repomix/commit/5d9f788e5b5fa6a2b3cb29ef59dfa96df3200532"
        },
        "date": 1787437275198,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 891,
            "range": "±214",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 790ms, Q3: 1004ms\nAll times: 599, 610, 617, 626, 637, 638, 654, 790, 806, 807, 841, 841, 842, 871, 887, 891, 891, 913, 926, 926, 942, 964, 1004, 1018, 1025, 1032, 1106, 1110, 1218, 1289ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 935,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 930ms, Q3: 954ms\nAll times: 908, 912, 916, 917, 922, 930, 931, 931, 932, 934, 935, 937, 941, 949, 949, 954, 970, 1022, 1071, 1076ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1383,
            "range": "±170",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1348ms, Q3: 1518ms\nAll times: 1332, 1333, 1339, 1344, 1345, 1348, 1351, 1354, 1365, 1377, 1383, 1391, 1441, 1466, 1475, 1518, 1609, 1672, 1714, 6285ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8717e46e48998cef12467ea1aee16b5bdb1eab5a",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-24T06:18:56+08:00",
          "tree_id": "fd093fe0481e3abd158fbdf96efffd9488e0f3f5",
          "url": "https://github.com/DongLung/repomix/commit/8717e46e48998cef12467ea1aee16b5bdb1eab5a"
        },
        "date": 1787523835708,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 571,
            "range": "±39",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 550ms, Q3: 589ms\nAll times: 536, 539, 541, 541, 542, 543, 543, 550, 555, 558, 560, 563, 569, 570, 571, 571, 572, 576, 577, 584, 584, 586, 589, 592, 598, 606, 607, 641, 662, 663ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 957,
            "range": "±26",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 949ms, Q3: 975ms\nAll times: 938, 939, 943, 944, 944, 949, 950, 951, 952, 952, 957, 959, 962, 966, 971, 975, 1056, 1081, 1102, 1109ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1260,
            "range": "±30",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1248ms, Q3: 1278ms\nAll times: 1229, 1237, 1242, 1244, 1245, 1248, 1251, 1254, 1257, 1259, 1260, 1268, 1270, 1275, 1275, 1278, 1279, 1280, 1281, 1283ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "40252d8874e0319d91073d1eea1808de96ebfeaf",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-30T06:19:54+08:00",
          "tree_id": "a7d91ac20397064bb9696fd56c4dbb26e4ef9a45",
          "url": "https://github.com/DongLung/repomix/commit/40252d8874e0319d91073d1eea1808de96ebfeaf"
        },
        "date": 1788042208616,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 593,
            "range": "±67",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 576ms, Q3: 643ms\nAll times: 555, 558, 563, 563, 567, 567, 573, 576, 578, 580, 581, 586, 588, 590, 590, 593, 594, 599, 611, 612, 625, 635, 643, 658, 674, 682, 714, 885, 891, 959ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 904,
            "range": "±10",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 898ms, Q3: 908ms\nAll times: 881, 887, 889, 895, 896, 898, 901, 902, 902, 903, 904, 905, 906, 906, 907, 908, 994, 1025, 1032, 1081ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1244,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1235ms, Q3: 1255ms\nAll times: 1225, 1226, 1231, 1231, 1231, 1235, 1238, 1241, 1242, 1244, 1244, 1246, 1251, 1254, 1255, 1255, 1255, 1266, 1273, 1288ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d3c3b547e880de9541bcbfd05479bd9a246004c",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-08-31T06:20:10+08:00",
          "tree_id": "4478457d3b877f067fc8f03c33c6217cce3173cc",
          "url": "https://github.com/DongLung/repomix/commit/6d3c3b547e880de9541bcbfd05479bd9a246004c"
        },
        "date": 1788128561162,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 812,
            "range": "±159",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 735ms, Q3: 894ms\nAll times: 633, 648, 679, 683, 687, 706, 711, 735, 740, 750, 756, 761, 788, 803, 805, 812, 817, 846, 848, 857, 871, 883, 894, 911, 921, 930, 947, 961, 970, 1051ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 910,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 904ms, Q3: 932ms\nAll times: 888, 893, 897, 898, 898, 904, 904, 907, 908, 910, 910, 911, 914, 918, 930, 932, 932, 938, 941, 954ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1234,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1223ms, Q3: 1242ms\nAll times: 1204, 1211, 1220, 1220, 1223, 1223, 1225, 1225, 1230, 1230, 1234, 1235, 1239, 1240, 1241, 1242, 1248, 1248, 1256, 1260ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21e7128a537381feed14660fe9d1fb5647277f9c",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-03T06:22:21+08:00",
          "tree_id": "9cce10d82a07a91ad62e512b4470cc08aa27ac4f",
          "url": "https://github.com/DongLung/repomix/commit/21e7128a537381feed14660fe9d1fb5647277f9c"
        },
        "date": 1788388082669,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 952,
            "range": "±83",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 911ms, Q3: 994ms\nAll times: 785, 799, 820, 840, 872, 878, 905, 911, 914, 923, 939, 942, 943, 948, 949, 952, 956, 957, 960, 961, 963, 969, 994, 994, 996, 1007, 1010, 1018, 1026, 1213ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 945,
            "range": "±70",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 941ms, Q3: 1011ms\nAll times: 929, 929, 930, 933, 938, 941, 941, 943, 943, 945, 945, 948, 951, 951, 963, 1011, 1038, 1069, 1083, 1097ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1189,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1182ms, Q3: 1211ms\nAll times: 1168, 1170, 1174, 1176, 1177, 1182, 1183, 1185, 1187, 1188, 1189, 1190, 1191, 1197, 1207, 1211, 1216, 1217, 1228, 1265ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "69e548e825044aea400575824bae517dfbbbf1d6",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-04T06:22:07+08:00",
          "tree_id": "aab13c79d7cbed39daebe8b5f7e99676f09f5df2",
          "url": "https://github.com/DongLung/repomix/commit/69e548e825044aea400575824bae517dfbbbf1d6"
        },
        "date": 1788474965691,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 814,
            "range": "±87",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 781ms, Q3: 868ms\nAll times: 668, 719, 719, 750, 760, 768, 776, 781, 792, 794, 794, 802, 804, 806, 806, 814, 818, 825, 827, 839, 859, 865, 868, 871, 913, 921, 932, 974, 980, 1017ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 981,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 973ms, Q3: 995ms\nAll times: 950, 962, 963, 966, 967, 973, 974, 974, 974, 979, 981, 991, 991, 992, 992, 995, 1001, 1004, 1021, 1028ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1224,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1216ms, Q3: 1234ms\nAll times: 1207, 1208, 1212, 1212, 1214, 1216, 1216, 1220, 1221, 1223, 1224, 1224, 1227, 1227, 1229, 1234, 1236, 1238, 1239, 1256ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5cbf853033cebb383b5939d5914de20faee6ad0c",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-06T06:19:18+08:00",
          "tree_id": "a1ff811a6bccac7004fbd60a06901fa29393ec56",
          "url": "https://github.com/DongLung/repomix/commit/5cbf853033cebb383b5939d5914de20faee6ad0c"
        },
        "date": 1788646958938,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 864,
            "range": "±66",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 845ms, Q3: 911ms\nAll times: 802, 817, 822, 822, 828, 838, 843, 845, 850, 851, 852, 853, 854, 862, 863, 864, 868, 869, 884, 890, 891, 896, 911, 916, 929, 930, 964, 999, 1023, 1065ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 888,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 882ms, Q3: 911ms\nAll times: 871, 873, 879, 879, 882, 882, 883, 885, 886, 888, 888, 888, 890, 899, 900, 911, 959, 1011, 1038, 1043ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 963,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 957ms, Q3: 985ms\nAll times: 951, 951, 951, 952, 954, 957, 959, 961, 962, 962, 963, 967, 971, 977, 980, 985, 987, 998, 999, 1122ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29f809cca411244fb29ab0a96bb0381595f84eee",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-08T06:21:14+08:00",
          "tree_id": "6e0b0a4711c7a38de932feb2c857247ca290f1a9",
          "url": "https://github.com/DongLung/repomix/commit/29f809cca411244fb29ab0a96bb0381595f84eee"
        },
        "date": 1788819851784,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1116,
            "range": "±141",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1059ms, Q3: 1200ms\nAll times: 937, 966, 980, 998, 1018, 1035, 1051, 1059, 1061, 1062, 1068, 1078, 1095, 1099, 1100, 1116, 1126, 1142, 1151, 1172, 1178, 1185, 1200, 1206, 1207, 1212, 1302, 1308, 1317, 1456ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 958,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 944ms, Q3: 967ms\nAll times: 926, 931, 939, 939, 940, 944, 947, 949, 953, 955, 958, 960, 962, 965, 965, 967, 968, 976, 976, 1018ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1220,
            "range": "±6",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1217ms, Q3: 1223ms\nAll times: 1201, 1202, 1206, 1209, 1215, 1217, 1218, 1218, 1218, 1220, 1220, 1221, 1221, 1221, 1222, 1223, 1224, 1224, 1253, 1290ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07d5a3e9ef792d81cb4c19d64adcbf9aef2b9b5a",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-11T06:20:22+08:00",
          "tree_id": "8b9e5c41b8d450dafb763b58c54e5d21c68d88a2",
          "url": "https://github.com/DongLung/repomix/commit/07d5a3e9ef792d81cb4c19d64adcbf9aef2b9b5a"
        },
        "date": 1789079050024,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 684,
            "range": "±62",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 652ms, Q3: 714ms\nAll times: 634, 637, 639, 640, 646, 651, 651, 652, 655, 661, 665, 672, 674, 678, 683, 684, 684, 687, 688, 695, 708, 713, 714, 722, 729, 751, 773, 783, 820, 879ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 672,
            "range": "±46",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 634ms, Q3: 680ms\nAll times: 621, 623, 626, 629, 630, 634, 635, 636, 643, 646, 672, 673, 674, 674, 677, 680, 683, 687, 687, 690ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1464,
            "range": "±216",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1300ms, Q3: 1516ms\nAll times: 1219, 1276, 1282, 1290, 1300, 1300, 1389, 1402, 1436, 1451, 1464, 1473, 1509, 1513, 1515, 1516, 1528, 1533, 1553, 1553ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c88ac44910243581dad06434c9d5080c54be6749",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-13T06:20:52+08:00",
          "tree_id": "9c298f4aa02fab2a02916e0056e8816b8a926059",
          "url": "https://github.com/DongLung/repomix/commit/c88ac44910243581dad06434c9d5080c54be6749"
        },
        "date": 1789251784563,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 640,
            "range": "±122",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 597ms, Q3: 719ms\nAll times: 574, 578, 578, 582, 584, 592, 595, 597, 598, 599, 604, 614, 616, 620, 629, 640, 648, 655, 661, 664, 676, 709, 719, 758, 786, 804, 815, 839, 853, 913ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 996,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 985ms, Q3: 1006ms\nAll times: 967, 968, 976, 979, 980, 985, 988, 989, 990, 993, 996, 998, 999, 999, 1005, 1006, 1007, 1009, 1019, 1046ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1326,
            "range": "±9",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1323ms, Q3: 1332ms\nAll times: 1298, 1304, 1311, 1317, 1322, 1323, 1324, 1325, 1325, 1325, 1326, 1327, 1328, 1328, 1330, 1332, 1345, 1347, 1348, 1382ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4fb1bf699ebce167c8e6e17a90cc1090233128b6",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-14T06:21:06+08:00",
          "tree_id": "54eaf05dcdddf487be7a7a4232eeaf37a0a5744d",
          "url": "https://github.com/DongLung/repomix/commit/4fb1bf699ebce167c8e6e17a90cc1090233128b6"
        },
        "date": 1789338227060,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 572,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 560ms, Q3: 583ms\nAll times: 536, 553, 557, 558, 558, 559, 559, 560, 562, 566, 567, 567, 568, 570, 570, 572, 574, 575, 577, 578, 579, 582, 583, 588, 589, 590, 594, 595, 614, 621ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 932,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 923ms, Q3: 952ms\nAll times: 909, 915, 920, 921, 923, 923, 924, 929, 931, 932, 932, 936, 938, 946, 948, 952, 954, 955, 965, 1047ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1264,
            "range": "±26",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1245ms, Q3: 1271ms\nAll times: 1227, 1230, 1233, 1239, 1244, 1245, 1252, 1256, 1257, 1263, 1264, 1265, 1269, 1270, 1270, 1271, 1276, 1280, 1291, 1298ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "67882a44c2ecf0aac7623ae541450b574721e641",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-20T06:21:01+08:00",
          "tree_id": "94e7e8ed61cae0353d209b598141c82b0d2af8c2",
          "url": "https://github.com/DongLung/repomix/commit/67882a44c2ecf0aac7623ae541450b574721e641"
        },
        "date": 1789856633281,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 616,
            "range": "±124",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 581ms, Q3: 705ms\nAll times: 547, 562, 562, 564, 576, 576, 578, 581, 585, 586, 586, 596, 597, 599, 613, 616, 621, 624, 624, 633, 647, 653, 705, 741, 755, 758, 766, 819, 833, 879ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 956,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 946ms, Q3: 967ms\nAll times: 918, 927, 935, 944, 946, 946, 950, 950, 952, 955, 956, 959, 961, 962, 963, 967, 972, 978, 990, 992ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 985,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 961ms, Q3: 993ms\nAll times: 937, 942, 946, 949, 959, 961, 962, 971, 971, 979, 985, 987, 988, 992, 992, 993, 1001, 1001, 1133, 1160ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60787f5d685797695d3bedcadfd6572d04ddfee8",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-21T06:21:04+08:00",
          "tree_id": "31d9b628993ffff6bc7fef045bd5ac18c4bba2b6",
          "url": "https://github.com/DongLung/repomix/commit/60787f5d685797695d3bedcadfd6572d04ddfee8"
        },
        "date": 1789943038944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 927,
            "range": "±65",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 902ms, Q3: 967ms\nAll times: 816, 822, 848, 871, 874, 878, 893, 902, 907, 910, 915, 917, 919, 920, 923, 927, 934, 936, 937, 937, 951, 958, 967, 975, 995, 999, 1011, 1012, 1029, 1099ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1006,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 989ms, Q3: 1024ms\nAll times: 980, 980, 982, 985, 988, 989, 991, 993, 995, 1003, 1006, 1010, 1011, 1019, 1023, 1024, 1039, 1039, 1106, 1108ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1373,
            "range": "±84",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1336ms, Q3: 1420ms\nAll times: 1299, 1307, 1315, 1317, 1324, 1336, 1337, 1349, 1359, 1370, 1373, 1389, 1390, 1400, 1416, 1420, 1449, 1569, 1674, 2053ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df14a09d323a536688aa97cc54feee40389d95d2",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-22T06:22:49+08:00",
          "tree_id": "48f43fcea6edeaec20762867aec76291cbb71dba",
          "url": "https://github.com/DongLung/repomix/commit/df14a09d323a536688aa97cc54feee40389d95d2"
        },
        "date": 1790029632459,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 713,
            "range": "±145",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 645ms, Q3: 790ms\nAll times: 618, 619, 622, 629, 630, 639, 644, 645, 660, 669, 669, 673, 683, 705, 706, 713, 720, 721, 731, 733, 734, 761, 790, 800, 829, 837, 837, 868, 875, 1014ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 962,
            "range": "±77",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 951ms, Q3: 1028ms\nAll times: 927, 934, 935, 939, 945, 951, 955, 956, 960, 961, 962, 962, 964, 969, 993, 1028, 1039, 1065, 1090, 1116ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1334,
            "range": "±27",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1320ms, Q3: 1347ms\nAll times: 1299, 1305, 1307, 1312, 1319, 1320, 1322, 1323, 1332, 1333, 1334, 1337, 1337, 1338, 1341, 1347, 1353, 1357, 1380, 1386ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24917f3ca546516576e07b056e85fe3e442ebe9a",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-24T06:22:28+08:00",
          "tree_id": "075f95ac1969101acc0cec9fcb1994dfbbb0d9fa",
          "url": "https://github.com/DongLung/repomix/commit/24917f3ca546516576e07b056e85fe3e442ebe9a"
        },
        "date": 1790202380580,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 866,
            "range": "±263",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 652ms, Q3: 915ms\nAll times: 607, 611, 619, 627, 632, 634, 639, 652, 667, 671, 723, 808, 814, 853, 861, 866, 867, 868, 870, 877, 880, 901, 915, 921, 935, 941, 1047, 1053, 1103, 1195ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 687,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 683ms, Q3: 698ms\nAll times: 670, 679, 679, 682, 682, 683, 684, 684, 685, 685, 687, 691, 691, 692, 694, 698, 707, 736, 800, 806ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1343,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1336ms, Q3: 1353ms\nAll times: 1323, 1327, 1331, 1331, 1332, 1336, 1338, 1339, 1339, 1340, 1343, 1349, 1349, 1350, 1350, 1353, 1357, 1360, 1372, 1376ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98b66334e73046cae7f61097ad6a4af714b57a49",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-27T06:21:38+08:00",
          "tree_id": "e4fb26a94371f8658a3118579a27928d27667567",
          "url": "https://github.com/DongLung/repomix/commit/98b66334e73046cae7f61097ad6a4af714b57a49"
        },
        "date": 1790461482960,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1166,
            "range": "±163",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1058ms, Q3: 1221ms\nAll times: 958, 971, 993, 1004, 1006, 1014, 1046, 1058, 1099, 1100, 1115, 1127, 1131, 1133, 1148, 1166, 1169, 1171, 1178, 1190, 1203, 1207, 1221, 1254, 1280, 1322, 1348, 1447, 1494, 1631ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 959,
            "range": "±25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 947ms, Q3: 972ms\nAll times: 933, 937, 942, 944, 945, 947, 948, 948, 955, 957, 959, 960, 964, 965, 966, 972, 980, 980, 985, 1060ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1237,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1224ms, Q3: 1246ms\nAll times: 1209, 1209, 1213, 1222, 1222, 1224, 1228, 1232, 1233, 1234, 1237, 1239, 1239, 1242, 1243, 1246, 1251, 1257, 1263, 1268ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18cd8c4162187a6761fb8eb1243fe6e6b976057a",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-09-29T06:23:57+08:00",
          "tree_id": "f3868d18b88cbffe827375dec15f99b36633af9d",
          "url": "https://github.com/DongLung/repomix/commit/18cd8c4162187a6761fb8eb1243fe6e6b976057a"
        },
        "date": 1790634541184,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 912,
            "range": "±123",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 832ms, Q3: 955ms\nAll times: 771, 788, 805, 808, 819, 821, 827, 832, 833, 845, 845, 857, 871, 905, 909, 912, 915, 916, 928, 935, 942, 955, 955, 999, 1017, 1032, 1056, 1105, 1139, 1169ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 986,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 977ms, Q3: 1009ms\nAll times: 940, 954, 957, 958, 975, 977, 979, 979, 979, 982, 986, 994, 994, 995, 999, 1009, 1058, 1103, 1110, 1156ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1327,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1318ms, Q3: 1341ms\nAll times: 1292, 1309, 1310, 1311, 1317, 1318, 1321, 1321, 1322, 1327, 1327, 1328, 1330, 1333, 1341, 1341, 1346, 1351, 1353, 1363ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "618fef6f8a968b5eb5576df1edf49c95f8af93a1",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-10-04T07:07:57+08:00",
          "tree_id": "c47f5f081a9134bdd88672226e914425361d54f9",
          "url": "https://github.com/DongLung/repomix/commit/618fef6f8a968b5eb5576df1edf49c95f8af93a1"
        },
        "date": 1791069152540,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 770,
            "range": "±133",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 715ms, Q3: 848ms\nAll times: 593, 609, 622, 642, 646, 683, 684, 715, 720, 724, 731, 735, 745, 745, 753, 770, 776, 781, 809, 811, 823, 833, 848, 870, 870, 875, 882, 924, 971, 974ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 833,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 823ms, Q3: 840ms\nAll times: 815, 819, 821, 822, 822, 823, 823, 823, 828, 829, 833, 834, 836, 840, 840, 840, 864, 886, 934, 948ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1343,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1337ms, Q3: 1351ms\nAll times: 1324, 1327, 1328, 1330, 1335, 1337, 1339, 1341, 1342, 1343, 1343, 1347, 1347, 1349, 1350, 1351, 1351, 1357, 1358, 1359ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2aa2e196ee3e19c5fbbeb94ba105878a13faf7d9",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-10-12T06:24:42+08:00",
          "tree_id": "cfa88d42f545924baf61e93deb23f8d57e1469bb",
          "url": "https://github.com/DongLung/repomix/commit/2aa2e196ee3e19c5fbbeb94ba105878a13faf7d9"
        },
        "date": 1791757614155,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 625,
            "range": "±72",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 600ms, Q3: 672ms\nAll times: 579, 587, 588, 591, 593, 598, 600, 600, 601, 612, 614, 618, 621, 621, 622, 625, 625, 625, 627, 637, 650, 670, 672, 687, 707, 718, 735, 803, 805, 831ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 941,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 929ms, Q3: 950ms\nAll times: 911, 920, 920, 922, 926, 929, 929, 935, 936, 940, 941, 944, 945, 947, 949, 950, 951, 951, 953, 966ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1368,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1359ms, Q3: 1375ms\nAll times: 1330, 1341, 1346, 1355, 1356, 1359, 1360, 1363, 1363, 1366, 1368, 1370, 1371, 1371, 1372, 1375, 1377, 1380, 1396, 1398ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37b1dbdb83cde9320fec4ae96760edbd5d672d90",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-10-19T06:20:50+08:00",
          "tree_id": "eeb99dd7928db49ed3d447f66b093f048d1c6f9d",
          "url": "https://github.com/DongLung/repomix/commit/37b1dbdb83cde9320fec4ae96760edbd5d672d90"
        },
        "date": 1792362415382,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 866,
            "range": "±250",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 767ms, Q3: 1017ms\nAll times: 587, 664, 679, 713, 737, 753, 755, 767, 770, 774, 800, 803, 811, 840, 849, 866, 869, 884, 894, 919, 953, 996, 1017, 1034, 1162, 1163, 1219, 1441, 1573, 1588ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 956,
            "range": "±30",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 933ms, Q3: 963ms\nAll times: 927, 928, 930, 931, 933, 933, 937, 942, 944, 951, 956, 958, 958, 960, 962, 963, 963, 964, 968, 995ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1372,
            "range": "±31",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1355ms, Q3: 1386ms\nAll times: 1341, 1348, 1350, 1350, 1352, 1355, 1358, 1360, 1371, 1371, 1372, 1372, 1375, 1377, 1378, 1386, 1390, 1393, 1414, 1419ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26e4a1ce6ec7d531410e8ce6cf5b8b8c7c8064f0",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-10-25T06:20:41+08:00",
          "tree_id": "1dad1fc999fa961dd8f8a39cad936bf22e67db5e",
          "url": "https://github.com/DongLung/repomix/commit/26e4a1ce6ec7d531410e8ce6cf5b8b8c7c8064f0"
        },
        "date": 1792880701840,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1186,
            "range": "±268",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1022ms, Q3: 1290ms\nAll times: 888, 961, 966, 976, 981, 1001, 1005, 1022, 1029, 1048, 1063, 1088, 1111, 1150, 1178, 1186, 1190, 1191, 1219, 1248, 1260, 1284, 1290, 1311, 1312, 1318, 1339, 1344, 1371, 1426ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 946,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 936ms, Q3: 958ms\nAll times: 926, 929, 929, 932, 935, 936, 937, 937, 938, 946, 946, 946, 949, 950, 951, 958, 960, 962, 962, 968ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1344,
            "range": "±25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1338ms, Q3: 1363ms\nAll times: 1316, 1328, 1332, 1333, 1335, 1338, 1338, 1340, 1340, 1341, 1344, 1347, 1349, 1358, 1361, 1363, 1363, 1370, 1384, 1388ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4885d8dfca97334a32b8ab1c6d51ee5473a33ec0",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-10-26T06:20:05+08:00",
          "tree_id": "fd64bb51e822dc842be1218667d7a55f4a3bd732",
          "url": "https://github.com/DongLung/repomix/commit/4885d8dfca97334a32b8ab1c6d51ee5473a33ec0"
        },
        "date": 1792967098370,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 782,
            "range": "±82",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 745ms, Q3: 827ms\nAll times: 627, 670, 714, 714, 719, 738, 740, 745, 746, 755, 755, 770, 775, 780, 781, 782, 788, 790, 798, 799, 805, 813, 827, 846, 862, 887, 915, 952, 1118, 1127ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1042,
            "range": "±43",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1028ms, Q3: 1071ms\nAll times: 998, 1005, 1015, 1015, 1020, 1028, 1028, 1029, 1032, 1037, 1042, 1046, 1050, 1050, 1052, 1071, 1102, 1155, 1182, 1208ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1381,
            "range": "±26",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1367ms, Q3: 1393ms\nAll times: 1353, 1354, 1358, 1361, 1367, 1367, 1371, 1376, 1377, 1379, 1381, 1385, 1387, 1391, 1391, 1393, 1396, 1439, 1447, 1474ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c820ccb07e7683fc514b2176a983ee40e26cc9a",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-10-29T06:18:06+08:00",
          "tree_id": "6ac07004615f042bb3a5b5f73114540c20ee2424",
          "url": "https://github.com/DongLung/repomix/commit/0c820ccb07e7683fc514b2176a983ee40e26cc9a"
        },
        "date": 1793226266343,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 931,
            "range": "±183",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 856ms, Q3: 1039ms\nAll times: 751, 814, 819, 832, 832, 844, 846, 856, 857, 866, 875, 877, 877, 885, 913, 931, 949, 968, 1002, 1002, 1016, 1038, 1039, 1041, 1080, 1090, 1128, 1133, 1165, 1268ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1025,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1017ms, Q3: 1041ms\nAll times: 993, 1001, 1005, 1009, 1014, 1017, 1018, 1019, 1020, 1022, 1025, 1025, 1030, 1032, 1037, 1041, 1045, 1047, 1049, 1088ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1318,
            "range": "±25",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1307ms, Q3: 1332ms\nAll times: 1286, 1292, 1294, 1301, 1304, 1307, 1309, 1313, 1314, 1317, 1318, 1320, 1321, 1324, 1330, 1332, 1332, 1335, 1346, 1352ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15c7322679cffd9a1152d79e2127a769658e1315",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-01T06:14:55+08:00",
          "tree_id": "e05f613765e485a4c462aec8fc41864bcfc82b16",
          "url": "https://github.com/DongLung/repomix/commit/15c7322679cffd9a1152d79e2127a769658e1315"
        },
        "date": 1793485194047,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1639,
            "range": "±271",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1489ms, Q3: 1760ms\nAll times: 1369, 1388, 1399, 1409, 1414, 1414, 1468, 1489, 1503, 1510, 1578, 1601, 1612, 1625, 1637, 1639, 1642, 1649, 1681, 1683, 1738, 1742, 1760, 1772, 1803, 1854, 1873, 1904, 1997, 2054ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1006,
            "range": "±39",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 995ms, Q3: 1034ms\nAll times: 977, 979, 993, 993, 994, 995, 1001, 1002, 1003, 1004, 1006, 1007, 1013, 1021, 1029, 1034, 1037, 1100, 1106, 1127ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 920,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 910ms, Q3: 923ms\nAll times: 896, 901, 902, 902, 908, 910, 910, 912, 912, 920, 920, 920, 921, 921, 923, 923, 924, 927, 928, 932ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0de70306c80f3b8f0ff2d3aa787436d6cfdb278a",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-02T06:14:32+08:00",
          "tree_id": "b8e5efd865beada18a6077ac1b2828de823b3367",
          "url": "https://github.com/DongLung/repomix/commit/0de70306c80f3b8f0ff2d3aa787436d6cfdb278a"
        },
        "date": 1793571879733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1013,
            "range": "±388",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 734ms, Q3: 1122ms\nAll times: 676, 682, 688, 696, 710, 727, 727, 734, 757, 762, 766, 780, 826, 900, 922, 1013, 1022, 1051, 1051, 1063, 1094, 1113, 1122, 1258, 1271, 1318, 1388, 1400, 1424, 1490ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 598,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 593ms, Q3: 622ms\nAll times: 573, 573, 587, 587, 592, 593, 593, 594, 595, 596, 598, 598, 600, 611, 614, 622, 626, 629, 640, 695ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1219,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1213ms, Q3: 1230ms\nAll times: 1199, 1201, 1201, 1209, 1211, 1213, 1216, 1217, 1218, 1218, 1219, 1220, 1222, 1224, 1228, 1230, 1233, 1243, 1244, 1283ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4d1f2453640dc0321960f5de5efd545275f7dca2",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-04T06:14:35+08:00",
          "tree_id": "b5291e615204adf76b56fd6beca5fd9a064debca",
          "url": "https://github.com/DongLung/repomix/commit/4d1f2453640dc0321960f5de5efd545275f7dca2"
        },
        "date": 1793744506679,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1307,
            "range": "±227",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1161ms, Q3: 1388ms\nAll times: 1006, 1036, 1060, 1089, 1095, 1107, 1141, 1161, 1177, 1180, 1195, 1240, 1250, 1282, 1298, 1307, 1319, 1320, 1346, 1358, 1362, 1387, 1388, 1478, 1482, 1490, 1532, 1590, 1821, 1985ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 898,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 890ms, Q3: 903ms\nAll times: 880, 883, 884, 887, 889, 890, 891, 892, 893, 894, 898, 899, 902, 902, 902, 903, 908, 918, 920, 948ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1301,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1286ms, Q3: 1307ms\nAll times: 1260, 1262, 1273, 1277, 1283, 1286, 1287, 1296, 1297, 1297, 1301, 1301, 1302, 1302, 1306, 1307, 1308, 1310, 1313, 1333ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31f3951f7cd4baa1223d597a0df0274fffa95c5b",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-05T06:15:21+08:00",
          "tree_id": "50c70a749b2ba852ff84b35e3716a1a24cf01048",
          "url": "https://github.com/DongLung/repomix/commit/31f3951f7cd4baa1223d597a0df0274fffa95c5b"
        },
        "date": 1793831207347,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 962,
            "range": "±174",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 898ms, Q3: 1072ms\nAll times: 720, 731, 773, 816, 829, 843, 845, 898, 899, 907, 910, 922, 944, 953, 959, 962, 988, 989, 1022, 1054, 1054, 1060, 1072, 1090, 1096, 1138, 1228, 1240, 1266, 2076ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 772,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 767ms, Q3: 785ms\nAll times: 747, 752, 753, 763, 765, 767, 767, 769, 770, 770, 772, 774, 776, 780, 783, 785, 786, 794, 816, 887ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 740,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 729ms, Q3: 747ms\nAll times: 717, 719, 721, 722, 725, 729, 736, 737, 737, 738, 740, 740, 743, 744, 744, 747, 753, 756, 789, 2422ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "612c54728cefde2e6114b7ceadea574377b78c5b",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-06T06:15:39+08:00",
          "tree_id": "c308491d2170d2096222ca2be9d82fec11872b46",
          "url": "https://github.com/DongLung/repomix/commit/612c54728cefde2e6114b7ceadea574377b78c5b"
        },
        "date": 1793917254204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1002,
            "range": "±177",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 904ms, Q3: 1081ms\nAll times: 800, 833, 879, 893, 902, 902, 904, 904, 927, 940, 948, 958, 973, 981, 994, 1002, 1005, 1011, 1048, 1051, 1054, 1058, 1081, 1112, 1115, 1263, 1288, 1335, 1335, 1514ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 984,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 975ms, Q3: 993ms\nAll times: 960, 966, 969, 974, 974, 975, 980, 982, 983, 983, 984, 985, 986, 989, 990, 993, 996, 1000, 1001, 1019ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 829,
            "range": "±27",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 816ms, Q3: 843ms\nAll times: 784, 796, 797, 803, 812, 816, 816, 819, 819, 827, 829, 831, 831, 837, 838, 843, 845, 934, 949, 1044ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b593b528609e6235bdec0762f340bb48f331de6",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-08T06:14:06+08:00",
          "tree_id": "043a086fd7b5ab57d32f41d62234d6a0eb55b348",
          "url": "https://github.com/DongLung/repomix/commit/1b593b528609e6235bdec0762f340bb48f331de6"
        },
        "date": 1794089967997,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 944,
            "range": "±60",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 911ms, Q3: 971ms\nAll times: 850, 861, 864, 868, 872, 905, 905, 911, 914, 915, 923, 927, 929, 938, 941, 944, 949, 949, 954, 968, 968, 971, 971, 992, 999, 1028, 1061, 1084, 1099, 1216ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 1004,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 993ms, Q3: 1012ms\nAll times: 986, 986, 990, 992, 993, 993, 995, 999, 1001, 1002, 1004, 1009, 1010, 1010, 1011, 1012, 1014, 1014, 1034, 1122ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1310,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1303ms, Q3: 1323ms\nAll times: 1277, 1277, 1285, 1287, 1301, 1303, 1305, 1306, 1306, 1308, 1310, 1311, 1311, 1312, 1320, 1323, 1323, 1333, 1347, 1366ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ace176901f14adaf2b47fc7a916415413125a05",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-09T06:14:37+08:00",
          "tree_id": "dc584d8850f51d1624b0a436491d1808e1c8e5e1",
          "url": "https://github.com/DongLung/repomix/commit/6ace176901f14adaf2b47fc7a916415413125a05"
        },
        "date": 1794176290129,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 861,
            "range": "±174",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 753ms, Q3: 927ms\nAll times: 688, 693, 701, 715, 721, 730, 743, 753, 789, 793, 795, 813, 813, 835, 841, 861, 877, 879, 887, 900, 904, 920, 927, 932, 934, 960, 986, 999, 1079, 1123ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 872,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 863ms, Q3: 883ms\nAll times: 847, 847, 849, 859, 863, 863, 864, 866, 869, 870, 872, 874, 876, 876, 880, 883, 884, 900, 958, 990ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1056,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1048ms, Q3: 1066ms\nAll times: 1038, 1039, 1040, 1040, 1045, 1048, 1051, 1051, 1053, 1054, 1056, 1056, 1061, 1062, 1062, 1066, 1072, 1087, 1092, 1096ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e17efad74b7e8228f0e870c2c515ddcdc84e0b5",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-15T06:14:21+08:00",
          "tree_id": "6ccf6f30fa09842f789959f94caad54a197aa067",
          "url": "https://github.com/DongLung/repomix/commit/2e17efad74b7e8228f0e870c2c515ddcdc84e0b5"
        },
        "date": 1794694681852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1001,
            "range": "±177",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 919ms, Q3: 1096ms\nAll times: 852, 855, 870, 877, 901, 905, 915, 919, 930, 933, 942, 947, 969, 991, 995, 1001, 1017, 1025, 1039, 1058, 1086, 1095, 1096, 1111, 1124, 1192, 1259, 1346, 1398, 1515ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 882,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 876ms, Q3: 893ms\nAll times: 867, 868, 873, 875, 875, 876, 877, 881, 881, 882, 882, 884, 885, 889, 890, 893, 894, 899, 900, 918ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 808,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 805ms, Q3: 826ms\nAll times: 794, 794, 796, 804, 804, 805, 805, 806, 806, 808, 808, 814, 816, 817, 819, 826, 829, 835, 836, 886ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6fb1bf5bd6edb8ace5eaf7a3e948765c10e1df67",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-21T06:14:53+08:00",
          "tree_id": "ac641639e8447e54d9c287852d87a54a32b11178",
          "url": "https://github.com/DongLung/repomix/commit/6fb1bf5bd6edb8ace5eaf7a3e948765c10e1df67"
        },
        "date": 1795213175591,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 967,
            "range": "±251",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 833ms, Q3: 1084ms\nAll times: 790, 794, 799, 799, 803, 813, 822, 833, 837, 841, 841, 855, 907, 928, 931, 967, 996, 1004, 1005, 1014, 1048, 1064, 1084, 1101, 1102, 1110, 1209, 1213, 1362, 1374ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 854,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 843ms, Q3: 863ms\nAll times: 833, 836, 840, 841, 842, 843, 844, 848, 850, 852, 854, 855, 855, 859, 859, 863, 864, 871, 889, 943ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1393,
            "range": "±44",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1376ms, Q3: 1420ms\nAll times: 1355, 1359, 1364, 1367, 1371, 1376, 1378, 1379, 1382, 1390, 1393, 1394, 1398, 1402, 1410, 1420, 1425, 1440, 1453, 1461ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71521287406ce5bd4eb6e1fd9f0f968104f1c663",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-22T06:14:55+08:00",
          "tree_id": "645bb51e966a8a1fd05db529e0ae5c5b69023ff6",
          "url": "https://github.com/DongLung/repomix/commit/71521287406ce5bd4eb6e1fd9f0f968104f1c663"
        },
        "date": 1795299550546,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 689,
            "range": "±163",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 633ms, Q3: 796ms\nAll times: 599, 606, 614, 622, 622, 623, 626, 633, 636, 651, 652, 666, 670, 675, 688, 689, 692, 695, 707, 739, 748, 783, 796, 845, 851, 867, 902, 945, 1097, 1167ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 941,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 933ms, Q3: 956ms\nAll times: 921, 925, 925, 926, 927, 933, 936, 937, 940, 941, 941, 944, 947, 948, 954, 956, 959, 959, 963, 975ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1256,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1241ms, Q3: 1270ms\nAll times: 1229, 1232, 1236, 1236, 1236, 1241, 1241, 1245, 1246, 1254, 1256, 1257, 1259, 1266, 1267, 1270, 1271, 1273, 1278, 1291ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cc64b6efdae98d7fd0d941a82f521b24b01b0c01",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-24T06:16:09+08:00",
          "tree_id": "2b91a6ec57852be12a8c9112fa196f8e5058a54b",
          "url": "https://github.com/DongLung/repomix/commit/cc64b6efdae98d7fd0d941a82f521b24b01b0c01"
        },
        "date": 1795472636736,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 1252,
            "range": "±310",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1091ms, Q3: 1401ms\nAll times: 921, 973, 1022, 1025, 1030, 1035, 1083, 1091, 1096, 1100, 1133, 1135, 1155, 1164, 1219, 1252, 1257, 1259, 1296, 1338, 1349, 1365, 1401, 1402, 1430, 1456, 1517, 1573, 1656, 2168ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 649,
            "range": "±79",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 636ms, Q3: 715ms\nAll times: 618, 622, 631, 632, 636, 636, 641, 643, 646, 648, 649, 649, 653, 666, 682, 715, 728, 729, 743, 765ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1301,
            "range": "±43",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1287ms, Q3: 1330ms\nAll times: 1266, 1276, 1279, 1280, 1280, 1287, 1289, 1290, 1296, 1299, 1301, 1309, 1314, 1315, 1328, 1330, 1331, 1337, 1341, 1348ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2cd6d1f1b2bf1ff7b4045c9b8997b9b235752106",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-27T06:16:25+08:00",
          "tree_id": "ea4e6fe06b22f34d8f9fa1e0cb9dfed64e50e2f0",
          "url": "https://github.com/DongLung/repomix/commit/2cd6d1f1b2bf1ff7b4045c9b8997b9b235752106"
        },
        "date": 1795731618775,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 483,
            "range": "±47",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 457ms, Q3: 504ms\nAll times: 444, 446, 449, 452, 453, 455, 456, 457, 459, 464, 467, 467, 470, 472, 481, 483, 488, 488, 489, 491, 493, 494, 504, 504, 512, 516, 527, 542, 555, 590ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 637,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 634ms, Q3: 649ms\nAll times: 621, 628, 631, 632, 633, 634, 634, 636, 636, 637, 637, 639, 643, 644, 646, 649, 649, 650, 653, 672ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1212,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1198ms, Q3: 1233ms\nAll times: 1181, 1183, 1185, 1190, 1197, 1198, 1200, 1201, 1202, 1205, 1212, 1215, 1218, 1222, 1227, 1233, 1237, 1336, 1403, 1644ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ac4ff9d3ed4e9074fe11a26b758e7f4cd4cc92f",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-11-30T06:15:32+08:00",
          "tree_id": "dfb13247347a5772d527da862f68fd737915008c",
          "url": "https://github.com/DongLung/repomix/commit/6ac4ff9d3ed4e9074fe11a26b758e7f4cd4cc92f"
        },
        "date": 1795990802085,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 869,
            "range": "±114",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 811ms, Q3: 925ms\nAll times: 715, 740, 764, 768, 805, 808, 810, 811, 828, 828, 830, 834, 840, 852, 857, 869, 876, 887, 888, 890, 899, 921, 925, 928, 956, 977, 1022, 1091, 1114, 1148ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 821,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 814ms, Q3: 827ms\nAll times: 805, 808, 809, 812, 814, 814, 814, 815, 818, 818, 821, 822, 825, 826, 827, 827, 827, 829, 830, 831ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 914,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 896ms, Q3: 928ms\nAll times: 878, 889, 889, 891, 894, 896, 907, 907, 909, 912, 914, 921, 924, 926, 927, 928, 930, 932, 943, 943ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9be414f8e7b44a9cee43cba133ac45f96bb88cb3",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-03T06:21:31+08:00",
          "tree_id": "c781aa847a72252772a5035793fc1d4288704312",
          "url": "https://github.com/DongLung/repomix/commit/9be414f8e7b44a9cee43cba133ac45f96bb88cb3"
        },
        "date": 1796250516486,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 549,
            "range": "±72",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 521ms, Q3: 593ms\nAll times: 498, 503, 504, 505, 509, 513, 514, 521, 522, 528, 531, 541, 545, 548, 549, 549, 563, 566, 569, 572, 573, 588, 593, 605, 626, 650, 691, 730, 769, 781ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 806,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 798ms, Q3: 815ms\nAll times: 792, 793, 795, 797, 798, 798, 800, 802, 803, 804, 806, 807, 808, 810, 810, 815, 816, 816, 818, 824ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1208,
            "range": "±36",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1200ms, Q3: 1236ms\nAll times: 1176, 1183, 1193, 1198, 1199, 1200, 1200, 1201, 1206, 1207, 1208, 1218, 1224, 1224, 1229, 1236, 1244, 1362, 1372, 1520ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7db65768de254781d3442171240393dda63e5f9",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-06T06:14:50+08:00",
          "tree_id": "fa6caf7265521dbadee80e3be08c879cc40aaf29",
          "url": "https://github.com/DongLung/repomix/commit/c7db65768de254781d3442171240393dda63e5f9"
        },
        "date": 1796509222429,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 894,
            "range": "±133",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 841ms, Q3: 974ms\nAll times: 752, 767, 794, 805, 826, 831, 840, 841, 851, 860, 864, 870, 871, 881, 888, 894, 902, 911, 934, 936, 958, 963, 974, 975, 979, 1003, 1015, 1031, 1041, 1124ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 651,
            "range": "±59",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 635ms, Q3: 694ms\nAll times: 627, 627, 632, 634, 634, 635, 636, 639, 641, 644, 651, 653, 659, 665, 693, 694, 699, 716, 719, 740ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1235,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1227ms, Q3: 1241ms\nAll times: 1219, 1222, 1223, 1223, 1225, 1227, 1227, 1227, 1231, 1234, 1235, 1235, 1237, 1238, 1241, 1241, 1264, 1302, 1449, 1714ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d471913e79a9d3c072fa82ecd25e0ba0988c1b0",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-07T06:15:17+08:00",
          "tree_id": "788e10f94a8283f0e4f3e781b10928f62da3d971",
          "url": "https://github.com/DongLung/repomix/commit/9d471913e79a9d3c072fa82ecd25e0ba0988c1b0"
        },
        "date": 1796596213852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 607,
            "range": "±142",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 550ms, Q3: 692ms\nAll times: 476, 509, 509, 518, 527, 541, 542, 550, 563, 565, 577, 585, 590, 595, 598, 607, 616, 617, 619, 649, 651, 672, 692, 700, 716, 726, 736, 762, 850, 868ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 567,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 560ms, Q3: 578ms\nAll times: 554, 557, 559, 560, 560, 560, 562, 563, 564, 566, 567, 569, 569, 575, 577, 578, 584, 585, 589, 641ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 887,
            "range": "±46",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 875ms, Q3: 921ms\nAll times: 845, 848, 855, 860, 864, 875, 877, 877, 879, 883, 887, 887, 903, 903, 913, 921, 938, 962, 987, 1000ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35cc6915cdc305c14a5e273331fdd7510f859dab",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-13T06:18:02+08:00",
          "tree_id": "80c194b2765fdaebd3c11983d05e4ea16dcdee5f",
          "url": "https://github.com/DongLung/repomix/commit/35cc6915cdc305c14a5e273331fdd7510f859dab"
        },
        "date": 1797114392072,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 824,
            "range": "±235",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 720ms, Q3: 955ms\nAll times: 623, 637, 655, 672, 682, 697, 719, 720, 742, 752, 759, 786, 798, 802, 806, 824, 850, 861, 895, 908, 919, 954, 955, 968, 980, 1000, 1016, 1086, 1127, 1172ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 558,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 554ms, Q3: 577ms\nAll times: 548, 549, 549, 551, 553, 554, 555, 555, 556, 557, 558, 559, 561, 562, 568, 577, 618, 622, 656, 664ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 940,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 928ms, Q3: 948ms\nAll times: 919, 920, 921, 925, 927, 928, 936, 937, 937, 938, 940, 941, 942, 946, 946, 948, 949, 953, 957, 975ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66037b9218a8d361005d5fb44c3f6f86af17a230",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-14T06:17:56+08:00",
          "tree_id": "153384c136b31a22e776569e615c206e9e707879",
          "url": "https://github.com/DongLung/repomix/commit/66037b9218a8d361005d5fb44c3f6f86af17a230"
        },
        "date": 1797200715206,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 765,
            "range": "±177",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 695ms, Q3: 872ms\nAll times: 635, 649, 668, 687, 687, 689, 690, 695, 709, 709, 716, 738, 743, 757, 762, 765, 770, 778, 784, 806, 812, 818, 872, 874, 882, 899, 936, 946, 952, 959ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 771,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 767ms, Q3: 780ms\nAll times: 762, 762, 763, 766, 766, 767, 768, 769, 770, 771, 771, 772, 772, 773, 777, 780, 785, 812, 849, 855ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 855,
            "range": "±11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 849ms, Q3: 860ms\nAll times: 836, 837, 844, 846, 847, 849, 849, 849, 850, 853, 855, 856, 856, 857, 857, 860, 864, 872, 889, 891ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8f9165534fa69d71ae06e28aabdcd55bf4d2474",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-15T06:18:59+08:00",
          "tree_id": "cd909219bcb5031d30e69239e85f3daaa30b478b",
          "url": "https://github.com/DongLung/repomix/commit/f8f9165534fa69d71ae06e28aabdcd55bf4d2474"
        },
        "date": 1797287473955,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 825,
            "range": "±192",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 732ms, Q3: 924ms\nAll times: 605, 631, 667, 670, 671, 686, 725, 732, 748, 769, 771, 808, 815, 817, 819, 825, 835, 854, 861, 903, 904, 908, 924, 934, 952, 953, 986, 1032, 1048, 1069ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 473,
            "range": "±7",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 470ms, Q3: 477ms\nAll times: 461, 463, 467, 467, 468, 470, 470, 470, 472, 473, 473, 474, 474, 474, 476, 477, 478, 479, 480, 481ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 843,
            "range": "±10",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 839ms, Q3: 849ms\nAll times: 827, 835, 836, 836, 838, 839, 839, 839, 839, 842, 843, 843, 844, 847, 847, 849, 850, 855, 855, 886ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7adf8f158a45db9e09fa2533a2bc899a319da361",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-16T06:19:37+08:00",
          "tree_id": "75f3954c9255f246fe279bb0edb7275aa4a9bf1c",
          "url": "https://github.com/DongLung/repomix/commit/7adf8f158a45db9e09fa2533a2bc899a319da361"
        },
        "date": 1797373474316,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 946,
            "range": "±201",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 821ms, Q3: 1022ms\nAll times: 535, 560, 610, 633, 730, 747, 777, 821, 823, 851, 851, 858, 869, 904, 917, 946, 974, 982, 982, 990, 997, 1016, 1022, 1024, 1027, 1042, 1063, 1064, 1119, 1146ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 744,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 735ms, Q3: 748ms\nAll times: 729, 731, 731, 731, 734, 735, 737, 740, 742, 742, 744, 746, 746, 747, 748, 748, 750, 753, 757, 762ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1095,
            "range": "±58",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1067ms, Q3: 1125ms\nAll times: 1045, 1051, 1053, 1058, 1063, 1067, 1070, 1072, 1086, 1093, 1095, 1104, 1105, 1109, 1122, 1125, 1154, 1162, 1288, 1647ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0da901c7a5d909b8b8e46f484f461ad3ad0ae002",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-17T06:14:54+08:00",
          "tree_id": "5f9048aebcbd89216b01cb851be6244de8af98d5",
          "url": "https://github.com/DongLung/repomix/commit/0da901c7a5d909b8b8e46f484f461ad3ad0ae002"
        },
        "date": 1797459575474,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 539,
            "range": "±84",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 497ms, Q3: 581ms\nAll times: 452, 471, 484, 486, 486, 495, 497, 497, 504, 504, 509, 512, 522, 526, 535, 539, 555, 565, 573, 574, 578, 581, 581, 589, 600, 604, 606, 637, 646, 711ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 793,
            "range": "±36",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 786ms, Q3: 822ms\nAll times: 764, 775, 776, 776, 778, 786, 786, 789, 791, 792, 793, 795, 797, 800, 803, 822, 877, 891, 892, 898ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 933,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 926ms, Q3: 939ms\nAll times: 915, 921, 922, 924, 925, 926, 926, 927, 931, 931, 933, 933, 934, 935, 937, 939, 939, 947, 956, 1053ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c4f9f271c85862ddfea703f511a6ce3185e358c",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-20T06:14:31+08:00",
          "tree_id": "d250e074101bd76cf3ea40d22e424f092a978bf9",
          "url": "https://github.com/DongLung/repomix/commit/0c4f9f271c85862ddfea703f511a6ce3185e358c"
        },
        "date": 1797719125617,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 789,
            "range": "±89",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 727ms, Q3: 816ms\nAll times: 684, 698, 699, 703, 706, 722, 723, 727, 735, 749, 750, 758, 758, 780, 788, 789, 791, 799, 802, 806, 809, 811, 816, 827, 849, 856, 871, 890, 959, 1089ms"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 760,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 752ms, Q3: 767ms\nAll times: 745, 747, 750, 751, 751, 752, 753, 757, 758, 759, 760, 762, 763, 765, 766, 767, 769, 789, 797, 874ms"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1090,
            "range": "±7",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1088ms, Q3: 1095ms\nAll times: 1078, 1083, 1084, 1085, 1087, 1088, 1089, 1089, 1089, 1089, 1090, 1092, 1094, 1094, 1095, 1095, 1097, 1098, 1101, 1107ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80912035a9855dea5f8c2e0702acae6661c0e35d",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-21T06:17:54+08:00",
          "tree_id": "be85c92a49acb16f3ac0ef4b50b641b8ce2fc19c",
          "url": "https://github.com/DongLung/repomix/commit/80912035a9855dea5f8c2e0702acae6661c0e35d"
        },
        "date": 1797805499876,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 474,
            "range": "±29",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 460ms, Q3: 489ms\nAll times: 430, 440, 441, 442, 443, 448, 459, 460, 462, 464, 466, 471, 472, 472, 474, 474, 480, 481, 481, 482, 485, 488, 489, 496, 499, 517, 525, 549, 556, 646ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 1792,
            "range": "±128",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1771ms, Q3: 1899ms\nAll times: 1694, 1731, 1746, 1747, 1754, 1763, 1768, 1771, 1771, 1777, 1777, 1778, 1779, 1783, 1786, 1792, 1814, 1851, 1871, 1873, 1876, 1882, 1899, 1906, 1906, 1947, 1983, 2006, 2097, 2298ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 512,
            "range": "±35",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 490ms, Q3: 525ms\nAll times: 457, 458, 459, 470, 474, 479, 479, 490, 492, 493, 495, 496, 499, 502, 509, 512, 515, 516, 517, 519, 523, 525, 525, 531, 531, 540, 545, 569, 600, 723ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 400,
            "range": "±46",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 378ms, Q3: 424ms\nAll times: 366, 369, 372, 372, 374, 375, 375, 378, 382, 384, 386, 392, 397, 398, 399, 400, 403, 406, 409, 414, 415, 419, 424, 426, 427, 438, 441, 443, 445, 453ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.84 (Node median 474ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 1621,
            "range": "±93",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1583ms, Q3: 1676ms\nAll times: 1522, 1548, 1556, 1564, 1571, 1571, 1572, 1583, 1583, 1592, 1594, 1603, 1604, 1612, 1614, 1621, 1629, 1631, 1636, 1640, 1667, 1669, 1676, 1680, 1689, 1695, 1701, 1723, 1723, 1800ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.90 (Node median 1792ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 532,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 522ms, Q3: 534ms\nAll times: 518, 518, 518, 519, 520, 522, 523, 526, 526, 528, 532, 532, 533, 533, 533, 534, 536, 539, 544, 582ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 2547,
            "range": "±26",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2533ms, Q3: 2559ms\nAll times: 2238, 2254, 2323, 2500, 2511, 2533, 2533, 2534, 2545, 2545, 2547, 2550, 2551, 2552, 2559, 2559, 2612, 2627, 2665, 3107ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 555,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 546ms, Q3: 560ms\nAll times: 543, 543, 544, 546, 546, 546, 548, 548, 550, 554, 555, 555, 556, 557, 558, 560, 561, 567, 570, 650ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 451,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 444ms, Q3: 461ms\nAll times: 439, 442, 442, 442, 443, 444, 447, 449, 449, 450, 451, 456, 459, 459, 459, 461, 461, 464, 466, 475ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.85 (Node median 532ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 1817,
            "range": "±63",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1768ms, Q3: 1831ms\nAll times: 1597, 1638, 1649, 1741, 1768, 1768, 1779, 1779, 1794, 1808, 1817, 1817, 1819, 1819, 1824, 1831, 1831, 1838, 1845, 1938ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.71 (Node median 2547ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1050,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1042ms, Q3: 1064ms\nAll times: 1013, 1032, 1035, 1035, 1040, 1042, 1043, 1048, 1049, 1049, 1050, 1051, 1053, 1053, 1056, 1064, 1085, 1150, 1164, 1498ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 3816,
            "range": "±89",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3780ms, Q3: 3869ms\nAll times: 3751, 3754, 3754, 3759, 3763, 3780, 3781, 3786, 3795, 3810, 3816, 3819, 3819, 3820, 3830, 3869, 4049, 4063, 4201, 5258ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 1063,
            "range": "±23",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1054ms, Q3: 1077ms\nAll times: 1035, 1043, 1044, 1049, 1053, 1054, 1054, 1055, 1056, 1058, 1063, 1063, 1066, 1067, 1074, 1077, 1077, 1082, 1134, 1499ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 947,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 943ms, Q3: 961ms\nAll times: 914, 925, 937, 937, 939, 943, 943, 944, 944, 945, 947, 951, 951, 951, 953, 961, 962, 995, 1075, 1109ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.90 (Node median 1050ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2800,
            "range": "±107",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2762ms, Q3: 2869ms\nAll times: 2547, 2560, 2662, 2752, 2754, 2762, 2774, 2777, 2789, 2793, 2800, 2801, 2822, 2848, 2854, 2869, 2881, 2977, 3114, 3273ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.73 (Node median 3816ms on the same runner)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5beb1b154915bef497f8fc026d37efa2a33a6ca6",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-25T06:15:25+08:00",
          "tree_id": "b4c388dbbb80da5f5914bd7e8793d37625eaa1aa",
          "url": "https://github.com/DongLung/repomix/commit/5beb1b154915bef497f8fc026d37efa2a33a6ca6"
        },
        "date": 1798151111667,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 730,
            "range": "±284",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 644ms, Q3: 928ms\nAll times: 430, 458, 546, 578, 592, 614, 641, 644, 653, 667, 683, 695, 700, 709, 714, 730, 745, 759, 838, 890, 912, 920, 928, 960, 997, 1005, 1023, 1095, 1202, 1783ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 2792,
            "range": "±819",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2365ms, Q3: 3184ms\nAll times: 1820, 1857, 1869, 2017, 2103, 2286, 2349, 2365, 2422, 2438, 2444, 2487, 2661, 2680, 2728, 2792, 2797, 2833, 2925, 2989, 3087, 3158, 3184, 3296, 3328, 3403, 3657, 3687, 3806, 4220ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 814,
            "range": "±232",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 702ms, Q3: 934ms\nAll times: 531, 559, 599, 642, 653, 658, 677, 702, 732, 760, 775, 777, 778, 780, 807, 814, 836, 859, 872, 883, 887, 921, 934, 990, 1011, 1015, 1116, 1134, 1224, 1667ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 631,
            "range": "±141",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 548ms, Q3: 689ms\nAll times: 383, 431, 439, 475, 487, 490, 491, 548, 552, 553, 564, 570, 580, 592, 600, 631, 631, 635, 639, 659, 674, 685, 689, 755, 762, 767, 795, 848, 851, 980ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.86 (Node median 730ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 2360,
            "range": "±563",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1973ms, Q3: 2536ms\nAll times: 1654, 1685, 1781, 1793, 1824, 1942, 1970, 1973, 1984, 2015, 2101, 2137, 2163, 2171, 2231, 2360, 2379, 2393, 2396, 2493, 2513, 2526, 2536, 2766, 2908, 2926, 3049, 3064, 3097, 3324ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.85 (Node median 2792ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 405,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 394ms, Q3: 422ms\nAll times: 388, 390, 391, 393, 394, 394, 395, 396, 397, 400, 405, 408, 410, 416, 420, 422, 460, 463, 477, 494ms\nRunner: AMD EPYC 9V45 96-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 1894,
            "range": "±99",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1829ms, Q3: 1928ms\nAll times: 1689, 1704, 1738, 1777, 1812, 1829, 1855, 1866, 1877, 1880, 1894, 1899, 1901, 1921, 1922, 1928, 1942, 1947, 1958, 2407ms\nRunner: AMD EPYC 9V45 96-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 427,
            "range": "±12",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 419ms, Q3: 431ms\nAll times: 411, 414, 416, 416, 417, 419, 421, 421, 424, 427, 427, 427, 429, 430, 430, 431, 440, 441, 474, 516ms\nRunner: AMD EPYC 9V45 96-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 353,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 346ms, Q3: 361ms\nAll times: 337, 339, 342, 342, 344, 346, 346, 347, 349, 351, 353, 356, 357, 358, 358, 361, 365, 366, 371, 450ms\nRunner: AMD EPYC 9V45 96-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.87 (Node median 405ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 1371,
            "range": "±65",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1341ms, Q3: 1406ms\nAll times: 1272, 1280, 1312, 1324, 1335, 1341, 1344, 1353, 1355, 1362, 1371, 1377, 1382, 1384, 1404, 1406, 1410, 1417, 1595, 1691ms\nRunner: AMD EPYC 9V45 96-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.72 (Node median 1894ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 854,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 844ms, Q3: 868ms\nAll times: 830, 834, 840, 844, 844, 844, 845, 846, 853, 854, 854, 861, 861, 862, 863, 868, 870, 883, 884, 993ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 3160,
            "range": "±32",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3140ms, Q3: 3172ms\nAll times: 3122, 3129, 3132, 3134, 3139, 3140, 3148, 3150, 3153, 3155, 3160, 3161, 3168, 3168, 3169, 3172, 3174, 3190, 3247, 3269ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 875,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 861ms, Q3: 885ms\nAll times: 855, 859, 859, 860, 860, 861, 868, 873, 874, 874, 875, 876, 882, 882, 883, 885, 886, 895, 901, 1011ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 771,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 763ms, Q3: 779ms\nAll times: 744, 747, 752, 758, 760, 763, 764, 766, 766, 769, 771, 771, 771, 773, 778, 779, 784, 785, 813, 878ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.90 (Node median 854ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2426,
            "range": "±63",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2382ms, Q3: 2445ms\nAll times: 2156, 2170, 2354, 2370, 2380, 2382, 2397, 2404, 2407, 2423, 2426, 2427, 2430, 2431, 2441, 2445, 2446, 2469, 2621, 2679ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.77 (Node median 3160ms on the same runner)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "347db7a93c684c73671ef0fc2aa3782a50c1e063",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-27T06:14:35+08:00",
          "tree_id": "97d10ecb07a015ce3282adffe4e5949d47c59fd9",
          "url": "https://github.com/DongLung/repomix/commit/347db7a93c684c73671ef0fc2aa3782a50c1e063"
        },
        "date": 1798323766674,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 856,
            "range": "±149",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 795ms, Q3: 944ms\nAll times: 512, 585, 603, 656, 687, 732, 764, 795, 802, 806, 816, 829, 834, 839, 843, 856, 882, 889, 892, 903, 913, 916, 944, 952, 976, 1052, 1115, 1152, 1263, 1377ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 2859,
            "range": "±767",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2684ms, Q3: 3451ms\nAll times: 2296, 2349, 2447, 2455, 2557, 2588, 2635, 2684, 2707, 2766, 2773, 2793, 2810, 2823, 2832, 2859, 2896, 2967, 2998, 3151, 3280, 3303, 3451, 3537, 3697, 3735, 3744, 3892, 4632, 4821ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 889,
            "range": "±315",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 706ms, Q3: 1021ms\nAll times: 625, 627, 642, 685, 692, 695, 696, 706, 777, 778, 786, 789, 811, 834, 836, 889, 892, 898, 932, 943, 961, 967, 1021, 1069, 1073, 1106, 1125, 1152, 1255, 2006ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 673,
            "range": "±164",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 610ms, Q3: 774ms\nAll times: 510, 511, 531, 591, 591, 592, 609, 610, 616, 630, 633, 635, 642, 657, 657, 673, 673, 682, 725, 734, 735, 772, 774, 881, 893, 969, 1026, 1053, 1179, 1204ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.79 (Node median 856ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 2464,
            "range": "±449",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2299ms, Q3: 2748ms\nAll times: 1990, 2049, 2121, 2165, 2247, 2266, 2284, 2299, 2341, 2352, 2380, 2380, 2410, 2410, 2412, 2464, 2471, 2506, 2534, 2660, 2725, 2729, 2748, 2837, 2856, 3008, 3077, 3390, 4167, 4501ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.86 (Node median 2859ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 705,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 698ms, Q3: 711ms\nAll times: 688, 691, 693, 694, 697, 698, 698, 700, 700, 701, 705, 706, 706, 707, 707, 711, 713, 717, 717, 771ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 3374,
            "range": "±86",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3337ms, Q3: 3423ms\nAll times: 3027, 3056, 3221, 3233, 3335, 3337, 3343, 3354, 3361, 3363, 3374, 3380, 3389, 3409, 3421, 3423, 3426, 3466, 3729, 4131ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 732,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 730ms, Q3: 745ms\nAll times: 718, 724, 726, 728, 728, 730, 730, 730, 730, 731, 732, 735, 737, 741, 744, 745, 750, 753, 776, 829ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 572,
            "range": "±13",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 571ms, Q3: 584ms\nAll times: 556, 559, 562, 564, 567, 571, 571, 572, 572, 572, 572, 573, 573, 578, 584, 584, 586, 591, 592, 661ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.81 (Node median 705ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 2356,
            "range": "±196",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2196ms, Q3: 2392ms\nAll times: 2050, 2091, 2107, 2157, 2159, 2196, 2235, 2297, 2304, 2322, 2356, 2363, 2374, 2375, 2390, 2392, 2396, 2398, 2412, 3115ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.70 (Node median 3374ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1058,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1055ms, Q3: 1071ms\nAll times: 1036, 1037, 1044, 1052, 1054, 1055, 1055, 1056, 1057, 1057, 1058, 1059, 1060, 1060, 1061, 1071, 1077, 1078, 1078, 1191ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 3848,
            "range": "±42",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3833ms, Q3: 3875ms\nAll times: 3792, 3805, 3821, 3831, 3831, 3833, 3837, 3840, 3841, 3843, 3848, 3857, 3858, 3860, 3871, 3875, 3878, 3885, 3889, 4157ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 1083,
            "range": "±27",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1066ms, Q3: 1093ms\nAll times: 1046, 1054, 1054, 1063, 1064, 1066, 1073, 1075, 1075, 1077, 1083, 1086, 1089, 1090, 1093, 1093, 1093, 1094, 1099, 1103ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 961,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 951ms, Q3: 971ms\nAll times: 929, 947, 949, 949, 950, 951, 951, 956, 957, 961, 961, 962, 964, 964, 969, 971, 972, 979, 993, 1061ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.91 (Node median 1058ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2824,
            "range": "±223",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2667ms, Q3: 2890ms\nAll times: 2516, 2524, 2546, 2594, 2612, 2667, 2745, 2786, 2795, 2799, 2824, 2840, 2866, 2873, 2878, 2890, 2900, 2901, 2915, 3160ms\nRunner: AMD EPYC 7763 64-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.73 (Node median 3848ms on the same runner)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0bac06122a24e471a6f3f6ae72d1c5ab8e9c5b0",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-28T06:14:46+08:00",
          "tree_id": "199f543db40c076804b2fd9cf084ed9d69b493e4",
          "url": "https://github.com/DongLung/repomix/commit/e0bac06122a24e471a6f3f6ae72d1c5ab8e9c5b0"
        },
        "date": 1798410182804,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 923,
            "range": "±289",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 805ms, Q3: 1094ms\nAll times: 651, 712, 735, 743, 747, 785, 789, 805, 815, 834, 860, 870, 871, 879, 918, 923, 946, 955, 958, 971, 977, 1010, 1094, 1120, 1128, 1130, 1175, 1244, 1267, 1358ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 2656,
            "range": "±479",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2463ms, Q3: 2942ms\nAll times: 2264, 2268, 2271, 2311, 2313, 2332, 2458, 2463, 2477, 2480, 2497, 2535, 2555, 2569, 2572, 2656, 2663, 2758, 2758, 2774, 2798, 2939, 2942, 2984, 2992, 3060, 3064, 3097, 3246, 3568ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 954,
            "range": "±231",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 835ms, Q3: 1066ms\nAll times: 741, 745, 806, 816, 822, 824, 827, 835, 848, 892, 908, 909, 923, 943, 950, 954, 985, 993, 999, 1013, 1017, 1051, 1066, 1076, 1077, 1110, 1153, 1243, 1272, 1384ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 727,
            "range": "±223",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 620ms, Q3: 843ms\nAll times: 484, 551, 557, 577, 581, 605, 605, 620, 633, 634, 642, 658, 669, 701, 722, 727, 752, 758, 762, 766, 776, 802, 843, 855, 918, 923, 928, 954, 1022, 1023ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.79 (Node median 923ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 2097,
            "range": "±389",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1919ms, Q3: 2308ms\nAll times: 1465, 1748, 1757, 1771, 1803, 1842, 1883, 1919, 1935, 1942, 1951, 1963, 1991, 2004, 2062, 2097, 2137, 2174, 2208, 2224, 2252, 2252, 2308, 2370, 2423, 2531, 2568, 2639, 2804, 2962ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.79 (Node median 2656ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 473,
            "range": "±7",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 469ms, Q3: 476ms\nAll times: 466, 467, 468, 468, 468, 469, 469, 471, 472, 473, 473, 473, 473, 473, 475, 476, 479, 481, 481, 543ms\nRunner: Intel(R) Xeon(R) 6975P-C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 1760,
            "range": "±67",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1729ms, Q3: 1796ms\nAll times: 1645, 1650, 1690, 1703, 1725, 1729, 1737, 1740, 1743, 1758, 1760, 1770, 1771, 1780, 1789, 1796, 1800, 1807, 1845, 1985ms\nRunner: Intel(R) Xeon(R) 6975P-C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 490,
            "range": "±5",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 486ms, Q3: 491ms\nAll times: 480, 482, 484, 484, 485, 486, 486, 488, 489, 490, 490, 490, 490, 490, 491, 491, 493, 495, 512, 581ms\nRunner: Intel(R) Xeon(R) 6975P-C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 411,
            "range": "±8",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 406ms, Q3: 414ms\nAll times: 398, 399, 404, 405, 406, 406, 406, 406, 409, 410, 411, 411, 412, 413, 414, 414, 415, 415, 419, 424ms\nRunner: Intel(R) Xeon(R) 6975P-C x4\nRuntime: bun 1.5.0\nBun/Node: 0.87 (Node median 473ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 1487,
            "range": "±65",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1452ms, Q3: 1517ms\nAll times: 1386, 1404, 1407, 1415, 1440, 1452, 1466, 1471, 1479, 1480, 1487, 1496, 1498, 1501, 1512, 1517, 1519, 1534, 1566, 1701ms\nRunner: Intel(R) Xeon(R) 6975P-C x4\nRuntime: bun 1.5.0\nBun/Node: 0.84 (Node median 1760ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 912,
            "range": "±17",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 903ms, Q3: 920ms\nAll times: 879, 884, 896, 897, 901, 903, 904, 906, 908, 909, 912, 915, 916, 916, 917, 920, 926, 928, 932, 937ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 2927,
            "range": "±102",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2876ms, Q3: 2978ms\nAll times: 2710, 2833, 2844, 2858, 2863, 2876, 2888, 2909, 2922, 2926, 2927, 2931, 2943, 2947, 2948, 2978, 3002, 3009, 3009, 3062ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 943,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 932ms, Q3: 950ms\nAll times: 916, 920, 921, 923, 927, 932, 935, 935, 936, 942, 943, 946, 947, 947, 948, 950, 954, 956, 959, 967ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 847,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 836ms, Q3: 858ms\nAll times: 825, 826, 827, 828, 828, 836, 838, 842, 843, 846, 847, 849, 850, 854, 857, 858, 859, 860, 863, 864ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.93 (Node median 912ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2430,
            "range": "±53",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2391ms, Q3: 2444ms\nAll times: 2300, 2364, 2377, 2377, 2379, 2391, 2398, 2408, 2424, 2429, 2430, 2431, 2434, 2436, 2437, 2444, 2456, 2462, 2472, 2475ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.83 (Node median 2927ms on the same runner)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1535b45cb13a9655992aa847b48a37d46ebdfb74",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-29T06:16:15+08:00",
          "tree_id": "3e2e7cf97b01219c345ab979edb758c75e518afc",
          "url": "https://github.com/DongLung/repomix/commit/1535b45cb13a9655992aa847b48a37d46ebdfb74"
        },
        "date": 1798496832784,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 690,
            "range": "±197",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 554ms, Q3: 751ms\nAll times: 478, 494, 497, 501, 502, 515, 528, 554, 595, 602, 624, 640, 652, 653, 654, 690, 702, 706, 706, 717, 736, 737, 751, 815, 816, 830, 837, 982, 983, 1009ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 2070,
            "range": "±760",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1619ms, Q3: 2379ms\nAll times: 1511, 1532, 1538, 1549, 1570, 1578, 1589, 1619, 1825, 1846, 1939, 1940, 1958, 1976, 1992, 2070, 2174, 2185, 2250, 2350, 2357, 2359, 2379, 2395, 2478, 2571, 2701, 2790, 2826, 3037ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 717,
            "range": "±221",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 581ms, Q3: 802ms\nAll times: 519, 540, 548, 553, 555, 556, 574, 581, 594, 594, 599, 611, 647, 658, 695, 717, 727, 734, 746, 763, 764, 766, 802, 830, 902, 914, 922, 941, 951, 1098ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 565,
            "range": "±157",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 487ms, Q3: 644ms\nAll times: 422, 433, 439, 444, 444, 448, 463, 487, 493, 501, 511, 521, 533, 546, 557, 565, 569, 586, 589, 629, 632, 639, 644, 699, 719, 721, 738, 782, 817, 833ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.82 (Node median 690ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 1751,
            "range": "±431",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1594ms, Q3: 2025ms\nAll times: 1319, 1372, 1377, 1390, 1489, 1518, 1593, 1594, 1595, 1609, 1633, 1645, 1709, 1714, 1734, 1751, 1857, 1860, 1873, 1890, 1956, 2000, 2025, 2035, 2055, 2077, 2172, 2207, 2253, 2354ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.85 (Node median 2070ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 752,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 737ms, Q3: 765ms\nAll times: 723, 726, 727, 733, 735, 737, 741, 742, 745, 747, 752, 755, 755, 759, 764, 765, 766, 777, 822, 823ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 2723,
            "range": "±53",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2690ms, Q3: 2743ms\nAll times: 2595, 2613, 2637, 2651, 2671, 2690, 2700, 2710, 2715, 2721, 2723, 2738, 2739, 2740, 2740, 2743, 2756, 2756, 2786, 2802ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 769,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 761ms, Q3: 783ms\nAll times: 753, 753, 755, 759, 759, 761, 762, 763, 765, 766, 769, 771, 772, 774, 775, 783, 789, 844, 864, 870ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 587,
            "range": "±11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 583ms, Q3: 594ms\nAll times: 573, 574, 574, 579, 583, 583, 583, 585, 585, 586, 587, 590, 590, 591, 592, 594, 609, 623, 700, 707ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.78 (Node median 752ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 2202,
            "range": "±150",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2089ms, Q3: 2239ms\nAll times: 2018, 2035, 2073, 2083, 2084, 2089, 2107, 2120, 2151, 2162, 2202, 2204, 2234, 2238, 2239, 2239, 2253, 2281, 2333, 2487ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.81 (Node median 2723ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 999,
            "range": "±9",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 995ms, Q3: 1004ms\nAll times: 989, 990, 990, 991, 992, 995, 996, 997, 998, 999, 999, 1000, 1001, 1002, 1002, 1004, 1012, 1013, 1024, 1031ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 3023,
            "range": "±114",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2978ms, Q3: 3092ms\nAll times: 2868, 2895, 2927, 2958, 2961, 2978, 2986, 2993, 2999, 3001, 3023, 3052, 3075, 3079, 3084, 3092, 3099, 3106, 3117, 3147ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 1019,
            "range": "±21",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1011ms, Q3: 1032ms\nAll times: 1006, 1008, 1009, 1010, 1010, 1011, 1012, 1014, 1015, 1017, 1019, 1021, 1022, 1024, 1025, 1032, 1036, 1039, 1059, 1065ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 902,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 894ms, Q3: 913ms\nAll times: 881, 884, 884, 888, 890, 894, 895, 895, 896, 897, 902, 902, 906, 908, 909, 913, 920, 920, 939, 969ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.90 (Node median 999ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2557,
            "range": "±42",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2532ms, Q3: 2574ms\nAll times: 2405, 2458, 2518, 2523, 2525, 2532, 2535, 2538, 2539, 2557, 2557, 2558, 2561, 2561, 2566, 2574, 2583, 2590, 2593, 2642ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.85 (Node median 3023ms on the same runner)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f71e4dd6441601727466f1e1d050c93b74b6eb04",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-30T06:15:01+08:00",
          "tree_id": "77cdf30ddc4afbca95665050e7d6f19bf347365f",
          "url": "https://github.com/DongLung/repomix/commit/f71e4dd6441601727466f1e1d050c93b74b6eb04"
        },
        "date": 1798583217635,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 589,
            "range": "±92",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 529ms, Q3: 621ms\nAll times: 465, 477, 484, 488, 500, 516, 528, 529, 531, 546, 548, 551, 563, 566, 588, 589, 595, 600, 603, 603, 616, 619, 621, 667, 684, 685, 699, 728, 767, 785ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 249.1 MiB (Q1 247.6, Q3 249.8)\nAll peaks: 243.5, 244.8, 245.1, 245.7, 247, 247.4, 247.4, 247.6, 247.8, 247.9, 248, 248.5, 248.6, 248.8, 248.9, 249.1, 249.1, 249.2, 249.2, 249.5, 249.6, 249.8, 249.8, 249.9, 249.9, 250, 250, 250.5, 250.5, 250.7 MiB"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 1693,
            "range": "±198",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1635ms, Q3: 1833ms\nAll times: 1557, 1568, 1574, 1608, 1620, 1620, 1624, 1635, 1651, 1653, 1656, 1660, 1665, 1679, 1687, 1693, 1743, 1758, 1758, 1771, 1777, 1822, 1833, 1871, 1916, 2001, 2010, 2117, 2287, 2630ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 898.8 MiB (Q1 888.5, Q3 906.2)\nAll peaks: 848.1, 861, 879.9, 881.9, 883, 886.2, 888, 888.5, 888.5, 888.8, 890.3, 890.8, 895.6, 896.6, 896.6, 898.8, 898.9, 900, 900.7, 903.6, 904.2, 905.1, 906.2, 909.9, 911, 911.1, 911.2, 912.1, 912.6, 920.6 MiB"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 605,
            "range": "±77",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 564ms, Q3: 641ms\nAll times: 480, 503, 512, 539, 543, 549, 549, 564, 567, 571, 576, 585, 591, 603, 604, 605, 616, 617, 621, 621, 622, 636, 641, 656, 669, 671, 699, 701, 702, 729ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 269.9 MiB (Q1 269.1, Q3 270.6)\nAll peaks: 266.8, 268, 268.4, 268.6, 268.8, 268.9, 268.9, 269.1, 269.1, 269.2, 269.4, 269.4, 269.6, 269.7, 269.8, 269.9, 270.2, 270.2, 270.3, 270.3, 270.4, 270.4, 270.6, 270.7, 270.8, 270.9, 271.2, 271.3, 271.7, 272.4 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 468,
            "range": "±55",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 451ms, Q3: 506ms\nAll times: 400, 419, 422, 439, 439, 441, 445, 451, 452, 453, 454, 455, 455, 465, 466, 468, 471, 472, 474, 475, 490, 495, 506, 508, 512, 534, 564, 619, 642, 684ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.79 (Node median 589ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 1547,
            "range": "±193",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1458ms, Q3: 1651ms\nAll times: 1357, 1397, 1397, 1414, 1434, 1444, 1445, 1458, 1492, 1510, 1518, 1524, 1530, 1535, 1547, 1547, 1559, 1562, 1606, 1615, 1645, 1650, 1651, 1671, 1703, 1703, 1745, 1783, 1883, 1897ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.91 (Node median 1693ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 798,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 789ms, Q3: 807ms\nAll times: 767, 783, 784, 784, 785, 789, 794, 794, 796, 797, 798, 799, 800, 804, 805, 807, 827, 875, 888, 896ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 256.2 MiB (Q1 255.7, Q3 256.6)\nAll peaks: 251, 252.9, 255.1, 255.6, 255.6, 255.7, 255.7, 255.7, 256.1, 256.1, 256.2, 256.2, 256.2, 256.4, 256.6, 256.6, 257.2, 257.2, 257.6, 259.1 MiB"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 2930,
            "range": "±138",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2867ms, Q3: 3005ms\nAll times: 2774, 2811, 2829, 2829, 2859, 2867, 2881, 2884, 2894, 2897, 2930, 2939, 2951, 2978, 2993, 3005, 3031, 3040, 3189, 3196ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 985.3 MiB (Q1 964.2, Q3 992.1)\nAll peaks: 937.7, 943.5, 950.9, 958.1, 963.9, 964.2, 974.5, 980.7, 982.6, 983.6, 985.3, 988.9, 989.1, 991.1, 992.1, 992.1, 994.3, 995.2, 998, 1002.6 MiB"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 832,
            "range": "±22",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 819ms, Q3: 841ms\nAll times: 806, 806, 811, 811, 812, 819, 821, 822, 826, 828, 832, 832, 835, 841, 841, 841, 851, 864, 876, 916ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 269.2 MiB (Q1 268.5, Q3 269.6)\nAll peaks: 267.3, 267.5, 267.6, 267.6, 268.5, 268.5, 268.7, 268.9, 268.9, 269.2, 269.2, 269.3, 269.4, 269.5, 269.6, 269.6, 269.7, 270, 270, 272 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 620,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 615ms, Q3: 633ms\nAll times: 603, 605, 614, 614, 615, 615, 615, 617, 617, 619, 620, 626, 627, 629, 630, 633, 634, 637, 647, 727ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.78 (Node median 798ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 2332,
            "range": "±96",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2290ms, Q3: 2386ms\nAll times: 2207, 2216, 2229, 2253, 2288, 2290, 2291, 2296, 2297, 2310, 2332, 2340, 2346, 2352, 2364, 2386, 2397, 2401, 2433, 2586ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.80 (Node median 2930ms on the same runner)"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1068,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1059ms, Q3: 1077ms\nAll times: 1047, 1050, 1054, 1055, 1056, 1059, 1063, 1067, 1067, 1067, 1068, 1069, 1069, 1071, 1074, 1077, 1085, 1117, 1119, 1200ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1\nPeak RSS: 213.2 MiB (Q1 207.1, Q3 213.7)\nAll peaks: 204.6, 205.8, 205.8, 206.2, 206.5, 207.1, 207.1, 211.2, 212.2, 212.8, 213.2, 213.2, 213.3, 213.5, 213.5, 213.7, 213.9, 214, 214.3, 214.5 MiB"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 3157,
            "range": "±82",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3115ms, Q3: 3197ms\nAll times: 2982, 3032, 3072, 3109, 3113, 3115, 3124, 3126, 3143, 3153, 3157, 3160, 3177, 3181, 3192, 3197, 3216, 3218, 3221, 3432ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1\nPeak RSS: 834 MiB (Q1 822.8, Q3 843.6)\nAll peaks: 809.3, 812.1, 816.8, 818.1, 821.3, 822.8, 823.2, 825.1, 831.6, 833.9, 834, 834.6, 835, 842.6, 843.6, 843.6, 845.5, 846.2, 846.6, 860.5 MiB"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 1104,
            "range": "±19",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1092ms, Q3: 1111ms\nAll times: 1076, 1081, 1086, 1091, 1092, 1092, 1095, 1100, 1102, 1103, 1104, 1108, 1108, 1108, 1109, 1111, 1114, 1121, 1122, 1127ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1\nPeak RSS: 218.8 MiB (Q1 218.3, Q3 219.6)\nAll peaks: 211.7, 212.7, 213, 213.3, 218.1, 218.3, 218.5, 218.6, 218.8, 218.8, 218.8, 219, 219.2, 219.2, 219.3, 219.6, 219.6, 220.3, 221, 221.8 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 984,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 976ms, Q3: 992ms\nAll times: 967, 968, 970, 970, 976, 976, 977, 978, 978, 978, 984, 984, 986, 990, 991, 992, 992, 992, 1012, 1117ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.92 (Node median 1068ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2616,
            "range": "±67",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2606ms, Q3: 2673ms\nAll times: 2527, 2582, 2592, 2599, 2600, 2606, 2608, 2610, 2612, 2615, 2616, 2617, 2641, 2651, 2651, 2673, 2700, 2755, 2810, 2846ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.83 (Node median 3157ms on the same runner)"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f881b4fc18638ca6bb5efd61d1a2123f5c753632",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2026-12-31T06:16:15+08:00",
          "tree_id": "347a364caf6aa440b01708bfa8841ca332a012e5",
          "url": "https://github.com/DongLung/repomix/commit/f881b4fc18638ca6bb5efd61d1a2123f5c753632"
        },
        "date": 1798669446501,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 786,
            "range": "±344",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 662ms, Q3: 1006ms\nAll times: 514, 556, 567, 598, 647, 650, 658, 662, 674, 684, 686, 692, 700, 758, 766, 786, 814, 820, 842, 843, 901, 928, 1006, 1023, 1074, 1102, 1118, 1235, 1289, 1711ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 249.4 MiB (Q1 242.4, Q3 250.6)\nAll peaks: 240.3, 241, 241.6, 241.9, 242, 242.1, 242.1, 242.4, 242.4, 242.8, 242.9, 246.6, 247.4, 247.9, 249.3, 249.4, 249.7, 250, 250.1, 250.1, 250.2, 250.4, 250.6, 251, 251, 251.5, 251.5, 251.6, 252, 255.6 MiB"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 2349,
            "range": "±341",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2127ms, Q3: 2468ms\nAll times: 1705, 1762, 1870, 1917, 1920, 1987, 2046, 2127, 2144, 2166, 2170, 2208, 2253, 2270, 2285, 2349, 2363, 2376, 2378, 2400, 2436, 2440, 2468, 2586, 2660, 2675, 3044, 3089, 3187, 3495ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 904.3 MiB (Q1 896.1, Q3 908.6)\nAll peaks: 878.9, 880, 887.1, 888.4, 892, 892.1, 893.3, 896.1, 897, 897, 897.7, 898.7, 901, 902.3, 903.7, 904.3, 904.7, 904.8, 904.9, 905.5, 906, 906.2, 908.6, 909.6, 909.8, 912.8, 915.7, 916.3, 918.2, 920 MiB"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 815,
            "range": "±218",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 756ms, Q3: 974ms\nAll times: 580, 610, 662, 712, 724, 734, 736, 756, 759, 769, 772, 773, 773, 793, 809, 815, 834, 838, 842, 848, 931, 953, 974, 981, 986, 989, 992, 1145, 1174, 1528ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 263.8 MiB (Q1 262.9, Q3 264.3)\nAll peaks: 262, 262.3, 262.4, 262.4, 262.4, 262.5, 262.6, 262.9, 263, 263.2, 263.3, 263.5, 263.6, 263.6, 263.7, 263.8, 263.9, 264.1, 264.1, 264.1, 264.2, 264.3, 264.3, 264.5, 264.6, 264.9, 264.9, 265.4, 266.4, 276.5 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 621,
            "range": "±170",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 568ms, Q3: 738ms\nAll times: 500, 510, 545, 552, 552, 553, 554, 568, 570, 575, 586, 597, 602, 602, 604, 621, 627, 645, 646, 658, 678, 678, 738, 743, 794, 797, 876, 905, 1105, 1382ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.79 (Node median 786ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 2174,
            "range": "±660",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 1921ms, Q3: 2581ms\nAll times: 1479, 1651, 1667, 1824, 1850, 1869, 1916, 1921, 1922, 1929, 1938, 1960, 2026, 2039, 2142, 2174, 2220, 2349, 2397, 2436, 2453, 2537, 2581, 2614, 2693, 2791, 2817, 2889, 2966, 3002ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.93 (Node median 2349ms on the same runner)"
          },
          {
            "name": "Repomix Pack cold (macOS)",
            "value": 1552,
            "range": "±311",
            "unit": "ms",
            "extra": "Median of 10 runs\nQ1: 1315ms, Q3: 1626ms\nAll times: 1018, 1230, 1315, 1333, 1475, 1552, 1607, 1626, 1786, 1862ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 390.4 MiB (Q1 387.4, Q3 392.7)\nAll peaks: 375, 385.5, 387.4, 388.8, 388.9, 390.4, 391.2, 392.7, 393, 395.1 MiB"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 868,
            "range": "±26",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 852ms, Q3: 878ms\nAll times: 837, 839, 847, 847, 850, 852, 857, 858, 860, 863, 868, 869, 873, 877, 877, 878, 884, 885, 887, 969ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 253.2 MiB (Q1 251.1, Q3 253.7)\nAll peaks: 248.2, 249.7, 250.4, 250.5, 250.8, 251.1, 251.2, 251.9, 252.1, 252.8, 253.2, 253.3, 253.4, 253.7, 253.7, 253.7, 253.8, 254.2, 254.8, 255 MiB"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 3033,
            "range": "±112",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2992ms, Q3: 3104ms\nAll times: 2927, 2941, 2944, 2949, 2965, 2992, 2998, 3025, 3030, 3031, 3033, 3062, 3064, 3080, 3101, 3104, 3105, 3146, 3156, 3555ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 971.4 MiB (Q1 958.3, Q3 978.7)\nAll peaks: 936.4, 939.1, 943.2, 944.8, 955.3, 958.3, 963.8, 966.5, 967.6, 967.8, 971.4, 971.7, 974.2, 975.9, 978, 978.7, 981, 990.2, 992.9, 993.7 MiB"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 889,
            "range": "±16",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 881ms, Q3: 897ms\nAll times: 867, 875, 877, 879, 879, 881, 882, 884, 884, 885, 889, 890, 891, 893, 894, 897, 898, 901, 904, 1013ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 265.6 MiB (Q1 264.4, Q3 266.7)\nAll peaks: 263.7, 263.8, 264.1, 264.3, 264.4, 264.4, 264.4, 265.3, 265.3, 265.4, 265.6, 265.6, 265.8, 266, 266.4, 266.7, 266.8, 266.9, 267.1, 269.4 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 679,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 672ms, Q3: 686ms\nAll times: 666, 667, 668, 671, 672, 672, 673, 673, 673, 679, 679, 679, 680, 681, 685, 686, 688, 692, 728, 767ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.78 (Node median 868ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 2459,
            "range": "±61",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2422ms, Q3: 2483ms\nAll times: 2330, 2357, 2414, 2419, 2420, 2422, 2436, 2444, 2451, 2455, 2459, 2462, 2469, 2469, 2477, 2483, 2511, 2547, 2749, 2757ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.81 (Node median 3033ms on the same runner)"
          },
          {
            "name": "Repomix Pack cold (Linux)",
            "value": 1711,
            "range": "±63",
            "unit": "ms",
            "extra": "Median of 10 runs\nQ1: 1702ms, Q3: 1765ms\nAll times: 1699, 1702, 1702, 1704, 1710, 1711, 1718, 1765, 1783, 2012ms\nRunner: AMD EPYC 7763 64-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 466.5 MiB (Q1 464.9, Q3 467.3)\nAll peaks: 464.4, 464.7, 464.9, 465.3, 465.5, 466.5, 466.6, 467.3, 467.6, 468.1 MiB"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 1172,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1165ms, Q3: 1185ms\nAll times: 1146, 1154, 1158, 1160, 1165, 1165, 1166, 1167, 1167, 1170, 1172, 1177, 1177, 1179, 1185, 1185, 1186, 1188, 1204, 1221ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1\nPeak RSS: 206.1 MiB (Q1 205.1, Q3 206.7)\nAll peaks: 204.3, 204.7, 204.8, 205, 205, 205.1, 205.5, 205.8, 205.8, 205.9, 206.1, 206.1, 206.1, 206.4, 206.4, 206.7, 206.9, 207, 207.1, 207.2 MiB"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 3402,
            "range": "±135",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 3324ms, Q3: 3459ms\nAll times: 3263, 3290, 3306, 3322, 3323, 3324, 3352, 3396, 3400, 3400, 3402, 3415, 3416, 3432, 3451, 3459, 3466, 3470, 3489, 3586ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1\nPeak RSS: 830.5 MiB (Q1 825.6, Q3 838.2)\nAll peaks: 812.4, 813.3, 821.7, 822, 822.8, 825.6, 825.9, 827.8, 828.4, 829.3, 830.5, 831.3, 832.6, 833.1, 833.5, 838.2, 838.6, 838.7, 842.5, 843.1 MiB"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 1197,
            "range": "±11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1188ms, Q3: 1199ms\nAll times: 1170, 1183, 1183, 1185, 1187, 1188, 1192, 1194, 1196, 1197, 1197, 1197, 1198, 1198, 1199, 1199, 1208, 1214, 1226, 1258ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1\nPeak RSS: 207.9 MiB (Q1 207.3, Q3 208.4)\nAll peaks: 206.5, 206.6, 206.7, 207.1, 207.2, 207.3, 207.3, 207.3, 207.5, 207.6, 207.9, 208, 208, 208, 208.3, 208.4, 208.6, 208.9, 209.4, 209.5 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 1056,
            "range": "±15",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1049ms, Q3: 1064ms\nAll times: 1036, 1039, 1040, 1041, 1048, 1049, 1049, 1050, 1056, 1056, 1056, 1057, 1057, 1062, 1064, 1064, 1064, 1065, 1065, 1071ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.90 (Node median 1172ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2867,
            "range": "±55",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2842ms, Q3: 2897ms\nAll times: 2752, 2776, 2801, 2818, 2840, 2842, 2851, 2855, 2859, 2866, 2867, 2867, 2871, 2873, 2877, 2897, 2904, 2911, 2916, 2960ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: bun 1.5.0\nBun/Node: 0.84 (Node median 3402ms on the same runner)"
          },
          {
            "name": "Repomix Pack cold (Windows)",
            "value": 2002,
            "range": "±34",
            "unit": "ms",
            "extra": "Median of 10 runs\nQ1: 1993ms, Q3: 2027ms\nAll times: 1968, 1987, 1993, 1999, 2000, 2002, 2009, 2027, 2028, 2035ms\nRunner: INTEL(R) XEON(R) PLATINUM 8573C x4\nRuntime: node v26.15.1\nPeak RSS: 396.9 MiB (Q1 393.8, Q3 398.5)\nAll peaks: 392.5, 392.5, 393.8, 395.2, 396.4, 396.9, 397.9, 398.5, 398.9, 400.9 MiB"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dll@g-mail.nsysu.edu.tw",
            "name": "DongLung",
            "username": "DongLung"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee66ed0b6ad6246eb8c25c76d417643fe39e8da3",
          "message": "Merge branch 'yamadashy:main' into main",
          "timestamp": "2027-01-01T06:15:43+08:00",
          "tree_id": "c86a50fcb2f04bc7e2bae56a317f5ed5be93935c",
          "url": "https://github.com/DongLung/repomix/commit/ee66ed0b6ad6246eb8c25c76d417643fe39e8da3"
        },
        "date": 1798755823826,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "Repomix Pack (macOS)",
            "value": 933,
            "range": "±322",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 813ms, Q3: 1135ms\nAll times: 608, 705, 715, 752, 774, 776, 802, 813, 821, 838, 849, 870, 872, 891, 924, 933, 970, 983, 1019, 1043, 1064, 1075, 1135, 1153, 1177, 1202, 1224, 1233, 1310, 1405ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 237.5 MiB (Q1 236.7, Q3 237.9)\nAll peaks: 236, 236.2, 236.3, 236.6, 236.6, 236.6, 236.6, 236.7, 236.8, 237, 237, 237, 237, 237.1, 237.5, 237.5, 237.5, 237.5, 237.6, 237.7, 237.7, 237.8, 237.9, 238.1, 238.2, 239.3, 239.5, 239.8, 239.8, 241.7 MiB"
          },
          {
            "name": "Repomix Pack --compress (macOS)",
            "value": 2901,
            "range": "±548",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2574ms, Q3: 3122ms\nAll times: 1976, 2283, 2293, 2342, 2424, 2490, 2529, 2574, 2574, 2593, 2622, 2673, 2697, 2766, 2899, 2901, 2903, 2953, 2959, 3008, 3021, 3058, 3122, 3261, 3352, 3399, 3556, 3757, 3957, 4594ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 899.4 MiB (Q1 892.8, Q3 905.9)\nAll peaks: 860.2, 870, 876.6, 881.5, 885.7, 886.7, 889.9, 892.8, 892.8, 895, 895.5, 896.6, 896.7, 897.1, 898.9, 899.4, 899.9, 901, 901.9, 902.8, 902.9, 903.2, 905.9, 906.1, 910, 910.7, 913.8, 914.4, 914.6, 919 MiB"
          },
          {
            "name": "Repomix Pack --style json (macOS)",
            "value": 978,
            "range": "±337",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 871ms, Q3: 1208ms\nAll times: 727, 758, 769, 778, 812, 820, 853, 871, 887, 918, 923, 928, 932, 940, 940, 978, 985, 985, 1013, 1022, 1146, 1203, 1208, 1218, 1241, 1302, 1395, 1585, 1598, 1634ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 264.5 MiB (Q1 263.9, Q3 265)\nAll peaks: 261.2, 262.8, 262.9, 263, 263, 263, 263.5, 263.9, 263.9, 264, 264, 264, 264.2, 264.3, 264.3, 264.5, 264.6, 264.7, 264.8, 264.8, 264.9, 264.9, 265, 265, 265.2, 265.3, 266.3, 266.4, 268.5, 268.8 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (macOS)",
            "value": 748,
            "range": "±324",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 667ms, Q3: 991ms\nAll times: 540, 593, 637, 637, 646, 651, 652, 667, 674, 695, 705, 723, 727, 737, 743, 748, 782, 798, 837, 929, 942, 965, 991, 1021, 1028, 1068, 1078, 1098, 1119, 1159ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.80 (Node median 933ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (macOS)",
            "value": 2541,
            "range": "±688",
            "unit": "ms",
            "extra": "Median of 30 runs\nQ1: 2194ms, Q3: 2882ms\nAll times: 2070, 2096, 2123, 2137, 2150, 2173, 2179, 2194, 2202, 2209, 2220, 2339, 2440, 2462, 2539, 2541, 2582, 2583, 2655, 2689, 2732, 2873, 2882, 3032, 3125, 3306, 3307, 3428, 3551, 4179ms\nRunner: Apple M1 (Virtual) x3\nRuntime: bun 1.5.0\nBun/Node: 0.88 (Node median 2901ms on the same runner)"
          },
          {
            "name": "Repomix Pack cold (macOS)",
            "value": 1948,
            "range": "±324",
            "unit": "ms",
            "extra": "Median of 10 runs\nQ1: 1770ms, Q3: 2094ms\nAll times: 1476, 1654, 1770, 1847, 1916, 1948, 2041, 2094, 2345, 2668ms\nRunner: Apple M1 (Virtual) x3\nRuntime: node v26.15.1\nPeak RSS: 373.2 MiB (Q1 372, Q3 375.9)\nAll peaks: 369.4, 370.8, 372, 372.4, 373, 373.2, 375.9, 375.9, 379.6, 381.6 MiB"
          },
          {
            "name": "Repomix Pack (Linux)",
            "value": 635,
            "range": "±18",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 629ms, Q3: 647ms\nAll times: 619, 621, 624, 627, 627, 629, 631, 632, 633, 635, 635, 642, 645, 645, 645, 647, 650, 650, 654, 730ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 244.3 MiB (Q1 243.6, Q3 245.1)\nAll peaks: 241.5, 242.6, 242.7, 242.9, 243.3, 243.6, 243.8, 243.8, 244, 244.2, 244.3, 244.5, 244.5, 244.6, 244.7, 245.1, 245.4, 245.8, 245.8, 247.6 MiB"
          },
          {
            "name": "Repomix Pack --compress (Linux)",
            "value": 2321,
            "range": "±100",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2237ms, Q3: 2337ms\nAll times: 2168, 2197, 2207, 2217, 2231, 2237, 2239, 2249, 2316, 2321, 2321, 2323, 2327, 2328, 2332, 2337, 2340, 2346, 2348, 2406ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 972.1 MiB (Q1 947.8, Q3 980.8)\nAll peaks: 930.5, 938.1, 944, 944.1, 946.5, 947.8, 955.9, 956.4, 957.5, 957.6, 972.1, 972.5, 976.5, 977, 979.9, 980.8, 981.9, 983, 983.3, 986.5 MiB"
          },
          {
            "name": "Repomix Pack --style json (Linux)",
            "value": 666,
            "range": "±14",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 661ms, Q3: 675ms\nAll times: 650, 659, 660, 660, 660, 661, 664, 664, 665, 666, 666, 667, 668, 672, 674, 675, 683, 689, 697, 718ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 265.5 MiB (Q1 264.8, Q3 266.5)\nAll peaks: 263, 263.8, 263.9, 264, 264.8, 264.8, 265.1, 265.2, 265.3, 265.3, 265.5, 266, 266.1, 266.3, 266.3, 266.5, 266.7, 266.9, 274.1, 274.3 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (Linux)",
            "value": 520,
            "range": "±8",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 513ms, Q3: 521ms\nAll times: 502, 505, 507, 507, 513, 513, 513, 515, 517, 518, 520, 520, 521, 521, 521, 521, 522, 524, 527, 533ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.82 (Node median 635ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Linux)",
            "value": 1826,
            "range": "±59",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 1792ms, Q3: 1851ms\nAll times: 1768, 1769, 1778, 1781, 1782, 1792, 1804, 1810, 1819, 1821, 1826, 1830, 1839, 1843, 1848, 1851, 1859, 1869, 1873, 1906ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: bun 1.5.0\nBun/Node: 0.79 (Node median 2321ms on the same runner)"
          },
          {
            "name": "Repomix Pack cold (Linux)",
            "value": 1347,
            "range": "±28",
            "unit": "ms",
            "extra": "Median of 10 runs\nQ1: 1332ms, Q3: 1360ms\nAll times: 1327, 1328, 1332, 1335, 1337, 1347, 1352, 1360, 1374, 1380ms\nRunner: AMD EPYC 9V74 80-Core Processor x4\nRuntime: node v26.15.1\nPeak RSS: 448.7 MiB (Q1 447, Q3 449.5)\nAll peaks: 445.4, 446.1, 447, 447.8, 448.4, 448.7, 449.1, 449.5, 449.8, 450.7 MiB"
          },
          {
            "name": "Repomix Pack (Windows)",
            "value": 975,
            "range": "±24",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 966ms, Q3: 990ms\nAll times: 957, 961, 961, 962, 962, 966, 966, 972, 972, 974, 975, 975, 983, 985, 989, 990, 993, 993, 1010, 1080ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: node v26.15.1\nPeak RSS: 211.1 MiB (Q1 210.5, Q3 211.9)\nAll peaks: 209.7, 210, 210.1, 210.4, 210.4, 210.5, 210.6, 210.6, 210.6, 210.8, 211.1, 211.1, 211.2, 211.4, 211.4, 211.9, 211.9, 212.2, 212.3, 212.4 MiB"
          },
          {
            "name": "Repomix Pack --compress (Windows)",
            "value": 2717,
            "range": "±111",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2656ms, Q3: 2767ms\nAll times: 2596, 2600, 2652, 2655, 2655, 2656, 2673, 2698, 2703, 2706, 2717, 2729, 2746, 2746, 2747, 2767, 2770, 2794, 2812, 2964ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: node v26.15.1\nPeak RSS: 833.6 MiB (Q1 828.1, Q3 842.8)\nAll peaks: 817.9, 821.6, 823.6, 823.8, 825.5, 828.1, 828.9, 830.2, 832.6, 833.6, 833.6, 836.6, 836.8, 837.9, 842.4, 842.8, 843.2, 846.6, 847.7, 849.9 MiB"
          },
          {
            "name": "Repomix Pack --style json (Windows)",
            "value": 994,
            "range": "±20",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 985ms, Q3: 1005ms\nAll times: 976, 978, 981, 982, 984, 985, 987, 988, 991, 993, 994, 995, 996, 997, 1004, 1005, 1008, 1011, 1012, 1015ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: node v26.15.1\nPeak RSS: 215.9 MiB (Q1 214.6, Q3 216.5)\nAll peaks: 211.8, 212.8, 214.1, 214.5, 214.6, 214.6, 214.8, 215.1, 215.3, 215.8, 215.9, 216, 216.1, 216.4, 216.4, 216.5, 216.6, 217, 217.2, 217.3 MiB"
          },
          {
            "name": "Repomix Pack [Bun] (Windows)",
            "value": 881,
            "range": "±11",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 873ms, Q3: 884ms\nAll times: 862, 863, 867, 870, 871, 873, 878, 879, 880, 880, 881, 881, 882, 883, 883, 884, 884, 895, 899, 906ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.90 (Node median 975ms on the same runner)"
          },
          {
            "name": "Repomix Pack --compress [Bun] (Windows)",
            "value": 2269,
            "range": "±39",
            "unit": "ms",
            "extra": "Median of 20 runs\nQ1: 2255ms, Q3: 2294ms\nAll times: 2165, 2176, 2180, 2208, 2235, 2255, 2259, 2259, 2259, 2264, 2269, 2282, 2288, 2292, 2293, 2294, 2294, 2315, 2328, 2768ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: bun 1.5.0\nBun/Node: 0.84 (Node median 2717ms on the same runner)"
          },
          {
            "name": "Repomix Pack cold (Windows)",
            "value": 1724,
            "range": "±27",
            "unit": "ms",
            "extra": "Median of 10 runs\nQ1: 1711ms, Q3: 1738ms\nAll times: 1689, 1708, 1711, 1720, 1723, 1724, 1737, 1738, 1755, 1952ms\nRunner: AMD EPYC 9V74 80-Core Processor                 x4\nRuntime: node v26.15.1\nPeak RSS: 395.6 MiB (Q1 395.3, Q3 396.6)\nAll peaks: 392.6, 393.2, 395.3, 395.3, 395.6, 395.6, 396.3, 396.6, 398.7, 399.3 MiB"
          }
        ]
      }
    ]
  }
}