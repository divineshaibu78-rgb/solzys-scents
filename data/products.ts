export type Product={id:string;name:string;slug:string;category:string;price:number;currency:'NGN';priceLabel:string;description:string;image:string;featured:boolean;estimated:boolean};
const items:[string,string,string,number,string][]=[
['01','Confetti','Perfumes',9500,'A soft floral impression with a polished, feminine finish.'],
['02','GK men','Perfumes',4500,'Warm, glowing notes for days that turn into evenings.'],
['03','Hair Band','Other Available Products',2000,'A light, pretty refresh for your everyday ritual.'],
['04','Serum','Perfumes',4000,'A confident, lasting scent with a smooth presence.'],
['05','Hello Kitty Necklace','Other Available Products',2500,'Fresh, airy and easy to reach for again and again.'],
['06','Long Hair Bow Clip','More',2500,'A bow clip to fit your outfit giving you the best look.'],
['07','Icon','Gift Set',4500,'A thoughtful scent pairing, ready for someone special.'],
['08','Oil Perfumes','More',2000,'An understated signature for effortless days.'],
['09','Oil perfume','More',2000,'A sweet, comforting finish in a pocket-sized ritual.'],
['10','Sunday Bloom','Other Available Products',7000,'A fresh floral mood for slow mornings and bright plans.'],
['11','Deal','Perfumes',7000,'A richer statement scent for memorable moments.'],
['12','Little Luxuries','Accessories',8500,'A finishing touch for a considered self-care shelf.'],
['13','Hug (combo)','Perfumes',9700,'Romantic and graceful, with a modern edge.'],
['14','Storm','More',4000,'A warm skin scent made for close moments.'],
['15','Imperio Way','Other Available Products',5500,'Light, easy and beautifully uncomplicated.'],
['16','A gift set','Gift Set',9500,'A curated treat for birthdays, thank-yous and just because.'],
['17','Midnight Bloom','Perfumes',9000,'A deeper evening mood with an elegant trail.'],
['18','Nevia Men','Other Available Products',2500,'A delicate everyday spritz with a soft finish.'],
['19','Paris Jade','More',8500,'A smooth, warm accent to layer or wear alone.'],
['20','storm combo','Perfumes',6700,'Fresh unisex fragrance with a graceful, easy-wearing feel.'],
['21','The Gift combo','Gift Set',8000,'A generous little collection for life’s lovely milestones.'],
['22','Glowing Serum','Other Available Products',5500,'A bright, playful refresh for your bag and bedside.'],
['23','Rose Water','More',3000,'A close-wearing scent accent with a silky feel.'],
['24','Golden Keepsake','Accessories',9500,'A pretty extra to make your gifting feel complete.'],
['25','Riggs','Perfumes',4000,'A poised, distinctive pick for your signature rotation.'],
['26','Suger body spray','Gift Set',4000,'A charming assortment chosen to delight.']
];
export const products:Product[]=items.map(([id,name,category,price,description])=>({id,name,slug:String(name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''),category,price,currency:'NGN',priceLabel:'₦'+Number(price).toLocaleString('en-NG'),description,image:`/images/products/product-${id}.jpg`,featured:Number(id)<=9,estimated:true}));
export const featuredProducts=products.filter(p=>p.featured);
