import Banana from '../../assets/other-imgs/banana.png' 
import Beef from '../../assets/other-imgs/beef.png'
import Broccoli from '../../assets/other-imgs/broccoli.png'
import Butter from '../../assets/other-imgs/butter.png'
import Cabbage from '../../assets/other-imgs/cabbage.png'
import Capsicum from '../../assets/other-imgs/capsicum.png'
import Cheese from '../../assets/other-imgs/cheese.png'
import Chicken from '../../assets/other-imgs/chicken-breast.png'
import Condensed from '../../assets/other-imgs/condensed-milk.png'
import EggPlan from '../../assets/other-imgs/eggplant.png'
import Egges from '../../assets/other-imgs/eggs.png'
import grapes from '../../assets/other-imgs/grapes.png'
import kale from '../../assets/other-imgs/kale.png'
import kiwi from '../../assets/other-imgs/kiwi.png'
import lettuce from '../../assets/other-imgs/lettuce.png'
import milk from '../../assets/other-imgs/milk.png'
import pineallple from '../../assets/other-imgs/pineapple.png'
import ricottaCheese from '../../assets/other-imgs/ricotta-cheese.png'
import salmon from '../../assets/other-imgs/salmon.png'
import shrimp from '../../assets/other-imgs/shrimp.png'
import sliceCheese from '../../assets/other-imgs/slice-cheese.png'
import tilapia from '../../assets/other-imgs/tilapia.png'
import strawberry from '../../assets/other-imgs/strawberry.png'
import tofu from '../../assets/other-imgs/tofu.png'
import yogurt from '../../assets/other-imgs/yogurt.png'

const ProductLists = [
  // Fruits
  { id: 1, title: "Banana", image: Banana, price: 11, category: "Fruits" },
  { id: 12, title: "Grapes", image: grapes, price: 12, category: "Fruits" },
  { id: 14, title: "Kiwi", image: kiwi, price: 7, category: "Fruits" },
  { id: 17, title: "PineApple", image: pineallple, price: 13, category: "Fruits" },
  { id: 22, title: "Strawberry", image: strawberry, price: 15.2, category: "Fruits" },

  // Vegetables
  { id: 3, title: "Broccoli", image: Broccoli, price: 4.3, category: "Vegetables" },
  { id: 5, title: "Cabbage", image: Cabbage, price: 4.5, category: "Vegetables" },
  { id: 6, title: "Capsicum", image: Capsicum, price: 3, category: "Vegetables" },
  { id: 10, title: "Eggplant", image: EggPlan, price: 7, category: "Vegetables" },
  { id: 13, title: "Kale", image: kale, price: 6, category: "Vegetables" },
  { id: 15, title: "Lettuce", image: lettuce, price: 3, category: "Vegetables" },

  // Dairy
  { id: 4, title: "Butter", image: Butter, price: 5, category: "Dairy" },
  { id: 7, title: "Cheese", image: Cheese, price: 4, category: "Dairy" },
  { id: 9, title: "Condensed Milk", image: Condensed, price: 9, category: "Dairy" },
  { id: 11, title: "Eggs", image: Egges, price: 10, category: "Dairy" },
  { id: 16, title: "Milk", image: milk, price: 5, category: "Dairy" },
  { id: 18, title: "Ricotta Cheese", image: ricottaCheese, price: 9, category: "Dairy" },
  { id: 21, title: "Slice Cheese", image: sliceCheese, price: 20, category: "Dairy" },
  { id: 25, title: "Yogurt", image: yogurt, price: 5, category: "Dairy" },

  // SeaFood
  { id: 19, title: "Salmon", image: salmon, price: 25, category: "SeaFood" },
  { id: 20, title: "Shrimp", image: shrimp, price: 30, category: "SeaFood" },
  { id: 23, title: "Tilapia", image: tilapia, price: 5.6, category: "SeaFood" },

  // Meat
  { id: 2, title: "Beef", image: Beef, price: 13, category: "Meat" },
  { id: 8, title: "Chicken Breast", image: Chicken, price: 10, category: "Meat" },

  // Other / Plant-based
  { id: 24, title: "Tofu", image: tofu, price: 7, category: "Vegetables" },
];

export default ProductLists;
