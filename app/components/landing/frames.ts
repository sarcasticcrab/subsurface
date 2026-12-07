// Generated from the landing storyboard drawings. Edit the storyboard generator, not this file.
export type FrameLayers = { bg: string | null; back: string; fg: string; top: string };
export const CRAYON_DEFS = "<defs><filter id=\"crayon3\" x=\"-5%\" y=\"-5%\" width=\"110%\" height=\"110%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.035\" numOctaves=\"2\" seed=\"4\" result=\"warp\"></feTurbulence><feDisplacementMap in=\"SourceGraphic\" in2=\"warp\" scale=\"1.3\" xChannelSelector=\"R\" yChannelSelector=\"G\" result=\"wob\"></feDisplacementMap><feTurbulence type=\"fractalNoise\" baseFrequency=\"1.1\" numOctaves=\"2\" seed=\"9\" result=\"grain\"></feTurbulence><feColorMatrix in=\"grain\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3 0 0 0 2.3\" result=\"mask\"></feColorMatrix><feComposite in=\"wob\" in2=\"mask\" operator=\"in\"></feComposite></filter><linearGradient id=\"band\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\".2\" stop-color=\"#2b1b12\"></stop><stop offset=\".2\" stop-color=\"#efb0ca\"></stop><stop offset=\".8\" stop-color=\"#efb0ca\"></stop><stop offset=\".8\" stop-color=\"#24443d\"></stop></linearGradient><linearGradient id=\"split2\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0.44\" stop-color=\"#efb0ca\"></stop><stop offset=\"0.44\" stop-color=\"#f5c86a\"></stop></linearGradient><linearGradient id=\"split\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0.406\" stop-color=\"#24443d\"></stop><stop offset=\"0.406\" stop-color=\"#efb0ca\"></stop></linearGradient></defs>";
export const FRAMES: Record<string, FrameLayers> = {
"i_sit": {
"bg": "#2C3328",
"back": "",
"fg": "<ellipse cx=\"161\" cy=\"151\" rx=\"13\" ry=\"2.0\" fill=\"#0e120d\" opacity=\"0.35\"></ellipse>",
"top": ""
},
"i_crouch": {
"bg": "#2C3328",
"back": "",
"fg": "<ellipse cx=\"161\" cy=\"151\" rx=\"15\" ry=\"2.0\" fill=\"#0e120d\" opacity=\"0.35\"></ellipse>",
"top": ""
},
"i_hop": {
"bg": "#2C3328",
"back": "",
"fg": "<ellipse cx=\"172\" cy=\"151\" rx=\"8\" ry=\"2.0\" fill=\"#0e120d\" opacity=\"0.2\"></ellipse>",
"top": ""
},
"i_land": {
"bg": "#2C3328",
"back": "",
"fg": "<ellipse cx=\"186\" cy=\"151\" rx=\"13\" ry=\"2.0\" fill=\"#0e120d\" opacity=\"0.35\"></ellipse>",
"top": ""
},
"i_leap1": {
"bg": "#2C3328",
"back": "",
"fg": "<ellipse cx=\"188\" cy=\"151\" rx=\"8\" ry=\"2.0\" fill=\"#0e120d\" opacity=\"0.2\"></ellipse>",
"top": ""
},
"i_leap2": {
"bg": "#2C3328",
"back": "",
"fg": "<ellipse cx=\"196\" cy=\"176\" rx=\"5\" ry=\"2.0\" fill=\"#0e120d\" opacity=\"0.2\"></ellipse>",
"top": ""
},
"i_bang0": {
"bg": "#2C3328",
"back": "",
"fg": "<g transform=\"translate(172 176) scale(0.55)\"><ellipse cx=\"0\" cy=\"4\" rx=\"112\" ry=\"17\" fill=\"#bfe9e2\" fill-opacity=\".22\"></ellipse><ellipse cx=\"0\" cy=\"4\" rx=\"74\" ry=\"11\" fill=\"none\" stroke=\"#5fb0a5\" stroke-width=\"2.2\"></ellipse><ellipse cx=\"0\" cy=\"6\" rx=\"104\" ry=\"16\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".7\" stroke-width=\"1.6\"></ellipse><ellipse cx=\"0\" cy=\"8\" rx=\"136\" ry=\"22\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".45\" stroke-width=\"1.3\"></ellipse><ellipse cx=\"0\" cy=\"10\" rx=\"168\" ry=\"28\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".25\" stroke-width=\"1.1\"></ellipse><path d=\"M-110 4 C-62 4 -44 -4 -40 -26 C-38 -36 -38 -42 -36 -47 C-32 -50 -32.5 -52 -31.8 -62 A1.8 1.8 0 0 1 -28.2 -62 C-27.5 -52 -27 -50 -23 -48 C-19 -50 -18.5 -60 -17.8 -70 A1.8 1.8 0 0 1 -14.2 -70 C-13.5 -60 -12 -50 -8 -48 C-4 -50 -2.5 -54 -1.8 -64 A1.8 1.8 0 0 1 1.8 -64 C2.5 -54 4 -50 8 -48 C12 -50 13.5 -62 14.2 -72 A1.8 1.8 0 0 1 17.8 -72 C18.5 -62 19 -50 23 -48 C27 -50 27.5 -50 28.2 -60 A1.8 1.8 0 0 1 31.8 -60 C32.5 -50 32 -50 36 -47 C38 -42 38 -36 40 -26 C44 -4 62 4 110 4 C60 9 -60 9 -110 4 Z\" fill=\"#bfe9e2\" fill-opacity=\".75\" stroke=\"#5fb0a5\" stroke-width=\"2\" stroke-linejoin=\"round\"></path><ellipse cx=\"0\" cy=\"-46\" rx=\"34\" ry=\"6.5\" fill=\"#7fc4b9\" fill-opacity=\".6\"></ellipse><path d=\"M-36 -45 C-24 -36 -10 -34 0 -35 C12 -34 24 -36 36 -45\" fill=\"none\" stroke=\"#5fb0a5\" stroke-width=\"1.8\" stroke-linecap=\"round\"></path><path d=\"M-28 -34 C-26 -20 -32 -8 -48 0 M-8 -32 C-8 -20 -10 -8 -14 2 M12 -32 C12 -20 14 -8 20 2 M30 -34 C30 -20 36 -8 52 0\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"></path><path d=\"M-20 -30 C-20 -18 -24 -8 -30 0 M4 -30 C4 -18 4 -8 6 2\" stroke=\"#5fb0a5\" stroke-opacity=\".45\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\"></path><circle cx=\"-30\" cy=\"-69\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-30.9\" cy=\"-69.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"-16\" cy=\"-77\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-16.9\" cy=\"-77.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"0\" cy=\"-71\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-0.9\" cy=\"-71.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"16\" cy=\"-79\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"15.1\" cy=\"-79.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"30\" cy=\"-67\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"29.1\" cy=\"-67.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"-16\" cy=\"-84\" r=\"1.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-16.6\" cy=\"-84.6\" r=\"0.4\" fill=\"#fff\"></circle><circle cx=\"16\" cy=\"-86\" r=\"1.8\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"15.4\" cy=\"-86.6\" r=\"0.5\" fill=\"#fff\"></circle><circle cx=\"-38\" cy=\"-74\" r=\"1.8\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-38.6\" cy=\"-74.6\" r=\"0.5\" fill=\"#fff\"></circle><circle cx=\"40\" cy=\"-72\" r=\"1.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"39.4\" cy=\"-72.6\" r=\"0.4\" fill=\"#fff\"></circle></g>",
"top": ""
},
"i_bang1": {
"bg": "#2C3328",
"back": "",
"fg": "<g transform=\"translate(172 170) scale(1.02)\"><ellipse cx=\"0\" cy=\"4\" rx=\"112\" ry=\"17\" fill=\"#bfe9e2\" fill-opacity=\".22\"></ellipse><ellipse cx=\"0\" cy=\"4\" rx=\"74\" ry=\"11\" fill=\"none\" stroke=\"#5fb0a5\" stroke-width=\"2.2\"></ellipse><ellipse cx=\"0\" cy=\"6\" rx=\"104\" ry=\"16\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".7\" stroke-width=\"1.6\"></ellipse><ellipse cx=\"0\" cy=\"8\" rx=\"136\" ry=\"22\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".45\" stroke-width=\"1.3\"></ellipse><ellipse cx=\"0\" cy=\"10\" rx=\"168\" ry=\"28\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".25\" stroke-width=\"1.1\"></ellipse><path d=\"M-110 4 C-62 4 -44 -4 -40 -26 C-38 -36 -38 -42 -36 -47 C-32 -50 -32.5 -52 -31.8 -62 A1.8 1.8 0 0 1 -28.2 -62 C-27.5 -52 -27 -50 -23 -48 C-19 -50 -18.5 -60 -17.8 -70 A1.8 1.8 0 0 1 -14.2 -70 C-13.5 -60 -12 -50 -8 -48 C-4 -50 -2.5 -54 -1.8 -64 A1.8 1.8 0 0 1 1.8 -64 C2.5 -54 4 -50 8 -48 C12 -50 13.5 -62 14.2 -72 A1.8 1.8 0 0 1 17.8 -72 C18.5 -62 19 -50 23 -48 C27 -50 27.5 -50 28.2 -60 A1.8 1.8 0 0 1 31.8 -60 C32.5 -50 32 -50 36 -47 C38 -42 38 -36 40 -26 C44 -4 62 4 110 4 C60 9 -60 9 -110 4 Z\" fill=\"#bfe9e2\" fill-opacity=\".75\" stroke=\"#5fb0a5\" stroke-width=\"2\" stroke-linejoin=\"round\"></path><ellipse cx=\"0\" cy=\"-46\" rx=\"34\" ry=\"6.5\" fill=\"#7fc4b9\" fill-opacity=\".6\"></ellipse><path d=\"M-36 -45 C-24 -36 -10 -34 0 -35 C12 -34 24 -36 36 -45\" fill=\"none\" stroke=\"#5fb0a5\" stroke-width=\"1.8\" stroke-linecap=\"round\"></path><path d=\"M-28 -34 C-26 -20 -32 -8 -48 0 M-8 -32 C-8 -20 -10 -8 -14 2 M12 -32 C12 -20 14 -8 20 2 M30 -34 C30 -20 36 -8 52 0\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"></path><path d=\"M-20 -30 C-20 -18 -24 -8 -30 0 M4 -30 C4 -18 4 -8 6 2\" stroke=\"#5fb0a5\" stroke-opacity=\".45\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\"></path><circle cx=\"-30\" cy=\"-69\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-30.9\" cy=\"-69.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"-16\" cy=\"-77\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-16.9\" cy=\"-77.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"0\" cy=\"-71\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-0.9\" cy=\"-71.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"16\" cy=\"-79\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"15.1\" cy=\"-79.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"30\" cy=\"-67\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"29.1\" cy=\"-67.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"-16\" cy=\"-84\" r=\"1.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-16.6\" cy=\"-84.6\" r=\"0.4\" fill=\"#fff\"></circle><circle cx=\"16\" cy=\"-86\" r=\"1.8\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"15.4\" cy=\"-86.6\" r=\"0.5\" fill=\"#fff\"></circle><circle cx=\"-38\" cy=\"-74\" r=\"1.8\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-38.6\" cy=\"-74.6\" r=\"0.5\" fill=\"#fff\"></circle><circle cx=\"40\" cy=\"-72\" r=\"1.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"39.4\" cy=\"-72.6\" r=\"0.4\" fill=\"#fff\"></circle></g><path d=\"M97.7 101.9 L79.8 99.5 M109.1 93.0 L97.0 89.3 M108.7 80.5 L93.4 72.9 M123.6 75.7 L114.3 68.7 M129.5 64.1 L119.3 52.5 M145.7 64.1 L140.7 54.9 M157.1 55.1 L153.5 41.4 M172.0 60.0 L172.0 50.0 M186.9 55.1 L190.5 41.4 M198.3 64.1 L203.3 54.9 M214.5 64.1 L224.7 52.5 M220.4 75.7 L229.7 68.7 M235.3 80.5 L250.6 72.9 M234.9 93.0 L247.0 89.3 M246.3 101.9 L264.2 99.5\" stroke=\"#DCFFC7\" stroke-width=\"1.6\" stroke-linecap=\"round\"></path>",
"top": ""
},
"i_bang2": {
"bg": "#2C3328",
"back": "",
"fg": "<g transform=\"translate(160 205) scale(1.9)\"><ellipse cx=\"0\" cy=\"4\" rx=\"112\" ry=\"17\" fill=\"#bfe9e2\" fill-opacity=\".22\"></ellipse><ellipse cx=\"0\" cy=\"4\" rx=\"74\" ry=\"11\" fill=\"none\" stroke=\"#5fb0a5\" stroke-width=\"2.2\"></ellipse><ellipse cx=\"0\" cy=\"6\" rx=\"104\" ry=\"16\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".7\" stroke-width=\"1.6\"></ellipse><ellipse cx=\"0\" cy=\"8\" rx=\"136\" ry=\"22\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".45\" stroke-width=\"1.3\"></ellipse><ellipse cx=\"0\" cy=\"10\" rx=\"168\" ry=\"28\" fill=\"none\" stroke=\"#5fb0a5\" stroke-opacity=\".25\" stroke-width=\"1.1\"></ellipse><path d=\"M-110 4 C-62 4 -44 -4 -40 -26 C-38 -36 -38 -42 -36 -47 C-32 -50 -32.5 -52 -31.8 -62 A1.8 1.8 0 0 1 -28.2 -62 C-27.5 -52 -27 -50 -23 -48 C-19 -50 -18.5 -60 -17.8 -70 A1.8 1.8 0 0 1 -14.2 -70 C-13.5 -60 -12 -50 -8 -48 C-4 -50 -2.5 -54 -1.8 -64 A1.8 1.8 0 0 1 1.8 -64 C2.5 -54 4 -50 8 -48 C12 -50 13.5 -62 14.2 -72 A1.8 1.8 0 0 1 17.8 -72 C18.5 -62 19 -50 23 -48 C27 -50 27.5 -50 28.2 -60 A1.8 1.8 0 0 1 31.8 -60 C32.5 -50 32 -50 36 -47 C38 -42 38 -36 40 -26 C44 -4 62 4 110 4 C60 9 -60 9 -110 4 Z\" fill=\"#bfe9e2\" fill-opacity=\".75\" stroke=\"#5fb0a5\" stroke-width=\"2\" stroke-linejoin=\"round\"></path><ellipse cx=\"0\" cy=\"-46\" rx=\"34\" ry=\"6.5\" fill=\"#7fc4b9\" fill-opacity=\".6\"></ellipse><path d=\"M-36 -45 C-24 -36 -10 -34 0 -35 C12 -34 24 -36 36 -45\" fill=\"none\" stroke=\"#5fb0a5\" stroke-width=\"1.8\" stroke-linecap=\"round\"></path><path d=\"M-28 -34 C-26 -20 -32 -8 -48 0 M-8 -32 C-8 -20 -10 -8 -14 2 M12 -32 C12 -20 14 -8 20 2 M30 -34 C30 -20 36 -8 52 0\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\"></path><path d=\"M-20 -30 C-20 -18 -24 -8 -30 0 M4 -30 C4 -18 4 -8 6 2\" stroke=\"#5fb0a5\" stroke-opacity=\".45\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\"></path><circle cx=\"-30\" cy=\"-69\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-30.9\" cy=\"-69.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"-16\" cy=\"-77\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-16.9\" cy=\"-77.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"0\" cy=\"-71\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-0.9\" cy=\"-71.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"16\" cy=\"-79\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"15.1\" cy=\"-79.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"30\" cy=\"-67\" r=\"2.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"29.1\" cy=\"-67.9\" r=\"0.7\" fill=\"#fff\"></circle><circle cx=\"-16\" cy=\"-84\" r=\"1.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-16.6\" cy=\"-84.6\" r=\"0.4\" fill=\"#fff\"></circle><circle cx=\"16\" cy=\"-86\" r=\"1.8\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"15.4\" cy=\"-86.6\" r=\"0.5\" fill=\"#fff\"></circle><circle cx=\"-38\" cy=\"-74\" r=\"1.8\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-38.6\" cy=\"-74.6\" r=\"0.5\" fill=\"#fff\"></circle><circle cx=\"40\" cy=\"-72\" r=\"1.6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"39.4\" cy=\"-72.6\" r=\"0.4\" fill=\"#fff\"></circle><circle cx=\"-90\" cy=\"-80\" r=\"6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-92.1\" cy=\"-82.1\" r=\"1.5\" fill=\"#fff\"></circle><circle cx=\"96\" cy=\"-120\" r=\"8\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"93.2\" cy=\"-122.8\" r=\"2.0\" fill=\"#fff\"></circle><circle cx=\"-60\" cy=\"-130\" r=\"5\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-61.8\" cy=\"-131.8\" r=\"1.2\" fill=\"#fff\"></circle><circle cx=\"30\" cy=\"-150\" r=\"6\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"27.9\" cy=\"-152.1\" r=\"1.5\" fill=\"#fff\"></circle><circle cx=\"120\" cy=\"-60\" r=\"5\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"118.2\" cy=\"-61.8\" r=\"1.2\" fill=\"#fff\"></circle><circle cx=\"-130\" cy=\"-40\" r=\"4\" fill=\"#bfe9e2\" stroke=\"#5fb0a5\" stroke-width=\"1.1\"></circle><circle cx=\"-131.4\" cy=\"-41.4\" r=\"1.0\" fill=\"#fff\"></circle></g><path d=\"M19.0 143.8 L4.0 138.9 M41.0 107.8 L28.3 99.1 M74.0 79.4 L64.8 67.6 M114.9 61.2 L110.1 47.5 M160.0 55.0 L160.0 40.6 M205.1 61.2 L209.9 47.5 M246.0 79.4 L255.2 67.6 M279.0 107.8 L291.7 99.1 M301.0 143.8 L316.0 138.9\" stroke=\"#DCFFC7\" stroke-width=\"1.8\" stroke-linecap=\"round\"></path>",
"top": ""
},
"i_bang3": {
"bg": "#2C3328",
"back": "",
"fg": "",
"top": ""
},
"cam_scene": {
"bg": "#24443d",
"back": "<rect x=\"0\" y=\"0\" width=\"320\" height=\"200\" fill=\"#24443d\"></rect><polygon points=\"70,0 100,0 160,200 100,200\" fill=\"#DCFFC7\" opacity=\".06\"></polygon><path d=\"M0 182 Q80 172 160 184 T320 178 L320 200 L0 200 Z\" fill=\"#1d2b26\"></path>",
"fg": "<ellipse cx=\"180\" cy=\"188\" rx=\"12\" ry=\"5\" fill=\"#3a4a40\"></ellipse><path d=\"M300 186 Q294 156 304 124 M312 186 Q318 160 310 140\" stroke=\"#4f7a4a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"></path>",
"top": ""
},
"cam_only": {
"bg": null,
"back": "",
"fg": "<g transform=\"translate(240 98) scale(1.45)\"><path d=\"M-2 -220 Q-6 -180 -2 -140 Q2 -100 -2 -62\" stroke=\"#2f6fd6\" stroke-width=\"4\" fill=\"none\"></path><path d=\"M2 -220 Q6 -180 2 -140 Q-2 -100 2 -62\" stroke=\"#e8434f\" stroke-width=\"4\" fill=\"none\"></path><path d=\"M-3 -62 L-26 -14 M-1 -62 L-14 -16\" stroke=\"#2f6fd6\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"></path><path d=\"M1 -62 L14 -16 M3 -62 L27 -14\" stroke=\"#e8434f\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"></path><circle cx=\"0\" cy=\"-64\" r=\"4\" fill=\"#2f6fd6\"></circle><rect x=\"-28\" y=\"-8\" width=\"56\" height=\"46\" rx=\"9\" fill=\"#DCFFC7\" fill-opacity=\".14\" stroke=\"#cfe3e0\" stroke-width=\"2.5\"></rect><rect x=\"-22\" y=\"-2\" width=\"24\" height=\"34\" rx=\"3\" fill=\"#e8434f\"></rect><rect x=\"2\" y=\"-4\" width=\"20\" height=\"32\" rx=\"1\" fill=\"#151515\"></rect><circle cx=\"12\" cy=\"18\" r=\"4.5\" fill=\"#3a3a3a\" stroke=\"#777\" stroke-width=\"1.2\"></circle><circle cx=\"8\" cy=\"1\" r=\"1.6\" fill=\"#fff\"></circle><path d=\"M-29 -4 Q0 4 29 -4\" stroke=\"#e8434f\" stroke-width=\"3\" fill=\"none\"></path><path d=\"M-29 -4 L-27 36\" stroke=\"#2f6fd6\" stroke-width=\"3\" fill=\"none\"></path><rect x=\"-31\" y=\"-16\" width=\"62\" height=\"10\" rx=\"3\" fill=\"#e6eef0\" opacity=\".85\"></rect><rect x=\"-35\" y=\"-14\" width=\"12\" height=\"16\" rx=\"2\" fill=\"#e6eef0\" opacity=\".7\"></rect><rect x=\"23\" y=\"-14\" width=\"12\" height=\"16\" rx=\"2\" fill=\"#e6eef0\" opacity=\".7\"></rect></g>",
"top": ""
},
"parts": {
"bg": "#efb0ca",
"back": "",
"fg": "",
"top": "<text x=\"67\" y=\"170\" text-anchor=\"middle\" style=\"font-family: var(--font-archivo), sans-serif; font-weight: 900; font-stretch: 112%; text-transform: uppercase; letter-spacing: -.01em; font-stretch: 100%; font-size: 7.5px\" fill=\"#1b1f1a\">Food jar</text><text x=\"129\" y=\"170\" text-anchor=\"middle\" style=\"font-family: var(--font-archivo), sans-serif; font-weight: 900; font-stretch: 112%; text-transform: uppercase; letter-spacing: -.01em; font-stretch: 100%; font-size: 7.5px\" fill=\"#1b1f1a\">LiPo battery</text><text x=\"191\" y=\"170\" text-anchor=\"middle\" style=\"font-family: var(--font-archivo), sans-serif; font-weight: 900; font-stretch: 112%; text-transform: uppercase; letter-spacing: -.01em; font-stretch: 100%; font-size: 7.5px\" fill=\"#1b1f1a\">ESP32-CAM</text><text x=\"253\" y=\"170\" text-anchor=\"middle\" style=\"font-family: var(--font-archivo), sans-serif; font-weight: 900; font-stretch: 112%; text-transform: uppercase; letter-spacing: -.01em; font-stretch: 100%; font-size: 7.5px\" fill=\"#1b1f1a\">Paracord</text>"
},
"mini_hold": {
"bg": null,
"back": "",
"fg": "",
"top": ""
},
"mini_lift": {
"bg": null,
"back": "",
"fg": "",
"top": ""
},
"guide": {
"bg": "#2b1b12",
"back": "",
"fg": "",
"top": ""
},
"mf_sit": {
"bg": null,
"back": "",
"fg": "",
"top": ""
},
"mf_jump1": {
"bg": null,
"back": "",
"fg": "",
"top": ""
},
"friends": {
"bg": "#24443d",
"back": "<rect x=\"0\" y=\"0\" width=\"320\" height=\"200\" fill=\"#24443d\"></rect><polygon points=\"150,0 176,0 230,200 160,200\" fill=\"#DCFFC7\" opacity=\".06\"></polygon><path d=\"M0 150 Q160 138 320 150 L320 200 L0 200 Z\" fill=\"#1d2b26\"></path><ellipse cx=\"176\" cy=\"170\" rx=\"124\" ry=\"28\" fill=\"#24332c\"></ellipse>",
"fg": "<g transform=\"translate(33 172) rotate(-14) scale(1.0)\"><ellipse cx=\"0\" cy=\"13\" rx=\"27\" ry=\"3\" fill=\"#0e120d\" opacity=\".35\"></ellipse><path d=\"M-20 -18 L18 -18 L14 2 L-16 2 Z\" stroke=\"#aeb8ba\" stroke-width=\"1.6\" fill=\"#aeb8ba\" fill-opacity=\".08\" stroke-linejoin=\"round\"></path><path d=\"M-14 -18 L-12.5 2\" stroke=\"#aeb8ba\" stroke-width=\"0.9\"></path><path d=\"M-9 -18 L-8.2 2\" stroke=\"#aeb8ba\" stroke-width=\"0.9\"></path><path d=\"M-4 -18 L-3.9 2\" stroke=\"#aeb8ba\" stroke-width=\"0.9\"></path><path d=\"M1 -18 L0.4 2\" stroke=\"#aeb8ba\" stroke-width=\"0.9\"></path><path d=\"M6 -18 L4.7 2\" stroke=\"#aeb8ba\" stroke-width=\"0.9\"></path><path d=\"M11 -18 L9.0 2\" stroke=\"#aeb8ba\" stroke-width=\"0.9\"></path><path d=\"M-19 -12 L17 -12 M-18 -6 L16 -6\" stroke=\"#aeb8ba\" stroke-width=\"0.9\"></path><path d=\"M-20 -18 L-26 -25\" stroke=\"#aeb8ba\" stroke-width=\"1.6\" stroke-linecap=\"round\"></path><path d=\"M-31 -26 L-24 -24\" stroke=\"#d9604f\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><path d=\"M-16 2 L-13 10 L13 10 L14 2\" stroke=\"#aeb8ba\" stroke-width=\"1.4\" fill=\"none\"></path><circle cx=\"-11\" cy=\"11.5\" r=\"2.2\" fill=\"#3a3f3c\"></circle><circle cx=\"11\" cy=\"11.5\" r=\"2.2\" fill=\"#3a3f3c\"></circle><path d=\"M-24 12 Q0 8 24 12 L24 16 L-24 16 Z\" fill=\"#1d2621\"></path></g><g transform=\"translate(198 180) rotate(16)\"><ellipse cx=\"1\" cy=\"7\" rx=\"10\" ry=\"1.6\" fill=\"#0e120d\" opacity=\".35\"></ellipse><path d=\"M-8 -6 Q0 -7.5 8 -6 Q9.5 0 8 6 Q0 7.5 -8 6 Q-9.5 0 -8 -6 Z\" fill=\"#f2c14e\"></path><path d=\"M-8 -6 l1.6 -1.4 l1.6 1.4 l1.6 -1.4 l1.6 1.4 l1.6 -1.4 l1.6 1.4 l1.6 -1.4 l1.6 1.4 l1.6 -1.4 l1.6 1.4 M-8 6 l1.6 1.4 l1.6 -1.4 l1.6 1.4 l1.6 -1.4 l1.6 1.4 l1.6 -1.4 l1.6 1.4 l1.6 -1.4 l1.6 1.4 l1.6 -1.4\" stroke=\"#d9a93a\" stroke-width=\"1\" fill=\"none\" stroke-linejoin=\"round\"></path><ellipse cx=\"0\" cy=\"0.5\" rx=\"4.4\" ry=\"2.8\" fill=\"#e8434f\"></ellipse><path d=\"M-5.5 -3.5 Q-3 -4.4 -0.5 -3.6\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\"></path></g><g transform=\"translate(272 182) rotate(-8)\"><ellipse cx=\"1\" cy=\"5.5\" rx=\"17\" ry=\"1.6\" fill=\"#0e120d\" opacity=\".35\"></ellipse><path d=\"M-14 -4.5 L9 -4.5 C12.5 -4.5 13.5 -2.4 16 -2.2 L16 2.2 C13.5 2.4 12.5 4.5 9 4.5 L-14 4.5 Q-16 4.5 -16 2.5 L-16 -2.5 Q-16 -4.5 -14 -4.5 Z\" fill=\"#cfe8f0\" fill-opacity=\".55\" stroke=\"#e6f4f7\" stroke-width=\"0.9\"></path><rect x=\"-7\" y=\"-4.5\" width=\"9\" height=\"9\" fill=\"#4fa3d9\" opacity=\".85\"></rect><path d=\"M-12 -4.5 L-12 4.5 M-10 -4.5 L-10 4.5\" stroke=\"#e6f4f7\" stroke-opacity=\".7\" stroke-width=\"0.6\"></path><rect x=\"16\" y=\"-2.5\" width=\"3.6\" height=\"5\" rx=\"0.8\" fill=\"#3c7fd1\"></rect><path d=\"M-13 -2.6 L6 -2.6\" stroke=\"#fff\" stroke-opacity=\".75\" stroke-width=\"0.8\" stroke-linecap=\"round\"></path></g>",
"top": ""
},
"friends_cam": {
"bg": null,
"back": "",
"fg": "<g transform=\"translate(176 92) scale(0.7)\"><path d=\"M-2 -220 Q-6 -180 -2 -140 Q2 -100 -2 -62\" stroke=\"#2f6fd6\" stroke-width=\"4\" fill=\"none\"></path><path d=\"M2 -220 Q6 -180 2 -140 Q-2 -100 2 -62\" stroke=\"#e8434f\" stroke-width=\"4\" fill=\"none\"></path><path d=\"M-3 -62 L-26 -14 M-1 -62 L-14 -16\" stroke=\"#2f6fd6\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"></path><path d=\"M1 -62 L14 -16 M3 -62 L27 -14\" stroke=\"#e8434f\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"></path><circle cx=\"0\" cy=\"-64\" r=\"4\" fill=\"#2f6fd6\"></circle><rect x=\"-28\" y=\"-8\" width=\"56\" height=\"46\" rx=\"9\" fill=\"#DCFFC7\" fill-opacity=\".14\" stroke=\"#cfe3e0\" stroke-width=\"2.5\"></rect><rect x=\"-22\" y=\"-2\" width=\"24\" height=\"34\" rx=\"3\" fill=\"#e8434f\"></rect><rect x=\"2\" y=\"-4\" width=\"20\" height=\"32\" rx=\"1\" fill=\"#151515\"></rect><circle cx=\"12\" cy=\"18\" r=\"4.5\" fill=\"#3a3a3a\" stroke=\"#777\" stroke-width=\"1.2\"></circle><circle cx=\"8\" cy=\"1\" r=\"1.6\" fill=\"#fff\"></circle><path d=\"M-29 -4 Q0 4 29 -4\" stroke=\"#e8434f\" stroke-width=\"3\" fill=\"none\"></path><path d=\"M-29 -4 L-27 36\" stroke=\"#2f6fd6\" stroke-width=\"3\" fill=\"none\"></path><rect x=\"-31\" y=\"-16\" width=\"62\" height=\"10\" rx=\"3\" fill=\"#e6eef0\" opacity=\".85\"></rect><rect x=\"-35\" y=\"-14\" width=\"12\" height=\"16\" rx=\"2\" fill=\"#e6eef0\" opacity=\".7\"></rect><rect x=\"23\" y=\"-14\" width=\"12\" height=\"16\" rx=\"2\" fill=\"#e6eef0\" opacity=\".7\"></rect><circle cx=\"18\" cy=\"-12\" r=\"3\" fill=\"#e8434f\"></circle></g>",
"top": ""
},
"desk": {
"bg": "#2C3328",
"back": "<g opacity=\".42\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"200\" fill=\"#1f2422\"></rect><path d=\"M0 0 L122 0 C112 30 120 52 106 72 C98 92 110 112 98 132 C92 152 102 172 94 200 L0 200 Z\" fill=\"#3c6e91\"></path><path d=\"M130 30 C150 10 210 14 220 40 C228 62 190 70 160 62 C140 58 122 48 130 30 Z M240 10 C270 0 316 10 318 36 C320 56 280 60 260 50 C240 42 228 22 240 10 Z M150 86 C164 74 190 80 188 98 C186 112 160 114 152 104 Z M244 150 C262 134 300 140 304 164 C306 186 270 192 252 180 C240 172 236 160 244 150 Z\" fill=\"#5f6b45\"></path><path d=\"M150 0 C160 40 140 80 170 120 C190 150 180 180 200 200 M120 60 C180 70 240 50 320 70 M110 140 C170 130 250 150 320 130 M220 0 C230 60 260 100 250 200 M130 100 C190 96 230 110 300 100\" stroke=\"#1a1c17\" stroke-width=\"1.2\" fill=\"none\"></path><path d=\"M106 72 C130 76 150 70 176 82 M98 132 C130 128 160 140 196 136\" stroke=\"#3c6e91\" stroke-width=\"2\" fill=\"none\"></path><circle cx=\"140\" cy=\"48\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle><circle cx=\"186\" cy=\"92\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle><circle cx=\"232\" cy=\"64\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle><circle cx=\"262\" cy=\"128\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle><circle cx=\"160\" cy=\"150\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle><circle cx=\"214\" cy=\"170\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle><circle cx=\"292\" cy=\"40\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle><circle cx=\"126\" cy=\"112\" r=\"3.2\" fill=\"#4DFF6E\" stroke=\"#1b1f1a\" stroke-width=\"1\"></circle></g>",
"fg": "",
"top": ""
},
"desk_flash": {
"bg": null,
"back": "",
"fg": "<g transform=\"translate(204.3 120.9) scale(1.51) translate(-206 -100)\"><circle cx=\"206\" cy=\"100\" r=\"10\" fill=\"#DCFFC7\" opacity=\".3\"></circle><path d=\"M190 90 l-4 -3 M222 90 l4 -3 M190 110 l-4 2 M222 110 l4 2\" stroke=\"#DCFFC7\" stroke-width=\"1.3\" stroke-linecap=\"round\"></path></g>",
"top": ""
}
};
