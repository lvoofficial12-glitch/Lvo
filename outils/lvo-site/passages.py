# forme du passage entre sections pour chaque métier (moteur : sites/m/plus.js)
P={}
for m,k in dict(vague='plomberie piscine',vapeur='spa massage yoga resto2',bulles='bar toilettage menage',pate='boulangerie patisserie cafe pizzeria traiteur glace2 burger',planches='plancher ebeniste cuisine construction artisan',marches='renovation gym',tole='toiture usinage',briques='macon bain',paves='paysagiste',pixels='info video',porte='garage demenagement immobilier electricien',herbe='ferme fleuriste2 arbres chevaux',neige='neige2',terre='excavation',meches='coiffure barbier',coupe='boucherie soudure couture peinture design2 bureau autre',iris='photo ongles esthetique clinique',rideau='evenement camping',route='transport esthauto',zigzag='').items():
    for x in k.split(): P[x]=m
def pose(k,h):
    s=f'<script src="plus.js?v=7" data-m="{P.get(k,"vague")}"></script>'
    a='<script src="../../../m120/a.js"></script>';assert a in h,k
    return h.replace(a,s+a,1)
