// import express from 'express';
// import {
//   getAllRestaurants,
//   getRestaurantById,
//   addRestaurant,
//   updateRestaurant,
//   deleteRestaurant,
// } from '../controllers/restaurants.controller.js';
// import { verifyToken } from '../middlewares/auth.middleware.js';
// import { upload } from '../middlewares/upload.middleware.js';

// const router = express.Router();

// router.get('/', getAllRestaurants);
// router.get('/:id', getRestaurantById);
// // router.post('/',addRestaurant);
// router.post('/', verifyToken, upload.single('image'), addRestaurant);
// router.put('/:id', verifyToken, upload.single('image'), updateRestaurant);
// router.delete('/:id', verifyToken, deleteRestaurant);
// router.delete('/:id', deleteRestaurant);

// export default router;
// // src/routes/restaurants.routes.js
// // import express from 'express';
// // import {
// //   getAllRestaurants,
// //   getRestaurantById,
// //   addRestaurant,
// //   updateRestaurant,
// //   deleteRestaurant,
// // } from '../controllers/restaurants.controller.js';
// // import { verifyToken } from '../middlewares/auth.middleware.js';
// // import { upload } from '../middlewares/upload.middleware.js';

// // const router = express.Router();

// // router.get('/', getAllRestaurants);
// // router.get('/:id', getRestaurantById);

// // // protected: create restaurant (multipart/form-data optional image)
// // router.post('/', verifyToken, upload.single('image'), addRestaurant);

// // // protected: update restaurant (image optional)
// // router.put('/:id', verifyToken, upload.single('image'), updateRestaurant);

// // // protected: delete restaurant
// // router.delete('/:id', verifyToken, deleteRestaurant);

// // export default router;
import express from 'express';
import {
  getAllRestaurants,
  getRestaurantById,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from '../controllers/restaurants.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = express.Router();

// ✅ Public routes
router.get('/', getAllRestaurants);
router.get('/:id', getRestaurantById);

// ✅ Protected routes (require JWT)
router.post('/', verifyToken, upload.single('image'), addRestaurant);
router.put('/:id', verifyToken, upload.single('image'), updateRestaurant);
router.delete('/:id', verifyToken, deleteRestaurant);

export default router;
