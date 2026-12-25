# Polices

`FreeMonoBold-subset.woff2` : GNU FreeMono Bold, limitée au latin (ASCII, Latin-1,
guillemets, tirets, « … », « − »), générée avec :

    pyftsubset FreeMonoBold.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+00AB,U+00BB,U+2212" --flavor=woff2

Source : https://www.gnu.org/software/freefont/ (paquet `fonts-freefont-ttf`).
Licence : GPL-3+ avec « Special Font Exception » : la police peut être utilisée
et distribuée avec un document ou un logiciel sans que celui-ci soit soumis à la GPL.

`LiberationSans-Regular-subset.woff2`, `LiberationSans-Bold-subset.woff2` : Liberation Sans
(métriquement identique à Arial), mêmes caractères que ci-dessus, déclarée sous le nom
« Card Sans » (`JeuCartes.css`) et utilisée par les éléments de carte (marqueurs, pastilles,
dos) via `--font-card` (`tokens.css`). Générées avec la même commande :

    pyftsubset LiberationSans-Regular.ttf --unicodes="…" --flavor=woff2   # idem pour Bold

Source : https://github.com/liberationfonts/liberation-fonts (paquet `fonts-liberation`).
Licence : SIL Open Font License 1.1.
