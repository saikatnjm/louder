// The maker's signature in the browser's console (DevTools). Console only: nothing on the page, nothing stored.
(function () {
  // `portfolio` is shown when set; the GitHub page stands in if it is ever emptied.
  var AUTHOR = {
    name: 'Saikat',
    portfolio: 'https://saikatroy.netlify.app/',
    github: 'https://github.com/saikatnjm',
    coffee: 'https://buymeacoffee.com/njmsaikat'
  };

  // "Saikat" in figlet's Small font
  var NAME_ART = [
    '  ___       _ _        _   ',
    ' / __| __ _(_) |____ _| |_ ',
    ' \\__ \\/ _` | | / / _` |  _|',
    ' |___/\\__,_|_|_\\_\\__,_|\\__|'
  ].join('\n');

  var SLOTH = [
    ' _____________________________',
    '      \\\\  //                  ',
    '       \\\\//    .-"""-.         ',
    '        ||    / -   - \\    z  ',
    '        ||   | (o) (o) |  z   ',
    '        ||    \\   ^   /  z    ',
    "        ||   / '-...-' \\      ",
    '        ||__/ /|     |\\ \\__   ',
    '        \\____/ |_____| \\____/ '
  ].join('\n');

  try {
    if (window.__sig) return;
    window.__sig = 1;
    var link = AUTHOR.portfolio || AUTHOR.github;
    console.log('%c' + NAME_ART, 'color:#1c6fd4;font-weight:bold;font-family:monospace');
    console.log('%cLouder — made by ' + AUTHOR.name, 'color:#1d1d22;font-weight:bold');
    console.log('%c' + SLOTH, 'color:#92400e;font-family:monospace');
    console.log("%cI'm a sloth: I nap through anything quieter than 300%. 🦥🔊", 'color:#5d5d68;font-style:italic');
    console.log('%c🌐 ' + (AUTHOR.portfolio ? 'Portfolio' : 'GitHub') + ': ' + link, 'color:#2563eb');
    console.log('%c☕ Buy me a coffee: ' + AUTHOR.coffee, 'color:#b45309;font-weight:bold');
  } catch (e) { /* a console greeting must never break the page */ }
})();
