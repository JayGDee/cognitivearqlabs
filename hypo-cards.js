/* Shared hypothesis card builder, used by index.html and hypotheses.html. */
(function () {
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }
  function fmtDate(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || "");
    if (!m) return esc(d);
    var mo = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return mo[+m[2] - 1] + " " + (+m[3]) + ", " + m[1];
  }
  // The link is h.doiUrl if present, otherwise the first web address found in h.status.
  function linkOf(h) {
    return safeUrl(h.doiUrl) || safeUrl(((/https?:\/\/[^\s)]+/.exec(h.status || "")) || [""])[0]);
  }
  function card(h) {
    var url = linkOf(h);
    var isPub = /^published/i.test(h.status || "") || !!h.doiUrl;
    var tags = [];
    if (isPub) tags.push('<span class="tag tag-ok">Published</span>');
    if (h.redTeamScore != null) tags.push('<span class="tag">RedTeam ' + esc(h.redTeamScore) + '/100</span>');
    if (h.sourcesCount != null) tags.push('<span class="tag">' + esc(h.sourcesCount) + ' sources</span>');
    var btn = url
      ? '<a class="btn btn-g" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" style="margin-top:18px;padding:9px 20px;font-size:.84rem">' + esc(h.doiLabel || (isPub ? "Read the publication" : "View")) + ' &rarr;</a>'
      : "";
    return '<div class="card reveal">' +
      '<span class="num">' + esc(h.id) + ' &middot; ' + esc(h.domain) + ' &middot; ' + fmtDate(h.date) + '</span>' +
      '<h3>' + esc(h.title) + '</h3>' +
      (h.crossDomain ? '<div class="xd">' + esc(h.crossDomain) + '</div>' : "") +
      '<p>' + esc(h.summary || h.abstract) + '</p>' +
      '<div class="tags">' + tags.join("") + '</div>' + btn +
      '</div>';
  }
  window.HypoCards = { esc: esc, fmtDate: fmtDate, card: card };
})();
