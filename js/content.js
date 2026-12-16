/* Hidden Places: content (text, photos, videos, campsites, sample weather). Edit this file to change what the site shows. */
/* =========================================================
   CONTENT — edit these to add photos, campsites and links.
   media: photos (image paths) and videos ({video, poster}); the first one is shown on the home card.
   camps: name, note, photo, link.
   ========================================================= */
const ABOUT_TEXT = 'Hello! My name is Tuan and I made this website to help encourage people to go out and reconnect with nature. I wanted to make a fun design instead of the usual design people go for. I hope you like it!';
const RESOURCES = [
  ['Track all kinds of weather information','https://www.windy.com/'],
  ['Track which days are clear outside','https://clearoutside.com/forecast/56.15/10.21'],
  ['Good nature locations in Denmark','https://www.visitdenmark.dk/']
];
const PLACES = [
  { id:'trehoje', maps:'Trehøje, Mols Bjerge', name:'Trehøje, Mols Bjerge', area:'Mols Bjerge',
    media:['assets/img/trehoje1.jpg','assets/img/trehoje2.jpg','assets/img/trehoje3.jpg',{video:'assets/video/trehoje_v1.mp4',poster:'assets/video/trehoje_v1.jpg'},{video:'assets/video/trehoje_v2.mp4',poster:'assets/video/trehoje_v2.jpg'},{video:'assets/video/trehoje_v3.mp4',poster:'assets/video/trehoje_v3.jpg'},{video:'assets/video/trehoje_v4.mp4',poster:'assets/video/trehoje_v4.jpg'}],
    note:['you can set up tents at the first location only!','you can also book at pre built camps instead!','here are some of my recommendations'],
    camps:[
      {name:'Big Campsite', fs:32, photos:['assets/img/camp1.jpg'], link:'https://book.naturstyrelsen.dk/sted/stor-lejrplads-ved-dragsmur-helgenaes/', text:'This space is basically a huge camping site for ~30 people. There are no facilities on site so beware!'},
      {name:'Tremosegard 1', fs:32, photos:['assets/img/camp2.jpg'], link:'https://book.naturstyrelsen.dk/sted/tremosegaard-shelter-nr-1-bookbar/', text:'Designed for ~5 people! There are basic facilities like a house, toilet, campfire, and benches.'},
      {name:'Strandkaer Strand', fs:30, photos:['assets/img/camp3.jpg'], link:'https://book.naturstyrelsen.dk/sted/strandkaer-strand-shelter-bookbar/', text:'Basic facilities  like a house, toilet, campfire, benches, and a beach nearby! ', busy:'(Usually busy)'}
    ],
    week:[[6,15,86,93,80,13,315],[5,12,40,85,55,9,270],[3,9,20,78,30,7,250],[4,10,60,88,75,15,290],[2,8,25,80,40,10,200],[1,7,70,90,85,16,320],[3,9,30,82,45,8,240]] },
  { id:'kalo', maps:'Kalø Slotsruin, Rønde', name:'Kalø Slotsruin', area:'Kalø Slotsruin Rønde',
    media:['assets/img/kalo1.jpg','assets/img/kalo2.jpg','assets/img/kalo3.jpg',{video:'assets/video/kalo_v1.mp4',poster:'assets/video/kalo_v1.jpg'},{video:'assets/video/kalo_v2.mp4',poster:'assets/video/kalo_v2.jpg'},{video:'assets/video/kalo_v3.mp4',poster:'assets/video/kalo_v3.jpg'}], note:['you can pitch a tent freely in Ringelmose Skov!','or stay at one of the camps and shelters below!','here are some of my recommendations'],
    camps:[
      {name:'Kalø Hovedgård', fs:32, photos:['assets/img/kalo_hg1.jpg','assets/img/kalo_hg2.jpg','assets/img/kalo_hg3.jpg'], link:'https://book.naturstyrelsen.dk/sted/kaloe-hovedgaard-shelter-nr-1-bookbar/', text:'Three shelters by the old manor with a great view over the cove. Toilet and fire pit! ', busy:'(Book nr. 1)'},
      {name:'Little Campsite', fs:32, photos:['assets/img/kalo_little.jpg'], link:'https://udinaturen.dk/facilitet/primitiv-overnatningsplads/?id=f79910de-cd58-4647-904d-b44838f9a9a1', text:'A small grassy spot by the water with a view of the ruin. No facilities, so beware!'},
      {name:'Big Campsite', fs:32, photos:['assets/img/kalo_big1.jpg','assets/img/kalo_big2.jpg'], link:'https://book.naturstyrelsen.dk/sted/stor-lejrplads-ved-kaloe-vig-hestehave-skov/', text:'A big open camp by Kalø Vig with a fire pit and logs to sit on. ', busy:'(Book it first!)'}
    ],
    week:[[6,14,75,91,78,16,290],[5,12,45,86,60,12,280],[3,9,20,79,30,9,260],[4,10,60,88,72,18,300],[3,8,30,82,45,11,220],[1,6,72,92,88,19,330],[2,8,35,83,50,10,260]] },
  { id:'poskaer', maps:'Poskær Stenhus, Knebel', name:'Poskær Stenhus', area:'Poskær Stenhus Knebel',
    media:['assets/img/poskaer1.jpg','assets/img/poskaer2.jpg',{video:'assets/video/poskaer_v1.mp4',poster:'assets/video/poskaer_v1.jpg'},{video:'assets/video/poskaer_v2.mp4',poster:'assets/video/poskaer_v2.jpg'},{video:'assets/video/poskaer_v3.mp4',poster:'assets/video/poskaer_v3.jpg'}], note:['remember to book your shelter before you go!','there are three bookable shelters in Knebel Plantage','here are some of my recommendations'],
    camps:[
      {name:'Knebel Plantage 1', fs:30, photos:[], link:'https://book.naturstyrelsen.dk/sted/shelterplads-knebel-plantage-shelter-nr-1-bookbar/', text:'A bookable shelter in Knebel Plantage, close to Poskær Stenhus. Book it before you go!'},
      {name:'Knebel Plantage 2', fs:30, photos:[], link:'https://book.naturstyrelsen.dk/sted/shelterplads-i-knebel-plantage-shelter-nr-2-bookbar/', text:'Shelter nr. 2 in Knebel Plantage, close to Poskær Stenhus. Book it before you go!'},
      {name:'Knebel Plantage 3', fs:30, photos:[], link:'https://book.naturstyrelsen.dk/sted/shelterplads-i-knebel-plantage-shelter-nr-3-bookbar/', text:'Shelter nr. 3 in Knebel Plantage, close to Poskær Stenhus. Book it before you go!'}
    ],
    week:[[5,13,70,90,75,11,300],[4,11,35,84,50,8,260],[3,10,15,76,25,6,230],[4,11,55,86,70,13,280],[2,9,20,79,35,9,210],[1,7,65,89,80,14,310],[2,9,25,81,40,7,250]] }
];
