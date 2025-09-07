const express = require("express")
const UploadImage = require("../middleware/uploadImage")
const productController = require("../controller/productControler")


const router = express.Router()

router.post("/create/product", UploadImage.single("img"), productController.createProduct  )
router.get("/read/product",  productController.readProduct  )
router.get("/read/single/product/:id",  productController.readSingleProduct  )
router.put("/update/product/:id",  productController.updateProduct  )
router.delete("/delete/product/:id",  productController.deleteProduct  )

module.exports = router