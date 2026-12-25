// Picture Recall scenes. One entry per picture.
//
// img:     the picture file in the images folder
// name:    [English, 中文] name of the scene
// objects: everything clearly visible in the picture
//   item:   [English, 中文]
//   plural: English plural, only if it is not just item + "s"
//   color:  [English, 中文] the main color, only for one-color objects
//   count:  how many there are (checked on a zoomed picture)
//   many:   true when there are several but they cannot be counted exactly (no "how many" question)
//   where:  [English, 中文] which part of the picture (3 x 3 grid)
// extra:   hand-written questions with 3 wrong choices
//
// The game writes color, count, place and "was it there?" questions from the objects on its own.
const SCENES = [
 {
  "img": "images/garage-workbench.jpg",
  "name": [
   "Garage workbench",
   "车库工作台"
  ],
  "objects": [
   {
    "item": [
     "Claw hammer",
     "羊角锤"
    ],
    "count": 1
   },
   {
    "item": [
     "Rubber mallet",
     "橡胶锤"
    ],
    "count": 1
   },
   {
    "item": [
     "Red screwdriver",
     "红色螺丝刀"
    ],
    "count": 1
   },
   {
    "item": [
     "Yellow screwdriver",
     "黄色螺丝刀"
    ],
    "count": 1
   },
   {
    "item": [
     "Green screwdriver",
     "绿色螺丝刀"
    ],
    "count": 1
   },
   {
    "item": [
     "Wrench",
     "扳手"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pliers",
     "钳子"
    ],
    "plural": "Pliers",
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Tape measure",
     "卷尺"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Hex nut",
     "六角螺母"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 5
   },
   {
    "item": [
     "Bolt",
     "螺栓"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 3
   },
   {
    "item": [
     "Washer",
     "垫圈"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 2
   },
   {
    "item": [
     "Electrical tape",
     "电工胶带"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Duct tape",
     "强力胶带"
    ],
    "color": [
     "Gray",
     "灰色"
    ],
    "count": 1
   },
   {
    "item": [
     "Safety glasses",
     "护目镜"
    ],
    "plural": "Safety glasses",
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Rag",
     "抹布"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Pencil",
     "铅笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Flashlight",
     "手电筒"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Bottom right",
     "右下"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "How many screwdrivers were there?",
     "有几把螺丝刀？"
    ],
    "a": [
     "3",
     "3"
    ],
    "wrong": [
     [
      "2",
      "2"
     ],
     [
      "4",
      "4"
     ],
     [
      "5",
      "5"
     ]
    ]
   },
   {
    "q": [
     "Which hammer had a black head?",
     "哪把锤子的头是黑色的？"
    ],
    "a": [
     "Rubber mallet",
     "橡胶锤"
    ],
    "wrong": [
     [
      "Wrench",
      "扳手"
     ],
     [
      "Pliers",
      "钳子"
     ],
     [
      "Ball-peen hammer",
      "圆头锤"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/cookie-decorating.jpg",
  "name": [
   "Cookie decorating",
   "装饰饼干"
  ],
  "objects": [
   {
    "item": [
     "Wire rack",
     "晾网架"
    ],
    "count": 1
   },
   {
    "item": [
     "Plain cookie",
     "原味饼干"
    ],
    "count": 4
   },
   {
    "item": [
     "Pink frosted cookie",
     "粉色糖霜饼干"
    ],
    "count": 2
   },
   {
    "item": [
     "Pink piping bag",
     "粉色裱花袋"
    ],
    "count": 1
   },
   {
    "item": [
     "Blue piping bag",
     "蓝色裱花袋"
    ],
    "count": 1
   },
   {
    "item": [
     "White piping bag",
     "白色裱花袋"
    ],
    "count": 1
   },
   {
    "item": [
     "Empty piping bag",
     "空裱花袋"
    ],
    "count": 1
   },
   {
    "item": [
     "Jar of rainbow sprinkles",
     "一罐彩虹糖粒"
    ],
    "count": 1
   },
   {
    "item": [
     "Jar of chocolate sprinkles",
     "一罐巧克力糖粒"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Jar lid ring",
     "罐盖圈"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Bowl",
     "碗"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Red candy",
     "红色糖果"
    ],
    "count": 7
   },
   {
    "item": [
     "Green candy",
     "绿色糖果"
    ],
    "count": 6
   },
   {
    "item": [
     "Offset spatula",
     "糖霜抹刀"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Dish towel",
     "洗碗巾"
    ],
    "count": 1
   },
   {
    "item": [
     "Glass of milk",
     "一杯牛奶"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Wooden spoon",
     "木勺"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What color was the frosting on the cookies?",
     "饼干上的糖霜是什么颜色？"
    ],
    "a": [
     "Pink",
     "粉色"
    ],
    "wrong": [
     [
      "Blue",
      "蓝色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Yellow",
      "黄色"
     ]
    ]
   },
   {
    "q": [
     "Which sprinkles jar had no lid on it?",
     "哪个彩色糖粒罐没有盖子？"
    ],
    "a": [
     "Rainbow sprinkles",
     "彩虹糖粒"
    ],
    "wrong": [
     [
      "Chocolate sprinkles",
      "巧克力糖粒"
     ],
     [
      "Both jars",
      "两个罐子都是"
     ],
     [
      "Neither jar",
      "两个罐子都不是"
     ]
    ]
   },
   {
    "q": [
     "How many piping bags were filled with frosting?",
     "有几个裱花袋装了糖霜？"
    ],
    "a": [
     "3",
     "3"
    ],
    "wrong": [
     [
      "1",
      "1"
     ],
     [
      "2",
      "2"
     ],
     [
      "4",
      "4"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/first-aid-kit.jpg",
  "name": [
   "First aid kit",
   "急救包"
  ],
  "objects": [
   {
    "item": [
     "First aid box",
     "急救箱"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Large bandage",
     "大号创可贴"
    ],
    "count": 3
   },
   {
    "item": [
     "Round bandage",
     "圆形创可贴"
    ],
    "count": 2
   },
   {
    "item": [
     "Gauze roll",
     "纱布卷"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Medical tape",
     "医用胶带"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Tweezers",
     "镊子"
    ],
    "plural": "Tweezers",
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Spray bottle",
     "喷雾瓶"
    ],
    "count": 1
   },
   {
    "item": [
     "Alcohol pad",
     "酒精棉片"
    ],
    "count": 3
   },
   {
    "item": [
     "Thermometer",
     "温度计"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pair of blue gloves",
     "一副蓝色手套"
    ],
    "plural": "Pairs of blue gloves",
    "count": 1
   },
   {
    "item": [
     "Pair of white gloves",
     "一副白色手套"
    ],
    "plural": "Pairs of white gloves",
    "count": 1
   },
   {
    "item": [
     "Scissors",
     "剪刀"
    ],
    "plural": "Scissors",
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Ointment tube",
     "药膏管"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Gauze pad",
     "纱布垫"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 2
   }
  ],
  "extra": [
   {
    "q": [
     "What shape was on the box lid?",
     "盒盖上是什么形状？"
    ],
    "a": [
     "A white cross",
     "一个白色十字"
    ],
    "wrong": [
     [
      "A red heart",
      "一颗红色爱心"
     ],
     [
      "A star",
      "一颗星星"
     ],
     [
      "A moon",
      "一轮月亮"
     ]
    ]
   },
   {
    "q": [
     "What color were the gloves on the left?",
     "左边的手套是什么颜色？"
    ],
    "a": [
     "Blue",
     "蓝色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Yellow",
      "黄色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/pet-care.jpg",
  "name": [
   "Pet care counter",
   "宠物护理台"
  ],
  "objects": [
   {
    "item": [
     "Dog bowl",
     "狗碗"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Metal bowl",
     "不锈钢碗"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Chew bone",
     "磨牙骨"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Tennis ball",
     "网球"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Green ball",
     "绿色的球"
    ],
    "count": 1
   },
   {
    "item": [
     "Bag of treats",
     "一袋零食"
    ],
    "count": 1
   },
   {
    "item": [
     "Dog biscuit",
     "狗饼干"
    ],
    "count": 5
   },
   {
    "item": [
     "Napkin",
     "餐巾纸"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Brush",
     "刷子"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Comb",
     "梳子"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Leash",
     "牵引绳"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Collar",
     "项圈"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Heart tag",
     "心形标签"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Waste bag roll",
     "便便袋卷"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Shampoo bottle",
     "洗发水瓶"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the blue bowl?",
     "蓝色的碗里有什么？"
    ],
    "a": [
     "Dry dog food",
     "干狗粮"
    ],
    "wrong": [
     [
      "Water",
      "水"
     ],
     [
      "Milk",
      "牛奶"
     ],
     [
      "Nothing",
      "什么都没有"
     ]
    ]
   },
   {
    "q": [
     "What shape was the collar tag?",
     "项圈牌是什么形状？"
    ],
    "a": [
     "Heart",
     "爱心"
    ],
    "wrong": [
     [
      "Star",
      "星星"
     ],
     [
      "Circle",
      "圆形"
     ],
     [
      "Square",
      "正方形"
     ]
    ]
   },
   {
    "q": [
     "What animal was on the treat bag?",
     "零食袋上是什么动物？"
    ],
    "a": [
     "Dog",
     "狗"
    ],
    "wrong": [
     [
      "Cat",
      "猫"
     ],
     [
      "Bird",
      "小鸟"
     ],
     [
      "Fish",
      "鱼"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/junk-drawer.jpg",
  "name": [
   "Junk drawer",
   "杂物抽屉"
  ],
  "objects": [
   {
    "item": [
     "AA battery",
     "5号电池"
    ],
    "count": 2
   },
   {
    "item": [
     "AAA battery",
     "7号电池"
    ],
    "count": 1,
    "where": [
     "Top left",
     "左上"
    ]
   },
   {
    "item": [
     "Masking tape",
     "美纹纸胶带"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Clear tape",
     "透明胶带"
    ],
    "count": 1
   },
   {
    "item": [
     "Swiss army knife",
     "瑞士军刀"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Tan rubber band",
     "棕黄色橡皮筋"
    ],
    "count": 3
   },
   {
    "item": [
     "Blue rubber band",
     "蓝色橡皮筋"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Black marker",
     "黑色马克笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Red marker",
     "红色马克笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Padlock",
     "挂锁"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Key",
     "钥匙"
    ],
    "count": 2
   },
   {
    "item": [
     "Glue tube",
     "胶水管"
    ],
    "count": 1
   },
   {
    "item": [
     "Penny",
     "一分硬币"
    ],
    "count": 3
   },
   {
    "item": [
     "Nickel",
     "五分硬币"
    ],
    "count": 2
   },
   {
    "item": [
     "Lighter",
     "打火机"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1,
    "where": [
     "Bottom left",
     "左下"
    ]
   },
   {
    "item": [
     "Bottle opener",
     "开瓶器"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Screwdriver",
     "螺丝刀"
    ],
    "count": 1
   },
   {
    "item": [
     "Clothespin",
     "衣夹"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1,
    "where": [
     "Bottom right",
     "右下"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "Was the padlock open or locked?",
     "挂锁是开着的还是锁上的？"
    ],
    "a": [
     "Open",
     "打开的"
    ],
    "wrong": [
     [
      "Locked",
      "锁着"
     ],
     [
      "Broken",
      "坏了"
     ],
     [
      "Wrapped in tape",
      "用胶带缠住了"
     ]
    ]
   },
   {
    "q": [
     "What name was on the markers?",
     "马克笔上写的是什么名字？"
    ],
    "a": [
     "Sharpie",
     "Sharpie"
    ],
    "wrong": [
     [
      "Crayola",
      "Crayola"
     ],
     [
      "Bic",
      "Bic"
     ],
     [
      "Expo",
      "Expo"
     ]
    ]
   },
   {
    "q": [
     "How many coins were on the board?",
     "板子上有几枚硬币？"
    ],
    "a": [
     "5",
     "5"
    ],
    "wrong": [
     [
      "3",
      "3"
     ],
     [
      "4",
      "4"
     ],
     [
      "6",
      "6"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/coffee-bar.jpg",
  "name": [
   "Coffee bar",
   "咖啡角"
  ],
  "objects": [
   {
    "item": [
     "Tamper",
     "压粉器"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Knock box",
     "敲渣盒"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Jar of coffee beans",
     "一罐咖啡豆"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Bag of ground coffee",
     "一袋咖啡粉"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pour-over dripper",
     "手冲滤杯"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Coffee filter",
     "咖啡滤纸"
    ],
    "many": true
   },
   {
    "item": [
     "Milk pitcher",
     "奶罐"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Vanilla syrup",
     "香草糖浆"
    ],
    "count": 1
   },
   {
    "item": [
     "Caramel syrup",
     "焦糖糖浆"
    ],
    "count": 1
   },
   {
    "item": [
     "Espresso cup",
     "浓缩咖啡杯"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Mug",
     "马克杯"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Spoon",
     "勺子"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Kitchen towel",
     "厨房毛巾"
    ],
    "count": 1
   },
   {
    "item": [
     "Kitchen scale",
     "厨房秤"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Sugar packet",
     "糖包"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 3
   },
   {
    "item": [
     "Cinnamon stick",
     "肉桂棒"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 2
   }
  ],
  "extra": [
   {
    "q": [
     "What number did the scale show?",
     "秤上显示的是什么数字？"
    ],
    "a": [
     "18.5",
     "18.5"
    ],
    "wrong": [
     [
      "15.5",
      "15.5"
     ],
     [
      "8.5",
      "8.5"
     ],
     [
      "21.0",
      "21.0"
     ]
    ]
   },
   {
    "q": [
     "What was in the blue mug?",
     "蓝色的马克杯里有什么？"
    ],
    "a": [
     "Black coffee",
     "黑咖啡"
    ],
    "wrong": [
     [
      "Milk",
      "牛奶"
     ],
     [
      "Water",
      "水"
     ],
     [
      "Orange juice",
      "橙汁"
     ]
    ]
   },
   {
    "q": [
     "What did the bottle with the black cap say?",
     "黑色盖子的瓶子上写了什么？"
    ],
    "a": [
     "Caramel Syrup",
     "焦糖糖浆"
    ],
    "wrong": [
     [
      "Maple Syrup",
      "枫糖浆"
     ],
     [
      "Honey",
      "蜂蜜"
     ],
     [
      "Chocolate Syrup",
      "巧克力酱"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/car-clean-out.jpg",
  "name": [
   "Car clean-out",
   "清理汽车"
  ],
  "objects": [
   {
    "item": [
     "Road map",
     "公路地图"
    ],
    "count": 1
   },
   {
    "item": [
     "Pen-style tire gauge",
     "笔式胎压计"
    ],
    "count": 1
   },
   {
    "item": [
     "Sunglasses",
     "太阳镜"
    ],
    "plural": "Sunglasses",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Yellow-lens glasses",
     "黄色镜片眼镜"
    ],
    "plural": "Glasses",
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Charging cable",
     "充电线"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Car adapter",
     "车载充电器"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Roll of blue towels",
     "蓝色擦拭布卷"
    ],
    "plural": "Rolls of shop towels",
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Tissues",
     "纸巾"
    ],
    "plural": "Tissues",
    "count": 1
   },
   {
    "item": [
     "Flashlight",
     "手电筒"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Ice scraper",
     "刮冰器"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Black pen",
     "黑笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Blue pen",
     "蓝笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Notebook",
     "笔记本"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Quarter",
     "二十五分硬币"
    ],
    "count": 3
   },
   {
    "item": [
     "Dime",
     "十美分硬币"
    ],
    "count": 2
   },
   {
    "item": [
     "Penny",
     "一分硬币"
    ],
    "plural": "Pennies",
    "count": 4
   },
   {
    "item": [
     "Pack of gum",
     "一包口香糖"
    ],
    "plural": "Packs of gum",
    "count": 1
   },
   {
    "item": [
     "Key",
     "钥匙"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What color were the night-driving glasses' lenses?",
     "夜间驾驶眼镜的镜片是什么颜色？"
    ],
    "a": [
     "Yellow",
     "黄色"
    ],
    "wrong": [
     [
      "Green",
      "绿色"
     ],
     [
      "Red",
      "红色"
     ],
     [
      "Blue",
      "蓝色"
     ]
    ]
   },
   {
    "q": [
     "What color was the key tag?",
     "钥匙牌是什么颜色？"
    ],
    "a": [
     "Green",
     "绿色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Blue",
      "蓝色"
     ],
     [
      "Orange",
      "橙色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/makeup-tray.jpg",
  "name": [
   "Makeup tray",
   "化妆品托盘"
  ],
  "objects": [
   {
    "item": [
     "Compact mirror",
     "化妆镜"
    ],
    "count": 1
   },
   {
    "item": [
     "Red lipstick",
     "红色口红"
    ],
    "count": 1
   },
   {
    "item": [
     "Pink lipstick",
     "粉色口红"
    ],
    "count": 1
   },
   {
    "item": [
     "Mascara",
     "睫毛膏"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Eyeshadow palette",
     "眼影盘"
    ],
    "count": 1
   },
   {
    "item": [
     "Makeup brush",
     "化妆刷"
    ],
    "count": 3
   },
   {
    "item": [
     "Beauty sponge",
     "美妆蛋"
    ],
    "color": [
     "Pink",
     "粉色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Serum bottle",
     "精华液瓶"
    ],
    "count": 1
   },
   {
    "item": [
     "Cream tube",
     "护肤霜管"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Eyelash curler",
     "睫毛夹"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Tweezers",
     "镊子"
    ],
    "plural": "Tweezers",
    "count": 1
   },
   {
    "item": [
     "Lip balm",
     "润唇膏"
    ],
    "count": 1
   },
   {
    "item": [
     "Cotton pad",
     "化妆棉"
    ],
    "color": [
     "White",
     "白色"
    ],
    "many": true
   },
   {
    "item": [
     "Hair elastic",
     "发圈"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Bottom right",
     "右下"
    ]
   },
   {
    "item": [
     "Hair clip",
     "发夹"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What color was the lipstick with its cap off?",
     "拔掉盖子的口红是什么颜色？"
    ],
    "a": [
     "Red",
     "红色"
    ],
    "wrong": [
     [
      "Pink",
      "粉色"
     ],
     [
      "Purple",
      "紫色"
     ],
     [
      "Orange",
      "橙色"
     ]
    ]
   },
   {
    "q": [
     "What shape was the beauty sponge?",
     "美妆蛋是什么形状？"
    ],
    "a": [
     "Egg shape",
     "蛋形"
    ],
    "wrong": [
     [
      "Square",
      "正方形"
     ],
     [
      "Star",
      "星星"
     ],
     [
      "Triangle",
      "三角形"
     ]
    ]
   },
   {
    "q": [
     "How many colors did the eyeshadow palette have?",
     "眼影盘有几种颜色？"
    ],
    "a": [
     "6",
     "6"
    ],
    "wrong": [
     [
      "4",
      "4"
     ],
     [
      "8",
      "8"
     ],
     [
      "10",
      "10"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/fishing-dock.jpg",
  "name": [
   "Fishing dock",
   "钓鱼码头"
  ],
  "objects": [
   {
    "item": [
     "Tackle box",
     "钓具箱"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Fishing lure",
     "鱼饵"
    ],
    "count": 3
   },
   {
    "item": [
     "Red-and-white bobber",
     "红白相间的浮漂"
    ],
    "count": 2
   },
   {
    "item": [
     "Yellow bobber",
     "黄色浮漂"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Fishing line",
     "鱼线"
    ],
    "plural": "Spools of fishing line",
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Pliers",
     "钳子"
    ],
    "plural": "Pliers",
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pocket knife",
     "小折刀"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sinker",
     "钓鱼坠子"
    ],
    "color": [
     "Gray",
     "灰色"
    ],
    "count": 4
   },
   {
    "item": [
     "Fishhook",
     "鱼钩"
    ],
    "count": 3
   },
   {
    "item": [
     "Fish weighing scale",
     "钓鱼挂秤"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Rag",
     "抹布"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sunglasses",
     "太阳镜"
    ],
    "plural": "Sunglasses",
    "count": 1
   },
   {
    "item": [
     "Cap",
     "帽子"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Bug spray",
     "驱虫喷雾"
    ],
    "count": 1
   },
   {
    "item": [
     "Water bottle",
     "水瓶"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What color lenses did the sunglasses have?",
     "太阳镜的镜片是什么颜色？"
    ],
    "a": [
     "Blue",
     "蓝色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Yellow",
      "黄色"
     ]
    ]
   },
   {
    "q": [
     "What color was the bobber that was not red and white?",
     "不是红白色的那个浮漂是什么颜色？"
    ],
    "a": [
     "Yellow",
     "黄色"
    ],
    "wrong": [
     [
      "Green",
      "绿色"
     ],
     [
      "Blue",
      "蓝色"
     ],
     [
      "Black",
      "黑色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/travel-packing.jpg",
  "name": [
   "Packing for a trip",
   "收拾行李准备旅行"
  ],
  "objects": [
   {
    "item": [
     "Suitcase",
     "行李箱"
    ],
    "color": [
     "Navy blue",
     "深蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Passport holder",
     "护照夹"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pair of sandals",
     "一双凉鞋"
    ],
    "plural": "Pairs of sandals",
    "count": 1
   },
   {
    "item": [
     "Pair of sneakers",
     "一双运动鞋"
    ],
    "plural": "Pairs of sneakers",
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "T-shirt",
     "T恤"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Striped shirt",
     "条纹衬衫"
    ],
    "count": 1
   },
   {
    "item": [
     "Jeans",
     "牛仔裤"
    ],
    "plural": "Jeans",
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Toiletry bag",
     "洗漱包"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Toothbrush",
     "牙刷"
    ],
    "count": 2
   },
   {
    "item": [
     "Sunglasses",
     "太阳镜"
    ],
    "plural": "Sunglasses",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Charging cable",
     "充电线"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Charger block",
     "充电头"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Book",
     "书"
    ],
    "count": 1
   },
   {
    "item": [
     "Cap",
     "帽子"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Camera",
     "相机"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What was inside the open suitcase?",
     "打开的行李箱里有什么？"
    ],
    "a": [
     "Nothing",
     "什么都没有"
    ],
    "wrong": [
     [
      "Clothes",
      "衣服"
     ],
     [
      "Shoes",
      "鞋子"
     ],
     [
      "A towel",
      "一条毛巾"
     ]
    ]
   },
   {
    "q": [
     "What pattern was the folded shirt?",
     "叠好的衬衫是什么图案？"
    ],
    "a": [
     "Stripes",
     "条纹"
    ],
    "wrong": [
     [
      "Dots",
      "圆点"
     ],
     [
      "Checks",
      "格子"
     ],
     [
      "Flowers",
      "花"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/camping-gear.jpg",
  "name": [
   "Camping gear",
   "露营装备"
  ],
  "objects": [
   {
    "item": [
     "Canteen",
     "军用水壶"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Water bottle",
     "塑料水瓶"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Lantern",
     "提灯"
    ],
    "count": 1
   },
   {
    "item": [
     "Compass",
     "指南针"
    ],
    "count": 1
   },
   {
    "item": [
     "Map",
     "地图"
    ],
    "count": 1
   },
   {
    "item": [
     "Pocket knife",
     "小折刀"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Granola bar",
     "谷物棒"
    ],
    "count": 2
   },
   {
    "item": [
     "Apple",
     "苹果"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Whistle",
     "哨子"
    ],
    "color": [
     "Orange",
     "橙色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Binoculars",
     "望远镜"
    ],
    "plural": "Binoculars",
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Headlamp",
     "头灯"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Metal tent stake",
     "金属帐篷钉"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 4
   },
   {
    "item": [
     "Plastic tent stake",
     "塑料帐篷钉"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 2
   },
   {
    "item": [
     "Paracord",
     "伞绳"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "First-aid pouch",
     "急救小包"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "How many blades were open on the pocket knife?",
     "小折刀打开了几片刀刃？"
    ],
    "a": [
     "1",
     "1"
    ],
    "wrong": [
     [
      "0",
      "0"
     ],
     [
      "2",
      "2"
     ],
     [
      "3",
      "3"
     ]
    ]
   },
   {
    "q": [
     "What symbol was on the first-aid pouch?",
     "急救包上是什么标志？"
    ],
    "a": [
     "White cross",
     "白色十字"
    ],
    "wrong": [
     [
      "Red heart",
      "红色爱心"
     ],
     [
      "Blue star",
      "蓝色星星"
     ],
     [
      "Green circle",
      "绿色圆圈"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/beach-towel.jpg",
  "name": [
   "Beach towel",
   "沙滩巾"
  ],
  "objects": [
   {
    "item": [
     "Straw hat",
     "草帽"
    ],
    "count": 1
   },
   {
    "item": [
     "Yellow sunscreen",
     "黄色防晒霜"
    ],
    "count": 1
   },
   {
    "item": [
     "White sunscreen",
     "白色防晒霜"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Flip-flops",
     "人字拖"
    ],
    "plural": "Flip-flops",
    "color": [
     "Pink",
     "粉色"
    ],
    "count": 1
   },
   {
    "item": [
     "Water bottle",
     "水瓶"
    ],
    "count": 1
   },
   {
    "item": [
     "Beach ball",
     "沙滩球"
    ],
    "count": 1
   },
   {
    "item": [
     "Seashell",
     "贝壳"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 4
   },
   {
    "item": [
     "Starfish",
     "海星"
    ],
    "plural": "Starfish",
    "color": [
     "Tan",
     "棕黄色"
    ],
    "count": 2
   },
   {
    "item": [
     "Black sunglasses",
     "黑色太阳镜"
    ],
    "plural": "Black sunglasses",
    "count": 1
   },
   {
    "item": [
     "Red sunglasses",
     "红色太阳镜"
    ],
    "plural": "Red sunglasses",
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Book",
     "书"
    ],
    "count": 1
   },
   {
    "item": [
     "Apple",
     "苹果"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pouch",
     "小袋子"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Green gel bottle",
     "绿色凝胶瓶"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Key",
     "钥匙"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What colors were the beach ball?",
     "沙滩球是什么颜色的？"
    ],
    "a": [
     "Orange and white",
     "橙白相间"
    ],
    "wrong": [
     [
      "Red and blue",
      "红蓝相间"
     ],
     [
      "Green and yellow",
      "绿黄相间"
     ],
     [
      "Pink and white",
      "粉白相间"
     ]
    ]
   },
   {
    "q": [
     "What color was the ribbon on the straw hat?",
     "草帽上的丝带是什么颜色？"
    ],
    "a": [
     "Black",
     "黑色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Blue",
      "蓝色"
     ],
     [
      "White",
      "白色"
     ]
    ]
   },
   {
    "q": [
     "What colors were the towel's stripes?",
     "毛巾上的条纹是什么颜色的？"
    ],
    "a": [
     "Blue and white",
     "蓝白色"
    ],
    "wrong": [
     [
      "Red and white",
      "红白相间"
     ],
     [
      "Green and white",
      "绿白相间"
     ],
     [
      "Black and white",
      "黑白色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/bike-repair.jpg",
  "name": [
   "Bike repair mat",
   "自行车维修垫"
  ],
  "objects": [
   {
    "item": [
     "Helmet",
     "头盔"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pump",
     "打气筒"
    ],
    "count": 1
   },
   {
    "item": [
     "Rolled inner tube",
     "卷起的内胎"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Loose inner tube",
     "展开的内胎"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Blue tire lever",
     "蓝色撬胎棒"
    ],
    "count": 2
   },
   {
    "item": [
     "Yellow tire lever",
     "黄色撬胎棒"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Multi-tool",
     "多功能工具"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Lube bottle",
     "润滑油瓶"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "White rag",
     "白抹布"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Blue rag",
     "蓝抹布"
    ],
    "count": 1
   },
   {
    "item": [
     "Pair of gloves",
     "一副手套"
    ],
    "plural": "Pairs of gloves",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Silver bell",
     "银色车铃"
    ],
    "count": 1
   },
   {
    "item": [
     "Brass bell",
     "铜车铃"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Vest",
     "反光背心"
    ],
    "color": [
     "Neon yellow",
     "荧光黄"
    ],
    "count": 1
   },
   {
    "item": [
     "Water bottle",
     "水壶"
    ],
    "count": 1
   },
   {
    "item": [
     "Allen wrench",
     "内六角扳手"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 3
   }
  ],
  "extra": [
   {
    "q": [
     "What was on the white rag?",
     "白抹布上有什么？"
    ],
    "a": [
     "Black grease smudge",
     "黑色油污"
    ],
    "wrong": [
     [
      "Red paint",
      "红色油漆"
     ],
     [
      "Blue ink",
      "蓝色墨水"
     ],
     [
      "Yellow stripe",
      "黄色条纹"
     ]
    ]
   },
   {
    "q": [
     "What color was the stripe on the vest?",
     "背心上的条纹是什么颜色？"
    ],
    "a": [
     "Gray",
     "灰色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Blue",
      "蓝色"
     ],
     [
      "Orange",
      "橙色"
     ]
    ]
   },
   {
    "q": [
     "Was the water bottle full or empty?",
     "水壶是满的还是空的？"
    ],
    "a": [
     "Empty",
     "空的"
    ],
    "wrong": [
     [
      "Full",
      "满的"
     ],
     [
      "Half full",
      "半满"
     ],
     [
      "Almost full",
      "快满了"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/gift-wrapping.jpg",
  "name": [
   "Gift wrapping",
   "包装礼物"
  ],
  "objects": [
   {
    "item": [
     "Red paper roll",
     "红色包装纸卷"
    ],
    "count": 1
   },
   {
    "item": [
     "Green striped paper roll",
     "绿色条纹包装纸卷"
    ],
    "count": 1
   },
   {
    "item": [
     "Polka-dot paper roll",
     "圆点包装纸卷"
    ],
    "count": 1
   },
   {
    "item": [
     "Gift box",
     "礼物盒"
    ],
    "count": 2
   },
   {
    "item": [
     "Gold bow",
     "金色蝴蝶结"
    ],
    "count": 3
   },
   {
    "item": [
     "Silver bow",
     "银色蝴蝶结"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Orange scissors",
     "橙色剪刀"
    ],
    "plural": "Orange scissors",
    "count": 1
   },
   {
    "item": [
     "Blue scissors",
     "蓝色剪刀"
    ],
    "plural": "Blue scissors",
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Tape dispenser",
     "胶带座"
    ],
    "count": 1
   },
   {
    "item": [
     "Gift tag",
     "礼品标签"
    ],
    "count": 3
   },
   {
    "item": [
     "Spool of white ribbon",
     "一卷白色丝带"
    ],
    "plural": "White ribbons",
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Spool of gold ribbon",
     "一卷金色丝带"
    ],
    "plural": "Gold ribbons",
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Marker",
     "马克笔"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Red pen",
     "红笔"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Greeting card",
     "贺卡"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "Was the greeting card open or closed?",
     "贺卡是打开的还是合上的？"
    ],
    "a": [
     "Open",
     "打开的"
    ],
    "wrong": [
     [
      "Closed",
      "合上的"
     ],
     [
      "Torn in half",
      "撕成两半"
     ],
     [
      "Inside an envelope",
      "在信封里"
     ]
    ]
   },
   {
    "q": [
     "What shape was one of the gift tags?",
     "有一个礼品标签是什么形状？"
    ],
    "a": [
     "Star",
     "星形"
    ],
    "wrong": [
     [
      "Heart",
      "心形"
     ],
     [
      "Circle",
      "圆形"
     ],
     [
      "Triangle",
      "三角形"
     ]
    ]
   },
   {
    "q": [
     "What color ribbon was on the gift box on the right?",
     "右边礼物盒上的丝带是什么颜色？"
    ],
    "a": [
     "Red",
     "红色"
    ],
    "wrong": [
     [
      "Blue",
      "蓝色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Purple",
      "紫色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/playroom-rug.jpg",
  "name": [
   "Playroom rug",
   "游戏室地毯"
  ],
  "objects": [
   {
    "item": [
     "Toy dump truck",
     "玩具自卸卡车"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Toy school bus",
     "玩具校车"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Toy race car",
     "玩具赛车"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Red block",
     "红色积木"
    ],
    "count": 2
   },
   {
    "item": [
     "Blue block",
     "蓝色积木"
    ],
    "count": 1
   },
   {
    "item": [
     "Yellow block",
     "黄色积木"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Green block",
     "绿色积木"
    ],
    "count": 1
   },
   {
    "item": [
     "Ball",
     "球"
    ],
    "count": 1
   },
   {
    "item": [
     "Teddy bear",
     "泰迪熊"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Picture book",
     "图画书"
    ],
    "count": 1
   },
   {
    "item": [
     "Purple crayon",
     "紫色蜡笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Orange crayon",
     "橙色蜡笔"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Lime crayon",
     "黄绿色蜡笔"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Blue crayon",
     "蓝色蜡笔"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Green dinosaur",
     "绿色恐龙"
    ],
    "count": 1
   },
   {
    "item": [
     "Orange dinosaur",
     "橙色恐龙"
    ],
    "count": 1
   },
   {
    "item": [
     "Puzzle piece",
     "拼图块"
    ],
    "count": 2
   }
  ],
  "extra": [
   {
    "q": [
     "Was the picture book open or closed?",
     "图画书是打开的还是合上的？"
    ],
    "a": [
     "Open",
     "打开的"
    ],
    "wrong": [
     [
      "Closed",
      "合上的"
     ],
     [
      "Face down",
      "扣着放"
     ],
     [
      "Standing up",
      "立着"
     ]
    ]
   },
   {
    "q": [
     "What did the teddy bear wear?",
     "泰迪熊戴着什么？"
    ],
    "a": [
     "Red bow",
     "红色蝴蝶结"
    ],
    "wrong": [
     [
      "Blue hat",
      "蓝色帽子"
     ],
     [
      "Yellow scarf",
      "黄色围巾"
     ],
     [
      "Green glasses",
      "绿色眼镜"
     ]
    ]
   },
   {
    "q": [
     "What color was the block at the top of the group?",
     "那堆积木最上面的是什么颜色？"
    ],
    "a": [
     "Red",
     "红色"
    ],
    "wrong": [
     [
      "Blue",
      "蓝色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Yellow",
      "黄色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/knitting-table.jpg",
  "name": [
   "Knitting table",
   "编织桌"
  ],
  "objects": [
   {
    "item": [
     "Yellow yarn",
     "黄色毛线球"
    ],
    "plural": "Yellow yarn",
    "count": 1
   },
   {
    "item": [
     "Teal yarn",
     "青蓝色毛线球"
    ],
    "plural": "Blue yarn",
    "count": 1
   },
   {
    "item": [
     "White yarn",
     "白色毛线球"
    ],
    "plural": "White yarn",
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Red yarn",
     "红色毛线球"
    ],
    "plural": "Red yarn",
    "count": 1
   },
   {
    "item": [
     "Wooden knitting needle",
     "木制棒针"
    ],
    "many": true
   },
   {
    "item": [
     "Metal knitting needle",
     "金属棒针"
    ],
    "count": 2
   },
   {
    "item": [
     "Crochet hook",
     "钩针"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Scissors",
     "剪刀"
    ],
    "plural": "Scissors",
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Stitch marker",
     "记号扣"
    ],
    "count": 6
   },
   {
    "item": [
     "Basket lid",
     "篮子盖"
    ],
    "count": 1
   },
   {
    "item": [
     "Knitted scarf",
     "编织围巾"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pattern sheet",
     "图样纸"
    ],
    "many": true,
    "plural": "Pattern sheets"
   },
   {
    "item": [
     "Mug",
     "马克杯"
    ],
    "count": 1
   },
   {
    "item": [
     "Glasses",
     "眼镜"
    ],
    "plural": "Glasses",
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the mug?",
     "杯子里有什么？"
    ],
    "a": [
     "Tea",
     "茶"
    ],
    "wrong": [
     [
      "Coffee",
      "咖啡"
     ],
     [
      "Milk",
      "牛奶"
     ],
     [
      "Juice",
      "果汁"
     ]
    ]
   },
   {
    "q": [
     "What was on top of the pattern sheet?",
     "图样纸上放着什么？"
    ],
    "a": [
     "Glasses",
     "眼镜"
    ],
    "wrong": [
     [
      "A ball of yarn",
      "一团毛线"
     ],
     [
      "A mug",
      "杯子"
     ],
     [
      "A pencil",
      "铅笔"
     ]
    ]
   },
   {
    "q": [
     "What color was the scarf being knitted?",
     "正在织的围巾是什么颜色？"
    ],
    "a": [
     "Green",
     "绿色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Blue",
      "蓝色"
     ],
     [
      "Yellow",
      "黄色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/music-table.jpg",
  "name": [
   "Music table",
   "音乐桌"
  ],
  "objects": [
   {
    "item": [
     "Flute (in pieces)",
     "长笛（拆开的）"
    ],
    "count": 1
   },
   {
    "item": [
     "Flute case",
     "长笛盒"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sheet of music",
     "乐谱"
    ],
    "plural": "Sheets of music",
    "count": 2
   },
   {
    "item": [
     "Pencil",
     "铅笔"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Pen",
     "圆珠笔"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Metronome",
     "节拍器"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Tuning fork",
     "音叉"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Guitar pick",
     "吉他拨片"
    ],
    "count": 5
   },
   {
    "item": [
     "Black capo",
     "黑色变调夹"
    ],
    "count": 1
   },
   {
    "item": [
     "Silver capo",
     "银色变调夹"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Notebook",
     "笔记本"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Glass of water",
     "一杯水"
    ],
    "plural": "Glasses of water",
    "count": 1
   },
   {
    "item": [
     "Glasses",
     "眼镜"
    ],
    "plural": "Glasses",
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Instrument cable",
     "乐器线"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "Was the flute case open or closed?",
     "长笛盒是打开的还是合上的？"
    ],
    "a": [
     "Open",
     "打开的"
    ],
    "wrong": [
     [
      "Closed",
      "合上的"
     ],
     [
      "Locked",
      "锁住的"
     ],
     [
      "Upside down",
      "倒扣着"
     ]
    ]
   },
   {
    "q": [
     "What color was inside the flute case?",
     "长笛盒里面是什么颜色？"
    ],
    "a": [
     "Red",
     "红色"
    ],
    "wrong": [
     [
      "Blue",
      "蓝色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Yellow",
      "黄色"
     ]
    ]
   },
   {
    "q": [
     "Was the notebook open or closed?",
     "笔记本是打开的还是合上的？"
    ],
    "a": [
     "Closed",
     "合上的"
    ],
    "wrong": [
     [
      "Open",
      "打开的"
     ],
     [
      "Half open",
      "半开的"
     ],
     [
      "Standing up",
      "立着"
     ]
    ]
   },
   {
    "q": [
     "What was in the glass?",
     "杯子里装着什么？"
    ],
    "a": [
     "Water",
     "水"
    ],
    "wrong": [
     [
      "Juice",
      "果汁"
     ],
     [
      "Milk",
      "牛奶"
     ],
     [
      "Tea",
      "茶"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/camera-gear.jpg",
  "name": [
   "Camera gear",
   "相机装备"
  ],
  "objects": [
   {
    "item": [
     "Camera",
     "相机"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Telephoto lens",
     "长焦镜头"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Small lens",
     "小镜头"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Lens cap",
     "镜头盖"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 2
   },
   {
    "item": [
     "Gold SD card",
     "金色存储卡"
    ],
    "count": 2
   },
   {
    "item": [
     "Blue SD card",
     "蓝色存储卡"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Battery",
     "电池"
    ],
    "plural": "Batteries",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 2
   },
   {
    "item": [
     "Red cloth",
     "红色擦拭布"
    ],
    "count": 1
   },
   {
    "item": [
     "Gray cloth",
     "灰色擦拭布"
    ],
    "count": 1
   },
   {
    "item": [
     "Tripod",
     "三脚架"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Flash drive",
     "U盘"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Glasses",
     "眼镜"
    ],
    "plural": "Glasses",
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Notebook",
     "笔记本"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pen",
     "笔"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "Did the camera have a lens attached?",
     "相机上装着镜头吗？"
    ],
    "a": [
     "No",
     "没有"
    ],
    "wrong": [
     [
      "Yes, a big zoom lens",
      "有，一个大变焦镜头"
     ],
     [
      "Yes, a small lens",
      "有，一个小镜头"
     ],
     [
      "Yes, a wide lens",
      "有，一个广角镜头"
     ]
    ]
   },
   {
    "q": [
     "Was the notebook open or closed?",
     "笔记本是打开的还是合上的？"
    ],
    "a": [
     "Closed",
     "合上的"
    ],
    "wrong": [
     [
      "Open",
      "打开的"
     ],
     [
      "Half open",
      "半开的"
     ],
     [
      "Standing up",
      "立着的"
     ]
    ]
   },
   {
    "q": [
     "Was the tripod folded or opened up?",
     "三脚架是收起的还是展开的？"
    ],
    "a": [
     "Folded",
     "收起的"
    ],
    "wrong": [
     [
      "Opened up",
      "展开的"
     ],
     [
      "Standing up",
      "立着的"
     ],
     [
      "In pieces",
      "拆成几块"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/art-table.jpg",
  "name": [
   "Art table",
   "美术桌"
  ],
  "objects": [
   {
    "item": [
     "Paint palette",
     "调色盘"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Paintbrush",
     "画笔"
    ],
    "count": 4
   },
   {
    "item": [
     "Jar of blue water",
     "一罐蓝色的水"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Empty jar",
     "空罐子"
    ],
    "count": 1
   },
   {
    "item": [
     "Canvas board",
     "画布板"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Blue paint tube",
     "蓝色颜料管"
    ],
    "count": 1
   },
   {
    "item": [
     "Red paint tube",
     "红色颜料管"
    ],
    "count": 1
   },
   {
    "item": [
     "Yellow paint tube",
     "黄色颜料管"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Black marker",
     "黑色马克笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Red marker",
     "红色马克笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Eraser",
     "橡皮擦"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Pencil",
     "铅笔"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Paper towel",
     "纸巾"
    ],
    "count": 1
   },
   {
    "item": [
     "Palette knife",
     "调色刀"
    ],
    "count": 1
   },
   {
    "item": [
     "Wooden figure",
     "木人偶"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What shape was painted on the canvas?",
     "画布上画的是什么形状？"
    ],
    "a": [
     "A red circle",
     "一个红色圆形"
    ],
    "wrong": [
     [
      "A blue square",
      "一个蓝色方块"
     ],
     [
      "A green star",
      "一颗绿色星星"
     ],
     [
      "A yellow triangle",
      "一个黄色三角形"
     ]
    ]
   },
   {
    "q": [
     "What color was the water in the jar?",
     "罐子里的水是什么颜色？"
    ],
    "a": [
     "Blue",
     "蓝色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Yellow",
      "黄色"
     ]
    ]
   },
   {
    "q": [
     "Which paint tube had its cap off?",
     "哪支颜料管的盖子是打开的？"
    ],
    "a": [
     "The blue one",
     "蓝色的那个"
    ],
    "wrong": [
     [
      "The red one",
      "红色的那个"
     ],
     [
      "The yellow one",
      "黄色的那个"
     ],
     [
      "The green one",
      "绿色的那个"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/sewing-desk.jpg",
  "name": [
   "Sewing desk",
   "缝纫桌"
  ],
  "objects": [
   {
    "item": [
     "Pincushion",
     "针插"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Top left",
     "左上"
    ]
   },
   {
    "item": [
     "Yellow pin",
     "黄色大头针"
    ],
    "count": 6
   },
   {
    "item": [
     "Blue pin",
     "蓝色大头针"
    ],
    "count": 2
   },
   {
    "item": [
     "Scissors",
     "剪刀"
    ],
    "plural": "Scissors",
    "count": 2
   },
   {
    "item": [
     "Measuring tape",
     "卷尺"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Spool of thread",
     "线轴"
    ],
    "plural": "Spools of thread",
    "count": 5
   },
   {
    "item": [
     "Box of buttons",
     "一盒纽扣"
    ],
    "count": 1
   },
   {
    "item": [
     "White button",
     "白色纽扣"
    ],
    "count": 8
   },
   {
    "item": [
     "Red button",
     "红色纽扣"
    ],
    "count": 3
   },
   {
    "item": [
     "Floral fabric",
     "碎花布"
    ],
    "count": 1
   },
   {
    "item": [
     "Plaid fabric",
     "格子布"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Thimble",
     "顶针"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Chalk pencil",
     "划粉笔"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Seam ripper",
     "拆线器"
    ],
    "count": 1
   },
   {
    "item": [
     "Embroidery hoop",
     "绣花绷"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the clear box?",
     "透明盒子里有什么？"
    ],
    "a": [
     "Buttons",
     "纽扣"
    ],
    "wrong": [
     [
      "Pins",
      "大头针"
     ],
     [
      "Beads",
      "珠子"
     ],
     [
      "Coins",
      "硬币"
     ]
    ]
   },
   {
    "q": [
     "What color was the middle spool of thread?",
     "中间那个线轴是什么颜色？"
    ],
    "a": [
     "Pink",
     "粉色"
    ],
    "wrong": [
     [
      "Blue",
      "蓝色"
     ],
     [
      "White",
      "白色"
     ],
     [
      "Green",
      "绿色"
     ]
    ]
   },
   {
    "q": [
     "What was the pincushion shaped like?",
     "针插是什么形状的？"
    ],
    "a": [
     "A tomato",
     "一个番茄"
    ],
    "wrong": [
     [
      "A pumpkin",
      "一个南瓜"
     ],
     [
      "A lemon",
      "一个柠檬"
     ],
     [
      "A pear",
      "一个梨"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/laundry-counter.jpg",
  "name": [
   "Laundry counter",
   "洗衣台"
  ],
  "objects": [
   {
    "item": [
     "White towel",
     "白毛巾"
    ],
    "count": 2
   },
   {
    "item": [
     "Blue towel",
     "蓝色毛巾"
    ],
    "count": 1,
    "where": [
     "Top left",
     "左上"
    ]
   },
   {
    "item": [
     "Detergent bottle",
     "洗衣液瓶"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Box of dryer sheets",
     "一盒烘衣纸"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Red clothespin",
     "红色晾衣夹"
    ],
    "count": 3
   },
   {
    "item": [
     "Yellow clothespin",
     "黄色晾衣夹"
    ],
    "count": 2
   },
   {
    "item": [
     "Green clothespin",
     "绿色晾衣夹"
    ],
    "count": 1
   },
   {
    "item": [
     "Sock",
     "袜子"
    ],
    "count": 3
   },
   {
    "item": [
     "Mesh laundry bag",
     "网眼洗衣袋"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Spray bottle",
     "喷雾瓶"
    ],
    "count": 1
   },
   {
    "item": [
     "Lint roller",
     "粘毛滚筒"
    ],
    "count": 1
   },
   {
    "item": [
     "Safety pin",
     "别针"
    ],
    "count": 2
   },
   {
    "item": [
     "Quarter",
     "25美分硬币"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "White button",
     "白色纽扣"
    ],
    "count": 2
   },
   {
    "item": [
     "Red button",
     "红色纽扣"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "T-shirt",
     "T恤"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1,
    "where": [
     "Bottom left",
     "左下"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What pattern was the navy sock (not the striped one)?",
     "那只深蓝色的袜子（不是条纹的那只）是什么图案？"
    ],
    "a": [
     "Dots",
     "圆点"
    ],
    "wrong": [
     [
      "Hearts",
      "爱心"
     ],
     [
      "Plaid",
      "格子"
     ],
     [
      "Stars",
      "星星"
     ]
    ]
   },
   {
    "q": [
     "What color was the lint roller handle?",
     "粘毛滚筒的手柄是什么颜色？"
    ],
    "a": [
     "Black",
     "黑色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Blue",
      "蓝色"
     ],
     [
      "Green",
      "绿色"
     ]
    ]
   },
   {
    "q": [
     "Where was the detergent cap?",
     "洗衣液的盖子在哪里？"
    ],
    "a": [
     "Next to the bottle",
     "在瓶子旁边"
    ],
    "wrong": [
     [
      "On the bottle",
      "在瓶子上"
     ],
     [
      "In the box",
      "在盒子里"
     ],
     [
      "On the shirt",
      "在衬衫上"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/baking-prep.jpg",
  "name": [
   "Baking prep",
   "烘焙准备"
  ],
  "objects": [
   {
    "item": [
     "Steel mixing bowl",
     "不锈钢搅拌碗"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Glass bowl",
     "玻璃碗"
    ],
    "count": 1
   },
   {
    "item": [
     "Rolling pin",
     "擀面杖"
    ],
    "count": 1
   },
   {
    "item": [
     "Red spatula",
     "红色刮刀"
    ],
    "count": 1
   },
   {
    "item": [
     "Blue spatula",
     "蓝色刮刀"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Measuring cup",
     "量杯"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Egg carton",
     "鸡蛋盒"
    ],
    "count": 1
   },
   {
    "item": [
     "Brown egg",
     "棕色鸡蛋"
    ],
    "count": 5
   },
   {
    "item": [
     "White egg",
     "白鸡蛋"
    ],
    "count": 1
   },
   {
    "item": [
     "Bag of flour",
     "一袋面粉"
    ],
    "count": 1
   },
   {
    "item": [
     "Butter",
     "黄油"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Whisk",
     "打蛋器"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Measuring spoon",
     "量匙"
    ],
    "count": 4
   },
   {
    "item": [
     "Ramekin",
     "烤盅"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Chocolate chip",
     "巧克力豆"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "many": true
   },
   {
    "item": [
     "Kitchen towel",
     "厨房毛巾"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Star cookie cutter",
     "星星饼干模"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Heart cookie cutter",
     "心形饼干模"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Bottom right",
     "右下"
    ]
   },
   {
    "item": [
     "Vanilla bottle",
     "香草精瓶"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the glass measuring cup?",
     "玻璃量杯里有什么？"
    ],
    "a": [
     "Milk",
     "牛奶"
    ],
    "wrong": [
     [
      "Water",
      "水"
     ],
     [
      "Juice",
      "果汁"
     ],
     [
      "Oil",
      "油"
     ]
    ]
   },
   {
    "q": [
     "What was in the small white dish?",
     "白色小碟里有什么？"
    ],
    "a": [
     "Chocolate chips",
     "巧克力豆"
    ],
    "wrong": [
     [
      "Sprinkles",
      "彩糖粒"
     ],
     [
      "Nuts",
      "坚果"
     ],
     [
      "Sugar",
      "糖"
     ]
    ]
   },
   {
    "q": [
     "Which shapes were the cookie cutters?",
     "饼干模是什么形状的？"
    ],
    "a": [
     "Star and heart",
     "星星和爱心"
    ],
    "wrong": [
     [
      "Circle and square",
      "圆形和方形"
     ],
     [
      "Moon and cross",
      "月亮和十字"
     ],
     [
      "Tree and bell",
      "树和铃铛"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/breakfast-table.jpg",
  "name": [
   "Breakfast table",
   "早餐桌"
  ],
  "objects": [
   {
    "item": [
     "Plate",
     "盘子"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Fried egg",
     "煎蛋"
    ],
    "count": 2
   },
   {
    "item": [
     "Strip of bacon",
     "一条培根"
    ],
    "plural": "Strips of bacon",
    "count": 2
   },
   {
    "item": [
     "Bowl of oatmeal",
     "一碗燕麦粥"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Spoon",
     "勺子"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Glass of orange juice",
     "一杯橙汁"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Glass of water",
     "一杯水"
    ],
    "count": 1
   },
   {
    "item": [
     "Red mug",
     "红色马克杯"
    ],
    "count": 1
   },
   {
    "item": [
     "White mug",
     "白色马克杯"
    ],
    "count": 1
   },
   {
    "item": [
     "Fork",
     "叉子"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Knife",
     "餐刀"
    ],
    "plural": "Knives",
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Jar of jam",
     "一罐果酱"
    ],
    "count": 1
   },
   {
    "item": [
     "Jam lid",
     "果酱罐盖"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Butter",
     "黄油"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Butter dish",
     "黄油碟"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Slice of toast",
     "一片吐司"
    ],
    "plural": "Slices of toast",
    "count": 2
   },
   {
    "item": [
     "Wooden board",
     "木砧板"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Salt shaker",
     "盐罐"
    ],
    "count": 1,
    "where": [
     "Top left",
     "左上"
    ]
   },
   {
    "item": [
     "Pepper grinder",
     "胡椒研磨器"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1,
    "where": [
     "Top left",
     "左上"
    ]
   },
   {
    "item": [
     "Plaid napkin",
     "格子餐巾"
    ],
    "count": 1
   },
   {
    "item": [
     "Banana",
     "香蕉"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the oatmeal bowl besides oatmeal?",
     "燕麦碗里除了燕麦还有什么？"
    ],
    "a": [
     "A spoon",
     "一把勺子"
    ],
    "wrong": [
     [
      "A fork",
      "一把叉子"
     ],
     [
      "A knife",
      "一把刀"
     ],
     [
      "A banana",
      "一根香蕉"
     ]
    ]
   },
   {
    "q": [
     "What was in the white mug?",
     "白色马克杯里有什么？"
    ],
    "a": [
     "Nothing, it was empty",
     "什么都没有，是空的"
    ],
    "wrong": [
     [
      "Coffee",
      "咖啡"
     ],
     [
      "Milk",
      "牛奶"
     ],
     [
      "Tea",
      "茶"
     ]
    ]
   },
   {
    "q": [
     "What was in the glass next to the jam jar?",
     "果酱罐旁边的玻璃杯里有什么？"
    ],
    "a": [
     "Orange juice",
     "橙汁"
    ],
    "wrong": [
     [
      "Milk",
      "牛奶"
     ],
     [
      "Water",
      "水"
     ],
     [
      "Apple juice",
      "苹果汁"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/picnic-blanket.jpg",
  "name": [
   "Picnic blanket",
   "野餐垫"
  ],
  "objects": [
   {
    "item": [
     "Picnic basket",
     "野餐篮"
    ],
    "count": 1
   },
   {
    "item": [
     "Wrapped sandwich",
     "包好的三明治"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Sandwich half",
     "半个三明治"
    ],
    "plural": "Sandwich halves",
    "count": 2
   },
   {
    "item": [
     "Paper plate",
     "纸盘"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Grape",
     "葡萄"
    ],
    "many": true
   },
   {
    "item": [
     "Thermos",
     "保温杯"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Blue cup",
     "蓝色杯子"
    ],
    "count": 2
   },
   {
    "item": [
     "Red cup",
     "红色杯子"
    ],
    "count": 1
   },
   {
    "item": [
     "Red apple",
     "红苹果"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Green apple",
     "青苹果"
    ],
    "count": 1
   },
   {
    "item": [
     "Peeled orange",
     "剥了皮的橘子"
    ],
    "count": 1
   },
   {
    "item": [
     "Bag of chips",
     "一袋薯片"
    ],
    "count": 1
   },
   {
    "item": [
     "Sunglasses",
     "太阳镜"
    ],
    "plural": "Sunglasses",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Tube of sunscreen",
     "一管防晒霜"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Book",
     "书"
    ],
    "count": 1
   },
   {
    "item": [
     "Napkin",
     "餐巾纸"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 4
   },
   {
    "item": [
     "Frisbee",
     "飞盘"
    ],
    "color": [
     "Orange",
     "橙色"
    ],
    "count": 1,
    "where": [
     "Bottom right",
     "右下"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the picnic basket?",
     "野餐篮里有什么？"
    ],
    "a": [
     "Nothing, it was empty",
     "什么都没有，是空的"
    ],
    "wrong": [
     [
      "Fruit",
      "水果"
     ],
     [
      "Plates",
      "盘子"
     ],
     [
      "A blanket",
      "一条毯子"
     ]
    ]
   },
   {
    "q": [
     "How many colors of grapes were there?",
     "葡萄有几种颜色？"
    ],
    "a": [
     "Two",
     "二"
    ],
    "wrong": [
     [
      "One",
      "一个"
     ],
     [
      "Three",
      "三"
     ],
     [
      "Four",
      "四"
     ]
    ]
   },
   {
    "q": [
     "What color was the grass?",
     "草是什么颜色？"
    ],
    "a": [
     "Green",
     "绿色"
    ],
    "wrong": [
     [
      "Yellow",
      "黄色"
     ],
     [
      "Brown",
      "棕色"
     ],
     [
      "Blue",
      "蓝色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/nightstand-blue-cup.jpg",
  "name": [
   "Nightstand with a blue cup",
   "放着蓝色杯子的床头柜"
  ],
  "objects": [
   {
    "item": [
     "Lamp",
     "台灯"
    ],
    "count": 1
   },
   {
    "item": [
     "Alarm clock",
     "闹钟"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Blue cup",
     "蓝色杯子"
    ],
    "count": 1
   },
   {
    "item": [
     "Glass of water",
     "一杯水"
    ],
    "count": 1
   },
   {
    "item": [
     "Book",
     "书"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Green ribbon bookmark",
     "绿色丝带书签"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Tube of lotion",
     "一管乳液"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Lotion cap",
     "乳液瓶盖"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Dish",
     "小碟"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Ring",
     "戒指"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Gold hoop earring",
     "金色耳环"
    ],
    "count": 1
   },
   {
    "item": [
     "Penny",
     "一分硬币"
    ],
    "plural": "Pennies",
    "count": 3
   },
   {
    "item": [
     "Silver coin",
     "银色硬币"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 2
   },
   {
    "item": [
     "Earbuds",
     "耳塞式耳机"
    ],
    "plural": "Earbuds",
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Hair clip",
     "抓夹"
    ],
    "color": [
     "Pink",
     "粉色"
    ],
    "count": 1
   },
   {
    "item": [
     "Apple",
     "苹果"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Comb",
     "梳子"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sleep mask",
     "睡眠眼罩"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sticky note",
     "便利贴"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1,
    "where": [
     "Bottom left",
     "左下"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "Was the lotion cap on the tube?",
     "乳液管的盖子盖上了吗？"
    ],
    "a": [
     "No, it was off",
     "没有，盖子取下来了"
    ],
    "wrong": [
     [
      "Yes, it was on",
      "是的，盖上了"
     ],
     [
      "It was missing",
      "不见了"
     ],
     [
      "It was in the glass",
      "在玻璃杯里"
     ]
    ]
   },
   {
    "q": [
     "What was drawn on the sticky note?",
     "便利贴上画的是什么？"
    ],
    "a": [
     "A star",
     "一颗星星"
    ],
    "wrong": [
     [
      "A heart",
      "一颗爱心"
     ],
     [
      "A circle",
      "一个圆形"
     ],
     [
      "An arrow",
      "一支箭头"
     ]
    ]
   },
   {
    "q": [
     "What was in the blue cup?",
     "蓝色的杯子里有什么？"
    ],
    "a": [
     "Nothing, it was empty",
     "什么都没有，是空的"
    ],
    "wrong": [
     [
      "Orange juice",
      "橙汁"
     ],
     [
      "Milk",
      "牛奶"
     ],
     [
      "Ice cubes",
      "冰块"
     ]
    ]
   },
   {
    "q": [
     "What color was the bookmark?",
     "书签是什么颜色？"
    ],
    "a": [
     "Green",
     "绿色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Purple",
      "紫色"
     ],
     [
      "Orange",
      "橙色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/study-desk.jpg",
  "name": [
   "Study desk",
   "书桌"
  ],
  "objects": [
   {
    "item": [
     "Laptop",
     "笔记本电脑"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Blue textbook",
     "蓝色课本"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Green textbook",
     "绿色课本"
    ],
    "count": 1
   },
   {
    "item": [
     "Yellow highlighter",
     "黄色荧光笔"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Pink highlighter",
     "粉色荧光笔"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Black pen",
     "黑笔"
    ],
    "count": 2
   },
   {
    "item": [
     "Red pen",
     "红笔"
    ],
    "count": 1
   },
   {
    "item": [
     "Calculator",
     "计算器"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Spiral notebook",
     "线圈本"
    ],
    "color": [
     "Light green",
     "浅绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Water bottle",
     "水瓶"
    ],
    "count": 1
   },
   {
    "item": [
     "Apple",
     "苹果"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Index card",
     "索引卡"
    ],
    "many": true
   },
   {
    "item": [
     "Headphones",
     "耳机"
    ],
    "plural": "Headphones",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Clock",
     "时钟"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What time did the desk clock show?",
     "台钟显示几点？"
    ],
    "a": [
     "3:45",
     "3:45"
    ],
    "wrong": [
     [
      "9:15",
      "9:15"
     ],
     [
      "6:30",
      "6:30"
     ],
     [
      "12:00",
      "12:00"
     ]
    ]
   },
   {
    "q": [
     "What was on the laptop screen?",
     "笔记本电脑屏幕上是什么？"
    ],
    "a": [
     "A pie chart",
     "一张饼图"
    ],
    "wrong": [
     [
      "A bar chart",
      "一张柱状图"
     ],
     [
      "A photo of a cat",
      "一张猫的照片"
     ],
     [
      "A map",
      "一张地图"
     ]
    ]
   },
   {
    "q": [
     "Which textbook was open?",
     "哪本课本是翻开的？"
    ],
    "a": [
     "The green one",
     "绿色的那个"
    ],
    "wrong": [
     [
      "The blue one",
      "蓝色的那个"
     ],
     [
      "The red one",
      "红色的那个"
     ],
     [
      "The yellow one",
      "黄色的那个"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/coffee-table-orange-blanket.jpg",
  "name": [
   "Coffee table with an orange blanket",
   "铺着橙色毯子的茶几"
  ],
  "objects": [
   {
    "item": [
     "Book",
     "书"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Mug",
     "马克杯"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Remote control",
     "遥控器"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Glasses",
     "眼镜"
    ],
    "plural": "Glasses",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Bowl",
     "碗"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Strawberry",
     "草莓"
    ],
    "plural": "Strawberries",
    "color": [
     "Red",
     "红色"
    ],
    "many": true
   },
   {
    "item": [
     "Yellow coaster",
     "黄色杯垫"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 2
   },
   {
    "item": [
     "Candle jar",
     "罐装蜡烛"
    ],
    "count": 1
   },
   {
    "item": [
     "Key",
     "钥匙"
    ],
    "count": 1
   },
   {
    "item": [
     "Plant",
     "植物"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Wooden coaster",
     "木杯垫"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Phone in a purple case",
     "紫色手机壳的手机"
    ],
    "count": 1
   },
   {
    "item": [
     "Tissue box",
     "纸巾盒"
    ],
    "count": 1
   },
   {
    "item": [
     "Blanket",
     "毯子"
    ],
    "color": [
     "Orange",
     "橙色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the white mug?",
     "白色马克杯里有什么？"
    ],
    "a": [
     "A brown drink",
     "一杯棕色饮料"
    ],
    "wrong": [
     [
      "Milk",
      "牛奶"
     ],
     [
      "Soup",
      "汤"
     ],
     [
      "Orange juice",
      "橙汁"
     ]
    ]
   },
   {
    "q": [
     "What pattern was on the tissue box?",
     "纸巾盒上是什么图案？"
    ],
    "a": [
     "Flowers",
     "花"
    ],
    "wrong": [
     [
      "Stripes",
      "条纹"
     ],
     [
      "Stars",
      "星星"
     ],
     [
      "Dots",
      "圆点"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/tea-tray.jpg",
  "name": [
   "Tea tray",
   "茶盘"
  ],
  "objects": [
   {
    "item": [
     "Teapot",
     "茶壶"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Teacup",
     "茶杯"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 2
   },
   {
    "item": [
     "Saucer",
     "茶碟"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 2
   },
   {
    "item": [
     "Milk pitcher",
     "奶罐"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Sugar bowl",
     "糖罐"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "White sugar cube",
     "白色方糖"
    ],
    "many": true
   },
   {
    "item": [
     "Brown sugar cube",
     "红糖块"
    ],
    "many": true
   },
   {
    "item": [
     "Spoon",
     "勺子"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 2
   },
   {
    "item": [
     "Plate",
     "盘子"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Macaron",
     "马卡龙"
    ],
    "color": [
     "Pink",
     "粉色"
    ],
    "count": 3
   },
   {
    "item": [
     "Lemon tart",
     "柠檬挞"
    ],
    "count": 2
   },
   {
    "item": [
     "Brownie",
     "布朗尼蛋糕"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Yellow napkin",
     "黄色餐巾"
    ],
    "count": 1
   },
   {
    "item": [
     "Striped napkin",
     "条纹餐巾"
    ],
    "count": 1
   },
   {
    "item": [
     "Vase",
     "花瓶"
    ],
    "count": 1
   },
   {
    "item": [
     "Daisy",
     "雏菊"
    ],
    "plural": "Daisies",
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Carnation",
     "康乃馨"
    ],
    "color": [
     "Pink",
     "粉色"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Tea strainer",
     "茶漏"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the glass pitcher?",
     "玻璃水壶里有什么？"
    ],
    "a": [
     "Milk",
     "牛奶"
    ],
    "wrong": [
     [
      "Orange juice",
      "橙汁"
     ],
     [
      "Water",
      "水"
     ],
     [
      "Soup",
      "汤"
     ]
    ]
   },
   {
    "q": [
     "What was in the sugar bowl?",
     "糖罐里有什么？"
    ],
    "a": [
     "Sugar cubes",
     "方糖"
    ],
    "wrong": [
     [
      "Salt",
      "盐"
     ],
     [
      "Rice",
      "米饭"
     ],
     [
      "Candy beans",
      "糖豆"
     ]
    ]
   },
   {
    "q": [
     "What pattern was the gray and white napkin?",
     "灰白色餐巾是什么图案？"
    ],
    "a": [
     "Stripes",
     "条纹"
    ],
    "wrong": [
     [
      "Dots",
      "圆点"
     ],
     [
      "Flowers",
      "花"
     ],
     [
      "Checks",
      "格子"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/cheese-board.jpg",
  "name": [
   "Cheese board",
   "奶酪拼盘"
  ],
  "objects": [
   {
    "item": [
     "Cheddar slice",
     "切达奶酪片"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 5
   },
   {
    "item": [
     "Swiss cheese cube",
     "瑞士奶酪块"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 4
   },
   {
    "item": [
     "Round cracker",
     "圆形薄脆饼干"
    ],
    "many": true
   },
   {
    "item": [
     "Square cracker",
     "方形饼干"
    ],
    "count": 4
   },
   {
    "item": [
     "Small white bowl",
     "小瓷碗"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Black olive",
     "黑橄榄"
    ],
    "many": true
   },
   {
    "item": [
     "Green olive",
     "绿橄榄"
    ],
    "many": true
   },
   {
    "item": [
     "Bunch of grapes",
     "一串葡萄"
    ],
    "plural": "Bunches of grapes",
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Salami slice",
     "萨拉米香肠片"
    ],
    "count": 4
   },
   {
    "item": [
     "Jam jar",
     "果酱罐"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Wooden spoon",
     "木勺"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Walnut",
     "核桃"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 6
   },
   {
    "item": [
     "Rosemary sprig",
     "迷迭香枝"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 2
   },
   {
    "item": [
     "Knife",
     "刀"
    ],
    "plural": "Knives",
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Fork",
     "叉子"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Dried apricot",
     "杏干"
    ],
    "color": [
     "Orange",
     "橙色"
    ],
    "count": 3
   }
  ],
  "extra": [
   {
    "q": [
     "What shape were the cheddar slices?",
     "切达奶酪片是什么形状？"
    ],
    "a": [
     "Triangles",
     "三角形"
    ],
    "wrong": [
     [
      "Circles",
      "圆圈"
     ],
     [
      "Squares",
      "正方形"
     ],
     [
      "Stars",
      "星星"
     ]
    ]
   },
   {
    "q": [
     "What was in the jar with the wooden spoon?",
     "有木勺的那个罐子里有什么？"
    ],
    "a": [
     "Jam",
     "果酱"
    ],
    "wrong": [
     [
      "Yogurt",
      "酸奶"
     ],
     [
      "Milk",
      "牛奶"
     ],
     [
      "Cream",
      "奶油"
     ]
    ]
   },
   {
    "q": [
     "What colors were the olives in the bowl?",
     "碗里的橄榄是什么颜色的？"
    ],
    "a": [
     "Black and green",
     "黑色和绿色"
    ],
    "wrong": [
     [
      "Red and yellow",
      "红黄相间"
     ],
     [
      "Blue and orange",
      "蓝橙色"
     ],
     [
      "All white",
      "全白"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/coffee-table-plaid-blanket.jpg",
  "name": [
   "Coffee table with a plaid blanket",
   "铺着格子毯的茶几"
  ],
  "objects": [
   {
    "item": [
     "Open book",
     "翻开的书"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Red book",
     "红色的书"
    ],
    "count": 1
   },
   {
    "item": [
     "White mug",
     "白色马克杯"
    ],
    "count": 1,
    "where": [
     "Top middle",
     "上中"
    ]
   },
   {
    "item": [
     "Striped mug",
     "条纹马克杯"
    ],
    "count": 1
   },
   {
    "item": [
     "Cork coaster",
     "软木杯垫"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 2
   },
   {
    "item": [
     "Yellow coaster",
     "黄色杯垫"
    ],
    "count": 1
   },
   {
    "item": [
     "Candle",
     "蜡烛"
    ],
    "count": 1
   },
   {
    "item": [
     "Candle lid",
     "蜡烛盖"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Glasses",
     "眼镜"
    ],
    "plural": "Glasses",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Remote control",
     "遥控器"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Bowl",
     "碗"
    ],
    "count": 1
   },
   {
    "item": [
     "Strawberry",
     "草莓"
    ],
    "plural": "Strawberries",
    "color": [
     "Red",
     "红色"
    ],
    "many": true
   },
   {
    "item": [
     "Blueberry",
     "蓝莓"
    ],
    "plural": "Blueberries",
    "color": [
     "Blue",
     "蓝色"
    ],
    "many": true
   },
   {
    "item": [
     "Key",
     "钥匙"
    ],
    "count": 2
   },
   {
    "item": [
     "Phone",
     "手机"
    ],
    "color": [
     "Purple",
     "紫色"
    ],
    "count": 1
   },
   {
    "item": [
     "Fern plant",
     "蕨类植物"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Tissue box",
     "纸巾盒"
    ],
    "count": 1
   },
   {
    "item": [
     "Plaid blanket",
     "格子毯"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "Which book was open?",
     "哪本书是翻开的？"
    ],
    "a": [
     "The blue one",
     "蓝色的那个"
    ],
    "wrong": [
     [
      "The red one",
      "红色的那个"
     ],
     [
      "The green one",
      "绿色的那个"
     ],
     [
      "The yellow one",
      "黄色的那个"
     ]
    ]
   },
   {
    "q": [
     "What pattern was on the striped mug?",
     "条纹马克杯上是什么图案？"
    ],
    "a": [
     "Blue and white stripes",
     "蓝白条纹"
    ],
    "wrong": [
     [
      "Red dots",
      "红点"
     ],
     [
      "Plain green",
      "纯绿色"
     ],
     [
      "Yellow flowers",
      "黄色的花"
     ]
    ]
   },
   {
    "q": [
     "What was in the white mug?",
     "白色马克杯里有什么？"
    ],
    "a": [
     "A brown drink",
     "一杯棕色饮料"
    ],
    "wrong": [
     [
      "Milk",
      "牛奶"
     ],
     [
      "Soup",
      "汤"
     ],
     [
      "Orange juice",
      "橙汁"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/nightstand-yellow-note.jpg",
  "name": [
   "Nightstand with a yellow note",
   "放着黄色便条的床头柜"
  ],
  "objects": [
   {
    "item": [
     "Lamp",
     "台灯"
    ],
    "count": 1
   },
   {
    "item": [
     "Alarm clock",
     "闹钟"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Glass",
     "玻璃杯"
    ],
    "count": 1
   },
   {
    "item": [
     "Book",
     "书"
    ],
    "count": 1
   },
   {
    "item": [
     "Lotion",
     "乳液"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Ring",
     "戒指"
    ],
    "count": 1
   },
   {
    "item": [
     "Dish",
     "小碟"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Penny",
     "一分硬币"
    ],
    "plural": "Pennies",
    "count": 3
   },
   {
    "item": [
     "Earbuds",
     "耳塞式耳机"
    ],
    "plural": "Earbuds",
    "color": [
     "White",
     "白色"
    ],
    "many": true
   },
   {
    "item": [
     "Hair clip",
     "抓夹"
    ],
    "color": [
     "Pink",
     "粉色"
    ],
    "count": 1
   },
   {
    "item": [
     "Apple",
     "苹果"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Comb",
     "梳子"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sleep mask",
     "睡眠眼罩"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sticky note",
     "便利贴"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What time did the alarm clock show?",
     "闹钟显示几点？"
    ],
    "a": [
     "10:10",
     "10:10"
    ],
    "wrong": [
     [
      "3:30",
      "3:30"
     ],
     [
      "6:45",
      "6:45"
     ],
     [
      "12:00",
      "12:00"
     ]
    ]
   },
   {
    "q": [
     "What was in the small white dish?",
     "白色小碟里有什么？"
    ],
    "a": [
     "A ring",
     "一枚戒指"
    ],
    "wrong": [
     [
      "A key",
      "一把钥匙"
     ],
     [
      "A button",
      "一颗纽扣"
     ],
     [
      "An earring",
      "一只耳环"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/potting-bench.jpg",
  "name": [
   "Potting bench",
   "园艺工作台"
  ],
  "objects": [
   {
    "item": [
     "Large empty pot",
     "空的大花盆"
    ],
    "count": 1,
    "where": [
     "Top left",
     "左上"
    ]
   },
   {
    "item": [
     "Small empty pot",
     "空的小花盆"
    ],
    "count": 2
   },
   {
    "item": [
     "Pot of soil",
     "一盆土"
    ],
    "count": 1
   },
   {
    "item": [
     "Bag of soil",
     "一袋土"
    ],
    "count": 1
   },
   {
    "item": [
     "Watering can",
     "洒水壶"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Trowel",
     "小铲子"
    ],
    "count": 1
   },
   {
    "item": [
     "Hand fork",
     "园艺手叉"
    ],
    "count": 1
   },
   {
    "item": [
     "Gloves",
     "手套"
    ],
    "plural": "Pairs of gloves",
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Vegetable seed packet",
     "蔬菜种子包"
    ],
    "plural": "Vegetable seed packets",
    "count": 3
   },
   {
    "item": [
     "Flower seed packet",
     "花种子包"
    ],
    "plural": "Flower seed packets",
    "count": 2
   },
   {
    "item": [
     "Pruning shears",
     "修枝剪"
    ],
    "plural": "Pruning shears",
    "count": 1
   },
   {
    "item": [
     "Twine",
     "麻绳"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Marigold",
     "万寿菊"
    ],
    "count": 1
   },
   {
    "item": [
     "Fern",
     "蕨类植物"
    ],
    "count": 1
   },
   {
    "item": [
     "Stone",
     "石头"
    ],
    "count": 4
   }
  ],
  "extra": [
   {
    "q": [
     "Was the bag of soil open or closed?",
     "那袋土是开着的还是封着的？"
    ],
    "a": [
     "Open",
     "打开的"
    ],
    "wrong": [
     [
      "Closed",
      "关着"
     ],
     [
      "Tied shut",
      "系紧了"
     ],
     [
      "Zipped",
      "拉上了拉链"
     ]
    ]
   },
   {
    "q": [
     "Which of these vegetables was on a seed packet?",
     "下面哪种蔬菜在种子包上？"
    ],
    "a": [
     "Carrot",
     "胡萝卜"
    ],
    "wrong": [
     [
      "Corn",
      "玉米"
     ],
     [
      "Pumpkin",
      "南瓜"
     ],
     [
      "Onion",
      "洋葱"
     ]
    ]
   },
   {
    "q": [
     "Which flower was on a seed packet?",
     "种子包上是哪种花？"
    ],
    "a": [
     "Sunflower",
     "向日葵"
    ],
    "wrong": [
     [
      "Tulip",
      "郁金香"
     ],
     [
      "Lily",
      "百合花"
     ],
     [
      "Orchid",
      "兰花"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/bathroom-counter.jpg",
  "name": [
   "Bathroom counter",
   "浴室台面"
  ],
  "objects": [
   {
    "item": [
     "Cup",
     "杯子"
    ],
    "count": 1,
    "where": [
     "Top left",
     "左上"
    ]
   },
   {
    "item": [
     "Toothbrush",
     "牙刷"
    ],
    "count": 2
   },
   {
    "item": [
     "Toothpaste",
     "牙膏"
    ],
    "count": 1
   },
   {
    "item": [
     "Hand mirror",
     "手持镜"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Rubber duck",
     "橡皮鸭"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Soap dispenser",
     "洗手液瓶"
    ],
    "count": 1
   },
   {
    "item": [
     "White washcloth",
     "白色毛巾"
    ],
    "count": 2
   },
   {
    "item": [
     "Striped hand towel",
     "条纹擦手巾"
    ],
    "count": 1
   },
   {
    "item": [
     "Hairbrush",
     "发刷"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Comb",
     "宽齿梳"
    ],
    "color": [
     "Purple",
     "紫色"
    ],
    "count": 1
   },
   {
    "item": [
     "Oil bottle",
     "滴管瓶"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Cotton ball",
     "棉球"
    ],
    "many": true
   },
   {
    "item": [
     "Bowl",
     "碗"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Nail clippers",
     "指甲刀"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Razor",
     "剃须刀"
    ],
    "color": [
     "Pink",
     "粉色"
    ],
    "count": 1
   },
   {
    "item": [
     "Jar",
     "罐子"
    ],
    "count": 1
   },
   {
    "item": [
     "Lid",
     "盖子"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1,
    "where": [
     "Bottom right",
     "右下"
    ]
   },
   {
    "item": [
     "Bobby pin",
     "一字夹"
    ],
    "count": 2
   }
  ],
  "extra": [
   {
    "q": [
     "Where was the face cream jar lid?",
     "面霜罐的盖子在哪里？"
    ],
    "a": [
     "Next to the jar",
     "在罐子旁边"
    ],
    "wrong": [
     [
      "On the jar",
      "在罐子上"
     ],
     [
      "In the sink",
      "在水槽里"
     ],
     [
      "In the cup",
      "在杯子里"
     ]
    ]
   },
   {
    "q": [
     "What color was the soap in the dispenser?",
     "洗手液瓶里的皂液是什么颜色？"
    ],
    "a": [
     "Green",
     "绿色"
    ],
    "wrong": [
     [
      "Blue",
      "蓝色"
     ],
     [
      "Pink",
      "粉色"
     ],
     [
      "Purple",
      "紫色"
     ]
    ]
   },
   {
    "q": [
     "What colors was the toothpaste tube?",
     "牙膏管是什么颜色的？"
    ],
    "a": [
     "Red and white",
     "红白相间"
    ],
    "wrong": [
     [
      "Green and white",
      "绿白相间"
     ],
     [
      "Blue and yellow",
      "蓝黄色"
     ],
     [
      "Black and gold",
      "黑金色"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/entryway-table.jpg",
  "name": [
   "Entryway table",
   "玄关桌"
  ],
  "objects": [
   {
    "item": [
     "Basket",
     "篮子"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Newspaper",
     "报纸"
    ],
    "count": 2
   },
   {
    "item": [
     "Magazine",
     "杂志"
    ],
    "count": 1
   },
   {
    "item": [
     "Bowl",
     "碗"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Key",
     "钥匙"
    ],
    "many": true
   },
   {
    "item": [
     "Keychain",
     "钥匙圈"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Umbrella",
     "雨伞"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Gloves",
     "手套"
    ],
    "plural": "Pairs of gloves",
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Sunglasses",
     "太阳镜"
    ],
    "plural": "Sunglasses",
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1,
    "where": [
     "Center",
     "中间"
    ]
   },
   {
    "item": [
     "Glasses",
     "眼镜"
    ],
    "plural": "Glasses",
    "count": 1
   },
   {
    "item": [
     "Envelope",
     "信封"
    ],
    "count": 2
   },
   {
    "item": [
     "Leash",
     "牵引绳"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Cactus",
     "仙人掌"
    ],
    "count": 1
   },
   {
    "item": [
     "Folded shopping bag",
     "折叠购物袋"
    ],
    "count": 1
   },
   {
    "item": [
     "Flashlight",
     "手电筒"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Quarter",
     "二十五分硬币"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 2
   },
   {
    "item": [
     "Penny",
     "一分硬币"
    ],
    "plural": "Pennies",
    "count": 5
   },
   {
    "item": [
     "Wallet",
     "钱包"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   }
  ],
  "extra": [
   {
    "q": [
     "What pattern was on the shopping bag?",
     "购物袋上是什么图案？"
    ],
    "a": [
     "Dots",
     "圆点"
    ],
    "wrong": [
     [
      "Stripes",
      "条纹"
     ],
     [
      "Stars",
      "星星"
     ],
     [
      "Flowers",
      "花"
     ]
    ]
   },
   {
    "q": [
     "What color was the keychain?",
     "钥匙链是什么颜色？"
    ],
    "a": [
     "Blue",
     "蓝色"
    ],
    "wrong": [
     [
      "Red",
      "红色"
     ],
     [
      "Green",
      "绿色"
     ],
     [
      "Black",
      "黑色"
     ]
    ]
   },
   {
    "q": [
     "What was in the wicker basket?",
     "藤篮里有什么？"
    ],
    "a": [
     "Newspapers and a magazine",
     "报纸和一本杂志"
    ],
    "wrong": [
     [
      "Shoes",
      "鞋子"
     ],
     [
      "Flowers",
      "花"
     ],
     [
      "Towels",
      "毛巾"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/kitchen-counter.jpg",
  "name": [
   "Kitchen counter",
   "厨房台面"
  ],
  "objects": [
   {
    "item": [
     "Toaster",
     "烤面包机"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Plate",
     "盘子"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1
   },
   {
    "item": [
     "Cookie",
     "饼干"
    ],
    "count": 4
   },
   {
    "item": [
     "Pitcher",
     "玻璃水罐"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Cutting board",
     "砧板"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Apple",
     "苹果"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 2
   },
   {
    "item": [
     "Banana",
     "香蕉"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   },
   {
    "item": [
     "Whisk",
     "打蛋器"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Towel",
     "毛巾"
    ],
    "color": [
     "Green",
     "绿色"
    ],
    "count": 1
   },
   {
    "item": [
     "Mug",
     "马克杯"
    ],
    "color": [
     "Purple",
     "紫色"
    ],
    "count": 1
   },
   {
    "item": [
     "Jar",
     "罐子"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Candy",
     "糖果"
    ],
    "many": true
   },
   {
    "item": [
     "Oven mitt",
     "隔热手套"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 2
   },
   {
    "item": [
     "Timer",
     "计时器"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1,
    "where": [
     "Bottom middle",
     "下中"
    ]
   },
   {
    "item": [
     "Salt shaker",
     "盐罐"
    ],
    "count": 1
   },
   {
    "item": [
     "Pepper grinder",
     "胡椒研磨器"
    ],
    "color": [
     "Brown",
     "棕色"
    ],
    "count": 1
   },
   {
    "item": [
     "Basil plant",
     "罗勒盆栽"
    ],
    "count": 1
   },
   {
    "item": [
     "Set of measuring spoons",
     "量匙一套"
    ],
    "count": 1,
    "where": [
     "Bottom right",
     "右下"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "What was in the blue pitcher?",
     "蓝色的水罐里有什么？"
    ],
    "a": [
     "Orange juice",
     "橙汁"
    ],
    "wrong": [
     [
      "Milk",
      "牛奶"
     ],
     [
      "Water",
      "水"
     ],
     [
      "Green tea",
      "绿茶"
     ]
    ]
   },
   {
    "q": [
     "What was in the small glass jar?",
     "小玻璃罐里有什么？"
    ],
    "a": [
     "Candy",
     "糖果"
    ],
    "wrong": [
     [
      "Cookies",
      "饼干"
     ],
     [
      "Coffee beans",
      "咖啡豆"
     ],
     [
      "Buttons",
      "纽扣"
     ]
    ]
   },
   {
    "q": [
     "Which fruit was on the board with the apples?",
     "和苹果一起放在板上的是哪种水果？"
    ],
    "a": [
     "Banana",
     "香蕉"
    ],
    "wrong": [
     [
      "Pear",
      "梨"
     ],
     [
      "Orange",
      "橙子"
     ],
     [
      "Lemon",
      "柠檬"
     ]
    ]
   }
  ]
 },
 {
  "img": "images/office-desk.jpg",
  "name": [
   "Office desk",
   "办公桌"
  ],
  "objects": [
   {
    "item": [
     "Stapler",
     "订书机"
    ],
    "color": [
     "Red",
     "红色"
    ],
    "count": 1
   },
   {
    "item": [
     "Paperclip holder",
     "回形针盒"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Paperclip",
     "回形针"
    ],
    "many": true
   },
   {
    "item": [
     "Bowl",
     "碗"
    ],
    "count": 1,
    "where": [
     "Middle left",
     "左中"
    ]
   },
   {
    "item": [
     "Jelly bean",
     "软糖豆"
    ],
    "many": true
   },
   {
    "item": [
     "Blue sticky note pad",
     "蓝色便利贴本"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1
   },
   {
    "item": [
     "Phone",
     "手机"
    ],
    "color": [
     "White",
     "白色"
    ],
    "count": 1,
    "where": [
     "Bottom left",
     "左下"
    ]
   },
   {
    "item": [
     "Scissors",
     "剪刀"
    ],
    "plural": "Scissors",
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Highlighter",
     "荧光笔"
    ],
    "color": [
     "Orange",
     "橙色"
    ],
    "count": 1
   },
   {
    "item": [
     "Glasses",
     "眼镜"
    ],
    "plural": "Glasses",
    "count": 1
   },
   {
    "item": [
     "Mug",
     "马克杯"
    ],
    "color": [
     "Yellow",
     "黄色"
    ],
    "count": 1
   },
   {
    "item": [
     "Notebook",
     "笔记本"
    ],
    "count": 1
   },
   {
    "item": [
     "Succulent",
     "多肉植物"
    ],
    "count": 1,
    "where": [
     "Top right",
     "右上"
    ]
   },
   {
    "item": [
     "Pencil",
     "铅笔"
    ],
    "count": 3
   },
   {
    "item": [
     "Watch",
     "手表"
    ],
    "color": [
     "Silver",
     "银色"
    ],
    "count": 1
   },
   {
    "item": [
     "Key",
     "钥匙"
    ],
    "count": 2
   },
   {
    "item": [
     "Mouse",
     "鼠标"
    ],
    "color": [
     "Black",
     "黑色"
    ],
    "count": 1
   },
   {
    "item": [
     "Single sticky note",
     "单张便利贴"
    ],
    "color": [
     "Blue",
     "蓝色"
    ],
    "count": 1,
    "where": [
     "Middle right",
     "右中"
    ]
   }
  ],
  "extra": [
   {
    "q": [
     "Was the phone screen on or off?",
     "手机屏幕是亮着的还是熄灭的？"
    ],
    "a": [
     "Off",
     "关"
    ],
    "wrong": [
     [
      "Showing a clock",
      "显示时钟"
     ],
     [
      "Showing a photo",
      "显示照片"
     ],
     [
      "Showing a map",
      "显示地图"
     ]
    ]
   },
   {
    "q": [
     "What was in the yellow mug?",
     "黄色马克杯里有什么？"
    ],
    "a": [
     "Black coffee",
     "黑咖啡"
    ],
    "wrong": [
     [
      "Milk",
      "牛奶"
     ],
     [
      "Orange juice",
      "橙汁"
     ],
     [
      "Water",
      "水"
     ]
    ]
   },
   {
    "q": [
     "What color was the key tag?",
     "钥匙牌是什么颜色？"
    ],
    "a": [
     "Brown",
     "棕色"
    ],
    "wrong": [
     [
      "Blue",
      "蓝色"
     ],
     [
      "Red",
      "红色"
     ],
     [
      "Green",
      "绿色"
     ]
    ]
   }
  ]
 }
];
