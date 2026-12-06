/* PRODUCTS — edit this file to add, remove or change items.
   id     unique number (never reuse an old one: shoppers' saved bags refer to it)
   n      name            cat   Traditional | Tops | Bottoms | Sets | Shoes | Caps | Glasses | Bags
   p      price in naira  old   previous price (optional, shows a discount)
   img    photo path, e.g. 'images/products/my-kaftan.jpg'
   cl     colours: [['Gold','#c9a227','optional/photo-for-this-colour.jpg'], ...]
   sz     sizes           d     description
   fabric optional, shown on the product page
   t      drawing style, only used while a product has no photo
*/
window.PRODUCTS=[
{id:1,n:'Emir Kaftan',cat:'Traditional',t:'kaftan',emb:1,a:'#fff1b8',p:185000,tag:'Signature',cl:[['Gold','#c9a227'],['Forest','#354a3d'],['Midnight','#252d40']],sz:['S','M','L','XL','XXL'],d:'A refined full-length kaftan with a relaxed drape and considered detailing. An elevated choice for celebrations and evenings.'},
{id:2,n:'Sultan Embroidered Top',promo:'images/products/sultan-top.jpg',cat:'Traditional',t:'shirt',emb:1,a:'#f3d97a',p:95000,old:112000,tag:'Limited offer',cl:[['Sky','#8eb8d0'],['Ivory','#e8e0cf'],['Sand','#b9a17c']],sz:['S','M','L','XL','XXL'],d:'A traditional-inspired top with a clean silhouette, designed to bring a little ceremony to your wardrobe.'},
{id:3,n:'Midnight Kaftan',cat:'Traditional',t:'kaftan',emb:1,a:'#b8a064',p:165000,tag:'',cl:[['Midnight','#20283b'],['Wine','#632c38'],['Black','#202020']],sz:['S','M','L','XL','XXL'],d:'A deep, understated statement piece with a fluid shape and a finish made for after-dark occasions.'},
{id:4,n:'Navy Button Shirt',promo:'images/products/navy-shirt.jpg',cat:'Tops',t:'shirt',a:'#fff',p:48000,tag:'Everyday essential',cl:[['Navy','#27334b'],['Stone','#aaa79c'],['Ivory','#e9e2d5']],sz:['S','M','L','XL','XXL'],d:'An easy, structured shirt with a versatile shape. A dependable foundation for a considered everyday look.'},
{id:5,n:'Noir Wrap Shirt',cat:'Tops',t:'shirt',a:'#fff',p:52000,tag:'',cl:[['Noir','#202020'],['Earth','#6a513d'],['Ivory','#e9e2d5']],sz:['S','M','L','XL'],d:'A modern wrap-inspired silhouette with clean lines and a relaxed feel. Style it up or keep it effortless.'},
{id:6,n:'Pleated Wide Trouser',promo:'images/products/wide-trouser.jpg',cat:'Bottoms',t:'trouser',a:'#fff',p:58000,old:72500,tag:'20% off',cl:[['Charcoal','#393a3a'],['Earth','#6a513d'],['Ivory','#e9e2d5']],sz:['S','M','L','XL'],d:'A tailored wide-leg shape with room to move and a clean, flowing line. Made for versatile combinations.'},
{id:7,n:'Tailored Shorts',promo:'images/products/tailored-shorts.jpg',cat:'Bottoms',t:'shorts',a:'#fff',p:38000,old:50000,tag:'24% off',cl:[['Earth','#6a513d'],['Charcoal','#393a3a'],['Ivory','#e9e2d5']],sz:['S','M','L','XL'],d:'A smart warm-weather essential with a tailored finish and an easy, relaxed attitude.'},
{id:8,n:'Ivory Co-ord Set',promo:'images/products/ivory-coord.jpg',cat:'Sets',t:'set',a:'#fff',p:92000,old:115000,tag:'20% off',cl:[['Ivory','#e9e2d5'],['Stone','#aaa79c'],['Noir','#202020']],sz:['S','M','L','XL'],d:'A coordinated look designed to work together and separately. A clean, uncomplicated approach to getting dressed.'},
{id:9,n:'Wine Cape Set',cat:'Sets',t:'set',a:'#fff',p:98000,tag:'New arrival',cl:[['Wine','#632c38'],['Noir','#202020'],['Forest','#354a3d']],sz:['S','M','L','XL'],d:'A confident two-piece look with a graceful top line and a polished finish for occasions and evenings.'},
{id:10,n:'Olive Cape Top',cat:'Traditional',img:'images/products/olive-cape-top.jpg',p:72000,tag:'New arrival',cl:[['Olive','#4a5130']],sz:['S','M','L','XL','XXL'],d:'A cape-cut top in matte olive with tonal piped detailing around the neck and placket.'},
{id:11,n:'Slate Embroidered Kaftan',cat:'Traditional',img:'images/products/slate-kaftan.jpg',p:168000,cl:[['Slate','#4a4c50']],sz:['S','M','L','XL','XXL'],d:'A relaxed slate kaftan with a button front, tonal embroidery and deep patch pockets.'},
{id:12,n:'Harbor Agbada Set',cat:'Traditional',img:'images/products/harbor-agbada.jpg',p:215000,tag:'Statement',cl:[['Harbor','#5b7194']],sz:['S','M','L','XL','XXL'],d:'A wide-sleeve agbada with matching trousers, in a soft harbour blue.'},
{id:13,n:'Terra Print Set',cat:'Sets',img:'images/products/terra-print-set.jpg',p:135000,cl:[['Terra','#6b4a2c']],sz:['S','M','L','XL','XXL'],d:'A printed top with wide black trousers, finished with a matching hem panel.'},
{id:14,n:'Sand Zip Co-ord',cat:'Sets',img:'images/products/sand-zip-coord.jpg',p:88000,cl:[['Sand','#d8c8a8']],sz:['S','M','L','XL'],d:'A zip-neck top and pleated trouser in a soft sand tone.'},
{id:15,n:'Patchwork Shorts Set',cat:'Sets',img:'images/products/patchwork-set.jpg',p:64000,cl:[['Patchwork','#a8325a']],sz:['S','M','L','XL','XXL'],d:'A bold patchwork-print shirt and shorts set for warm days and weekends.'},
{id:16,n:'Stripe Shorts Set',cat:'Sets',img:'images/products/stripe-set.jpg',p:58000,cl:[['Heritage','#b8862c']],sz:['S','M','L','XL','XXL'],d:'A woven-stripe tee and drawstring shorts in rich heritage colours.'},
{id:17,n:'Hex Print Shorts Set',cat:'Sets',img:'images/products/hex-print-set.jpg',p:62000,cl:[['Amber','#a8701c']],sz:['S','M','L','XL','XXL'],d:'A geometric hex-print shirt and shorts set with a camp collar.'},
{id:18,n:'Teal Block Trouser Set',cat:'Sets',img:'images/products/teal-block-set.jpg',p:70000,cl:[['Teal','#2f7f8c']],sz:['S','M','L','XL','XXL'],d:'A colour-blocked tee and trouser set in layered teal and blue.'},
{id:19,n:'Tie-dye Shorts Set',cat:'Sets',img:'images/products/tie-dye-set.jpg',p:56000,cl:[['Tie-dye','#8a4a6a']],sz:['S','M','L','XL','XXL'],d:'An easy tie-dye print set with a relaxed fit.'},
{id:20,n:'Noir Paisley Shorts Set',cat:'Sets',img:'images/products/paisley-set.jpg',p:66000,cl:[['Noir','#202020']],sz:['S','M','L','XL','XXL'],d:'A tonal paisley set in black with a relaxed, easy fit.'},
{id:21,n:'Strap Slip-on Loafer',cat:'Shoes',img:'images/products/strap-loafer.jpg',p:78000,cl:[['Espresso','#3b2a22']],sz:['40','41','42','43','44','45'],d:'A slip-on with a crossover strap and a back sling. Polished, light and easy under traditional wear.'},
{id:22,n:'Chunky Derby',cat:'Shoes',img:'images/products/chunky-derby.jpg',p:92000,cl:[['Espresso','#3b2a22']],sz:['40','41','42','43','44','45'],d:'A polished derby on a heavy lugged sole. Sharp enough for tailoring, tough enough for every day.'},
{id:23,n:'Brogue Oxford',cat:'Shoes',img:'images/products/brogue-oxford.jpg',p:110000,tag:'Signature',cl:[['Black','#17171a']],sz:['40','41','42','43','44','45'],d:'A classic brogue oxford with a slim profile and a contrast sole.'},
{id:24,n:'Gold Crest Cap',cat:'Caps',t:'cap',p:18000,tag:'New arrival',cl:[['Black','#17171a'],['Olive','#4a5130'],['Sand','#b9a17c']],sz:['One size'],d:'A clean six-panel cap with a small gold crest. Structured, easy and made for daily wear.'},
{id:25,n:'Heritage Fila Cap',cat:'Caps',t:'fila',p:26000,cl:[['Midnight','#20283b'],['Wine','#632c38'],['Forest','#354a3d']],sz:['One size'],d:'A folded traditional cap with a soft structure, made to finish an agbada or kaftan look.'},
{id:26,n:'Aviator Gold Frame',cat:'Glasses',t:'glasses',p:32000,cl:[['Gold','#c9a227'],['Black','#17171a'],['Silver','#aaa79c']],sz:['One size'],d:'Lightweight frames with smoked lenses and a slim, confident line.'},
{id:27,n:'Round Tortoise Frame',cat:'Glasses',t:'glasses',p:28000,cl:[['Tortoise','#6a4a2c'],['Black','#17171a'],['Gold','#c9a227']],sz:['One size'],d:'A round frame with a warm tortoise finish and smoked lenses.'},
{id:28,n:'Everyday Tote',cat:'Bags',t:'tote',p:85000,cl:[['Cognac','#8a5a32'],['Black','#17171a'],['Stone','#aaa79c']],sz:['One size'],d:'A roomy, structured tote for the laptop, the notebook and everything else.'},
{id:29,n:'Crossbody Pouch',cat:'Bags',t:'pouch',p:54000,cl:[['Black','#17171a'],['Cognac','#8a5a32'],['Forest','#354a3d']],sz:['One size'],d:'A compact crossbody with a flap closure and a gold clasp, for the essentials.'}];
