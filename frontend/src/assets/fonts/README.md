# Polices

`FreeMonoBold-subset.woff2` : GNU FreeMono Bold, limitée au latin (ASCII, Latin-1,
guillemets, tirets, « … », « − »), générée avec :

    pyftsubset FreeMonoBold.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+00AB,U+00BB,U+2212" --flavor=woff2

Source : https://www.gnu.org/software/freefont/ (paquet `fonts-freefont-ttf`).
Licence : GPL-3+ avec « Special Font Exception » : la police peut être utilisée
et distribuée avec un document ou un logiciel sans que celui-ci soit soumis à la GPL.
