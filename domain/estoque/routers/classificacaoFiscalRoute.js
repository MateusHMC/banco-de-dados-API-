const express=require("express")
const router=express.Router();
const ClassificacaoFiscalControllers = require("../controllers/classificacaoFiscalController");
const classificacaoFiscalController = require("../controllers/classificacaoFiscalController");


router.get("/", ClassificacaoFiscalControllers.getAll)
router.get("/:id",classificacaoFiscalController.getById)
router.post("/",classificacaoFiscalController.create)

module.exports=router;
