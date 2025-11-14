import { Injectable, NotFoundException } from "@nestjs/common";
import { UpsertDTO } from "./dto/upsert.dto";
import { Customers } from "./customers.entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class CustomersService {
   private customers: Array<any>;
   // método especial - ele é chamado na criação
   constructor(
    @InjectRepository(Customers)
           private customerRepository: Repository<Customers>
       ) 
   {

     this.customers = [
        {
            "id": 1,
            "nome": "Félix",
            "email": "felix@gmail.com",
            "idade": 18
        }
     ]
   }

    findAll() {
           return this.customerRepository.find();
       }
   
       async create(customer: UpsertDTO) {
          const newCustomer = this.customerRepository.create(customer);
         await this.customerRepository.save(newCustomer);

         return {
          "message": "Novo Cliente!"
      };

       }


       async update(id: number, customers: UpsertDTO) {
        
          const customersFound = await this.customerRepository.findOne({
            where: {id}
          })

        if(!customersFound) {
            throw new NotFoundException('Cliente não encontrado!')
        }
        await this.customerRepository.update (id, customers)
            
        
        return {
            "message": "Cliente Atualizado!"
        };  
    }
    async delete(id: number) {
      await this.customerRepository.delete(id);
      return {
          "message": "Cliente removido!"
      }
  }

}