export ZONES=1 SEUIL=.05
[ -f ec.ok ] || { ZONES= FILM=C SEUIL=.012 ../ve/bin/python eau.py 1440 810 48 ec && touch ec.ok; }
[ -f eA.ok ] || { FILM=A NF=180 ../ve/bin/python eau.py 1440 810 10 eA && touch eA.ok; }
[ -f eB.ok ] || { FILM=B NF=120 ../ve/bin/python eau.py 1440 810 10 eB && touch eB.ok; }
