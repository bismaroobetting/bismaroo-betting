const FD_KEY="e3c4abeee9f54003804eb42eca3fffa9";
async function fdFetch(p){const r=await fetch("https://api.football-data.org/v4"+p,{headers:{"X-Auth-Token":FD_KEY}});if(!r.ok)throw new Error(r.status);return r.json();}
window.fdFetch=fdFetch;
