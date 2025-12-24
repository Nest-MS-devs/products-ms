/* eslint-disable prettier/prettier */
import 'dotenv/config';
import * as joi from 'joi';

interface Envars {
    PORT: number;
}


const envShema = joi.object({
    PORT: joi.number().required()
})
.unknown(true)

const { error, value } = envShema.validate( process.env );



if(error){
    throw new Error(`Config validation error: ${ error.message }`); 
}

const enVars: Envars = value;


export const envs = {
    port: enVars.PORT as number
}

