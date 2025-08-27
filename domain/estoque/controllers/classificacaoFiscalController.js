const classificacaoFiscalRepository = require("../repository/classificacaoFiscalRepository")

class classificacaoFiscalControllers{

    async getAll(req,res){

        try{
            const dados= await classificacaoFiscalRepository.findAll();
            res.status(200).json(dados)
        }catch(err){
            console.log(err);
            res.status(500).json({menssagem:"Erro ao buscar a classificação fiscal ! "});
            
        }
    }

    async getById(req,res){

        try{
            const id=parseInt(req.params.id);
            const dado= await classificacaoFiscalRepository.findById(id);
            res.status(200).json(dado)

        }catch(err){
            res.status(500).json({erro: "Erro ao buscar a classificação fiscal por ID ! "})

        }
        
    }

    async create(data){ //para inserir
        const {ncm, descricao, cfop,  cest,  cst_icms,  aliquota_icms, cst_pis, aliquota_pis, cst_cofins, aliquota_cofins, origem}=data

        const [result]= await db.query("INSERT INTO classificacao_fiscal(ncm, descricao, cfop,  cest,  cst_icms,  aliquota_icms, cst_pis, aliquota_pis, cst_cofins, aliquota_cofins, origem) values (?,?,?,?,?,?,?,?,?,?,?)", [ncm, descricao, cfop,  cest,  cst_icms,  aliquota_icms, cst_pis, aliquota_pis, cst_cofins, aliquota_cofins, origem]);

        return {id:result.insertID,...id}

    }

    async create(req,res){ //para criar 
 
        try{
            const date= req.body;
            const dado=await classificacaoFiscalRepository.create(date)
            res.status(201).json(dado)
        }catch(err){
            res.status(500).json({erro:"Erro ao tentar criar um classificação fiscal"})

        }
    }

    
}

    
module.exports= new classificacaoFiscalControllers()