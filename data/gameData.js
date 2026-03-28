const weapons = {
  Lv1: { name: "나뭇가지", durability: 100, sellPrice: 0, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216141256724550/1_.png" },
  Lv2: { name: "죽창", durability: 100, sellPrice: 1000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216149095878727/2_.png" },
  Lv3: { name: "주먹도끼", durability: 100, sellPrice: 2000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216154196283543/3_.png" },
  Lv4: { name: "찍개", durability: 100, sellPrice: 4000,image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216158382067852/4_.png" },
  Lv5: { name: "돌도끼", durability: 100, sellPrice: 6000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216161955745802/5_.png" },
  Lv6: { name: "돌곡괭이", durability: 100, sellPrice: 10000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216167378718830/6_.png" },
  Lv7: { name: "돌창", durability: 100, sellPrice: 15000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216170415657080/7_.png" },
  Lv8: { name: "돌단검", durability: 100, sellPrice: 22000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216175255884116/8_.png" },
  Lv9: { name: "세형동검", durability: 100, sellPrice: 33000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216180918059008/9_.png" },
  Lv10: { name: "비파형 동검", durability: 100, sellPrice: 433000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216185628262541/10_.png" },

  Lv11: { name: "청동도끼", durability: 100, sellPrice: 449000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216189692412094/11_.png" },
  Lv12: { name: "청동화살촉", durability: 100, sellPrice: 471000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216193773605007/12_.png" },
  Lv13: { name: "철검", durability: 100, sellPrice: 504000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216197108203610/13_.png" },
  Lv14: { name: "철창", durability: 100, sellPrice: 552000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216200203599902/14_.png" },
  Lv15: { name: "철단검", durability: 100, sellPrice: 621000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216206708838571/15_.png" },
  Lv16: { name: "철도끼", durability: 100, sellPrice: 721000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216211599392869/16_.png" },
  Lv17: { name: "철곡괭이", durability: 100, sellPrice: 866000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216216938614794/17_.png" },
  Lv18: { name: "호미", durability: 100, sellPrice: 1080000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216221867184279/18_.png" },
  Lv19: { name: "낫", durability: 100, sellPrice: 1380000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216226786967613/19_.png" },
  Lv20: { name: "갈퀴", durability: 100, sellPrice: 9380000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216230431686676/20_.png" },

  Lv21: { name: "빗자루", durability: 100, sellPrice: 9820000,image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216234143645806/21_.png" },
  Lv22: { name: "야구배트", durability: 100, sellPrice: 10460000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216247146119348/22_.png" },
  Lv23: { name: "빠루", durability: 100, sellPrice: 11380000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216251621576816/23_.png" },
  Lv24: { name: "삽", durability: 100, sellPrice: 12730000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216256822378718/24_.png" },
  Lv25: { name: "곡괭이", durability: 100, sellPrice: 14670000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216260521885957/25_.png" },
  Lv26: { name: "해머", durability: 100, sellPrice: 17490000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216266091925614/26_.png" },
  Lv27: { name: "마체테", durability: 100, sellPrice: 21580000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216271280017498/27_.png" },
  Lv28: { name: "사시미칼", durability: 100, sellPrice: 27500000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216274614620361/28_.png" },
  Lv29: { name: "장미칼", durability: 100, sellPrice: 36100000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216284819230960/29_.png" },
  Lv30: { name: "롱소드", durability: 100, sellPrice: 116100000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216292776083526/30_.png" },

  Lv31: { name: "히타이트 청동검", durability: 100,sellPrice: 118600000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216298178215936/31_.png" },
  Lv32: { name: "미케네 청동검", durability: 100, sellPrice: 146700000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216302431375390/32_.png" },
  Lv33: { name: "아르슬란테페 검", durability: 100, sellPrice: 172900000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216305895604234/33_.png" },
  Lv34: { name: "켈트 철검", durability: 100, sellPrice: 211000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216309502840894/34_.png" },
  Lv35: { name: "할슈타트 안테나 검", durability: 100, sellPrice: 266200000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216314271629422/35_.png" },
  Lv36: { name: "글라디우스", durability: 100, sellPrice: 346300000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216320252973156/36_.png" },
  Lv37: { name: "아키나케스", durability: 100, sellPrice: 462000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216325520883822/37_.png" },
  Lv38: { name: "바이킹 검", durability: 100, sellPrice: 631000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216331489378335/38_.png" },
  Lv39: { name: "현원검", durability: 100, sellPrice: 875000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216336224616448/39_.png" },
  Lv40: { name: "명검 쿠사나기의 검", durability: 100, sellPrice: 3275000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216345691295764/40.png" },

  Lv41: { name: "명검 다인슬라이프",durability: 100, sellPrice: 3628000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216350422470707/41.png"},
  Lv42: { name: "명검 무라마사", durability: 100, sellPrice: 4141000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216367153549465/42.png" },
  Lv43: { name: "명검 엑스칼리버", durability: 100, sellPrice: 4884000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216374145450044/43.png" },
  Lv44: { name: "명검 다마스쿠스", durability: 100, sellPrice: 5962000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216378301878382/44.png" },
  Lv45: { name: "명검 사인검", durability: 100, sellPrice: 7524000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216392839467128/45.png" },
  Lv46: { name: "명검 아틸라의 검", durability: 100, sellPrice: 9790000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216398074089553/46.png" },
  Lv47: { name: "명검 롤랑의 뒤랑달", durability: 100, sellPrice: 13075000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216403639795782/47.png" },
  Lv48: { name: "명검 줄피가르", durability: 100, sellPrice: 17838000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216414997844008/48.png" },
  Lv49: { name: "명검 지크프리트의 발뭉", durability: 100, sellPrice: 21500000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216419309715668/49.png" },
  Lv50: { name: "명검 이순신의 쌍룡검", durability: 100, sellPrice: 100000000000, image:"https://cdn.discordapp.com/attachments/1484215891737575514/1484216423902609539/50.png" }
};

const upgrade = {
  1: { success: 100, destroy: 0, cost: 1000 },
  2: { success: 99, destroy: 0, cost: 1450 },
  3: { success: 98, destroy: 0, cost: 2100 },
  4: { success: 97, destroy: 0, cost: 3050 },
  5: { success: 96, destroy: 0, cost: 4420 },
  6: { success: 95, destroy: 0, cost: 6410 },
  7: { success: 94, destroy: 0, cost: 9290 },
  8: { success: 92, destroy: 0, cost: 13470 },
  9: { success: 70, destroy: 0, cost: 500000 },
 
 10: { success: 89, destroy: 0, cost: 19500 },
 11: { success: 88, destroy: 0, cost: 28300 },
 12: { success: 87, destroy: 0, cost: 41000 },
 13: { success: 86, destroy: 0, cost: 59500 },
 14: { success: 85, destroy: 0, cost: 86300 },
 15: { success: 84, destroy: 0, cost: 125100 },
 16: { success: 83, destroy: 0, cost: 181400 },
 17: { success: 82, destroy: 0, cost: 263000 },
 18: { success: 81, destroy: 0, cost: 381400 },
 19: { success: 70, destroy: 0, cost: 10000000 },
 
 20: { success: 79, destroy: 0, cost: 550000 },
 21: { success: 78, destroy: 0, cost: 797500 },
 22: { success: 77, destroy: 0, cost: 1156400 },
 23: { success: 76, destroy: 0, cost: 1676800 },
 24: { success: 75, destroy: 0, cost: 2431400 },
 25: { success: 74, destroy: 0, cost: 3525500 },
 26: { success: 73, destroy: 0, cost: 5112000 },
 27: { success: 72, destroy: 0, cost: 7412400 },
 28: { success: 71, destroy: 0, cost: 10748000 },
 29: { success: 70, destroy: 0, cost: 100000000 },
 
 30: { success: 69, destroy: 1, cost: 15600000 },
 31: { success: 68, destroy: 2, cost: 22600000 },
 32: { success: 67, destroy: 3, cost: 32800000 },
 33: { success: 66, destroy: 4, cost: 47600000 },
 34: { success: 65, destroy: 5, cost: 69000000 },
 35: { success: 64, destroy: 6, cost: 100100000 },
 36: { success: 63, destroy: 7, cost: 145100000 },
 37: { success: 62, destroy: 8, cost: 210400000 },
 38: { success: 61, destroy: 9, cost: 305100000 },
 39: { success: 50, destroy: 20, cost: 3000000000 },
 
 40: { success: 59, destroy: 21, cost: 442000000 },
 41: { success: 58, destroy: 22, cost: 641000000 },
 42: { success: 57, destroy: 23, cost: 929000000 },
 43: { success: 56, destroy: 24, cost: 1347000000 },
 44: { success: 55, destroy: 25, cost: 1953000000 },
 45: { success: 54, destroy: 26, cost: 2832000000 },
 46: { success: 40, destroy: 30, cost: 4106000000 },
 47: { success: 30, destroy: 30, cost: 5954000000 },
 48: { success: 20, destroy: 30, cost: 8633000000 },
 49: { success: 10, destroy: 30, cost: 10000000000 },
 
 50: { success: 50, destroy: 50, cost: 20000000000 }

};


module.exports = {
 weapons,
 upgrade
};
const shop = {

  weapon10: {
    name: "+10 무기",
    level: 10,
    price: 1000000
  },

  weapon20: {
    name: "+20 무기",
    level: 20,
    price: 25000000
  },

  weapon30: {
    name: "+30 무기",
    level: 30,
    price: 300000000
  }

};

module.exports = {
  weapons,
  upgrade,
  shop
};