const db=require("../../../config/db");

class ClassificacaoFiscalRepository{
 
    async findAll(){
 
        const [row]= await db.query("SELECT * FROM classificacao_fiscal;");
       
        return row
 
    }
 
    async findById(id){
        const [row]= await db.query("SELECT * FROM classificacao_fiscal WHERE id_classificacao=?",[id])
        return row[0]
    }
 
    async create(data){
        const{ncm, descricao, cfop,  cest,  cst_icms,  aliquota_icms, cst_pis, aliquota_pis, cst_cofins, aliquota_cofins, origem}=data
 
        const [result]= await db.query("INSERT INTO classificacao_fiscal(ncm, descricao, cfop,  cest,  cst_icms,  aliquota_icms, cst_pis, aliquota_pis, cst_cofins, aliquota_cofins, origem) values(?,?,?,?,?,?,?,?,?,?,?)",[ncm, descricao, cfop,  cest,  cst_icms,  aliquota_icms, cst_pis, aliquota_pis, cst_cofins, aliquota_cofins, origem])
 
        return {id:result.insertId,...data}
    }
   
    async delete(id){
 
        db.query("DELETE FROM classificacao_fiscal WHERE id=?",[id]);
        return ({mensagem:"Classificação deletada com sucesso!"})
    }
}
 
// (async () =>{
//     const crf= new ClassificacaoFiscalRepository();
//     try{
//         const data = await crf.findById(1);
//         console.log(data)
//     } catch(erro) {
//         console.error("Erro ao buscar classificações", erro);
//     }
// })();
 
(async () =>{
    const crf= new ClassificacaoFiscalRepository();
    try{
        const dado={ncm:'94034000', descricao:'Móveis de madeira para cozinha', cfop:'5102', cest:'2000600', cst_icms:'00', aliquota_icms:18.00, cst_pis:'01', aliquota_pis:1.65, cst_cofins:'01', aliquota_cofins:7.60, origem:'0'}
        const newClassificacao = await crf.create(dado);
        console.log("Nova classificação criada com sucesso: ",newClassificacao)
    } catch(erro) {
        console.error("Erro ao criar classificação", erro);
    }
})();
 
 
module.exports= new ClassificacaoFiscalRepository();