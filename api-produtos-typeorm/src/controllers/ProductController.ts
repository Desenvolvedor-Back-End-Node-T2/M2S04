import { Request, Response } from "express";
import { AppDataSource } from "../database/data-source";
import { Product } from '../entities/Product'
import { Like } from "typeorm";

export class ProductController {
    
    async create(req: Request, res: Response): Promise<Response> {

        const productRepository = AppDataSource.getRepository(Product)

        const product = productRepository.create(req.body)

        const savedProduct = await productRepository.save(product) //persistência

        return res.status(201).json(savedProduct)
    }

    async findAll(req: Request, res: Response): Promise<Response> {
        const productRepository = AppDataSource.getRepository(Product)

        const products = await productRepository.find()

        return res.status(200).json(products)
    }

    async findOne(req: Request, res: Response): Promise<Response> {
        const productRepository = AppDataSource.getRepository(Product)

        const id: number = Number(req.params.id)

        const product = await productRepository.findOneBy({id})

        if (!product){
            return res.status(404).json({message: 'Produto não encontrado'})
        }

        return res.status(200).json(product)
    }

    async update(req: Request, res: Response): Promise<Response> {
        const productRepository = AppDataSource.getRepository(Product)

        const id: number = Number(req.params.id)

        const product = await productRepository.findOneBy({id})

        if (!product){
            return res.status(404).json({message: 'Produto não encontrado'})
        }

        productRepository.merge(product, req.body)

        const updatedProduct = await productRepository.save(product)

        return res.status(200).json(updatedProduct)

    }

    async delete(req: Request, res: Response): Promise<Response> {
        const productRepository = AppDataSource.getRepository(Product)

        const id: number = Number(req.params.id)

        const product = await productRepository.findOneBy({id})

        if (!product){
            return res.status(404).json({message: 'Produto não encontrado'})
        }

        await productRepository.remove(product)

        return res.status(204).send()
    }

    async searchByName(req: Request, res: Response): Promise<Response> {
        const productRepository = AppDataSource.getRepository(Product)

        const nome: string = String(req.query.nome || '')

        if(!nome.trim()){
            return res.status(400).json({message: 'O parâmetro "nome" é obrigatório'})
        }

        const products = await productRepository.find({
            where: {
                nome: Like(`%${nome}%`)
            }
        })
        return res.status(200).json(products)
    }

    /*
        DESAFIO 02
            Criar GET /products/stock/available
            Retornar todos os produtos com estoque maior que 0
        
        DESAFIO 03
            Criar GET /products/stock/empty
            Retornar todos os produtos com estoque igual a 0
        
        DESAFIO 04
            Criar GET /products/filter?min=10&max=100
            Retornar todos os produtos com preço entre min e max
    */

            
}