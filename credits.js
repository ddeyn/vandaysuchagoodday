/* Credits roll + fireworks background, exposed as window.Credits */
(function(){var run=false,ended=false;

      var PAL = { g: '#f0d49a', a: '#74c2a8', o: '#fab632', e: '#af8ec1', d: '#a5c83b', h: '#4cc2f1', p: '#ef7938', c: '#9fd6e3', w: '#ffffff', b: '#7aa8ff', r: '#ff8fc7' };
      var SP = {
        spark: ['...g...', '...g...', '..ggg..', 'ggggggg', '..ggg..', '...g...', '...g...'],
        gem: ['..bbbb..', '.bwbbbb.', 'bwbbbbbb', 'bbbbbbbb', '.bbbbbb.', '..bbbb..', '...bb...'],
        anemo: ['.aaaa...', 'a....a..', 'a.aa..a.', 'a.a...a.', 'a.aaaa..', 'a.......', '.a....a.', '..aaaa..'],
        geo: ['...oo...', '..oooo..', '.oooooo.', 'oooooooo', '.oooooo.', '..oooo..', '...oo...'],
        electro: ['...eeee.', '..eee...', '.eee....', 'eeeeee..', '..eee...', '.ee.....', 'ee......'],
        dendro: ['......dd', '.....ddd', '...ddddd', '..ddddd.', '.ddddd..', 'dddd....', 'dd......'],
        hydro: ['...hh...', '..hhhh..', '.hhhhhh.', 'hhhhhhhh', 'hhhhhhhh', '.hhhhhh.', '..hhhh..'],
        pyro: ['...pp...', '..ppp...', '.pppp.p.', '.ppppp..', 'pppppppp', 'pppppppp', '.pppppp.'],
        cryo: ['..c..c..', '.c.cc.c.', '..cccc..', 'cccccccc', '..cccc..', '.c.cc.c.', '..c..c..'],
        inf: ['..rrr....rrr..', '.rr.rr..rr.rr.', 'rr...rrrr...rr', 'r.....rr.....r', 'rr...rrrr...rr', '.rr.rr..rr.rr.', '..rrr....rrr..']
      };
      document.querySelectorAll('canvas.sp').forEach(function (c) {
        var m = SP[c.dataset.s], z = +c.dataset.z, x = c.getContext('2d');
        c.width = m[0].length * z; c.height = m.length * z;
        m.forEach(function (r, j) { for (var i = 0; i < r.length; i++) { var p = PAL[r[i]]; if (p) { x.fillStyle = p; x.fillRect(i * z, j * z, z, z); } } });
      });

      /* background: night sky, sparkle stars, mountains, floating element orbs */
      var bg = document.getElementById('bg'), bx = bg.getContext('2d'), stars = [], orbs = [];
      var EC = ['#74c2a8', '#fab632', '#af8ec1', '#a5c83b', '#4cc2f1', '#ef7938', '#9fd6e3'];
      for (var i = 0; i < 50; i++)stars.push([Math.random() * 160 | 0, Math.random() * 48 | 0, Math.random() * 6]);
      for (var i = 0; i < 16; i++)orbs.push([Math.random() * 160, Math.random() * 90, 0.04 + Math.random() * 0.06, i % 7]);
      var DARK = ['#0f1530', '#16204a', '#1d2e63', '#244078', '#2b5388', '#2f6592'], LIGHT = ['#a9d8f2', '#bfe3f5', '#d3ecf8', '#e6f4fa', '#f4f8f2', '#fbf3e0'];
      function isLight(){return false;}
      function paintBg(t) {
        var L = isLight(), cols = L ? LIGHT : DARK;
        for (var i = 0; i < 6; i++) { bx.fillStyle = cols[i]; bx.fillRect(0, i * 15, 160, 15); }
        if (!L) stars.forEach(function (s) {
          var v = Math.sin(t / 700 + s[2]); if (v > -0.2) {
            bx.fillStyle = '#f0d49a'; bx.fillRect(s[0], s[1], 1, 1);
            if (v > 0.6) { bx.fillRect(s[0] - 1, s[1], 3, 1); bx.fillRect(s[0], s[1] - 1, 1, 3); }
          }
        });
        for (var i = 0; i < 160; i++) {
          var f = 56 + Math.round(Math.sin(i / 17) * 9 + Math.sin(i / 6) * 2);
          bx.fillStyle = L ? '#8fb8d0' : '#24386e'; bx.fillRect(i, f, 1, 90 - f);
          var n = 70 + Math.round(Math.sin(i / 11 + 2) * 5 + Math.sin(i / 4) * 1.5);
          bx.fillStyle = L ? '#5f8fae' : '#17254f'; bx.fillRect(i, n, 1, 90 - n);
        }
        orbs.forEach(function (o) {
          o[1] -= o[2]; o[0] += Math.sin(t / 900 + o[3]) * 0.05; if (o[1] < -3) { o[1] = 92; o[0] = Math.random() * 160; }
          bx.fillStyle = EC[o[3]]; bx.globalAlpha = L ? 0.8 : 0.9; bx.fillRect(o[0] | 0, o[1] | 0, 2, 2); bx.globalAlpha = 0.35; bx.fillRect((o[0] | 0) - 1, (o[1] | 0), 4, 2); bx.globalAlpha = 1;
        });
      }

      var fw=[],fwT=0,FC=['#f0d49a','#74c2a8','#ff8fc7','#4cc2f1','#fab632'];
function fwDraw(t){if(t-fwT>650){fwT=t;var px=15+Math.random()*130,py=8+Math.random()*34,h=FC[Math.random()*5|0];for(var i=0;i<36;i++){var a=i/36*6.283,s=.4+Math.random()*.7;fw.push([px,py,Math.cos(a)*s,Math.sin(a)*s,50,h]);}}
fw=fw.filter(function(p){return p[4]>0});fw.forEach(function(p){p[0]+=p[2];p[1]+=p[3];p[3]+=.012;p[4]--;bx.globalAlpha=Math.min(1,p[4]/25);bx.fillStyle=p[5];bx.fillRect(p[0]|0,p[1]|0,1,1)});bx.globalAlpha=1}
var roll = document.getElementById('roll'), view = document.getElementById('view');
      var y, speeds = [0.5, 1.1, 2.2], si = 0, paused = false, last = 0, H, VH;
      function reset() { VH = view.clientHeight; H = roll.offsetHeight; y = VH; }
      function frame(t) {
        paintBg(t);fwDraw(t);
 if (!last) last = t; var dt = (t - last) / 16.67; last = t;
        if (!paused) { y -= speeds[si] * dt; var stop = VH - H - 80; if (y < stop) y = stop; if (y === stop && !ended) { ended = true; setTimeout(function(){ if (run && window.Credits.onEnd) window.Credits.onEnd(); }, 4000); } }
        roll.style.transform = 'translateY(' + y + 'px)'; if(!run)return;
        requestAnimationFrame(frame);
      }
      var pp = document.getElementById('pp');
      function toggle() { paused = !paused; pp.textContent = paused ? 'PLAY' : 'PAUSE'; }
      pp.onclick = toggle;
      document.getElementById('sl').onclick = function () { si = (si + 1) % 3; this.textContent = 'SPEED ' + ['1x', '2x', '4x'][si]; };
      document.getElementById('rs').onclick = function(){window.restartAll()};
            addEventListener('keydown', function (e) { if (e.code === 'Space') { e.preventDefault(); toggle(); } });
      addEventListener('resize', function () { VH = view.clientHeight; });
      
      window.Credits={start:function(delay){run=true;ended=false;last=0;reset();paused=true;pp.textContent='PAUSE';requestAnimationFrame(frame);setTimeout(function(){paused=false},delay||0)},stop:function(){run=false}};
    
})();
