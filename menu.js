// كل بيانات القائمة والروابط هنا. عدّل الأسعار أو أضف صنفاً: ["الاسم","السعر","وصف اختياري"]
globalThis.SHOP={
  order:"https://www.ubereats.com/au/store/fish-n-chip-delights/qz18JBcbVXagh5HDxMB-ag?diningMode=PICKUP",
  // 0=Sunday ... 6=Saturday, hours in 24h (16.5 = 4:30pm)
  hours:{1:[[9,14],[16.5,20]],2:[[9,14],[16.5,20]],3:[[9,14],[16.5,20]],4:[[9,14],[16.5,20]],5:[[9,14],[16.5,20]],6:[[11,20]],0:[[11,20]]}
};
globalThis.DEALS=[
 ["Snack Pack","$21.90","1 mackerel, ¼ scoop of chips, 1 seafood stick and a 375ml drink"],
 ["Meal for 2","$49.90","2 mackerel, ½ scoop of chips, calamari rings or salt & pepper squid, and 2 x 375ml drinks"],
 ["Medium Pack","$64.90","3 mackerel, 1 scoop of chips, 6 calamari rings or salt & pepper squid, and a 2L drink"],
 ["Family Pack","$79.90","4 mackerel, 1 scoop of chips, 4 potato scallops or 6 calamari rings, and a 2L drink"],
 ["Fisherman's Basket","$49.90","6 fish bites, 2 sea scallops, 2 prawn cutlets, 6 calamari rings, 2 seafood sticks, ½ scoop of chips and 2 x 375ml drinks"]
];
globalThis.MENU=[
 {id:"seafood",name:"Seafood",items:[["Mackerel (Australia)","$14.90"],["Barra (Imported)","$15.90"],["Battered fish bites, 6","$14.90"],["Prawn cutlets (Imported)","$4.90"],["Sea scallops (Imported), 5","$24.90"],["Calamari rings (Imported), 6","$11.90"],["Salt & pepper squid (Imported), 6","$10.90"],["5-star prawn twister","$10.90"],["Crumbed crab claw","$3.90"],["Seafood stick","$3.90"],["Fish cake","$4.90"]]},
 {id:"chips",name:"Hot chips",items:[["Small chips","$6.90"],["Medium chips","$8.90"],["Large chips","$11.90"],["Small loaded chips","$9.00","Cheese and gravy"],["Large loaded chips","$12.00","Cheese and gravy"]]},
 {id:"hot",name:"Hot food",items:[["Small dim sim","$3.90"],["Small kabana","$4.90"],["Kabana","$7.90"],["Hot dog on stick","$5.90"],["Home-made potato scallop","$3.90","Each"],["Chiko roll","$5.90"],["Spring roll","$4.90"],["Corn jack","$4.90"],["Crumbed sausage","$5.90"],["Garlic chicken balls, 6","$12.90"],["Chicken nuggets, 6","$9.90"]]},
 {id:"burgers",name:"Burgers & sandwiches",note:"Make it a meal with chips and a can for $4.90 extra.",items:[["Steak","$19.90"],["Steak the lot","$23.90"],["Crumb steak burger","$20.90"],["Hamburger (real mince)","$16.90"],["Hamburger the lot","$22.90"],["Bacon & egg","$13.90"],["Chicken patty and salad","$13.90"],["Fish","$19.90"],["Fish the lot burger","$23.90"],["Delight burger","$25.90"]]},
 {id:"addons",name:"Add-ons",items:[["Bacon","$1.90"],["Egg","$1.90"],["Pineapple","$1.00"],["Cheese","$1.00"]]},
 {id:"salad",name:"Salad bowls",items:[["Small salad bowl","$9.90"],["Large salad bowl","$14.90"],["Salad with fish or calamari rings (6)","$23.90"]]},
 {id:"kids",name:"Kids menu",items:[["Fish bites or chicken nuggets","$12.00","With chips and a popper"],["Kids cheeseburger","$17.00","With chips and a popper"]]},
 {id:"extras",name:"Extras & sauces",note:"Sauces: BBQ, tomato, tartar, mayo, sweet chilli and hot chilli. No charge on a burger or sandwich.",items:[["Sauce","$1.00"],["Tub of sauce","$3.00"],["Gravy, small","$3.90"],["Gravy, medium","$5.90"],["Gravy, large","$6.90"]]},
 {id:"sweets",name:"Sweets",items:[["Pineapple fritters","$4.90"],["Mars Bar delight","$6.90"]]}
];
