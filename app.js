require("dotenv").config({path:"../.env"});
const express=require("express")
const app=express()
const cors=require("cors")
app.use(cors())
app.use(express.json())

const classificacaoFiscalRoutes=require("./domain/estoque/routers/classificacaoFiscalRoute")

const PORT=process.env.PORT;
app.use("/classificacao-fiscal",classificacaoFiscalRoutes)

app.listen(PORT,() => {
    console.log("Servidor Funcionando !")
})

