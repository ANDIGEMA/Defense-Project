import { images } from './assets';

export const shopProduct = {

  // Fertilizer
  fertilizer:[
    {
     id: 1, 
     img: images.papers, 
     name: 'Papers', 
     wasteType: 'Fertilizer', 
     price: '3200',
     quantity: '10',  
     unit: "kg",    // kg, tons, bags, etc.  
    },
    {
     id: 2, 
     img: images.cardBoard, 
     name: 'Cardboard', 
     wasteType: 'Fertilizer', 
     price: '1000',
     quantity: '10',  
     unit: "bags",    // kg, tons, bags, etc.
    },
    {
     id: 3, 
     img: images.glass, 
     name: 'Glass', 
     wasteType: 'Fertilizer', 
     price: '500', 
     quantity: '10',   
     unit: "tons",    // kg, tons, bags, etc.
    },
    {
     id: 4, 
     img: images.plastics, 
     name: 'PET Bottles', 
     wasteType: 'Fertilizer',
     quantity: '10',  
     price: '2000',   
     unit: "kg",    // kg, tons, bags, etc. 
    },
  ],

  // Recyclable Materials
  recyclable: [
    {
     id: 1, 
     img: images.plastics, 
     name: 'PET Bottles', 
     wasteType: 'Recycle',
     quantity: '10',  
     price: '2000',   
     unit: "kg",    // kg, tons, bags, etc. 
    },
    {
     id: 1, 
     img: images.plastics, 
     name: 'PET Bottles', 
     wasteType: 'Recycle',
     quantity: '10',  
     price: '2000',   
     unit: "kg",    // kg, tons, bags, etc. 
    },
    {
     id: 1, 
     img: images.plastics, 
     name: 'PET Bottles', 
     wasteType: 'Recycle',
     quantity: '10',  
     price: '2000',   
     unit: "kg",    // kg, tons, bags, etc. 
    },
    {
     id: 1, 
     img: images.plastics, 
     name: 'PET Bottles', 
     wasteType: 'Recycle',
     quantity: '10',  
     price: '2000',   
     unit: "kg",    // kg, tons, bags, etc. 
    },
  ]
}

export const strings = {
  // App general
  appName: 'Waste Richies',
  welcome: 'Welcome to Waste Richies!',
  loading: 'Loading...',
  
  // Onboarding
  onboarding: [
    {
      id: 1,
      title: 'Smart Waste Starts With You.',
      subtitle:
        'Report waste easily and let nearby collectors handle the rest.',
      image: images.nearestCollectors,
    },

    {
      id: 2,
      title: 'Verification Waste Collection.',
      subtitle:
        'Track waste collection with secure QR code verification and real time notifications.',
      image: images.qrCodeVerification,
    },

    {
      id: 3,
      title: 'A Marketplace for Recyclables.',
      subtitle:
        'Recyclers and farmers can buy recyclable materials directly through the app.',
      image: images.purchaseRecyclableMaterials,
    },

    {
      id: 4,
      title: 'Learn, Recycle and Grow',
      subtitle:
        'Access training, events and educational resources.',
      image: images.accessTrainingEvents,
    },
  ],
  
  
// ShopData
shopData: [
  {
    id: 1,
    categories: 'Plastics',
    name: 'PET Bottles',
    quantity: '250kg per ton',
    priceDollar: '$100',
    priceCameroon: '1000 FCFA',
    image: require('../../assets/wasteData/Bottles.png'),
  },
  {
    id: 2,
    categories: 'Plastics',
    name: 'Plastic Cups',
    quantity: '200kg per ton',
    priceDollar: '$80',
    priceCameroon: '800 FCFA',
    image: require('../../assets/wasteData/Bottles.png'),
  },
  {
    id: 3,
    categories: 'Metals',
    name: 'Aluminum Cans',
    quantity: '300kg per ton',
    priceDollar: '$150',
    priceCameroon: '1500 FCFA',
    image: require('../../assets/wasteData/Nylon.png')

  },
  {
    id: 4,
    categories: 'Metals',
    name: 'Copper Wires',
    quantity: '100kg per ton',
    priceDollar: '$200',
    priceCameroon: '2000 FCFA',
    image: require('../../assets/wasteData/Nylon.png')
  },
  {
    id: 5,
    categories: 'Paper',
    name: 'Old Newspapers',
    quantity: '400kg per ton',
    priceDollar: '$50',
    priceCameroon: '500 FCFA',
    image: require('../../assets/wasteData/Nylon.png')
  },
  {
    id: 6,
    categories: 'Glass',
    name: 'Glass Bottles',
    quantity: '500kg per ton',
    priceDollar: '$70',
    priceCameroon: '700 FCFA',
    image: require('../../assets/wasteData/Nylon.png')
  },
  {
    id: 7,
    categories: 'Textiles',
    name: 'Used Clothes',
    quantity: '600kg per ton',
    priceDollar: '$120',
    priceCameroon: '1200 FCFA',
    image: require('../../assets/wasteData/Nylon.png')
  },
  {
    id: 8,
    categories: 'Electronics',
    name: 'Old Batteries',
    quantity: '150kg per ton',
    priceDollar: '$250',
    priceCameroon: '2500 FCFA',
    image: require('../../assets/wasteData/Nylon.png')
  },
],


  // wasteData 
  wasteData: [
  {
    id: '1',
    title: 'Plastic Waste',
    subCategories: [
      { id: '1-1', name: 'Bottles', image: require('../../assets/wasteData/Bottles.png') },
      { id: '1-2', name: 'Nylon', image: require('../../assets/wasteData/Nylon.png') },
      { id: '1-3', name: 'Containers', image: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg') },
      { id: '1-4', name: 'Plastic Cups', image: require('../../assets/wasteData/Plastic_Cups.png') },
      { id: '1-5', name: 'Plastic Plates', image: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg') },
      { id: '1-6', name: 'Buckets', image: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg') },
      { id: '1-7', name: 'Plastic Bags', image: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg') },
      { id: '1-8', name: 'Water Tanks', image: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg') },
      { id: '1-9', name: 'PVC Pipes', image: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg') },
      { id: '1-10', name: 'Plastic Toys', image: require('../../assets/images/onboardingScreenImages/PurchaseRecyclableMaterials.jpg') },
    ],
  },
  {
    id: '2',
    title: 'Organic Waste',
    subCategories: [
      { id: '2-1', name: 'Food remains', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-2', name: 'Leaves', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-3', name: 'Fruit peels', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-4', name: 'Vegetable waste', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-5', name: 'Grass', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-6', name: 'Coffee grounds', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-7', name: 'Egg shells', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-8', name: 'Tree branches', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-9', name: 'Flower waste', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '2-10', name: 'Animal manure', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '3',
    title: 'Metal Waste',
    subCategories: [
      { id: '3-1', name: 'Iron', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-2', name: 'Cans', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-3', name: 'Aluminum', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-4', name: 'Copper wires', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-5', name: 'Steel rods', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-6', name: 'Nails', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-7', name: 'Metal sheets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-8', name: 'Old tools', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-9', name: 'Machine parts', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '3-10', name: 'Pipes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '4',
    title: 'Paper Waste',
    subCategories: [
      { id: '4-1', name: 'Cartons', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-2', name: 'Newspapers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-3', name: 'Office paper', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-4', name: 'Books', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-5', name: 'Magazines', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-6', name: 'Paper bags', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-7', name: 'Envelopes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-8', name: 'Receipts', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-9', name: 'Toilet paper rolls', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '4-10', name: 'Packaging paper', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '5',
    title: 'Glass Waste',
    subCategories: [
      { id: '5-1', name: 'Bottles', image: require('../../assets/wasteData/bottles.jpg') },
      { id: '5-2', name: 'Broken glass', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-3', name: 'Jars', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-4', name: 'Glass plates', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-5', name: 'Windows', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-6', name: 'Mirrors', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-7', name: 'Vases', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-8', name: 'Glass cups', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-9', name: 'Glass bottles with caps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '5-10', name: 'Decorative glass', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '6',
    title: 'Electronic Waste',
     subCategories: [
      { id: '6-1', name: 'Phones', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-2', name: 'Cables', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-3', name: 'Batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-4', name: 'Monitors', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-5', name: 'Keyboards', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-6', name: 'Mice', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-7', name: 'Printers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-8', name: 'Routers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-9', name: 'Circuit boards', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '6-10', name: 'Remote controls', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '7',
    title: 'Textile Waste',
    subCategories: [
      { id: '7-1', name: 'Clothes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-2', name: 'Shoes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-3', name: 'Fabric pieces', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-4', name: 'Curtains', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-5', name: 'Bags', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-6', name: 'Rags', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-7', name: 'Blankets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-8', name: 'Socks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-9', name: 'Towels', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '7-10', name: 'Caps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '8',
    title: 'Rubber Waste',
    subCategories: [
      { id: '8-1', name: 'Tyres', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-2', name: 'Slippers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-3', name: 'Rubber scraps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-4', name: 'Gloves', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-5', name: 'Rubber bands', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-6', name: 'Erasers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-7', name: 'Rubber mats', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-8', name: 'Inner tubes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-9', name: 'Shoelaces', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '8-10', name: 'Rubber grips', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '9',
    title: 'Wood Waste',
    subCategories: [
      { id: '9-1', name: 'Broken furniture', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-2', name: 'Planks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-3', name: 'Pallets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-4', name: 'Wood chips', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-5', name: 'Logs', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-6', name: 'Branches', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-7', name: 'Veneers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-8', name: 'Coffins', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-9', name: 'Wooden doors', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '9-10', name: 'Wooden frames', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
    id: '10',
    title: 'Construction Waste',
  subCategories: [
    { id: '10-1', name: 'Blocks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-2', name: 'Cement bags', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-3', name: 'Tiles', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-4', name: 'Bricks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-5', name: 'Concrete pieces', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-6', name: 'Sand', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-7', name: 'Gravel', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-8', name: 'Metal rods', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-9', name: 'Wooden beams', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '10-10', name: 'Plaster', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
  },
  {
    id: '11',
    title: 'Agricultural Waste',
    subCategories: [
      { id: '10-1', name: 'Blocks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-2', name: 'Cement bags', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-3', name: 'Tiles', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-4', name: 'Bricks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-5', name: 'Gravel', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-6', name: 'Sand', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-7', name: 'Concrete scraps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-8', name: 'Metal rods', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-9', name: 'Glass panels', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
      { id: '10-10', name: 'Paint cans', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    ],
  },
  {
  id: '11',
  title: 'Agricultural Waste',
  subCategories: [
    { id: '11-1', name: 'Corn stalks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-2', name: 'Husks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-3', name: 'Crop residues', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-4', name: 'Rice husks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-5', name: 'Peanuts shells', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-6', name: 'Straw', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-7', name: 'Hay', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-8', name: 'Coconut shells', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-9', name: 'Fruit pits', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '11-10', name: 'Vegetable trimmings', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
  },
{
  id: '12',
  title: 'Household Waste',
  subCategories: [
    { id: '12-1', name: 'Mixed domestic waste', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-2', name: 'Packaging', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-3', name: 'Plastic wrappers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-4', name: 'Used paper', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-5', name: 'Food waste', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-6', name: 'Glass bottles', image: require('../../assets/wasteData/bottles.jpg') },
    { id: '12-7', name: 'Old clothes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-8', name: 'Metal cans', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-9', name: 'Batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '12-10', name: 'Electronics scraps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '13',
  title: 'Industrial Waste',
  subCategories: [
    { id: '13-1', name: 'Factory scraps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-2', name: 'Bulk materials', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-3', name: 'Chemical waste', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-4', name: 'Plastic pellets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-5', name: 'Metal shavings', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-6', name: 'Paint residues', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-7', name: 'Solvents', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-8', name: 'Packaging materials', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-9', name: 'Rubber scraps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '13-10', name: 'Glass scraps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '14',
  title: 'Aluminum Waste',
  subCategories: [
    { id: '14-1', name: 'Drink cans', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-2', name: 'Foil', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-3', name: 'Metal sheets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-4', name: 'Machine parts', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-5', name: 'Old tools', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-6', name: 'Wires', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-7', name: 'Aluminum plates', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-8', name: 'Aluminum frames', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-9', name: 'Aluminum pipes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '14-10', name: 'Aluminum caps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '15',
  title: 'Battery Waste',
  subCategories: [
    { id: '15-1', name: 'Car batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-2', name: 'Phone batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-3', name: 'Laptop batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-4', name: 'AA batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-5', name: 'AAA batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-6', name: 'Button cell batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-7', name: 'Rechargeable batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-8', name: 'NiMH batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-9', name: 'Lead acid batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '15-10', name: 'Lithium-ion batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '16',
  title: 'Electronic Waste',
  subCategories: [
    { id: '16-1', name: 'Phones', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-2', name: 'Cables', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-3', name: 'Batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-4', name: 'Monitors', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-5', name: 'Keyboards', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-6', name: 'Mouse devices', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-7', name: 'Printers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-8', name: 'Routers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-9', name: 'Televisions', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-10', name: 'Speakers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '16',
  title: 'Electronic Waste',
  subCategories: [
    { id: '16-1', name: 'Phones', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-2', name: 'Cables', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-3', name: 'Batteries', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-4', name: 'Monitors', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-5', name: 'Keyboards', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-6', name: 'Mouse devices', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-7', name: 'Printers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-8', name: 'Routers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-9', name: 'Televisions', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '16-10', name: 'Speakers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '17',
  title: 'Chemical Waste',
  subCategories: [
    { id: '17-1', name: 'Acids', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-2', name: 'Bases', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-3', name: 'Solvents', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-4', name: 'Pesticides', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-5', name: 'Fertilizers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-6', name: 'Paints', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-7', name: 'Detergents', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-8', name: 'Industrial cleaners', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-9', name: 'Bleach', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '17-10', name: 'Adhesives', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '18',
  title: 'Rubber Waste',
  subCategories: [
    { id: '18-1', name: 'Tyres', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-2', name: 'Slippers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-3', name: 'Rubber scraps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-4', name: 'Belts', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-5', name: 'Gaskets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-6', name: 'Hoses', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-7', name: 'Seals', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-8', name: 'Rubber mats', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-9', name: 'Rubber gloves', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '18-10', name: 'Rubber sheets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '19',
  title: 'Glass Waste',
  subCategories: [
    { id: '19-1', name: 'Bottles', image: require('../../assets/wasteData/bottles.jpg') },
    { id: '19-2', name: 'Broken glass', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '19-3', name: 'Jars', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '19-4', name: 'Windows', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '19-5', name: 'Mirrors', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '19-6', name: 'Glass sheets', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '19-7', name: 'Glass panels', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '19-8', name: 'Light bulbs', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '19-9', name: 'Glass bottles (colored)', image: require('../../assets/wasteData/bottles.jpg') },
    { id: '19-10', name: 'Glass containers', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
{
  id: '20',
  title: 'Textile Waste',
  subCategories: [
    { id: '20-1', name: 'Clothes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-2', name: 'Shoes', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-3', name: 'Fabric pieces', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-4', name: 'Rags', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-5', name: 'Curtains', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-6', name: 'Bedding', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-7', name: 'Towels', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-8', name: 'Socks', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-9', name: 'Caps', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
    { id: '20-10', name: 'Gloves', image: require('../../assets/images/onboardingScreenImages/accessTrainingEvents.jpg') },
  ],
},
  ],
  // Auth
  login: 'Login',
  signup: 'Sign Up',
  logout: 'Logout',
  emailPlaceholder: 'Enter your email',
  passwordPlaceholder: 'Enter your password',
  forgotPassword: 'Forgot Password?',

  // Home
  homeTitle: 'Dashboard',
  viewProfile: 'View Profile',
  settings: 'Settings',

  // Profile
  profileTitle: 'Profile',
  editProfile: 'Edit Profile',
  changePassword: 'Change Password',

  // Buttons
  submit: 'Submit',
  cancel: 'Cancel',
  confirm: 'Confirm',

  // Alerts
  success: 'Success!',
  error: 'Something went wrong.',
  emptyList: 'No items found.',
} as const;

export type StringKeys = keyof typeof strings;