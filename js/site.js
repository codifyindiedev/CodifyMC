var ADDRESS = 'play.codifyindie.dev';
// playit only answers to its own name for the server. Minecraft finds it by itself; the status check has to be told.
var TUNNEL = 'analyzing-montenegro.tun.ply.gg:9635';

function put(id, text) { var e = document.getElementById(id); if (e) e.textContent = text; }

document.getElementById('copy-ip').addEventListener('click', function () {
  var note = document.querySelector('.ip-copy');
  function say(t) { note.textContent = t; setTimeout(function () { note.textContent = 'Click to copy!'; }, 1500); }
  if (navigator.clipboard) navigator.clipboard.writeText(ADDRESS).then(function () { say('Copied!'); }, function () { say('Press Ctrl+C to copy'); });
  else say('Press Ctrl+C to copy');
});

// The server's real status. A web page cannot ask a Minecraft server itself, so mcstatus.io asks it for us.
function show(kind, badge, count) {
  var dot = document.getElementById('dot'), s = document.getElementById('status');
  dot.className = 'online-dot ' + kind;
  if (s) { s.className = 'status-badge ' + kind; s.textContent = badge; }
  put('player-count', count);
}

function check() {
  fetch('https://api.mcstatus.io/v2/status/java/' + TUNNEL)
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      if (!d.online) { show('off', 'OFFLINE', 'Server offline'); put('status-players', 'Come back a little later.'); put('status-motd', ''); put('status-version', ''); return; }
      var on = d.players.online, most = d.players.max;
      show('on', 'ONLINE', 'Players online: ' + on);
      put('status-players', on + ' / ' + most + ' players');
      put('status-motd', d.motd ? d.motd.clean : '');
      put('status-version', d.version ? 'Version: ' + d.version.name_clean : '');
    })
    .catch(function () { show('', 'UNKNOWN', 'Status not available'); put('status-players', 'The status could not be checked.'); });
}
check();
setInterval(function () { if (!document.hidden) check(); }, 60000);
