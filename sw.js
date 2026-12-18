// Mettre à jour VERSION à chaque ajout ou modification de jeu.
const VERSION='ludo-v16';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "img/jardin-chantant.jpg", "img/petit-gouter.jpg", "img/bain-des-bestioles.jpg", "img/poisson-bulle.jpg", "img/coloriage-magique.jpg", "img/orchestre.jpg", "img/cache-cache-luciole.jpg", "img/bonhomme-de-neige.jpg", "img/feu-artifice.jpg", "img/ballons.jpg", "img/dessin-miroir.jpg", "img/tour-de-cubes.jpg", "img/petit-train.jpg", "img/puzzle-rigolo.jpg", "img/memo-des-betes.jpg", "img/cueillette.jpg", "img/collier-de-perles.jpg", "img/nouilles-neon.jpg", "img/echo-grenouilles.jpg", "img/chemin-du-lapin.jpg", "img/habille-ourson.jpg", "img/melange-couleurs.jpg", "img/formes-magiques.jpg", "img/la-balancoire.jpg", "img/les-tuyaux.jpg", "img/petites-histoires.jpg", "img/qui-manque.jpg", "img/les-moities.jpg", "img/les-differences.jpg", "img/grand-rangement.jpg", "img/poupees-gigognes.jpg", "img/les-coccinelles.jpg", "img/les-ombres.jpg", "lib/three.min.js", "jeux/jardin-chantant/", "jeux/petit-gouter/", "jeux/bain-des-bestioles/", "jeux/poisson-bulle/", "jeux/coloriage-magique/", "jeux/orchestre/", "jeux/cache-cache-luciole/", "jeux/bonhomme-de-neige/", "jeux/feu-artifice/", "jeux/ballons/", "jeux/dessin-miroir/", "jeux/tour-de-cubes/", "jeux/petit-train/", "jeux/puzzle-rigolo/", "jeux/memo-des-betes/", "jeux/cueillette/", "jeux/collier-de-perles/", "jeux/nouilles-neon/", "jeux/echo-grenouilles/", "jeux/chemin-du-lapin/", "jeux/habille-ourson/", "jeux/melange-couleurs/", "jeux/formes-magiques/", "jeux/la-balancoire/", "jeux/les-tuyaux/", "jeux/petites-histoires/", "jeux/qui-manque/", "jeux/les-moities/", "jeux/les-differences/", "jeux/grand-rangement/", "jeux/poupees-gigognes/", "jeux/les-coccinelles/", "jeux/les-ombres/"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    // réseau d'abord (en revalidant le cache HTTP de GitHub Pages, 10 min) pour recevoir les nouveautés, cache si hors connexion
    e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match(u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname))));
  } else if(u.host.includes('fonts.g')){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(e.request,cp));return res})));
  }
});
