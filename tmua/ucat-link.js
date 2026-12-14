/* Route legacy UCAT links to the independent workspace. */
(function(){function connect(){if(/^#UCAT(?:\/|$)/i.test(location.hash)){location.replace('../ucat/');return}for(const a of document.querySelectorAll('a[href^="#UCAT"]'))a.setAttribute('href','../ucat/')}window.addEventListener('hashchange',connect);connect()})();
