/*
 * Icons from Lucide (lucide.dev), ISC license.
 * Photos are hosted on Wikimedia Commons; each is public domain or under the
 * Creative Commons license named in its credit, and links to its Commons page.
 */

const ICONS = {
 "book-open": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />",
 "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />",
 "tent": "<path d=\"M3.5 21 14 3\" /> <path d=\"M20.5 21 10 3\" /> <path d=\"M15.5 21 12 15l-3.5 6\" /> <path d=\"M2 21h20\" />",
 "crown": "<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\" /> <path d=\"M5 21h14\" />",
 "swords": "<path d=\"m13 19 6-6\" /> <path d=\"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5\" /> <path d=\"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586\" /> <path d=\"m16 16 4 4\" /> <path d=\"m19 21 2-2\" /> <path d=\"m5 14 4 4\" /> <path d=\"m5 21-2-2\" /> <path d=\"M7.5 16.5 4 20\" />",
 "pyramid": "<path d=\"M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z\" /> <path d=\"M12 2v20\" />",
 "castle": "<path d=\"M10 5V3\" /> <path d=\"M14 5V3\" /> <path d=\"M15 21v-3a3 3 0 0 0-6 0v3\" /> <path d=\"M18 3v8\" /> <path d=\"M18 5H6\" /> <path d=\"M22 11H2\" /> <path d=\"M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9\" /> <path d=\"M6 3v8\" />",
 "gem": "<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\" /> <path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\" /> <path d=\"M2 9h20\" />",
 "amphora": "<path d=\"M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8\" /> <path d=\"M10 5H8a2 2 0 0 0 0 4h.68\" /> <path d=\"M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8\" /> <path d=\"M14 5h2a2 2 0 0 1 0 4h-.68\" /> <path d=\"M18 22H6\" /> <path d=\"M9 2h6\" />",
 "landmark": "<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />",
 "flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />",
 "mountain-snow": "<path d=\"m8 3 4 8 5-5 5 15H2z\" /> <path d=\"M4.14 15.08q3.93-2.355 7.86.42c2.74 1.94 5.49 2 8.23.19\" />",
 "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />",
 "flower-2": "<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\" /> <circle cx=\"12\" cy=\"8\" r=\"2\" /> <path d=\"M12 10v12\" /> <path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5\" /> <path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5\" />",
 "mountain": "<path d=\"m8 3 4 8 5-5 5 15H2z\" />",
 "wheat": "<path d=\"M2 22 16 8\" /> <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\" /> <path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\" /> <path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\" /> <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4\" /> <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0\" /> <path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0\" /> <path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0\" />",
 "sailboat": "<path d=\"M10 2v15\" /> <path d=\"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z\" /> <path d=\"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z\" />",
 "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />",
 "waves": "<path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\" />",
 "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /> <path d=\"m21 3 1 11h-2\" /> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /> <path d=\"M3 4h8\" />",
 "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />",
 "cross": "<path d=\"M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z\" />",
 "droplets": "<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05\" /> <path d=\"M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\" />",
 "hammer": "<path d=\"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9\" /> <path d=\"m18 15 4-4\" /> <path d=\"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5\" />",
 "footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\" /> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\" /> <path d=\"M16 17h4\" /> <path d=\"M4 13h4\" />",
 "scroll-text": "<path d=\"M15 12h-5\" /> <path d=\"M15 8h-5\" /> <path d=\"M19 17V5a2 2 0 0 0-2-2H4\" /> <path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\" />",
 "church": "<path d=\"M10 9h4\" /> <path d=\"M12 7v5\" /> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /> <path d=\"m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9\" /> <path d=\"M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14\" />",
 "split": "<path d=\"M16 3h5v5\" /> <path d=\"M8 3H3v5\" /> <path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\" /> <path d=\"m15 9 6-6\" />",
 "printer": "<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />",
 "ship": "<path d=\"M12 2v2\" /> <path d=\"M12 9.189V13\" /> <path d=\"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6\" /> <path d=\"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76\" /> <path d=\"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\" />",
 "flag": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />",
 "rocket": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" /> <path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\" /> <path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\" /> <path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\" />",
 "link": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /> <path d=\"m9 15 6-6\" />",
 "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />",
 "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />",
 "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />",
 "git-fork": "<circle cx=\"12\" cy=\"18\" r=\"3\" /> <circle cx=\"6\" cy=\"6\" r=\"3\" /> <circle cx=\"18\" cy=\"6\" r=\"3\" /> <path d=\"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9\" /> <path d=\"M12 12v3\" />",
 "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />",
 "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />"
};

const PHOTOS = {
 "job": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/119.Job_Speaks_with_His_Friends.jpg/960px-119.Job_Speaks_with_His_Friends.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:119.Job_Speaks_with_His_Friends.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“Job Speaks with His Friends”, Gustave Doré"
 },
 "creation": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/001.The_Creation_of_Light.jpg/960px-001.The_Creation_of_Light.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:001.The_Creation_of_Light.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Creation of Light”, Gustave Doré, 1866"
 },
 "flood": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Gustave_Dor%C3%A9_-_The_Holy_Bible_-_Plate_I%2C_The_Deluge.jpg/960px-Gustave_Dor%C3%A9_-_The_Holy_Bible_-_Plate_I%2C_The_Deluge.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Gustave_Dor%C3%A9_-_The_Holy_Bible_-_Plate_I,_The_Deluge.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Deluge”, Gustave Doré, 1866"
 },
 "babel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Confusion_of_Tongues_%2889393754%29.jpg/960px-Confusion_of_Tongues_%2889393754%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Confusion_of_Tongues_(89393754).jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Confusion of Tongues”, Gustave Doré, 1866"
 },
 "call-abram": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Abraham_Journeying_into_the_Land_of_Canaan_%2889393798%29.jpg/960px-Abraham_Journeying_into_the_Land_of_Canaan_%2889393798%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Abraham_Journeying_into_the_Land_of_Canaan_(89393798).jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“Abraham Journeying into the Land of Canaan”, Gustave Doré"
 },
 "exodus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/037.The_Egyptians_Drown_in_the_Sea.jpg/960px-037.The_Egyptians_Drown_in_the_Sea.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:037.The_Egyptians_Drown_in_the_Sea.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Egyptians Drowned in the Red Sea”, Gustave Doré"
 },
 "sinai": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/041A.Moses_Breaks_the_Tables_of_the_Law.jpg/960px-041A.Moses_Breaks_the_Tables_of_the_Law.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:041A.Moses_Breaks_the_Tables_of_the_Law.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“Moses Breaks the Tables of the Law”, Gustave Doré"
 },
 "jericho": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/046.The_Walls_of_Jericho_Fall_Down.jpg/960px-046.The_Walls_of_Jericho_Fall_Down.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:046.The_Walls_of_Jericho_Fall_Down.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Walls of Jericho Fall Down”, Gustave Doré"
 },
 "david-goliath": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/071A.David_Slays_Goliath.jpg/960px-071A.David_Slays_Goliath.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:071A.David_Slays_Goliath.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“David Slays Goliath”, Gustave Doré"
 },
 "daniel": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/131.Daniel_in_the_Lions%27_Den.jpg/960px-131.Daniel_in_the_Lions%27_Den.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:131.Daniel_in_the_Lions%27_Den.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“Daniel in the Lions’ Den”, Gustave Doré"
 },
 "baptism": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/3/34/Gustave_Dore_-_John_the_Baptist_baptizes_Jesus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "page": "https://commons.wikimedia.org/wiki/File:Gustave_Dore_-_John_the_Baptist_baptizes_Jesus.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Baptism of Jesus”, Gustave Doré"
 },
 "crucifixion": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Gustave_Dor%C3%A9_-_Crucifixion_of_Jesus.jpg/960px-Gustave_Dor%C3%A9_-_Crucifixion_of_Jesus.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Gustave_Dor%C3%A9_-_Crucifixion_of_Jesus.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Crucifixion”, Gustave Doré"
 },
 "stephen": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/The_Death_of_Stephen_%2889485178%29.jpg/960px-The_Death_of_Stephen_%2889485178%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:The_Death_of_Stephen_(89485178).jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“The Death of Stephen”, Gustave Doré"
 },
 "cyrus-decree": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Kyros-Zylinder_Cyrus_Cylinder_British_Museum_in_London_Mohammad_Nemat_Zadeh.jpg/960px-Kyros-Zylinder_Cyrus_Cylinder_British_Museum_in_London_Mohammad_Nemat_Zadeh.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Kyros-Zylinder_Cyrus_Cylinder_British_Museum_in_London_Mohammad_Nemat_Zadeh.jpg",
  "by": "M-nemat",
  "lic": "CC0",
  "cap": "The Cyrus Cylinder, 539 BC, which records Cyrus letting captive peoples go home"
 },
 "hezekiah-siege": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Taylor_Prism-3.jpg/960px-Taylor_Prism-3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Taylor_Prism-3.jpg",
  "by": "David Castor",
  "lic": "Public domain",
  "cap": "Sennacherib’s Prism, which boasts of shutting Hezekiah up in Jerusalem “like a bird in a cage”"
 },
 "hezekiah": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Siloam_Inscription_from_Hezekiahs_Tunnel_Istanbul_Archaeology_Museums.jpg/960px-Siloam_Inscription_from_Hezekiahs_Tunnel_Istanbul_Archaeology_Museums.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Siloam_Inscription_from_Hezekiahs_Tunnel_Istanbul_Archaeology_Museums.jpg",
  "by": "ywpark2003 (Prof. Yong Woo Park)",
  "lic": "CC0",
  "cap": "The Siloam inscription, carved where the two crews digging Hezekiah’s tunnel met"
 },
 "merneptah": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/4/43/Merenptah_Israel_Stele_Cairo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "page": "https://commons.wikimedia.org/wiki/File:Merenptah_Israel_Stele_Cairo.jpg",
  "by": "Webscribe",
  "lic": "CC BY-SA 3.0",
  "cap": "The Merneptah Stele, c. 1208 BC, the earliest mention of “Israel” outside the Bible"
 },
 "jehu": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/3/39/Jehu_on_the_Black_Obelisk_of_Shalmaneser_III.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "page": "https://commons.wikimedia.org/wiki/File:Jehu_on_the_Black_Obelisk_of_Shalmaneser_III.jpg",
  "by": "Steven G. Johnson",
  "lic": "CC BY-SA 3.0",
  "cap": "Jehu, or his envoy, bowing to Shalmaneser III on the Black Obelisk"
 },
 "mesha": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Mesha_stele_%28Louvre%2C_AO_5066%29.jpg/960px-Mesha_stele_%28Louvre%2C_AO_5066%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Mesha_stele_(Louvre,_AO_5066).jpg",
  "by": "Tangopaso",
  "lic": "Public domain",
  "cap": "The Mesha Stele, Moab’s own account of its revolt against Israel (2 Kings 3)"
 },
 "david": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/JRSLM_300116_Tel_Dan_Stele_01.jpg/960px-JRSLM_300116_Tel_Dan_Stele_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:JRSLM_300116_Tel_Dan_Stele_01.jpg",
  "by": "Oren Rozen",
  "lic": "CC BY-SA 4.0",
  "cap": "The Tel Dan Stele, 9th century BC, which names the “House of David”"
 },
 "sennacherib": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Lachish_Relief%2C_British_Museum_14.jpg/960px-Lachish_Relief%2C_British_Museum_14.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Lachish_Relief,_British_Museum_14.jpg",
  "by": "Mike Peel",
  "lic": "CC BY-SA 4.0",
  "cap": "Assyrians storm Lachish, from Sennacherib’s palace reliefs at Nineveh"
 },
 "nebuchadnezzar": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Ishtar_Gate_in_the_Pergamon_Museum_-.jpg/960px-Ishtar_Gate_in_the_Pergamon_Museum_-.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Ishtar_Gate_in_the_Pergamon_Museum_-.jpg",
  "by": "Kurt Kaiser",
  "lic": "CC0",
  "cap": "Babylon’s Ishtar Gate, built by Nebuchadnezzar, reconstructed in Berlin"
 },
 "isaiah": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Great_Isaiah_Scroll_Ch53.jpg/960px-Great_Isaiah_Scroll_Ch53.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Great_Isaiah_Scroll_Ch53.jpg",
  "by": "Ardon Bar Hama",
  "lic": "Public domain",
  "cap": "Isaiah 53 in the Great Isaiah Scroll, one of the Dead Sea Scrolls"
 },
 "temple-destroyed": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Carrying_off_the_Menorah_from_the_Temple_in_Jerusalem_depicted_on_a_frieze_on_the_Arch_of_Titus_in_the_Forum_Romanum.JPG/960px-Carrying_off_the_Menorah_from_the_Temple_in_Jerusalem_depicted_on_a_frieze_on_the_Arch_of_Titus_in_the_Forum_Romanum.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Carrying_off_the_Menorah_from_the_Temple_in_Jerusalem_depicted_on_a_frieze_on_the_Arch_of_Titus_in_the_Forum_Romanum.JPG",
  "by": "Laurel Lodged",
  "lic": "Public domain",
  "cap": "Romans carry the Temple’s menorah in triumph, Arch of Titus, Rome"
 },
 "hammurabi": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/P1050763_Louvre_code_Hammurabi_face_rwk.JPG/960px-P1050763_Louvre_code_Hammurabi_face_rwk.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:P1050763_Louvre_code_Hammurabi_face_rwk.JPG",
  "by": "Mbzt",
  "lic": "CC BY 3.0",
  "cap": "The stele of Hammurabi’s law code, Louvre"
 },
 "darius1": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Behistun_inscription_reliefs.jpg/960px-Behistun_inscription_reliefs.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Behistun_inscription_reliefs.jpg",
  "by": "Unknown",
  "lic": "Public domain",
  "cap": "Darius the Great’s relief and inscription at Behistun"
 },
 "pilate": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Pontius_Pilate_Inscription.JPG/960px-Pontius_Pilate_Inscription.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Pontius_Pilate_Inscription.JPG",
  "by": "BRBurton",
  "lic": "CC0",
  "cap": "The Pilate Stone from Caesarea, which names Pontius Pilate as prefect of Judea"
 },
 "giza": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Pyramid_of_Cheops_-_side.jpg/960px-Pyramid_of_Cheops_-_side.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Pyramid_of_Cheops_-_side.jpg",
  "by": "kallerna",
  "lic": "CC BY-SA 3.0",
  "cap": "The Great Pyramid of Khufu at Giza"
 },
 "classical": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Parthenon_from_south.jpg/960px-Parthenon_from_south.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Parthenon_from_south.jpg",
  "by": "Thermos",
  "lic": "CC BY-SA 2.5",
  "cap": "The Parthenon, Athens"
 },
 "ur3": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Ziggurat_of_Ur_Site_in_Nasiriyah_16.jpg/960px-Ziggurat_of_Ur_Site_in_Nasiriyah_16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Ziggurat_of_Ur_Site_in_Nasiriyah_16.jpg",
  "by": "Alli Khalil",
  "lic": "CC BY-SA 4.0",
  "cap": "The Ziggurat of Ur"
 },
 "dome": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Jerusalem-2013%282%29-Temple_Mount-Dome_of_the_Rock_%28SE_exposure%29.jpg/960px-Jerusalem-2013%282%29-Temple_Mount-Dome_of_the_Rock_%28SE_exposure%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Jerusalem-2013(2)-Temple_Mount-Dome_of_the_Rock_(SE_exposure).jpg",
  "by": "Godot13",
  "lic": "CC BY-SA 4.0",
  "cap": "The Dome of the Rock, Jerusalem"
 },
 "qin-han": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/51714-Terracota-Army.jpg/960px-51714-Terracota-Army.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg",
  "by": "xiquinhosilva",
  "lic": "CC BY 2.0",
  "cap": "The Terracotta Army of the first Qin emperor"
 },
 "polynesia": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Moai_Rano_raraku.jpg/960px-Moai_Rano_raraku.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Moai_Rano_raraku.jpg",
  "by": "Aurbina",
  "lic": "Public domain",
  "cap": "Moai on Rapa Nui (Easter Island)"
 },
 "teotihuacan": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Pyramid_of_the_Sun%2C_Teotihuacan%2C_from_path_to_parking_lot.jpg/960px-Pyramid_of_the_Sun%2C_Teotihuacan%2C_from_path_to_parking_lot.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Pyramid_of_the_Sun,_Teotihuacan,_from_path_to_parking_lot.jpg",
  "by": "Daniel Case",
  "lic": "CC BY-SA 3.0",
  "cap": "The Pyramid of the Sun, Teotihuacan"
 },
 "stonehenge": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Stonehenge_from_the_north.jpg/960px-Stonehenge_from_the_north.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Stonehenge_from_the_north.jpg",
  "by": "Sumit Surai",
  "lic": "CC BY-SA 4.0",
  "cap": "Stonehenge, Wiltshire"
 },
 "indus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mohenjo-daro.jpg/960px-Mohenjo-daro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Mohenjo-daro.jpg",
  "by": "Saqib Qayyum",
  "lic": "CC BY-SA 3.0",
  "cap": "Mohenjo-daro, a city of the Indus civilization"
 },
 "alexander": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/One_of_Pompeii%27s_most_famous_floor_mosaics%2C_the_Alexander_Mosaic_%2852786417509%29.jpg/960px-One_of_Pompeii%27s_most_famous_floor_mosaics%2C_the_Alexander_Mosaic_%2852786417509%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:One_of_Pompeii%27s_most_famous_floor_mosaics,_the_Alexander_Mosaic_(52786417509).jpg",
  "by": "Tracey Hind from Aups, France",
  "lic": "CC BY-SA 2.0",
  "cap": "Alexander the Great in the Alexander Mosaic, Pompeii"
 },
 "augustus": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Augustus_of_Prima_Porta_%28inv._2290%29.jpg/960px-Augustus_of_Prima_Porta_%28inv._2290%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Augustus_of_Prima_Porta_(inv._2290).jpg",
  "by": "Joel Bellviure",
  "lic": "CC BY-SA 4.0",
  "cap": "Augustus of Prima Porta"
 },
 "ramesses2": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Templo_de_Rams%C3%A9s_II%2C_Abu_Simbel%2C_Egipto%2C_2022-04-02%2C_DD_26-28_HDR.jpg/960px-Templo_de_Rams%C3%A9s_II%2C_Abu_Simbel%2C_Egipto%2C_2022-04-02%2C_DD_26-28_HDR.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Templo_de_Rams%C3%A9s_II,_Abu_Simbel,_Egipto,_2022-04-02,_DD_26-28_HDR.jpg",
  "by": "Diego Delso",
  "lic": "CC BY-SA 4.0",
  "cap": "Ramesses II’s great temple at Abu Simbel"
 },
 "akhenaten": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Nofretete_Neues_Museum.jpg/960px-Nofretete_Neues_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Nofretete_Neues_Museum.jpg",
  "by": "Philip Pikart",
  "lic": "CC BY-SA 3.0",
  "cap": "Bust of Nefertiti, Akhenaten’s queen"
 },
 "ptolemies": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Rosetta_Stone%2C_British_Museum.jpg/960px-Rosetta_Stone%2C_British_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Rosetta_Stone,_British_Museum.jpg",
  "by": "APK",
  "lic": "CC BY 4.0",
  "cap": "The Rosetta Stone, a decree of Ptolemy V from 196 BC"
 },
 "masada": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Israel-2013-Aerial_21-Masada.jpg/960px-Israel-2013-Aerial_21-Masada.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Israel-2013-Aerial_21-Masada.jpg",
  "by": "Godot13",
  "lic": "CC BY-SA 4.0",
  "cap": "Masada, Herod’s fortress by the Dead Sea"
 },
 "justinian": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Hagia_Sophia_Mars_2013.jpg/960px-Hagia_Sophia_Mars_2013.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Hagia_Sophia_Mars_2013.jpg",
  "by": "Arild Vågen",
  "lic": "CC BY-SA 3.0",
  "cap": "Hagia Sophia, built by Justinian in Constantinople"
 },
 "ashurbanipal": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Assyrian_king_Ashurbanipal%2C_detail_of_a_lion-hunt_scene_from_Ninevah%2C_Iraq._British_Museum.jpg/960px-Assyrian_king_Ashurbanipal%2C_detail_of_a_lion-hunt_scene_from_Ninevah%2C_Iraq._British_Museum.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Assyrian_king_Ashurbanipal,_detail_of_a_lion-hunt_scene_from_Ninevah,_Iraq._British_Museum.jpg",
  "by": "Osama Shukir Muhammed Amin FRCP(Glasg)",
  "lic": "CC BY-SA 4.0",
  "cap": "Ashurbanipal’s lion hunt, a palace relief from Nineveh"
 },
 "neo-assyria": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Lamassu_from_the_Throne_Room%2C_North-West_Palace_at_Nimrud%2C_British_Museum_-_2.jpg/960px-Lamassu_from_the_Throne_Room%2C_North-West_Palace_at_Nimrud%2C_British_Museum_-_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Lamassu_from_the_Throne_Room,_North-West_Palace_at_Nimrud,_British_Museum_-_2.jpg",
  "by": "APK",
  "lic": "CC BY 4.0",
  "cap": "A lamassu guarding the palace of Ashurnasirpal II at Nimrud"
 },
 "achaemenid": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Persepolis_stairs_of_the_Apadana_relief.jpg/960px-Persepolis_stairs_of_the_Apadana_relief.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Persepolis_stairs_of_the_Apadana_relief.jpg",
  "by": "Phillip Maiwald (Nikopol)",
  "lic": "CC BY-SA 3.0",
  "cap": "Tribute bearers on the Apadana stairs, Persepolis"
 },
 "nabataeans": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Al_Khazneh_Petra_edit_2.jpg/960px-Al_Khazneh_Petra_edit_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Al_Khazneh_Petra_edit_2.jpg",
  "by": "Graham Racher",
  "lic": "CC BY-SA 2.0",
  "cap": "Al-Khazneh, the “Treasury”, carved into the rock at Petra"
 },
 "ashoka": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lion_capital_of_Ashoka%2C_Sarnath.jpg/960px-Lion_capital_of_Ashoka%2C_Sarnath.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Lion_capital_of_Ashoka,_Sarnath.jpg",
  "by": "lisa bat",
  "lic": "CC BY 2.0",
  "cap": "The Lion Capital of Ashoka, Sarnath"
 },
 "olmec": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Olmec_Colossal_Head%2C_San_Lorenzo%2C_Veracruz%2C_1200-600_BC.jpg/960px-Olmec_Colossal_Head%2C_San_Lorenzo%2C_Veracruz%2C_1200-600_BC.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Olmec_Colossal_Head,_San_Lorenzo,_Veracruz,_1200-600_BC.jpg",
  "by": "Gary Todd",
  "lic": "CC0",
  "cap": "An Olmec colossal head from San Lorenzo"
 },
 "maya": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Tikal_Temple1_2006_08_11.JPG/960px-Tikal_Temple1_2006_08_11.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Tikal_Temple1_2006_08_11.JPG",
  "by": "Raymond Ostertag",
  "lic": "CC BY-SA 2.5",
  "cap": "Temple I at Tikal"
 },
 "nazca": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Nazca_Lines_Hummingbird_%28cropped%29.jpg/960px-Nazca_Lines_Hummingbird_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Nazca_Lines_Hummingbird_(cropped).jpg",
  "by": "Unukorno",
  "lic": "CC BY 3.0",
  "cap": "The hummingbird of the Nazca Lines"
 },
 "aboriginal": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Kakadu_%28AU%29%2C_Kakadu_National_Park%2C_Ubirr_Rock_Art_--_2019_--_4171.jpg/960px-Kakadu_%28AU%29%2C_Kakadu_National_Park%2C_Ubirr_Rock_Art_--_2019_--_4171.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Kakadu_(AU),_Kakadu_National_Park,_Ubirr_Rock_Art_--_2019_--_4171.jpg",
  "by": "Dietmar Rabich",
  "lic": "CC BY-SA 4.0",
  "cap": "Rock art at Ubirr, Kakadu"
 },
 "aksum": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Stela_in_Main_Stelae_Field_-_Axum_%28Aksum%29_-_Ethiopia_-_01_%288701108913%29.jpg/960px-Stela_in_Main_Stelae_Field_-_Axum_%28Aksum%29_-_Ethiopia_-_01_%288701108913%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Stela_in_Main_Stelae_Field_-_Axum_(Aksum)_-_Ethiopia_-_01_(8701108913).jpg",
  "by": "Adam Jones from Kelowna, BC, Canada",
  "lic": "CC BY-SA 2.0",
  "cap": "Stelae at Aksum"
 },
 "newgrange": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Entrance_to_Newgrange_Tomb%2C_Co_Meath_-_geograph.org.uk_-_6518331.jpg/960px-Entrance_to_Newgrange_Tomb%2C_Co_Meath_-_geograph.org.uk_-_6518331.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Entrance_to_Newgrange_Tomb,_Co_Meath_-_geograph.org.uk_-_6518331.jpg",
  "by": "Stanley Howe",
  "lic": "CC BY-SA 2.0",
  "cap": "The entrance to Newgrange"
 },
 "vespasian": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Rome_Colosseum_001.jpg/960px-Rome_Colosseum_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Rome_Colosseum_001.jpg",
  "by": "Wilfredo Rodríguez (Wilfredor)",
  "lic": "CC0",
  "cap": "The Colosseum, begun by Vespasian"
 },
 "anglo-saxons": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Sutton_Hoo_helmet_2016.png/960px-Sutton_Hoo_helmet_2016.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Sutton_Hoo_helmet_2016.png",
  "by": "user:Geni",
  "lic": "Public domain",
  "cap": "The Sutton Hoo helmet"
 },
 "new-kingdom": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/CairoEgMuseumTaaMaskMostlyPhotographed.jpg/960px-CairoEgMuseumTaaMaskMostlyPhotographed.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:CairoEgMuseumTaaMaskMostlyPhotographed.jpg",
  "by": "Roland Unger",
  "lic": "Public domain",
  "cap": "Tutankhamun’s gold mask"
 },
 "buddha": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Seated_Buddha%2C_Gandhara%2C_Pakistan%2C_Kushan_dynasty%2C_100s-200s_AD%2C_schist_-_Tokyo_National_Museum_-_Tokyo%2C_Japan_-_DSC08664.jpg/960px-Seated_Buddha%2C_Gandhara%2C_Pakistan%2C_Kushan_dynasty%2C_100s-200s_AD%2C_schist_-_Tokyo_National_Museum_-_Tokyo%2C_Japan_-_DSC08664.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Seated_Buddha,_Gandhara,_Pakistan,_Kushan_dynasty,_100s-200s_AD,_schist_-_Tokyo_National_Museum_-_Tokyo,_Japan_-_DSC08664.jpg",
  "by": "Daderot",
  "lic": "Public domain",
  "cap": "A seated Buddha from Gandhara, 2nd–3rd century AD"
 },
 "herod": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Herodium_from_above_2.jpg/960px-Herodium_from_above_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Herodium_from_above_2.jpg",
  "by": "Asaf T.",
  "lic": "Public domain",
  "cap": "Herodium, Herod’s fortress-palace near Bethlehem"
 },
 "constantine": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Gaius_Flavius_Valerius_Constantinus%2C_Musei_Capitolini.jpg/960px-Gaius_Flavius_Valerius_Constantinus%2C_Musei_Capitolini.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Gaius_Flavius_Valerius_Constantinus,_Musei_Capitolini.jpg",
  "by": "Wilfredo Rodríguez (Wilfredor)",
  "lic": "CC0",
  "cap": "Head of Constantine’s colossal statue, Rome"
 },
 "septuagint": {
  "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Codex_Vaticanus_B.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "page": "https://commons.wikimedia.org/wiki/File:Codex_Vaticanus_B.jpg",
  "by": "Unknown",
  "lic": "Public domain",
  "cap": "Codex Vaticanus, a 4th-century copy of the Greek Bible"
 },
 "muhammad": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Kaaba_%281910%29-2.jpg/960px-Kaaba_%281910%29-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "page": "https://commons.wikimedia.org/wiki/File:Kaaba_(1910)-2.jpg",
  "by": "G. Eric or Edith Matson, for American Colony Jerusalem",
  "lic": "Public domain",
  "cap": "The Kaaba in Mecca, about 1910"
 },
 "ishmael": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/015.Hagar_and_Ishmael_in_the_Wilderness.jpg/960px-015.Hagar_and_Ishmael_in_the_Wilderness.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:015.Hagar_and_Ishmael_in_the_Wilderness.jpg",
  "by": "Gustave Doré",
  "lic": "Public domain",
  "cap": "“Hagar and Ishmael in the Wilderness”, Gustave Doré"
 },
 "gutenberg": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Gutenberg_Bible_on_display_at_the_U.S._Library_of_Congress.jpg/960px-Gutenberg_Bible_on_display_at_the_U.S._Library_of_Congress.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Gutenberg_Bible_on_display_at_the_U.S._Library_of_Congress.jpg",
  "by": "MC BSU",
  "lic": "CC0",
  "cap": "The Gutenberg Bible at the Library of Congress"
 },
 "dead-sea-scrolls": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Qumran_caves_1504_%28509724995%29.jpg/960px-Qumran_caves_1504_%28509724995%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Qumran_caves_1504_(509724995).jpg",
  "by": "James Emery from Douglasville, United States",
  "lic": "CC BY 2.0",
  "cap": "The caves at Qumran where the scrolls were found"
 },
 "kjv": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/King-James-Version-Bible-first-edition-title-page-1611.png/960px-King-James-Version-Bible-first-edition-title-page-1611.png",
  "page": "https://commons.wikimedia.org/wiki/File:King-James-Version-Bible-first-edition-title-page-1611.png",
  "by": "Church of England",
  "lic": "Public domain",
  "cap": "Title page of the first King James Bible, 1611"
 },
 "moon": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Aldrin_Apollo_11_original.jpg/960px-Aldrin_Apollo_11_original.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11_original.jpg",
  "by": "Neil Armstrong",
  "lic": "Public domain",
  "cap": "Buzz Aldrin on the Moon, photographed by Neil Armstrong"
 },
 "taj": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Taj_Mahal%2C_Agra%2C_India_edit2.jpg/960px-Taj_Mahal%2C_Agra%2C_India_edit2.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India_edit2.jpg",
  "by": "Yann; edited by King of Hearts",
  "lic": "CC BY-SA 4.0",
  "cap": "The Taj Mahal, Agra"
 },
 "inca": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG/960px-Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG",
  "page": "https://commons.wikimedia.org/wiki/File:Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_47.JPG",
  "by": "Diego Delso",
  "lic": "CC BY-SA 4.0",
  "cap": "Machu Picchu, an Inca royal estate in the Andes"
 },
 "ming": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/China_%28Beijing%29_Aerial_view_of_Forbidden_City_%2838884882275%29.jpg/960px-China_%28Beijing%29_Aerial_view_of_Forbidden_City_%2838884882275%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:China_(Beijing)_Aerial_view_of_Forbidden_City_(38884882275).jpg",
  "by": "Güldem Üstün from Istanbul, TURKEY",
  "lic": "CC BY 2.0",
  "cap": "The Forbidden City, built by the Ming emperors in Beijing"
 },
 "luther": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Lucas_Cranach_d.%C3%84._-_Martin_Luther%2C_1528_%28Veste_Coburg%29.jpg/960px-Lucas_Cranach_d.%C3%84._-_Martin_Luther%2C_1528_%28Veste_Coburg%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Lucas_Cranach_d.%C3%84._-_Martin_Luther,_1528_(Veste_Coburg).jpg",
  "by": "Lucas Cranach the Elder",
  "lic": "Public domain",
  "cap": "Martin Luther, painted by Lucas Cranach the Elder, 1528"
 },
 "constantinople-falls": {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Theodosian_Walls_of_Constantinople%2C_Istanbul_%281991%29.jpg/960px-Theodosian_Walls_of_Constantinople%2C_Istanbul_%281991%29.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Theodosian_Walls_of_Constantinople,_Istanbul_(1991).jpg",
  "by": "Peter Christian Riemann",
  "lic": "CC BY-SA 4.0",
  "cap": "The Theodosian Walls of Constantinople, breached in 1453"
 }
};
