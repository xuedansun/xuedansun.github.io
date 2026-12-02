/* The hero animation: the real G-quadruplex from PDB 1KF1, rotating.

Coordinates come from window.G4_STRUCTURE (assets/g4-structure.js), generated
from the deposited structure: four G-tracts coloured separately, the TTA loops
in the same colour as the tract they follow, and the three coordinated K+ ions.
Painter's algorithm over roughly sixty primitives is enough here.
*/
(function () {
  var canvas = document.getElementById("g4-canvas");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var data = window.G4_STRUCTURE;
  if (!data) return;

  var ION = "#2FB6C9";
  var W = 0, H = 0, unit = 100, dpr = 1;

  function resize() {
    var rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    unit = Math.min(W, H) * 0.48;
  }

  function project(p, rot, tilt) {
    var xr = p[0] * Math.cos(rot) + p[2] * Math.sin(rot);
    var zr = -p[0] * Math.sin(rot) + p[2] * Math.cos(rot);
    var yr = p[1] * Math.cos(tilt) + zr * Math.sin(tilt);
    var zf = -p[1] * Math.sin(tilt) + zr * Math.cos(tilt);
    var k = 3.6 / (3.6 + zf);
    return { X: W / 2 + xr * k * unit, Y: H / 2 - yr * k * unit, z: zf, k: k };
  }

  function draw(rot) {
    var tilt = 0.26;
    var items = [];

    data.strands.forEach(function (strand) {
      var pts = strand.path.map(function (p) { return project(p, rot, tilt); });

      for (var i = 0; i < pts.length - 1; i += 1) {
        (function (a, b, colour) {
          items.push({
            z: (a.z + b.z) / 2,
            draw: function () {
              ctx.beginPath();
              ctx.moveTo(a.X, a.Y);
              ctx.lineTo(b.X, b.Y);
              ctx.strokeStyle = colour;
              ctx.lineWidth = 6.2 * ((a.k + b.k) / 2);
              ctx.lineCap = "round";
              ctx.globalAlpha = a.z > 0.1 && b.z > 0.1 ? 0.55 : 1;
              ctx.stroke();
              ctx.globalAlpha = 1;
            }
          });
        })(pts[i], pts[i + 1], strand.color);
      }

      strand.bases.forEach(function (bp) {
        var p = project(bp, rot, tilt);
        items.push({
          z: p.z,
          draw: (function (q, colour) {
            return function () {
              var s = 9.4 * q.k;
              ctx.globalAlpha = q.z > 0.1 ? 0.72 : 1;
              ctx.fillStyle = colour;
              ctx.beginPath();
              ctx.arc(q.X, q.Y, s, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = "rgba(255,255,255,0.9)";
              ctx.lineWidth = 1.4;
              ctx.stroke();
              ctx.globalAlpha = 1;
            };
          })(p, strand.color)
        });
      });
    });

    data.ions.forEach(function (ip) {
      var p = project(ip, rot, tilt);
      items.push({
        z: p.z,
        draw: (function (q) {
          return function () {
            var r = 7 * q.k;
            var halo = ctx.createRadialGradient(q.X, q.Y, 0, q.X, q.Y, r * 3);
            halo.addColorStop(0, "rgba(47,182,201,0.6)");
            halo.addColorStop(1, "rgba(47,182,201,0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(q.X, q.Y, r * 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = ION;
            ctx.beginPath();
            ctx.arc(q.X, q.Y, r * 0.6, 0, Math.PI * 2);
            ctx.fill();
          };
        })(p)
      });
    });

    items.sort(function (a, b) { return b.z - a.z; });

    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < items.length; i += 1) items[i].draw();
  }

  var start = 0;
  function frame(now) {
    if (!start) start = now;
    draw((now - start) / 7000);
    requestAnimationFrame(frame);
  }

  resize();
  if (reduce) {
    draw(-0.7);
  } else {
    requestAnimationFrame(frame);
  }

  var t;
  window.addEventListener("resize", function () {
    clearTimeout(t);
    t = setTimeout(function () {
      resize();
      if (reduce) draw(-0.7);
    }, 120);
  });
})();
