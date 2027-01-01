cd /home/claude/lvo; python3 /home/claude/w25/prune.py; git pull -q --rebase --autostash; cp /home/claude/w25/{b24.py,bk*.py,y*.py,*.sh,sec.js,gl.js,fixe.js,part.js,t.json,prune.py,bougie3d.py,ponton3d.py} outils/v26/ 2>/dev/null
git add -A $(cat /home/claude/w25/l*) m120/img outils/v26; git diff --cached --stat | tail -1; git commit -qm "$1

Co-Authored-By: Claude <noreply@anthropic.com>"; git push -q 2>/dev/null; git log --oneline | head -1; git status -sb | head -1
