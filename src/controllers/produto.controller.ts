import { PrismaClient } from "../generated/prisma";
import { Request, Response } from "express";

const prisma = new PrismaClient();

class ProdutoController {
 

  public static async createProduct(request: Request, response: Response) {
    const { nome, descricao, preco, foto,id_cat} = request.body;
    try { 
        const createdProduct = await prisma.produto.create({
            data:{
            nome,
            descricao,
            preco: parseFloat(preco),
            foto,
            categoria: {
            connect: { id_cat: id_cat}
            }}
        })
        response.status(201).json(createdProduct);
    } 
    catch (error: any) {
      response.status(500).json({ message: error.message });
    }
  }

  public static async updateProduct(request: Request, response: Response){
    const id = parseInt(request.params.id);
     
    if(isNaN(id)) {
        return response.status(400).json({ message: "ID inválido" });
    }
    const {nome,descricao,foto,preco,id_cat} = request.body;
    try{
        const updatedProduct = await prisma.produto.update({
            where:{id_prod:id},
            data:{
                nome,
                descricao,
                preco: parseFloat(preco),
                foto: Buffer.from(foto, 'base64'),
                categoria: {
                connect: { id_cat: parseInt(id_cat) }
                }
            }
        });
        response.json(updatedProduct);
    }
    catch(error:any){
        response.status(500).json({ message: error.message });
    }
  }

  public static async deleteProduct(request: Request, response: Response) {
    const id = parseInt(request.params.id);
    try {
      await prisma.produto.delete({ 
        where: { id_prod: id } 
    });
      response.status(204).send();
    } catch (error: any) {
      response.status(500).json({ message: error.message });
    }
  }

  public static async getOneProduct(request:Request,response:Response){
    const id = parseInt(request.params.id);
    try{
        const getedProduct = await prisma.produto.findUnique({
            where:{id_prod:id}  
        });
        if (!getedProduct) return response.status(404).json({ message: "Produto não encontrado" });
    }
    catch(error:any){
        response.status(500).json({message:error.message});
    }
  }

  public static async products(request:Request,response:Response){
    
    try{
        const getedProducts = await prisma.produto.findMany();
        response.json(getedProducts);
        
    }
    catch(error:any){
        response.status(500).json({message:error.message});
    }
  }

  public static async relacionarCategoria(request: Request, response: Response) {
  const id_produto = parseInt(request.params.id_produto);
  const id_categoria = parseInt(request.params.id_categoria);

  try {
    const produtoAtualizado = await prisma.produto.update({
      where: { id_prod: id_produto },
      data: {
        categoria: {
          connect: { id_cat: id_categoria }
        }
      }
    });
    response.status(200).json(produtoAtualizado);
  } catch (error: any) {
    response.status(500).json({ message: error.message });
  }
}

public static async removerCategoria(req: Request, res: Response) {
  const id_produto = parseInt(req.params.id_produto);

  try {
    const produtoAtualizado = await prisma.produto.update({
      where: { id_prod: id_produto },
      data: {
        categoria: {
          disconnect: true
        }
      }
    });
    res.status(200).json(produtoAtualizado);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
}





}

export default ProdutoController;
