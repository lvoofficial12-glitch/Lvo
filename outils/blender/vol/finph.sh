while [ ! -f eB.ok ]; do pgrep -f fineau.sh >/dev/null || [ -f eB.ok ] || bash fineau.sh >> fineau.log 2>&1; sleep 5; done
export CALME=1 SEUIL=.02
VUE=macro T=.93 ../ve/bin/python eau.py 1000 1250 40 ph/A
VUE=poignee T=.15 ../ve/bin/python eau.py 1000 1250 40 ph/B
VUE=pied T=.15 ../ve/bin/python eau.py 1000 1250 40 ph/C
VUE=large T=.15 ../ve/bin/python eau.py 1300 1326 36 ph/D && touch ph.ok
