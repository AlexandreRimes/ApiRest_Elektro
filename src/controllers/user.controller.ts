import { Prisma } from "@prisma/client";
import { PrismaClient } from "../generated/prisma";
import { Request,Response } from "express";
import bcrypt from "bcrypt";


const prisma = new PrismaClient();

class UserController{
    
    public static async createUser(request:Request,response:Response){
        try{
            const {cpf, nome, email, senha,endereco, data_nasci, telefone, data_cad} = request.body;
            if (!cpf || cpf.length !== 11){
            return response.status(400).json({ message: "CPF inválido. Deve conter 11 dígitos." });
            }
            if (!nome) {
            return response.status(400).json({
                 message: "Nome é obrigatório." });
            }
            if (!email || !email.includes('@')){
            return response.status(400).json({ 
                message: "Email inválido." });
            }
            if (!senha || senha.length < 6){
            return response.status(400).json({ message: "Senha deve ter pelo menos 6 caracteres." });
            }
            if (!data_nasci){
            return response.status(400).json({ message: "Data de nascimento é obrigatória." });
            }
            if (!telefone){
            return response.status(400).json({ message: "Telefone é obrigatório." });
            }
            const senhaCriptografada = await bcrypt.hash(senha,10);
            const createdUser = await prisma.usuario.create({
                data: {
                cpf,
                nome,
                email,
                senha: senhaCriptografada,
                endereco,
                data_nasci,
                telefone,
                data_cad},
            });
            response.status(201).json(createdUser);
        }catch(error:any){
            response.status(500).json({message:error.message})
        }

    }

    public static async updateUser(request:Request,response:Response){
        try{
            
            const {nome, email, senha, endereco, data_nasci, telefone, data_cad} = request.body;
            const id = request.params.id;
            const existingUser = await prisma.usuario.findUnique({ 
                where: { cpf: id } 
            });
            if (!existingUser) {
            return response.status(404).json({ 
                message: "Usuário não encontrado" 
            });
            }
            const updatedUser = await prisma.usuario.update({
               where:{cpf:id},
               data:{
                nome, 
                email, 
                senha, 
                endereco, 
                data_nasci, 
                telefone,
               }
            });
            response.status(200).json(updatedUser);
        }catch(error:any){
            response.status(500).json({message:error.message})
        }

    }

    public static async deleteUser(request:Request,response:Response){
        
        try{

            const id = request.params.id;
            const existingUser = await prisma.usuario.findUnique({ 
                where: { cpf: id } 
            });
            if (!existingUser){
                return response.status(404).json({ 
                    message: "Usuário não encontrado" 
                });
            }

            const deletedUser = await prisma.usuario.delete({
                where:{cpf:id}
            });

            response.status(204).send();
        }
        catch(error:any){
            response.status(500).json({message:error.message});
        }
    
    }

    public static async users(request:Request,response:Response){
        try{
            const getedUsers = await prisma.usuario.findMany()
            response.json(getedUsers);
        }
        catch(error:any){
            response.status(500).json({message:error.message});
        }
    }

    public static async getUser(request:Request, response:Response){
        try{
            const id = request.params.id;

            const User = await prisma.usuario.findUnique({
                where:{cpf:id}
            }); 
            
            response.json(User);
        }
        catch(error:any){
            response.status(500).json({message:error.message});
        }
    }


}

export default UserController;