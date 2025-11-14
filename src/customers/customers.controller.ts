import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { CustomersService } from "./customers.service";
import { UpsertDTO } from "./dto/upsert.dto"
// @ -> é um decorator
// Eles são uma 
// função (ou método) que modificam 
// o comportamento de outra função passada, 
// retornando uma nova função.
@Controller('customers')
export class CustomersController {
    constructor(private readonly customersService: CustomersService) {}
    
    @Get()
    findAll() {
        return this.customersService.findAll()
        
    }

    @Post()
    create(@Body() bodyCustomer: UpsertDTO) {
        return this.customersService.create(bodyCustomer);
    }

    @Put(':id')
        update(@Param('id') customersID: number, @Body() updateBody: UpsertDTO) {
            return this.customersService.update(customersID, updateBody);
        }

        @Delete(':id')
            delete(@Param('id') customersID: number) {
                return this.customersService.delete(customersID);
            }
}