import { Controller, Get } from '@nestjs/common';

@Controller('conductores')
export class ConductoresController {
    @Get()
    methodo_de_prueba(){
        return 'hola mundo conmigo'
    }
}
