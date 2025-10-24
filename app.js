const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");


app.get("/eventos", (req, res) => {

    try {
        const data = fs.readFileSync("./eventos.json", "utf-8");
        
        let usuarios = JSON.parse(data);
        const {buscardata} = req.query;
        const {dataInicial} = req.query;
        const {dataFinal} = req.query;

        if (buscardata) {
            
        usuarios = usuarios.filter(usuario=> usuario.data.toLowerCase().includes(buscardata.toLowerCase()));

        }else{
            if (dataInicial && dataFinal) {

                usuarios = usuarios.filter(usuario=> usuario.data >= dataInicial && usuario.data <= dataFinal);

                //Produtos = produtos.filter(produto=>produto.preco >= maiorPreco && produto.preco <= menorPreco);
            }

        }

         //Produtos = produtos.filter(produto=>produto.preco <= menorPreco);


        res.status(200).json(usuarios);

    } catch (error) {
        console.error("erro ao ler arquivo Json",error);
        res.status(500).json({error:"erro interno no servidor"});  
    }

})


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})